import Viewer from '../../components/Viewer';
import ProjectNav from '../../components/ProjectNav';
import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import CustomCursor from '../../components/CustomCursor';
import PageTransition from '../../components/PageTransition';
import NextProjectReveal from '../../components/NextProjectReveal';
import Media from './Media';
import './senza.css';

const chapters = ['Introduction', 'Future context', 'Design exploration', 'Wearable',
  'Ecosystem', 'Episode', 'Consultant interface', 'Spatial interaction', 'Prototyping', 'Reflection'];
const uiBase = '/senza/ui/SENZA V2 — ';

function Screen({ name, alt, caption, onOpen }: { name: string; alt: string; caption: string; onOpen: (src:string,alt:string)=>void }) {
  const src = uiBase + name + '.png';
  return <figure className="sz-screen">
    <button className="sz-ui-open" type="button" onClick={() => onOpen(src, alt)} aria-label={'Enlarge ' + name + ' screen'}>
      <img src={src} alt={alt} width="1280" height={name === "Recording Review" ? 1023 : 1024} loading="lazy" decoding="async"/>
    </button>
    <figcaption>{caption}</figcaption>
  </figure>;
}

function Sketch({file,alt,caption,width,height}:{file:string;alt:string;caption:string;width:number;height:number}) {
  const [open, setOpen] = useState(false);
  const src = '/senza/product/sketches/' + file;
  return <figure>
    <button type="button" aria-label={'Enlarge ' + caption} onClick={() => setOpen(true)}>
      <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async"/>
    </button>
    <figcaption>{caption}</figcaption>
    {open && <Viewer src={src} alt={alt} close={() => setOpen(false)} />}
  </figure>;
}

function Chapter({ n, title, dark, children }: {
  n: number; title: string; dark?: boolean; children: ReactNode;
}) {
  return <section id={'chapter-' + n} className={dark ? 'sz-dark' : ''}>
    <header>
      <small>{String(n > 4 ? n - 1 : n).padStart(2, '0')}　/　{chapters[n - 1]}</small>
      <h2>{title}</h2>
    </header>
    {children}
  </section>;
}

function Flow({ steps }: { steps: string[][] }) {
  return <ol className="sz-flow">
    {steps.map(([name, explanation], i) => <li key={name}>
      <small>0{i + 1}</small><h3>{name}</h3><p>{explanation}</p>
    </li>)}
  </ol>;
}

