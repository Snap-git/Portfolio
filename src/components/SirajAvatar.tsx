import React, { Suspense, useRef, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, useGLTF, useAnimations } from "@react-three/drei";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import * as THREE from "three";

class ErrorBoundary extends React.Component<{children: React.ReactNode, fallback: React.ReactNode}, {hasError: boolean}> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function Model({ url, hasDismissed }: { url: string, hasDismissed: boolean }) {
  const group = useRef<THREE.Group>(null);
  const { scene, animations } = useGLTF(url);
  const { actions } = useAnimations(animations, scene);

  const headRef = useRef<THREE.Object3D | null>(null);
  const neckRef = useRef<THREE.Object3D | null>(null);
  const spineRef = useRef<THREE.Object3D | null>(null);
  const leftArmRef = useRef<THREE.Object3D | null>(null);
  const leftForearmRef = useRef<THREE.Object3D | null>(null);
  const rightArmRef = useRef<THREE.Object3D | null>(null);
  const rightForearmRef = useRef<THREE.Object3D | null>(null);
  const morphMeshes = useRef<THREE.Mesh[]>([]);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Restore original bones correctly when unmounting to prevent issues on other pages
    const initialQuats = new Map();
    scene.traverse((child) => {
      initialQuats.set(child.uuid, child.quaternion.clone());
    });
    return () => {
      scene.traverse((child) => {
        if (initialQuats.has(child.uuid)) {
          child.quaternion.copy(initialQuats.get(child.uuid));
        }
      });
      // also reset morph targets
      morphMeshes.current.forEach((mesh) => {
        const influences = mesh.morphTargetInfluences;
        if (influences) {
          for (let i = 0; i < influences.length; i++) influences[i] = 0;
        }
      });
    };
  }, [scene]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    if (actions && Object.keys(actions).length > 0) {
      const firstActionKey = Object.keys(actions)[0];
      actions[firstActionKey]?.play();
    }
  }, [actions]);

  useEffect(() => {
    morphMeshes.current = [];
    scene.traverse((child) => {
      const name = child.name.toLowerCase();
      if (name === 'head' || name === 'mixamorighead') headRef.current = child;
      if (name === 'neck' || name === 'mixamorigneck') neckRef.current = child;
      if (name === 'spine2' || name === 'mixamorigspine2' || name === 'spine' || name === 'mixamorigspine') {
        if (!spineRef.current) spineRef.current = child;
      }
      if (name === 'leftarm' || name === 'mixamorigleftarm') leftArmRef.current = child;
      if (name === 'leftforearm' || name === 'mixamorigleftforearm') leftForearmRef.current = child;
      if (name === 'rightarm' || name === 'mixamorigrightarm') rightArmRef.current = child;
      if (name === 'rightforearm' || name === 'mixamorigrightforearm') rightForearmRef.current = child;
      
      const mesh = child as THREE.Mesh;
      if (mesh.isMesh && mesh.morphTargetDictionary) {
        morphMeshes.current.push(mesh);
      }
    });

    // Make avatar smile right away
    morphMeshes.current.forEach((mesh) => {
      const dict = mesh.morphTargetDictionary;
      const influences = mesh.morphTargetInfluences;
      if (dict && influences) {
        const smileKeys = ["mouthSmile", "MouthSmile", "smile", "Smile", "mouthSmileLeft", "mouthSmileRight"];
        for (const key of smileKeys) {
          if (dict[key] !== undefined) {
            influences[dict[key]] = 1;
          }
        }
      }
    });
  }, [scene]);

  const blinkTimer = useRef(0);
  const isBlinking = useRef(false);

  useFrame((state, delta) => {
    blinkTimer.current += delta;
    if (blinkTimer.current > 4 && !isBlinking.current) {
      if (Math.random() > 0.3) isBlinking.current = true;
      else blinkTimer.current = 0; // wait more
    }
    
    let blinkValue = 0;
    if (isBlinking.current) {
      blinkTimer.current += delta;
      if (blinkTimer.current < 0.1) {
        blinkValue = blinkTimer.current / 0.1;
      } else if (blinkTimer.current < 0.2) {
        blinkValue = 1 - (blinkTimer.current - 0.1) / 0.1;
      } else {
        isBlinking.current = false;
        blinkTimer.current = 0;
      }
      
      morphMeshes.current.forEach((mesh) => {
        const dict = mesh.morphTargetDictionary;
        const influences = mesh.morphTargetInfluences;
        if (dict && influences) {
          const leftBlink = dict['eyeBlinkLeft'] ?? dict['eyesClosed'] ?? dict['blinkLeft'];
          const rightBlink = dict['eyeBlinkRight'] ?? dict['eyesClosed'] ?? dict['blinkRight'];
          if (leftBlink !== undefined) influences[leftBlink] = blinkValue;
          if (rightBlink !== undefined) influences[rightBlink] = blinkValue;
        }
      });
    }

    // Look at pointer
    const targetX = mouse.current.x * (Math.PI / 4);
    const targetY = mouse.current.y * (Math.PI / 6) * -1;
    
    if (headRef.current) {
      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, 0.5 + targetX, 0.1);
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, targetY, 0.1);
    }
    if (neckRef.current) {
      neckRef.current.rotation.y = THREE.MathUtils.lerp(neckRef.current.rotation.y, 0.2 + targetX * 0.5, 0.1);
      neckRef.current.rotation.x = THREE.MathUtils.lerp(neckRef.current.rotation.x, targetY * 0.5, 0.1);
    }
    if (spineRef.current) {
      spineRef.current.rotation.y = THREE.MathUtils.lerp(spineRef.current.rotation.y, 0.1 + targetX * 0.3, 0.1);
      spineRef.current.rotation.x = THREE.MathUtils.lerp(spineRef.current.rotation.x, targetY * 0.3, 0.1);
    }

    // Point Left Arm at toggle
    if (!hasDismissed) {
      if (leftArmRef.current) {
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, -Math.PI / 2.5, 0.02);
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, Math.PI / 16, 0.02);
        leftArmRef.current.rotation.y = THREE.MathUtils.lerp(leftArmRef.current.rotation.y, Math.PI / 5, 0.02);
      }
      if (leftForearmRef.current) {
        leftForearmRef.current.rotation.x = THREE.MathUtils.lerp(leftForearmRef.current.rotation.x, -Math.PI / 16, 0.02);
      }
    }
  });

  return (
    <group ref={group}>
      <primitive object={scene} scale={0.75} position={[0, -0.4, 0]} />
    </group>
  );
}

