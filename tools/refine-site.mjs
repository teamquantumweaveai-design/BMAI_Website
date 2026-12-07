import fs from 'node:fs';
let s=fs.readFileSync('src/experience/Experience.tsx','utf8');
const start=s.indexOf('export function BrandStory(){'),end=s.indexOf('export function ExperienceEffects(){');
if(start<0||end<0)throw new Error('Expected story component');
s=s.slice(0,start)+s.slice(end);
const intro=s.indexOf('export const STORY_CHAPTERS=['),introEnd=s.indexOf('export function BrandHero(){');
s=s.slice(0,intro)+'export { default as BrandStory } from "./BrandStory";\n\n'+s.slice(introEnd);
s=s.replace("const MintSculpture=lazy(()=>import('./MintSculpture'));","import HeroMotion from './HeroMotion';");
s=s.replace(/<Suspense fallback=\{<img className="hero-poster"[\s\S]*?<\/Suspense>/,'<HeroMotion/>');
fs.writeFileSync('src/experience/Experience.tsx',s);
// Retain all original sections; place the contact invitation last.
let home=fs.readFileSync('src/pages/Home.tsx','utf8');
const contact=home.match(/        <section id="contact"[\s\S]*?        <\/section>/)?.[0];
if(contact){home=home.replace(contact,'');home=home.replace('      </main>',contact+'\n\n      </main>');}
fs.writeFileSync('src/pages/Home.tsx',home);
let floating=fs.readFileSync('src/components/floating/FloatingButtons.tsx','utf8');
floating=floating.replace('className="fixed bottom-6 right-6','className="floating-support-stack fixed bottom-6 right-6');
floating=floating.replace('}, 4000);','}, 30000);');
fs.writeFileSync('src/components/floating/FloatingButtons.tsx',floating);
let voice=fs.readFileSync('src/components/voice/voice-agent.css','utf8');
for(const[a,b] of Object.entries({'#ff5c35':'#167958','#df441f':'#105e43','#2e384d':'#15251f','#516f90':'#607169','#cbd6e2':'#d8e3dc','#fff0eb':'#eaf7ef','#ffd9cc':'#cae4d5','#fff8f5':'#f3fbf6'}))voice=voice.replaceAll(a,b);
fs.writeFileSync('src/components/voice/voice-agent.css',voice);
const pkg=JSON.parse(fs.readFileSync('package.json','utf8'));pkg.scripts['build:local']='tsc && node tools/local-vite.mjs build';pkg.scripts['preview:local']='node tools/local-vite.mjs preview';pkg.scripts['story:prepare']='node tools/prepare-story.mjs';fs.writeFileSync('package.json',JSON.stringify(pkg,null,2)+'\n');
