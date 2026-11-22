import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';

const root = resolve(process.cwd());
const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.json':'application/json; charset=utf-8'};
const server = createServer(async (req,res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    const file = resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
    if (file !== root && !file.startsWith(root + sep)) {res.writeHead(403);res.end('Forbidden');return;}
    if (!['.html','.js','.css','.svg','.json'].includes(extname(file))) {res.writeHead(404);res.end('Not found');return;}
    const info = await stat(file);
    if (!info.isFile()) {res.writeHead(404);res.end('Not found');return;}
    const data = await readFile(file);
    res.writeHead(200, {'Content-Type':mime[extname(file)],'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
    res.end(data);
  } catch {res.writeHead(404);res.end('Not found');}
});
server.listen(8000,'127.0.0.1',()=>console.log('Local preview: http://127.0.0.1:8000'));
