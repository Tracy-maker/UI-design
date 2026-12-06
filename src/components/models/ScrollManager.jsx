import {useScroll} from "@react-three/drei";
import {useFrame} from "@react-three/fiber";
import gsap from "gsap";
import {useEffect,useRef} from "react";
export default function ScrollManager({section,onSectionChange}){
 const data=useScroll(),animating=useRef(false),fromScroll=useRef(null);
 useEffect(()=>{data.fill.classList.add("top-0","absolute")},[data.fill]);
 useEffect(()=>{
  if(fromScroll.current===section){fromScroll.current=null;return}
  fromScroll.current=null;animating.current=true;
  const tween=gsap.to(data.el,{duration:window.matchMedia("(prefers-reduced-motion: reduce)").matches?0:0.8,scrollTop:section*data.el.clientHeight,onComplete:()=>{animating.current=false}});
  return()=>{tween.kill();animating.current=false}
 },[section,data.el]);
 useFrame(()=>{
  if(animating.current)return;
  const current=Math.max(0,Math.min(data.pages-1,Math.round(data.el.scrollTop/Math.max(1,data.el.clientHeight))));
  if(current!==section){fromScroll.current=current;onSectionChange(current)}
 });
 return null;
}
