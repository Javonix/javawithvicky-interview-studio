// Dependency-free local preview. Binds to loopback only.
import http from 'node:http';
import { readFile } from 'node:fs/promises';
const files = new Map([
  ['/', ['index.html','text/html; charset=utf-8']],
  ['/index.html',['index.html','text/html; charset=utf-8']],
  ['/app.js',['app.js','text/javascript; charset=utf-8']],
  ['/data.js',['data.js','text/javascript; charset=utf-8']],
  ['/style.css',['style.css','text/css; charset=utf-8']]
]);
const port = Number(process.env.PORT || 8080);
if(!Number.isInteger(port) || port<1 || port>65535) throw new Error('PORT must be 1-65535');
const server = http.createServer(async (req,res)=>{
  const entry=files.get(req.url?.split('?')[0]);
  if(!entry || !['GET','HEAD'].includes(req.method)) {res.writeHead(404);res.end('Not found');return;}
  try {
    const bytes=await readFile(new URL(entry[0],import.meta.url));
    res.writeHead(200,{'Content-Type':entry[1],'X-Content-Type-Options':'nosniff','Cache-Control':'no-store'});
    res.end(req.method==='HEAD'?undefined:bytes);
  }catch{res.writeHead(500);res.end('Cannot read app file');}
});
server.on('error',err=>{console.error('Server could not start:',err.message);process.exitCode=1;});
server.listen(port,'127.0.0.1',()=>console.log('JavaWithVicky: http://localhost:'+port+'\nPress Ctrl+C to stop.'));
