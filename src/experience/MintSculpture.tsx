import { useEffect, useRef, useState } from 'react';

export default function MintSculpture() {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready,setReady]=useState(false);
  useEffect(()=>{
    let disposed=false, frame=0, visible=true;
    let scene: Awaited<ReturnType<typeof import('./mintScene')['createMintScene']>> | undefined;
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointer={x:0,y:0}; const start=performance.now();
    function tick(){ if(disposed||!scene||!visible||document.hidden)return; scene.renderAt(reduced.matches?5:(performance.now()-start)/1000,pointer.x,pointer.y); if(!reduced.matches)frame=requestAnimationFrame(tick); }
    const resize=()=>{ if(host.current&&scene){scene.resize(host.current.clientWidth,host.current.clientHeight); scene.renderAt(5);} };
    const observer=new ResizeObserver(resize);
    const intersection=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting; cancelAnimationFrame(frame); if(visible)tick();});
    const move=(e:PointerEvent)=>{if(host.current&&e.pointerType==='mouse'){const r=host.current.getBoundingClientRect(); pointer.x=(e.clientX-r.left)/r.width-.5; pointer.y=(e.clientY-r.top)/r.height-.5;}};
    const visibility=()=>{cancelAnimationFrame(frame);tick();};
    import('./mintScene').then(({createMintScene})=>{
      if(disposed||!canvas.current||!host.current)return;
      try {scene=createMintScene(canvas.current);resize();setReady(true);observer.observe(host.current);intersection.observe(host.current);host.current.addEventListener('pointermove',move);document.addEventListener('visibilitychange',visibility);reduced.addEventListener('change',visibility);tick();} catch {setReady(false);}
    }).catch(()=>setReady(false));
    return()=>{disposed=true;cancelAnimationFrame(frame);observer.disconnect();intersection.disconnect();host.current?.removeEventListener('pointermove',move);document.removeEventListener('visibilitychange',visibility);reduced.removeEventListener('change',visibility);scene?.dispose();};
  },[]);
  return <div className="mint-sculpture" ref={host} aria-hidden="true"><img className={ready?'sculpture-fallback is-ready':'sculpture-fallback'} src="/experience/brandmint-systems.webp" alt=""/><canvas ref={canvas} className={ready?'is-ready':''}/><div className="sculpture-orbit orbit-a"/><div className="sculpture-orbit orbit-b"/><div className="system-tag tag-in">WhatsApp Automation<span>Enquiries, connected.</span></div><div className="system-tag tag-out">AI Agents<span>Workflows, simplified.</span></div><div className="sculpture-signature"><span className="mint-mark">B</span> BrandMint AI <span>CONNECTED BUSINESS SYSTEMS</span></div></div>;
}
