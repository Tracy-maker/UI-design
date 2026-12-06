import React, { Suspense, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { motion } from "framer-motion";
import Shop from "./models/Shop";
import Loader from "../components/Loader";
import Section from "./models/Section";

const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
const Skills = () => {
  const [mode,setMode]=useState("rotate");
  const [auto,setAuto]=useState(()=>!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const controls=useRef({x:0,y:0,turn:0,tilt:0,reset:false,auto,dragging:false});
  const drag=useRef(null);
  const finish=e=>{if(drag.current?.id!==e.pointerId)return;drag.current=null;controls.current.dragging=false;if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId)};
  const adjust=(dx,dy)=>{const c=controls.current;if(mode==="move"){c.x=clamp(c.x+dx*.065,-9,9);c.y=clamp(c.y-dy*.065,-6,6)}else{c.turn+=dx*.012;c.tilt+=dy*.006}};
  const reset=()=>{const c=controls.current;c.x=0;c.y=0;c.turn=0;c.tilt=0;c.reset=true};
  const toggle=()=>{controls.current.auto=!auto;setAuto(!auto)};

  return (
    <Section>
      <motion.div
        className="flex-1 flex flex-col justify-center pt-2 sm:pt-8 lg:pr-4"
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <motion.h1
          className="font-black text-white lg:text-[70px] sm:text-[50px] xs:text-[40px] text-[30px] lg:leading-[98px] mt-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          My Goal
        </motion.h1>
        <motion.p
          className="text-white font-medium lg:text-[30px] sm:text-[24px] xs:text-[20px] text-[16px] lg:leading-[44px] mt-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          With a keen eye for detail and a love for aesthetics, I strive to
          deliver designs that not only look great but also provide an
          intuitive and enjoyable user experience. My goal is to help
          businesses enhance their digital presence and connect with their
          customers through engaging and effective UI design.
        </motion.p>
      </motion.div>

      <motion.div
        className="flex-1 w-full min-w-0 shop-interaction flex flex-col items-center justify-center"
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <div className="shop-toolbar" data-scene-controls>
          <span>EXPLORE THE LITTLE SHOP</span>
          <div className="shop-actions"><button type="button" aria-pressed={mode==="rotate"} onClick={()=>setMode("rotate")}>Rotate</button><button type="button" aria-pressed={mode==="move"} onClick={()=>setMode("move")}>Move</button><button type="button" aria-pressed={auto} onClick={toggle}>{auto?"Pause spin":"Resume spin"}</button><button type="button" onClick={reset}>Reset</button></div>
        </div>
        <div className="shop-stage" data-scene-controls tabIndex={0} role="group" aria-label="Interactive 3D shop. Drag or use arrow keys to move or rotate." onPointerDown={e=>{if(e.button!==0)return;e.stopPropagation();e.currentTarget.setPointerCapture(e.pointerId);drag.current={id:e.pointerId,x:e.clientX,y:e.clientY};controls.current.dragging=true}} onPointerMove={e=>{const p=drag.current;if(!p||p.id!==e.pointerId)return;adjust(e.clientX-p.x,e.clientY-p.y);drag.current={id:e.pointerId,x:e.clientX,y:e.clientY}}} onPointerUp={finish} onPointerCancel={finish} onLostPointerCapture={()=>{drag.current=null;controls.current.dragging=false}} onKeyDown={e=>{const steps={ArrowLeft:[-20,0],ArrowRight:[20,0],ArrowUp:[0,-20],ArrowDown:[0,20]};if(steps[e.key]){e.preventDefault();e.stopPropagation();adjust(...steps[e.key])}}}>
        <Canvas
          className="w-full h-full bg-transparent"
          camera={{ position: [0, 0, 5], fov: 75, near: 0.1, far: 1000 }}
        >
          <directionalLight intensity={4} position={[0, 0, 1]} />
          <Suspense fallback={<Loader />}>
            <Shop controls={controls}/>
          </Suspense>
        </Canvas>
        </div>
        <p className="shop-hint">Drag to {mode==="move"?"move the house":"turn the house"} · Touch or arrow keys work too.</p>
      </motion.div>
    </Section>
  );
};

export default Skills;
