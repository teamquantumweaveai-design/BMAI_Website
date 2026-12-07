import {useEffect,useRef} from 'react';

/**
 * BrandMint hero: thousands of browser-rendered particles that assemble into what the business does.
 * scattered work -> WhatsApp enquiry -> captured customer lead -> booked appointment -> growth report.
 * `progress` (0..4) is driven by the hero's scroll position; every shape is drawn in code, so it stays crisp at any DPR.
 */
type Props={progress:number;progressRef?:{current:number};paused:boolean;autoplay:boolean;onStage?:(stage:number)=>void};

const N=9000;
const SIZE=512;

function sample(draw:(c:CanvasRenderingContext2D)=>void):Float32Array{
 const cv=document.createElement('canvas');cv.width=cv.height=SIZE;
 const c=cv.getContext('2d',{willReadFrequently:true})!;
 c.fillStyle='#fff';c.strokeStyle='#fff';c.lineCap='round';c.lineJoin='round';
 draw(c);
 const data=c.getImageData(0,0,SIZE,SIZE).data,fill:number[]=[],edge:number[]=[];
 const on=(x:number,y:number)=>x>=0&&y>=0&&x<SIZE&&y<SIZE&&data[(y*SIZE+x)*4+3]>140;
 for(let y=0;y<SIZE;y+=2)for(let x=0;x<SIZE;x+=2)if(on(x,y)){
  // Outline pixels get their own pool so every contour is traced crisply.
  if(!on(x-4,y)||!on(x+4,y)||!on(x,y-4)||!on(x,y+4))edge.push(x,y);else fill.push(x,y);
 }
 const out=new Float32Array(N*3),nf=fill.length/2,ne=edge.length/2;
 for(let i=0;i<N;i++){
  const useEdge=ne>0&&(nf===0||Math.random()<.42),pool=useEdge?edge:fill,k=Math.floor(Math.random()*(useEdge?ne:nf));
  const jx=(Math.random()-.5)*.9,jy=(Math.random()-.5)*.9;
  out[i*3]=((pool[k*2]+jx)/SIZE-.5)*4.4;
  out[i*3+1]=-((pool[k*2+1]+jy)/SIZE-.5)*4.4;
  // Two thin layers give the icon real thickness when it turns.
  out[i*3+2]=(Math.random()<.5?-.09:.09)+(Math.random()-.5)*.05;
 }
 return out;
}
const rr=(c:CanvasRenderingContext2D,x:number,y:number,w:number,h:number,r:number)=>{c.beginPath();c.roundRect(x,y,w,h,r);};
const SHAPES:Array<(c:CanvasRenderingContext2D)=>void>=[
 // 1. Customer enquiry on WhatsApp: the WhatsApp-style icon (ring, tail, handset) and, below right, a reply bubble with a tick.
 c=>{const cx=196,cy=212,R=136;
  c.lineWidth=31;c.beginPath();c.arc(cx,cy,R,0,Math.PI*2);c.stroke();
  // tail at the lower left, joined to the ring
  c.beginPath();c.moveTo(cx-R*.78,cy+R*.5);c.lineTo(cx-R*1.04,cy+R*1.08);c.lineTo(cx-R*.42,cy+R*.86);c.closePath();c.fill();
  // handset: curved band with rounded ear and mouth pieces
  c.lineWidth=33;c.lineCap='butt';c.beginPath();c.arc(cx+50,cy-50,91,Math.PI*.56,Math.PI*1.02);c.stroke();c.lineCap='round';
  const piece=(x:number,y:number,a:number)=>{c.save();c.translate(x,y);c.rotate(a);rr(c,-29,-20,58,40,18);c.fill();c.restore();};
  piece(cx-37,cy-66,Math.PI*.42);piece(cx+34,cy+37,Math.PI*.08);
  // reply bubble with a tick (the enquiry has been answered)
  rr(c,262,366,210,104,34);c.fill();
  c.globalCompositeOperation='destination-out';c.lineWidth=16;c.beginPath();c.moveTo(312,422);c.lineTo(342,448);c.lineTo(392,396);c.stroke();c.globalCompositeOperation='source-over';},
 // 2. Captured lead: customer profile card with a confirmed check.
 c=>{c.lineWidth=22;rr(c,44,96,424,320,40);c.stroke();c.beginPath();c.arc(156,214,52,0,Math.PI*2);c.fill();c.beginPath();c.moveTo(72,372);c.quadraticCurveTo(156,262,240,372);c.closePath();c.fill();
  [[268,182,150],[268,236,110],[268,290,130]].forEach(([x,y,w])=>{rr(c,x,y,w,22,11);c.fill();});
  c.beginPath();c.arc(410,110,56,0,Math.PI*2);c.fill();c.globalCompositeOperation='destination-out';c.lineWidth=17;c.beginPath();c.moveTo(384,110);c.lineTo(404,130);c.lineTo(438,92);c.stroke();c.globalCompositeOperation='source-over';},
 // 3. Booked appointment: calendar with a highlighted, checked slot.
 c=>{c.lineWidth=20;rr(c,58,88,396,360,36);c.stroke();rr(c,58,88,396,86,36);c.fill();[150,362].forEach(x=>{rr(c,x-12,52,24,70,12);c.fill();});
  for(let r=0;r<3;r++)for(let k=0;k<4;k++){const x=96+k*84,y=204+r*76;if(r===1&&k===2){rr(c,x-8,y-8,76,64,14);c.fill();c.globalCompositeOperation='destination-out';c.lineWidth=13;c.beginPath();c.moveTo(x+12,y+26);c.lineTo(x+28,y+42);c.lineTo(x+52,y+12);c.stroke();c.globalCompositeOperation='source-over';c.lineWidth=20;}else{rr(c,x+8,y+8,44,34,9);c.fill();}}},
 // 4. Growth report: rising bars with a trend arrow.
 c=>{c.lineWidth=18;c.beginPath();c.moveTo(60,60);c.lineTo(60,450);c.lineTo(470,450);c.stroke();
  [[100,330],[180,270],[260,300],[340,190],[420,120]].forEach(([x,top],i)=>{rr(c,x-26,top,52,430-top,10);c.globalAlpha=i===4?1:.95;c.fill();c.globalAlpha=1;});
  c.lineWidth=16;c.beginPath();c.moveTo(90,250);c.lineTo(190,190);c.lineTo(270,215);c.lineTo(420,60);c.stroke();c.beginPath();c.moveTo(440,40);c.lineTo(370,58);c.lineTo(424,112);c.closePath();c.fill();},
];

