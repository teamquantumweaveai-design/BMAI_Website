import fs from 'node:fs';
import path from 'node:path';
const root=process.cwd();
const home=path.join(root,'src/pages/Home.tsx');
let s=fs.readFileSync(home,'utf8');
s=s.replace('import Navbar from','import { BrandHero, BrandStory } from "@/experience/Experience";\nimport Navbar from');
const start=s.indexOf('        {/* HERO SECTION */}');
const end=s.indexOf('        <LogoStrip />',start);
if(start<0||end<0)throw new Error('Expected original hero');
s=s.slice(0,start)+'        <BrandHero />\n\n'+s.slice(end);
s=s.replace('className="flex-grow bg-[#F8F9FA] text-[#2E384D]"','className="editorial-home flex-grow bg-[#F8F9FA] text-[#2E384D]"');
s=s.replace('<section className="py-24 bg-white','<section id="focus" className="py-24 bg-white');
const sections=[...s.matchAll(/        <section\b[\s\S]*?        <\/section>/g)];
console.log('Preserving sections:',sections.map(m=>m[0].match(/id="([^"]+)"/)?.[1]));
const ordered=[];
for(const id of ['what-we-do','programs','focus','problem','believe','partners','ventures','why','contact']) {
  const block=sections.find(m=>m[0].startsWith(`        <section id="${id}"`));
  if(block)ordered.push(block[0]);
  if(id==='what-we-do')ordered.push('        <BrandStory />');
}
sections.forEach(m=>{if(!ordered.includes(m[0]))ordered.push(m[0]);});
s=s.slice(0,sections[0].index)+ordered.join('\n\n')+s.slice(sections.at(-1).index+sections.at(-1)[0].length);
fs.writeFileSync(home,s);
const palette={'#F8F9FA':'#F5F8F6','#2E384D':'#15251F','#516F90':'#607169','#FF5C35':'#167958','#DF441F':'#105E43','#FF7A59':'#77DCB0','#FFF2EE':'#EAF7EF','#FFDCD3':'#CAE4D5','#CBD6E2':'#D8E3DC','#0D3330':'#102C23','#2D3E50':'#162D25','#FADAE5':'#E3F5EB','#F7C4A5':'#C9EEDC'};
function walk(dir){for(const item of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,item.name);if(item.isDirectory()){if(item.name!=='experience')walk(p);}else if(/\.(tsx|jsx|css)$/.test(p)){let t=fs.readFileSync(p,'utf8');for(const [a,b]of Object.entries(palette))t=t.replaceAll(a,b);t=t.replaceAll('255,92,53','22,121,88').replaceAll('255, 92, 53','22, 121, 88').replaceAll('255, 122, 89','119, 220, 176');fs.writeFileSync(p,t);}}}
walk(path.join(root,'src'));
const nav=path.join(root,'src/components/sections/Navbar.tsx');
let t=fs.readFileSync(nav,'utf8').replaceAll('1440px','1280px').replace('"fixed top-0 left-0 right-0 z-50','"brand-nav fixed top-0 left-0 right-0 z-50').replace('className="max-w-[1600px]','className="max-w-[1440px]');fs.writeFileSync(nav,t);
const app=path.join(root,'src/App.tsx');t=fs.readFileSync(app,'utf8').replace('import SEOManager from','import { ExperienceEffects } from "./experience/Experience";\nimport SEOManager from').replace('<SEOManager />','<SEOManager />\n      <ExperienceEffects />');fs.writeFileSync(app,t);
const main=path.join(root,'src/main.tsx');t=fs.readFileSync(main,'utf8').replace('import "./styles/globals.css";','import "./styles/globals.css";\nimport "./experience/experience.css";');fs.writeFileSync(main,t);
