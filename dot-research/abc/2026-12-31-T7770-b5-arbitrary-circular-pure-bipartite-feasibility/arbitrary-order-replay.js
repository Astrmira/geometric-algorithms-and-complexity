'use strict';
const ck=(b,s)=>{if(!b)throw Error(s||'assert')};
function frac(n,d=1n){if(d<0){n=-n;d=-d}let a=n<0?-n:n,b=d;while(b){let c=a%b;a=b;b=c}return [n/a,d/a]}
function add(a,b){return frac(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function sub(a,b){return frac(a[0]*b[1]-b[0]*a[1],a[1]*b[1])}
function mul(a,b){return frac(a[0]*b[0],a[1]*b[1])}
function cmp(a,b){let d=a[0]*b[1]-b[0]*a[1];return d<0n?-1:d>0n?1:0}
const fmt=a=>a.join('/');
let rng=0x849f135e;function rnd(n){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng%n}
const cross=(a,b,c,d)=>a!==c&&a!==d&&b!==c&&b!==d&&((Math.min(a,b)<c&&c<Math.max(a,b))!==(Math.min(a,b)<d&&d<Math.max(a,b)));
function prepare(n){
 for(let trial=0;;trial++){
  let tt=[BigInt(1+rnd(20))];for(let i=1;i<2*n+1;i++)tt.push(tt.at(-1)+BigInt(1+rnd(100)));
  let t=Array.from({length:n},(_,i)=>tt[2*i]),pts=new Map,C=new Map,success=true;
  for(let a=0;a<n;a++)for(let c=a+1;c<n;c++)for(let b=c+1;b<n;b++)for(let d=b+1;d<n;d++){
   let x=frac(t[a]*t[b]-t[c]*t[d],t[a]+t[b]-t[c]-t[d]),y=sub(mul(frac(t[a]+t[b]),x),frac(t[a]*t[b])),key=fmt(x)+':'+fmt(y);
   if(pts.has(key)){success=false;break}let p={x,y,id:n+pts.size};pts.set(key,p);C.set([a,c,b,d].join(','),p);
  }
  if(success){let byid=new Map([...pts.values()].map(x=>[x.id,x]));return {t,tt,C,byid,trial}}
 }
}
function cp(M,a,b,c,d){let [w,x,y,z]=[a,b,c,d].sort((u,v)=>u-v);let p=M.C.get([w,x,y,z].join(','));ck(p);return p}
function check(n,col,mask,M,forcePhysical){
 let A=[],B=[];for(let i=0;i<n;i++)(col>>i&1?A:B).push(i);let E=[];for(let a of A)for(let b of B)E.push([a,b]);const lk=new Map(E.map(([a,b],i)=>[a+','+b,i]));
 let P=E.filter((_,i)=>mask>>i&1),C=[];
 for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){let [a,b]=P[i],[c,d]=P[j];if(!cross(a,b,c,d))continue;
  if(!(mask>>lk.get(a+','+d)&1)||!(mask>>lk.get(c+','+b)&1))return null;let p=cp(M,a,b,c,d);C.push([i,j,p])}
 let list=P.map(a=>[]),coords=new Map;for(let [i,j,p]of C){list[i].push(p);list[j].push(p);coords.set(p.id,p)}
 let Out=new Map,dirs=[],base=node=>{let q=Out.get(node);if(!q){q=[];Out.set(node,q)}return q};
 function edge(a,b){base(a).push(b);dirs.push([a,b])}
 let dummy=0;
 for(let i=0;i<P.length;i++){let [a,b]=P[i],L=list[i];
   if(!L.length){let p={id:n+M.byid.size+(dummy++),x:frac(M.t[a]+M.t[b],2n),y:frac(M.t[a]*M.t[a]+M.t[b]*M.t[b],2n)};coords.set(p.id,p);L.push(p)}
   L.sort((x,y)=>cmp(x.x,y.x)*Math.sign(b-a));let Q=[a,...L.map(p=>p.id),b];for(let j=1;j<Q.length;j++)edge(Q[j-1],Q[j]);
 }
 let reach=0;for(let a of A){let S=new Set([a]),Q=[a];for(let i=0;i<Q.length;i++)for(let b of base(Q[i]))if(!S.has(b)){S.add(b);Q.push(b)}for(let b of B){ck(S.has(b)===Boolean(mask>>lk.get(a+','+b)&1),'leak');reach+=+S.has(b)}}
 let physical=forcePhysical||((mask*7+col*13+n)%19===0);
 if(!physical)return {reach,hidden:coords.size,darts:0,physical:0};
 for(let i=0;i<n;i++)coords.set(i,{x:frac(M.t[i]),y:frac(M.t[i]*M.t[i])});
 let bd=[],next=2*n+M.byid.size+P.length+10;for(let i=0;i<M.tt.length;i++){if((i&1)===0&&i<2*n){bd.push(i/2);continue}let t=M.tt[i],v=next++;coords.set(v,{x:frac(t),y:frac(t*t)});bd.push(v)}
 let D=new Map,neigh=new Map;const key=(a,b)=>a<b?a+','+b:b+','+a;
 function addEdge(a,b,dir){let K=key(a,b);ck(!D.has(K));D.set(K,dir?[a,b]:null);if(!neigh.has(a))neigh.set(a,[]);if(!neigh.has(b))neigh.set(b,[]);neigh.get(a).push(b);neigh.get(b).push(a)}
 for(let [a,b]of dirs)addEdge(a,b,true);for(let i=0;i<bd.length;i++)addEdge(bd[i],bd[(i+1)%bd.length],false);
 let H=new Set([...coords.keys()].filter(x=>!bd.includes(x))),rot={};
 function vec(v,w){let a=coords.get(v),b=coords.get(w);return [sub(b.x,a.x),sub(b.y,a.y)]}
 const half=p=>cmp(p[1],frac(0n))>0||cmp(p[1],frac(0n))===0&&cmp(p[0],frac(0n))>=0?0:1;
 function angle(p,q){if(half(p)!==half(q))return half(p)-half(q);let z=cmp(mul(p[0],q[1]),mul(p[1],q[0]));ck(z!==0,'collinear');return -z}
 const pole=(v,w)=>H.has(v)?(D.get(key(v,w))[1]===v?'h'+v+'N':'h'+v+'P'):'v'+v;
 for(let [v,N]of neigh){N.sort((a,b)=>angle(vec(v,a),vec(v,b)));if(!H.has(v)){rot['v'+v]=N.map(w=>pole(w,v));continue}
   let inb=w=>D.get(key(v,w))[1]===v,start=N.findIndex((w,i)=>inb(w)&&!inb(N[(i+N.length-1)%N.length]));ck(start>=0);
   let L=N.slice(start).concat(N.slice(0,start)),I=L.filter(inb),O=L.filter(w=>!inb(w));ck(I.length&&O.length&&L.join()===I.concat(O).join());
   rot['h'+v+'N']=I.map(w=>pole(w,v)).concat('h'+v+'P');rot['h'+v+'P']=O.map(w=>pole(w,v)).concat('h'+v+'N');
 }
 let used=new Set,F=[],darts=0;for(let v of Object.keys(rot))for(let w of rot[v]){darts++;ck(rot[w].includes(v));let s=v+'>'+w;if(used.has(s))continue;let a=v,b=w,f=[];do{let z=a+'>'+b;ck(!used.has(z));used.add(z);f.push(a);let L=rot[b],q=L[(L.indexOf(a)+1)%L.length];a=b;b=q}while(a+'>'+b!==s);F.push(f)}
 ck(Object.keys(rot).length-darts/2+F.length===2,'euler');ck(F.some(f=>f.length===bd.length&&f.every(v=>bd.includes(+v.slice(1)))),'boundary');
 return {reach,hidden:H.size,darts,physical:1};
}
let stats={orders:0,checked:0,closed:0,failed:0,physical:0,darts:0,reaches:0,hidden:0,maxTrials:0,large:0};
function canon(n,k){let M=(1<<n)-1,a=k;for(let i=0;i<n;i++){a=Math.min(a,k);k=((k<<1)&M)|(k>>(n-1))}return a}
for(let n=3;n<=8;n++){let M=prepare(n);stats.maxTrials=Math.max(stats.maxTrials,M.trial);
 for(let col=1;col<(1<<n)-1;col++){let x=canon(n,col),y=canon(n,((1<<n)-1)^col);if(x!==col||y<x)continue;stats.orders++;
  let m=col.toString(2).replace(/0/g,'').length;for(let mask=0;mask<2**(m*(n-m));mask++){stats.checked++;let q=check(n,col,mask,M,n<=5);if(!q){stats.failed++;continue}stats.closed++;for(let k of ['physical','darts','reach','hidden'])stats[k==='reach'?'reaches':k]+=q[k]}}
}
console.log(JSON.stringify(stats));