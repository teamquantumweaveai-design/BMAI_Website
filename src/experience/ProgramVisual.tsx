/**
 * One illustration per BrandMint program, drawn to match its heading (Our Works palette:
 * night #101324, violet #4230c5, lavender #b2a1ff / #e9e5ff, mint #0bbb94, paper #fafbff).
 * Order follows BRANDMINT_PROGRAMS: Growth Scan, Consultation, Automation, 100-Day, Growth Circle, AI Partner, Quantum Weave.
 * Decorative only (the card heading carries the meaning), so it is hidden from assistive tech.
 */
const V='#4230c5',VL='#8672ff',LAV='#e9e5ff',LAV2='#b2a1ff',M='#0bbb94',ML='#4be6bf',N='#101324',P='#fafbff',LINE='#dcd5ff';

const Person=({x,y,s=1,c=V}:{x:number;y:number;s?:number;c?:string})=><g transform={`translate(${x} ${y}) scale(${s})`}>
 <circle cx="0" cy="-30" r="11" fill="#f3d9c4"/><path d="M-11,-33 a11,11 0 0 1 22,0 q-4,-7 -11,-6 q-7,-1 -11,6z" fill={N}/>
 <path d="M-20,8 v-14 q0,-14 20,-14 q20,0 20,14 v14z" fill={c}/>
</g>;

const Card=({x,y,w,h,r=10,fill=P}:{x:number;y:number;w:number;h:number;r?:number;fill?:string})=><rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={LINE}/>;