function SirajRiggedGroup({ modelUrl, hasDismissed }: { modelUrl: string, hasDismissed: boolean }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      // Gentle floating and subtle rotation
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1) * 0.05 - 0.4;
      groupRef.current.rotation.y = 0.5; // Turn towards the right where the UI is
    }
  });

  return (
    <group ref={groupRef}>
      <ErrorBoundary fallback={null}>
        <Suspense fallback={null}>
          <Model url={modelUrl} hasDismissed={hasDismissed} />
        </Suspense>
      </ErrorBoundary>
    </group>
  );
}

interface SirajAvatarProps {
  modelUrl?: string;
  isLightOn: boolean;
}

export function SirajAvatar({ modelUrl = "/my_avatar.glb", isLightOn }: SirajAvatarProps) {
  const reduced = useReducedMotion();
  const [showBubble, setShowBubble] = useState(false);
  const [hasDismissed, setHasDismissed] = useState(false);

  useEffect(() => {
    // Show the speech bubble slightly after the avatar peeks in
    const timer = setTimeout(() => {
      setShowBubble(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isLightOn) {
      setHasDismissed(true);
    }
  }, [isLightOn]);

  return (
    <AnimatePresence>
      {!hasDismissed && (
        <motion.div
          initial={{ x: "-155%", y: "60%", rotate: -10 }}
          animate={{ x: "-95%", y: "60%", rotate: 0 }}
          exit={{ x: "-155%", y: "60%", rotate: -10 }}
          transition={{ delay: hasDismissed ? 0 : 1, duration: 1.2, type: "spring", stiffness: 60, damping: 15 }}
          className="absolute bottom-0 left-0 z-40 pointer-events-none w-[400px] h-[500px]"
          style={{ pointerEvents: 'none' }}
        >
          <div className="relative w-full h-full" style={{ pointerEvents: 'none' }}>

            <AnimatePresence>
              {showBubble && !hasDismissed && (
                <motion.div
                  initial={{ opacity: 0, x: -20, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -20, scale: 0.9 }}
                  className="absolute top-[35%] right-[13%] lg:right-[8%] bg-white text-black px-3 py-1.5 rounded-xl rounded-bl-none shadow-xl select-none z-[60]"
                  style={{ pointerEvents: 'none' }}
                >
                  <p className="font-serif font-bold italic tracking-wide text-xs whitespace-nowrap">Try this!</p>
                </motion.div>
              )}
            </AnimatePresence>

        <Canvas frameloop={reduced ? "demand" : "always"} dpr={[1, 1.5]}
          camera={{ position: [0, 0, 5], fov: 45 }}
          gl={{ alpha: true, antialias: true }}
          onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
          style={{ pointerEvents: 'none' }}
        >
          <ambientLight intensity={1.5} />
          <spotLight
            position={[10, 10, 10]}
            angle={0.4}
            penumbra={1}
            intensity={2}
            castShadow
          />
          <directionalLight position={[-10, 10, 5]} intensity={1.5} />
          <directionalLight position={[0, -10, 0]} intensity={0.5} />

          <SirajRiggedGroup modelUrl={modelUrl} hasDismissed={hasDismissed} />

          <Environment resolution={128}>
          <Lightformer intensity={2} position={[0, 5, -5]} scale={[10, 10, 1]} />
          <Lightformer intensity={1.5} position={[-5, 0, 0]} scale={[10, 10, 1]} />
          <Lightformer intensity={1.5} position={[5, 0, 0]} scale={[10, 10, 1]} />
        </Environment>
        </Canvas>

      </div>
    </motion.div>
      )}
    </AnimatePresence>
  );
}
