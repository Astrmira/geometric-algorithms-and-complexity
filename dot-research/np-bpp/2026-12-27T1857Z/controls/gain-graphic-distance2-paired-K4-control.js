'use strict';
// Small simple cubic K4 with sign-distance-2 paired rows and arbitrary provider pins.
const h=4,E=[];for(let i=0;i<h;i++)for(let j=i+1;j<h;j++)E.push([i,j]);const n=E.length,inc=Array.from({length:h},()=>[]);E.forEach(([a,b],e)=>{inc[a].push(e);inc[b].push(e)});const ext=[[0,1,2],[3,4,5]];
let structures=0,pinChecks=0,badChoices=0;
for(let z=0;z<81;z++){let u=z,common=[];for(let v=0;v<h;v++){common.push(inc[v][u%3]);u=Math.floor(u/3)}
 for(let b=0;b<16;b++){
  const signs=inc.map((r,v)=>{const flip=r.find(e=>e!==common[v]);return r.map(e=>e===flip&&((b>>v)&1)?0:1)});
  const paired=inc.flatMap((r,v)=>[r.map((e,i)=>[e,signs[v][i]]),r.map((e,i)=>[e,e===common[v]?signs[v][i]:1-signs[v][i]])]);
  let S=null;
  for(const e of ext[0])for(const f of ext[1])if(!S){
   const J=E.map((_,i)=>i).filter(i=>i!==e&&i!==f),deg=Array(h).fill(0);for(const i of J)for(const v of E[i])deg[v]++;
   const peeled=new Set();while(true){const v=deg.findIndex(d=>d===1);if(v<0)break;const i=J.find(i=>!peeled.has(i)&&E[i].includes(v));peeled.add(i);for(const w of E[i])deg[w]--}
   const C=J.filter(i=>!peeled.has(i));if(!C.length)throw Error("no cycle");let allDanger=true,xor=0;
   for(let v=0;v<h;v++)if(deg[v]===2){const es=C.filter(i=>E[i].includes(v));if(es.includes(common[v]))allDanger=false;else xor^=1^signs[v][inc[v].indexOf(es[0])]^signs[v][inc[v].indexOf(es[1])]}
   if(allDanger&&xor){badChoices++;continue}S=[e,f]
  }
  if(!S)throw Error("no allowed cycle");structures++;
  for(let pins=0;pins<4;pins++){let exists=false;for(let x=0;x<64;x++){if(S.some((e,i)=>((x>>e)&1)!==((pins>>i)&1)))continue;if(paired.every(row=>row.some(([e,bit])=>((x>>e)&1)===bit))){exists=true;break}}if(!exists)throw Error("allowed basis pin backfill false");pinChecks++}
 }
}
const o={structures,pinChecks,forbiddenProviderChoicesSkipped:badChoices,allPass:true};if(typeof console!=="undefined")console.log(JSON.stringify(o,null,2));o;
