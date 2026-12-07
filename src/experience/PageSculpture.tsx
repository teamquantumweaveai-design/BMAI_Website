import {useLocation} from 'react-router-dom';
import {Compass,Workflow,ChartNoAxesCombined,Network,GraduationCap,MessageCircle,Users,FileCheck2} from 'lucide-react';
import AmbientVideo from './AmbientVideo';
const subjects:Record<string,{icon:typeof Compass;label:string;parts:string[]}>= {
 '/about':{icon:Compass,label:'Ventures. Systems. Long-term value.',parts:['Build','Design','Enable']},
 '/solutions':{icon:Workflow,label:'Cash Flow Now',parts:['Consult','Implement','Support']},
 '/business-growth':{icon:ChartNoAxesCombined,label:'Business Growth System',parts:['Understand','Implement','Improve']},
 '/quantum-weave':{icon:Network,label:'Core venture of BrandMint AI',parts:['Discover','Connect','Transact']},
 '/ventures':{icon:FileCheck2,label:'What we are building',parts:['Ventures','Systems','Intellectual property']},
 '/academy':{icon:GraduationCap,label:'Learn. Apply. Teach. Lead.',parts:['Student','Operator','Founder']},
 '/contact':{icon:MessageCircle,label:"Let's build something meaningful.",parts:['Business','Community','Idea']},
};
export default function PageSculpture(){
 const {pathname}=useLocation();
 // The Academy hero is the single placement of the workshop film.
 if(pathname==='/academy')return <div className="page-media page-media-academy"><AmbientVideo name="academy-workshop" label="Animated scene: a trainer in Bengaluru explains a workflow diagram to students and business owners working on laptops." aspect="1920 / 900"/></div>;
 const s=subjects[pathname]||{icon:Users,label:'BrandMint AI',parts:['AI','Automation','Growth']};const Icon=s.icon;
 return <div className={`page-sculpture sculpture-${pathname.slice(1)}`} aria-hidden="true"><div className="page-sculpture-base"/><div className="sculpture-fin fin-back"/><div className="sculpture-fin fin-front"><Icon size={90} strokeWidth={.8}/><span>{s.label}</span></div><div className="sculpture-tabs">{s.parts.map((p,i)=><span key={p} style={{'--tab-index':i} as React.CSSProperties}>{p}</span>)}</div></div>;
}
