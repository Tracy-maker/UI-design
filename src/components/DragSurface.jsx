import React,{useRef} from "react";
export default function DragSurface({onMove,onStart,onEnd,label,children}){
 const active=useRef(null);
 const finish=e=>{if(active.current?.id!==e.pointerId)return;active.current=null;onEnd?.();if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId)};
 return <div className="scene-drag-surface" data-scene-controls tabIndex={0} role="group" aria-label={label} onPointerDown={e=>{if(e.button!==0||active.current)return;e.preventDefault();e.currentTarget.focus({preventScroll:true});e.currentTarget.setPointerCapture(e.pointerId);active.current={id:e.pointerId,x:e.clientX,y:e.clientY};onStart?.()}} onPointerMove={e=>{const p=active.current;if(!p||p.id!==e.pointerId)return;onMove(e.clientX-p.x,e.clientY-p.y,e.currentTarget.getBoundingClientRect());p.x=e.clientX;p.y=e.clientY}} onPointerUp={finish} onPointerCancel={finish} onLostPointerCapture={()=>{active.current=null;onEnd?.()}} onKeyDown={e=>{const v={ArrowLeft:[-24,0],ArrowRight:[24,0],ArrowUp:[0,-24],ArrowDown:[0,24]}[e.key];if(v){e.preventDefault();onMove(...v,e.currentTarget.getBoundingClientRect())}}}>{children}</div>
}