const scenes=[
 // 0 Quantum Growth Scan: a scan beam sweeps a business's rising growth chart, finds the opportunity, and the trend breaks upward.
 <g key="scan">
  <defs>
   <linearGradient id="gsBar" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor={V}/><stop offset="1" stopColor={VL}/></linearGradient>
   <linearGradient id="gsBarHi" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor={M}/><stop offset="1" stopColor={ML}/></linearGradient>
   <linearGradient id="gsBeam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={ML} stopOpacity="0"/><stop offset="1" stopColor={ML} stopOpacity=".35"/></linearGradient>
   <linearGradient id="gsArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={ML} stopOpacity=".28"/><stop offset="1" stopColor={ML} stopOpacity="0"/></linearGradient>
  </defs>
  {/* Night panel with a faint grid */}
  <rect x={24} y={14} width={352} height={192} rx={18} fill={N}/>
  {[50,82,114,146].map(y=><line key={y} x1={44} y1={y} x2={356} y2={y} stroke="#a2b3db" strokeOpacity=".1"/>)}
  <line x1={56} y1={180} x2={344} y2={180} stroke="#a2b3db" strokeOpacity=".3"/>
  {/* Rising bars: growth, one per period; the scanned opportunity is highlighted in mint */}
  {[30,46,64,84,108,134].map((h,i)=><rect key={i} x={70+i*46} y={180-h} width={26} height={h} rx={5} fill={i===3?'url(#gsBarHi)':'url(#gsBar)'} opacity={i===3?1:.55+i*.08}/>)}
  {/* Growth trend with a strong upward arrow */}
  <path d="M83,146 C110,140 140,124 175,110 S240,80 267,60 S318,30 340,24 V180 H83z" fill="url(#gsArea)"/>
  <path d="M83,146 C110,140 140,124 175,110 S240,80 267,60 S318,30 340,24" fill="none" stroke={ML} strokeWidth={4} strokeLinecap="round"/>
  <path d="M328,18 L352,20 L342,42z" fill={ML}/>
  {[[83,146],[129,130],[175,110],[267,60]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r={4.5} fill={N} stroke={ML} strokeWidth={2.5}/>)}
  {/* Opportunity found by the scan */}
  <g transform="translate(221 88)">
   <circle r={16} fill="none" stroke={ML} strokeWidth={2} className="gs-ping"/>
   <circle r={9} fill={ML}/><circle r={3.5} fill={N}/>
  </g>
  {/* Scan beam sweeping left to right */}
  <g className="gs-beam"><rect x={-34} y={30} width={34} height={150} fill="url(#gsBeam)"/><rect x={-2} y={30} width={2.5} height={150} fill={ML}/></g>
  {/* Badges */}
  <g transform="translate(40 26)">
   <rect width={118} height={26} rx={13} fill="#1b1f45" stroke={VL} strokeOpacity=".5"/>
   <g transform="translate(15 13)"><circle r={7} fill="none" stroke={ML} strokeWidth={1.8}/><circle r={2.4} fill={ML}/><path d="M0,0 L6,-4" stroke={ML} strokeWidth={1.8} strokeLinecap="round"/></g>
   <text x={29} y={17} fontSize="10.5" fontWeight="700" letterSpacing="1.3" fill="#e2e6f5">GROWTH SCAN</text>
  </g>
  <g transform="translate(46 64)">
   <rect width={72} height={26} rx={13} fill={M}/>
   <path d="M14,17 L20,9 L26,17z" fill="#fff"/>
   <text x={31} y={17.5} fontSize="11" fontWeight="700" fill="#fff">Growth</text>
  </g>
 </g>,
 // 1 Growth Consultation: owner and advisor at a table, a clear roadmap with milestones behind them.
 <g key="consult">
  <path d="M40,70 C120,30 170,95 240,55 S350,40 370,60" stroke={LAV2} strokeWidth={4} fill="none" strokeDasharray="2 9" strokeLinecap="round"/>
  {[[40,70],[150,68],[240,55],[370,60]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r={i===3?11:7} fill={i===3?M:V}/>)}
  <path d="M366,60 l4,-14 l10,4z" fill={M}/>
  <Person x={130} y={170} s={1.2} c={V}/><Person x={270} y={170} s={1.2} c={M}/>
  <rect x={95} y={168} width={210} height={14} rx={7} fill={N}/>
  <Card x={170} y={128} w={60} h={40} r={6}/><rect x={178} y={138} width={44} height={4} rx={2} fill={LAV2}/><rect x={178} y={148} width={30} height={4} rx={2} fill={M}/>
  <g transform="translate(150 100)"><rect width={46} height={24} rx={12} fill={LAV}/><circle cx={14} cy={12} r={3} fill={V}/><circle cx={23} cy={12} r={3} fill={V}/><circle cx={32} cy={12} r={3} fill={V}/></g>
  <g transform="translate(214 96)"><rect width={40} height={24} rx={12} fill={M}/><path d="M12,12 l5,5 l10,-10" stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round"/></g>
 </g>,
 // 2 Automation setup: a chat enquiry flows through an automation step into a customer record and a booked slot.
 <g key="auto">
  <path d="M95,110 H305" stroke={LAV2} strokeWidth={3} strokeDasharray="6 7"/>
  <circle className="scene-pulse" cx={95} cy={110} r={6} fill={M}/>
  <g transform="translate(30 70)"><Card x={0} y={0} w={66} h={80}/><rect x={10} y={14} width={40} height={14} rx={7} fill={LAV}/><rect x={18} y={36} width={38} height={14} rx={7} fill={M}/><rect x={10} y={58} width={30} height={10} rx={5} fill={LAV}/></g>
  <g transform="translate(167 72)"><circle cx={33} cy={38} r={36} fill={N}/><g transform="translate(33 38)"><g className="scene-gear"><circle r={15} fill="none" stroke={ML} strokeWidth={7} strokeDasharray="6 4.5"/><circle r={6} fill={ML}/></g></g></g>
  <g transform="translate(250 62)"><Card x={0} y={0} w={56} h={44}/><circle cx={16} cy={22} r={8} fill={LAV2}/><rect x={28} y={16} width={20} height={4} rx={2} fill={N}/><rect x={28} y={25} width={14} height={4} rx={2} fill={LAV2}/></g>
  <g transform="translate(316 92)"><Card x={0} y={0} w={60} h={62}/><rect x={0} y={0} width={60} height={14} rx={8} fill={V}/>{[0,1,2,3,4,5].map(i=><rect key={i} x={8+(i%3)*16} y={22+Math.floor(i/3)*18} width={12} height={12} rx={3} fill={i===4?M:LAV}/>)}</g>
  <path d="M306,84 C330,84 340,88 346,92" stroke={LAV2} strokeWidth={3} fill="none"/>
 </g>,
 // 3 100-Day Transformation: five stages along a track, a team member climbing to the finish flag.
 <g key="100">
  <path d="M40,185 L110,150 L180,125 L250,95 L320,60" stroke={LINE} strokeWidth={10} strokeLinecap="round" fill="none"/>
  <path d="M40,185 L110,150 L180,125 L250,95" stroke={V} strokeWidth={10} strokeLinecap="round" fill="none"/>
  {[[40,185],[110,150],[180,125],[250,95],[320,60]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r={13} fill={i<4?V:P} stroke={i<4?P:LAV2} strokeWidth={3}/><text x={x} y={y+4} textAnchor="middle" fontSize="11" fontWeight="700" fill={i<4?'#fff':V}>{i+1}</text></g>)}
  <line x1={320} y1={46} x2={320} y2={14} stroke={N} strokeWidth={3}/><path d="M320,14 h28 l-7,8 l7,8 h-28z" fill={M}/>
  <Person x={262} y={86} s={.9} c={M}/>
  <g transform="translate(46 30)"><Card x={0} y={0} w={92} h={74}/><rect x={0} y={0} width={92} height={18} rx={10} fill={N}/>{Array.from({length:15}).map((_,i)=><rect key={i} x={8+(i%5)*16} y={26+Math.floor(i/5)*15} width={11} height={10} rx={2} fill={i<11?M:LAV}/>)}</g>
 </g>,
 // 4 Growth Circle: peers seated around one table, sharing ideas.
 <g key="circle">
  <ellipse cx={200} cy={128} rx={112} ry={52} fill={LAV}/>
  <ellipse cx={200} cy={124} rx={86} ry={36} fill={N}/>
  <g transform="translate(200 112)"><circle r={15} fill={M}/><path d="M-5,4 h10 M-4,9 h8" stroke="#fff" strokeWidth={2}/><circle cy={-3} r={6} fill="#fff"/></g>
  {[[-130,-30],[-70,-62],[0,-72],[70,-62],[130,-30]].map(([dx,dy],i)=><Person key={i} x={200+dx} y={128+dy+28} s={.8} c={i%2?M:V}/>)}
  <path d="M120,96 Q200,60 280,96" stroke={ML} strokeWidth={2} strokeDasharray="3 6" fill="none"/>
  {[[140,190],[260,190]].map(([x,y],i)=><Person key={'f'+i} x={x} y={y} s={.9} c={i?V:M}/>)}
 </g>,
 // 5 AI Business Partner: two partners side by side reviewing a rising growth board, connected by one shared line.
 <g key="partner">
  <Card x={150} y={26} w={220} h={128} r={14}/>
  <polyline points="170,130 205,112 240,118 275,88 310,74 350,44" fill="none" stroke={V} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round"/>
  <path d="M170,130 205,112 240,118 275,88 310,74 350,44 V146 H170z" fill={LAV} opacity=".8"/>
  <circle cx={350} cy={44} r={8} fill={M}/>
  {[0,1,2].map(i=><line key={i} x1={166} y1={60+i*30} x2={356} y2={60+i*30} stroke={LINE}/>)}
  <Person x={70} y={188} s={1.25} c={V}/><Person x={122} y={188} s={1.25} c={M}/>
  <path d="M70,140 C80,110 112,110 122,140" stroke={ML} strokeWidth={3} fill="none" strokeDasharray="3 5"/>
 </g>,
 // 6 Quantum Weave: institution, creators, supplier and manufacturer woven into one commerce network.
 <g key="weave">
  {[[70,60],[330,60],[70,170],[330,170]].map(([x,y],i)=><path key={i} d={`M${x},${y} C${(x+200)/2},${y} ${(x+200)/2},115 200,115`} stroke={i%2?M:V} strokeWidth={4} fill="none"/>)}
  <path d="M70,60 C200,150 200,80 330,170 M330,60 C200,150 200,80 70,170" stroke={LAV2} strokeWidth={2} fill="none"/>
  <g transform="translate(200 115)"><rect x={-30} y={-30} width={60} height={60} rx={12} fill={N} transform="rotate(45)"/>{[-12,0,12].map(o=><g key={o}><line x1={o} y1={-18} x2={o} y2={18} stroke={ML} strokeWidth={3}/><line x1={-18} y1={o} x2={18} y2={o} stroke={LAV2} strokeWidth={3}/></g>)}</g>
  <g transform="translate(70 60)"><circle r={28} fill={P} stroke={LINE}/><path d="M-14,10 V-2 h28 V10z M-17,-2 L0,-14 L17,-2z" fill={V}/></g>
  <g transform="translate(330 60)"><circle r={28} fill={P} stroke={LINE}/><circle cx={-7} cy={-4} r={6} fill={M}/><circle cx={8} cy={-4} r={6} fill={V}/><path d="M-16,13 q9,-12 18,0 M0,13 q8,-12 16,0" fill={LAV2}/></g>
  <g transform="translate(70 170)"><circle r={28} fill={P} stroke={LINE}/><path d="M-15,12 V-4 L0,-13 L15,-4 V12z" fill={M}/><rect x={-6} y={0} width={12} height={12} fill={P}/></g>
  <g transform="translate(330 170)"><circle r={28} fill={P} stroke={LINE}/><path d="M-16,12 V-2 l8,-6 v6 l8,-6 v6 l8,-6 V-14 h6 V12z" fill={V}/></g>
 </g>,
];

export default function ProgramVisual({index}:{index:number}){
 return <div className={`program-visual program-scene scene-${index}`} aria-hidden="true">
  <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid meet" role="presentation">{scenes[index%scenes.length]}</svg>
 </div>;
}
