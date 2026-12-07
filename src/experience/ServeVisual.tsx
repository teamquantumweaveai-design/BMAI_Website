/**
 * One illustration per audience in "Who We Serve" (drawn in code, Our Works palette, gentle SMIL motion).
 * 0 Businesses · 1 Communities · 2 Educational Institutions · 3 Sports Ecosystems · 4 Founders & Leaders · 5 Youth & Aspiring Entrepreneurs
 */
const V='#6147ff',VL='#b2a1ff',M='#4be6bf',MD='#0bbb94',P='#f4f5ff',N='#101324';

function Defs({id}:{id:string}){
 return <defs>
  <radialGradient id={`${id}-glow`} cx="50%" cy="45%" r="60%"><stop offset="0" stopColor="#4632b9" stopOpacity=".55"/><stop offset="1" stopColor={N} stopOpacity="0"/></radialGradient>
  <linearGradient id={`${id}-v`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8672ff"/><stop offset="1" stopColor="#4230c5"/></linearGradient>
  <linearGradient id={`${id}-m`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={M}/><stop offset="1" stopColor={MD}/></linearGradient>
  <pattern id={`${id}-grid`} width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#b2a1ff" strokeOpacity=".07"/></pattern>
 </defs>;
}

function Businesses(){const id='sv0';return <>
 <Defs id={id}/>
 {/* storefront */}
 <rect x="62" y="150" width="176" height="120" rx="10" fill="#1b1f45" stroke={VL} strokeOpacity=".35"/>
 <path d="M54 150h192l-14-38H68z" fill={`url(#${id}-v)`}/>
 {[0,1,2,3,4,5].map(i=><path key={i} d={`M${54+i*32} 150 q16 18 32 0`} fill={i%2?'#4230c5':'#8672ff'}/>)}
 <rect x="84" y="186" width="54" height="84" rx="6" fill={N} stroke={M} strokeOpacity=".5"/>
 <circle cx="128" cy="230" r="3" fill={M}/>
 <rect x="154" y="186" width="64" height="44" rx="6" fill="#0f1430" stroke={VL} strokeOpacity=".4"/>
 {/* rising chart in the window */}
 <path d="M160 222l14-10 12 6 22-18" fill="none" stroke={M} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="60" strokeDashoffset="60"><animate attributeName="stroke-dashoffset" values="60;0;0;60" keyTimes="0;.4;.85;1" dur="4s" repeatCount="indefinite"/></path>
 {/* orders flowing in */}
 {[0,1,2].map(i=><g key={i}><rect x="-10" y="-8" width="20" height="16" rx="4" fill={P} opacity=".9"><animateMotion path="M30 70 C 90 40, 150 60, 150 140" dur="3.6s" begin={`${i*1.2}s`} repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.8;1" dur="3.6s" begin={`${i*1.2}s`} repeatCount="indefinite"/></rect></g>)}
 <g transform="translate(210 62)"><circle r="22" fill={`url(#${id}-m)`}/><text y="6" textAnchor="middle" fontSize="18" fontWeight="700" fill={N}>₹</text><animateTransform attributeName="transform" type="translate" values="210 62;210 56;210 62" dur="3s" repeatCount="indefinite"/></g>
</>;}

function Communities(){const id='sv1';const R=86,cx=150,cy=165;const pts=[0,1,2,3,4,5,6].map(i=>{const a=-Math.PI/2+i*2*Math.PI/7;return [cx+R*Math.cos(a),cy+R*Math.sin(a)];});return <>
 <Defs id={id}/>
 {pts.map(([x,y],i)=>{const [x2,y2]=pts[(i+2)%7];return <line key={'c'+i} x1={x} y1={y} x2={x2} y2={y2} stroke={VL} strokeOpacity=".16"/>;})}
 {pts.map(([x,y],i)=><line key={'s'+i} x1={cx} y1={cy} x2={x} y2={y} stroke={M} strokeOpacity=".35" strokeDasharray="4 5"><animate attributeName="stroke-dashoffset" values="0;-18" dur="1.6s" repeatCount="indefinite"/></line>)}
 <circle cx={cx} cy={cy} r="34" fill={`url(#${id}-v)`}/>
 <circle cx={cx} cy={cy} r="34" fill="none" stroke={VL} strokeOpacity=".6"><animate attributeName="r" values="34;56" dur="2.8s" repeatCount="indefinite"/><animate attributeName="opacity" values=".7;0" dur="2.8s" repeatCount="indefinite"/></circle>
 {/* three people in the hub */}
 {[-14,0,14].map((dx,i)=><g key={i} transform={`translate(${cx+dx} ${cy+(i===1?-4:2)})`}><circle cy="-8" r="6" fill={P}/><path d="M-10 12a10 10 0 0 1 20 0z" fill={P}/></g>)}
 {pts.map(([x,y],i)=><g key={'p'+i} transform={`translate(${x} ${y})`}><circle r="15" fill="#1b1f45" stroke={i%2?MD:VL} strokeOpacity=".8"/><circle cy="-3" r="4" fill={i%2?M:VL}/><path d="M-7 8a7 7 0 0 1 14 0z" fill={i%2?M:VL}/></g>)}
 {/* chat bubbles popping */}
 {[[58,62,'0s'],[222,74,'1.3s'],[236,252,'2.6s']].map(([x,y,b],i)=><g key={'b'+i} transform={`translate(${x} ${y})`} opacity="0"><rect x="-20" y="-13" width="40" height="24" rx="10" fill={P}/><path d="M-6 11l-4 8 10-8z" fill={P}/>{[-9,0,9].map(d=><circle key={d} cx={d} cy="-1" r="2.6" fill={V}/>)}<animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.7;1" dur="3.9s" begin={b as string} repeatCount="indefinite"/></g>)}
</>;}

function Education(){const id='sv2';return <>
 <Defs id={id}/>
 {/* campus building */}
 <path d="M60 158L150 112l90 46z" fill={`url(#${id}-v)`}/>
 <rect x="66" y="158" width="168" height="10" fill="#8672ff"/>
 {[0,1,2,3,4].map(i=><rect key={i} x={80+i*32} y="172" width="12" height="76" rx="3" fill="#2a2f66" stroke={VL} strokeOpacity=".35"/>)}
 <rect x="60" y="248" width="180" height="12" rx="3" fill="#8672ff"/>
 <rect x="52" y="260" width="196" height="10" rx="3" fill="#4230c5"/>
 {/* open book */}
 <g transform="translate(150 214)"><path d="M0 0c-14-8-30-8-40-4v30c10-4 26-4 40 4z" fill={P}/><path d="M0 0c14-8 30-8 40-4v30c-10-4-26-4-40 4z" fill="#dcd5ff"/><line x1="0" y1="0" x2="0" y2="30" stroke={V}/></g>
 {/* graduation cap floating */}
 <g><g transform="translate(150 64)"><path d="M-44 0L0-20 44 0 0 20z" fill={`url(#${id}-m)`}/><path d="M-26 9v16c14 10 38 10 52 0V9L0 20z" fill={MD}/><path d="M38 3v24" stroke={P} strokeWidth="2"/><circle cx="38" cy="30" r="4" fill={P}/></g>
  <animateTransform attributeName="transform" type="translate" values="0 0;0 -8;0 0" dur="3.4s" repeatCount="indefinite"/></g>
 {/* knowledge sparks rising from the book */}
 {[0,1,2,3].map(i=><circle key={i} cx={128+i*15} cy="200" r="2.6" fill={i%2?M:VL}><animate attributeName="cy" values="200;96" dur="2.6s" begin={`${i*.6}s`} repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" dur="2.6s" begin={`${i*.6}s`} repeatCount="indefinite"/></circle>)}
</>;}

function Sports(){const id='sv3';return <>
 <Defs id={id}/>
 {/* stadium track, three lanes */}
 {[0,1,2].map(i=><ellipse key={i} cx="150" cy="200" rx={118-i*16} ry={62-i*10} fill="none" stroke={i===0?VL:i===1?'#8672ff':M} strokeOpacity={i===2?.9:.45} strokeWidth="2"/>)}
 <ellipse cx="150" cy="200" rx="70" ry="32" fill="#14183a"/>
 <line x1="150" y1="168" x2="150" y2="232" stroke={VL} strokeOpacity=".25"/>
 <circle cx="150" cy="200" r="12" fill="none" stroke={VL} strokeOpacity=".25"/>
 {/* runners going round the lanes */}
 <circle r="6" fill={M}><animateMotion path="M268 200a118 62 0 1 1 0 .1" dur="4s" repeatCount="indefinite"/></circle>
 <circle r="5" fill={VL}><animateMotion path="M252 200a102 52 0 1 1 0 .1" dur="5s" repeatCount="indefinite"/></circle>
 {/* trophy */}
 <g transform="translate(150 86)">
  <path d="M-24-34h48v14c0 22-12 36-24 38-12-2-24-16-24-38z" fill={`url(#${id}-m)`}/>
  <path d="M-24-28h-12c0 14 6 22 14 24M24-28h12c0 14-6 22-14 24" fill="none" stroke={MD} strokeWidth="4"/>
  <rect x="-6" y="18" width="12" height="12" fill={MD}/><rect x="-20" y="30" width="40" height="9" rx="3" fill="#8672ff"/>
  <path d="M0-24l3 7 7 .6-5.4 4.6 1.7 7L0-9l-6.3 4.2 1.7-7L-10-16.4l7-.6z" fill={P}><animate attributeName="opacity" values=".6;1;.6" dur="2s" repeatCount="indefinite"/></path>
 </g>
 {/* scoreboard ticks */}
 {[0,1,2].map(i=><rect key={i} x={36+i*12} y="56" width="8" height="18" rx="2" fill={i===2?M:VL} opacity=".8"><animate attributeName="height" values="18;28;18" dur="1.8s" begin={`${i*.3}s`} repeatCount="indefinite"/></rect>)}
</>;}

function Founders(){const id='sv4';return <>
 <Defs id={id}/>
 {/* mountains */}
 <path d="M20 280L118 126l52 70 34-40 76 124z" fill="#1d2150" stroke={VL} strokeOpacity=".3"/>
 <path d="M118 126l-18 28 12-4 10 10 10-8 6 6z" fill={P} opacity=".85"/>
 {/* dotted path climbing to the summit */}
 <path d="M60 272C90 250 70 222 100 206S150 190 132 164 120 140 118 128" fill="none" stroke={M} strokeWidth="3" strokeLinecap="round" strokeDasharray="2 9"><animate attributeName="stroke-dashoffset" values="0;-22" dur="1.2s" repeatCount="indefinite"/></path>
 <circle r="6" fill={M}><animateMotion path="M60 272C90 250 70 222 100 206S150 190 132 164 120 140 118 128" dur="5s" repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;.8;1" calcMode="linear"/></circle>
 {/* flag at the peak */}
 <line x1="118" y1="128" x2="118" y2="82" stroke={P} strokeWidth="2.5"/>
 <path d="M118 84h34l-8 10 8 10h-34z" fill={`url(#${id}-v)`}><animate attributeName="d" values="M118 84h34l-8 10 8 10h-34z;M118 84h30l-6 10 10 10h-34z;M118 84h34l-8 10 8 10h-34z" dur="2.4s" repeatCount="indefinite"/></path>
 {/* compass */}
 <g transform="translate(232 82)"><circle r="30" fill="#14183a" stroke={VL} strokeOpacity=".6"/><circle r="22" fill="none" stroke={VL} strokeOpacity=".25"/>
  <g><path d="M0-20l6 20H-6z" fill={M}/><path d="M0 20l6-20H-6z" fill="#8672ff"/><animateTransform attributeName="transform" type="rotate" values="-25;20;-10;0;-25" dur="6s" repeatCount="indefinite"/></g><circle r="3" fill={P}/></g>
</>;}

function Youth(){const id='sv5';return <>
 <Defs id={id}/>
 {/* stars */}
 {[[40,60],[250,48],[220,120],[60,150],[270,200],[34,230]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="2" fill={P}><animate attributeName="opacity" values=".2;1;.2" dur={`${2+i*.4}s`} repeatCount="indefinite"/></circle>)}
 {/* rocket with flame, lifting off */}
 <g><g transform="translate(150 150) rotate(35)">
   <path d="M0-62c20 18 24 50 14 78H-14C-24-12-20-44 0-62z" fill={P}/>
   <circle cy="-22" r="10" fill={`url(#${id}-v)`} stroke="#4230c5" strokeWidth="3"/>
   <path d="M-14 4l-14 22 14-4zM14 4l14 22-14-4z" fill="#8672ff"/>
   <path d="M-9 18h18l-9 30z" fill={`url(#${id}-m)`}><animate attributeName="d" values="M-9 18h18l-9 30z;M-9 18h18l-9 42z;M-9 18h18l-9 30z" dur=".5s" repeatCount="indefinite"/></path>
  </g><animateTransform attributeName="transform" type="translate" values="0 6;-6 -4;0 6" dur="2.6s" repeatCount="indefinite"/></g>
 {/* smoke trail */}
 {[0,1,2,3].map(i=><circle key={i} cx={96-i*16} cy={226+i*12} r={9+i*3} fill={VL} opacity=".18"><animate attributeName="opacity" values=".05;.25;.05" dur="2s" begin={`${i*.35}s`} repeatCount="indefinite"/></circle>)}
 {/* idea bulb */}
 <g transform="translate(96 108)"><circle r="26" fill={M} opacity=".18"><animate attributeName="r" values="22;32;22" dur="2.4s" repeatCount="indefinite"/></circle>
  <path d="M0-20a14 14 0 0 1 9 25v5h-18v-5A14 14 0 0 1 0-20z" fill={M}/><rect x="-8" y="12" width="16" height="5" rx="2" fill={P}/><rect x="-6" y="19" width="12" height="4" rx="2" fill={P}/></g>
 {/* growth steps */}
 {[0,1,2].map(i=><rect key={i} x={196+i*24} y={270-i*22-18} width="20" height={18+i*22} rx="3" fill={i===2?M:'#4230c5'} opacity=".85"/>)}
</>;}

const SCENES=[Businesses,Communities,Education,Sports,Founders,Youth];

export default function ServeVisual({index}:{index:number}){
 const Scene=SCENES[index%SCENES.length];
 return <svg className="serve-visual" viewBox="0 0 300 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
  <rect width="300" height="320" fill={N}/>
  <rect width="300" height="320" fill={`url(#sv${index%SCENES.length}-grid)`}/>
  <ellipse cx="150" cy="160" rx="170" ry="150" fill={`url(#sv${index%SCENES.length}-glow)`}/>
  <Scene/>
 </svg>;
}
