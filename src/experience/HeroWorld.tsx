import { useEffect, useRef, useState } from 'react';
import { Pause,Play } from 'lucide-react';
import LivingCurrent from './LivingCurrent';
export default function HeroWorld(){
 const host=useRef<HTMLDivElement>(null),video=useRef<HTMLVideoElement>(null);const [loaded,setLoaded]=useState(false),[playing,setPlaying]=useState(false);const stopped=useRef(false);
 useEffect(()=>{
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');let visible=false;
  const update=()=>{if(!video.current)return;if(visible&&!document.hidden&&!reduced.matches&&!stopped.current)video.current.play().catch(()=>{});else video.current.pause();};
  const observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;update();},{threshold:.1});if(host.current)observer.observe(host.current);
  const pointer=(e:PointerEvent)=>{if(!host.current||!visible||e.pointerType!=='mouse'||reduced.matches)return;host.current.style.setProperty('--hero-x',`${(e.clientX/window.innerWidth-.5)*-1.5}%`);host.current.style.setProperty('--hero-y',`${(e.clientY/window.innerHeight-.5)*-1}%`);};
  document.addEventListener('visibilitychange',update);reduced.addEventListener('change',update);window.addEventListener('pointermove',pointer,{passive:true});
  return()=>{observer.disconnect();document.removeEventListener('visibilitychange',update);reduced.removeEventListener('change',update);window.removeEventListener('pointermove',pointer);};
 },[]);
 return <><div className={`hero-cinema ${loaded?'motion-loaded':''}`} ref={host}><div className="hero-world"><img src="/experience/brandmint-workspace.webp" alt="BrandMint AI: connected messaging, AI workflows, customer records and scheduling"/><video ref={video} src="/experience/scene-02-connected-workflows.mp4" preload="metadata" muted loop playsInline aria-hidden="true" onLoadedData={()=>setLoaded(true)} onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)}/></div><LivingCurrent/><div className="hero-world-shade"/><div className="hero-world-orbit" aria-hidden="true"/></div><button type="button" className="hero-world-control" aria-label={playing?'Pause background animation':'Play background animation'} onClick={()=>{if(!video.current)return;if(playing){stopped.current=true;video.current.pause();}else{stopped.current=false;video.current.play().catch(()=>{});}}}>{playing?<Pause size={14}/>:<Play size={14}/>}<span>{playing?'Pause motion':'Play motion'}</span></button></>;
}
