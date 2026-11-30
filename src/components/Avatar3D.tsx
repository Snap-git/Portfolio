import React, { Suspense, useRef, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, ContactShadows, useGLTF, useAnimations, Float, Html } from "@react-three/drei";
import { useScroll, useTransform, useSpring, motion, AnimatePresence } from "motion/react";
import * as THREE from "three";

const THOUGHTS = [
  "When is my next match?",
  "I wonder what's for dinner today!",
  "When will i start earning?",
  "What is skeumorphism?",
  "Will i become a good designer?",
  "Mmmm im craving a good pizza",
  "I hate deadlines T_T",
  "I need to pull an all-nighter again T_T",
  "I wonder how will i score my next goal",
  "I want to learn the Hotel California solo",
  "What song should i learn next?",
  "I want to purchase a beemer one day",
  "What should my next project be?",
  "Will i ever get a chance to meet Messi?",
  "I should try that new game",
  "Okay i gotta lock-in now",
  "I love fillets!",
  "I like the new pill buttons!",
  "Glassmorphism is so coooll!!",
  "Enough doomscrolling for today!"
];

function ThoughtBubble() {
  const [thought, setThought] = useState("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let hideTimeout: NodeJS.Timeout;
    let showTimeout: NodeJS.Timeout;

    const hideThought = () => {
      setVisible(false);
      // Wait at least 10 seconds before next thought (10-15s random)
      const nextGap = 10000 + Math.random() * 5000;
      showTimeout = setTimeout(showRandomThought, nextGap);
    };

    const showRandomThought = () => {
      const nextThought = THOUGHTS[Math.floor(Math.random() * THOUGHTS.length)];
      setThought(nextThought);
      setVisible(true);
      // Stay visible for 5s
      hideTimeout = setTimeout(hideThought, 5000);
    };

    // Initial delay
    showTimeout = setTimeout(showRandomThought, 3000);

    return () => {
      clearTimeout(hideTimeout);
      clearTimeout(showTimeout);
    };
  }, []);

  return (
    <Html position={[1.9, 1.7, 0]} center pointerEvents="none" zIndexRange={[100, 0]}>
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            className="bg-black/60 backdrop-blur-xl border border-white/20 text-white px-5 py-3 rounded-[20px] text-sm font-mono whitespace-nowrap shadow-2xl relative"
          >
            {thought}
            <div className="absolute top-1/2 -left-1.5 -translate-y-1/2 w-3 h-3 bg-black/80 border-l border-b border-white/20 rotate-45 -z-10" />
          </motion.div>
        )}
      </AnimatePresence>
    </Html>
  );
}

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

