const W=1080,H=1920,FPS=30,DUR=31.2;
const K={cream:'#FBEBD3',cream2:'#F3DDBE',teal:'#1FA79A',teal2:'#45BDC0',deep:'#0E7F8C',navy:'#143F7C',or:'#F0592B',or2:'#F68B33',yel:'#E9B93A',ol:'#C9A93A',leaf:'#2F8F5B',leaf2:'#57AF6C',dleaf:'#1E6E4A',br:'#A98463',dbr:'#6F5443',lg:'#B9CC74'};
let cv,c,grain,mapImg;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,k)=>a+(b-a)*k;
const P=(t,a,b)=>cl((t-a)/(b-a)),eo=x=>1-Math.pow(1-x,3),eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const back=x=>x<=0?0:x>=1?1:1+2.4*Math.pow(x-1,3)+1.4*Math.pow(x-1,2);
const S=Math.sin,Co=Math.cos,PI=Math.PI;
function rng(s){return()=>{s=(s*16807)%2147483647;return s/2147483647}}
function mix(a,b,k){const h=s=>[1,3,5].map(i=>parseInt(s.substr(i,2),16));const A=h(a),B=h(b);return'#'+A.map((v,i)=>Math.round(lerp(v,B[i],k)).toString(16).padStart(2,'0')).join('')}
function at(x,y,s,r,f){c.save();c.translate(x,y);if(r)c.rotate(r);if(Array.isArray(s))c.scale(...s);else c.scale(s,s);f();c.restore()}
function fill(col){c.fillStyle=col;c.fill()}
function stroke(col,w){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke()}
function el(x,y,a,b,col,r=0){c.beginPath();c.ellipse(x,y,a,b,r,0,PI*2);if(col)fill(col)}
function poly(p,col,close=true){c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));if(close)c.closePath();if(col)fill(col)}
function smooth(p,col){c.beginPath();const n=p.length,m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];c.moveTo(...m(p[n-1],p[0]));for(let i=0;i<n;i++)c.quadraticCurveTo(...p[i],...m(p[i],p[(i+1)%n]));c.closePath();if(col)fill(col)}
function line(p,col,w){c.beginPath();c.moveTo(...p[0]);for(let i=1;i<p.length-1;i++)c.quadraticCurveTo(...p[i],(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2);c.lineTo(...p[p.length-1]);stroke(col,w)}
function bg(a,b){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(-50,-50,W+100,H+100)}
function hill(y,amp,fr,ph,col,x0=0){c.beginPath();c.moveTo(-20,H+20);for(let x=-20;x<=W+20;x+=20)c.lineTo(x,y+amp*S((x+x0)*fr+ph)+amp*.35*S((x+x0)*fr*2.3+ph*2));c.lineTo(W+20,H+20);c.closePath();fill(col)}
// paper-cut leaf, two tone with veins
function leaf(x,y,L,w,a,c1=K.leaf,c2=K.leaf2){at(x,y,1,a,()=>{
 c.beginPath();c.moveTo(0,0);c.bezierCurveTo(L*.25,-w,L*.7,-w*.9,L,0);c.lineTo(0,0);fill(c1);
 c.beginPath();c.moveTo(0,0);c.bezierCurveTo(L*.25,w,L*.7,w*.9,L,0);c.lineTo(0,0);fill(c2);
 line([[0,0],[L*.5,2],[L*.96,0]],K.cream,Math.max(1.5,L*.014));
 for(let i=1;i<6;i++){const q=L*(.1+i*.13),h=w*.52*S(PI*(.12+i*.13));line([[q,0],[q+L*.06,-h*.6],[q+L*.12,-h]],'rgba(251,235,211,.75)',Math.max(1,L*.008));line([[q,0],[q+L*.06,h*.6],[q+L*.12,h]],'rgba(251,235,211,.55)',Math.max(1,L*.008))}})}
function slice(x,y,r,rot=0,dim=0){at(x,y,r/100,rot,()=>{
 const o=mix(K.or2,'#9FB4D0',dim),p=mix(K.or,'#7F97BC',dim),w=mix('#FFF3DF','#DCE6F2',dim);
 el(0,0,100,99,o);el(0,0,89,88,w);
 for(let i=0;i<11;i++){const a=i*PI*2/11,b=a+PI*2/11,g=.055,m=(a+b)/2;c.beginPath();c.moveTo(Co(m)*13,S(m)*13);c.lineTo(Co(a+g)*76,S(a+g)*76);c.quadraticCurveTo(Co(m)*92,S(m)*92,Co(b-g)*76,S(b-g)*76);c.closePath();fill(i%3?mix(o,p,.35+.3*(i%2)):p)}
 el(0,0,6,6,o)})}
function rays(x,y,r,t,k,col=K.yel,n=22){for(let i=0;i<n;i++){const a=i*PI*2/n+t*.12,l=(i%2?90:160)*k;if(l<2)continue;const r0=r+34;c.beginPath();c.moveTo(x+Co(a)*r0,y+S(a)*r0);c.lineTo(x+Co(a)*(r0+l),y+S(a)*(r0+l));c.setLineDash([26,18]);stroke(col,9);c.setLineDash([])}}
function orange(x,y,r){el(x,y,r,r,K.or2);c.save();c.clip();el(x+r*.35,y+r*.4,r*.95,r*.9,'rgba(240,89,43,.55)');c.restore();el(x-r*.35,y-r*.4,r*.2,r*.13,'rgba(255,255,255,.45)',-.6);el(x,y-r*.88,r*.13,r*.09,K.dleaf)}
function tree(x,y,s,t,ph=0){at(x,y,s,.02*S(t*1.6+ph),()=>{line([[0,0],[5,-70],[0,-150]],K.br,16);
 [[-2.75,150],[-.4,150],[-2.35,190],[-.8,190],[-1.95,215],[-1.18,215],[-1.57,240]].forEach(([a,l],i)=>leaf(0,-105-(i>3?25:0),l,46,a+.03*S(t*2+i+ph),i%2?K.leaf:K.dleaf,i%2?K.leaf2:K.leaf));
 orange(-62,-205,24);orange(58,-170,24);orange(12,-262,24)})}
function bird(x,y,s,t,col=K.cream){const f=S(t*7)*22;line([[x-60*s,y-f*s],[x-28*s,y-(26+f*.4)*s],[x,y]],col,7*s);line([[x,y],[x+28*s,y-(26+f*.4)*s],[x+60*s,y-f*s]],col,7*s)}
function hatch(y0,y1,t,col,n,seed){const r=rng(seed);for(let i=0;i<n;i++){const y=lerp(y0,y1,r()),l=60+r()*170,x=(r()*(W+400)+t*(12+r()*26))%(W+400)-200;line([[x,y],[x+l*.25,y-8],[x+l*.5,y],[x+l*.75,y+7],[x+l,y]],col,3+r()*3)}}
let FH='PH';
function words(txt,y,size,t,t0,col,o={}){c.save();c.font=`${o.w||800} ${size}px ${o.f||FH}`;c.direction='rtl';c.textAlign='right';c.textBaseline='alphabetic';const ws=txt.split(' '),sp=size*.27,wd=ws.map(w=>c.measureText(w).width);let tot=wd.reduce((a,b)=>a+b,0)+sp*(ws.length-1),x=W/2+tot/2;
 if(tot>940)console.warn('WIDE',txt,tot);
 ws.forEach((w,i)=>{const k=P(t,t0+i*.09,t0+i*.09+.42),e=back(k);if(k>0){c.save();c.globalAlpha=cl(k*2.5)*(o.a??1);c.translate(x-wd[i]/2,y+(1-e)*60);c.rotate((1-e)*.12);c.fillStyle=col;c.fillText(w,wd[i]/2,0);c.restore()}x-=wd[i]+sp});c.restore()}
// ---------- scenes
function sBeach(t){ // sunset
 const k=P(t,0,4.9),d=eio(k);bg(mix('#F7A64B','#C9486A',d*.55),mix('#FCE0B0','#F6A25B',d*.6));
 const sy=lerp(960,1415,eio(P(t,.1,4.7)));rays(540,sy,215,t,1-.35*d,'#FFD67A');slice(540,sy,215,t*.1);
 c.globalAlpha=.8;bird(250+t*22,770,1,t,K.navy);bird(360+t*22,715,.7,t+.4,K.navy);bird(820-t*8,800,.6,t+1,K.navy);c.globalAlpha=1;
 hill(1190,10,.012,t*1.2,mix(K.teal2,K.deep,.25+d*.3));
 c.save();c.globalAlpha=.75;for(let i=0;i<9;i++){const y=1222+i*30,w=(200-i*14)*(1+.16*S(t*3+i*1.7));line([[540-w,y],[540-w*.4,y-7],[540+w*.3,y+6],[540+w,y]],'#FFB45E',11-i*.7)}c.restore();
 at(250+t*14,1215+5*S(t*2),1.05,.03*S(t*1.7),()=>{poly([[-80,0],[90,0],[62,34],[-52,34]],K.navy);poly([[6,-14],[6,-190],[92,-14]],K.cream);poly([[-6,-14],[-6,-160],[-70,-14]],K.cream2)});
 hill(1340,12,.009,-t*1.1+2,mix(K.teal,K.deep,.35+d*.3));hatch(1300,1520,t,'rgba(251,235,211,.5)',22,77);
 hill(1560+12*S(t*1.4),14,.008,t*.9,K.cream);hill(1580+12*S(t*1.4),14,.008,t*.9,'#EBC592');hill(1690,18,.006,1,'#E2B47C');
 at(800,1700,1.35,0,()=>{ // umbrella + chair
  line([[0,0],[18,-170],[30,-330]],K.dbr,11);at(30,-330,1,.1,()=>{c.beginPath();c.moveTo(-190,34);c.quadraticCurveTo(-120,-110,0,-120);c.quadraticCurveTo(130,-110,190,34);c.quadraticCurveTo(150,8,115,34);c.quadraticCurveTo(80,8,40,34);c.quadraticCurveTo(0,8,-40,34);c.quadraticCurveTo(-80,8,-115,34);c.quadraticCurveTo(-150,8,-190,34);fill(K.or);[-1,1].forEach(q=>{c.beginPath();c.moveTo(0,-120);c.quadraticCurveTo(q*70,-70,q*115,34);c.quadraticCurveTo(q*80,8,q*40,34);c.quadraticCurveTo(q*30,-50,0,-120);fill('#FF8A5B')})});
  line([[-250,10],[-190,-60],[-120,-120]],K.br,12);line([[-120,10],[-180,-50],[-290,-135]],K.br,12);c.beginPath();c.moveTo(-290,-135);c.quadraticCurveTo(-215,-20,-110,-88);stroke(K.yel,24)});
 at(180,1800,1,-.25,()=>slice(0,0,0.001));
 words('2026 שוקעת',370,132,t,-.35,K.navy);words('אל הים',520,132,t,.45,K.navy);
}
function riverX(y,t){return 540+190*S(y*.0031+.6)}
function sRiver(t){bg('#CFD98A','#A9C46B');
 const r=rng(5);for(let i=0;i<60;i++){const x=r()*W,y=(r()*2200+t*55)%2200-100;line([[x,y],[x+6,y-14],[x+10,y-26]],'rgba(47,143,91,.45)',5)}
 const band=(w,col)=>{c.beginPath();for(let y=-20;y<=H+20;y+=20)c.lineTo(riverX(y-t*55)-w-10*S(y*.02),y);for(let y=H+20;y>=-20;y-=20)c.lineTo(riverX(y-t*55)+w+10*S(y*.017),y);c.closePath();fill(col)};
 band(292,'#E9CB99');band(262,K.teal);band(222,'#2DB3B0');
 const q=rng(9);for(let i=0;i<34;i++){const y=(q()*2100+t*130)%2100-90,x=riverX(y-t*55)+(q()-.5)*360;line([[x-45,y],[x-20,y-9],[x+15,y+6],[x+45,y]],'rgba(251,235,211,.5)',5)}
 [[90,900,.95],[1000,1210,1.05],[80,1530,1.1],[985,1800,1.1]].forEach(([x,y,s],i)=>tree(x,y+t*55-60,s,t,i));
 const ty=1230-t*28,tx=riverX(ty-t*55)+20*S(t*2);
 at(tx,ty,1.5,.12*S(t*2.2)-.1,()=>{const p=S(t*6)*.35; // soft-shell turtle, from above
  [[-85,-60,-.6-p,1],[85,-60,.6+p,-1],[-75,85,.7+p,1],[75,85,-.7-p,-1]].forEach(([x,y,a])=>el(x,y,30,54,'#7E8B4F',a+(x<0?-.9:.9)));
  line([[0,100],[5*S(t*6),125],[12*S(t*6),146]],'#7E8B4F',14);
  smooth([[-24,-95],[-28,-150],[-12,-182],[0,-205],[12,-182],[28,-150],[24,-95]],'#8C9958');el(-13,-160,5,6,K.navy);el(13,-160,5,6,K.navy);
  el(0,0,95,116,'#6C7A43');el(0,0,78,98,'#8A9A57');const z=rng(3);for(let i=0;i<26;i++){const a=z()*7,d=Math.sqrt(z());el(Co(a)*d*66,S(a)*d*84,4+z()*4,4+z()*4,'rgba(251,235,211,.55)')}
 });
 banner(t,'טיילנו לאורך הנחל')}
function banner(t,txt,y=390,col=K.or){const k=back(P(t,.05,.5));at(W/2,y,[k,1],-.018,()=>{const w=470;poly([[-w,-112],[-w*.4,-122],[w*.3,-110],[w,-118],[w-42,2],[w,112],[w*.35,120],[-w*.3,110],[-w,118],[-w+42,0]],col)});words(txt,y+32,94,t,.22,K.cream)}
function sOrchard(t){bg('#FBE3B4','#F6C97E');hill(980,30,.005,1,'#D7CF7E');hill(1090,24,.006,3,K.lg);
 tree(180,1130,.8,t,1);tree(560,1100,.7,t,2);tree(910,1140,.85,t,3);hill(1190,20,.005,0,'#8DBB62');tree(70,1400,1.35,t,4);tree(1010,1420,1.4,t,5);
 hill(1500,24,.004,2,'#5FA35C');const bx=540,by=1640;
 at(bx,by,1,0,()=>{el(0,-105,270,52,K.dbr)});
 const n=[[-150,0],[-40,.0],[70,0],[165,0],[-95,-55],[15,-62],[120,-55]];
 n.forEach(([ox,oy],i)=>{const t0=.15+i*.24,k=P(t,t0,t0+.4);if(k<=0)return;const y=lerp(715,by-120+oy,k*k),bz=k>=1?-26*Math.abs(S((t-t0-.4)*11))*Math.exp(-(t-t0-.4)*7):0;orange(bx+ox,y+bz,62)});
 c.save();c.beginPath();c.moveTo(bx-272,by-100);c.quadraticCurveTo(bx,by-10,bx+272,by-100);c.lineTo(bx+215,by+130);c.quadraticCurveTo(bx,by+170,bx-215,by+130);c.closePath();fill('#B98A5A');c.clip();
 for(let j=0;j<8;j++)for(let i=-7;i<8;i++){const x=bx+i*42+(j%2)*21,y=by-105+j*36;c.beginPath();c.ellipse(x,y+22,19,11,0,0,PI*2);fill(j%2?'#D7AE7B':'#C89A67')}c.restore();
 c.beginPath();c.moveTo(bx-272,by-100);c.quadraticCurveTo(bx,by-10,bx+272,by-100);stroke('#8F6845',22);
 line([[1100,560],[800,640],[420,650],[250,690]],K.br,20);[[960,610,2.2],[930,600,.9],[800,630,2.4],[760,640,.7],[640,640,2.2],[610,645,1],[470,650,2.5],[440,650,.8],[330,668,2.1],[260,688,2.9],[290,680,1.2],[850,622,1.5],[540,648,1.6]].forEach(([x,y,a],i)=>leaf(x,y,150,42,a+.05*S(t*2+i),i%2?K.leaf:K.dleaf,i%2?K.leaf2:K.leaf));
 banner(t,'קטפנו ישר מהעץ',390,K.dleaf)}
function sTable(t){bg(K.teal,'#168B8A');c.save();c.globalAlpha=.16;for(let i=0;i<24;i++){const a=i*PI/12+t*.05;poly([[540,1180],[540+Co(a)*1600,1180+S(a)*1600],[540+Co(a+.13)*1600,1180+S(a+.13)*1600]],K.cream)}c.restore();
 hill(1480,8,.006,1,K.cream);c.save();c.globalAlpha=.9;for(let i=0;i<7;i++)poly([[i*180-60,1500],[i*180+30,1500],[i*200-60,1940],[i*200-170,1940]],'#F0592B');c.restore();
 const pop=(i,x,y,s,f)=>{const k=back(P(t,.12+i*.16,.6+i*.16));if(k>0)at(x,y,[s*k,s*k],0,f)};
 pop(0,300,1560,1.5,()=>{c.beginPath();c.moveTo(-62,0);c.lineTo(-62,-250);c.quadraticCurveTo(-62,-310,-24,-335);c.lineTo(-24,-440);c.lineTo(24,-440);c.lineTo(24,-335);c.quadraticCurveTo(62,-310,62,-250);c.lineTo(62,0);c.closePath();fill('#7B2B3A');c.fillStyle='#5C1F2C';c.fillRect(22,-250,40,250);c.fillStyle=K.yel;c.fillRect(-28,-450,56,70);c.fillStyle=K.cream;c.fillRect(-62,-205,124,125);slice(0,-142,42,t*.4)});
 pop(1,555,1585,1.45,()=>{const f=eo(P(t,.6,1.9));c.save();c.beginPath();c.moveTo(-68,-300);c.bezierCurveTo(-84,-150,-40,-132,0,-130);c.bezierCurveTo(40,-132,84,-150,68,-300);c.closePath();fill('rgba(251,235,211,.45)');c.clip();const y=lerp(-128,-232,f);c.beginPath();c.moveTo(-90,y+6*S(t*6));c.quadraticCurveTo(0,y-8*S(t*6),90,y-6*S(t*6));c.lineTo(90,-100);c.lineTo(-90,-100);fill('#A8324A');c.restore();line([[0,-130],[0,-60],[0,-8]],K.cream,10);el(0,-4,54,10,K.cream)});
 pop(2,835,1500,1.35,()=>{poly([[-140,0],[130,0],[130,-90],[-140,-40]],'#F0BE3F');poly([[-140,-40],[130,-90],[60,-140]],'#F9D873');el(-40,-26,17,12,'#D49A25');el(45,-45,22,17,'#D49A25');el(95,-20,12,9,'#D49A25')});
 pop(3,790,1720,1.5,()=>{el(0,-50,190,68,'#C9782F');el(-8,-62,172,50,'#DE9446');[-110,-45,20,85].forEach(x=>line([[x,-100],[x+22,-72],[x+30,-38]],'#F8DCA9',11))});
 pop(4,420,1770,1,()=>{orange(-60,-50,55);orange(50,-45,50);leaf(-40,-95,95,24,-.5)});
 banner(t,'טעמנו מכל הטוב',390,K.or)}
function ik(ax,ay,bx,by,l1,l2,s){const d=Math.min(Math.hypot(bx-ax,by-ay),l1+l2-.1),a=Math.atan2(by-ay,bx-ax),b=Math.acos(cl((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1));return[ax+Co(a+s*b)*l1,ay+S(a+s*b)*l1]}
function sBike(t){bg('#8ED3CF','#FBE9C2');slice(230,720,105,t*.2);rays(230,720,90,t,.45,K.yel,16);
 hill(1010,46,.004,0,'#C6CF86',t*40);hill(1110,34,.005,2,'#9CC069',t*90);
 [0,1,2,3].forEach(i=>{const x=((i*420-t*230)%1680+1680)%1680-200;tree(x,1230,.85,t,i)});hill(1215,12,.006,1,'#6FAE5E',t*230);
 c.fillStyle='#D9BE98';c.fillRect(-10,1395,W+20,170);for(let i=0;i<9;i++){const x=((i*190-t*520)%1710+1710)%1710-200;c.fillStyle='rgba(251,235,211,.8)';c.fillRect(x,1476,100,9)}
 c.fillStyle='#5FA35C';c.fillRect(-10,1560,W+20,400);for(let j=0;j<4;j++)for(let i=0;i<10;i++){const s=.8+j*.25,x=((i*190+j*70-t*(560+j*90))%1900+1900)%1900-300,y=1640+j*88;leaf(x,y,70*s,20*s,-2.3,K.dleaf,K.leaf2);leaf(x,y,70*s,20*s,-.85,K.dleaf,K.leaf2);el(x,y-8,17*s,20*s,j%2?K.or:K.yel)}
 at(540+30*S(t*1.3),1470+4*S(t*13),1.6,0,()=>{const a=t*8,wh=x=>{el(x,-72,72,72);stroke(K.navy,10);at(x,-72,1,a,()=>{for(let i=0;i<8;i++){c.rotate(PI/4);line([[0,0],[0,30],[0,64]],K.cream,2.5)}});el(x,-72,9,9,K.navy)};
  const cx=-8,cy=-78,leg=(ph,col,shoe)=>{const f=[cx+Co(a*.6+ph)*30,cy+S(a*.6+ph)*30-6],k=ik(-48,-228,f[0],f[1],96,92,-1);line([[-48,-228],k,k],col,30);line([k,f,f],'#D9A27C',21);line([[f[0]-8,f[1]+6],[f[0]+8,f[1]+6],[f[0]+26,f[1]+7]],shoe,15);line([[cx,cy],[cx,cy],[f[0],f[1]+14]],K.dbr,6)};
  leg(PI,'#0E5F78',K.cream);wh(-135);wh(135);
  line([[-135,-72],[-100,-130],[-55,-185]],K.or,11);poly([[-135,-72],[cx,cy],[-55,-185],[92,-190]],null,false);c.beginPath();c.moveTo(-135,-72);c.lineTo(cx,cy);c.lineTo(-55,-185);c.lineTo(92,-185);c.lineTo(cx,cy);stroke(K.or,11);c.beginPath();c.moveTo(135,-72);c.lineTo(90,-190);c.lineTo(84,-222);c.lineTo(60,-228);stroke(K.or,11);line([[-55,-185],[-57,-195],[-60,-208]],K.dbr,9);line([[-88,-212],[-60,-216],[-32,-210]],K.dbr,16);
  leg(0,K.deep,K.cream);
  smooth([[-76,-226],[-60,-330],[-22,-352],[8,-335],[-6,-270],[-22,-222]],K.yel);
  line([[-14,-325],[24,-285],[62,-230]],'#D9A27C',19);
  line([[-14,-340],[-6,-355],[-2,-368]],'#D9A27C',20);el(6,-392,32,35,'#D9A27C');
  c.beginPath();c.arc(4,-400,38,PI*.98,PI*2.02);c.closePath();fill(K.teal);line([[34,-400],[46,-398],[58,-394]],K.teal,9);
  const hx=S(t*9)*8;smooth([[-22,-404],[-34,-370],[-74,-352+hx],[-92,-362+hx],[-60,-380]],K.dbr);
  c.fillStyle='#B98A5A';c.fillRect(96,-232,72,48);orange(114,-238,17);orange(146,-240,17);
 });
 banner(t,'רכבנו בין השדות',390,K.navy)}
function sMap(t){bg(K.or,'#DB4C22');c.save();c.globalAlpha=.25;for(let y=20;y<H;y+=48){c.beginPath();for(let x=0;x<=W;x+=24)c.lineTo(x,y+(x/24%2?12:0));stroke('#FFB28A',4)}c.restore();
 const k=eio(P(t,0,2.3)),s=lerp(2.1,1.24,k),fx=lerp(300,416,k),fy=lerp(300,440,k); // map crop 0..832 x 14..864
 at(540,1090,s,lerp(-.05,-.012,k),()=>{c.shadowColor='rgba(60,20,0,.4)';c.shadowBlur=40;c.shadowOffsetY=14;c.drawImage(mapImg,4,14,826,850,4-fx,14-fy,826,850);c.shadowColor='transparent';});
 const kk=back(P(t,.9,1.35));if(kk>0)at(540,330,[kk,1],0,()=>poly([[-500,-150],[0,-138],[500,-152],[488,0],[500,150],[0,140],[-500,152],[-488,0]],K.cream));
 words('והכול בעמק אחד',365,112,t,1.05,K.navy);
 leaf(-30,1900,420,110,-.9);leaf(-30,1900,360,90,-.35,K.dleaf,K.leaf);leaf(1110,1900,420,110,-2.2);leaf(1110,1900,350,90,-2.8,K.dleaf,K.leaf)}
function sNew(t){ // 0 = night start; flip at 1.8; morning from 3.0
 const m=eio(P(t,2.9,4.4)),fl=1.8;bg(mix('#0C2A57','#7FD0CC',m),mix('#1F5F86','#FCE3B0',m));
 const r=rng(21);for(let i=0;i<110;i++){const x=r()*W,y=r()*1150,z=1.5+r()*3.5;c.globalAlpha=(1-m)*(.35+.65*Math.abs(S(t*1.5+i)));el(x,y,z,z,'#FFF3DF')}c.globalAlpha=1;
 const n=(a,b)=>mix(a,b,m);
 hill(1230,46,.0042,.5,n('#1A4A70','#D5D58C'));hill(1340,36,.005,2.4,n('#174262','#A6C76F'));
 // river ribbon through the valley
 c.beginPath();c.moveTo(600,1385);c.bezierCurveTo(760,1500,250,1560,330,1700);c.bezierCurveTo(380,1800,250,1880,200,1960);c.lineTo(640,1960);c.bezierCurveTo(620,1860,640,1780,560,1700);c.bezierCurveTo(470,1590,860,1500,640,1385);c.closePath();
 const riv=new Path2D();riv.moveTo(596,1375);riv.bezierCurveTo(760,1500,250,1560,330,1700);riv.bezierCurveTo(380,1800,250,1880,200,1960);riv.lineTo(640,1960);riv.bezierCurveTo(620,1860,640,1780,560,1700);riv.bezierCurveTo(470,1590,860,1500,640,1375);riv.closePath();
 hill(1450,20,.004,1,n('#123A55','#78B262'));c.fillStyle=n('#2E7FA0','#35B7B8');c.save();c.beginPath();c.rect(0,1440,W,600);c.clip();c.fill(riv);c.clip(riv);hatch(1450,1910,t*2,'rgba(251,235,211,.45)',26,31);c.restore();
 // lit village windows at night
 [[150,1430],[215,1445],[860,1420],[925,1436],[795,1440]].forEach(([x,y],i)=>{c.fillStyle=n('#0E2F49','#FBEBD3');c.fillRect(x,y-44,48,48);poly([[x-8,y-42],[x+24,y-74],[x+56,y-42]],n('#0B2740',K.or));c.fillStyle=n('#FFD67A','#45BDC0');c.fillRect(x+15,y-28,18,20)});
 [[70,1640,.9],[850,1600,.8],[1010,1740,1.15],[120,1890,1.2],[830,1900,1.15]].forEach(([x,y,s],i)=>{tree(x,y,s,t,i)});
 if(m<1){const g=c.createLinearGradient(0,1350,0,H);g.addColorStop(0,'rgba(10,38,72,0)');g.addColorStop(.2,'rgba(10,38,72,.62)');g.addColorStop(1,'rgba(10,38,72,.72)');c.save();c.globalAlpha=1-m;c.fillStyle=g;c.fillRect(0,1350,W,600);c.restore()}
 // digits
 const out=P(t,2.75,3.1),lit=eo(P(t,fl,fl+.35)),y=830,sz=400;c.font=`800 ${sz}px ${FH}`;c.direction='ltr';c.textAlign='center';c.textBaseline='alphabetic';
 const kin=eo(P(t,.1,.6)),X=[190,430,660,890];c.globalAlpha=(1-out)*kin;c.fillStyle=K.cream;c.fillText('2',X[0],y);c.fillText('2',X[2],y);
 c.save();c.beginPath();c.rect(X[3]-150,y-335,300,375);c.clip();const f=eio(P(t,fl-.3,fl+.12));c.fillText('6',X[3],y-f*400);c.fillStyle=K.yel;c.fillText('7',X[3],y+400-f*400);c.restore();c.globalAlpha=1;
 const mv=eio(P(t,2.9,4.1)),sx=lerp(X[1],540,mv),syy=lerp(y-146,880,mv),sr=lerp(122,205,mv)*(1+.18*S(PI*P(t,fl,fl+.4)));
 if(m>0)rays(sx,syy,sr,t,eo(P(t,3.3,4.2)),'#FFC94D');c.globalAlpha=kin;slice(sx,syy,sr,lerp(0,4,eio(P(t,fl-.3,4.2)))+t*.05,.8*(1-lit));c.globalAlpha=1;
 // celebration: leaves, slices, petals
 if(t>fl){const u=t-fl,q=rng(8);for(let i=0;i<70;i++){const a=q()*PI*2,v=500+q()*900,x=540+Co(a)*v*(1-Math.exp(-u*2.2))*.85,yy=700+S(a)*v*(1-Math.exp(-u*2.2))*.8+150*u*u,ro=q()*7+u*(q()*6-3),z=q(),al=1-P(u,1.8,3);c.globalAlpha=al;if(al>0){if(z<.4)leaf(x,yy,55+q()*45,17,ro);else if(z<.6)slice(x,yy,20+q()*18,ro);else at(x,yy,1,ro,()=>{c.fillStyle=[K.yel,K.or,K.teal2,K.cream][i%4];c.fillRect(-14,-6,28,12)})}}c.globalAlpha=1}
 if(m>.3){c.globalAlpha=m;for(let i=0;i<5;i++)bird(1150-(t-3)*150+i*85,640+Math.abs(i-2)*42+(i%2)*8,.75,t+i*.3,K.navy);c.globalAlpha=1}
 if(t<fl)words('עוד רגע...',400,100,t,.35,K.cream,{a:1-P(t,1.4,1.7)});
 words('בוקר טוב, 2027!',370,122,t,3.5,K.navy);words('עמק שלם מחכה לנו',505,84,t,4.35,'#B53A12')}
let LP;
function sEnd(t){bg('#FDF1DD','#F8E2C2');c.save();c.globalAlpha=.5;hatch(100,1300,0,'#F3DDBE',40,12);c.restore();
 hill(1560+(1-eo(P(t,0,.6)))*300,26,.0045,.6,K.navy);hill(1578+(1-eo(P(t,0,.6)))*300,26,.0045,.6,K.teal);hatch(1660,1900,t,'rgba(251,235,211,.35)',18,4);
 words('שנה אזרחית טובה!',440,108,t,.25,K.or);
 // logo (traced from the brochure; coords 2400x1360 => crop of 300x170px)
 const e=back(P(t,.5,1.05));if(e>0)at(540,880,e*1.12,0,()=>{const s=.4;c.save();c.scale(s,s);c.translate(-1130,-770);[[0,465,'#2B9C98'],[465,1000,'#3FB6BA']].forEach(([y,h,q])=>{c.save();c.beginPath();c.rect(0,y,2400,h);c.clip();c.fillStyle=q;c.fill(LP,'evenodd');c.restore()});
  slice(572,628,308,-.12+.9*(1-eo(P(t,.5,1.7))));[[[200,765],[265,765]],[[215,860],[290,835]],[[260,1000],[365,895]],[[435,995],[420,930]]].forEach(l=>line([l[0],l[0],l[1]],'#DB5A4C',13));c.restore()});
 words('נתראה בעמק!',1310,96,t,1.3,K.navy);
 const a=P(t,1.8,2.2);c.globalAlpha=a;c.direction='rtl';c.textAlign='center';c.fillStyle='#A8390F';c.fillStyle=K.navy;c.font='600 46px RB';c.fillText('פייסבוק: תיירות עמק חפר',540,1405);c.direction='ltr';c.fillText('Instagram: Tourism.emekhefer',540,1470);c.globalAlpha=1;
 const sw=.03*S(t*1.8);leaf(1110,-30,360,95,2.2+sw);leaf(1110,-30,340,90,2.75+sw,K.dleaf,K.leaf);leaf(-30,-30,340,90,.95-sw);leaf(-30,-30,280,75,.4-sw,K.dleaf,K.leaf);
 at(150,1790,1,0,()=>{leaf(0,0,230,60,-1.1+sw);orange(20,10,80)});slice(945,1790,125,t*.25);leaf(850,1850,210,55,-2.5-sw)}
const SC=[[0,sBeach],[4.8,sRiver],[7.2,sOrchard],[9.6,sTable],[12,sBike],[14.4,sMap],[18,sNew],[25.2,sEnd]];
function wipe(k,dir){const e=eio(k);c.beginPath();if(dir<2){const x=dir?lerp(W+80,-80,e):lerp(-80,W+80,e),far=dir?W+200:-200;c.moveTo(far,-10);for(let y=-10;y<=H+10;y+=15)c.lineTo(x+34*S(y*.011+k*5)+10*S(y*.04),y);c.lineTo(far,H+10)}else{const y=lerp(H+80,-80,e);c.moveTo(-10,H+200);for(let x=-10;x<=W+10;x+=15)c.lineTo(x,y+34*S(x*.011+k*5)+10*S(x*.04));c.lineTo(W+10,H+200)}c.closePath()}
function render(T){let i=SC.length-1;while(SC[i][0]>T)i--;const h=.5,run=j=>{c.save();SC[j][1](T-SC[j][0]+(j?.0:0));c.restore()};
 const u=T-SC[i][0];if(i&&u<h){run(i-1);const k=u/h,d=i>=6?2:i%2;c.save();wipe(k,d);c.save();c.lineJoin='round';stroke(K.cream,44);c.restore();c.clip();run(i);c.restore()}else run(i);
 c.save();c.globalCompositeOperation='multiply';c.drawImage(grain,0,0);c.restore();
 const fo=P(T,DUR-.35,DUR);if(fo){c.globalAlpha=fo;c.fillStyle='#FDF1DD';c.fillRect(0,0,W,H);c.globalAlpha=1}}
async function init(){cv=document.getElementById('v');cv.width=W;cv.height=H;c=cv.getContext('2d',{willReadFrequently:true});await Promise.all(['800 40px PH','600 40px RB'].map(f=>Promise.all([document.fonts.load(f,'אב'),document.fonts.load(f,'A2')])));
 LP=new Path2D(LOGO);mapImg=new Image();mapImg.src='map.png';await mapImg.decode();
 grain=document.createElement('canvas');grain.width=W;grain.height=H;const g=grain.getContext('2d'),d=g.createImageData(W,H),r=rng(99);for(let i=0;i<W*H;i++){const v=255-r()*16;d.data[i*4]=v;d.data[i*4+1]=v-1;d.data[i*4+2]=v-3;d.data[i*4+3]=255}g.putImageData(d,0,0);
 for(let i=0;i<900;i++){g.strokeStyle=`rgba(${i%2?'255,255,255':'120,80,40'},${.03+r()*.05})`;g.lineWidth=1+r()*2.5;const x=r()*W,y=r()*H;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+80,y+r()*16-8,x+120+r()*200,y+r()*20-10);g.stroke()}}
