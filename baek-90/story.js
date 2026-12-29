// ===== ແກ້ເນື້ອເລື່ອງຢູ່ບ່ອນນີ້ ( *ຄຳ* = ສີທອງ ) =====
// ບົດພາກ + ຂໍ້ຄວາມ ຢູ່ໃນ timeline.js
const LOADS=[ // ຊື່, ສີ, ກວ້າງ, ເວລາຕົກໃສ່, ຊື່ໃໝ່, ເວລາຍົກຂຶ້ນ
 ["ອໍເດີທີ 1","#b5473c",250,-1,"ມີແຜນ",74.2],["ອໍເດີທີ 2","#a63a48",240,18.9,"ຕັ້ງ SL",77.3],["ເພີ່ມ Lot","#c2543a",235,20.9,"Lot ນ້ອຍ",75.8],
 ["ບໍ່ຕັ້ງ SL","#b07a2e",250,24.2,"ຈົດບັນທຶກ",78.3],["ຢືມເງິນ","#5d4a7a",225,28.6,"ຮູ້ຈັກພັກ",79.4],["ແກ້ແຄ້ນ","#a33a63",240,32.7,"ໃຈເຢັນ",80.0]];
const STONE=["ລ້າງພອດ",50.7];
const DUR=90;
// ===== ເຄື່ອງມື =====
const cv=document.getElementById('c'),g=cv.getContext('2d'),W=1080,H=1920,GY=1400,BH=112,INK='#16182b';
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,k)=>a+(b-a)*k;
const ss=(a,b,t)=>{const k=cl((t-a)/(b-a));return k*k*(3-2*k)};
const rnd=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const col=(a,b,k)=>{a=hex(a);b=hex(b);return`rgb(${a.map((v,i)=>Math.round(mix(v,b[i],k)))})`};
const mp=(p,q,k)=>{const o={};for(const i in p)o[i]=Array.isArray(p[i])?p[i].map((v,j)=>mix(v,q[i][j],k)):mix(p[i],q[i],k);return o};
const FALL=53.6,WALK2=82;
const IMP=[18.9,20.9,24.2,28.6,32.7,50.7];
const speed=t=>t<54?mix(mix(205,120,ss(16,34,t))+80*ss(12.4,13.4,t)*(1-ss(15.8,16.4,t)),0,ss(51.1,52.8,t)):190*ss(WALK2-.3,WALK2+.6,t);
const SC=[0];for(let i=1;i<=DUR*240+240;i++)SC[i]=SC[i-1]+speed(i/240)/240;
const scroll=t=>SC[Math.round(cl(t,0,DUR)*240)];
const hit=t=>{let v=0;for(const i of IMP)if(t>=i){const d=t-i;v+=(i>50?1.7:1)*Math.exp(-d*6)*Math.cos(d*17)}return v};
// ===== ຕົວລະຄອນ =====
function ik(a,b,l1,l2,dir){let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,m=l1+l2-.5;
 if(d>m){b=[a[0]+dx/d*m,a[1]+dy/d*m];dx=b[0]-a[0];dy=b[1]-a[1];d=m}
 const A=Math.acos(cl((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1)),q=Math.atan2(dy,dx)+dir*A;return[a,[a[0]+Math.cos(q)*l1,a[1]+Math.sin(q)*l1],b]}
function line(P,w,c){g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();P.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke()}
function legs(ph,stand,S=62){const f=(p,n)=>{p=((p%1)+1)%1;let x,y;if(p<.5){x=mix(S,-S,p*2);y=0}else{const k=(p-.5)*2;x=mix(-S,S,k*k*(3-2*k));y=-38*Math.sin(k*Math.PI)}
 return[mix(x,n,stand),mix(y,0,stand)-11]};return[f(ph,26),f(ph+.5,-26)]}
function person(P,o){ // P: hip,lean,f1,f2,h1,h2,hd ; ຈຸດອ້າງອີງ = ພື້ນ
 const sh=[P.hip[0]+Math.sin(P.lean)*150,P.hip[1]-Math.cos(P.lean)*150],hd=[sh[0]+P.hd[0],sh[1]+P.hd[1]];
 const wh='#fbf8f0',sd='#d3d2dc',w=27,ol=10;
 const foot=f=>[f,[f[0]+22,f[1]+1]];
 const L1=ik(P.hip,P.f1,100,100,-1),L2=ik(P.hip,P.f2,100,100,-1),A1=ik(sh,P.h1,82,82,1),A2=ik(sh,P.h2,82,82,1);
 const part=(Ls,c)=>{Ls.forEach(l=>line(l[0],l[1]+ol,INK));Ls.forEach(l=>line(l[0],l[1],c))};
 part([[A2,22]],sd);part([[L2.concat([foot(P.f2)[1]]),w]],sd);
 part([[L1.concat([foot(P.f1)[1]]),w],[[P.hip,sh],52]],wh);
 line([sh,[sh[0]+P.hd[0]*.5,sh[1]+P.hd[1]*.5]],30,wh);
 if(o.back)part([[A1,22]],wh);
 // ຫົວ
 g.fillStyle=wh;g.strokeStyle=INK;g.lineWidth=6;g.beginPath();g.arc(hd[0],hd[1],70,0,7);g.fill();g.stroke();
 g.save();g.beginPath();g.arc(hd[0],hd[1],67,0,7);g.clip();g.fillStyle='#16182b18';g.beginPath();g.arc(hd[0]-10,hd[1]-12,84,0,7);g.rect(hd[0]+90,hd[1]-90,-180,180);g.fill('evenodd');g.restore();
 // ໜ້າ
 const F=o.face,bl=o.blink?0.06:F.open,tx=hd[0]+18+F.lx*12,ty=hd[1]-4+F.ly*14;
 for(const s of[-1,1]){const ex=tx+s*23;g.fillStyle=INK;g.beginPath();g.ellipse(ex,ty,8.5,Math.max(1.8,12*bl),0,0,7);g.fill();
  if(bl>.4){g.fillStyle='#fff';g.beginPath();g.arc(ex+3,ty-4*bl,3,0,7);g.fill()}
  line([[ex-11,ty-25+s*F.sad*-6],[ex+11,ty-25+s*F.sad*6]],5,INK)}
 g.strokeStyle=INK;g.lineWidth=5;g.beginPath();g.moveTo(tx-14,ty+32);g.quadraticCurveTo(tx,ty+32+F.smile*15,tx+14,ty+32);g.stroke();
 if(F.sweat>0)for(let i=0;i<3;i++){const k=(o.t*1.3+i/3)%1;g.globalAlpha=F.sweat*(1-k);g.fillStyle='#9fd6ee';g.beginPath();g.ellipse(hd[0]-38+i*42,hd[1]-78-Math.sin(k*3)*28,5,9,0,0,7);g.fill()}
 g.globalAlpha=1;
 // ຜ້າຂາວມ້າ
 const n=[sh[0]+P.hd[0]*.28,sh[1]+P.hd[1]*.28],wv=Math.sin(o.t*5+(o.seed||0))*9;
 for(const [ww,c] of[[34,INK],[25,o.scarf]]){line([[n[0]-22,n[1]-3],[n[0]+22,n[1]+7]],ww,c);line([[n[0]-20,n[1]+2],[n[0]-52,n[1]+26+wv*.5],[n[0]-86,n[1]+34-wv]],ww-7,c)}
 g.setLineDash([4,13]);line([[n[0]-22,n[1]-3],[n[0]+22,n[1]+7]],20,'#fff5');line([[n[0]-20,n[1]+2],[n[0]-52,n[1]+26+wv*.5],[n[0]-86,n[1]+34-wv]],14,'#fff5');g.setLineDash([]);
 if(!o.back)part([[A1,22]],wh);
 return{sh,hd}}
// ===== ສິ່ງຂອງ =====
function box(i,x,y,r=0,t=0){let[n,c,w,,n2]=LOADS[i];const nw=ss(LOADS[i][5],LOADS[i][5]+1.1,t);if(nw>.5)n=n2;c=nw>0?col(c,'#1f8f78',nw):c;g.save();g.translate(x,y-BH/2);g.rotate(r);g.fillStyle=c;g.strokeStyle=INK;g.lineWidth=6;
 g.beginPath();g.roundRect(-w/2,-BH/2+3,w,BH-6,9);g.fill();g.stroke();g.fillStyle='#ffffff20';g.fillRect(-w/2+4,-BH/2+7,w-8,16);g.fillStyle='#00000025';g.fillRect(-w/2+4,BH/2-19,w-8,12);
 g.fillStyle='#fff8e8';g.font='700 42px Lao';g.textAlign='center';g.textBaseline='middle';g.fillText(n,0,4);g.restore()}
function stone(x,y,r=0){g.save();g.translate(x,y-105);g.rotate(r);g.beginPath();[[-175,60],[-190,-10],[-130,-85],[-30,-108],[80,-98],[165,-45],[185,35],[150,95],[-140,102]].forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();
 g.fillStyle='#585b70';g.strokeStyle=INK;g.lineWidth=7;g.lineJoin='round';g.fill();g.stroke();line([[-120,-60],[-35,-82],[60,-75]],7,'#8b8ea3');line([[90,70],[130,55]],6,'#3e4055');
 g.fillStyle='#fff8e8';g.font='900 47px Lao';g.textAlign='center';g.textBaseline='middle';g.fillText(STONE[0],0,8);g.restore()}
function hand(x,y,w,open){ // ມືເງົາ
 const c='#0b0c1a';g.save();g.translate(x,y);line([[0,-60],[60,-500],[190,-2200]],92,c);g.fillStyle=c;g.beginPath();g.roundRect(-w/2-6,-82,w+12,72,34);g.fill();
 const o=open*46;for(const s of[-1,1])line([[s*w/2,-45],[s*(w/2+22+o),0-o*.5],[s*(w/2+6+o*1.5),58-o]],34,c);g.restore()}
function bird(x,y,s,t,fold=0,dir=1){g.save();g.translate(x,y);const R=g.createRadialGradient(0,0,5,0,0,190*s);R.addColorStop(0,'#ffd86699');R.addColorStop(1,'#ffd86600');g.fillStyle=R;g.beginPath();g.arc(0,0,190*s,0,7);g.fill();
 g.scale(s*dir,s);g.lineJoin='round';g.strokeStyle='#8a5310';g.lineWidth=4;const f=mix(Math.sin(t*15),-.35,fold);
 const wing=(c,ox)=>{g.fillStyle=c;g.beginPath();g.moveTo(16+ox,-6);g.quadraticCurveTo(0+ox,-75*f-10,-52+ox,-88*f+4);g.quadraticCurveTo(-40+ox,-30*f+8,-20+ox,8);g.closePath();g.fill();g.stroke()};
 wing('#d99a24',10);g.fillStyle='#ffc73d';g.beginPath();g.moveTo(-34,2);g.lineTo(-84,-12);g.lineTo(-74,4);g.lineTo(-86,18);g.lineTo(-30,14);g.closePath();g.fill();g.stroke();
 g.beginPath();g.ellipse(0,4,42,23,-.12,0,7);g.fill();g.stroke();g.beginPath();g.arc(38,-13,19,0,7);g.fill();g.stroke();g.beginPath();g.arc(33,-5,16,0,7);g.fill();
 g.fillStyle='#e8782a';g.beginPath();g.moveTo(55,-18);g.lineTo(76,-10);g.lineTo(55,-5);g.closePath();g.fill();g.fillStyle=INK;g.beginPath();g.arc(43,-16,3.6,0,7);g.fill();wing('#ffd968',-4);g.restore()}
// ===== ພາກພື້ນ =====
const PX=[0];for(let i=1;i<320;i++)PX[i]=PX[i-1]+(rnd(i+5)-.5)*120+(i<118?-17+Math.sin(i*.55)*30:4+Math.sin(i*.5)*24);
const pAt=x=>{const i=Math.floor(x),k=x-i;return mix(PX[i],PX[i+1],k)};
function candles(t,sc,d){const sp=46,off=sc*.62,i0=Math.floor(off/sp),avg=q=>{let a=0;for(let j=0;j<24;j++)a+=pAt(q+j);return a/24},ref=avg(off/sp),Y=p=>930-(p-ref)*1.0;
 g.globalAlpha=.16;for(let y=560;y<1350;y+=130)line([[0,y],[W,y]],2,'#fff');g.globalAlpha=mix(.62,.5,d);
 for(let i=i0;i<i0+26;i++){const x=i*sp-off+20,o=PX[i],c=PX[i+1],up=c>o,cc=up?'#22c79a':'#f0524f';line([[x,Y(Math.max(o,c)+12+rnd(i)*40)],[x,Y(Math.min(o,c)-12-rnd(i+9)*40)]],4,cc);g.fillStyle=cc;g.fillRect(x-15,Math.min(Y(o),Y(c)),30,Math.max(5,Math.abs(Y(o)-Y(c))))}
 const ma=[];for(let i=i0-1;i<i0+27;i++){let a=0,n=0;for(let j=Math.max(0,i-6);j<=i+1;j++){a+=PX[j];n++}ma.push([i*sp-off+20,Y(a/n)-60])}g.globalAlpha=.6;line(ma,5,'#4db2ff');g.globalAlpha=1}
function hud(t){const f=t>=FALL,b=ss(WALK2-.5,WALK2+.3,t);let risk=5+LOADS.slice(1).reduce((q,l)=>q+ss(l[3],l[3]+.5,t),0)*15+ss(50.7,51.5,t)*20;if(f)risk=mix(100,0,ss(54.2,55.4,t))+b;
 const x=90,y=1462,w=900,red=risk>60,c=risk>60?'#ff4d4a':risk>30?'#ffb13d':'#2fd6a4';g.save();g.globalAlpha=.92;g.fillStyle='#0b0e1f';g.strokeStyle=red&&Math.sin(t*14)>0?'#ff4d4a':'#2b7fb8';g.lineWidth=4;g.beginPath();g.roundRect(x,y,w,128,18);g.fill();g.stroke();g.globalAlpha=1;
 g.textBaseline='middle';g.font='700 38px Lao';g.textAlign='left';g.fillStyle='#fff';g.fillText('ຄວາມສ່ຽງ',x+30,y+42);g.fillStyle=c;g.font='900 42px Lao';g.fillText(Math.round(risk)+'%',x+215,y+42);
 g.textAlign='right';g.font='700 38px Lao';let L=t<54.15?'ຕິດລົບ −$'+Math.round(risk*8.6+(Math.sin(t*9)*4+Math.sin(t*23)*3)*Math.min(1,risk/40)):t<WALK2-.3?'ປິດທຸກອໍເດີແລ້ວ':'ມີແຜນກ່ອນເຂົ້າ';g.fillStyle=t<54.15?'#ff6a66':t<WALK2-.3?'#dfe3f5':'#2fd6a4';g.fillText(L,x+w-30,y+42);
 g.fillStyle='#ffffff22';g.beginPath();g.roundRect(x+30,y+80,w-60,22,11);g.fill();g.fillStyle=c;g.beginPath();g.roundRect(x+30,y+80,risk<.5?0:Math.max(22,(w-60)*risk/100),22,11);g.fill();
 g.textAlign='center';g.font='700 25px Lao';g.fillStyle='#ffffffa8';g.fillText('ຕົວເລກສົມມຸດ • ບໍ່ແມ່ນຄຳແນະນຳການລົງທຶນ',W/2,y+158);g.restore()}
function bg(t,sc,d){const S=g.createLinearGradient(0,0,0,GY);S.addColorStop(0,col('#0f1230','#3f6c9c',d));S.addColorStop(.6,col('#262a57','#f0a878',d));S.addColorStop(1,col('#4c3f6b','#ffdc9c',d));g.fillStyle=S;g.fillRect(0,0,W,H);
 g.fillStyle='#fff';for(let i=0;i<70;i++){g.globalAlpha=(1-d)*(.25+.5*rnd(i+9))*(.7+.3*Math.sin(t*2+i));g.beginPath();g.arc(rnd(i)*W,rnd(i+200)*950,1.3+rnd(i+77)*2,0,7);g.fill()}g.globalAlpha=1;
 const sy=mix(1500,960,d),R=g.createRadialGradient(760,sy,60,760,sy,620);R.addColorStop(0,'#fff0b8');R.addColorStop(.16,'#ffe39ccc');R.addColorStop(1,'#ffd27a00');g.globalAlpha=d;g.fillStyle=R;g.fillRect(0,0,W,H);g.fillStyle='#fff6d2';g.beginPath();g.arc(760,sy,95,0,7);g.fill();g.globalAlpha=1;
 const hill=(par,base,amp,c,k)=>{g.fillStyle=c;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=12){const u=(x+sc*par)/k;g.lineTo(x,base-amp*(.5+.3*Math.sin(u)+.2*Math.sin(u*2.3+1)+.12*Math.sin(u*4.1)))}g.lineTo(W,H);g.fill()};
 hill(.05,1270,300,col('#2b2d58','#c98d86',d),210);candles(t,sc,d);
 hill(.12,1385,130,col('#22244a','#96707f',d),160);
 const far=col('#1a1c3c','#68566f',d),span=1500;
 for(let i=0;i<4;i++){const x=((i*375+120-sc*.3)%span+span)%span-200;g.fillStyle=g.strokeStyle=far;
  if(i==1){const b=GY-20;g.fillRect(x-95,b-50,190,60);g.fillRect(x-70,b-90,140,50);g.beginPath();g.moveTo(x-48,b-88);g.quadraticCurveTo(x-50,b-160,x-16,b-215);g.quadraticCurveTo(x-6,b-280,x,b-340);g.quadraticCurveTo(x+6,b-280,x+16,b-215);g.quadraticCurveTo(x+50,b-160,x+48,b-88);g.fill();for(const s of[-80,80]){g.beginPath();g.moveTo(x+s-13,b-48);g.lineTo(x+s,b-150);g.lineTo(x+s+13,b-48);g.fill()}}
  else{const h=250+i*45;line([[x,GY],[x+10,GY-h]],13,far);for(let a=0;a<11;a++){const q=a/10*Math.PI*1.3-Math.PI*1.15;line([[x+10,GY-h],[x+10+Math.cos(q)*66,GY-h+Math.sin(q)*62]],11,far)}}}
}
function ground(sc,d){const G=g.createLinearGradient(0,GY,0,H);G.addColorStop(0,col('#3b3557','#b77f58',d));G.addColorStop(1,col('#15152d','#5d4048',d));g.fillStyle=G;g.fillRect(-900,GY-4,W+1800,1500);line([[-900,GY-4],[W+900,GY-4]],6,INK);
 for(let i=0;i<34;i++){const sp=2400,x=((rnd(i)*sp-sc)%sp+sp)%sp-650,y=GY+40+rnd(i+50)*430;line([[x,y],[x+30+rnd(i+3)*60,y]],5,col('#4d4669','#d6a172',d))}
 for(let i=0;i<13;i++){const sp=2400,x=((i*185+rnd(i)*90-sc)%sp+sp)%sp-650;for(const a of[-14,0,13])line([[x,GY],[x+a,GY-24-rnd(i+a)*14]],5,col('#25264a','#7d6a45',d))}}
