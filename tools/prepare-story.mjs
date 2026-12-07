import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import sharp from 'sharp';
const root=process.cwd(),media=path.resolve('public/experience');
const scenes=JSON.parse(fs.readFileSync('src/experience/story-scenes.json','utf8'));
const ffmpeg=process.env.BRANDMINT_FFMPEG || path.resolve('../media-tools/node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe');
const list=path.resolve('tools/.story-concat.txt');
if(!fs.existsSync(ffmpeg))throw new Error('Set BRANDMINT_FFMPEG to your ffmpeg executable.');
const run=args=>execFileSync(ffmpeg,['-hide_banner','-loglevel','error','-y',...args],{stdio:'inherit',windowsHide:true});
try{
  for(const s of scenes){if(path.basename(s.file)!==s.file||!fs.existsSync(path.join(media,s.file)))throw new Error('Missing or invalid scene: '+s.file);}
  fs.writeFileSync(list,scenes.map(s=>`file '${path.join(media,s.file).replaceAll('\\','/').replaceAll("'","'\\''")}'`).join('\n'));
  run(['-f','concat','-safe','0','-i',list,'-c','copy','-movflags','+faststart',path.join(media,'brandmint-story.mp4')]);
  const poster=path.resolve('tools/.story-poster.png');
  run(['-ss','0.8','-i',path.join(media,scenes[0].file),'-frames:v','1',poster]);
  await sharp(poster).resize({width:1600,withoutEnlargement:true}).webp({quality:88}).toFile(path.join(media,'story-poster.webp'));
  fs.unlinkSync(poster);
  const stamp=t=>{const ms=Math.round(t*1000);return `${String(Math.floor(ms/3600000)).padStart(2,'0')}:${String(Math.floor(ms/60000)%60).padStart(2,'0')}:${String(Math.floor(ms/1000)%60).padStart(2,'0')}.${String(ms%1000).padStart(3,'0')}`;};
  let start=0;const cues=scenes.map(s=>{const end=start+s.duration;const cue=`${stamp(start)} --> ${stamp(end)}\n${s.title}\n${s.copy}`;start=end;return cue;});
  fs.writeFileSync(path.join(media,'brandmint-story.vtt'),'WEBVTT\n\n'+cues.join('\n\n')+'\n');
  console.log(`Prepared ${scenes.length} original Flow scenes · ${start.toFixed(2)} seconds · stream copy, no quality loss.`);
}finally{if(fs.existsSync(list))fs.unlinkSync(list);}
