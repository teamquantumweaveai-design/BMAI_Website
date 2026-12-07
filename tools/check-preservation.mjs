import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
import ts from 'typescript';
const git=file=>execFileSync('git',['show',`HEAD:${file}`],{encoding:'utf8',windowsHide:true});
const unchanged=['src/lib/constants.ts','src/lib/newsletter.ts','src/components/voice/VoiceAgent.tsx','src/components/voice/realtime.ts','src/components/voice/website-actions.ts','src/components/SEOManager.tsx','public/sitemap.xml','public/api/voice/knowledge.json'];
for(const file of unchanged)assert.equal(fs.readFileSync(file,'utf8').replaceAll('\r\n','\n'),git(file).replaceAll('\r\n','\n'),`Protected source changed: ${file}`);
const normalize=s=>s.replace(/&amp;/g,'&').replace(/&gt;/g,'>').replace(/\s+/g,' ').trim().toLowerCase();
function text(source){const result=[];const tree=ts.createSourceFile('source.tsx',source,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);function visit(node){if(ts.isJsxText(node)){const value=normalize(node.getText(tree));if(value.length)result.push(value);}ts.forEachChild(node,visit);}visit(tree);return result;}
const extras=fs.readFileSync('src/experience/Experience.tsx','utf8');
const originals=execFileSync('git',['ls-files','src/pages/*.tsx','src/components/sections/*.tsx'],{encoding:'utf8',windowsHide:true}).trim().split(/\r?\n/);
let checked=0;
for(const file of originals){const before=text(git(file)).filter(v=>v.length>12);const after=text(fs.readFileSync(file,'utf8')+(file==='src/pages/Home.tsx'?extras:'' )).join(' ');for(const value of before){assert.ok(after.includes(value),`Original visible copy missing from ${file}: ${value}`);checked++;}}
console.log(`PASS: ${checked} original visible-copy passages preserved; ${unchanged.length} protected content/integration files byte-equivalent after line-ending normalization.`);
