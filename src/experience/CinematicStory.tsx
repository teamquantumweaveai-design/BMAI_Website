import {useEffect,useRef,useState} from 'react';
import {ArrowDown,ArrowUpRight,Play,X} from 'lucide-react';
import {BUSINESS_GROWTH_COPY,WHY_BRANDMINT_COPY} from '@/lib/constants';
import {smoothTo} from './SmoothScroll';

/**
 * The business story film (native 1920x1080 source, 10 s). Shown once, here only.
 * Desktop: scroll position drives the footage forwards and backwards. Text stays as HTML outside the frame.
 * Mobile / reduced motion: the completed frame as a swipeable strip, readable chapters, and an optional player.
 */
const steps=BUSINESS_GROWTH_COPY.steps;
const MEDIA={
 scrub:'/experience/business-story-scrub-1080.mp4',
 film:'/experience/business-story-film-1080.mp4',
 start:'/experience/business-story-start-1920.webp',
 completeLarge:'/experience/business-story-complete-1920.webp',
 completeSmall:'/experience/business-story-complete-1280.webp',
};
const DURATION=10;
const chapters=[
 {title:'Understand the business',scene:'An owner and a consultant sit together over a laptop, talking through enquiries, customers and the day’s work.',body:'We start with conversations, not tools: who the customers are, how enquiries arrive and where time is lost.',key:'conversations, not tools',steps:[0,1],zone:[1.5,27]},
 {title:'Build the right system',scene:'A team member maps the workflow on screen, linking the website, marketing content and enquiry forms.',body:'The workflow is designed around how the business already runs — website, content, enquiries and records in one flow.',key:'how the business already runs',steps:[2],zone:[27,51]},
 {title:'Automate everyday work',scene:'A customer message becomes a customer record, a follow-up and a booked appointment while staff keep working.',body:'Enquiries turn into customer records, follow-ups and appointments without manual chasing.',key:'without manual chasing',steps:[],zone:[51.5,76.5]},
 {title:'Measure and improve',scene:'Two colleagues review a wall of reports — completed tasks, bookings and growth — and decide what to improve next.',body:'Owners see completed work and operational reports, then decide what to improve, document and scale.',key:'decide what to improve',steps:[3,4,5],zone:[77,99]},
];
// Same words, with the chapter's key phrase marked so it reads at a glance.
const marked=(text:string,key:string)=>{const i=text.indexOf(key);return i<0?text:<>{text.slice(0,i)}<mark>{key}</mark>{text.slice(i+key.length)}</>;};
const DESCRIPTION='Ten-second animated film. '+chapters.map((c,i)=>`Scene ${i+1}, ${c.title}: ${c.scene}`).join(' ');

