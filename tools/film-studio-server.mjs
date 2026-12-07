import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve('dist');
const savePath=path.resolve('public/experience/brandmint-story.webm');
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.webm':'video/webm','.json':'application/json'};
http.createServer((req,res)=>{
  if(req.method==='POST'&&req.url==='/__save-brandmint-film'){
    const chunks=[];let size=0;
    req.on('data',chunk=>{size+=chunk.length;if(size>30000000){res.writeHead(413);res.end();req.destroy();}else chunks.push(chunk);});
    req.on('end',()=>{const b=Buffer.concat(chunks);if(b.length<10000){res.writeHead(400);res.end('Film is empty');return;}fs.writeFileSync(savePath,b);res.writeHead(200,{'Content-Type':'text/plain'});res.end('Saved to the BrandMint AI project');console.log('Saved original film:',b.length,'bytes');});return;
  }
  const filename=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
  if(!filename.startsWith(root+path.sep)||!fs.existsSync(filename)){res.writeHead(404);res.end();return;}
  let data=fs.readFileSync(filename);
  if(filename.endsWith('render-story.html'))data=Buffer.from(data.toString().replace('</body>',`<button id="save-project">Save film to project</button><script>document.getElementById('save-project').onclick=async()=>{const a=document.getElementById('download');if(!a.href.startsWith('blob:'))return;const blob=await(await fetch(a.href)).blob();const result=await fetch('/__save-brandmint-film',{method:'POST',body:blob});document.getElementById('status').textContent=await result.text();};</script></body>`));
  res.writeHead(200,{'Content-Type':types[path.extname(filename)]||'application/octet-stream'});res.end(data);
}).listen(5174,'127.0.0.1',()=>console.log('Local film studio: http://127.0.0.1:5174/tools/render-story.html'));
