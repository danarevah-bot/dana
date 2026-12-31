// node shoot.js frames f0 f1 step dir | node shoot.js at t1 t2 ...
const {chromium}=require('/opt/node22/lib/node_modules/playwright');const fs=require('fs'),http=require('http'),path=require('path');
(async()=>{const srv=http.createServer((q,r)=>{try{const f=path.join(__dirname,q.url.split('?')[0]);r.setHeader('Content-Type',f.endsWith('html')?'text/html':f.endsWith('js')?'text/javascript':'application/octet-stream');r.end(fs.readFileSync(f))}catch{r.statusCode=404;r.end()}}).listen(0);
const b=await chromium.launch(),p=await b.newPage();p.on('console',m=>console.log(m.text()));p.on('pageerror',e=>console.log('ERR',e.message));await p.goto(`http://localhost:${srv.address().port}/film.html`);await p.evaluate(()=>init());
const a=process.argv.slice(2);let L=[];if(a[0]=='at')L=a.slice(1).map(t=>[+t,`s_${t}.jpg`]);else for(let f=+a[1];f<+a[2];f+=+a[3])L.push([f/30,`${a[4]}/${String(f).padStart(4,'0')}.jpg`]);
for(const[t,n]of L){const d=await p.evaluate(t=>{render(t);return cv.toDataURL('image/jpeg',.95)},t);fs.writeFileSync(n,Buffer.from(d.split(',')[1],'base64'))}
await b.close();srv.close()})().catch(e=>{console.error(e);process.exit(1)});
