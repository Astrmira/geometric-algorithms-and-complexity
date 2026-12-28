// Pure star coverage Helly elimination + owner gate cover.
// No actual physical stock. Uses exact previously verified pure GF3 coverage masks.
'use strict';const assert=require('node:assert/strict');
const m=3, prices=[2,3,5], menus0=[[42,9,24],[33,42,36],[18,6,42]];
const V=15; // bitset of four tree vertices: root0, leaves1,2,3.
const sides=(e,which)=>which===0?1<<(e+1):V^(1<<(e+1));
function req(i,e,side){return 2*i+side}
function ownerClauses(i){let forced=[];for(let e=0;e<3;e++)for(let f=0;f<2;f++)forced.push({e,j:req(i,e,f),allowed:sides(e,1-f)});
 let C=[];for(let a=0;a<forced.length;a++)for(let b=a+1;b<forced.length;b++)if(!(forced[a].allowed&forced[b].allowed))C.push([forced[a],forced[b]]);return C}
const C=Array.from({length:m},(_,i)=>ownerClauses(i));
function goodBankOwner(i,B){return [0,1,2,3].some(v=>B.every((M,e)=>(M>>req(i,e,v===e+1?0:1))&1))}
function clauseOK(c,B,H=0){return c.some(x=>(B[x.e]>>x.j)&1 || (H>>x.e&1)&&x.j%2===1)}
let controls=[];
for(let menus of [menus0,[[9,24],menus0[1],menus0[2]],[[9], [33,36], [18,6]]]){
 let bankComb=0,heliChecks=0,gateChecks=0,paidOpt=Infinity,gateOpt=Infinity,gateActualPaid=Infinity,sol=null;
 for(let a of menus[0])for(let b of menus[1])for(let c of menus[2]){
  let B=[a,b,c],actual=0,gate=0,actualPaid=0,choices=[];bankComb++;
  for(let i=0;i<m;i++){
   let yes=goodBankOwner(i,B);assert.equal(yes,C[i].every(cl=>clauseOK(cl,B)));heliChecks++;if(!yes)actual+=prices[i];
   let min=Infinity,hbest=0;
   for(let H=0;H<8;H++){if(C[i].every(cl=>clauseOK(cl,B,H))){let cost=0;for(let e=0;e<3;e++)if(H>>e&1)cost+=prices[i];if(cost<min){min=cost;hbest=H}}gateChecks++}
   assert(min<=3*prices[i]);assert.equal(min===0,yes);gate+=min;if(hbest)actualPaid+=prices[i];choices.push(hbest);
  }
  if(actual<paidOpt)paidOpt=actual;
  if(gate<gateOpt){gateOpt=gate;gateActualPaid=actualPaid;sol={B,choices}}
 }
 assert(gateActualPaid<=gateOpt&&gateOpt<=3*paidOpt);controls.push({menus,bankComb,heliChecks,gateChecks,paidOpt,gateOpt,gateActualPaid,sol});
}
// Binary phase tests independent of coverage assertions: pick two masks each and compare explicit forced-half-tree pair test.
let phaseChecks=0;
for(let p0=0;p0<3;p0++)for(let p1=0;p1<3;p1++)for(let p2=0;p2<3;p2++){
 let mm=[p0,p1,p2].map((z,e)=>menus0[e].filter((x,j)=>j!==z));
 for(let b=0;b<8;b++){let B=mm.map((A,e)=>A[b>>e&1]);for(let i=0;i<m;i++){assert.equal(goodBankOwner(i,B),C[i].every(c=>clauseOK(c,B)));phaseChecks++}}
}
console.log(JSON.stringify({clauses:C.map(c=>c.length),cover:3,controls,phaseChecks}));
