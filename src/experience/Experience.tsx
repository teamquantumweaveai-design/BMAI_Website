import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MessageCircle, ChevronDown, MessageSquareText, UserRoundCheck, CalendarCheck2, ChartNoAxesCombined } from 'lucide-react';
import { HOME_COPY, STATS } from '@/lib/constants';
import HeroParticles from './HeroParticles';
import { smoothTo } from './SmoothScroll';

export { default as BrandStory } from "./CinematicStory";

/** What BrandMint AI does, in the order a customer experiences it. Shown as text beside the particle shapes. */
const HERO_STAGES=[
 {icon:MessageSquareText,key:'WhatsApp',title:'A customer enquires on WhatsApp',desc:'Messages from WhatsApp, your website and ads arrive in one place instead of getting lost.'},
 {icon:UserRoundCheck,key:'AI agent',title:'An AI agent replies and captures the lead',desc:'Instant, accurate answers. Customer details are saved to your records and your team is notified.'},
 {icon:CalendarCheck2,key:'appointments',title:'Follow-ups and appointments happen on time',desc:'Reminders go out automatically and bookings land on your calendar.'},
 {icon:ChartNoAxesCombined,key:'what is working',title:'You see what is working',desc:'Simple reports show enquiries, bookings and completed work, so you know what to improve next.'},
];

/** Words rise one by one; the key phrase is set in mint. */
function splitKey(text:string,key:string){const i=text.indexOf(key);const parts=i<0?[[text,false]]:[[text.slice(0,i),false],[key,true],[text.slice(i+key.length),false]] as [string,boolean][];let w=0;return parts.flatMap(([chunk,hot],pi)=>(chunk as string).split(/(\s+)/).filter(Boolean).map((word,wi)=>/^\s+$/.test(word)?' ':<span key={pi+'-'+wi} className={hot?'hw hot':'hw'} style={{'--w':w++} as React.CSSProperties}>{word}</span>));}

