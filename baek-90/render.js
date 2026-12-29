// node render.js [ເວລາ,.. ໂຟນເດີ]  — ບໍ່ໃສ່ຫຍັງ = render ທັງໝົດແບບຂະໜານ
const {chromium}=require('playwright'),{spawn,execFileSync}=require('child_process'),fs=require('fs'),path=require('path'),os=require('os');
const D=__dirname,open=async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>{console.error(e);process.exit(1)});await p.goto('file://'+path.join(D,'index.html')+'#r');await p.evaluate(()=>ready);
return{b,p,shot:async t=>Buffer.from(await p.evaluate(t=>{render(t);return cv.toDataURL('image/jpeg',.95).split(',')[1]},t),'base64')}};
(async()=>{if(process.argv[2]){const o=await open();for(const t of process.argv[2].split(','))fs.writeFileSync(path.join(process.argv[3],`f${String(Math.round(t*100)).padStart(5,'0')}.jpg`),await o.shot(+t));return o.b.close()}
const K=Math.max(1,Math.min(4,os.cpus().length)),part=k=>path.join(D,`part${k}.mp4`);
await Promise.all([...Array(K).keys()].map(async k=>{const o=await open(),N=await o.p.evaluate(()=>DUR*30),f=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-','-c:v','libx264','-crf','18','-preset','veryfast','-threads','2','-pix_fmt','yuv420p',part(k)],{stdio:['pipe','inherit','inherit']}),done=new Promise((r,j)=>f.on('close',c=>c?j(Error('ffmpeg '+c)):r()));
for(let i=Math.floor(N*k/K);i<Math.floor(N*(k+1)/K);i++)if(!f.stdin.write(await o.shot(i/30)))await new Promise(r=>f.stdin.once('drain',r));f.stdin.end();await done;await o.b.close()}));
fs.writeFileSync(path.join(D,'parts.txt'),[...Array(K).keys()].map(k=>`file 'part${k}.mp4'`).join('\n'));
execFileSync('ffmpeg',['-v','error','-y','-f','concat','-i',path.join(D,'parts.txt'),'-c','copy',path.join(D,'silent.mp4')]);
for(let k=0;k<K;k++)fs.unlinkSync(part(k));fs.unlinkSync(path.join(D,'parts.txt'))})();
