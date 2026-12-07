import {useEffect,useRef,useState} from 'react';
import {Pause,Play} from 'lucide-react';

/**
 * Short, silent brand loop shown in exactly one place. Native-resolution sources only (no upscales):
 * 1080p for wide screens, 720p for small screens. Plays only while on screen; always pausable;
 * reduced motion shows the still poster until the visitor presses play. Never blurred or scaled for effect.
 */
type Props={name:string;label:string;className?:string;aspect?:string;position?:string;depth?:boolean};

export default function AmbientVideo({name,label,className='',aspect='16 / 9',position='50% 50%',depth=true}:Props){
 const box=useRef<HTMLDivElement>(null),video=useRef<HTMLVideoElement>(null);
 const [playing,setPlaying]=useState(false);
 const userPaused=useRef(false);
 const base=`/experience/${name}`;

 useEffect(()=>{
  const v=video.current,el=box.current;if(!v||!el)return;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  if(reduced.matches)userPaused.current=true;
  const io=new IntersectionObserver(([e])=>{
   if(e.isIntersecting&&!userPaused.current){if(v.preload!=='auto'){v.preload='auto';}v.play().then(()=>setPlaying(true)).catch(()=>setPlaying(false));}
   else if(!e.isIntersecting){v.pause();setPlaying(false);}
  },{threshold:.35});
  io.observe(el);
  return()=>io.disconnect();
 },[]);

 const toggle=()=>{const v=video.current;if(!v)return;if(v.paused){userPaused.current=false;v.play().then(()=>setPlaying(true)).catch(()=>{});}else{userPaused.current=true;v.pause();setPlaying(false);}};
 const tilt=(e:React.PointerEvent<HTMLDivElement>)=>{if(!depth||e.pointerType!=='mouse'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--tx',(((e.clientY-r.top)/r.height-.5)*-4).toFixed(2)+'deg');e.currentTarget.style.setProperty('--ty',(((e.clientX-r.left)/r.width-.5)*5).toFixed(2)+'deg');};
 const reset=(e:React.PointerEvent<HTMLDivElement>)=>{e.currentTarget.style.setProperty('--tx','0deg');e.currentTarget.style.setProperty('--ty','0deg');};

 return <div ref={box} className={`ambient-video ${className}`} style={{'--aspect':aspect,'--pos':position} as React.CSSProperties} onPointerMove={tilt} onPointerLeave={reset}>
  <video ref={video} muted loop playsInline preload="metadata" poster={`${base}-poster-1920.webp`} aria-label={label} disablePictureInPicture>
   <source src={`${base}-720.mp4`} type="video/mp4" media="(max-width: 799px)"/>
   <source src={`${base}-1080.mp4`} type="video/mp4"/>
  </video>
  <button type="button" className="ambient-video-toggle" onClick={toggle} aria-label={playing?`Pause video: ${label}`:`Play video: ${label}`}>{playing?<Pause size={13}/>:<Play size={13}/>}</button>
 </div>;
}
