"use strict";
function realizeAll(n,pairs){
 const mask=I=>I.reduce((m,i)=>m|1<<i,0),ids=m=>Array.from({length:n},(_,i)=>i).filter(i=>m&(1<<i)),ok=(b,m)=>{if(!b)throw Error(m)},rot=(m,k)=>{let z=0;for(let i of ids(m))z|=1<<((i+k)%n);return z},linear=m=>{let I=ids(m);return I.length===4&&I.every((x,i)=>x===I[0]+i)?I[0]:-1};
 function comb(k){let R=[];function f(s,a){if(a.length===k){R.push(a);return}for(let i=s;i<n;i++)f(i+1,[...a,i]);}f(0,[]);return R;}
 const det=R=>R.length===1?R[0][0]:R[0].reduce((z,x,j)=>z+(j&1?-1n:1n)*x*det(R.slice(1).map(r=>r.filter((_,k)=>k!==j))),0n);
 let results=[];for(let [Q,R] of pairs){
  let template=null;
  for(let k=0;k<n&&!template;k++){
   let a=rot(Q,k),b=rot(R,k),s=linear(a),t=linear(b);
   if(s>=0&&t>=0){if(s>t)[s,t]=[t,s];if(t-s>=2)template={k,type:t-s>=4?"disjoint":t-s===2?"overlap2":"overlap1",s,t};continue;}
   if(s<0&&t<0)continue;let w=s>=0?s:t,bad=s>=0?b:a;
   if(w+4<n&&bad===mask([w,w+1,w+2,w+4]))template={k,type:"nearRight",s:w};
   if(w>=1&&bad===mask([w-1,w+1,w+2,w+3]))template={k,type:"nearLeft",s:w};
  }
  ok(!!template,"no template "+Q+" "+R);
  let {k,type,s,t}=template,gaps=new Set,shift=new Map,cluster=(a,b)=>{for(let j=a+1;j<=b;j++)gaps.add(j)};
  if(type==="disjoint"){cluster(s,s+3);cluster(t,t+3);shift.set(s,7n);shift.set(t,7n);}
  else if(type==="overlap2"||type==="overlap1"){cluster(s,t+3);shift.set(s,7n);shift.set(t+3,-7n);}
  else if(type==="nearRight"){cluster(s,s+4);shift.set(s,9n);}
  else {cluster(s-1,s+3);shift.set(s+3,-9n);}
  let T=[1n];for(let i=1;i<n;i++)T.push(T.at(-1)+(gaps.has(i)?1n:10n));
  let P=T.map((x,i)=>[1n,x,x*x,x**3n+(shift.get(i)||0n)]);
  if(k){let cut=T[k-1]+T[k];P=P.map(([one,x,y,z])=>{let d=2n*x-cut,zs=d>0n?1n:-1n;return [d*zs,2n*zs,2n*y*zs,2n*z*zs];});P=P.slice(k).concat(P.slice(0,k));}
  let common=0,signs=new Map;for(let I of comb(4)){let d=det(I.map(i=>P[i]));ok(d!==0n,"degenerate realized matrix");let m=mask(I),z=d>0n?1:-1;signs.set(m,z);if(m!==Q&&m!==R){if(!common)common=z;else ok(common===z,"other flip");}}
  ok(signs.get(Q)===-common&&signs.get(R)===-common,"target pair not flipped");
  results.push({Q,R,...template,parameters:T.map(String),homogeneous:P.map(p=>p.map(String)),commonSign:common});
 }
 return results;
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs"),S=JSON.parse(fs.readFileSync(process.argv[2]||"pairs.json","utf8"));console.log(JSON.stringify(realizeAll(S.n,S.pairs),null,2));}
