// Original ambient melody, generated locally; no remote audio dependency.
export function createGardenMusic(){
 let ctx,gain,timer,next=0,index=0;const voices=new Set();
 const chords=[[48,60,64,67],[45,57,60,64],[41,53,57,60],[43,55,59,62]],melody=[72,76,79,76,74,72,69,72,69,72,76,72,67,69,72,74,69,72,76,72,65,69,72,69,67,71,74,71,69,67,64,67];
 function note(n,t,d,v){const o=ctx.createOscillator(),g=ctx.createGain();o.type="sine";o.frequency.value=440*2**((n-69)/12);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.045);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(gain);voices.add(o);o.onended=()=>{voices.delete(o);o.disconnect();g.disconnect()};o.start(t);o.stop(t+d+.03)}
 function schedule(){if(!ctx||ctx.state!=="running")return;if(next<ctx.currentTime-.25)next=ctx.currentTime+.05;while(next<ctx.currentTime+.3){if(index%8===0)chords[Math.floor(index/8)%4].forEach((n,i)=>note(n,next+i*.04,3.7,.04));note(melody[index%32],next,1.15,.075);index++;next+=.48}}
 async function start(){const C=window.AudioContext||window.webkitAudioContext;if(!C)throw Error("Audio unsupported");if(!ctx){ctx=new C();gain=ctx.createGain();gain.gain.value=.75;gain.connect(ctx.destination)}await ctx.resume();if(ctx.state!=="running")throw Error("Audio blocked");next=ctx.currentTime+.05;if(!timer)timer=setInterval(schedule,100);schedule()}
 function stop(){clearInterval(timer);timer=null;voices.forEach(o=>{try{o.stop()}catch{}});voices.clear();if(ctx?.state==="running")ctx.suspend().catch(()=>{})}
 return {start,stop,dispose(){stop();if(ctx&&ctx.state!=="closed")ctx.close().catch(()=>{})}};
}