export default function CinematicStory(){
 const host=useRef<HTMLElement>(null),track=useRef<HTMLDivElement>(null),video=useRef<HTMLVideoElement>(null),dialog=useRef<HTMLDialogElement>(null),film=useRef<HTMLVideoElement>(null);
 const [active,setActive]=useState(0);
 const canScrub=()=>typeof window!=='undefined'&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches&&window.matchMedia('(min-width: 800px)').matches;
 const [scrubbing,setScrubbing]=useState(canScrub);
 const isReduced=()=>typeof window!=='undefined'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const [reducedMotion,setReducedMotion]=useState(isReduced);
 const mobileFilm=useRef<HTMLVideoElement>(null);

 // Phones: the film plays itself (muted, looping, full width) while it is on screen, and pauses when it leaves.
 useEffect(()=>{
  const v=mobileFilm.current;if(!v)return;
  const io=new IntersectionObserver(([e])=>{if(e.isIntersecting)v.play().catch(()=>{});else v.pause();},{threshold:.35});
  io.observe(v);return()=>{io.disconnect();v.pause();};
 },[scrubbing,reducedMotion]);

 useEffect(()=>{
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const wide=window.matchMedia('(min-width: 800px)');
  const update=()=>{setScrubbing(canScrub());setReducedMotion(isReduced());};
  reduced.addEventListener('change',update);wide.addEventListener('change',update);
  return()=>{reduced.removeEventListener('change',update);wide.removeEventListener('change',update);};
 },[]);

 useEffect(()=>{
  let raf=0,target=0,shown=0,pending=false,ready=false,frame=0;
  const v=video.current;
  const enabled=()=>scrubbing;
  const progress=()=>{if(!track.current)return 0;const r=track.current.getBoundingClientRect(),travel=track.current.offsetHeight-window.innerHeight;return Math.max(0,Math.min(1,-r.top/Math.max(1,travel)));};
  const onScroll=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{
    if(!host.current)return;const p=enabled()?progress():1;
    // Only the chapter bar uses this value, so set it there (setting it on the section restyled the whole film every frame).
    host.current.querySelector<HTMLElement>('.story-film-nav')?.style.setProperty('--story-progress',p.toFixed(4));
    setActive(Math.min(chapters.length-1,Math.floor(p*chapters.length*0.9999)));
    target=p*(DURATION-.05);
  });};
  // Seek loop: ease towards the target time; only issue a new seek once the previous frame is decoded.
  const tick=()=>{raf=requestAnimationFrame(tick);if(!v||!ready||!enabled())return;const diff=target-shown;if(Math.abs(diff)<1/60)return;shown+=diff*.2;if(Math.abs(target-shown)<1/48)shown=target;if(!pending){pending=true;v.currentTime=shown;}};
  const seeked=()=>{pending=false;};
  const loaded=()=>{ready=true;onScroll();};
  v?.addEventListener('seeked',seeked);v?.addEventListener('loadeddata',loaded);
  if(v&&v.readyState>=2)ready=true;
  window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll);
  onScroll();raf=requestAnimationFrame(tick);
  return()=>{cancelAnimationFrame(raf);cancelAnimationFrame(frame);v?.removeEventListener('seeked',seeked);v?.removeEventListener('loadeddata',loaded);window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onScroll);};
 },[scrubbing]);

 const go=(i:number)=>{
  if(!track.current)return;
  if(!scrubbing){document.getElementById(`story-chapter-${i}`)?.scrollIntoView({block:'start'});return;}
  const top=track.current.getBoundingClientRect().top+window.scrollY,travel=track.current.offsetHeight-window.innerHeight;
  smoothTo(top+travel*(i+.5)/chapters.length);
 };
 const openFilm=()=>{dialog.current?.showModal();film.current?.play().catch(()=>{});};
 const closeFilm=()=>{film.current?.pause();dialog.current?.close();};
 // Pointer parallax: once per frame, and only on the two elements that use it (not the whole section).
 const look=useRef({frame:0,x:0,y:0});
 const pointer=(e:React.PointerEvent<HTMLElement>)=>{if(e.pointerType!=='mouse'||!scrubbing)return;const el=e.currentTarget,r=el.getBoundingClientRect(),l=look.current;l.x=(e.clientX-r.left)/r.width-.5;l.y=(e.clientY-r.top)/r.height-.5;
  if(l.frame)return;l.frame=requestAnimationFrame(()=>{l.frame=0;el.querySelectorAll<HTMLElement>('.story-film-caption,.story-film-marker').forEach(n=>{n.style.setProperty('--look-x',l.x.toFixed(3));n.style.setProperty('--look-y',l.y.toFixed(3));});});};
 const c=chapters[active];

 return <>
  <section ref={host} id="brand-story" className={`story-film cinematic-story ${scrubbing?'is-scrubbing':'is-static'}`} aria-labelledby="story-title" style={{'--zone-start':`${c.zone[0]}%`,'--zone-end':`${c.zone[1]}%`} as React.CSSProperties} onPointerMove={pointer}>
   <header className="story-film-intro"><span className="eyebrow">Inside BrandMint AI / How we work</span><h2 id="story-title">{BUSINESS_GROWTH_COPY.approachDesc}</h2><p>Understand the business → Build the right system → Automate everyday work → Measure and improve.</p></header>
   <div className="story-film-track" ref={track}><div className="story-film-sticky">
    {scrubbing&&<header className="story-film-head"><div className="story-film-caption" key={active} aria-live="polite">
      <span className="story-film-index">0{active+1} / 04</span>
      <h3>{c.title}</h3>
      <div><p>{marked(c.body,c.key)}</p>{c.steps.length>0&&<ul className="story-film-steps">{c.steps.map(s=><li key={s}><b>{steps[s].number}</b> {steps[s].title}</li>)}</ul>}</div>
    </div></header>}

    <div className="story-film-stage">
     <figure className="story-film-frame">
      {scrubbing
       ?<video ref={video} className="story-film-video" muted playsInline preload="auto" poster={MEDIA.start} aria-describedby="story-film-description" tabIndex={-1} disablePictureInPicture><source src={MEDIA.scrub} type="video/mp4"/></video>
       :!reducedMotion
       ?<video ref={mobileFilm} className="story-film-mobile" muted loop playsInline preload="metadata" poster={MEDIA.start} width={1920} height={1080} aria-describedby="story-film-description" disablePictureInPicture><source src={MEDIA.film} type="video/mp4"/></video>
       :<div className="story-film-strip" tabIndex={0} role="region" aria-label="The completed BrandMint business story. Swipe or scroll sideways to see all four stages." data-lenis-prevent><img src={MEDIA.completeSmall} srcSet={`${MEDIA.completeSmall} 1280w, ${MEDIA.completeLarge} 1920w`} sizes="(max-width: 799px) 213vh, 100vw" width={1920} height={1080} alt={DESCRIPTION} loading="lazy" decoding="async"/></div>}
      {scrubbing&&<><div className="story-film-focus" aria-hidden="true"/><div className="story-film-marker" aria-hidden="true"><span>{active+1}</span></div></>}
      <figcaption id="story-film-description" className="sr-only">{DESCRIPTION}</figcaption>
     </figure>
    </div>

    <div className="story-film-footer">
     <nav className="story-film-nav" aria-label="Business story chapters">
      {chapters.map((ch,i)=><button type="button" key={ch.title} aria-current={scrubbing&&active===i?'step':undefined} onClick={()=>go(i)} style={{flex:`${ch.zone[1]-ch.zone[0]} 1 0`,'--i':i} as React.CSSProperties}><span>0{i+1}</span>{ch.title}<i/></button>)}
     </nav>
     <div className="story-film-actions">
      <button type="button" className="story-film-play" onClick={openFilm}><Play size={14}/> Watch the 10-second film</button>
      {scrubbing&&<span className="scroll-cue">Scroll to move through the story <ArrowDown size={13}/></span>}
     </div>
    </div>
   </div></div>

   <div className="story-film-readable">
    {chapters.map((ch,i)=><article id={`story-chapter-${i}`} key={ch.title}>
     <span>0{i+1}</span>
     <div><h3>{ch.title}</h3><p>{marked(ch.body,ch.key)}</p></div>
    </article>)}
    <ol className="story-film-allsteps" aria-label={BUSINESS_GROWTH_COPY.approachTitle}>
     {steps.map((s,i)=><li id={`approach-${i}`} key={s.number}><span>{s.number}</span><div><h4>{s.title}</h4><p>{s.desc}</p></div></li>)}
    </ol>
    <a className="story-film-more" href="/business-growth">Explore the Business Growth System <ArrowUpRight size={15}/></a>
   </div>

   <dialog ref={dialog} className="story-film-dialog" aria-label="BrandMint AI business story film" onClose={()=>film.current?.pause()} onClick={e=>{if(e.target===e.currentTarget)closeFilm();}}>
    <div className="story-film-dialog-inner">
     <button type="button" className="story-film-close" onClick={closeFilm} aria-label="Close film"><X size={18}/></button>
     <video ref={film} controls playsInline preload="none" poster={MEDIA.start} aria-describedby="story-film-dialog-description"><source src={MEDIA.film} type="video/mp4"/></video>
     <p id="story-film-dialog-description">{DESCRIPTION} Includes the source soundtrack. Source: native 1920×1080.</p>
    </div>
   </dialog>
  </section>
  <div className="cinematic-after"><span className="eyebrow">Our promise</span><p>{WHY_BRANDMINT_COPY.promise}</p><details><summary>Our approach to AI</summary><p>{BUSINESS_GROWTH_COPY.aiPrinciple}</p></details></div>
 </>;
}