function dust(t,t0,x,y,n,p){const d=t-t0;if(d<0||d>1.3)return;for(let i=0;i<n;i++){const a=rnd(i+t0*7)*6.28,r=p*(1-Math.exp(-d*4))*(.4+rnd(i+31));g.globalAlpha=.45*(1-d/1.3);g.fillStyle='#d9cfdc';g.beginPath();g.arc(x+Math.cos(a)*r*1.5,y-Math.abs(Math.sin(a))*r*.6,(10+rnd(i+5)*24)*(1+d),0,7);g.fill()}g.globalAlpha=1}
// ===== ຂໍ້ຄວາມ =====
function caption(t){let c=-1;VO.forEach((v,i)=>{if(t>=v[0]-.05)c=i});if(c<0)return;const v=VO[c],end=v[0]+v[3]-v[2]+.7,L=v.slice(4),pv=VO[c-1],nx=VO[c+1];if(t>end&&!(nx&&nx[4]==v[4]))return;
 const out=nx&&nx[4]==v[4]?1:1-ss(end-.25,end,t);
 L.forEach((s,i)=>{const cont=pv&&pv[4]==v[4]&&i==0,k=cont?1:ss(v[0]-.05+(cont||i==0||pv&&pv[4]==v[4]?0:.35),v[0]+.2+(i==0||pv&&pv[4]==v[4]?0:.35),t);
  const seg=s.split('*').map((x,j)=>[x,j%2==1]).filter(x=>x[0]),big=s[0]=='*';let z=big?92:68;const F=q=>`${q?900:700} ${z}px Lao`,mw=()=>seg.reduce((a,x)=>{g.font=F(x[1]);return a+g.measureText(x[0]).width},0);let m=mw();if(m>920){z*=920/m;m=mw()}
  g.save();g.globalAlpha=k*out;g.translate(W/2-m/2,(L.length==1?340:i?405:285)+(1-k)*24);g.textAlign='left';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=16;g.strokeStyle='#12132b';let x=0;const P=seg.map(q=>{g.font=F(q[1]);const o=[q,x];x+=g.measureText(q[0]).width;return o});
  for(const[q,x]of P){g.font=F(q[1]);g.strokeText(q[0],x,0)}for(const[q,x]of P){g.font=F(q[1]);g.fillStyle=q[1]?'#ffcf4d':'#fff';g.fillText(q[0],x,0)}g.restore()})}
