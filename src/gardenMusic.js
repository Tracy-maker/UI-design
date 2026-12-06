// Original, quiet piano-like garden music; no remote audio or autoplay.
export function createGardenMusic(){
 let ctx,gain,timer,next=0,index=0;const voices=new Set();
 const chords=[[48,55,64,67],[45,52,60,64],[41,48,57,64],[43,50,59,62]];
 const melody=[76,null,74,72,null,67,69,null,72,null,76,74,null,72,67,null,69,null,72,76,null,74,72,null,71,null,74,67,null,69,72,null];
 function note(n,t,d,v){if(n===null)return;const g=ctx.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.025);g.gain.exponentialRampToValueAtTime(.0001,t+d);g.connect(gain);const fundamental=440*2**((n-69)/12);
 for(const [multiple,level] of [[1,1],[2,.12],[3,.035]]){const o=ctx.createOscillator(),h=ctx.createGain();o.type="sine";o.frequency.value=fundamental*multiple;h.gain.value=level;o.connect(h);h.connect(g);voices.add(o);o.onended=()=>{voices.delete(o);o.disconnect();h.disconnect();if(multiple===1)g.disconnect()};o.start(t);o.stop(t+d+.04)}}
 function schedule(){if(!ctx||ctx.state!=="running")return;if(next<ctx.currentTime-.25)next=ctx.currentTime+.05;while(next<ctx.currentTime+.25){if(index%8===0)chords[Math.floor(index/8)%4].forEach((n,i)=>note(n,next+i*.12,4.5,.028));if(index%8===4)note(chords[Math.floor(index/8)%4][1],next,2.4,.022);note(melody[index%32],next,1.9,.048);index++;next+=.72}}
 async function start(){const C=window.AudioContext||window.webkitAudioContext;if(!C)throw Error("Audio unsupported");if(!ctx){ctx=new C();gain=ctx.createGain();gain.gain.value=.48;gain.connect(ctx.destination)}await ctx.resume();if(ctx.state!=="running")throw Error("Audio blocked");next=ctx.currentTime+.05;if(!timer)timer=setInterval(schedule,100);schedule()}
 function stop(){clearInterval(timer);timer=null;voices.forEach(o=>{try{o.stop()}catch{}});voices.clear();if(ctx?.state==="running")ctx.suspend().catch(()=>{})}
 return {start,stop,dispose(){stop();if(ctx&&ctx.state!=="closed")ctx.close().catch(()=>{})}};
}
