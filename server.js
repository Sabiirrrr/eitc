// SmartEdu Quiz Time — serveur local (aucune dépendance, Node 16+)
const http=require('http'),fs=require('fs'),path=require('path'),os=require('os'),crypto=require('crypto');
const PORT=+process.env.PORT||3000, DATA=path.join(__dirname,'data.json'), QF=path.join(__dirname,'questions.json'), W=[1,2,3];
let DOMAINS=[];
function seed(){const raw=require('./questions.js');return raw.map((d,k)=>({n:d.n,ic:d.ic,qs:d.qs.map((q,i)=>({id:'q'+k+'_'+i,t:q.t,pts:W[i],time:0,o:q.o.map(x=>[x[0],x[1]?1:0])}))}))}
try{DOMAINS=JSON.parse(fs.readFileSync(QF,'utf8'))}catch(e){DOMAINS=seed();try{fs.writeFileSync(QF,JSON.stringify(DOMAINS,null,1))}catch(x){}}
let PG=null,dbReady=false;
if(process.env.DATABASE_URL){const {Pool}=require('pg');const u=process.env.DATABASE_URL;PG=new Pool({connectionString:u,ssl:/render\.com|supabase|neon/.test(u)?{rejectUnauthorized:false}:false,max:3});PG.on('error',e=>console.log('pg error',e.message))}
const dbSet=(k,v)=>{if(!PG||!dbReady)return;PG.query('insert into kv(key,value) values($1,$2) on conflict(key) do update set value=excluded.value',[k,JSON.stringify(v)]).catch(e=>console.log('db write failed:',e.message))};
async function initDB(){if(!PG)return;await PG.query('create table if not exists kv(key text primary key, value text not null)');
 const r=await PG.query('select key,value from kv');const m={};r.rows.forEach(x=>m[x.key]=x.value);
 if(m.state){try{S=Object.assign(S,JSON.parse(m.state));S.cfg=Object.assign({time:20,rev:6,auto:true,shuffle:true},S.cfg)}catch(e){}}
 if(m.questions){try{DOMAINS=JSON.parse(m.questions)}catch(e){}}
 if(process.env.HOSTKEY)S.hostKey=process.env.HOSTKEY;if(!S.hostKey)S.hostKey=crypto.randomBytes(4).toString('hex');
 dbReady=true;dbSet('state',S);dbSet('questions',DOMAINS);console.log('  Base de données connectée.')}
