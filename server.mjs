import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url));
const port=Number(process.env.PORT)||4187;
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.pdf':'application/pdf'};
http.createServer((req,res)=>{
 let pathname;try{pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);}catch{res.writeHead(400).end();return;}
 const relative=pathname.replace(/^\/+/, '');let file=path.resolve(root,relative||'index.html');
 if(!file.startsWith(root+path.sep)||relative.split(/[\\/]/).some(s=>s.startsWith('.'))){res.writeHead(403).end();return;}
 if(fs.existsSync(file)&&fs.statSync(file).isDirectory()){
  if(!pathname.endsWith('/')){res.writeHead(308,{Location:pathname+'/'+new URL(req.url,'http://localhost').search}).end();return;}
  file=path.join(file,'index.html');
 }
 const ext=path.extname(file);const found=fs.existsSync(file)&&fs.statSync(file).isFile()&&Boolean(types[ext]);
 if(!found){res.writeHead(404,{'Content-Type':types['.html']});fs.createReadStream(path.join(root,'404.html')).pipe(res);return;}
 res.writeHead(200,{'Content-Type':types[ext],'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});if(req.method==='HEAD'){res.end();return;}fs.createReadStream(file).pipe(res);
}).listen(port,'127.0.0.1',()=>console.log(`Neoenamele preview: http://127.0.0.1:${port}`));
