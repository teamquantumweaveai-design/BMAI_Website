import {useEffect,useRef,useState} from 'react';
import {Pause,Play} from 'lucide-react';

/**
 * Quantum Weave venture film, drawn in code (no stock or AI footage): a 12-second loop in the Our Works palette.
 * One order travels one way round the loop: communities → institutions → creators → suppliers → manufacturers → buyers,
 * every stop woven into the Quantum Weave hub in the centre. These six groups are the ones named in the venture description.
 * Sharp at any size, about 10 kB, pauses off-screen, and is static for reduced motion.
 */
const DUR=12;
const LOOP='M110,290 C80,230 80,180 110,120 C160,70 240,60 320,70 C400,60 480,70 530,120 C560,180 560,230 530,290 C480,330 400,340 320,335 C240,340 160,330 110,290 Z';
// Fraction of the loop's length at each stop (measured with getTotalLength on the path above).
const AT=[0,.1431,.3232,.5033,.6463,.8232];
const NODES=[
 {x:110,y:290,label:'Communities',dy:44},
 {x:110,y:120,label:'Institutions',dy:-38},
 {x:320,y:70,label:'Creators',dy:-36},
 {x:530,y:120,label:'Suppliers',dy:-38},
 {x:530,y:290,label:'Manufacturers',dy:44},
 {x:320,y:335,label:'Buyers',dy:44},
];
const STEP=['Communities connect through Quantum Weave','Institutions join the same network','Creators bring the designs','Suppliers provide the materials','Manufacturers make the merchandise','Buyers receive it: one connected chain'];
const V='#4230c5',VL='#8672ff',LAV='#b2a1ff',M='#0bbb94',ML='#4be6bf',N='#101324',P='#fafbff';

// Leave at the stop after a short dwell, arrive at the next one by the end of its sixth of the loop.
const keyTimes=[0];const keyPoints=[0];
AT.forEach((p,k)=>{const a=k/6,next=k===5?1:AT[k+1];keyTimes.push(+(a+.06).toFixed(3));keyPoints.push(p);keyTimes.push(+((k+1)/6).toFixed(3));keyPoints.push(next);});
const kt=keyTimes.join(';'),kp=keyPoints.join(';');
const window6=(k:number)=>{const a=k/6,b=(k+1)/6;return {a:+a.toFixed(3),b:+b.toFixed(3)};};

const Icon=({k}:{k:number})=>{switch(k){
 case 0:return <g><circle cx={-8} cy={-5} r={5} fill={ML}/><circle cx={8} cy={-5} r={5} fill={LAV}/><circle cx={0} cy={-9} r={5} fill="#fff"/><path d="M-17,10 q8,-12 17,0 q9,-12 17,0z" fill={ML}/></g>;
 case 1:return <g><path d="M-16,-4 L0,-15 L16,-4z" fill="#fff"/><path d="M-13,-2 h26 v13 h-26z" fill={LAV}/>{[-8,0,8].map(x=><rect key={x} x={x-2} y={0} width={4} height={9} fill={N}/>)}</g>;
 case 2:return <g><rect x={-14} y={-12} width={22} height={22} rx={4} fill={LAV}/><path d="M-2,8 L14,-8 l4,4 L2,12 l-6,2z" fill={ML}/><circle cx={-6} cy={-4} r={3} fill="#fff"/></g>;
 case 3:return <g><rect x={-16} y={-6} width={32} height={18} rx={3} fill={LAV}/><path d="M-16,-6 l16,-9 l16,9z" fill="#fff"/><rect x={-5} y={2} width={10} height={10} fill={N}/></g>;
 case 4:return <g><path d="M-17,12 V-2 l9,-6 v6 l9,-6 v6 l9,-6 V-14 h6 V12z" fill={LAV}/><rect x={-11} y={3} width={6} height={5} fill={ML}/><rect x={1} y={3} width={6} height={5} fill={ML}/></g>;
 default:return <g><path d="M-12,-6 h24 l-3,18 h-18z" fill={ML}/><path d="M-6,-6 a6,7 0 0 1 12,0" stroke="#fff" strokeWidth={2.5} fill="none"/><path d="M-4,4 l3,3 l6,-6" stroke={N} strokeWidth={2.5} fill="none" strokeLinecap="round"/></g>;
}};

