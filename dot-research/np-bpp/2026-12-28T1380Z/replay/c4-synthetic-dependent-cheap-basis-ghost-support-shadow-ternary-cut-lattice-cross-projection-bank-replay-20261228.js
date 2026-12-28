// Pure cheap shadow finite algebra; no actual inventory.
'use strict';const assert=require('node:assert/strict');
function rank(vs){let b=[];for(let x of vs)while(x){let j=31-Math.clz32(x);if(b[j])x^=b[j];else{b[j]=x;break}}return b.filter(Boolean).length}
function shp(list,B){return rank(list.map(i=>B[i]))}
function indices(x,d){return Array.from({length:d},(_,j)=>j).filter(j=>x>>j&1)}
function tree(d){let T=[];function f(a,b,par){let v=T.length;T.push({v,par,kids:[],S:0});if(a===b)T[v].S=1<<a;else{T[v].kids=[f(a,b-1,v),f(b,b,v)];T[v].S=T[T[v].kids[0]].S|T[T[v].kids[1]].S}return v}f(0,d-1,-1);return T}
function below(T,v,w){while(v>=0&&v!==w)v=T[v].par;return v===w}
let out=[];
for(const F of [{B:[1,2,3,4],E:[[1,2],[3,12],[6],[5,10],[9],[8]],a:2,p:[4,2,1,3,1,2]},
                 {B:[1,2,3,4,5],E:[[1,3],[4,16],[6,24],[10],[17],[5],[2,8]],a:3,p:[2,4,1,0,3,2,1]}]){
 let {B,E,a,p}=F,d=B.length,m=E.length,M=(1<<d)-1,all=rank(B),C=E.map(e=>e.reduce((x,y)=>x|y,0)),T=tree(d),min=[];
 let scores=0,pairchecks=0,extChecks=0;
 for(let S=0;S<=M;S++){
  let best=Infinity,lo=null,hi=null;
  const val=u=>{let L=S,R=M^S,c=0;u.forEach((v,i)=>{if(v===2)L|=C[i];else if(v===0)R|=C[i];else c+=p[i]});return a*(shp(indices(L,d),B)+shp(indices(R,d),B)-all)+c;};
  for(let z=0;z<3**m;z++){let n=z,u=[];for(let i=0;i<m;i++){let r=n%3;n=(n-r)/3;u.push(r)}let v=val(u);scores++;if(v<best){best=v;lo=u.slice();hi=u.slice()}else if(v===best){lo=lo.map((x,i)=>Math.min(x,u[i]));hi=hi.map((x,i)=>Math.max(x,u[i]));}}
  assert.equal(val(lo),best);assert.equal(val(hi),best);extChecks+=2;min.push({best,lo,hi});
 }
 for(let x=0;x<=M;x++)for(let y=0;y<=M;y++){
  assert(min[x].best+min[y].best>=min[x&y].best+min[x|y].best);pairchecks++;
  if((x&y)===x)assert(min[x].lo.every((v,i)=>v<=min[y].lo[i]));
  if(!(x&y))assert(min[x].lo.every((v,i)=>v+min[y].lo[i]<=2));
 }
 let P=new Set(),placement=[];
 for(let v of T)if(v.par>=0)min[v.S].lo.forEach((x,i)=>{if(x===1)P.add(i)});
 for(let i=0;i<m;i++){if(P.has(i)){placement.push(-1);continue}let v=0;while(true){let k=T[v].kids.filter(j=>min[T[j].S].lo[i]===2);assert(k.length<=1);if(!k.length)break;v=k[0]}placement.push(v)}
 let cutchecks=0,maxShadow=0,maxBank=0,maxExp=0;
 for(let v of T)if(v.par>=0){let S=v.S,L=S,R=M^S,H=0,EL=[],ER=[];
  E.forEach((e,i)=>{if(P.has(i))return;let l=below(T,placement[i],v.v);assert.equal(min[S].lo[i],l?2:0);if(l){L|=C[i];H|=C[i]&(M^S);EL.push(...e.map(x=>x&(M^S)))}else{R|=C[i];H|=C[i]&S;ER.push(...e.map(x=>x&S))}});
  let w=shp(indices(L,d),B)+shp(indices(R,d),B)-all,h=shp(indices(H,d),B),exp=rank(EL)+rank(ER);
  assert(h<=w);assert(a*w<=min[S].best);assert.equal(rank([...EL,...ER,...indices(H,d).map(j=>1<<j)]),indices(H,d).length);
  maxShadow=Math.max(maxShadow,w);maxBank=Math.max(maxBank,h);maxExp=Math.max(maxExp,exp);cutchecks+=3;
 }
 out.push({d,dc:all,m,scores,pairchecks,extChecks,paid:[...P],cutchecks,maxShadow,maxBank,maxExp});
}
console.log(JSON.stringify(out));