export default function HeroParticles({progress,progressRef,paused,autoplay,onStage}:Props){
 const host=useRef<HTMLDivElement>(null);
 const state=useRef({progress,progressRef,paused,autoplay,onStage});
 state.current={progress,progressRef,paused,autoplay,onStage};

 useEffect(()=>{
  let disposed=false,cleanup=()=>{};
  (async()=>{
   const THREE=await import('three');
   if(disposed||!host.current)return;
   const el=host.current;
   let renderer:InstanceType<typeof THREE.WebGLRenderer>;
   // The dots draw their own soft edge in the shader, so MSAA only cost GPU time; 1.5x pixel ratio keeps them sharp.
   try{renderer=new THREE.WebGLRenderer({antialias:false,alpha:true,powerPreference:'high-performance'});}catch{el.classList.add('particles-failed');return;}
   const dpr=Math.min(window.devicePixelRatio||1,1.5);
   renderer.setPixelRatio(dpr);renderer.setClearColor(0x000000,0);
   renderer.domElement.setAttribute('aria-hidden','true');el.appendChild(renderer.domElement);
   const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(32,1,.1,50);camera.position.set(0,0,9.2);

   // Shape 0 is the "before": loose, unorganised work scattered through a wide, shallow volume.
   const cloud=new Float32Array(N*3);
   for(let i=0;i<N;i++){cloud[i*3]=(Math.random()-.5)*7.4;cloud[i*3+1]=(Math.random()-.5)*4.6;cloud[i*3+2]=(Math.random()-.5)*2.6;}
   const shapes=[cloud,...SHAPES.map(sample)];
   const geo=new THREE.BufferGeometry();
   geo.setAttribute('position',new THREE.BufferAttribute(shapes[0].slice(),3));
   shapes.forEach((s,i)=>geo.setAttribute(`aS${i}`,new THREE.BufferAttribute(s,3)));
   const rand=new Float32Array(N*4);for(let i=0;i<N*4;i++)rand[i]=Math.random();
   geo.setAttribute('aRand',new THREE.BufferAttribute(rand,4));

   const uniforms={uP:{value:0},uTime:{value:0},uPointer:{value:new THREE.Vector2(9,9)},uHover:{value:0},uAspect:{value:1},uPixel:{value:dpr},uSize:{value:2.6},
    // Particle colours as before (the user asked to keep these for the icons): mint, blue, paper.
    uMint:{value:new THREE.Color(0x91efc2)},uBlue:{value:new THREE.Color(0x2458a6)},uPaper:{value:new THREE.Color(0xf5f7fb)}};
   const mat=new THREE.ShaderMaterial({uniforms,transparent:true,depthWrite:false,
    vertexShader:`
     attribute vec3 aS0;attribute vec3 aS1;attribute vec3 aS2;attribute vec3 aS3;attribute vec3 aS4;attribute vec4 aRand;
     uniform float uP;uniform float uTime;uniform vec2 uPointer;uniform float uHover;uniform float uAspect;uniform float uPixel;uniform float uSize;
     varying float vTone;varying float vAlpha;varying float vNear;
     vec3 pick(float i){if(i<.5)return aS0;if(i<1.5)return aS1;if(i<2.5)return aS2;if(i<3.5)return aS3;return aS4;}
     void main(){
      float seg=clamp(floor(uP),0.,3.);float f=clamp(uP-seg,0.,1.);
      float d=aRand.x*.38;float t=smoothstep(d,d+.62,f);
      vec3 p=mix(pick(seg),pick(seg+1.),t);
      float lift=sin(3.14159*t);
      p+=(aRand.yzw-.5)*vec3(1.9,1.4,2.2)*lift;
      p+=vec3(sin(uTime*.7+aRand.x*40.),cos(uTime*.6+aRand.y*40.),sin(uTime*.5+aRand.z*40.))*.012;
      vec4 mv=modelViewMatrix*vec4(p,1.);
      vec4 clip=projectionMatrix*mv;vec2 ndc=clip.xy/clip.w;vec2 away=(ndc-uPointer)*vec2(uAspect,1.);float dist=length(away);
      // Cursor field: particles part softly around the pointer and swirl a little, then settle back.
      float near=smoothstep(.42,0.,dist)*uHover;vec2 dir=normalize(away+1e-4);
      mv.xy+=(dir*.62+vec2(-dir.y,dir.x)*.22*(aRand.x-.5))*near*near*(.7+aRand.w*.6);
      mv.z+=near*.6*(aRand.z-.3);
      gl_Position=projectionMatrix*mv;
      gl_PointSize=uSize*uPixel*(.8+aRand.w*.4)*(9.2/-mv.z)*(1.+near*.7);
      vTone=aRand.y;vAlpha=.72+.28*aRand.z;vNear=near;
     }`,
    fragmentShader:`
     uniform vec3 uMint;uniform vec3 uBlue;uniform vec3 uPaper;varying float vTone;varying float vAlpha;varying float vNear;
     void main(){vec2 c=gl_PointCoord-.5;float r=length(c);if(r>.5)discard;
      vec3 col=vTone<.62?uMint:(vTone<.88?uBlue:uPaper);
      col=mix(col,vTone<.62?uPaper:uMint,vNear*.55);
      // Crisp, near-solid dots (a short edge falloff only for anti-aliasing).
      gl_FragColor=vec4(col,min(1.,vAlpha+.12+vNear*.3)*smoothstep(.5,.43,r));}`,
   });
   const points=new THREE.Points(geo,mat);points.frustumCulled=false;scene.add(points);

   const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
   let frame=0,lastStage=-1,visible=true,shown=0,lookX=0,lookY=0,curX=0,curY=0,last=performance.now(),clock=0;
   // Pointer state: raw target (ptX/ptY in canvas NDC, hoverGoal) and eased values used for rendering.
   let ptX=9,ptY=9,smX=9,smY=9,hoverGoal=0,hover=0;
   // 360° spin: sideways cursor travel winds the shape round (one hero-width = one full turn);
   // after the cursor rests it glides to the nearest front-facing turn so the icon is readable again.
   let spin=0,spinGoal=0,lastX:number|null=null,lastMoveAt=0;
   const TURN=Math.PI*2;
   const start=performance.now();
   const section=el.closest('section')||el;
   const onMove=(e:PointerEvent)=>{
    if(e.pointerType==='touch')return;
    // Tilt follows the cursor anywhere in the hero (not just over the canvas), clamped to ±1.
    const sr=section.getBoundingClientRect(),vh=Math.min(sr.height,window.innerHeight);
    lookX=Math.max(-1,Math.min(1,((e.clientX-sr.left)/sr.width-.5)*2));
    lookY=Math.max(-1,Math.min(1,((e.clientY-Math.max(sr.top,0))/vh-.5)*2));
    if(lastX!==null){const dx=e.clientX-lastX;if(Math.abs(dx)<sr.width*.5){spinGoal+=dx/sr.width*TURN*1.15;lastMoveAt=performance.now();}}
    lastX=e.clientX;
    const r=el.getBoundingClientRect(),nx=(e.clientX-r.left)/r.width*2-1,ny=-((e.clientY-r.top)/r.height*2-1);
    const inside=Math.abs(nx)<1.15&&Math.abs(ny)<1.15;
    if(inside&&hoverGoal===0&&smX>5){smX=nx;smY=ny;} // start the field at the cursor, not sliding in from off-screen
    ptX=nx;ptY=ny;hoverGoal=inside?1:0;
   };
   const onLeave=()=>{lookX=lookY=0;hoverGoal=0;lastX=null;};
   section.addEventListener('pointermove',onMove as EventListener,{passive:true});section.addEventListener('pointerleave',onLeave);
   const size=()=>{const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;uniforms.uAspect.value=w/h;
    // keep the 4.4-unit icon plus burst margin inside the frame on any aspect
    points.position.y=camera.aspect<1.3?.55:-.66;camera.position.z=Math.max(8.4,(5.6/2)/Math.tan(THREE.MathUtils.degToRad(16))/Math.min(1,camera.aspect));camera.updateProjectionMatrix();};
   const target=()=>{
    const s=state.current;
    const prog=s.progressRef?s.progressRef.current:s.progress;
    if(reduced.matches)return Math.max(1,prog);
    const intro=Math.min(1,(performance.now()-start)/1700);
    if(s.autoplay){if(intro<1)return intro;const cyc=(clock*.3)%4,st=Math.floor(cyc),fr=cyc-st;return 1+Math.min(3,st+(fr>.62?(fr-.62)/.38:0));}
    return Math.min(intro,1)+Math.max(0,prog-1)*(intro>=1?1:intro);
   };
   const render=()=>{
    const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;
    const s=state.current,still=reduced.matches||s.paused;
    if(!still)clock+=dt;
    const goal=target();shown+=(goal-shown)*(reduced.matches?1:Math.min(1,dt*7));
    uniforms.uP.value=shown;uniforms.uTime.value=clock;
    const stage=Math.max(0,Math.min(3,Math.round(shown-1)));if(stage!==lastStage){lastStage=stage;s.onStage?.(stage);}
    // Frame-rate independent easing so the follow feels the same at 60, 120 or 144 Hz.
    const ease=(rate:number)=>1-Math.exp(-dt*rate);
    const rm=reduced.matches;
    const tx=rm?0:lookX,ty=rm?0:lookY;
    curX+=(tx-curX)*ease(4.2);curY+=(ty-curY)*ease(4.2);
    const idle=still?0:Math.sin(clock*.25)*.1;
    if(rm){spinGoal=Math.round(spinGoal/TURN)*TURN;}
    else if(now-lastMoveAt>1300){spinGoal=Math.round(spin/TURN)*TURN;}
    const restRate=now-lastMoveAt>1300?2.2:3.6; // slower, softer glide when settling
    spin+=(spinGoal-spin)*ease(restRate);
    points.rotation.y=spin+curX*.3+idle;points.rotation.x=curY*.3;points.rotation.z=-curX*.04;
    points.position.x=curX*.28;
    hover+=((rm?0:hoverGoal)-hover)*ease(hoverGoal?6:3);
    smX+=(ptX-smX)*ease(11);smY+=(ptY-smY)*ease(11);
    uniforms.uPointer.value.set(smX,smY);uniforms.uHover.value=hover;
    renderer.render(scene,camera);
   };
   const loop=()=>{frame=requestAnimationFrame(loop);if(!visible||document.hidden)return;render();};
   const ro=new ResizeObserver(()=>{size();render();});ro.observe(el);size();
   const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;},{threshold:0});io.observe(el);
   frame=requestAnimationFrame(loop);el.classList.add('particles-ready');
   cleanup=()=>{cancelAnimationFrame(frame);ro.disconnect();io.disconnect();section.removeEventListener('pointermove',onMove as EventListener);section.removeEventListener('pointerleave',onLeave);geo.dispose();mat.dispose();renderer.dispose();renderer.domElement.remove();};
  })().catch(()=>host.current?.classList.add('particles-failed'));
  return()=>{disposed=true;cleanup();};
 },[]);

 return <div className="hero-particles" ref={host}/>;
}
