// node render.js            -> frames ເຂົ້າ ffmpeg -> silent.mp4
// node render.js 1,5,9 out/  -> ຮູບຕົວຢ່າງ
const {chromium}=require('playwright'),{spawn}=require('child_process'),fs=require('fs'),path=require('path');
(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>{console.error(e);process.exit(1)});
await p.goto('file://'+path.join(__dirname,'index.html')+'#r');await p.evaluate(()=>ready);
const shot=async t=>Buffer.from(await p.evaluate(t=>{render(t);return cv.toDataURL('image/jpeg',.95).split(',')[1]},t),'base64');
if(process.argv[2]){for(const t of process.argv[2].split(','))fs.writeFileSync(path.join(process.argv[3],`f${String(Math.round(t*100)).padStart(5,'0')}.jpg`),await shot(+t))}
else{const N=await p.evaluate(()=>DUR*30),f=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-','-c:v','libx264','-crf','17','-preset','medium','-pix_fmt','yuv420p',path.join(__dirname,'silent.mp4')],{stdio:['pipe','inherit','inherit']});
for(let i=0;i<N;i++){if(!f.stdin.write(await shot(i/30)))await new Promise(r=>f.stdin.once('drain',r))}f.stdin.end();await new Promise(r=>f.on('close',r))}
await b.close()})();
