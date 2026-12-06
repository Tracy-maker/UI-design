import React,{useRef,useEffect} from "react";
import {useGLTF,useAnimations} from "@react-three/drei";
import {useFrame,useThree} from "@react-three/fiber";
import {MathUtils} from "three";
import birdScene from "../../assets/3d/lowpoly_humming-bird_animated.glb";

export default function Bird({greeting,reduced}){
 const bird=useRef(),wave=useRef(0),prev=useRef(0);
 const {scene,animations}=useGLTF(birdScene);
 const {actions}=useAnimations(animations,bird);
 const {gl,viewport}=useThree();
 useEffect(()=>{const a=Object.values(actions).find(Boolean);if(a){a.play();return()=>a.stop()}},[actions]);
 useEffect(()=>{if(greeting)wave.current=1.6},[greeting]);
 useFrame(({clock},delta)=>{
  const b=bird.current;if(!b)return;const dt=Math.min(delta,.05),t=clock.getElapsedTime(),w=viewport.width,h=viewport.height;
  const x=w*.30+Math.sin(t*.5)*w*.11;
  const y=Math.sin(t*.8)*h*.09+h*.20;
  wave.current=Math.max(0,wave.current-dt);
  const bounce=wave.current>0&&!reduced?Math.sin(wave.current*Math.PI*3)*wave.current*.13:0;
  b.position.x=MathUtils.damp(b.position.x,reduced?w*.27:x,5,dt);b.position.y=MathUtils.damp(b.position.y,reduced?h*.2:y+bounce,5,dt);
  const dx=b.position.x-prev.current;if(Math.abs(dx)>.001)b.rotation.y=MathUtils.damp(b.rotation.y,dx>0?Math.PI/2:-Math.PI/2,8,dt);prev.current=b.position.x;
  b.scale.setScalar((gl.domElement.clientWidth<768?.2:.4)*(1+(reduced?0:wave.current*.08)));
  const a=Object.values(actions).find(Boolean);if(a)a.timeScale=reduced?0:wave.current>0?1.5:1;
 });
 return <primitive ref={bird} object={scene} scale={[.4,.4,.4]}/>;
}
