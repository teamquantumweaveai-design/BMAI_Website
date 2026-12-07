import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import {smoothTo} from './SmoothScroll';
export default function ScrollRail({children}:{children:ReactNode}){
 const host=useRef<HTMLDivElement>(null),sticky=useRef<HTMLDivElement>(null);
 useEffect(()=>{const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');let frame=0;
  const update=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{if(!host.current||!sticky.current)return;const track=sticky.current.firstElementChild as HTMLElement;if(!track)return;if(reduced.matches||window.innerWidth<800){track.style.transform='';return;}const rect=host.current.getBoundingClientRect();if(rect.bottom<0||rect.top>window.innerHeight)return;const travel=host.current.offsetHeight-window.innerHeight;const progress=Math.max(0,Math.min(1,-rect.top/Math.max(1,travel)));const distance=track.scrollWidth-sticky.current.clientWidth;track.style.transform=`translate3d(${-distance*progress}px,0,0)`;sticky.current.querySelector<HTMLElement>('.rail-indicator b')?.style.setProperty('--rail-progress',progress.toFixed(4));});};
  window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);reduced.addEventListener('change',update);update();return()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',update);window.removeEventListener('resize',update);reduced.removeEventListener('change',update);};
 },[]);
 function focus(e:React.FocusEvent){if(window.innerWidth<800||window.matchMedia('(prefers-reduced-motion: reduce)').matches||!host.current||!sticky.current)return;const card=(e.target as HTMLElement).closest('.capability-track > div');const cards=[...(sticky.current.querySelector('.capability-track')?.children||[])];const index=cards.indexOf(card);if(index<0)return;const top=host.current.getBoundingClientRect().top+window.scrollY;smoothTo(top+(host.current.offsetHeight-window.innerHeight)*index/Math.max(1,cards.length-1),true);sticky.current.scrollLeft=0;}
 return <div className="capability-scroll" ref={host} onFocusCapture={focus}><div className="capability-sticky" ref={sticky}>{children}<div className="rail-indicator" aria-hidden="true"><span>SCROLL TO EXPLORE OUR CAPABILITIES</span><i><b/></i></div></div></div>;
}
