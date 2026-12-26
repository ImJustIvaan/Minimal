// node make-thumbnail.js  -> thumbnail.png (1280x720) and cover-9x16.png (1080x1920)
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();
 for(const [w,h,q,out] of [[1280,720,'','thumbnail.png'],[1080,1920,'?v','cover-9x16.png']]){
  const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});
  await p.goto('file://'+path.join(__dirname,'thumbnail.html')+q);await p.waitForFunction('window.READY===true');
  await p.evaluate(()=>Promise.all([...document.images].map(i=>i.decode&&i.decode())));
  await p.screenshot({path:path.join(__dirname,out),type:'png'});await p.close();}
 await b.close()})();
