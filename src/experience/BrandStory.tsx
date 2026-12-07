import { useEffect, useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, RotateCcw, Captions } from 'lucide-react';
import { WHY_BRANDMINT_COPY } from '@/lib/constants';
import sceneData from './story-scenes.json';

let offset=0;
export const STORY_SCENES=sceneData.map(scene=>{const start=offset;offset+=scene.duration;return {...scene,start};});
export const STORY_DURATION=offset;
export const STORY_TRANSCRIPT=[
 ...STORY_SCENES,
 {title:'Implement it.',copy:'We design AI agents, WhatsApp Business automation, AI opportunity mapping, AI executive assistant workflows, and AI-powered business growth systems that help teams streamline operations and grow.'},
];
export function formatTime(t:number){const seconds=Math.max(0,Math.floor(Number.isFinite(t)?t:0));return `${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`;}

export default function BrandStory(){
 const video=useRef<HTMLVideoElement>(null),panel=useRef<HTMLElement>(null),film=useRef<HTMLDivElement>(null);
 const [playing,setPlaying]=useState(false),[chapter,setChapter]=useState(0),[time,setTime]=useState(0),[muted,setMuted]=useState(true),[error,setError]=useState(false),[ended,setEnded]=useState(false);
 const [duration,setDuration]=useState(STORY_DURATION);
 const [captions,setCaptions]=useState(false);
 useEffect(()=>{const observer=new IntersectionObserver(([e])=>{if(!e.isIntersecting)video.current?.pause();},{threshold:.05});if(panel.current)observer.observe(panel.current);const hide=()=>{if(document.hidden)video.current?.pause();};document.addEventListener('visibilitychange',hide);return()=>{observer.disconnect();document.removeEventListener('visibilitychange',hide);};},[]);
 const progress=Math.min(100,time/duration*100);
 async function play(){if(!video.current)return;setError(false);try{if(video.current.paused){if(video.current.ended)video.current.currentTime=0;await video.current.play();}else video.current.pause();}catch{setError(true);}}
 async function seek(t:number){if(!video.current)return;setError(false);try{video.current.currentTime=Math.min(t,Math.max(0,duration-.05));setTime(t);await video.current.play();}catch{setError(true);}}
 async function fullscreen(){try{if(film.current?.requestFullscreen)await film.current.requestFullscreen();else (video.current as HTMLVideoElement & {webkitEnterFullscreen?:()=>void})?.webkitEnterFullscreen?.();}catch{/* Keep playback available when fullscreen is unsupported. */}}
 function toggleCaptions(){const enabled=!captions;setCaptions(enabled);if(video.current?.textTracks[0])video.current.textTracks[0].mode=enabled?'showing':'hidden';}
 return <section id="brand-story" className="brand-story" ref={panel} aria-labelledby="story-title">
  <div className="story-heading"><div><span className="section-kicker">INSIDE BRANDMINT AI</span><h2 id="story-title">Better systems.<br/><em>Built around your business.</em></h2></div><p>{WHY_BRANDMINT_COPY.promise}</p></div>
  <div className="story-stage">
   <div className={`story-film ${playing?'film-is-playing':''}`} ref={film}>
    <video ref={video} preload="none" muted={muted} playsInline poster="/experience/brandmint-connected-systems.webp" aria-label="BrandMint AI: enquiries become connected business workflows" onPlay={()=>{setPlaying(true);setEnded(false);}} onPause={()=>setPlaying(false)} onEnded={()=>{setPlaying(false);setEnded(true);}} onError={()=>setError(true)} onLoadedMetadata={()=>{const d=video.current?.duration;if(d&&Number.isFinite(d))setDuration(d);}} onTimeUpdate={()=>{const t=video.current?.currentTime||0;setTime(t);setChapter(STORY_SCENES.reduce((active,s,i)=>t>=s.start-.05?i:active,0));}}>
     <source src="/experience/brandmint-story.mp4" type="video/mp4"/>
     <track kind="captions" src="/experience/brandmint-story.vtt" srcLang="en" label="English"/>
    </video>
    <div className="film-top"><span>BrandMint AI <b> / THE SYSTEMS STORY</b></span><span>AI · AUTOMATION · GROWTH</span></div>
    <button type="button" className={`film-play ${playing?'is-playing':''}`} aria-label={playing?'Pause brand story':ended?'Replay brand story':'Play brand story'} onClick={play}>{playing?<Pause size={25}/>:ended?<RotateCcw size={25}/>:<Play size={25} fill="currentColor"/>}</button>
    <div className="film-controls"><button type="button" onClick={play} aria-label={playing?'Pause video':'Play video'}>{playing?<Pause size={17}/>:<Play size={17}/>}</button><span className="film-current-title">{STORY_SCENES[chapter].label}</span><span className="film-timer">{formatTime(time)} <span>/ {formatTime(duration)}</span></span><button type="button" onClick={toggleCaptions} aria-label={captions?'Hide captions':'Show captions'} aria-pressed={captions}><Captions size={17}/></button><button type="button" onClick={()=>setMuted(m=>!m)} aria-label={muted?'Enable video sound':'Mute video sound'} aria-pressed={!muted}>{muted?<VolumeX size={17}/>:<Volume2 size={17}/>}</button><button type="button" onClick={fullscreen} aria-label="View brand story fullscreen"><Maximize size={17}/></button></div>
    <input className="film-scrubber" type="range" aria-label="Seek through the brand story" aria-valuetext={`${formatTime(time)} of ${formatTime(duration)}`} min="0" max={duration} step="0.05" value={time} style={{'--film-progress':`${progress}%`} as React.CSSProperties} onChange={e=>{if(video.current){video.current.currentTime=Number(e.target.value);setTime(Number(e.target.value));}}}/>
   </div>
   <div className="story-chapters">{STORY_SCENES.map((c,i)=><button type="button" key={c.id} onClick={()=>seek(c.start)} aria-pressed={chapter===i} className={chapter===i?'chapter active':'chapter'}><span className="chapter-time">{formatTime(c.start)} <span>{c.label}</span></span><strong>{c.title}</strong><p>{c.copy}</p></button>)}<div className="story-outcome"><span className="section-kicker">BUILT FOR LONG-TERM VALUE</span><p>Build systems that can be documented, taught and scaled.</p></div></div>
  </div>
  {error&&<p role="status" className="film-error">The film could not play in this browser. <a href="/experience/brandmint-story.mp4" target="_blank" rel="noopener noreferrer">Open the video</a> or read the story below.</p>}
  <details className="story-transcript"><summary>Read the brand story</summary><div>{STORY_TRANSCRIPT.map(c=><p key={c.title}><strong>{c.title}</strong>{c.copy}</p>)}</div></details>
 </section>;
}
