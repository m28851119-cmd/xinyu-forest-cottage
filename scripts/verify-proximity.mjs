import {chromium} from '@playwright/test'
import {readFileSync,writeFileSync} from 'node:fs'
import ts from 'typescript'
import assert from 'node:assert/strict'
const source=ts.transpileModule(readFileSync('src/game/map.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText
const {places,blocked}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'))
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--no-proxy-server']})
try{const page=await browser.newPage({viewport:{width:1440,height:1000}});const errors=[];page.on('pageerror',e=>errors.push(e.message));let authorized=false,sessionCalls=0,privateCalls=0,expire=false;
await page.route('**/api/**',async route=>{const path=new URL(route.request().url()).pathname;let status=200,body={};if(path==='/api/access/session'){sessionCalls++;body={authorized,aiReady:true,remaining:30}}else if(path==='/api/access/login'){authorized=true;body={authorized:true,aiReady:true,remaining:30}}else if(path==='/api/private/resume'){privateCalls++;if(expire){authorized=false;status=401;body={message:'通行证已过期'}}else body={contact:{email:'test@example.invalid',phone:'测试电话（非真实资料）'},experiences:['小红书','百度','小鹏汽车'].map(company=>({company,summary:company+'测试内容（非真实资料）',sections:[{title:'验证章节',points:['只用于验证界面']}]}))}}else body={ok:true};await route.fulfill({status,contentType:'application/json',body:JSON.stringify(body)})});
await page.goto('http://127.0.0.1:5192');await page.waitForFunction(()=>window.__cottage?.state.x);const state=()=>page.evaluate(()=>window.__cottage.state);const results=[];const check=n=>{results.push(n);console.log('PASS',n)};
async function hold(key,ms){await page.keyboard.down(key);await page.waitForTimeout(ms);await page.keyboard.up(key);await page.waitForTimeout(40)}
async function axis(axis,target){for(let i=0;i<35;i++){const s=await state();const diff=target-s[axis];if(Math.abs(diff)<3)return;await hold(axis==='x'?(diff>0?'d':'a'):(diff>0?'s':'w'),Math.min(180,Math.max(18,Math.abs(diff)/130*1000)));}throw Error('movement stuck '+axis+' '+target+' '+JSON.stringify(await state()))}
async function walkTo(target){const start=await state();const sx=Math.round(start.x/10)*10,sy=Math.round(start.y/10)*10;await axis('x',sx);await axis('y',sy);const tx=Math.round(target.x/10)*10,ty=Math.round(target.y/10)*10;let queue=[[sx,sy]],prev=new Map([[`${sx},${sy}`,null]]);let found=false
 for(let i=0;i<queue.length;i++){const [x,y]=queue[i];if(x===tx&&y===ty){found=true;break}for(const [dx,dy] of [[10,0],[-10,0],[0,10],[0,-10]]){const nx=x+dx,ny=y+dy,k=`${nx},${ny}`;if(!prev.has(k)&&!blocked(nx-3,ny-3)&&!blocked(nx+3,ny+3)&&!blocked(nx-3,ny+3)&&!blocked(nx+3,ny-3)){prev.set(k,[x,y]);queue.push([nx,ny])}}}assert(found,'path reachable')
 const path=[];let p=[tx,ty];while(p){path.unshift(p);p=prev.get(p.join(','))}const corners=[];for(let i=1;i<path.length;i++){if(i===path.length-1||(path[i+1][0]-path[i][0]!==path[i][0]-path[i-1][0])||(path[i+1][1]-path[i][1]!==path[i][1]-path[i-1][1]))corners.push(path[i])}
 for(const [x,y] of corners){await axis('x',x);await axis('y',y)}
}


async function clickWorld(x,y){const s=await state();const b=await page.locator('canvas').boundingBox();await page.mouse.click(b.x+(x-s.view.x)*s.zoom,b.y+(y-s.view.y)*s.zoom)}

for(const [side,point] of [['back',{x:340,y:450}],['left',{x:300,y:490}],['right',{x:390,y:490}],['front',{x:340,y:540}]]){await walkTo(point);assert.equal((await state()).near,'welcome');await page.keyboard.press('e');await page.locator('dialog[open]').waitFor();assert((await page.locator('dialog').innerText()).includes('你好，我是张馨语'));await page.keyboard.press('Escape');check('Welcome board opens from '+side)}
await walkTo({x:350,y:190});assert.equal((await state()).near,'education');await page.locator('[data-place="education"]').click();await page.locator('dialog[open]').waitFor();await page.screenshot({path:'screenshots/proximity-side-desktop.png'});await page.keyboard.press('Escape');check('Bookshelf opens from side with mouse');
await walkTo({x:300,y:450});assert.notEqual((await state()).near,'skills');await page.locator('[data-place="skills"]').click();assert.equal(await page.locator('dialog[open]').count(),0);check('Wall blocks nearby tool chest');
await walkTo({x:340,y:450});await page.setViewportSize({width:390,height:844});await page.waitForTimeout(200);await page.getByRole('button',{name:'查看',exact:true}).click();await page.locator('dialog[open]').waitFor();assert(await page.locator('dialog').evaluate(e=>e.scrollWidth<=e.clientWidth));await page.screenshot({path:'screenshots/proximity-mobile.png'});await page.getByRole('button',{name:'关闭内容面板'}).click();check('Mobile interact opens from behind');
assert.deepEqual(errors,[]);writeFileSync('docs/proximity-verification.json',JSON.stringify({results,errors},null,2));
}finally{await browser.close()}
