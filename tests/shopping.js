// Adds products to the shopping list by hand, buys them, takes them off, and prints the stored data.
const{chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:360,height:850}});p.on('pageerror',e=>console.log('ERR',e.message));
const R=[{name:'פסטה',mode:'count',qty:5,total:5,place:'pantry',unit:''},{name:'חלב תנובה',mode:'level',qty:3,spare:1,place:'fridge',unit:'1 ליטר'},{name:'חלב שקדים',mode:'level',qty:3,spare:0,place:'fridge',unit:''},{name:'אורז',mode:'level',qty:0,spare:0,place:'pantry',unit:''}];
await p.addInitScript(R=>{const S=self.S=Object.fromEntries(R.map((r,i)=>['i'+(i+1),r]));let cb,n=0;const em=()=>cb({docs:Object.entries(S).map(([id,d])=>({id,exists:true,data:()=>d})),metadata:{fromCache:false}});
const doc=(id='n'+n++)=>({id,update:async d=>{S[id]={...S[id],...d};em()},set:async d=>{S[id]=d;em()},delete:async()=>{delete S[id];em()}});
self.claude={use:async x=>x==='db'?{collection:c=>c==='log'?{doc:()=>({set:async()=>{},update:async()=>{}}),onSnapshot:f=>setTimeout(()=>f({docs:[],metadata:{fromCache:false}}),20)}:({doc,onSnapshot:f=>{cb=f;setTimeout(em,20)}})}:x==='user'?{can:async()=>true}:null}},R);
await p.goto(require('url').pathToFileURL(require('path').join(__dirname,'../index.html')).href+'#shopping');await p.waitForTimeout(300);
const W=()=>p.waitForTimeout(120),names=()=>p.locator('.row b').allTextContents(),line=n=>p.locator('.row',{has:p.locator('b',{hasText:n})}),
q=n=>p.evaluate(n=>JSON.stringify(Object.values(S).filter(x=>x.name===n).map(({updatedAt,note,group,min,name,...x})=>x)),n),toast=()=>p.textContent('#toast span'),undo=async()=>{await p.click('#toast button');await W()},
add=async(n,k)=>{await p.fill('#w-name',n);if(k)await p.fill('#w-n',k);await p.press('#w-name','Enter');await W()};
console.log('start',await names());
await p.fill('#w-name','חלב');console.log('similar',await p.locator('#w-sug button').allTextContents(),'place shown',await p.isVisible('#w-place'));await p.screenshot({path:__dirname+'/out/s1.png'});
await p.locator('#w-sug button').first().click();await W();console.log('existing',await toast(),await q('חלב תנובה'));
await p.fill('#w-name','שמנת');await p.selectOption('#w-place','fridge');await add('שמנת','3');console.log('new',await toast(),await q('שמנת'));
await add('פסטה','2');await add('אורז');console.log('low already',await toast());await add('קטשופ');await add('לחם','2');
console.log('list',await names(),await p.locator('.left').allTextContents());await p.screenshot({path:__dirname+'/out/s2.png'});
await p.click('[data-t=all]');console.log('inventory',await names());await p.click('[data-t=buy]');
await line('שמנת').getByText('נקנו 3').click();await W();console.log('bought',await q('שמנת'));await undo();console.log('undo',await q('שמנת'));
await line('פסטה').getByText('נקנו 2').click();await W();console.log('bought more',await q('פסטה'));
await line('חלב תנובה').locator('.off').click();await W();console.log('off',await toast(),await q('חלב תנובה'));await undo();console.log('undo',await q('חלב תנובה'));
await line('קטשופ').locator('.off').click();await W();console.log('off new',await q('קטשופ'));await undo();console.log('undo',await q('קטשופ'));
await p.click('#buy');await p.fill('#btxt','שמנת x 4\nאורז x 1\nלחם x 2');await p.click('#bnext');await p.screenshot({path:__dirname+'/out/s3.png'});await p.click('#bok');await p.waitForTimeout(700);console.log(await toast(),await p.textContent('#rs'));console.log('receipt',await q('שמנת'),await q('אורז'),await q('לחם'));
console.log('list',await names(),'overflow',await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth));await b.close()})()
