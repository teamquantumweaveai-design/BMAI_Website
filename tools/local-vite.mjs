import {createServer,build,preview} from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import fs from 'node:fs';
const outDir='dist-cinematic';
const config={
 configFile:false,plugins:[react()],
 resolve:{preserveSymlinks:true,alias:{'@':path.resolve('src')}},
 server:{host:'127.0.0.1',port:5180,strictPort:true},
 build:{outDir,emptyOutDir:false,copyPublicDir:false,rollupOptions:{
  input:{main:path.resolve('index.html'),aiWorkforce:path.resolve('ai-workforce/index.html')},
  output:{manualChunks:{react:['react','react-dom','react-router-dom'],motion:['framer-motion'],supabase:['@supabase/supabase-js']}}
 }}
};
// Skip identical public assets: Windows can keep playing MP4 files open while a new UI builds.
function syncPublic(from,to){fs.mkdirSync(to,{recursive:true});for(const entry of fs.readdirSync(from,{withFileTypes:true})){const source=path.join(from,entry.name),dest=path.join(to,entry.name);if(entry.isDirectory())syncPublic(source,dest);else if(!fs.existsSync(dest)||!fs.readFileSync(source).equals(fs.readFileSync(dest)))fs.copyFileSync(source,dest);}}
if(process.argv[2]==='build'){syncPublic(path.resolve('public'),path.resolve(outDir));await build(config);}
else if(process.argv[2]==='preview'){const s=await preview({...config,preview:{host:'127.0.0.1',port:5180,strictPort:true}});s.printUrls();}
else{const s=await createServer(config);await s.listen();s.printUrls();}