export default function QuantumWeaveFilm({label}:{label:string}){
 const svg=useRef<SVGSVGElement>(null);
 const [paused,setPaused]=useState(false);
 const [reduced]=useState(()=>typeof window!=='undefined'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);

 // Pause when off-screen or when the visitor pauses it.
 useEffect(()=>{
  const s=svg.current;if(!s||reduced)return;
  let visible=true;
  const apply=()=>{if(paused||!visible)s.pauseAnimations();else s.unpauseAnimations();};
  const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;apply();},{threshold:.05});
  io.observe(s);apply();
  return()=>io.disconnect();
 },[paused,reduced]);

 const anim=!reduced;
 return <figure className="qw-film">
  <svg ref={svg} viewBox="0 0 640 400" role="img" aria-label={label}>
   <defs>
    <radialGradient id="qwGlowA" cx="78%" cy="20%" r="65%"><stop offset="0" stopColor="#4632b9" stopOpacity=".55"/><stop offset="1" stopColor="#4632b9" stopOpacity="0"/></radialGradient>
    <radialGradient id="qwGlowB" cx="15%" cy="95%" r="60%"><stop offset="0" stopColor="#13aa90" stopOpacity=".35"/><stop offset="1" stopColor="#13aa90" stopOpacity="0"/></radialGradient>
    <radialGradient id="qwPacket"><stop offset="0" stopColor="#fff"/><stop offset=".35" stopColor={ML}/><stop offset="1" stopColor={ML} stopOpacity="0"/></radialGradient>
    <pattern id="qwGrid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32,0 H0 V32" fill="none" stroke="#a2b3db" strokeOpacity=".08"/></pattern>
   </defs>
   <rect width="640" height="400" fill={N}/><rect width="640" height="400" fill="url(#qwGrid)"/>
   <rect width="640" height="400" fill="url(#qwGlowA)"/><rect width="640" height="400" fill="url(#qwGlowB)"/>

   {/* Spokes: every stop is woven into the hub. */}
   {NODES.map((n,k)=><line key={k} x1={n.x} y1={n.y} x2={320} y2={200} stroke={LAV} strokeOpacity=".22" strokeWidth={1.2} strokeDasharray="3 7">
    {anim&&<animate attributeName="stroke-dashoffset" from="0" to="-40" dur="2.4s" repeatCount="indefinite"/>}
   </line>)}

   {/* The loop: a faint track and a mint thread that always flows one way. */}
   <path d={LOOP} fill="none" stroke={VL} strokeOpacity=".25" strokeWidth={10} strokeLinecap="round"/>
   <path d={LOOP} fill="none" stroke={ML} strokeWidth={2.5} strokeDasharray="14 10" strokeLinecap="round">
    {anim&&<animate attributeName="stroke-dashoffset" from="0" to="-48" dur="1.6s" repeatCount="indefinite"/>}
   </path>

   {/* Hub: a woven square. */}
   <g transform="translate(320 200)">
    <circle r={62} fill={V} fillOpacity=".14" stroke={LAV} strokeOpacity=".3"/>
    <circle r={84} fill="none" stroke={LAV} strokeOpacity=".15" strokeDasharray="2 8">
     {anim&&<animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="40s" repeatCount="indefinite"/>}
    </circle>
    <g transform="rotate(45)">
     <rect x={-34} y={-34} width={68} height={68} rx={12} fill="#1b1f45" stroke={VL} strokeOpacity=".6"/>
     {[-20,-10,0,10,20].map((o,i)=><g key={o}>
      <line x1={o} y1={-26} x2={o} y2={26} stroke={ML} strokeWidth={3.2} strokeLinecap="round" strokeDasharray={i%2?'10 6':'6 6'}>
       {anim&&<animate attributeName="stroke-dashoffset" values="0;-24" dur={`${2+i*.3}s`} repeatCount="indefinite"/>}
      </line>
      <line x1={-26} y1={o} x2={26} y2={o} stroke={LAV} strokeWidth={3.2} strokeLinecap="round" strokeDasharray={i%2?'6 6':'10 6'}>
       {anim&&<animate attributeName="stroke-dashoffset" values="0;24" dur={`${2.2+i*.3}s`} repeatCount="indefinite"/>}
      </line>
     </g>)}
    </g>
   </g>
   <text x={320} y={298} textAnchor="middle" className="qw-hub-label">QUANTUM WEAVE</text>

   {/* Stops: each lights up while the order is there. */}
   {NODES.map((n,k)=>{const {a,b}=window6(k);const on=`0;${a};${Math.min(a+.02,1)};${b};${Math.min(b+.02,1)};1`;return <g key={n.label} transform={`translate(${n.x} ${n.y})`}>
    <circle r={30} fill="none" stroke={ML} strokeWidth={2} opacity="0">
     {anim&&<><animate attributeName="r" values="28;28;52;52" keyTimes={`0;${a};${Math.min(a+.12,1)};1`} dur={`${DUR}s`} repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0;0;.9;0;0" keyTimes={`0;${a};${Math.min(a+.01,1)};${Math.min(a+.12,1)};1`} dur={`${DUR}s`} repeatCount="indefinite"/></>}
    </circle>
    <circle r={28} fill="#1b1f45" stroke={VL} strokeOpacity=".55" strokeWidth={1.5}>
     {anim&&<animate attributeName="fill" values={`#1b1f45;#1b1f45;${V};${V};#1b1f45;#1b1f45`} keyTimes={on} dur={`${DUR}s`} repeatCount="indefinite" calcMode="discrete"/>}
    </circle>
    <Icon k={k}/>
    <text y={n.dy} textAnchor="middle" className="qw-node-label">{n.label}</text>
   </g>;})}

   {/* The order: a bright packet with a soft wake, moving one way round the loop. */}
   {anim?[0,.07,.14].map((lag,i)=><circle key={i} r={i?7-i*2:9} fill="url(#qwPacket)" opacity={1-i*.3}>
    <animateMotion path={LOOP} dur={`${DUR}s`} repeatCount="indefinite" keyTimes={kt} keyPoints={kp} calcMode="linear" begin={`-${lag}s`}/>
   </circle>):<circle cx={320} cy={70} r={9} fill="url(#qwPacket)"/>}

   {/* Caption for the current step. */}
   <g transform="translate(24 380)">
    {STEP.map((s,k)=>{const {a,b}=window6(k);return <text key={k} className="qw-step" opacity={anim?0:(k===5?1:0)}>
     <tspan className="qw-step-num">0{k+1}</tspan><tspan dx="10">{s}</tspan>
     {anim&&<animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes={`0;${a};${Math.min(a+.03,1)};${Math.max(b-.03,a+.03)};${b};1`} dur={`${DUR}s`} repeatCount="indefinite"/>}
    </text>;})}
   </g>
  </svg>
  {anim&&<button type="button" className="qw-film-control" onClick={()=>setPaused(p=>!p)} aria-pressed={paused} aria-label={paused?'Play the Quantum Weave animation':'Pause the Quantum Weave animation'}>{paused?<Play size={13}/>:<Pause size={13}/>}</button>}
 </figure>;
}
