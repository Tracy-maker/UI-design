import React, { Suspense, useEffect, useState, useCallback, lazy } from "react";
import { Canvas } from "@react-three/fiber";
import { ScrollControls, Scroll } from "@react-three/drei";
import Menu from "./components/Menu";
import LoadingPage from "./components/models/LoadingPage";

const Bird = lazy(() => import("./components/models/Bird"));
const ScrollManager = lazy(() => import("./components/models/ScrollManager"));
const Interface = lazy(() => import("./components/models/Interface"));

const guideNotes=[
 "Welcome to the flower shop! Explore the blooming flower, then scroll to discover the design.",
 "Let’s explore the first design challenge.",
 "Clear navigation helps visitors find the right bouquet.",
 "See how product information fits on a mobile screen.",
 "Browse the original app screens in the project gallery.",
 "Try dragging the little shop. You can move it or rotate it!"
];
const App = () => {
  const [section, setSection] = useState(0);
  const [menuOpened, setMenuOpened] = useState(false);

  const [greeting,setGreeting]=useState(0);
  const [guideOpen,setGuideOpen]=useState(false);
  const [reduced,setReduced]=useState(()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const greet=useCallback(()=>{setGreeting(n=>n+1);setGuideOpen(true)},[]);
  useEffect(()=>{const q=window.matchMedia("(prefers-reduced-motion: reduce)");const change=()=>setReduced(q.matches);q.addEventListener("change",change);return()=>q.removeEventListener("change",change)},[]);
  useEffect(() => {
    setMenuOpened(false);
  }, [section]);

  return (
    <div className="w-full h-screen overflow-hidden bg-primary-gradient">
      <Menu
        onSectionChange={setSection}
        menuOpened={menuOpened}
        setMenuOpened={setMenuOpened}
      />
      <Suspense fallback={<LoadingPage />}>
        <Canvas shadows camera={{ position: [0, 0, 15], fov: 30 }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 10]} intensity={1} />
          <Bird greeting={greeting} onGreet={greet} reduced={reduced}/>
          <ScrollControls pages={6} damping={0.1}>
            <ScrollManager section={section} onSectionChange={setSection} />
            <Scroll html>
              <Interface setSection={setSection} />
            </Scroll>
          </ScrollControls>
        </Canvas>
      </Suspense>
      <aside className="bird-guide" aria-label="Hummingbird guide" data-scene-controls>
        {guideOpen&&<div className="bird-guide-panel"><div className="bird-guide-top"><span>YOUR LITTLE GUIDE · {section+1}/6</span><button type="button" onClick={()=>setGuideOpen(false)} aria-label="Close bird guide">×</button></div><p aria-live="polite">{guideNotes[section]}</p><div className="bird-guide-actions"><button type="button" onClick={()=>setSection(s=>Math.max(0,s-1))} disabled={section===0}>Previous</button><button type="button" onClick={()=>setSection(s=>Math.min(5,s+1))} disabled={section===5}>Next chapter →</button></div></div>}
        <button className="bird-guide-toggle" type="button" onClick={()=>{if(guideOpen)setGuideOpen(false);else greet()}} aria-expanded={guideOpen}><span aria-hidden="true">✦</span> {guideOpen?"Hide guide":"Say hello to the bird"}</button>
      </aside>
    </div>
  );
};

export default App;
