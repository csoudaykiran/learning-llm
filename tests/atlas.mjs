import assert from 'node:assert/strict';

export async function testAtlas(page,base){
  const el = s=>page.locator('.atlas '+s);
  const btn = name=>page.getByRole('button',{name,exact:true});
  const seek = t=>page.getByRole('slider',{name:'Scene time'}).fill(String(t));
  const scene = i=>el('.timeline button').nth(i).click();
  const text = ()=>el('.player .drawing').textContent();
  async function fits(width,height){
    await page.setViewportSize({width,height});
    const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
    assert(overflow<=1,'Horizontal overflow at '+width+' px, by '+overflow);
  }
  await page.goto(base+'#/atlas/');
  await el('.player').waitFor();
  await btn('Voice').click();
  for (const [w,h] of [[1672,941],[1366,768],[768,1024],[375,800]]){
    await fits(w,h);
    const stage=await el('.player .stage').boundingBox(), transport=await el('.transport').boundingBox();
    assert(stage && transport && transport.y>=stage.y+stage.height-2);
    if(process.env.CI && (w===375||w===1366)){
      const preview=await page.screenshot({type:'jpeg',quality:55,fullPage:true});
      console.log('ATLAS_PREVIEW_'+w+' '+preview.toString('base64')+' END_PREVIEW');
    }
    await page.screenshot({path:'/tmp/atlas-'+w+'.png',fullPage:true});
  }
  await fits(1366,860);
  await btn('Play').click();
  await page.waitForFunction(()=>Number(document.querySelector('.atlas .seek input').value)>120);
  await btn('Pause').click();
  await scene(1);await seek(11000);
  assert.match(await text(),/4 patterns/);
  await scene(3);await seek(13700);
  await el('.predict').waitFor();
  assert.doesNotMatch(await text(),/0\.66667/);
  await btn('Exactly 0.73').click();
  await btn('Pause').click();await seek(13700);
  assert.match(await text(),/0\.66667/);
  await seek(2000);
  assert.doesNotMatch(await text(),/0\.66667/);
  assert.doesNotMatch(await el('.study').innerText(),/selected code/i);
  await scene(4);await seek(15000);
  assert.match(await text(),/1011/);
  await btn('Notebook').click();
  await page.getByRole('slider',{name:'Bits'}).fill('4');
  assert.match(await el('.summary').innerText(),/0\.00333/);
  await el('.labbench select').selectOption('10');
  assert.match(await el('.summary').innerText(),/At or above/);
  await page.getByRole('slider',{name:'Bits'}).fill('9');
  assert.match(await el('.summary').innerText(),/Below/);
  for(const name of ['Math','Code','Picture']){
    await el('.labbench').getByRole('button',{name,exact:true}).click();
    await fits(375,800);
  }
  await btn('Explore').click();
  await scene(5);await seek(10500);
  await btn('11 · one').click();
  assert.match(await el('.check').innerText(),/0.40 away/);
  await btn('10 · two thirds').click();
  await el('.check .wrapBtns').last().locator('button').first().click();
  assert.match(await el('.check').innerText(),/Compare the gaps/);
  await el('.check .wrapBtns').last().locator('button').nth(1).click();
  assert.match(await el('.check').innerText(),/Correct/);
  await page.reload();
  await el('.check').waitFor();
  await btn('Learning path').click();
  assert.match(await el('.workspaceAtlas').innerText(),/Quick check passed/);
  await page.goto(new URL('../dist/demo.html',import.meta.url).href+'#/atlas/repair');
  await el('.player').waitFor();
  await seek(15000);
  assert.match(await text(),/1011/);
  console.log('Atlas timing, gating, reverse seek, Notebook, assessment, mobile and offline passed');
}
