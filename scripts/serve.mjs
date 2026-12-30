import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PORT = process.env.PORT || 5173;
const TYPES = {'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.gif':'image/gif','.avif':'image/avif','.svg':'image/svg+xml','.otf':'font/otf','.json':'application/json','.md':'text/plain; charset=utf-8'};
createServer(async (req,res)=>{
  try{
    let p = decodeURIComponent(new URL(req.url,'http://x').pathname);
    if(p==='/') p='/index.html';
    const file = join(ROOT,p);
    if(!file.startsWith(ROOT)) throw 0;
    const data = await readFile(file);
    res.writeHead(200,{'Content-Type':TYPES[extname(file).toLowerCase()]||'application/octet-stream','Cache-Control':'no-cache'});
    res.end(data);
  }catch{ res.writeHead(404,{'Content-Type':'text/plain'}); res.end('Not found'); }
}).listen(PORT,()=>console.log(`Asha Portofolio → http://localhost:${PORT}`));
