'use strict';
// Identical fixed basis/census used in the preceding exchangeability replay.
// This computes support degree and certified tied affine dimension ONLY, no rechart or optimizer.
function endpointProfiles(j){
 const nrm=[...new Set(j.types.map(x=>x[0]))].map(BigInt).filter(v=>v!==0n).sort((a,b)=>a<b?-1:a>b?1:0);
 const lead=v=>v.toString(2).length-1,piv=new Map(),B=[];
 function red(v){let c=0n;while(v){const p=lead(v),z=piv.get(p);if(!z)break;v^=z[0];c^=z[1]}return[v,c]}
 for(const h of nrm){const [r,c]=red(h);if(r){piv.set(lead(r),[r,c^(1n<<BigInt(B.length))]);B.push(h)}}
 const A=new Map;for(const [H,o,m] of j.types){const h=BigInt(H);if(!h)continue;const [r,v]=red(h);if(r)throw Error('basis');A.set(v,(A.get(v)||0)-(o?-1:1)*m)}for(const [h,c]of A)if(!c)A.delete(h);
 const d=B.length,bs=B.map((_,i)=>1n<<BigInt(i)),adj=Array.from({length:d},()=>[]);
 for(let i=0;i<d;i++)for(let k=i+1;k<d;k++){
  const x=bs[i]|bs[k];let e0=true,e1=true;
  for(const [h,c]of A){const q=h&x;if(q===0n||q===x)continue;const z=A.get(h^x)||0;e0=e0&&z===c;e1=e1&&z===-c;if(!e0&&!e1)break}
  if(e0){adj[i].push([k,0]);adj[k].push([i,0])}if(e1){adj[i].push([k,1]);adj[k].push([i,1])}
 }
 const seen=new Map,groups=[],pop=v=>v.toString(2).split('1').length-1;
 for(let i=0;i<d;i++){
  if(seen.has(i))continue;seen.set(i,0);const labels=[i];let frustrated=false;
  for(let p=0;p<labels.length;p++){const u=labels[p],s=seen.get(u);for(const [v,e]of adj[u]){const t=s^e;if(!seen.has(v)){seen.set(v,t);labels.push(v)}else if(seen.get(v)!==t)frustrated=true}}
  const n=labels.length;let mask=0n;for(const l of labels)mask|=bs[l];
  const weights=new Map;for(const h of A.keys()){const k=pop(h&mask);weights.set(k,(weights.get(k)||0)+1)}
  const allowed=[...weights.keys()].sort((a,b)=>a-b);let mode='none',dim=n;
  if(allowed.every(w=>w===0)){dim=0;mode='invisible'}
  else if(frustrated||allowed.every(w=>w===0||w===n)){dim=1;mode='parity-only'}
  else if(allowed.every(w=>w<=1)){dim=1;mode='linear-count'}
  else if(allowed.every(w=>w===0||w===1||w===n-1||w===n)){dim=Math.min(n,2);mode='parity-affine'}
  groups.push({size:n,mode,dim,weights:allowed.map(w=>[w,weights.get(w)]),labels});
 }
 const hist={};for(const g of groups){const key=(g.size===1?'singleton':g.mode);hist[key]=(hist[key]||0)+1}
 return {originalRank:d,groups:hist,newRank:groups.reduce((s,g)=>s+g.dim,0),nonSingletons:groups.filter(g=>g.size>1).map(({labels,...r})=>r)};
}
if(typeof module!=='undefined')module.exports={endpointProfiles};
if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(endpointProfiles(JSON.parse(require('node:fs').readFileSync(process.argv[2],'utf8'))),null,2));
