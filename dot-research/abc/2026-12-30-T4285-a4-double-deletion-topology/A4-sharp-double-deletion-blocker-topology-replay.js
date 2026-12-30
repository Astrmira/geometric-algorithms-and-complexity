'use strict';
let checks=0;const ck=x=>{if(!x)throw Error('assert '+checks);checks++};
const abs=x=>x<0n?-x:x,sign=x=>x<0n?-1:x>0n?1:0,ori=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),key=(i,j)=>i<j?i+','+j:j+','+i;
function comb(A,k,fn,s=0,V=[]){if(!k){fn(V.slice());return}for(let i=s;i<=A.length-k;i++){V.push(A[i]);comb(A,k-1,fn,i+1,V);V.pop()}}
function lift(P,i,j,k,l){let a=P[i],b=P[j],c=P[k],d=P[l],D=ori(a,b,c);return (D*d[2]-ori(b,c,d)*a[2]-ori(c,a,d)*b[2]-ori(a,b,d)*c[2])*BigInt(sign(D))}
function generic(P){let A=P.map((_,i)=>i),valid=true;comb(A,3,([i,j,k])=>{if(ori(P[i],P[j],P[k])===0n)valid=false});if(!valid)return false;comb(A,4,([i,j,k,l])=>{if(lift(P,i,j,k,l)===0n)valid=false});return valid}
function projHull(P,A){let S=A.slice().sort((i,j)=>P[i][0]!==P[j][0]?sign(P[i][0]-P[j][0]):sign(P[i][1]-P[j][1]));const half=S=>{let H=[];for(let i of S){while(H.length>=2&&ori(P[H[H.length-2]],P[H[H.length-1]],P[i])<=0n)H.pop();H.push(i)}return H};let L=half(S),U=half(S.slice().reverse());return [...L.slice(0,-1),...U.slice(0,-1)]}
let facetTests=0;
function hull(P,A){let V=new Set(),E=new Set(),T=[];comb(A,3,([i,j,k])=>{facetTests++;for(let l of A)if(l!==i&&l!==j&&l!==k&&lift(P,i,j,k,l)<0n)return;
 V.add(i);V.add(j);V.add(k);E.add(key(i,j));E.add(key(i,k));E.add(key(j,k));T.push([i,j,k])});
 let b=projHull(P,A).length;ck(E.size===3*V.size-b-3);return {V,E,T,b};
}
let feasibility=0,elims=0;
function feasible(rows){let pos=[],neg=[],zero=[];for(let r of rows){if(r[1]>0n)pos.push(r);else if(r[1]<0n)neg.push(r);else zero.push([r[0],r[2]])}
 let lo=null,hi=null;
 function bound(A,C){elims++;if(A===0n)return C>0n;if(A>0n){if(hi===null||C*hi[1]<hi[0]*A)hi=[C,A]}else{A=-A;C=-C;if(lo===null||C*lo[1]>lo[0]*A)lo=[C,A]}return lo===null||hi===null||lo[0]*hi[1]<hi[0]*lo[1]}
 for(let [a,c] of zero)if(!bound(a,c))return false;
 for(let [a,b,c] of neg)for(let [d,e,f] of pos)if(!bound(a*e-d*b,c*e-f*b))return false;
 return true;
}
function traces(P,A,m){let S=[],pairs=new Set();comb(A,m,V=>{feasibility++;let rows=[];for(let i of V)for(let j of A)if(!V.includes(j)){let p=P[i],q=P[j];rows.push([q[0]-p[0],q[1]-p[1],q[2]-p[2]])}
 if(feasible(rows)){S.push(V);comb(V,2,([i,j])=>pairs.add(key(i,j)))}});return {S,pairs}}
function equalSet(A,B){return A.size===B.size&&[...A].every(x=>B.has(x))}
function inTriangle(P,p,T){let D=sign(ori(P[T[0]],P[T[1]],P[T[2]]));return [0,1,2].every(i=>sign(ori(P[T[(i+1)%3]],P[T[(i+2)%3]],P[p]))===D)}

