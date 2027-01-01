
"use strict";
function make(bits){
 const old=[{name:"u",p:[{x:4,y:0},{x:0,y:1}],side:"seam"},{name:"v",p:[{x:0,y:0},{x:4,y:1}],side:"seam"}];
 for(let i=0;i<4;i++){let x=(i<2?0:4)+(i%2?3:1), a={x,y:0},b={x:(i<2?4:12)-x,y:1},s=bits>>i&1;
  old.push({name:"abcd"[i],p:s?[b,a]:[a,b],side:i<2?"L":"R"})
 }
 const shift=(a,k)=>({x:a.x+8*k,y:a.y}),tau=a=>({x:4-a.x,y:a.y^1}),eq=(a,b)=>a.x===b.x&&a.y===b.y;
 const E=[],idx=new Map;
 for(let a=0;a<6;a++)for(let b=a+1;b<6;b++){
  let ranges, U=old[a],V=old[b],s=U.p[0],t=V.p[1];
  if(a<2||b<2)ranges=[-1,0,1].filter(k=>Math.abs(s.x-shift(t,k).x)<4||(a===0&&b===1&&s.x===shift(t,k).x));
  else if(U.side===V.side)ranges=[0];else ranges=[-1,0];
  if(a===0&&b===1)ranges=ranges.filter(k=>eq(s,{x:shift(t,k).x,y:s.y}));
  if(ranges.length!==(a>=2&&b>=2&&U.side!==V.side?2:1))throw Error("domain");
  let opts=ranges.map((k,j)=>{
   let x=shift(t,k),sr=tau(x),tr=tau(s),d=(V.p[0].x-sr.x)/8;
   if(!Number.isInteger(d)||!eq(shift(sr,d),V.p[0]))throw Error("reverse");
   return [{a,b,s,t:x},{a:b,b:a,s:V.p[0],t:shift(tr,d)}]
  });
  idx.set(a+","+b,E.length);E.push({a,b,opts})
 }
 function alt(A,B){
  let P=[A.s,A.t,B.s,B.t];
  if(P.some((v,i)=>P.some((w,j)=>j>i&&eq(v,w))))return false;
  let order=[0,1,2,3].sort((i,j)=>P[i].y-P[j].y||(P[i].y?P[j].x-P[i].x:P[i].x-P[j].x));
  return ((order[0]<2)!==(order[1]<2))&&((order[0]<2)===(order[2]<2))
 }
 function need(a,b,s,t){
  if(a===b)return null;
  let i=idx.get(Math.min(a,b)+","+Math.max(a,b)),z=E[i],k=z.opts.findIndex(O=>{
   let f=O[a===z.a?0:1],d=(s.x-f.s.x)/8;
   return Number.isInteger(d)&&eq(shift(f.s,d),s)&&eq(shift(f.t,d),t)
  });
  return k<0?null:[i,k];
 }
 let cache=new Map;
 function effect(i,x,j,y){
  if(i>j)return effect(j,y,i,x);
  let ky=[i,x,j,y].join(",");
  if(cache.has(ky))return cache.get(ky);
  const Q=[],force=new Map([[i,x],[j,y]]);
  let ok=true;
  for(let A of E[i].opts[x])for(let B0 of E[j].opts[y])for(let d=-2;d<=2;d++){
   let B={...B0,s:shift(B0.s,d),t:shift(B0.t,d)};
   if(!alt(A,B))continue;
   for(let n of [need(A.a,B.b,A.s,B.t),need(B.a,A.b,B.s,A.t)]){
    if(!n){ok=false;continue}
    let [v,k]=n;
    if(force.has(v)&&force.get(v)!==k){ok=false;continue}
    force.set(v,k);Q.push(n)
   }
  }
  const res=ok?[...force]:null;
  cache.set(ky,res);return res
 }
 return{old,E,idx,effect,alt,need};
}
function closure(A,seed){
 let {E,effect}=A,visited=0,bad=null;
 function rec(sel){
  visited++;if(visited>100000)throw Error("cap");
  const S=[...sel],need=new Map;
  for(let [i,x]of S)for(let [j,y]of S)if(i<=j){
   let P=effect(i,x,j,y);if(!P)return null;
   for(let [k,z]of P){
    let exact=i===j||E[i].opts.length===1||E[j].opts.length===1||E[k].opts.length===1||k===i||k===j;
    if(sel.has(k)){if(exact&&sel.get(k)!==z)return null;continue}
    let old=need.get(k);if(exact){if(old!==undefined&&old!==-1&&old!==z)return null;need.set(k,z)}else if(old===undefined)need.set(k,-1)
   }
  }
  if(!need.size)return sel;
  let [k,z]=[...need].sort((a,b)=>Number(a[1]<0)-Number(b[1]<0))[0];
  for(let x=0;x<E[k].opts.length;x++)if(z<0||x===z){let B=new Map(sel);B.set(k,x);let r=rec(B);if(r)return r}
  return null
 }
 return {sol:rec(new Map(seed)),visited}
}
function weakCheck(A,S){
 const {E,effect}=A;
 for(let [i,x]of S)for(let [j,y]of S)if(i<=j){
  let P=effect(i,x,j,y);if(!P)return false;
  for(let [k,z]of P){
   if(!S.has(k))return false;
   let exact=i===j||E[i].opts.length===1||E[j].opts.length===1||E[k].opts.length===1||k===i||k===j;
   if(exact&&S.get(k)!==z)return false
  }
 }return true
}
function brute(A,seed){
 let sel=new Map(seed),rest=A.E.map((_,i)=>i).filter(i=>!sel.has(i)),visits=0,yes=0;
 function rec(j){
  if(j===rest.length){visits++;if(weakCheck(A,sel))yes++;return}
  let i=rest[j];rec(j+1);
  for(let x=0;x<A.E[i].opts.length;x++){sel.set(i,x);rec(j+1)}
  sel.delete(i)
 }rec(0);return {visits,yes}
}
function run(){
 let stats={types:0,pairs:0,valid:0,tern:0,seeds:0,weak:0,visits:0,bruteAssignments:0,bruteWeak:0},perType=[],examples=[];
 for(let s=0;s<16;s++){
  const A=make(s),{E,idx,effect}=A;stats.types++;
  let T={s,valid:0,seeds:0,closureVisits:0,bruteAssignments:0};
  for(let i=0;i<E.length;i++)if(E[i].opts.length===2)for(let j=i+1;j<E.length;j++)if(E[j].opts.length===2)for(let x=0;x<2;x++)for(let y=0;y<2;y++){
   stats.pairs++;let P=effect(i,x,j,y);if(!P)continue;stats.valid++;T.valid++;
   for(let [k,z]of P)if(k!==i&&k!==j&&E[k].opts.length===2){
    stats.tern++;
    let seed=[[0,0],[i,x],[j,y],[k,z^1]],r=closure(A,seed),B=brute(A,seed);
    T.seeds++;T.closureVisits+=r.visited;T.bruteAssignments+=B.visits;
    stats.seeds++;stats.visits+=r.visited;stats.bruteAssignments+=B.visits;stats.bruteWeak+=B.yes;
    if(r.sol){stats.weak++;let H=[...r.sol].map(([i,x])=>[E[i].a,E[i].b,x]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);if(examples.length<10)examples.push({s,H,seed,i,x,j,y,k,z,P})}
    if(!!r.sol!==(B.yes>0))throw Error("closure and independent brute disagreement");
   }
  }perType.push(T)
 }
 return {stats,perType,examples}
}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(run()));
module.exports={run,make,closure,weakCheck,brute};
