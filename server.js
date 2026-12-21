// Ritmo API — backend inicial sem dependências externas (Node.js 18+)
// Uso pessoal/local. Antes de publicar na internet, adicione autenticação e HTTPS.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, 'data');
const DB_FILE = path.join(DATA_DIR, 'ritmo-data.json');
const PORT = Number(process.env.PORT || 3000);
const MIME = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.webmanifest':'application/manifest+json','.svg':'image/svg+xml'};
const empty = () => ({tasks:[],habits:[],events:[],history:[],memory:[],xp:0,xpEvents:[],profile:{name:'Seu Ritmo'}});
fs.mkdirSync(DATA_DIR,{recursive:true});
function readDB(){try{return {...empty(),...JSON.parse(fs.readFileSync(DB_FILE,'utf8'))}}catch{return empty()}}
function writeDB(data){const safe={...empty(),...data};const temp=DB_FILE+'.'+crypto.randomBytes(4).toString('hex')+'.tmp';fs.writeFileSync(temp,JSON.stringify(safe,null,2));fs.renameSync(temp,DB_FILE);return safe}
function send(res,status,obj){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','Access-Control-Allow-Origin':'same-origin'});res.end(JSON.stringify(obj))}
const server=http.createServer((req,res)=>{
  if(req.method==='GET'&&req.url==='/api/health')return send(res,200,{ok:true,app:'Ritmo API',storage:'json-file'});
  if(req.url==='/api/data'&&req.method==='GET')return send(res,200,readDB());
  if(req.url==='/api/data'&&req.method==='PUT'){
    let body='';req.on('data',chunk=>{body+=chunk;if(body.length>2_000_000){req.destroy()}});
    req.on('end',()=>{try{const data=JSON.parse(body);if(!data||typeof data!=='object'||Array.isArray(data))return send(res,400,{error:'Formato inválido'});const saved=writeDB(data);send(res,200,{ok:true,savedAt:new Date().toISOString(),xp:saved.xp})}catch(e){send(res,400,{error:'JSON inválido'})}});return;
  }
  if(req.method!=='GET'&&req.method!=='HEAD')return send(res,405,{error:'Método não permitido'});
  let pathname=decodeURIComponent((req.url||'/').split('?')[0]);if(pathname==='/')pathname='/index.html';const file=path.resolve(ROOT,'.'+pathname);if(!file.startsWith(ROOT+path.sep)){res.writeHead(403);return res.end('Forbidden')}
  fs.readFile(file,(err,buf)=>{if(err){res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'});return res.end('Arquivo não encontrado')}res.writeHead(200,{'Content-Type':MIME[path.extname(file)]||'application/octet-stream','Cache-Control':'no-cache'});if(req.method==='HEAD')return res.end();res.end(buf)});
});
server.listen(PORT,'0.0.0.0',()=>console.log(`Ritmo disponível em http://localhost:${PORT}`));
