// Fixed analytic actual request control; no random search. NodeJS standalone.
const result=(()=>{"use strict";
const assert=(p,m)=>{if(!p)throw Error(m)};
// Active gadgets have z_i on one shared actual bad row, t_i on own bad row.
// Each has one old coherent provider, exact raw gain b_i*(-1)+rZi+rTi.
function inspect(k){
 const V=5*k,feasible=[],amofeas=[],zidx=i=>i,tidx=i=>k+i,bidx=i=>2*k+i,rzidx=i=>3*k+i,rtidx=i=>4*k+i;
 const bit=(mask,i)=>(mask>>i)&1;
 for(let mask=0;mask<(1<<V);mask++){
  let hard=true,gain=0,nz=0;
  for(let i=0;i<k;i++){
   const z=bit(mask,zidx(i)),t=bit(mask,tidx(i)),b=bit(mask,bidx(i)),rz=bit(mask,rzidx(i)),rt=bit(mask,rtidx(i));
   hard &&= rz<=z&&rz<=b&&rt<=t&&rt<=b;
   gain+=rz+rt-b;nz+=z;
  }
  if(hard){feasible.push([mask,gain]);if(nz<=1)amofeas.push([mask,gain]);}
 }
 const A=9+Math.max(...feasible.map(x=>x[1])),K=9+Math.max(...amofeas.map(x=>x[1]));
 const U=amofeas.filter(x=>9+x[1]===K).map(x=>x[0]),setU=new Set(U);
 const patterns=[];for(let p=-1;p<k;p++){
  const rows=amofeas.filter(([m])=>Array.from({length:k},(_,i)=>bit(m,i)===Number(i===p)).every(Boolean));
  const best=9+Math.max(...rows.map(x=>x[1]));patterns.push(A-best);
 }
 const missing=[];
 for(let i=0;i<V;i++)for(let s=0;s<2;s++)if(!U.some(m=>bit(m,i)===s))missing.push([i,s,i,s]);
 for(let i=0;i<V;i++)for(let j=i+1;j<V;j++)for(let s=0;s<2;s++)for(let t=0;t<2;t++){
  if(!U.some(m=>bit(m,i)===s&&bit(m,j)===t))missing.push([i,s,j,t]);
 }
 let Q=0,extra=0,firstExtra=null;
 for(let m=0;m<(1<<V);m++){
  const good=missing.every(([i,s,j,t])=>bit(m,i)!==s||bit(m,j)!==t);
  if(good){Q++;if(!setU.has(m)){extra++;if(firstExtra===null)firstExtra=m}}
 }
 const oblig=U.every(m=>Array.from({length:k},(_,i)=>bit(m,i)<=bit(m,k+i)).every(Boolean));
 const nzNo=U.filter(m=>Array.from({length:k},(_,i)=>bit(m,i)).every(x=>!x)).length;
 assert(oblig&&nzNo===0,"all optimum z implies t and nonempty");
 const med=U.reduce((best,m)=>Math.max(best,m),0);
 return {k,vertices:V,allBitWords:1<<V,hardFeasible:feasible.length,AMOFeasible:amofeas.length,A,K,minDebit:A-K,patternDebits:patterns,optimumFaceUnionSize:U.length,pairProjectionSize:Q,binaryProjectionExtra:extra,firstExtra,common_z_implies_t:oblig,optimumEmptyB:nzNo}
}
const two=inspect(2),three=inspect(3);assert(two.A===11&&two.K===10&&two.binaryProjectionExtra===0,"two exact bijunctive");assert(three.A===12&&three.K===10&&three.binaryProjectionExtra>0,"three not bijunctive");return {two,three}
})();
console.log(JSON.stringify(result,null,2));
