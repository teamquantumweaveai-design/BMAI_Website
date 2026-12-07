import fs from 'node:fs';
let home=fs.readFileSync('src/pages/Home.tsx','utf8').replaceAll('\r\n','\n');
home=home.replace('import ScrollRail from','import ProgramVisual from "@/experience/ProgramVisual";\nimport SectionWorld from "@/experience/SectionWorld";\nimport ScrollRail from');
home=home.replace('BRANDMINT_PROGRAMS.map((program) => (','BRANDMINT_PROGRAMS.map((program, programIndex) => (');
const needle='className="flex flex-col justify-between h-full bg-[#F5F8F6] rounded-2xl border border-[#D8E3DC] p-7 hover:border-[#167958]/50 hover:shadow-lg transition-all duration-300 group"\n                >';
if(!home.includes(needle))throw new Error('Expected original program card');
home=home.replace(needle,needle+'\n                  <ProgramVisual index={programIndex} />');
for(const id of ['programs','focus','problem','believe','partners','why-brandmint','contact']){const pattern=new RegExp(`(<section id="${id}"[^>]*>)`);home=home.replace(pattern,`$1\n          <SectionWorld variant="${['problem','partners','contact'].includes(id)?'connected':'workspace'}"${id==='contact'?' motion':''} />`);}
home=home.split('\n').map(line=>line.trimEnd()).join('\n');fs.writeFileSync('src/pages/Home.tsx',home);
let main=fs.readFileSync('src/main.tsx','utf8').replace('import "./experience/cinematic.css";','import "./experience/cinematic.css";\nimport "./experience/worlds.css";');fs.writeFileSync('src/main.tsx',main);
let pkg=JSON.parse(fs.readFileSync('package.json','utf8'));pkg.scripts['check:content']='node tools/check-preservation.mjs';fs.writeFileSync('package.json',JSON.stringify(pkg,null,2)+'\n');
let ignore=fs.readFileSync('.gitignore','utf8');if(!ignore.includes('/dist-cinematic'))ignore+='\n# Local cinematic preview output\n/dist-cinematic\n';fs.writeFileSync('.gitignore',ignore);
