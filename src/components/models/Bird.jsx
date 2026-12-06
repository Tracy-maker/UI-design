import React,{useRef,useEffect} from "react";
import {useGLTF,useAnimations} from "@react-three/drei";
import {useFrame,useThree} from "@react-three/fiber";
import {Vector3,MathUtils} from "three";
import birdScene from "../../assets/3d/lowpoly_humming-bird_animated.glb";

export default function Bird({greeting,reduced,hitRef,dragRef}){
 const bird=useRef(),target=useRef({x:0,y:0,until:0}),wave=useRef(0),screen=useRef(null),start=useRef(null),projected=useRef(new Vector3()),prev=useRef(0);
 const {scene,animations}=useGLTF(birdScene);
 const {actions}=useAnimations(animations,bird);
 const {camera,gl,viewport}=useThree();
 useEffect(()=>{const a=Object.values(actions).find(Boolean);if(a){a.play();return()=>a.stop()}},[actions]);
 useEffect(()=>{if(greeting)wave.current=1.6},[greeting]);
 useEffect(()=>{const move=e=>{if(e.pointerType!=="mouse"||dragRef.current.active||e.target.closest?.("button,a,input,select,textarea,[data-scene-controls]"))return;const r=gl.domElement.getBoundingClientRect();if(!r.width||!r.height)return;target.current={x:MathUtils.clamp((e.clientX-r.left)/r.width*2-1,-.76,.76),y:MathUtils.clamp(1-(e.clientY-r.top)/r.height*2,-.55,.62),until:performance.now()+1400}};window.addEventListener("pointermove",move,{passive:true});return()=>window.removeEventListener("pointermove",move)},[gl,dragRef]);
 useFrame(({clock},delta)=>{
  const b=bird.current;if(!b)return;const dt=Math.min(delta,.05),t=clock.getElapsedTime(),w=viewport.width,h=viewport.height;
  const d=dragRef.current,held=d.active||d.until>performance.now();const follow=performance.now()<target.current.until&&!reduced;
  const x=held?d.x*w/2:follow?target.current.x*w*.36:w*.30+Math.sin(t*.5)*w*.11;
  const y=held?d.y*h/2:follow?target.current.y*h*.34:Math.sin(t*.8)*h*.09+h*.20;
  wave.current=Math.max(0,wave.current-dt);
  const bounce=wave.current>0&&!reduced?Math.sin(wave.current*Math.PI*3)*wave.current*.13:0;
  b.position.x=MathUtils.damp(b.position.x,reduced&&!held?w*.27:x,d.active?35:5,dt);b.position.y=MathUtils.damp(b.position.y,reduced&&!held?h*.2:y+bounce,d.active?35:5,dt);
  const dx=b.position.x-prev.current;if(Math.abs(dx)>.001)b.rotation.y=MathUtils.damp(b.rotation.y,dx>0?Math.PI/2:-Math.PI/2,8,dt);prev.current=b.position.x;
  b.scale.setScalar((gl.domElement.clientWidth<768?.2:.4)*(1+(reduced?0:wave.current*.08)));
  const a=Object.values(actions).find(Boolean);if(a)a.timeScale=reduced?0:wave.current>0?1.5:1;
  projected.current.copy(b.position).project(camera);const r=gl.domElement.getBoundingClientRect();if(hitRef.current){hitRef.current.style.left=r.left+(projected.current.x+1)*r.width/2+"px";hitRef.current.style.top=r.top+(1-projected.current.y)*r.height/2+"px";hitRef.current.style.visibility="visible"}
 });
 return <primitive ref={bird} object={scene} scale={[.4,.4,.4]}/>;
}
