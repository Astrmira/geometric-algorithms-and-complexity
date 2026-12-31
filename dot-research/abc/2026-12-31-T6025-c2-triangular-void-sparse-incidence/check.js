"use strict";
const assert=(x,msg="assertion failed")=>{if(!x)throw Error(msg)};
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a}
function Q(n,d=1n){n=BigInt(n);d=BigInt(d);assert(d!=0n);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const add=(x,y)=>Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),sub=(x,y)=>Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1]),mul=(x,y)=>Q(x[0]*y[0],x[1]*y[1]),sq=x=>mul(x,x),cmp=(x,y)=>{let t=x[0]*y[1]-y[0]*x[1];return t<0n?-1:t>0n?1:0};
function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}
function str(x){return x[0]+"/"+x[1]}
let out={abstract:{},physical:{},randomTail:{},denseCounterexamples:[]};
function perms(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p]))}
function cell(i,j,n){return i*n+j}
function coords(v,n){return [Math.floor(v/n),v%n]}
function omega(m,n,S){let best=[];
function rec(seq,R,C){if(seq.length>best.length)best=seq.slice();if(seq.length+Math.min(m-R.size,n-C.size)<=best.length)return;
for(let i=0;i<m;i++){if(R.has(i))continue;
for(let j=0;j<n;j++){if(C.has(j)||!S.has(cell(i,j,n)))continue;if(seq.some(v=>S.has(cell(i,v%n,n))))continue;
R.add(i);C.add(j);seq.push(cell(i,j,n));rec(seq,R,C);seq.pop();R.delete(i);C.delete(j)}}}
rec([],new Set(),new Set());return best}
function fiberEdges(A,n){let L=[...A],G=[];for(let a=0;a<L.length;a++)for(let b=a+1;b<L.length;b++){let x=coords(L[a],n),y=coords(L[b],n);if(x[0]===y[0]||x[1]===y[1])G.push([L[a],L[b]])}return G}
function comps(A,E){let p=new Map([...A].map(x=>[x,x]));function find(v){while(p.get(v)!==v)v=p.get(v);return v}
for(let [a,b] of E)if(A.has(a)&&A.has(b)){p.set(find(a),find(b))}
let groups=new Map();for(let a of A){let key=find(a);if(!groups.has(key))groups.set(key,[]);groups.get(key).push(a)}
return [...groups.values()]}
function rank2(m,n,S){let a=Array.from({length:m},(_,i)=>Array.from({length:n},(_,j)=>+S.has(cell(i,j,n)))),r=0;
for(let j=0;j<n&&r<m;j++){let z=a.findIndex((v,i)=>i>=r&&v[j]);if(z<0)continue;[a[z],a[r]]=[a[r],a[z]];for(let i=0;i<m;i++)if(i!==r&&a[i][j])for(let k=j;k<n;k++)a[i][k]^=a[r][k];r++}return r}
function checkWitness(S,n,W){assert(new Set(W.map(v=>Math.floor(v/n))).size===W.length);assert(new Set(W.map(v=>v%n)).size===W.length);for(let i=0;i<W.length;i++){assert(S.has(W[i]));for(let j=0;j<i;j++)assert(!S.has(cell(Math.floor(W[i]/n),W[j]%n,n)))}}
function ferrers(m,n){let rows=perms([...Array(m).keys()]),cols=perms([...Array(n).keys()]),lengths=[];
function rec(a,last){if(a.length===m){lengths.push(a);return}for(let i=0;i<=last;i++)rec([...a,i],i)}
rec([],n);let mats=new Map();for(let R of rows)for(let C of cols)for(let h of lengths){let mask=0;for(let i=0;i<m;i++)for(let j=0;j<h[i];j++)mask|=1<<cell(R[i],C[j],n);if(!mats.has(mask))mats.set(mask,{R,h})}
return mats}
for(let [m,n] of [[2,3],[3,3]]){let F=ferrers(m,n),hist={},controls=0,cross=0;
for(let mask=0;mask<(1<<(m*n));mask++){let S=new Set([...Array(m*n).keys()].filter(v=>(mask>>v)&1)),W=omega(m,n,S),w=W.length;checkWitness(S,n,W);assert(w<=rank2(m,n,S));hist[w]=(hist[w]||0)+1;let peak=0;
for(let [T,{R}] of F){let A=new Set([...S].filter(v=>(T>>v)&1));let C=comps(A,fiberEdges(A,n));assert(C.length<=w);peak=Math.max(peak,C.length);controls++;
let reps=C.map(g=>g[0]).sort((a,b)=>R.indexOf(Math.floor(b/n))-R.indexOf(Math.floor(a/n)));
for(let i=0;i<reps.length;i++)for(let j=0;j<i;j++){let z=cell(Math.floor(reps[i]/n),reps[j]%n,n);assert((T>>z)&1);assert(!S.has(z));cross++}}
assert(peak===w)}
out.abstract[m+"x"+n]={masks:1<<(m*n),ferrers:F.size,controls,cross,hist}}
let hist=out.abstract["3x3"].hist;
for(let s=1;s<=3;s++){let count=Object.entries(hist).reduce((a,[w,c])=>a+(Number(w)>=s?c:0),0),bound=Math.pow(4.5,s)*Math.pow(.5,s*(s-1)/2);assert(count/512<=bound);out.randomTail[s]={exactCount:count,total:512,unionBound:bound}}
function sites(m,n){let X=[],YZ=[];for(let i=0;i<m;i++){let t=Q(i+1,2*Math.max(m,n)+2),t2=sq(t);X.push(div(sub(Q(1),t2),add(Q(1),t2)))}
for(let j=0;j<n;j++){let t=Q(j+1,2*Math.max(m,n)+2),t2=sq(t),u=div(mul(Q(2),t),sub(Q(1),t2)),d=add(Q(1),sq(u));YZ.push([div(sub(Q(1),sq(u)),d),div(mul(Q(2),u),d)])}
return {X,YZ}}
function Pcoord(v,n,X,YZ){let [i,j]=coords(v,n);return [X[i],...YZ[j]]}
function dist2(p,c){return p.reduce((a,b,i)=>add(a,sq(sub(b,c[i]))),Q(0))}
function stockGraph(m,n,S){let E=new Map(),ins=(a,b)=>{if(a===b)return;let k=[a,b].sort((x,y)=>x-y);E.set(k.join(","),k)};
for(let i=0;i<m;i++){let L=[...Array(n).keys()].map(j=>cell(i,j,n)).filter(v=>S.has(v));for(let k=1;k<L.length;k++)ins(L[k-1],L[k]);if(L.length>1)ins(L[0],L.at(-1))}
for(let j=0;j<n;j++){let L=[...Array(m).keys()].map(i=>cell(i,j,n)).filter(v=>S.has(v));for(let k=1;k<L.length;k++)ins(L[k-1],L[k])}
return [...E.values()]}
let seed=157321;function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function control(m,n,S,omegaKnown=null){let {X,YZ}=sites(m,n),W=omegaKnown||omega(m,n,S),w=W.length;checkWitness(S,n,W);assert(w<=rank2(m,n,S));let E=stockGraph(m,n,S),traces=new Map(),nn=S.size;assert(E.length<=2*nn);
let stat={m,n,stock:nn,omega:w,rankGF2:rank2(m,n,S),graphEdges:E.length,queryCount:0,powers:0,components:0,componentCrossChecks:0,edgeLowerChecks:0,tests:[]};
function query(c,r2){assert(cmp(r2,Q(0))>=0);let A=new Set();let rowF=X.map(x=>mul(Q(-1),sq(sub(x,c[0]))));
for(let v of S){let d=dist2(Pcoord(v,n,X,YZ),c),si=cmp(r2,d);assert(si!==0,"non-strict query");if(si>0)A.add(v);stat.powers++}
stat.queryCount++;
let C=comps(A,E),D=comps(A,fiberEdges(A,n));assert(C.length===D.length);assert(C.length<=w);stat.components+=C.length;
let ec=E.filter(([a,b])=>A.has(a)&&A.has(b)).length;assert(ec>=A.size-C.length);stat.edgeLowerChecks++;
let reps=C.map(g=>g[0]).sort((a,b)=>cmp(rowF[Math.floor(a/n)],rowF[Math.floor(b/n)]));
for(let i=0;i<reps.length;i++)for(let j=0;j<i;j++){let v=cell(Math.floor(reps[i]/n),reps[j]%n,n);assert(cmp(r2,dist2(Pcoord(v,n,X,YZ),c))>0);assert(!S.has(v));stat.componentCrossChecks++}
traces.set([...A].sort((a,b)=>a-b).join(","),A);return A}
let centers=[[Q(0),Q(1,4),Q(0)],[Q(1,2),Q(0),Q(0)],[Q(2),Q(-1),Q(1)],[Q(-1),Q(1),Q(-1,3)]];
for(let a=0;a<18;a++)centers.push(Array.from({length:3},()=>Q(Math.floor(rng()*31)-15,7)));
for(let c of centers){let ds=[...S].map(v=>dist2(Pcoord(v,n,X,YZ),c)).sort(cmp).filter((d,i,L)=>!i||cmp(d,L[i-1])!==0);if(!ds.length)continue;
if(cmp(ds[0],Q(0))>0)query(c,Q(0));for(let i=1;i<ds.length;i++)query(c,mul(Q(1,2),add(ds[i-1],ds[i])));query(c,add(ds.at(-1),Q(1)))}
let levels=[w+1,Math.max(w+1,Math.floor(nn/4)),Math.max(w+1,Math.floor(nn/2))];for(let k of new Set(levels))for(let cap of [1,2,4]){let A=[...traces.values()].filter(a=>a.size>=k).sort((a,b)=>a.size-b.size),counts=new Map(),M=0,inc=0,maxCodeg=0;
for(let a of A){let L=[...a],keys=[];for(let i=0;i<L.length;i++)for(let j=0;j<i;j++)keys.push([L[i],L[j]].sort((x,y)=>x-y).join(","));if(keys.some(x=>(counts.get(x)||0)>=cap))continue;M++;inc+=a.size;for(let key of keys){let z=(counts.get(key)||0)+1;counts.set(key,z);maxCodeg=Math.max(maxCodeg,z)}}
assert(M*(k-w)<=maxCodeg*E.length);assert(inc-M*w<=maxCodeg*E.length);stat.tests.push({k,cap,M,inc,maxCodeg})}
stat.distinctTraces=traces.size;return {stat,query,X,YZ,E}}
for(let [m,n,p] of [[4,5,1],[5,5,.4],[6,7,.55],[7,8,.7],[8,8,.85]]){let S=new Set([...Array(m*n).keys()].filter(v=>rng()<p));let C=control(m,n,S);out.physical[m+"x"+n+"p"+p]=C.stat}
for(let m of [3,6,12,20]){let n=m,S=new Set();for(let i=0;i<m;i++)for(let j=i;j<m;j++)S.add(cell(i,j,n));let diag=[...Array(m).keys()].map(i=>cell(i,i,n));let {X,YZ}=sites(m,n),E=stockGraph(m,n,S),c=[Q(0),Q(1,4),Q(0)],r0=Q(25,16),gap=null;
for(let i=0;i<m;i++){assert(cmp(dist2(Pcoord(cell(i,i,n),n,X,YZ),c),r0)===0);if(i+1<m){let z=sub(sq(X[i]),sq(X[i+1]));assert(cmp(z,Q(0))>0);if(!gap||cmp(z,gap)<0)gap=z}}
let r2=add(r0,mul(Q(1,2),gap)),A=new Set();for(let v of S){let sign=cmp(r2,dist2(Pcoord(v,n,X,YZ),c));assert(sign!==0);if(sign>0)A.add(v)}
assert(A.size===m&&diag.every(v=>A.has(v)));assert(E.every(([a,b])=>!A.has(a)||!A.has(b)));checkWitness(S,n,diag);assert(rank2(m,n,S)===m);
out.denseCounterexamples.push({m,stock:S.size,omega:m,actualHits:A.size,inducedEdges:0,radiusSquared:str(r2),minOffDiagonalGap:str(gap),physicalSigns:S.size})}
out.randomLarge=[];
for(let [m,n,pnum,pden] of [[12,15,19,20],[20,20,19,20],[16,18,9,10]]){
 let p=pnum/pden,S=new Set([...Array(m*n).keys()].filter(v=>rng()<p)),W=omega(m,n,S),w=W.length;checkWitness(S,n,W);
 const s=Math.min(m,n,Math.ceil(1+3*Math.log(2*m*n*p)/(-Math.log(1-p))));
 let boundLog=s*Math.log(m*n*p)+s*(s-1)/2*Math.log(1-p);
 let num=BigInt(m*n*pnum)**BigInt(s)*BigInt(pden-pnum)**BigInt(s*(s-1)/2),den=BigInt(pden)**BigInt(s+s*(s-1)/2);assert(num<den,"nonvacuous exact union bound");assert(w<s);
 out.randomLarge.push({m,n,pnum,pden,stock:S.size,omega:w,rankGF2:rank2(m,n,S),s,boundLog})
}
const result=JSON.stringify(out,null,2);
if(typeof console!=="undefined")console.log(result);
return result;