// ===== ເລື່ອງ =====
const HX=590,PILE=[[-60,2],[70,1],[-190,1],[300,1],[-60,0],[200,0]];
// ໃຜແບກຫຍັງຕອນທ້າຍ: [ຄົນ, ຊັ້ນ]
const OWN=[[1,0],[0,0],[2,0],[1,1],[3,0],[2,1]];
const HELP=[{x:278,from:-500,sc:.95,scarf:'#3d8f8a',a:67.8,u:74.4},{x:-35,from:-760,sc:1.06,scarf:'#d9a02f',a:68.1,u:76},{x:872,from:1650,sc:.8,scarf:'#7a62b8',a:67.5,u:79.6}];
function carryPose(ph,stand,up,bob){const[f1,f2]=legs(ph,stand,58);const hip=[0,-193+bob],lean=.05;const sx=Math.sin(lean)*150,sy=hip[1]-150;
 return{hip,lean,f1,f2,h1:mixA([34,-215],[sx+62,sy-150],up),h2:mixA([-22,-215],[sx-50,sy-150],up),hd:[8,-88]}}
const mixA=(a,b,k)=>a.map((v,i)=>mix(v,b[i],k));
const TOP=-193-150-88-70; // ສູງຂອງຫົວ
function outdoor(t){
 const sc=scroll(t),d=ss(56,72,t),v=speed(t),h=hit(t);
 g.setTransform(1,0,0,1,0,0);bg(t,sc,d);
 let z=1.12;z=mix(z,.95,ss(20,22,t));z=mix(z,.8,ss(27.5,30,t));z=mix(z,.68,ss(49.4,51,t));z=mix(z,.95,ss(54.3,56.6,t));z=mix(z,.78,ss(67.5,70,t));
 let fx=mix(HX-30,HX+60,ss(11.6,12.8,t));fx=mix(fx,HX-60,ss(16,18,t));fx=mix(fx,HX-150,ss(53.7,55.5,t));fx=mix(fx,455,ss(67.5,70,t));
 let shk=0;for(const i of IMP)if(t>=i)shk+=(i>50?20:8)*Math.exp(-(t-i)*7);if(t>54.15)shk+=26*Math.exp(-(t-54.15)*5);
 const qx=Math.sin(t*71)*shk,qy=Math.cos(t*83)*shk;
 g.translate(W/2+qx,GY+qy);g.scale(z,z);g.translate(-fx,-GY);
 ground(sc,d);
 const n=LOADS.filter(l=>t>=l[3]).length+(t>=STONE[1]?2:0),k=cl((n-1)/7);
 // --- ທ່າທາງພະເອກ ---
 const ph=sc/248,stop=ss(52.4,53,t),reach=ss(12.6,13.6,t)*(1-ss(16.2,16.8,t));
 const trem=ss(51.1,52.6,t)*(1-ss(FALL,FALL+.1,t))*Math.sin(t*52)*3.2;
 const cr=mix(8,38,k)+h*17+ss(51.6,53.4,t)*26,[f1,f2]=legs(ph,stop);
 const hip=[-12+trem,-190+cr+Math.sin(ph*Math.PI*4)*5*(1-stop)];
 const lean=mix(.62,.95,k)+h*.07-reach*.12,sh=[hip[0]+Math.sin(lean)*150,hip[1]-Math.cos(lean)*150];
 const heavy={hip,lean,f1,f2,h1:mixA([sh[0]+22,sh[1]+130],[sh[0]+160,sh[1]+22],reach),h2:[sh[0]-20,sh[1]+142],hd:[86-reach*30,mix(-22,4,k)+h*8-reach*62]};
 const br=Math.sin(t*2)*3,sit={hip:[-30,-26],lean:.16,f1:[118,-11],f2:[86,-11],h1:[62,-108],h2:[40,-104],hd:[24,-80+br]};
 let P,face;const wearyFace={open:.72-.28*k,lx:.6,ly:.6*k+.1,sad:.5+.6*k,smile:-.5-.5*k,sweat:k};
 const hopeF={open:1.15,lx:1,ly:-.6,sad:.2,smile:.9,sweat:.3};
 const base=mp(wearyFace,hopeF,reach);
 if(t<FALL){P=heavy;face=base}
 else{const s=ss(FALL+.1,FALL+.75,t);P=mp(heavy,sit,s);const calm=ss(60.3,61.4,t);
  face=mp(mp(base,{open:.05,lx:.2,ly:.6,sad:1,smile:-.5,sweat:0},s),{open:.95,lx:.5,ly:-.7,sad:.15,smile:.9,sweat:0},calm);
  const up=ss(75.9,76.9,t);if(up>0){const st=carryPose(sc/232,1-ss(WALK2-.3,WALK2+.3,t),ss(77.5,78.2,t),Math.sin(sc/232*Math.PI*4)*5);P=mp(P,st,up);face=mp(face,{open:1,lx:.6,ly:-.1,sad:-.1,smile:1.2,sweat:0},up)}}
 // --- ຕຳແໜ່ງກ່ອງ ---
 const bx=HX+sh[0]-95,by=GY+sh[1]-30,tilt=ss(52.7,FALL+.25,t),sway=Math.sin(ph*Math.PI*2)*.011*(1-stop)+h*.012-tilt*tilt*.16;
 const slot=i=>[bx-Math.sin(-sway)*i*BH*(1+i*.12),by-i*BH*(1-h*.012)-0];
 const people=[{x:HX,s:1}].concat(HELP.map(q=>({x:q.x,s:q.sc})));
 const own=i=>{const[p,l]=OWN[i],q=people[p],b=Math.sin((sc/232+p*.27)*Math.PI*4)*5;return[q.x+14*q.s,GY+(TOP+b-3)*q.s-l*(BH-3)]};
 function boxPos(i){const L=LOADS[i][3];
  if(t<L){const u=cl((t-(L-1.15))/1.15),e=u*u,s=slot(i);return[s[0],mix(s[1]-1500,s[1],u<.72?mix(0,.9,ss(0,.72,u)):mix(.9,1,((u-.72)/.28)**2)),0,u]}
  if(t<FALL)return[...slot(i),sway*1.6*(i*.3+.6),1];
  const T=.5+.17*PILE[i][1],q=cl((t-FALL-.03)/T),a=slot(i),p=[HX-530+PILE[i][0]+30,GY-PILE[i][1]*BH];
  let x=mix(a[0],p[0],q),y=mix(a[1],p[1],q*q)-70*Math.sin(q*Math.PI)*(1-i*.1),r=mix(sway,(rnd(i+4)-.5)*.09-(i%2?6.283:0),q);if(q>=1){const e=t-FALL-T;y-=Math.abs(Math.sin(e*11))*24*Math.exp(-e*6)}
  const m=ss(LOADS[i][5],LOADS[i][5]+1.1,t);if(m>0){const o=own(i);r=mix(r+(i%2?6.283:0),0,m);x=mix(x,o[0],m);y=mix(y,o[1],m)-Math.sin(m*Math.PI)*190}return[x,y,r,1]}
 // --- ຄົນຊ່ວຍ ---
 HELP.forEach((q,i)=>{if(t<q.a)return;const m=ss(q.a,q.a+1.9,t),x=mix(q.from,q.x,m),moving=m<1,phs=moving?(x-q.from)/(q.from<q.x?232:-232):sc/232+(i+1)*.27,st=moving?ss(.86,1,m):1-ss(WALK2-.3,WALK2+.3,t);
  g.save();g.translate(x,GY);g.scale(q.sc*(i==2&&t<79.3?-1:1),q.sc);shadow();person(carryPose(phs,st,ss(q.u-.1,q.u+.7,t),Math.sin(phs*Math.PI*4)*5*(1-st)),{t,seed:i*2+1,back:t>q.u+.3,scarf:q.scarf,blink:(t+i*.9)%3.1<.12,face:{open:1,lx:.5,ly:0,sad:-.05,smile:1.1,sweat:0}});g.restore()});
 // --- ພະເອກ ---
 if(t<FALL+.1){line([[bx-150,by+8],[bx+125,by+8]],24,INK);line([[bx-150,by+8],[bx+125,by+8]],14,'#a87542')}
 g.save();g.translate(HX,GY);shadow();const R=person(P,{t,back:t>77.8,scarf:'#d8413c',blink:t%2.7<.12&&t>1,face});g.restore();
 if(t<FALL){line([[bx+110,by+4],[HX+sh[0]+26,GY+sh[1]+38],[HX+sh[0]-52,GY+sh[1]+52]],9,INK);line([[bx+110,by+4],[HX+sh[0]+26,GY+sh[1]+38],[HX+sh[0]-52,GY+sh[1]+52]],5,'#c9a06a')}
 // --- ກ່ອງ ແລະ ມື ---
 for(const i of(t<74?[0,1,2,3,4,5]:[4,5,1,2,3,0])){const p=boxPos(i);if(p[3]<=0)continue;box(i,p[0],p[1],p[2],t)}
 for(let i=1;i<6;i++){const L=LOADS[i][3],p=boxPos(i);if(t>L-1.15&&t<L)hand(p[0],p[1]-BH+6,LOADS[i][2],p[3]>.72?(p[3]-.72)/.28:0);else if(t>=L&&t<L+.8){const s=slot(i),e=(t-L)/.8;hand(s[0],s[1]-BH-40-e*e*1700,LOADS[i][2],1)}
  dust(t,L,slot(i)[0],slot(i)[1],9,110)}
 const T0=STONE[1],s6=slot(6);if(t>T0-1.1&&t<T0){const u=(t-T0+1.1)/1.1;stone(s6[0],s6[1]-1500*(1-u*u));hand(s6[0],s6[1]-215-1500*(1-Math.min(u,.85)**2),300,ss(.7,.9,u))}
 else if(t>=T0&&t<FALL)stone(...s6,sway*3);
 else if(t>=FALL&&t<54.15){const q=(t-FALL)/.55;stone(mix(s6[0],HX-560,q),mix(s6[1],GY,q*q),-q*1.3)}
 else if(t>=54.15&&t<56.7){const e=t-54.15;for(let i=0;i<20;i++){const vx=(rnd(i)-.55)*900,vy=-300-rnd(i+8)*800,x=HX-560+vx*e,y=Math.min(GY-8,GY-90+vy*e+1100*e*e),r=14+rnd(i+20)*34;g.globalAlpha=1-ss(1.4,2.5,e);g.save();g.translate(x,y);g.rotate(e*5*(rnd(i+2)-.5)*(y<GY-9?1:.2));g.fillStyle='#585b70';g.strokeStyle=INK;g.lineWidth=5;g.beginPath();for(let a=0;a<6;a++)g.lineTo(Math.cos(a*1.047)*r*(.7+rnd(i*7+a)*.4),Math.sin(a*1.047)*r*(.7+rnd(i*3+a)*.4));g.closePath();g.fill();g.stroke();g.restore()}g.globalAlpha=1}
 dust(t,T0,...s6,16,220);dust(t,54.1,HX-330,GY,34,460);
 // --- ນົກ ---
 if(t>11.2&&t<18.4){const a=ss(11.2,13,t),b=ss(16.3,18.3,t);bird(mix(1500,HX+375,a)+b*900,mix(GY-900,GY-400,a)-b*800+Math.sin(t*3)*20,1.15,t,0,b>0?1:-1)}
 if(t>58.6){const a=ss(58.6,60.6,t),hx=HX+R.hd[0],hy=GY+R.hd[1]-92,o=ss(75.8,76.9,t);let x=mix(1500,hx,a),y=mix(GY-1000,hy,a)-Math.sin(a*Math.PI)*60;x=mix(x,HX+330,o);y=mix(y,GY-690+Math.sin(t*2.6)*26,o);bird(x,y,1.05,t,ss(60.3,60.6,t)*(1-ss(75.7,75.9,t)),o>0?1:-1)}
 // --- ໜ້າຈໍ ---
 g.setTransform(1,0,0,1,0,0);const V=g.createRadialGradient(W/2,1000,600,W/2,1000,1300);V.addColorStop(0,'#0000');V.addColorStop(1,`rgba(8,8,25,${mix(.6,.18,d)})`);g.fillStyle=V;g.fillRect(0,0,W,H);
 hud(t);
}
// ===== ໃນເຮືອນ =====
function tower(x,y,t,w=.012){line([[x-150,y+8],[x+125,y+8]],24,INK);line([[x-150,y+8],[x+125,y+8]],14,'#a87542');for(let i=0;i<6;i++)box(i,x+Math.sin(t*1.7)*i*i*w*12,y-i*(BH-2),Math.sin(t*1.7)*w*(1+i*.3),t)}
function room(t,k){const night=k==1;g.fillStyle=night?'#15183a':'#3a3452';g.fillRect(0,0,W,H);g.fillStyle='#ffffff08';for(let i=0;i<8;i++)g.fillRect(i*150,0,75,H);
 // ປ່ອງຢ້ຽມ ເຫັນກຣາຟ
 g.save();g.beginPath();g.roundRect(640,560,360,400,14);g.clip();g.fillStyle='#0b0f28';g.fillRect(640,560,360,400);for(let i=0;i<9;i++){const q=i+Math.floor(k*12)+18,a=PX[q]-PX[18+k*12],b=PX[q+1]-PX[18+k*12],Y=p=>690-p*.55,up=b>a,c=up?'#22c79a':'#f0524f',x=665+i*40,l=i==8?Math.sin(t*5)*14:0;line([[x,Y(Math.max(a,b)+25)],[x,Y(Math.min(a,b)-25)]],4,c);g.fillStyle=c;g.fillRect(x-13,Math.min(Y(a),Y(b)+l),26,Math.max(6,Math.abs(Y(a)-Y(b)-l)))}g.restore();
 g.strokeStyle='#6b4b35';g.lineWidth=20;g.beginPath();g.roundRect(640,560,360,400,14);g.stroke();line([[820,560],[820,960]],10,'#6b4b35');line([[640,760],[1000,760]],10,'#6b4b35');
 g.fillStyle=night?'#23203c':'#6a4a3c';g.fillRect(0,GY-4,W,H);line([[0,GY-4],[W,GY-4]],7,INK);for(let i=0;i<5;i++)line([[0,GY+70+i*95],[W,GY+70+i*95]],4,'#0002');
 if(!night){const R=g.createRadialGradient(330,700,20,330,900,760);R.addColorStop(0,'#ffcf7a55');R.addColorStop(1,'#ffcf7a00');g.fillStyle=R;g.fillRect(0,0,W,H)}}
