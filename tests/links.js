// Opens the page at each link that the iPhone widget uses, and prints what shows.
const{chromium}=require('playwright');(async()=>{const b=await chromium.launch(),U=require('url').pathToFileURL(require('path').join(__dirname,'../index.html')).href;
const shown=p=>p.evaluate(()=>({tab:document.querySelector('#tabs [aria-pressed=true]')?.dataset.t,dialog:document.querySelector('dialog[open]')?.id||null,hash:location.hash}));
for(const k of['','eat','receipt','shopping','stats','pantry','fridge','freezer','drinks','household','nothing']){const p=await b.newPage({viewport:{width:360,height:850}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.addInitScript(()=>{const R={a:{name:'אורז',mode:'count',qty:0,place:'pantry'},b:{name:'חלב',mode:'count',qty:2,place:'fridge'},c:{name:'אפונה',mode:'count',qty:2,place:'freezer'},d:{name:'מים',mode:'count',qty:2,place:'drinks'},e:{name:'סבון',mode:'count',qty:2,place:'home'}};
const sm=()=>0;sm.limits=async()=>({});self.claude={use:async x=>x==='sample'?sm:x==='dictation'?null:x==='db'?{collection:c=>({doc:()=>({set:async()=>{},update:async()=>{}}),onSnapshot:f=>{setTimeout(()=>f({docs:[],metadata:{fromCache:true}}),10);setTimeout(()=>f({docs:c==='log'?[]:Object.entries(R).map(([id,d])=>({id,exists:true,data:()=>d})),metadata:{fromCache:false}}),60)}})}:{can:async()=>true}}});
await p.goto(U+(k?'#'+k:''));await p.waitForTimeout(400);console.log((k||'-').padEnd(10),JSON.stringify(await shown(p)));
if(!k){await p.evaluate(()=>{location.hash='eat'});await p.waitForTimeout(150);console.log('while open',JSON.stringify(await shown(p)))}await p.close()}
await b.close()})()
