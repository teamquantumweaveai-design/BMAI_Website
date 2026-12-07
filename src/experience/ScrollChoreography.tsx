import {useEffect} from 'react';
import {useLocation} from 'react-router-dom';

/** Reveal actual content units across the site, including routes mounted after Suspense. */
export default function ScrollChoreography(){
 const {pathname}=useLocation();
 useEffect(()=>{
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');let scheduled=0;
  // Phones have no cursor tilt or scrubbed film, so they get their own scroll-linked effects:
  // where the browser supports scroll-driven CSS animations, cards unfold, headings wipe in and visuals zoom
  // exactly with the finger; elsewhere they fall back to the one-time slide-in.
  const mobile=window.matchMedia('(max-width: 799px)').matches;
  const linked=mobile&&!reduced.matches&&typeof CSS!=='undefined'&&CSS.supports('animation-timeline: view()');
  const MOBILE_UNITS='main section .grid>div, main .program-stack>div, main .capability-track>div, main .story-film-readable>article, main .story-film-allsteps>li, main #ventures .rounded-3xl';
  const MOBILE_MEDIA='main .program-visual, main .qw-film, main .venture-media, main .story-film-frame';
  // Never animate inside pinned (sticky) scenes: their position is driven by scroll already.
  const skip=mobile?'.brand-hero,.serve-track,[role="dialog"]':'.cinematic-story,.capability-scroll,.program-stack,.brand-hero,[role="dialog"]';
  const observed=new Set<Element>();
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('motion-entered');observer.unobserve(entry.target);}}),{threshold:.06,rootMargin:'0px 0px -25px 0px'});
  const reveal=(element:HTMLElement,kind:string,delay:number)=>{element.classList.add('motion-unit');element.dataset.reveal=kind;element.style.setProperty('--reveal-delay',`${delay}ms`);if(reduced.matches)element.classList.add('motion-entered');else observer.observe(element);};
  const scan=()=>{
   document.querySelectorAll<HTMLElement>('main section h2, #focus .grid>div, #believe .grid>div, #why-brandmint .grid>div, #partners .lg\\:col-span-8, #ventures .lg\\:col-span-7, main:not(.editorial-home)>section:not(:first-child) h3, main:not(.editorial-home)>section:not(:first-child) p').forEach((element,index)=>{
    if(observed.has(element)||element.closest(skip))return;observed.add(element);
    if(linked&&element.tagName==='H2'){element.classList.add('m-wipe');return;}
    if(linked&&element.matches('#focus .grid>div, #believe .grid>div, #why-brandmint .grid>div')){element.classList.add('m-deck');return;}
    reveal(element,['rise','left','right','depth'][index%4],Math.min(index%3,2)*65);
   });
   if(!mobile)return;
   document.querySelectorAll<HTMLElement>(MOBILE_UNITS).forEach((element,index)=>{
    if(observed.has(element)||element.closest(skip)||element.classList.contains('motion-unit'))return;observed.add(element);
    if(linked){element.classList.add('m-deck');return;}
    element.classList.add('m-card');reveal(element,index%2?'right':'left',(index%2)*70);
   });
   if(linked)document.querySelectorAll<HTMLElement>(MOBILE_MEDIA).forEach(element=>{if(observed.has(element)||element.closest(skip))return;observed.add(element);element.classList.add('m-zoom');});
  };
  const mutation=new MutationObserver(()=>{cancelAnimationFrame(scheduled);scheduled=requestAnimationFrame(scan);});
  const main=document.getElementById('root');if(main)mutation.observe(main,{childList:true,subtree:true});scan();
  const focus=(e:FocusEvent)=>(e.target as HTMLElement).closest('.motion-unit')?.classList.add('motion-entered');document.addEventListener('focusin',focus);
  // Touch light: a soft glow ripples out from wherever the visitor taps (phones and tablets).
  const touch=(e:PointerEvent)=>{
   if(e.pointerType!=='touch'||reduced.matches)return;
   const dot=document.createElement('span');dot.className='touch-glow';dot.setAttribute('aria-hidden','true');
   dot.style.left=`${e.clientX}px`;dot.style.top=`${e.clientY}px`;
   dot.addEventListener('animationend',()=>dot.remove(),{once:true});document.body.appendChild(dot);
  };
  document.addEventListener('pointerdown',touch,{passive:true});
  return()=>{observer.disconnect();mutation.disconnect();cancelAnimationFrame(scheduled);document.removeEventListener('focusin',focus);document.removeEventListener('pointerdown',touch);
   document.querySelectorAll('.m-deck,.m-wipe,.m-zoom').forEach(e=>e.classList.remove('m-deck','m-wipe','m-zoom'));};
 },[pathname]);
 return null;
}
