
"use strict";
function assert(x,msg="assert"){if(!x)throw Error(msg)}
const B=x=>BigInt(x),abs=x=>x<0n?-x:x,sig=x=>x>0n?1:x<0n?-1:0;
function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0n)}
function comb(n,k){let S=[];function go(i,a){if(a.length===k){S.push(a.slice());return}for(let j=i;j<=n-k+a.length;j++){a.push(j);go(j+1,a);a.pop()}}go(0,[]);return S}
function det(M){if(!M.length)return 1n;let A=M.map(x=>x.slice()),n=A.length,sign=1n,old=1n;for(let k=0;k<n-1;k++){let p=k;while(p<n&&A[p][k]===0n)p++;if(p===n)return 0n;if(p!==k){[A[p],A[k]]=[A[k],A[p]];sign=-sign}let z=A[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let t=A[i][j]*z-A[i][k]*A[k][j];assert(t%old===0n);A[i][j]=t/old}for(let i=k+1;i<n;i++)A[i][k]=0n;old=z}return sign*A[n-1][n-1]}
function kerRows(A){return A.map((_,i)=>(i%2?-1n:1n)*det(A.filter((_,j)=>j!==i)))}
function support(A){let n=A[0].length;return Array.from({length:n},(_,j)=>(j%2?-1n:1n)*det(A.map(r=>r.filter((_,k)=>k!==j))))}
function key(a){return a.join(",")}
function Pset(n,m){let parts=[];function go(A,blocks){if(!A.length){parts.push(blocks.slice());return}for(let I of comb(A.length-1,m-1)){let S=[A[0],...I.map(i=>A[i+1])];blocks.push(S);go(A.filter(a=>!S.includes(a)),blocks);blocks.pop()}}go(Array.from({length:n},(_,i)=>i),[]);return parts}

