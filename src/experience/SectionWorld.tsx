/** Procedural decoration; supplied media is never reused as a background. */
export default function SectionWorld({variant='workspace'}:{variant?:'workspace'|'connected';motion?:boolean}){
 return <div className={`section-world world-${variant}`} aria-hidden="true"><div className="section-stratum"/><div className="section-stratum stratum-two"/><div className="section-stratum stratum-three"/></div>;
}
