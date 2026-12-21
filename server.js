// Backend local de desenvolvimento. Não exponha publicamente sem autenticação.
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const ROOT=__dirname,DATA=path.join(ROOT,'data'),FILE=path.join(DATA,'ritmo-data.json'),PORT=Number(process.env.PORT||3000);
const MIME={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.webmanifest':'application/manifest+json','.svg':'image/svg+xml'};
const empty=()=>({schemaVersion:3,tasks:[],habits:[],events:[],history:[],memory:[],inbox:[],xp:0,xpEvents:[],profile:{name:'Seu Ritmo'}});
fs.mkdirSync(DATA,{recursive:true});
function readDB(){try{return {...empty(),...JSON.parse(fs.readFileSync(FILE,'utf8'))}}catch{return empty()}}
function writeDB(data){const temp=FILE+'.'+crypto.randomBytes(4).toString('hex')+'.tmp';fs.writeFileSync(temp,JSON.stringify({...empty(),...data},null,2));fs.renameSync(temp,FILE);return readDB()}
function send(res,status,obj){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(obj))}
const server=http.createServer((req,res)=>{
 if(req.method==='GET'&&req.url==='/api/health')return send(res,200,{ok:true,app:'Ritmo API',storage:'json-file'});
 if(req.url==='/api/data'&&req.method==='GET')return send(res,200,readDB());
 if(req.url==='/api/data'&&req.method==='PUT'){let body='';req.on('data',chunk=>{body+=chunk;if(body.length>2_000_000){req.destroy()}});req.on('end',()=>{try{const data=JSON.parse(body);if(!data||typeof data!=='object'||Array.isArray(data))return send(res,400,{error:'Formato inválido'});const saved=writeDB(data);send(res,200,{ok:true,savedAt:new Date().toISOString(),xp:saved.xp})}catch{return send(res,400,{error:'JSON inválido'})}});return}
 if(req.method!=='GET'&&req.method!=='HEAD')return send(res,405,{error:'Método não permitido'});
 let pathname=decodeURIComponent((req.url||'/').split('?')[0]);if(pathname==='/')pathname='/index.html';const file=path.resolve(ROOT,'.'+pathname);if(!file.startsWith(ROOT+path.sep)){res.writeHead(403);return res.end('Forbidden')}
 fs.readFile(file,(err,buffer)=>{if(err){res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'});return res.end('Arquivo não encontrado')}res.writeHead(200,{'Content-Type':MIME[path.extname(file)]||'application/octet-stream','Cache-Control':'no-cache'});if(req.method==='HEAD')return res.end();res.end(buffer)});
});
server.listen(PORT,'0.0.0.0',()=>console.log(`Ritmo disponível em http://localhost:${PORT}`));