function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function prim(v){let g=v.reduce((s,x)=>gcd(s,x),0n);assert(g>0n);return v.map(x=>x/g)}
function cross(a,b){return a[0]*b[1]-a[1]*b[0]}
function kbig(v){return v.map(String).join(",")}
function facets4(P){let n=P.length,F=[];for(let I of comb(n,4)){let c=support(I.map(a=>P[a])),O=P.filter((_,a)=>!I.includes(a)).map(r=>dot(c,r));assert(O.every(x=>x!==0n),"affine GP");if(O.every(x=>x>0n)||O.every(x=>x<0n)){if(O[0]<0)c=c.map(x=>-x);let h=prim(c.slice(3));F.push({I,h})}}return F}
function lower(P,h){let n=P.length,Q=P.map(r=>[...r.slice(0,3),dot(r.slice(3),h)]),F=[];for(let I of comb(n,3)){let c=support(I.map(a=>Q[a]));assert(c[3]!==0n);if(c[3]<0n)c=c.map(x=>-x);let O=Q.map(r=>dot(c,r));if(O.every(x=>x>=0n)){let J=O.flatMap((x,a)=>x===0n?[a]:[]);if(!F.some(T=>key(T)===key(J)))F.push(J)}}return F}
function half(v){return v[1]>0n||(v[1]===0n&&v[0]>=0n)?0:1}
function polar(a,b){let h=half(a)-half(b);if(h)return h;return -sig(cross(a,b))}
function isBoundary(a,b,n){return (a+1)%n===b||(b+1)%n===a}
function diagonals(T,n){let E=new Set();for(let I of T)for(let j=0;j<I.length;j++)for(let k=j+1;k<I.length;k++)if(!isBoundary(I[j],I[k],n))E.add(key([I[j],I[k]]));return E}
function crosses(A,B0){let [a,b]=A.split(",").map(Number),[c,d]=B0.split(",").map(Number);return (a<c&&c<b&&b<d)||(c<a&&a<d&&d<b)}
function triangulations(n){let M=new Map();function go(l,r){if(r-l<2)return [[]];let key0=l+","+r;if(M.has(key0))return M.get(key0);let R=[];for(let k=l+1;k<r;k++)for(let A of go(l,k))for(let B0 of go(k,r))R.push([[l,k,r],...A,...B0]);M.set(key0,R);return R}return go(0,n-1)}
function gkz(P,T){let g=[0n,0n];for(let I of T){let a=det(I.map(j=>P[j].slice(0,3)));assert(a>0n);for(let j of I){g[0]+=a*P[j][3];g[1]+=a*P[j][4]}}return g}
function hull2(points){let A=points.slice().sort((a,b)=>a[0]===b[0]?sig(a[1]-b[1]):sig(a[0]-b[0]));A=A.filter((a,i)=>i===0||a[0]!==A[i-1][0]||a[1]!==A[i-1][1]);function turn(a,b,c){return cross(b.map((x,j)=>x-a[j]),c.map((x,j)=>x-a[j]))}let lo=[],hi=[];for(let p of A){while(lo.length>=2&&turn(lo.at(-2),lo.at(-1),p)<=0n)lo.pop();lo.push(p)}for(let p of A.slice().reverse()){while(hi.length>=2&&turn(hi.at(-2),hi.at(-1),p)<=0n)hi.pop();hi.push(p)}return lo.slice(0,-1).concat(hi.slice(0,-1))}
let seed=739291;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
function bank(n){let P,cs,C=comb(n,4),tries=0;while(true){P=Array.from({length:n},(_,i)=>[1n,B(i),B(i*i),B(rnd()%100003)-50001n,B(rnd()%100019)-50009n]);tries++;
 if(comb(n,5).some(I=>det(I.map(a=>P[a]))===0n))continue;
 cs=C.map(I=>{let lam=kerRows(I.map(a=>P[a].slice(0,3)));return [3,4].map(k=>I.reduce((s,a,j)=>s+lam[j]*P[a][k],0n))});
 if(cs.some(c=>c.every(x=>x===0n)))continue;let S=new Set(cs.map(v=>{v=prim(v);if(half(v))v=v.map(x=>-x);return kbig(v)}));if(S.size===cs.length)break}
 let F=facets4(P),events=[];for(let j=0;j<C.length;j++){let c=cs[j],h=prim([c[1],-c[0]]);for(let sign of [1n,-1n]){let v=h.map(x=>x*sign),T=lower(P,v),Q=T.filter(I=>I.length>3);assert(Q.length<=1);if(Q.length){assert(Q[0].length===4&&key(Q[0])===key(C[j]));events.push({I:C[j],h:v,T})}}}
 events.sort((a,b)=>polar(a.h,b.h));assert(events.length===F.length&&F.every(q=>events.some(e=>key(e.I)===key(q.I)&&kbig(e.h)===kbig(q.h))));
 let f=events.length,T=[],D=[],sample=[];for(let j=0;j<f;j++){let a=events[j].h,b=events[(j+1)%f].h;assert(cross(a,b)>0n,"adjacent event normal gap");let h=a.map((x,k)=>x+b[k]),tri=lower(P,h);assert(tri.length===n-2&&tri.every(I=>I.length===3));T.push(tri);D.push(diagonals(tri,n));assert(D.at(-1).size===n-3);sample.push(h)}
 let changes=[],next=new Map(),back=new Map(),start=new Map(),end=new Map();
 for(let j=0;j<f;j++){let old=T[(j+f-1)%f],neo=T[j],A=old.filter(I=>!neo.some(J=>key(I)===key(J))),B0=neo.filter(I=>!old.some(J=>key(I)===key(J)));assert(A.length===2&&B0.length===2);let U=[...new Set([...A.flat(),...B0.flat()])].sort((a,b)=>a-b);assert(key(U)===key(events[j].I));
 let d0=[...D[(j+f-1)%f]].filter(x=>!D[j].has(x)),d1=[...D[j]].filter(x=>!D[(j+f-1)%f].has(x));assert(d0.length===1&&d1.length===1&&crosses(d0[0],d1[0]));assert(!next.has(d0[0])&&!back.has(d1[0]));next.set(d0[0],d1[0]);back.set(d1[0],d0[0]);start.set(d1[0],j);end.set(d0[0],j);changes.push({I:U,h:kbig(events[j].h),removed:d0[0],added:d1[0]})}
 let actualEdges=new Set();for(let q of F)for(let j=0;j<4;j++)for(let k=j+1;k<4;k++)if(!isBoundary(q.I[j],q.I[k],n))actualEdges.add(key([q.I[j],q.I[k]]));assert(actualEdges.size===f&&[...actualEdges].every(x=>next.has(x)&&back.has(x)));
 // Each diagonal active in exactly one cyclic interval of between-event sectors.
 let lengths=new Map();for(let a of actualEdges){let l=(end.get(a)-start.get(a)+f)%f;assert(l>0);for(let j=0;j<f;j++)assert(D[j].has(a)===(((j-start.get(a)+f)%f)<l));lengths.set(a,l)}
 let seen=new Set(),cycles=[],winding=0;for(let a of actualEdges)if(!seen.has(a)){let c=[],x=a,L=0;do{assert(!seen.has(x));seen.add(x);c.push(x);L+=lengths.get(x);x=next.get(x)}while(x!==a);assert(c.length>=3&&L%f===0&&c.length>2*L/f);winding+=L/f;cycles.push({diagonals:c,winding:L/f})}assert(winding===n-3);
 let Ts=triangulations(n),Z=Ts.map(T=>gkz(P,T)),poly=hull2(Z);assert(poly.length===f);let gTests=0;
 for(let j=0;j<f;j++){let h=sample[j],g=gkz(P,T[j]);assert(poly.some(q=>kbig(q)===kbig(g)));for(let z of Z){assert(dot(z,h)>=dot(g,h));if(dot(z,h)===dot(g,h))assert(kbig(z)===kbig(g));gTests++}
 let e=events[j].h,g0=gkz(P,T[(j+f-1)%f]),g1=g;assert(dot(g0,e)===dot(g1,e)&&kbig(g0)!==kbig(g1));
 for(let z of Z){assert(dot(z,e)>=dot(g0,e));if(dot(z,e)===dot(g0,e))assert(kbig(z)===kbig(g0)||kbig(z)===kbig(g1));gTests++}}
 return {n,tries,quadruples:C.length,facetEvents:f,triangulations:Ts.length,GKZchecks:gTests,cycles,winding,changes,P:P.map(r=>r.map(String)),secondaryPolygon:poly.map(r=>r.map(String))}
}
let result=[bank(5),bank(6),bank(7),bank(8),bank(9)];
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(result));