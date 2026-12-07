import fs from 'node:fs';
const file='src/experience/Experience.tsx';
let source=fs.readFileSync(file,'utf8').replace("import HeroWorld from './OpeningWorld';","import {useState} from 'react';\nimport BusinessObjects from './BusinessObjects';");
const start=source.indexOf('export function BrandHero()');
const end=source.indexOf('export function ExperienceEffects()');
source=source.slice(0,start)+`export function BrandHero(){
 const [paused,setPaused]=useState(false);
 const move=(e:React.PointerEvent<HTMLElement>)=>{if(paused||e.pointerType!=='mouse'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--look-x',String((e.clientX-r.left)/r.width-.5));e.currentTarget.style.setProperty('--look-y',String((e.clientY-r.top)/r.height-.5));};
 return <section className={\`brand-hero opening-editorial system-opening \${paused?'opening-paused':''}\`} aria-labelledby="brand-title" onPointerMove={move} onPointerLeave={e=>{e.currentTarget.style.setProperty('--look-x','0');e.currentTarget.style.setProperty('--look-y','0');}}>
  <div className="hero-topline"><span>Autonomous Ventures &amp; Business Systems Studio</span><span>BENGALURU, INDIA</span></div>
  <div className="opening-heading"><div className="hero-eyebrow"><span className="status-dot"/> Proven Expertise. Amplified by AI.</div><h1 id="brand-title">Building Systems <br/>That Help <em>People Grow.</em></h1><p className="handoff-tagline">{HOME_COPY.heroSubtitle}</p></div>
  <div className="system-opening-stage" aria-hidden="true"><div className="opening-platform"/><div className="opening-bridge"/><div className="hero-business-object object-one"><BusinessObjects kind={0}/></div><div className="hero-business-object object-two"><BusinessObjects kind={1}/></div><div className="hero-business-object object-three"><BusinessObjects kind={2}/></div><div className="system-stage-label"><span>Enquiries</span><i/><span>Connected workflows</span><i/><span>Results</span></div></div>
  <div className="opening-information"><div className="opening-description"><p className="hero-description">{HOME_COPY.heroDescription}</p><details className="handoff-solution-detail"><summary>Our AI solutions in Bengaluru</summary><h2>AI Solutions &amp; Business<br/><em>Automation</em> <span className="hero-location">in Bangalore</span></h2><p>BrandMint AI provides AI solutions and AI business automation in Bangalore. We design AI agents, WhatsApp Business automation, AI opportunity mapping, AI executive assistant workflows, and AI-powered business growth systems that help teams streamline operations and grow.</p></details><div className="hero-secondary"><a href={HOME_COPY.cta[1].href} target="_blank" rel="noopener noreferrer"><MessageCircle size={15}/>{HOME_COPY.cta[1].label}</a><Link to={HOME_COPY.cta[2].href}>{HOME_COPY.cta[2].label}</Link></div></div><div className="opening-actions"><p className="hero-services">AI Agents • WhatsApp Business Automation • Agentic AI Solutions</p><Link className="mint-button" to={HOME_COPY.cta[0].href}>{HOME_COPY.cta[0].label}</Link><a className="film-link" href="#brand-story"><span><ChevronDown size={15}/></span>See how it works</a></div></div>
  <button type="button" className="hero-world-control" aria-label={paused?'Resume 3D motion':'Pause 3D motion'} aria-pressed={paused} onClick={()=>setPaused(!paused)}>{paused?'Resume motion':'Pause motion'}</button>
  <div className="hero-bottom"><span>Built for long-term value.</span><div className="hero-stats">{STATS.map(s=><div key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>)}</div></div>
 </section>;
}

`+source.slice(end);
fs.writeFileSync(file,source);
const main='src/main.tsx';source=fs.readFileSync(main,'utf8').replace(/import "\.\/experience\/(?:experience|film|cinematic|worlds|editorial|sequence|handoff-theme)\.css";\r?\n/g,'');source=source.replace('import "./styles/globals.css";','import "./styles/globals.css";\nimport "./experience/connected-business.css";');fs.writeFileSync(main,source);
const home='src/pages/Home.tsx';source=fs.readFileSync(home,'utf8');
// Reorder complete original sections, preserving the existing JSX and all wording.
const ids=['what-we-do','programs','focus','problem','believe','partners','ventures','why-brandmint','contact'];
const blocks=Object.fromEntries(ids.map(id=>{const a=source.indexOf('<section id="'+id+'"');const b=source.indexOf('</section>',a)+10;return [id,source.slice(a,b)];}));
const a=source.indexOf('<section id="what-we-do"');const b=source.indexOf('</section>',source.indexOf('<section id="contact"'))+10;
source=source.slice(0,a)+['focus','what-we-do','programs','problem','why-brandmint','partners','ventures','believe','contact'].map(id=>blocks[id]).join('\n\n        ')+source.slice(b);fs.writeFileSync(home,source);