export function BrandHero(){
 const [paused,setPaused]=useState(false);
 const [stage,setStage]=useState(0);
 const [progress,setProgress]=useState(1);
 // Scroll progress goes to the particles through a ref, so scrolling never re-renders the hero.
 const progressRef=useRef(1);
 // Phones pin too (compact layout in CSS), so the shapes follow the visitor's scroll instead of playing by themselves.
 const canPin=()=>typeof window!=='undefined'&&window.innerHeight>=(window.innerWidth>=900?600:560)&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const [pinned,setPinned]=useState(canPin);
 const track=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  let raf=0;
  const update=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{
   const pin=canPin();setPinned(pin);
   if(!pin||!track.current){const v=window.matchMedia('(prefers-reduced-motion: reduce)').matches?4:1;progressRef.current=v;setProgress(v);return;}
   const r=track.current.getBoundingClientRect(),travel=track.current.offsetHeight-window.innerHeight;
   const p=Math.max(0,Math.min(1,-r.top/Math.max(1,travel)));
   // Hold each shape for a while, morph between them: 4 shapes over the travel.
   const x=p*3.6,base=Math.min(3,Math.floor(x)),fr=x-base,ease=Math.min(1,Math.max(0,(fr-.45)/.4));
   const value=1+Math.min(3,base+(base<3?ease:0));
   progressRef.current=value;setStage(Math.min(3,Math.round(value-1)));
   track.current.querySelector<HTMLElement>('.hero-stages')?.style.setProperty('--stage-fill',Math.max(0,Math.min(1,x-Math.min(3,Math.round(value-1)))).toFixed(3));
  });};
  window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);update();
  return()=>{cancelAnimationFrame(raf);window.removeEventListener('scroll',update);window.removeEventListener('resize',update);};
 },[]);
 const goStage=(i:number)=>{if(!pinned||!track.current){setStage(i);return;}const top=track.current.getBoundingClientRect().top+window.scrollY,travel=track.current.offsetHeight-window.innerHeight;smoothTo(top+travel*Math.min(.99,(i+.2)/3.6));};
 const reduced=typeof window!=='undefined'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 return <section className={`brand-hero particle-hero ${pinned?'hero-pinned':'hero-flow'} ${paused?'opening-paused':''}`} aria-labelledby="brand-title">
  <div className="hero-track" ref={track}><div className="hero-sticky">
   <div className="hero-topline"><span>Autonomous Ventures &amp; Business Systems Studio</span><span>BENGALURU, INDIA</span></div>
   <div className="hero-grid">
    <div className="hero-copy">
     <div className="hero-eyebrow"><span className="status-dot"/> Proven Expertise. Amplified by AI.</div>
     <h1 id="brand-title" className="split-title"><span className="w" style={{'--w':0} as React.CSSProperties}>Building Systems</span>{' '}<br/><span className="w" style={{'--w':1} as React.CSSProperties}>That Help</span>{' '}<em className="w" style={{'--w':2} as React.CSSProperties}>People Grow.</em></h1>
     <p className="handoff-tagline">{HOME_COPY.heroSubtitle}</p>
     <ol className="hero-stages" aria-label="What BrandMint AI does for your business">
      {HERO_STAGES.map((s,i)=>{const Icon=s.icon;return <li key={s.title} className={stage===i?'is-active':''} style={{'--i':i} as React.CSSProperties}>
       <button type="button" onClick={()=>goStage(i)} aria-current={stage===i?'step':undefined}><span className="hero-stage-icon"><Icon size={17}/></span><span className="hero-stage-text"><b>{s.title}</b><span>{s.desc}</span></span></button>
      </li>;})}
     </ol>
     <div className="hero-cta"><Link className="mint-button" to={HOME_COPY.cta[0].href}>{HOME_COPY.cta[0].label}</Link><a className="film-link" href="#brand-story"><span><ChevronDown size={15}/></span>See how it works</a></div>
    </div>
    <div className="hero-visual" role="img" aria-label={`Animated illustration. Scattered particles form, in turn: a WhatsApp icon with a reply bubble and tick, a customer profile with a check mark, a calendar with a booked slot, and a rising bar chart. Now showing: ${HERO_STAGES[stage].title}.`}>
     <HeroParticles progress={progress} progressRef={progressRef} paused={paused} autoplay={!pinned&&!reduced} onStage={pinned?undefined:setStage}/>
     <div className="hero-stage-headline" key={stage} aria-hidden="true"><span className="hero-stage-num">0{stage+1}<i>/ 04</i></span><p>{splitKey(HERO_STAGES[stage].title,HERO_STAGES[stage].key)}</p></div>
     <div className="hero-visual-caption" aria-hidden="true"><span>0{stage+1}</span>{['Enquiry','Lead captured','Appointment booked','Growth report'][stage]}</div>
     {pinned&&<div className="hero-progress" aria-hidden="true">{HERO_STAGES.map((_,i)=><i key={i} className={i<=stage?'on':''}/>)}</div>}
    </div>
   </div>
   <button type="button" className="hero-world-control" aria-label={paused?'Resume 3D motion':'Pause 3D motion'} aria-pressed={paused} onClick={()=>setPaused(!paused)}>{paused?'Resume motion':'Pause motion'}</button>
  </div></div>
  <div className="opening-information"><div className="opening-description"><p className="hero-description">{HOME_COPY.heroDescription}</p><details className="handoff-solution-detail"><summary>Our AI solutions in Bengaluru</summary><h2>AI Solutions &amp; Business<br/><em>Automation</em> <span className="hero-location">in Bangalore</span></h2><p>BrandMint AI provides AI solutions and AI business automation in Bangalore. We design AI agents, WhatsApp Business automation, AI opportunity mapping, AI executive assistant workflows, and AI-powered business growth systems that help teams streamline operations and grow.</p></details></div><div className="opening-actions"><p className="hero-services">AI Agents • WhatsApp Business Automation • Agentic AI Solutions</p><div className="hero-secondary"><a href={HOME_COPY.cta[1].href} target="_blank" rel="noopener noreferrer"><MessageCircle size={15}/>{HOME_COPY.cta[1].label}</a><Link to={HOME_COPY.cta[2].href}>{HOME_COPY.cta[2].label}</Link></div></div></div>
  <div className="hero-bottom"><span>Built for long-term value.</span><div className="hero-stats">{STATS.map(s=><div key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>)}</div></div>
 </section>;
}

