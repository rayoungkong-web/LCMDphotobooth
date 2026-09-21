const { chromium } = require('playwright-core');
(async () => {
  const b = await chromium.launch({executablePath:'/opt/pw-browsers/chromium'});
  const p = await b.newPage({ viewport:{width:960,height:540}, deviceScaleFactor:2 });
  await p.goto('file:///home/user/LCMDphotobooth/ohora-megawari-plus-2026q4/index.html', {waitUntil:'networkidle'});
  await p.addStyleTag({content:'body{background:#fff}.deck{gap:0;padding:0}'});
  await p.pdf({ path:'ohora_deck.pdf', width:'960px', height:'540px', printBackground:true, pageRanges:'1-20' });
  // overflow check
  const ov = await p.evaluate(()=> [...document.querySelectorAll('.page')].map((pg,i)=>{
    const pad = pg.querySelector('.pad'); if(!pad) return null;
    const r = pad.getBoundingClientRect();
    let worst=0, el='';
    pad.querySelectorAll('*').forEach(e=>{const b=e.getBoundingClientRect(); if(b.bottom>r.bottom+1 && b.bottom-r.bottom>worst){worst=b.bottom-r.bottom; el=e.className||e.tagName;}});
    return worst>1?{page:i+1, overflowPx:Math.round(worst), el}:null;
  }).filter(Boolean));
  console.log('OVERFLOW:', JSON.stringify(ov));
  for (const i of [1,5,7,8,11,15,20]) {
    await p.evaluate((n)=>document.querySelectorAll('.page')[n-1].scrollIntoView(), i);
    await p.screenshot({path:`s${i}.png`, clip:{x:0,y:0,width:960,height:540}});
  }
  await b.close();
})();
