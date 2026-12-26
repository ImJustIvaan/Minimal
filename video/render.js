// Usage: node render.js <outDir> <startFrame> <endFrameExclusive> [fps]
const {chromium}=require('playwright');
const path=require('path');
(async()=>{
  const [out,a,b,fps]=[process.argv[2],+process.argv[3],+process.argv[4],+(process.argv[5]||30)];
  const br=await chromium.launch();
  const p=await br.newPage({viewport:{width:+(process.env.W||1920),height:+(process.env.H||1080)},deviceScaleFactor:1});
  await p.goto('file://'+path.join(__dirname,process.env.SCENE||'scene.html'));
  await p.waitForFunction('window.READY===true');
  await p.evaluate(()=>Promise.all([...document.images].map(i=>i.decode&&i.decode())));
  for(let f=a;f<b;f++){
    await p.evaluate(t=>renderAt(t),f/fps);
    await p.screenshot({path:path.join(out,'f'+String(f).padStart(5,'0')+'.jpg'),type:'jpeg',quality:96});
  }
  await br.close();
})();
