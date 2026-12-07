import {useEffect,useRef} from 'react';
import {useLocation} from 'react-router-dom';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
let controller:Lenis|null=null;
export function smoothTo(top:number,immediate=false){
 if(controller)controller.scrollTo(top,{immediate,force:true,duration:1.05});
 else window.scrollTo({top,behavior:'instant'});
}
export function suspendScroll(suspended:boolean){if(suspended)controller?.stop();else controller?.start();}
export default function SmoothScroll(){
 const location=useLocation(),previous=useRef(location.pathname);
 useEffect(()=>{
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  function setup(){controller?.destroy();controller=null;if(reduced.matches)return;controller=new Lenis({autoRaf:true,lerp:.085,smoothWheel:true,syncTouch:false,wheelMultiplier:.9,anchors:true,stopInertiaOnNavigate:true,prevent:node=>!!node.closest('[data-lenis-prevent],.cinema-dialog,.bm-voice-panel,[role="dialog"],.brand-nav .overflow-y-auto')});}
  setup();reduced.addEventListener('change',setup);
  const observer=new MutationObserver(()=>{if(document.body.style.overflow==='hidden')controller?.stop();else controller?.start();});observer.observe(document.body,{attributes:true,attributeFilter:['style']});
  return()=>{observer.disconnect();reduced.removeEventListener('change',setup);controller?.destroy();controller=null;};
 },[]);
 useEffect(()=>{if(previous.current!==location.pathname){previous.current=location.pathname;controller?.resize();if(!location.hash)smoothTo(0,true);}},[location.pathname,location.hash]);
 return null;
}