export default function SenzaProject() {
  const reduced = useReducedMotion();
  const [openScreen, setOpenScreen] = useState<{src:string; alt:string} | null>(null);

  const showScreen = (src: string, alt: string) => setOpenScreen({ src, alt });
  const page = <div className="sz">
    <CustomCursor color="#161B1E"/>
    <ProjectNav title="SENZA" tone="paper" sections={{"chapter-1":"Introduction","chapter-3":"Wearable","chapter-7":"Interface","chapter-8":"Prototype"}} />
    <main>
      <section className="sz-dark sz-hero" id="chapter-1">
        <motion.div initial={reduced ? false : { y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.45, ease: 'easeOut' }}>
          <small>01　/　Speculative design <span>Scenario　2075</span></small>
          <div className="sz-title">
            <h1>SENZA</h1>
            <p>Understand what the mind <em>cannot explain.</em></p>
          </div>
        </motion.div>
        <div className="sz-wide"><Media ids={['hero']}/></div>
        <div className="sz-pair sz-intro">
            <p>A speculative wearable and digital ecosystem exploring how we might capture, reconstruct and understand personal experiences through spatial interaction.</p>
            <small>Product Design · Speculative Design<br/>UI/UX Design · Interaction Design<br/>Creative Technology</small>
        </div>
      </section>

      <Chapter n={2} title="Understanding the Unexplainable">
        <div className="sz-pair">
          <p>What changed first, the movement of the crowd or the feeling of losing your balance? Even moments later, it can be hard to put sensations in order.</p>
          <p>Set in 2075, SENZA imagines a way to revisit an episode with a consultant. A wearable would record aspects of the experience, giving both people a starting point for talking about what happened.</p>
        </div>
        <div className="sz-panoramas"><Media ids={['context']}/><Media ids={['scenario']}/></div>
      </Chapter>

      <Chapter n={3} title="Exploring the Physical Form">
        <p>Where could a device sit comfortably on the body? These concept illustrations explore placement, proportions and material character. They do not document physical testing or manufactured parts.</p>
        <div className="sz-sketches">
          <Sketch width={1531} height={1027} file="01-concept-directions.png" alt="Concept illustration sheet exploring alternative SENZA wearable shapes and attachment forms." caption="Concept illustration · early directions"/>
          <Sketch width={1536} height={1024} file="03-iterations.png" alt="Concept illustration showing SENZA wearable iterations and handwritten design notes." caption="Concept illustration · form iterations"/>
          <Sketch width={1448} height={1086} file="04-form-explorations.png" alt="Concept illustration sheet comparing several ear-worn SENZA form studies." caption="Concept illustration · form exploration"/>
        </div>
        <div className="sz-pair sz-wearable">
          <Media ids={['final']} caption="Wearable · concept render"/>
          <Media ids={['body']} caption="Ear placement · 2075 concept"/>
        </div>
      </Chapter>

      <Chapter n={5} title="From Experience to Understanding">
        <p>The concept connects a private experience to a shared conversation. The individual’s own account stays central at every step.</p>
        <Flow steps={[
          ['Wear', 'The individual wears SENZA in daily life.'],
          ['Capture', 'During an episode, the device would register changes around the wearer.'],
          ['Organize', 'A record would bring those changes together in time order.'],
          ['Meet', 'The individual brings the episode to a consultation.'],
          ['Explore', 'Together they compare the record with remembered sensations and discuss possible triggers.'],
        ]}/>
        <div className="sz-ui-gallery">
          <Screen name="Device Calibration" alt="SENZA device calibration screen with the wearable shown between setup panels." caption="Device Calibration" onOpen={showScreen}/>
          <Screen name="Sensory Capture" alt="SENZA V2 sensory capture interface." caption="Sensory Capture · episode recording." onOpen={showScreen}/>
          <Screen name="Experience Library" alt="SENZA V2 experience library interface." caption="Experience Library · browsing recorded experiences." onOpen={showScreen}/>
          <Screen name="Sharing & Permissions" alt="SENZA V2 sharing and permissions interface." caption="Sharing & Permissions · consultant access." onOpen={showScreen}/>
        </div>
      </Chapter>

      <Chapter n={6} dark title="Making Data Meaningful">
        <p>Three views offer different ways to revisit the same moment. They invite questions about the experience. None can diagnose a condition or establish a cause.</p>
        {([
          ['crowd', 'Crowd Density', 'How did the concentration of people around the wearer change during the episode?', 'Environment · concentration'],
          ['tilt', 'Vestibular Tilt', 'Which way did the wearer feel they were tilting, and how strong was that sensation?', 'Orientation · direction and magnitude'],
          ['drift', 'Spatial Drift', 'How did movement through the space change direction over time?', 'Movement · path over time'],
        ] as const).map(([id, name, question, legend]) => <div className="sz-pair sz-layer" key={id}>
          <Media ids={[id]} caption={legend}/>
          <div><h3>{name}</h3><p>{question}</p></div>
        </div>)}
        <h3>The episode timeline</h3>
        <Screen name="Recording Review" alt="SENZA V2 recording review interface." caption="Recording Review · revisiting a captured experience." onOpen={showScreen}/>
      </Chapter>

      <Chapter n={7} title="Designed for Exploration">
        <p>The consultant interface pairs a light workspace with hybrid generative visualizations. The consultant and individual can move from an overview to a particular moment, compare views and discuss what feels familiar or unexpected.</p>
        <div className="sz-ui-feature"><Screen name="Experience Reconstruction" alt="SENZA V2 Experience Reconstruction interface." caption="Experience Reconstruction · spatial review workspace. The V2 interface concept for spatial reconstruction." onOpen={showScreen}/></div>
        <div className="sz-ui-feature"><Screen name="Clinician Investigation" alt="SENZA V2 clinician investigation interface." caption="Clinician Investigation · consultant-facing review." onOpen={showScreen}/></div>
      </Chapter>

      <Chapter n={8} dark title="Beyond the Screen">
        <div className="sz-pair sz-working">
          <div><Media ids={['selection','zoom','rotation','tracking']}/></div>
          <figure className="sz-demo-video">
            <small>Working prototype　/　Monitor</small>
            <video width="1106" height="1250" controls playsInline preload="none" poster="/senza/hci-demo-poster.jpg" aria-label="Screen-based SENZA interface and hand gesture prototype demonstration">
              <source src="/senza/hci-demo.mp4" type="video/mp4"/>
              Your browser does not support this video.
            </video>
            <figcaption>Screen-based prototype demonstration · Interface navigation using hand tracking on a conventional display.</figcaption>
          </figure>
        </div>
        <div className="sz-pair sz-station">
          <div><small>Envisioned interaction　/　2075</small><h3>A spatial workstation</h3>
          <p>In the envisioned holographic workspace, a consultant could select a layer, zoom in and rotate the view with hand movements. The monitor prototype explores gesture navigation. The individual gestures shown here are design proposals.</p></div>
          <Media ids={['station']}/>
        </div>
      </Chapter>

      <Chapter n={9} title="Bridging Concept and Reality">
        <p>I used TouchDesigner, MediaPipe and the Twozero workflow to explore how hand movements could guide an interface on a monitor. The prototype tests the interaction. It does not validate the wearable’s proposed sensing technology.</p>
        <Flow steps={[
          ['Input', 'A hand movement starts the interaction.'],
          ['Tracking', 'MediaPipe tracks the hand for gesture input.'],
          ['Response', 'The TouchDesigner prototype uses that input to navigate the on-screen experience.'],
        ]}/>
        <Media ids={['network','architecture','processing']}/>
      </Chapter>

      <Chapter n={10} dark title="Designing Beyond the Screen">
        <div className="sz-product-hero"><Media ids={['closing']} caption="SENZA in the imagined Mumbai of 2075."/></div>
        <div className="sz-pair">
          <p>The wearable asks what we might be able to record. The interface asks how two people could make sense of it together.</p>
          <p>Building a working gesture prototype let me explore one part of that future with tools available today. The open question is how to give someone room to disagree with a visualization when it differs from what they remember.</p>
        </div>
        <Link to="/"><ArrowLeft size={18} aria-hidden/>Back to portfolio</Link>
      </Chapter>
    </main>
    {openScreen && <Viewer {...openScreen} close={() => setOpenScreen(null)} />}
    <NextProjectReveal id="disco" title="G-400" category="UI/UX & Hardware Redesign"
      image="/images/g400/renders/render_1.webp" link="/project/disco" color="#E8DCC4"/>
  </div>;
  return <PageTransition>{page}</PageTransition>;
}
