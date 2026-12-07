import {useEffect,useRef} from 'react';
import type {ReactNode} from 'react';

/** Each complete offer enters as a chapter. Pin only if its text and CTA fit on screen. */
export default function ProgramSequence({children}:{children:ReactNode}){
 const root=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  if(!root.current)return;
  const host=root.current,cards=[...host.children] as HTMLElement[],reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const size=()=>cards.forEach(card=>card.classList.toggle('program-can-pin',!reduced.matches&&window.innerWidth>=900&&card.offsetHeight+135<window.innerHeight));
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('program-entered');observer.unobserve(entry.target);}}),{threshold:.08,rootMargin:'0px 0px -35px 0px'});
  cards.forEach(card=>{card.classList.add('program-entry');observer.observe(card);});
  host.classList.add('sequence-ready');
  const resize=new ResizeObserver(size);cards.forEach(card=>resize.observe(card));window.addEventListener('resize',size);reduced.addEventListener('change',size);size();
  const focus=(e:FocusEvent)=>{const card=(e.target as HTMLElement).closest('.program-entry');card?.classList.add('program-entered');};host.addEventListener('focusin',focus);
  return()=>{observer.disconnect();resize.disconnect();window.removeEventListener('resize',size);reduced.removeEventListener('change',size);host.removeEventListener('focusin',focus);};
 },[]);
 return <div className="program-stack" ref={root}>{children}</div>;
}