export function ExperienceEffects(){
 const location=useLocation(); const halo=useRef<HTMLDivElement>(null),bar=useRef<HTMLDivElement>(null);
 useEffect(()=>{
   const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
   const fine=window.matchMedia('(pointer: fine)');
   const move=(e:PointerEvent)=>{if(!halo.current||!fine.matches||motion.matches)return;halo.current.style.transform=`translate3d(${e.clientX}px,${e.clientY}px,0)`;halo.current.classList.add('visible');halo.current.classList.toggle('over-control',!!(e.target as HTMLElement).closest('a,button,input,summary'));};
   const leave=()=>halo.current?.classList.remove('visible');
   let scrollFrame=0;
   // Reading progress: one small fixed bar moved with a transform (writing a CSS variable on <html> restyled the whole page every frame).
   let total=1;const measure=()=>{total=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);};measure();
   const scroll=()=>{cancelAnimationFrame(scrollFrame);scrollFrame=requestAnimationFrame(()=>{if(bar.current)bar.current.style.transform=`scaleX(${Math.min(1,window.scrollY/total).toFixed(4)})`;});};
   const sizeObserver=new ResizeObserver(()=>{measure();scroll();});sizeObserver.observe(document.body);
   window.addEventListener('scroll',scroll,{passive:true});scroll();
   window.addEventListener('pointermove',move,{passive:true});document.addEventListener('pointerleave',leave);
   const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');reveal.unobserve(e.target);}}),{threshold:.06});
   document.querySelectorAll('.editorial-home > section:not(.brand-hero):not(.cinematic-story), .editorial-home > div:not(.cinematic-after)').forEach(el=>{el.classList.add('reveal-section');reveal.observe(el);});
   // Cursor depth across every route (delegated, so lazily-loaded pages are included).
   // Cards tilt towards the pointer with a moving highlight; forms and video are never tilted.
   const CARD='main .program-stack>div, main .grid>div[class*="rounded"], main .capability-track>div, main div.rounded-2xl[class*="border"], main div.rounded-3xl[class*="border"], main .story-film-allsteps>li';
   const MAGNET='.mint-button, main a.rounded-full, main button.rounded-full, .story-film-play';
   let card:HTMLElement|null=null,magnet:HTMLElement|null=null;
   const resetCard=()=>{if(card){card.style.setProperty('--card-x','0deg');card.style.setProperty('--card-y','0deg');card.classList.remove('depth-hover');card=null;}};
   const resetMagnet=()=>{if(magnet){magnet.style.setProperty('--mx','0px');magnet.style.setProperty('--my','0px');magnet=null;}};
   // At most once per frame: mice can fire pointermove several times per frame, and each pass measures the card.
   let depthFrame=0,depthEvent:PointerEvent|null=null;
   const depth=(e:PointerEvent)=>{depthEvent=e;if(!depthFrame)depthFrame=requestAnimationFrame(()=>{depthFrame=0;if(depthEvent)applyDepth(depthEvent);});};
   const applyDepth=(e:PointerEvent)=>{
    if(e.pointerType!=='mouse'||motion.matches)return;
    const t=e.target as HTMLElement;
    const next=t.closest<HTMLElement>(CARD);
    const usable=next&&!next.querySelector('form,input,textarea,select,iframe,video,.capability-track,.program-stack')&&next.offsetWidth<1100?next:null;
    if(usable!==card)resetCard();
    if(usable){card=usable;card.classList.add('depth-card','depth-hover');const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;card.style.setProperty('--card-x',`${((y-.5)*-6).toFixed(2)}deg`);card.style.setProperty('--card-y',`${((x-.5)*7).toFixed(2)}deg`);card.style.setProperty('--light-x',`${(x*100).toFixed(1)}%`);card.style.setProperty('--light-y',`${(y*100).toFixed(1)}%`);}
    const m=t.closest<HTMLElement>(MAGNET);
    if(m!==magnet)resetMagnet();
    if(m){magnet=m;m.classList.add('magnetic');const r=m.getBoundingClientRect();m.style.setProperty('--mx',`${((e.clientX-r.left-r.width/2)*.18).toFixed(1)}px`);m.style.setProperty('--my',`${((e.clientY-r.top-r.height/2)*.28).toFixed(1)}px`);}
   };
   document.addEventListener('pointermove',depth,{passive:true});
   document.addEventListener('pointerleave',resetCard);
   // Sections rise into place once as they enter the view (IntersectionObserver + CSS transition),
   // instead of being measured and restyled on every scroll frame.
   const ENTER='main>section:not(.brand-hero):not(.story-film):not(#programs):not(#what-we-do):not(:first-child), main>section#programs>div>div:first-child, main>section#what-we-do>div>div:first-child';
   const entered=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('slide-settled');entered.unobserve(e.target);}}),{threshold:0,rootMargin:'0px 0px -8% 0px'});
   const tracked=new WeakSet<Element>();
   const enter=()=>{document.querySelectorAll<HTMLElement>(ENTER).forEach(s=>{if(tracked.has(s))return;tracked.add(s);if(motion.matches)return;const r=s.getBoundingClientRect();if(r.top<window.innerHeight)return;s.classList.add('slide-enter');entered.observe(s);});};
   let enterFrame=0;const enterObserver=new MutationObserver(()=>{cancelAnimationFrame(enterFrame);enterFrame=requestAnimationFrame(enter);});const root=document.getElementById('root');if(root)enterObserver.observe(root,{childList:true,subtree:true});enter();
   return()=>{window.removeEventListener('pointermove',move);document.removeEventListener('pointerleave',leave);window.removeEventListener('scroll',scroll);cancelAnimationFrame(scrollFrame);reveal.disconnect();document.removeEventListener('pointermove',depth);document.removeEventListener('pointerleave',resetCard);cancelAnimationFrame(depthFrame);resetCard();resetMagnet();entered.disconnect();sizeObserver.disconnect();enterObserver.disconnect();cancelAnimationFrame(enterFrame);};
 },[location.pathname]);
 return <><div ref={bar} className="reading-progress" aria-hidden="true"/><div ref={halo} className="cursor-halo" aria-hidden="true"><span/></div></>;
}