function Model({ url }: { url: string }) {
  const group = useRef<THREE.Group>(null);
  const { scene, animations } = useGLTF(url);
  const { actions } = useAnimations(animations, scene);

  const headRef = useRef<THREE.Object3D | null>(null);
  const neckRef = useRef<THREE.Object3D | null>(null);
  const spineRef = useRef<THREE.Object3D | null>(null);
  const morphMeshes = useRef<THREE.Mesh[]>([]);
  const mouse = useRef({ x: 0, y: 0 });
  const targetSmile = useRef(0);
  const currentSmile = useRef(0);

  useEffect(() => {
    const handleProjectHover = (e: Event) => {
      targetSmile.current = (e as CustomEvent).detail.isHovering ? 1 : 0;
    };
    window.addEventListener('project-hover', handleProjectHover);
    return () => window.removeEventListener('project-hover', handleProjectHover);
  }, []);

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
      
      const mesh = child as THREE.Mesh;
      if (mesh.isMesh && mesh.morphTargetDictionary) {
        morphMeshes.current.push(mesh);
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

    // Smile logic
    currentSmile.current = THREE.MathUtils.lerp(currentSmile.current, targetSmile.current, 0.1);
    morphMeshes.current.forEach((mesh) => {
      const dict = mesh.morphTargetDictionary;
      const influences = mesh.morphTargetInfluences;
      if (dict && influences) {
        const smileKeys = ["mouthSmile", "MouthSmile", "smile", "Smile", "mouthSmileLeft", "mouthSmileRight"];
        for (const key of smileKeys) {
          if (dict[key] !== undefined) {
            influences[dict[key]] = currentSmile.current;
          }
        }
      }
    });

    // Look at pointer
    const targetX = mouse.current.x * (Math.PI / 4);
    const targetY = mouse.current.y * (Math.PI / 6) * -1;

    // Smoothly interpolate bones towards pointer
    if (headRef.current) {
      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, targetX * 0.5, 0.1);
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, targetY * 0.5, 0.1);
    }
    if (neckRef.current) {
      neckRef.current.rotation.y = THREE.MathUtils.lerp(neckRef.current.rotation.y, targetX * 0.3, 0.1);
      neckRef.current.rotation.x = THREE.MathUtils.lerp(neckRef.current.rotation.x, targetY * 0.3, 0.1);
    }
    if (spineRef.current) {
      spineRef.current.rotation.y = THREE.MathUtils.lerp(spineRef.current.rotation.y, targetX * 0.2, 0.1);
      spineRef.current.rotation.x = THREE.MathUtils.lerp(spineRef.current.rotation.x, targetY * 0.2, 0.1);
    }
  });

  return (
    <group ref={group}>
      <primitive object={scene} scale={2.5} position={[0, -3.5, 0]} />
    </group>
  );
}

function PlaceholderCard() {
  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.2, 4.8, 0.1]} />
        <meshStandardMaterial color="#333333" roughness={0.4} />
      </mesh>
    </Float>
  );
}

function RiggedGroup({ modelUrl }: { modelUrl: string }) {
  const groupRef = useRef<THREE.Group>(null);
  
  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, {
    damping: 20,
    stiffness: 100,
    restDelta: 0.001,
  });

  const rotationY = useTransform(smoothScroll, [0, 1], [-0.2, 0.1]);
  const rotationX = useTransform(smoothScroll, [0, 1], [0.05, -0.05]);
  const positionY = useTransform(smoothScroll, [0, 1], [-0.2, -0.8]);
  const positionX = useTransform(smoothScroll, [0, 1], [2, 1.5]);
  const scale = useTransform(smoothScroll, [0, 1], [1, 1.1]);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = rotationY.get() + Math.sin(state.clock.elapsedTime * 0.5) * 0.02;
      groupRef.current.rotation.x = rotationX.get();
      groupRef.current.position.y = positionY.get() + Math.sin(state.clock.elapsedTime * 1) * 0.03;
      groupRef.current.position.x = positionX.get();
      const s = scale.get();
      groupRef.current.scale.set(s, s, s);
    }
  });

  // If useGLTF fails (like with a corrupt model upload), the ErrorBoundary intercepts it.
  return (
    <group ref={groupRef}>
      <ErrorBoundary fallback={<PlaceholderCard />}>
        <Suspense fallback={<PlaceholderCard />}>
          <Model url={modelUrl} />
          <ThoughtBubble />
        </Suspense>
      </ErrorBoundary>
    </group>
  );
}

interface Avatar3DProps {
  modelUrl?: string;
}

export function Avatar3D({ modelUrl = "/my_avatar.glb" }: Avatar3DProps) {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none w-full h-full text-white">
      <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
        <ambientLight intensity={1.5} />
        <spotLight
          position={[10, 10, 10]}
          angle={0.4}
          penumbra={1}
          intensity={2.5}
          castShadow
        />
        <directionalLight position={[-10, 10, 5]} intensity={1.5} />
        <directionalLight position={[0, -10, 0]} intensity={0.5} color="#5555ff" />

        <RiggedGroup modelUrl={modelUrl} />

        <ContactShadows
          position={[0, -4, 0]}
          opacity={0.4}
          scale={20}
          blur={2.5}
          far={5}
          color="#000000"
        />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}

useGLTF.preload("/my_avatar.glb");