const uid=()=>'q'+crypto.randomBytes(4).toString('hex');
let S={hostKey:'',groups:[],valid:{},adjust:{},cfg:{time:20,rev:6,auto:true,shuffle:true}};
try{S=Object.assign(S,JSON.parse(fs.readFileSync(DATA,'utf8')))}catch(e){}
S.cfg=Object.assign({time:20,rev:6,auto:true,shuffle:true},S.cfg);
if(process.env.HOSTKEY)S.hostKey=process.env.HOSTKEY;
if(!S.hostKey)S.hostKey=crypto.randomBytes(4).toString('hex');
const save=()=>{try{fs.writeFileSync(DATA,JSON.stringify(S))}catch(e){}dbSet('state',S)};save();
let G={phase:'lobby',d:-1,q:0,endsAt:0,revEnds:0,answers:{},pts:{},fin:0,timer:null,single:false};
const clients=new Set();
function rng(str){let h=2166136261;for(const c of str){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return()=>{h+=0x6D2B79F5;let t=Math.imul(h^h>>>15,1|h);t^=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function order(d,i){const q=DOMAINS[d].qs[i],n=q.o.length,a=[...Array(n).keys()];if(!S.cfg.shuffle)return a;const r=rng('q'+q.id);for(let k=n-1;k>0;k--){const j=Math.floor(r()*(k+1));[a[k],a[j]]=[a[j],a[k]]}return a}
const qid=(d,i)=>DOMAINS[d].qs[i].id;
function calc(d,i,answers){const q=DOMAINS[d].qs[i],ord=order(d,i),nc=Math.max(1,q.o.filter(o=>o[1]).length),out={};
 S.groups.forEach(g=>{const ch=answers[g.id]||[];let r=0,w=0;ch.forEach(p=>{q.o[ord[p]][1]?r++:w++});out[g.id]=Math.round(Math.max(0,(r-w)/nc)*q.pts*100)/100});return out}
function total(g){let t=S.adjust[g.id]||0;Object.values(S.valid).forEach(v=>{t+=v[g.id]||0});return Math.round(t*100)/100}
function ranking(){const a=S.groups.map(g=>({id:g.id,name:g.name,members:g.members,t:total(g)})).sort((x,y)=>y.t-x.t||x.name.localeCompare(y.name));let r=0;a.forEach((e,k)=>{if(k===0||e.t<a[k-1].t)r=k+1;e.r=r});return a}
function startQ(){const T=DOMAINS[G.d].qs[G.q].time||S.cfg.time;G.answers={};G.pts={};G.phase='question';G.dur=T;G.endsAt=Date.now()+T*1000;clearTimeout(G.timer);G.timer=setTimeout(closeQ,T*1000+250);bc()}
function closeQ(){if(G.phase!=='question')return;clearTimeout(G.timer);G.pts=calc(G.d,G.q,G.answers);S.valid[qid(G.d,G.q)]=G.pts;save();G.phase='reveal';G.revEnds=S.cfg.auto?Date.now()+S.cfg.rev*1000:0;if(S.cfg.auto)G.timer=setTimeout(nextQ,S.cfg.rev*1000);bc()}
function nextQ(){if(G.phase!=='reveal')return;clearTimeout(G.timer);if(!G.single&&G.q<DOMAINS[G.d].qs.length-1){G.q++;startQ()}else{G.phase='between';bc()}}
function view(c){
 const v={phase:G.phase,now:Date.now(),cfg:S.cfg,n:S.groups.length};
 if(G.phase==='question'||G.phase==='reveal'){const q=DOMAINS[G.d].qs[G.q],ord=order(G.d,G.q);
  Object.assign(v,{dom:DOMAINS[G.d].n,ic:DOMAINS[G.d].ic,d:G.d,qn:G.q+1,qtot:G.single?1:DOMAINS[G.d].qs.length,pts:q.pts,dur:G.dur,text:q.t,opts:ord.map(x=>q.o[x][0]),endsAt:G.endsAt,answered:Object.keys(G.answers).filter(k=>(G.answers[k]||[]).length).length});
  if(G.phase==='reveal'){v.correct=ord.map((x,p)=>q.o[x][1]?p:-1).filter(p=>p>=0);v.revEnds=G.revEnds}}
 if(c.host){
  v.groups=S.groups.map(g=>({id:g.id,name:g.name,members:g.members,answered:(G.answers[g.id]||[]).length>0,pick:G.phase==='reveal'?(G.answers[g.id]||[]):undefined,got:G.phase==='reveal'?G.pts[g.id]:undefined,total:total(g)}));
  v.doms=DOMAINS.map((d,k)=>({n:d.n,ic:d.ic,total:d.qs.length,done:d.qs.filter(q=>S.valid[q.id]).length}));
  v.rank=ranking();v.fin=G.fin;
  if(G.phase==='reveal'){const cnt=Array(v.opts.length).fill(0);Object.values(G.answers).forEach(a=>a.forEach(p=>cnt[p]++));v.dist=cnt}
 }else{
  const g=S.groups.find(g=>g.id===c.gid);v.me=g?{id:g.id,name:g.name,members:g.members}:null;
  if(g){v.sel=G.answers[g.id]||[];if(G.phase==='reveal')v.got=G.pts[g.id];
   if(G.phase==='between'||G.phase==='lobby'){v.last=null}
   if(G.phase==='final'){const r=ranking(),k=r.findIndex(e=>e.id===g.id);v.fin=G.fin;v.nrank=r.length;if(k>=r.length-G.fin)v.final={rank:r[k].r,total:r[k].t}}}
 }
 return v}
function bc(){for(const c of clients){try{c.res.write('data: '+JSON.stringify(view(c))+'\n\n')}catch(e){clients.delete(c)}}}
setInterval(()=>{for(const c of clients){try{c.res.write(': hb\n\n')}catch(e){clients.delete(c)}}},15000);
function ips(){const o=[];for(const l of Object.values(os.networkInterfaces()))for(const a of l||[])if(a.family==='IPv4'&&!a.internal)o.push(a.address);return o}
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css'};
function body(req){return new Promise(r=>{let b='';req.on('data',c=>{b+=c;if(b.length>1e5)req.destroy()});req.on('end',()=>{try{r(JSON.parse(b||'{}'))}catch(e){r({})}})})}
const json=(res,o,c=200)=>{res.writeHead(c,{'Content-Type':'application/json'});res.end(JSON.stringify(o))};
const clean=(s,n)=>String(s||'').replace(/[\u0000-\u001f<>]/g,'').trim().slice(0,n);
const _srv=http.createServer(async(req,res)=>{
 const u=new URL(req.url,'http://x'),p=u.pathname,isHost=u.searchParams.get('k')===S.hostKey||req.headers['x-key']===S.hostKey;
 if(req.method==='GET'){
  if(p==='/ping'){res.writeHead(200,{'Content-Type':'text/plain','Cache-Control':'no-store'});return res.end('ok')}
  if(p==='/events'){const host=u.searchParams.get('k')===S.hostKey;let gid=null;
   if(!host){const t=u.searchParams.get('t'),g=S.groups.find(g=>g.token===t);gid=g?g.id:null}
   res.writeHead(200,{'Content-Type':'text/event-stream','Cache-Control':'no-cache','Connection':'keep-alive'});
   const c={res,host,gid};clients.add(c);req.on('close',()=>clients.delete(c));res.write('retry: 1500\n\n');res.write('data: '+JSON.stringify(view(c))+'\n\n');return}
  if(p==='/api/info'){if(!isHost)return json(res,{},403);let tunnel='';try{const m=fs.readFileSync(path.join(__dirname,'tunnel.log'),'utf8').match(/https:\/\/(?!api\.)[a-z0-9-]+\.trycloudflare\.com/);if(m)tunnel=m[0]}catch(e){}return json(res,{ips:ips(),port:PORT,tunnel})}
  const f=p==='/'?'play.html':p==='/host'?'host.html':p.slice(1);
  if(f==='host.html'&&!isHost){res.writeHead(403,{'Content-Type':'text/plain; charset=utf-8'});return res.end('Accès animateur refusé. Utilisez le lien affiché dans le terminal.')}
  const fp=path.join(__dirname,'public',f);if(!fp.startsWith(path.join(__dirname,'public'))||!fs.existsSync(fp)||fs.statSync(fp).isDirectory()){res.writeHead(404);return res.end('404')}
  res.writeHead(200,{'Content-Type':MIME[path.extname(fp)]||'application/octet-stream','Cache-Control':'no-store'});return fs.createReadStream(fp).pipe(res)}
 if(req.method==='POST'){const b=await body(req);
  if(p==='/api/join'){const name=clean(b.name,28),members=(Array.isArray(b.members)?b.members:[]).map(m=>clean(m,28)).filter(Boolean).slice(0,8);
   if(!name)return json(res,{err:"Donne un nom à ton groupe."},400);if(!members.length)return json(res,{err:"Ajoute au moins un membre."},400);
   if(S.groups.some(g=>g.name.toLowerCase()===name.toLowerCase()))return json(res,{err:"Ce nom de groupe existe déjà."},400);
   if(G.phase==='final')return json(res,{err:"La séance est terminée."},400);
   const g={id:'g'+crypto.randomBytes(3).toString('hex'),token:crypto.randomBytes(8).toString('hex'),name,members};S.groups.push(g);save();bc();return json(res,{token:g.token})}
  if(p==='/api/answer'){const g=S.groups.find(g=>g.token===b.t);if(!g||G.phase!=='question'||Date.now()>G.endsAt+400)return json(res,{err:'closed'},400);
   const nopt=DOMAINS[G.d].qs[G.q].o.length;const sel=[...new Set((Array.isArray(b.sel)?b.sel:[]).map(Number).filter(x=>x>=0&&x<nopt))];G.answers[g.id]=sel;bc();return json(res,{ok:1})}
  if(!isHost)return json(res,{err:'forbidden'},403);
  if(p==='/api/host/start'){const d=+b.d;if(!(d>=0&&d<DOMAINS.length)||G.phase==='question'||G.phase==='reveal')return json(res,{err:'busy'},400);if(!DOMAINS[d].qs.length)return json(res,{err:'Ce domaine n a aucune question.'},400);G.d=d;G.q=Math.max(0,Math.min(DOMAINS[d].qs.length-1,+b.q||0));G.single=!!b.single;if(!S.groups.length)return json(res,{err:'Aucune équipe inscrite.'},400);startQ();return json(res,{ok:1})}
  if(p==='/api/host/qget')return json(res,DOMAINS);
  if(p==='/api/host/qset'){if(G.phase==='question'||G.phase==='reveal')return json(res,{err:'Termine le quiz en cours avant de modifier les questions.'},400);
   const dm=b.domains;if(!Array.isArray(dm)||dm.length<1||dm.length>40)return json(res,{err:'Domaines invalides.'},400);const out=[];
   for(const d of dm){const n=clean(d.n,50);if(!n)return json(res,{err:'Un domaine n a pas de nom.'},400);const qs=[];
    for(const q of(Array.isArray(d.qs)?d.qs:[]).slice(0,30)){const t=clean(q.t,300);const o=(Array.isArray(q.o)?q.o:[]).slice(0,6).map(x=>[clean(x[0],160),x[1]?1:0]);
     if(!t)return json(res,{err:'Une question de "'+n+'" est vide.'},400);if(o.length<2||o.some(x=>!x[0]))return json(res,{err:'Question "'+t.slice(0,40)+'" : 2 à 6 options non vides.'},400);if(!o.some(x=>x[1]))return json(res,{err:'Question "'+t.slice(0,40)+'" : coche au moins une bonne réponse.'},400);
     const id=typeof q.id==='string'&&/^q[\w]+$/.test(q.id)?q.id:uid();qs.push({id,t,pts:Math.max(0.5,Math.min(20,+q.pts||1)),time:q.time?Math.max(5,Math.min(180,+q.time)):0,o})}
    out.push({n,ic:clean(d.ic,4)||'📦',qs})}
   DOMAINS=out;try{fs.writeFileSync(QF,JSON.stringify(DOMAINS,null,1))}catch(e){}dbSet('questions',DOMAINS);bc();return json(res,{ok:1})}
  if(p==='/api/host/skip'){G.phase==='question'?closeQ():nextQ();return json(res,{ok:1})}
  if(p==='/api/host/stop'){clearTimeout(G.timer);G.phase='between';bc();return json(res,{ok:1})}
  if(p==='/api/host/final'){if(G.phase==='question'||G.phase==='reveal')return json(res,{err:'busy'},400);G.phase='final';G.fin=0;bc();return json(res,{ok:1})}
  if(p==='/api/host/fnext'){if(G.phase==='final'){G.fin=Math.min(S.groups.length,G.fin+1);bc()}return json(res,{ok:1})}
  if(p==='/api/host/back'){if(G.phase==='final'){G.phase='lobby';bc()}return json(res,{ok:1})}
  if(p==='/api/host/settings'){S.cfg.time=Math.max(5,Math.min(180,+b.time||20));S.cfg.rev=Math.max(2,Math.min(30,+b.rev||6));S.cfg.auto=!!b.auto;S.cfg.shuffle=!!b.shuffle;save();bc();return json(res,{ok:1})}
  if(p==='/api/host/rm'){S.groups=S.groups.filter(g=>g.id!==b.id);save();bc();return json(res,{ok:1})}
  if(p==='/api/host/adjust'){S.adjust[b.id]=(S.adjust[b.id]||0)+(+b.v||0);save();bc();return json(res,{ok:1})}
  if(p==='/api/host/reset'){clearTimeout(G.timer);S.groups=[];S.valid={};S.adjust={};save();G={phase:'lobby',d:-1,q:0,endsAt:0,revEnds:0,answers:{},pts:{},fin:0,timer:null,single:false};bc();return json(res,{ok:1})}
 }
 res.writeHead(404);res.end('404')});
initDB().then(()=>_srv.listen(PORT,'0.0.0.0',()=>{
 const L=ips();console.log('\n  SmartEdu Quiz Time — serveur démarré\n');
 console.log('  Écran ANIMATEUR (garde ce lien pour toi) :\n    http://localhost:'+PORT+'/host?k='+S.hostKey+'\n');
 console.log('  Lien pour les ÉTUDIANTS (même Wi-Fi que cet ordinateur) :');(L.length?L:['localhost']).forEach(i=>console.log('    http://'+i+':'+PORT+'/'));console.log('')})).catch(e=>{console.log('Erreur base de données :',e.message);process.exit(1)});
