import {useEffect,useRef} from 'react';
import {createPortal} from 'react-dom';

/**
 * Home-page cursor ("liquid lens").
 * - One white circle with mix-blend-mode: difference, so it inverts what is under it and reads on dark and light sections alike.
 * - Moves on a spring (slight overshoot, then settles) and stretches along its direction of travel like a drop of liquid.
 * - Grows into a lens over links and buttons and is gently pulled to their centre; shows a small label over the films.
 * - A tiny exact dot marks the real pointer position. A click squeezes the lens and lets it spring back.
 * Only for a fine pointer without reduced motion. Text fields keep the system text cursor. Mounted from Home.tsx only.
 */
const INTERACTIVE='a,button,summary,[role="button"],label,select';
const TEXT='input:not([type=button]):not([type=submit]):not([type=checkbox]):not([type=radio]),textarea,[contenteditable="true"]';
const BASE=22;

export default function HomeCursor(){
 const lens=useRef<HTMLDivElement>(null),dot=useRef<HTMLDivElement>(null),tag=useRef<HTMLDivElement>(null);

 useEffect(()=>{
  const fine=window.matchMedia('(pointer: fine)'),reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const l=lens.current,d=dot.current,t=tag.current;
  if(!l||!d||!t)return;
  let on=false,frame=0,last=performance.now(),seen=false;
  let x=-200,y=-200,px=-200,py=-200,vx=0,vy=0;      // pointer, lens position and velocity
  let size=BASE,sizeV=0,sizeGoal=BASE,press=1,pressGoal=1;
  let target:HTMLElement|null=null;

  const move=(e:PointerEvent)=>{
   if(!on||e.pointerType!=='mouse')return;
   x=e.clientX;y=e.clientY;
   if(!seen){px=x;py=y;vx=vy=0;seen=true;document.documentElement.classList.add('home-cursor-visible');}
   d.style.transform=`translate3d(${x}px,${y}px,0)`;
   if(!(e.target instanceof Element))return;
   const el=e.target as HTMLElement;
   const textField=el.closest(TEXT);
   const hit=textField?null:el.closest<HTMLElement>(INTERACTIVE);
   const media=!hit&&!textField?el.closest('.ambient-video,.story-film-frame,.qw-film svg'):null;
   target=hit;
   sizeGoal=textField?0:hit?Math.min(64,Math.max(46,hit.getBoundingClientRect().height+14)):media?78:BASE;
   const label=media?(media.closest('.story-film-frame')?'Scroll':media.closest('.qw-film')?'Watch':'Play'):'';
   if(t.textContent!==label)t.textContent=label;
   document.documentElement.classList.toggle('home-cursor-media',!!media);
   document.documentElement.classList.toggle('home-cursor-text',!!textField);
   document.documentElement.classList.toggle('home-cursor-link',!!hit);
  };
  const down=(e:PointerEvent)=>{if(on&&e.pointerType==='mouse')pressGoal=.72;};
  const up=()=>{pressGoal=1;};
  const leave=()=>{document.documentElement.classList.remove('home-cursor-visible');seen=false;};

  const tick=()=>{
   frame=requestAnimationFrame(tick);
   const now=performance.now(),dt=Math.min(.033,(now-last)/1000);last=now;
   if(!seen)return;
   // Goal: the pointer, or a point pulled toward the centre of a hovered control.
   let gx=x,gy=y;
   // Magnetic pull only for compact controls; wide links follow the pointer, and the pull never strays more than 14px.
   if(target){const b=target.getBoundingClientRect();if(b.width<=220&&b.height<=90){const cx=b.left+b.width/2,cy=b.top+b.height/2;
    gx=x+Math.max(-14,Math.min(14,(cx-x)*.7));gy=y+Math.max(-14,Math.min(14,(cy-y)*.7));}}
   // Spring: stiffness 340, damping 26 gives one soft overshoot then rest.
   const k=340,c=26;
   vx+=((gx-px)*k-vx*c)*dt;vy+=((gy-py)*k-vy*c)*dt;
   px+=vx*dt;py+=vy*dt;
   sizeV+=((sizeGoal-size)*260-sizeV*24)*dt;size+=sizeV*dt;
   press+=(pressGoal-press)*(1-Math.exp(-dt*18));
   // Liquid stretch along the direction of travel.
   const speed=Math.hypot(vx,vy),stretch=Math.min(.45,speed/2600),ang=Math.atan2(vy,vx);
   const s=Math.max(0,size)*press;
   l.style.transform=`translate3d(${px}px,${py}px,0) rotate(${ang}rad) scale(${((s/BASE)*(1+stretch)).toFixed(3)},${((s/BASE)*(1-stretch*.6)).toFixed(3)})`;
   t.style.transform=`translate3d(${px}px,${py}px,0)`;
  };

  const enable=()=>{
   const want=fine.matches&&!reduced.matches;
   if(want===on)return;on=want;
   document.documentElement.classList.toggle('home-cursor',on);
   if(on){last=performance.now();frame=requestAnimationFrame(tick);}
   else{cancelAnimationFrame(frame);leave();}
  };
  enable();
  fine.addEventListener('change',enable);reduced.addEventListener('change',enable);
  addEventListener('pointermove',move,{passive:true});addEventListener('pointerdown',down,{passive:true});addEventListener('pointerup',up,{passive:true});
  document.documentElement.addEventListener('pointerleave',leave);
  return()=>{cancelAnimationFrame(frame);fine.removeEventListener('change',enable);reduced.removeEventListener('change',enable);
   removeEventListener('pointermove',move);removeEventListener('pointerdown',down);removeEventListener('pointerup',up);document.documentElement.removeEventListener('pointerleave',leave);
   document.documentElement.classList.remove('home-cursor','home-cursor-visible','home-cursor-text','home-cursor-link','home-cursor-media');};
 },[]);

 // Portalled to <body> so page-level section effects (reveal, slide-in) never touch the cursor layers.
 return createPortal(<>
  <div ref={lens} className="home-cursor-lens" aria-hidden="true"/>
  <div ref={tag} className="home-cursor-tag" aria-hidden="true"/>
  <div ref={dot} className="home-cursor-dot" aria-hidden="true"/>
 </>,document.body);
}
