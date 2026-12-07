import fs from 'node:fs';
import path from 'node:path';

// The handoff specifies navy/blue with mint/green, not literal hex codes.
// Keep accessible green controls and mint artwork; give structural surfaces a navy hue.
const exact = {'f5f8f6':'F5F7FB','15251f':'14233F','607169':'596B82','d8e3dc':'DCE3EE','162d25':'162B4B','102c23':'102748','eaf7ef':'EDF6F5','cae4d5':'CEE4E3'};
const keep = new Set(['167958','105e43','145d43','25a774']);
function colour(hex){
 const rgb=hex.slice(0,6).toLowerCase(),alpha=hex.slice(6);
 if(exact[rgb])return '#'+exact[rgb]+alpha;
 if(keep.has(rgb))return '#'+hex;
 const [r,g,b]=rgb.match(/../g).map(x=>parseInt(x,16)/255);
 const max=Math.max(r,g,b),min=Math.min(r,g,b),l=(max+min)/2;
 if(g<=r||g<b||max>110/255||max-min<.018)return '#'+hex;
 const s=Math.max(.35,Math.min(.7,(max-min)/(1-Math.abs(2*l-1))));
 const h=218/60,c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs(h%2-1)),m=l-c/2;
 return '#'+[0,x,c].map(v=>Math.round((v+m)*255).toString(16).padStart(2,'0')).join('')+alpha;
}
function walk(dir){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){const file=path.join(dir,entry.name);if(entry.isDirectory())walk(file);else if(/\.(css|tsx)$/.test(file)){const old=fs.readFileSync(file,'utf8');const next=old.replace(/#([\da-f]{8}|[\da-f]{6})(?![\da-f])/gi,(_,hex)=>colour(hex));if(old!==next)fs.writeFileSync(file,next);}}}
walk('src');
