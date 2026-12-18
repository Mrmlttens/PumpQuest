const { chromium, webkit, devices } = require('playwright');
const assert = require('node:assert/strict');
(async () => {
 for (const [engine, device] of [[webkit,'iPhone 15'],[chromium,'Pixel 7']]) {
  const browser=await engine.launch({headless:true});
  try{
   const context=await browser.newContext({...devices[device]});
   const page=await context.newPage();const errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.goto('http://127.0.0.1:8765/',{waitUntil:'domcontentloaded'});
   await page.locator('.pq-clean-start').waitFor();
   const checkOverflow=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2),'Horizontal overflow');
   await checkOverflow();
   await page.screenshot({path:'mobile-'+device.replaceAll(' ','-')+'-home.png'});
   await page.locator('[data-action="artSide"][data-side="back"]').click();
   await page.locator('.pq-art-back').waitFor();
   await page.locator('[data-action="artSide"][data-side="front"]').click();
   await page.locator('.pq-clean-start').click();
   await page.locator('[data-action="startRoutine"][data-id="push"]').click();
   await page.locator('input[data-input="weight"][data-index="0"][data-set="0"]').fill('135');
   await page.locator('input[data-input="reps"][data-index="0"][data-set="0"]').fill('10');
   await page.locator('[data-action="toggleSet"][data-index="0"][data-set="0"]').click();
   await checkOverflow();
   await page.screenshot({path:'mobile-'+device.replaceAll(' ','-')+'-workout.png'});
   await page.locator('[data-action="finishWorkout"]').click();
   await page.locator('.pq-reward-splash').waitFor();
   const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('pumpquest.save.v1')));
   assert.equal(saved.workouts.length,1);assert.equal(saved.profile.totalXp,48);
   await page.reload({waitUntil:'domcontentloaded'});
   await page.locator('.pq-clean-start').waitFor();
   assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('pumpquest.save.v1')).workouts.length),1);
   assert.deepEqual(errors,[]);
   console.log('PASS: '+device+' emulated browser workout, persistence and anatomy');
  }finally{await browser.close()}
 }
})().catch(e=>{console.error(e);process.exitCode=1});
