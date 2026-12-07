import fs from 'node:fs';
let experience=fs.readFileSync('src/experience/Experience.tsx','utf8');
experience=experience.replace("import HeroWorld from './HeroWorld';","import HeroWorld from './OpeningWorld';");
const start=experience.indexOf('export function BrandHero(){'),end=experience.indexOf('export function ExperienceEffects(){');
experience=experience.slice(0,start)+`export function BrandHero(){
 return <section className="brand-hero opening-editorial" aria-labelledby="brand-title">
  <HeroWorld/>
  <div className="hero-topline"><span>Autonomous Ventures &amp; Business Systems Studio</span><span>BENGALURU, INDIA</span></div>
  <div className="opening-heading"><div className="hero-eyebrow"><span className="mini-spark">✳</span> INTELLIGENCE. CONNECTED.</div><h1 id="brand-title">AI Solutions &amp; Business<br/><em>Automation</em> <span className="hero-location">in Bangalore</span></h1></div>
  <div className="opening-information"><div className="opening-description"><p className="hero-description">BrandMint AI provides AI solutions and AI business automation in Bangalore. We design AI agents, WhatsApp Business automation, AI opportunity mapping, AI executive assistant workflows, and AI-powered business growth systems that help teams streamline operations and grow.</p><div className="hero-secondary"><a href={HOME_COPY.cta[1].href} target="_blank" rel="noopener noreferrer"><MessageCircle size={15}/>{HOME_COPY.cta[1].label}</a><Link to={HOME_COPY.cta[2].href}>{HOME_COPY.cta[2].label}</Link></div></div><div className="opening-actions"><p className="hero-services">AI Agents • WhatsApp Business Automation • Agentic AI Solutions</p><Link className="mint-button" to={HOME_COPY.cta[0].href}>{HOME_COPY.cta[0].label}</Link><a className="film-link" href="#brand-story"><span><ChevronDown size={15}/></span>See how it works</a></div></div>
  <div className="hero-bottom"><span>Built for long-term value.</span><div className="hero-stats">{STATS.map(s=><div key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>)}</div></div>
 </section>;
}

`+experience.slice(end);
experience=experience.replaceAll('#programs .grid>div','#programs .program-stack>div');
fs.writeFileSync('src/experience/Experience.tsx',experience);
let home=fs.readFileSync('src/pages/Home.tsx','utf8');
home=home.replace('            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">\n              {BRANDMINT_PROGRAMS','            <nav className="program-directory" aria-label="Choose a BrandMint program">{BRANDMINT_PROGRAMS.map(p=><a key={p.id} href={\`#program-\${p.id}\`}>{p.title}</a>)}</nav>\n            <div className="program-stack">\n              {BRANDMINT_PROGRAMS');
home=home.replace('                  key={program.id}\n                  className=','                  key={program.id}\n                  id={\`program-\${program.id}\`}\n                  style={{"--program-index": programIndex} as React.CSSProperties}\n                  className=');
fs.writeFileSync('src/pages/Home.tsx',home);
let main=fs.readFileSync('src/main.tsx','utf8').replace('import "./experience/worlds.css";','import "./experience/worlds.css";\nimport "./experience/editorial.css";');fs.writeFileSync('src/main.tsx',main);