function indoor(t){const k=t<37.7?0:t<41?1:2;g.setTransform(1,0,0,1,0,0);room(t,k);const u=t-[34.2,37.7,41][k],z=(k==2?.86:.92)+u*.008;g.translate(W/2,GY);g.scale(z,z);g.translate(-W/2,-GY);const bl=t%2.3<.12;
 const sadF={open:.6,lx:.7,ly:.5,sad:1,smile:-.9,sweat:.5};
 if(k==0){ // ກິນເຂົ້າ
  const X=430,eat=(Math.sin(t*2.6)+1)/2,hip=[0,-165],lean=.42,sh=[Math.sin(lean)*150,-165-Math.cos(lean)*150];
  for(const x of[-55,55])line([[X+x,GY-150],[X+x,GY]],18,'#7c5233');line([[X-85,GY-145],[X+85,GY-145]],26,'#8e6040');
  g.save();g.translate(X,GY);person({hip,lean,f1:[105,-11],f2:[60,-11],h1:[mix(255,sh[0]+112,eat),mix(-222,sh[1]+42,eat)],h2:[235,-215],hd:[80,-22]},{t,scarf:'#d8413c',blink:bl,face:{...sadF,lx:1,ly:.6+Math.sin(t*2.6)*.2}});g.restore();
  tower(X+sh[0]-95,GY+sh[1]-30,t);
  const tx=X+330;for(const x of[-130,150])line([[tx+x,GY-190],[tx+x,GY]],20,'#6d452b');line([[tx-185,GY-195],[tx+200,GY-195]],36,INK);line([[tx-185,GY-195],[tx+200,GY-195]],26,'#9a6a42');
  // ຕິບເຂົ້າ
  g.fillStyle='#d9ac62';g.strokeStyle=INK;g.lineWidth=6;g.beginPath();g.moveTo(tx-135,GY-290);g.lineTo(tx-25,GY-290);g.lineTo(tx-45,GY-214);g.lineTo(tx-115,GY-214);g.closePath();g.fill();g.stroke();g.fillStyle='#fffdf2';g.beginPath();g.ellipse(tx-80,GY-292,52,20,0,0,7);g.fill();g.stroke();for(let i=0;i<4;i++)line([[tx-122+i*24,GY-272],[tx-108+i*20,GY-225]],3,'#8a6530');
  // ໂທລະສັບ
  g.fillStyle='#0b0f28';g.beginPath();g.roundRect(tx+55,GY-385,100,172,12);g.fill();g.stroke();for(let i=0;i<5;i++){const c=i==3?'#22c79a':'#f0524f';g.fillStyle=c;g.fillRect(tx+66+i*16,GY-362+i*20+(i==4?Math.sin(t*6)*8:0),11,36)}
  const R=g.createRadialGradient(tx+80,GY-300,10,tx+80,GY-300,260);R.addColorStop(0,'#ff6a5a44');R.addColorStop(1,'#ff6a5a00');g.fillStyle=R;g.beginPath();g.arc(tx+80,GY-300,260,0,7);g.fill();
 }else if(k==1){ // ນອນບໍ່ຫຼັບ
  line([[130,GY-60],[130,GY]],24,'#5a3b2b');line([[960,GY-60],[960,GY]],24,'#5a3b2b');line([[95,GY-250],[95,GY-20]],30,'#6d452b');g.fillStyle='#8a90c0';g.strokeStyle=INK;g.lineWidth=6;g.beginPath();g.roundRect(100,GY-135,890,85,20);g.fill();g.stroke();g.fillStyle='#e9e6f5';g.beginPath();g.roundRect(125,GY-185,210,62,28);g.fill();g.stroke();
  const br=Math.sin(t*2.2)*4;g.save();g.translate(480,GY);person({hip:[0,-165],lean:-1.5,f1:[190,-150],f2:[180,-140],h1:[-90,-190],h2:[-60,-180],hd:[-92,-32]},{t,scarf:'#d8413c',blink:u%1.5<.1,face:{open:1.25,lx:Math.sin(t*1.4)*.9,ly:-.4,sad:1,smile:-.8,sweat:.4}});g.restore();
  g.fillStyle='#4a5590';g.strokeStyle=INK;g.lineWidth=6;g.beginPath();g.moveTo(400,GY-128);g.quadraticCurveTo(410,GY-232-br,520,GY-228-br);g.lineTo(760,GY-215);g.quadraticCurveTo(950,GY-205,975,GY-128);g.closePath();g.fill();g.stroke();
  tower(575,GY-240-br,t,.009);
  g.fillStyle='#e9e6f5';g.beginPath();g.arc(190,690,82,0,7);g.fill();g.stroke();line([[190,690],[232,690]],9,INK);line([[190,690],[190,634]],6,INK);const a=t*Math.PI*2/6;line([[190,690],[190+Math.sin(a)*62,690-Math.cos(a)*62]],3,'#d8413c');
 }else{ // ຄົນໃນບ້ານຖາມ
  const X=400,sm=ss(44.5,45.1,t),drop=ss(47.7,48.2,t),hip=[-12,-165],lean=.8,sh=[hip[0]+Math.sin(lean)*150,hip[1]-Math.cos(lean)*150];
  g.save();g.translate(X,GY);shadow();person({hip,lean,f1:[34,-11],f2:[-34,-11],h1:[sh[0]+22,sh[1]+130],h2:[sh[0]-20,sh[1]+142],hd:[86,-8]},{t,scarf:'#d8413c',blink:bl,face:mp(mp(sadF,{open:.9,lx:1,ly:.2,sad:.75,smile:1.3,sweat:.8},sm),sadF,drop)});g.restore();
  tower(X+sh[0]-95,GY+sh[1]-30,t);
  const w=ss(41,41.9,t),px=mix(1250,790,w),[f1,f2]=legs(px/-200,ss(.8,1,w),50);g.save();g.translate(px,GY);g.scale(-.8,.8);shadow();const tug=ss(42.6,43.1,t)*(1-ss(47.5,48,t));person({hip:[0,-193],lean:.04,f1,f2,h1:mixA([34,-215],[165,-300+Math.sin(t*4)*8],tug),h2:[-22,-215],hd:[8,-88]},{t,seed:5,scarf:'#7a62b8',blink:t%3<.12,face:{open:1.15,lx:1,ly:-.4,sad:.7,smile:-.4,sweat:0}});g.restore();
 }
 g.setTransform(1,0,0,1,0,0);const V=g.createRadialGradient(W/2,1000,500,W/2,1000,1250);V.addColorStop(0,'#0000');V.addColorStop(1,'rgba(8,8,25,.75)');g.fillStyle=V;g.fillRect(0,0,W,H);hud(t)}