const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
function masks(n,k){let A=[];comb(Array.from({length:n},(_,i)=>i),k,S=>A.push(S.reduce((s,i)=>s|1<<i,0)));return A}
function rank(cols){let B=new Map(),r=0;for(let v of cols){while(v){let j=v.toString(2).length-1;if(B.has(j))v^=B.get(j);else{B.set(j,v);r++;break}}}return r}
function homology(n,F){for(let T=0;T<1<<n;T++){if(pop(T)<4)continue;let faces=Array.from({length:n+1},()=>[]);for(let S=T;S;S=(S-1)&T)if(!F.some(B=>(S&B)===B))faces[pop(S)-1].push(S);
 let R=[];for(let d=1;d<n;d++){let map=new Map(faces[d-1].map((f,i)=>[f,i])),cols=faces[d].map(S=>{let a=0n;for(let i=0;i<n;i++)if(S>>i&1)a^=1n<<BigInt(map.get(S^(1<<i)));return a});R[d]=rank(cols)}
 for(let d=2;d<n;d++){let b=faces[d].length-(R[d]||0)-(R[d+1]||0);if(b>0)return {ground:T,dim:d,b}}
 }return null}
let enumBanks=[];
for(let n of [5,6]){let edges=masks(n,2),trip=masks(n,3),graphs=0,families=0,byDim={};
 for(let M=0;M<1<<edges.length;M++){if(pop(M)<=6)continue;let E=edges.filter((e,i)=>M>>i&1),deg=Array(n).fill(0);for(let e of E)for(let i=0;i<n;i++)if(e>>i&1)deg[i]++;if(deg.some(x=>x===0||x>3))continue;
  if(edges.some(C=>E.every(e=>e&C)))continue;let covers=trip.filter(C=>E.every(e=>e&C));if(!covers.length||Array.from({length:n},(_,i)=>i).some(i=>covers.every(C=>C>>i&1)))continue;graphs++;
  for(let z=1;z<1<<covers.length;z++){let F=covers.filter((_,i)=>z>>i&1);if(F.reduce((a,b)=>a&b,(1<<n)-1))continue;let G=edges.filter(e=>F.every(C=>e&C));if(G.length!==E.length||!G.every(e=>E.includes(e)))continue;families++;
    let H=homology(n,F);ck(H!==null);byDim[H.dim]=(byDim[H.dim]||0)+1;
  }
 }enumBanks.push({n,graphs,families,byDim});
}
let C4hom=homology(5,[7,25]);ck(C4hom!==null); // shared label0, disjoint other pairs1,2 and3,4
function actual(P,p){
 let n=P.length,O=P.map((_,i)=>i),others=O.filter(i=>i!==p),H=hull(P,O);ck(generic(P)&&!H.V.has(p));
 const strict=(A)=>feasible(A.map(i=>[P[i][0]-P[p][0],P[i][1]-P[p][1],P[i][2]-P[p][2]]));
 ck(!strict(others));let A=[],D=[],F=[];
 for(let i of others){let V=others.filter(j=>j!==i),v=strict(V),w=hull(P,O.filter(j=>j!==i)).V.has(p);ck(v===w);if(v)A.push(i)}
 let rest=others.filter(i=>!A.includes(i));
 comb(rest,2,([i,j])=>{let v=strict(others.filter(k=>k!==i&&k!==j)),w=hull(P,O.filter(k=>k!==i&&k!==j)).V.has(p);ck(v===w);if(v)D.push([i,j])});
 comb(others,3,T=>{if(!strict(T))F.push(T)});for(let T of F){ck(T.every(i=>A.every(j=>T.includes(j)))||A.every(i=>T.includes(i)));ck(D.every(e=>e.some(i=>T.includes(i))))}
 let hit=others.filter(i=>F.every(T=>T.includes(i)));ck(arr(hit,A));let hitD=[];comb(rest,2,E=>{if(F.every(T=>E.some(i=>T.includes(i))))hitD.push(E)});ck(arr(hitD,D));
 return {a:A.length,d:D.length,A,D,F};
}
const arr=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
let sharpStocks=[[[860,55,-2770],[399,1004,5493],[-689,515,-8048],[-695,-467,-241],[201,-808,-7070],[0,0,0]],[[860,55,-610],[399,1004,-6075],[-689,515,-6432],[-695,-467,703],[201,-808,8370],[0,0,0]],[[-4,-3,-10],[5,-2,-11],[4,6,-13],[-3,5,-17],[0,0,0]],[[-10,-10,0],[10,-10,0],[0,10,0],[0,0,1]]],sharp=[];
for(let [a,P0] of sharpStocks.entries()){let P=P0.map(r=>r.map(BigInt)),z=actual(P,P.length-1);ck(z.a===a&&z.d===[6,3,1,0][a]);sharp.push({P:P0,...z})}
let seed=61731;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let banks=[],sumHidden=0,levelSigns=0;
for(let n of [5,6,8,10,13])for(let kind of ['hull3','random'])for(let b=0;b<3;b++){
 let P,Plus;for(let t=0;t<10000;t++){P=Array.from({length:n},(_,i)=>kind==='hull3'&&i<3?[...([[-3000,-2000],[3000,-2000],[0,4000]][i].map(BigInt)),BigInt(rnd(10000)-5000)]:[BigInt(rnd(1000)-500),BigInt(rnd(1000)-500),BigInt(rnd(10000)-5000)]);Plus=P.map(p=>[p[0],p[1],p[0]*p[0]+p[1]*p[1]]);if(generic(P)&&generic(Plus))break}
 ck(generic(P)&&generic(Plus));let O=P.map((_,i)=>i),H=hull(P,O),h=H.V.size,hide=O.filter(i=>!H.V.has(i)),del=O.map(i=>hull(P,O.filter(j=>j!==i))),dual=new Map();comb(O,2,([i,j])=>dual.set(key(i,j),hull(P,O.filter(k=>k!==i&&k!==j))));
 let AD=[];
 for(let p of hide){let A=O.filter(i=>i!==p&&del[i].V.has(p)),D=[];comb(O.filter(i=>i!==p&&!A.includes(i)),2,([i,j])=>{if(dual.get(key(i,j)).V.has(p))D.push([i,j])});ck(D.length<=[6,3,1,0][A.length]);AD.push({p,a:A.length,d:D.length})}
 sumHidden+=hide.length;
 let H0=h,H1=del.reduce((s,x)=>s+x.V.size,0),H2=[...dual.values()].reduce((s,x)=>s+x.V.size,0);ck(H1===(n-1)*h+AD.reduce((s,x)=>s+x.a,0));ck(H2===(n-1)*(n-2)/2*h+AD.reduce((s,x)=>s+(n-2)*x.a-x.a*(x.a-1)/2+x.d,0));
 function levels(P){let E=Array(n-2).fill(0),D=Array.from({length:n},()=>Array(n).fill(n));comb(O,3,([i,j,k])=>{let r=0;for(let l of O)if(l!==i&&l!==j&&l!==k){if(lift(P,i,j,k,l)<0n)r++;levelSigns++}E[r]++;for(let [a,b] of [[i,j],[i,k],[j,k]])D[a][b]=Math.min(D[a][b],r)});return {E,D}}
 let {E,D}=levels(P),{E:Ep}=levels(Plus),diff1=Ep[0]+Ep[1]-E[0]-E[1],diff2=diff1+Ep[2]-E[2];
 ck(diff1===2*AD.reduce((s,x)=>s+3-x.a,0));ck(diff2===2*AD.reduce((s,x)=>s+6-3*x.a+x.a*(x.a-1)/2-x.d,0));
 let T0=H.T.length,T1=del.reduce((s,H)=>s+H.T.length,0),T2=[...dual.values()].reduce((s,H)=>s+H.T.length,0);
 ck(E[0]+E[1]===T1-(n-4)*T0);ck(E[0]+E[1]+E[2]===T2-(n-5)*T1+(n-4)*(n-5)/2*T0);
 let B2=0,D2=0;comb(O,2,([i,j])=>{let t=0;for(let k of O)if(k!==i&&k!==j&&ori(P[i],P[j],P[k])>0n)t++;B2+=(t<=2?1:0)+(n-2-t<=2?1:0);if(D[i][j]<=2)D2++});
 let upper=9*n-B2-18+3*AD.reduce((s,x)=>s+3-x.a,0);ck(D2<=upper&&2*D2-B2<=3*E[2]);banks.push({n,kind,h,AD,E,Ep,diff1,diff2,B2,D2,upper});
}
console.log(JSON.stringify({checks,enumBanks,C4hom,sharp,banks,sumHidden,levelSigns,facetTests,elims}));
