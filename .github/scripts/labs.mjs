// Google Colab can only open a notebook that lies as a plain file in this repository. This script puts the notebooks of the open
// experiments there and takes away those that are closed. The rules are the same as in js/labs.js. It needs no secrets.
import fs from 'node:fs';import vm from 'node:vm';import{webcrypto as W,pbkdf2Sync}from'node:crypto';
const J=JSON.parse(fs.readFileSync('data/labs.json')),LAB=JSON.parse(/const LAB=(\{.*?\});/s.exec(fs.readFileSync('js/course.js','utf8'))[1]),un=s=>new Uint8Array(Buffer.from(s,'base64'));
const nap=t=>new Promise(o=>setTimeout(o,t));
const get=async k=>{for(let i=0;i<6;i++){try{const r=await fetch(`https://abacus.jasoncameron.dev/get/cmru-4cegc3071-deep-learning/${k}`,{signal:AbortSignal.timeout(15000)});if(r.ok)return BigInt(/"value":\s*(-?\d+)/.exec(await r.text())[1])}catch(e){}await nap(5000)}throw Error('Counter '+k+' did not answer')};
const dec=async(raw,u)=>{const k=await W.subtle.importKey('raw',raw,'AES-GCM',false,['decrypt']);return new Uint8Array(await W.subtle.decrypt({name:'AES-GCM',iv:u.slice(0,12)},k,u.slice(12)))};
// GitHub often starts scheduled jobs hours late. So a job that starts up to 5 hours before an opening waits for it, and looks every 2 minutes
// whether the professor has changed something in between. With the Wednesday opening off (bit 20) there is nothing to wait for.
const look=async()=>{try{return(await get('labs'))>>18n}catch(e){console.log(e.message);return null}};let b=await look();const first=b;
for(;;){if(b===null||b!==first||b>>20n&1n)break;const next=Math.min(...Object.values(J).map(x=>+new Date(x.at)-Date.now()).filter(t=>t>-4000));if(next>5*36e5)break;console.log('Waiting, opening in',Math.round(next/1000),'seconds');await nap(Math.min(next+4000,12e4));if(next<=116e3){b=await look();break}b=await look()}
if(b===null)console.log('Nothing is changed.');
const has=i=>b!==null&&!!(b>>BigInt(i)&1n);vm.runInThisContext(fs.readFileSync('js/lib/tlock.js','utf8'));let bad=0;
for(const n of Object.keys(J).map(Number)){const e='exp'+String(n).padStart(2,'0'),f=`labs/${e}/${LAB[n][1]}.ipynb`,there=fs.existsSync(f),past=Date.now()>=+new Date(J[n].at),hand=has(n-1),open=b!==null&&!has(9+n)&&(hand||past&&!has(20));
 if(!open){if(there&&b!==null){fs.rmSync(f);console.log('Closed',n)}continue}if(there)continue;
 try{let k;if(past)k=await TLOCK(J[n].c);else{const s=(await get('k-e'+n))>>20n;k=await dec(pbkdf2Sync(String(s),un(J[n].s),400000,32,'sha256'),un(J[n].w))}
  const d=await dec(k,new Uint8Array(fs.readFileSync(`locked/${e}_ipynb.bin`)));fs.mkdirSync(`labs/${e}`,{recursive:true});fs.writeFileSync(f,d);console.log('Open',n)}catch(x){bad=1;console.log('Experiment',n,x.message)}}
process.exitCode=bad;