const CUTS=[4.4,34.2,37.7,41,48.4];
function render(t){g.globalAlpha=1;g.setLineDash([]);
 if(t<4.4)outdoor(t+35);else if(t>=34.2&&t<48.4)indoor(t);else outdoor(t);
 g.setTransform(1,0,0,1,0,0);for(const c of CUTS){const q=(t-c)/.3;if(Math.abs(q)<1){g.fillStyle='#07081a';const x=q*1500;g.beginPath();g.moveTo(x-250,0);g.lineTo(x+1250+100,0);g.lineTo(x+1250-100,H);g.lineTo(x-450,H);g.fill()}}
 caption(t);if(t>89.4){g.fillStyle=`rgba(7,8,26,${ss(89.4,90,t)})`;g.fillRect(0,0,W,H)}}
function shadow(){g.fillStyle='#0004';g.beginPath();g.ellipse(10,8,125,13,0,0,7);g.fill()}
window.ready=Promise.all([document.fonts.load('700 40px Lao','A1'),document.fonts.load('900 40px Lao','A1'),document.fonts.load('700 40px Lao','ກ'),document.fonts.load('900 40px Lao','ກ')]);
if(!location.hash)ready.then(()=>{const s=performance.now();(function f(){render(((performance.now()-s)/1000)%DUR);requestAnimationFrame(f)})()});
