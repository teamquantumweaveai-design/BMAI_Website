import { useEffect, useRef, useState } from 'react';
import { Pause,Play } from 'lucide-react';

export default function HeroMotion(){
 const host=useRef<HTMLDivElement>(null),video=useRef<HTMLVideoElement>(null);
 const [loaded,setLoaded]=useState(false),[playing,setPlaying]=useState(false);
 const stopped=useRef(false);
 useEffect(()=>{
   const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');let visible=false;
   const update=()=>{if(!video.current)return;if(visible&&!document.hidden&&!reduced.matches&&!stopped.current)video.current.play().catch(()=>{});else video.current.pause();};
   const observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;update();},{threshold:.1});
   if(host.current)observer.observe(host.current);
   document.addEventListener('visibilitychange',update);reduced.addEventListener('change',update);
   return()=>{observer.disconnect();document.removeEventListener('visibilitychange',update);reduced.removeEventListener('change',update);};
 },[]);
 const pointer=(e:React.PointerEvent<HTMLDivElement>)=>{if(e.pointerType!=='mouse'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--tilt-x',`${((e.clientY-r.top)/r.height-.5)*-5}deg`);e.currentTarget.style.setProperty('--tilt-y',`${((e.clientX-r.left)/r.width-.5)*7}deg`);};
 const reset=()=>{host.current?.style.setProperty('--tilt-x','0deg');host.current?.style.setProperty('--tilt-y','0deg');};
 return <div ref={host} className={`hero-motion ${loaded?'motion-loaded':''}`} onPointerMove={pointer} onPointerLeave={reset}>
  <div className="hero-motion-frame"><img src="/experience/brandmint-workspace.webp" alt="BrandMint AI business workspace with connected messaging, AI workflows, customer records and scheduling"/><video ref={video} src="/experience/scene-02-connected-workflows.mp4" preload="metadata" muted loop playsInline aria-label="Animated preview of connected BrandMint AI workflows" onLoadedData={()=>setLoaded(true)} onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)}/><div className="hero-motion-shade"/><span className="motion-frame-label">BRANDMINT AI <span>THE CONNECTED BUSINESS</span></span><button type="button" className="hero-motion-control" aria-label={playing?'Pause hero animation':'Play hero animation'} onClick={()=>{if(!video.current)return;if(playing){stopped.current=true;video.current.pause();}else{stopped.current=false;video.current.play().catch(()=>{});}}}>{playing?<Pause size={15}/>:<Play size={15}/>}</button></div>
  <div className="motion-caption caption-input"><span>WhatsApp Business Automation</span><small>Enquiries. Connected.</small></div><div className="motion-caption caption-output"><span>AI Agents &amp; Business Systems</span><small>Workflows. Simplified.</small></div>
 </div>;
}
