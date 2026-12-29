"use strict";
const ck=(x,m)=>{if(!x)throw Error(m);};
let stats={leafTreeContractions:0,leafColorBlocks:0,commonBoundaryCases:0,commonGapTransitionChecks:0,outsiderRotationCases:0,saturatedOutsiderLocalCases:0,saturatedDifferentSectorCases:0,saturatedEqualSectorCases:0,nestedSectorCases:0,hexAuxCoverCases:0,hexBoundChecks:0,threeHubArithmeticChecks:0};
let rng=123456789;function rnd(n){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng%n;}
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
for(let k=2;k<=18;k++)for(let rep=0;rep<16;rep++){
 let extra=1+rnd(6),N=k+extra,rot=Array.from({length:N},()=>[]),live=new Set([...Array(N).keys()]);
 const e=(a,b)=>{rot[a].push(b);rot[b].push(a);};
 for(let i=k+1;i<N;i++)e(i,k+rnd(i-k));
 for(let i=0;i<k;i++){e(i,k+rnd(extra));for(let j=0;j<1+rnd(5);j++)rot[i].push("s"+i+":"+j);}
 for(let l of rot)shuffle(l);
 while(live.size>1){
  let es=[];for(let u of live)for(let v of rot[u])if(typeof v==="number"&&live.has(v)&&u<v)es.push([u,v]);
  let[u,v]=es[rnd(es.length)];let a=rot[u],b=rot[v],i=a.indexOf(v),j=b.indexOf(u);
  let cut=(a,i)=>a.slice(i+1).concat(a.slice(0,i));
  rot[u]=cut(a,i).concat(cut(b,j));for(let z of live)if(z!==u&&z!==v)rot[z]=rot[z].map(y=>y===v?u:y);live.delete(v);stats.leafTreeContractions++;
 }
 let l=rot[[...live][0]].map(x=>Number(x.slice(1).split(":")[0])),trans=0;
 for(let i=0;i<l.length;i++)if(l[i]!==l[(i+1)%l.length])trans++;
 ck(new Set(l).size===k&&trans===k,"leaf color contiguous");stats.leafColorBlocks+=k;
}
function pop(x){let n=0;for(;x;x&=x-1)n++;return n;}
function cycColors(m,cb){
 cb(Array(m).fill(0),1);
 for(let mask=1;mask<1<<m;mask++){
  let k=pop(mask);if(k<2)continue;
  let start=0;while(!(mask>>start&1))start++;
  let a=Array(m),c=0; // cut on edge j->j+1; begin after cut
  for(let z=0;z<m;z++){let i=(start+1+z)%m;a[i]=c;if(mask>>i&1)c++;}
  ck(c===k,"block count");cb(a,k);
 }
}
for(let n=3;n<=8;n++)for(let mask=1;mask<1<<n;mask++){
 let B=[...Array(n).keys()].filter(i=>mask>>i&1);if(B.length<2)continue;
 cycColors(B.length,(c,k)=>{
  let avail=0;for(let i=0;i<B.length;i++)if(c[i]!==c[(i+1)%B.length]&&((B[(i+1)%B.length]-B[i]+n)%n===1))avail++;
  ck(avail<=k,"common gap budget");stats.commonBoundaryCases++;stats.commonGapTransitionChecks+=avail;
 });
 for(let s=0;s<B.length;s++)cycColors(B.length+1,(C,k)=>{
  let ix=s+1,xColor=C[ix],c=C.filter((_,i)=>i!==ix),m=B.length;
  let avail=0;for(let i=0;i<m;i++)if(c[i]!==c[(i+1)%m]&&((B[(i+1)%m]-B[i]+n)%n===1))avail++;
  ck(avail<=k,"outsider gap budget");stats.outsiderRotationCases++;
  if(avail!==k)return;
  stats.saturatedOutsiderLocalCases++;ck(c.includes(xColor),"unique x color saturation");
  if(c[s]!==c[(s+1)%m]){ck((B[(s+1)%m]-B[s]+n)%n===1,"nonempty diff sector");ck(xColor===c[s]||xColor===c[(s+1)%m],"x differing both");stats.saturatedDifferentSectorCases++;}
  else {ck(xColor===c[s],"same endpoint sector x");stats.saturatedEqualSectorCases++;}
 });
}
for(let len=2;len<=12;len++)for(let mask=1;mask<1<<len;mask+=2){let B=[...Array(len).keys()].filter(x=>mask>>x&1);if(B.length<2)continue;for(let s=0;s<B.length;s++){let a=B[s],b=B[(s+1)%B.length];if(a===0||b===0)continue;ck(a<b&&a>0&&b<len,"strict subarc");stats.nestedSectorCases++;}}
const pairs=[[0,1],[1,2],[0,2]],hubs=[];
for(let v=0;v<64;v++){let a=[v&3,(v>>2)&3,(v>>4)&3],colors=new Set(a.filter(x=>x));if(colors.size<2)continue;let cover=0;for(let i=0;i<3;i++){let[p,q]=pairs[i];if(a[p]&&a[q]&&a[p]!==a[q])cover|=1<<i;}if(cover)hubs.push({cover,k:colors.size});}
for(let miss=0;miss<8;miss++){let dp=Array(8).fill(999);dp[0]=0;for(let z=0;z<3;z++)for(let i=0;i<8;i++)for(let h of hubs)dp[i|h.cover]=Math.min(dp[i|h.cover],dp[i]+h.k);
 let best=Math.min(...dp.filter((_,i)=>(i&miss)===miss));let T=3-pop(miss);ck(T+best>=3,"hex transition plus colors");stats.hexAuxCoverCases++;}
for(let d=0;d<=2;d++){ck(6>=d+3,"outer hex sum");stats.hexBoundChecks++;for(let L=0;L<=50;L++)for(let T=0;T<=12;T++)for(let Ch=0;Ch<=12;Ch++)if(T+Ch>=6){ck(L+d+3-T<=2*L+Ch,"three main accounting");stats.threeHubArithmeticChecks++;}}
console.log(JSON.stringify(stats,null,2));