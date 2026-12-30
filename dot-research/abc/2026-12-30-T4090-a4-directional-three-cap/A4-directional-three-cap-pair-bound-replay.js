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
let totalA=0,totalD=0,totalMissing=0,totalSpent=0,totalNoVisible=0;
function check(P,kind){let n=P.length,A=P.map((_,i)=>i);ck(generic(P));let H=hull(P,A),h=H.V.size,b=H.b,down2=traces(P,A,2),down3=traces(P,A,3),single=[],dual=new Map();
 for(let i of A)single[i]=hull(P,A.filter(x=>x!==i));
 comb(A,2,([i,j])=>dual.set(key(i,j),hull(P,A.filter(x=>x!==i&&x!==j))));
 let hide=A.filter(i=>!H.V.has(i)),As=new Map(),Ds=new Map(),ad=[],E2=new Set(H.E);
 for(let p of hide){
   let A_p=A.filter(i=>i!==p&&single[i].V.has(p));ck(A_p.every(i=>H.V.has(i))&&A_p.length<=3);As.set(p,A_p);A_p.forEach(i=>E2.add(key(p,i)));
   let D=[],V=new Set();comb(A.filter(i=>i!==p&&!A_p.includes(i)),2,([i,j])=>{if(dual.get(key(i,j)).V.has(p)){D.push([i,j]);V.add(i);V.add(j)}});Ds.set(p,D);
   let v=[...V],vc=Infinity,alpha=0,k=3-A_p.length;ck(v.length<12);
   for(let M=0;M<1<<v.length;M++){let S=v.filter((_,i)=>M>>i&1);if(D.every(([i,j])=>S.includes(i)||S.includes(j)))vc=Math.min(vc,S.length);if(D.every(([i,j])=>!S.includes(i)||!S.includes(j)))alpha=Math.max(alpha,S.length)}
   ck(v.length<=[6,4,2,0][A_p.length]&&alpha<=[4,2,1,0][A_p.length]);
   for(let w of v){let avoiding=false;for(let M=0;M<1<<v.length;M++){let S=v.filter((_,i)=>M>>i&1);if(S.length<=k&&!S.includes(w)&&D.every(([i,j])=>S.includes(i)||S.includes(j)))avoiding=true}ck(avoiding);
      // Explicit surviving lower-blocking triangle, not abstract cover alone.
      let T=single[w].T.find(t=>inTriangle(P,p,t));ck(T!==undefined&&lift(P,...T,p)>0n&&T.every(i=>i!==w)&&A_p.every(i=>T.includes(i))&&D.every(([i,j])=>T.includes(i)||T.includes(j)));
   }
   totalA+=A_p.length;totalD+=D.length;ad.push({p,a:A_p.length,D:D.length,vertices:v.length,alpha})
 }
 ck(equalSet(E2,down2.pairs));
 let M=new Map([...E2].map(e=>[e,1])),sumB=0;
 for(let i of H.V){let Q=single[i];sumB+=b-Q.b;for(let e of Q.E)if(!E2.has(e))M.set(e,(M.get(e)||0)+1)}
 let multi=[...M.values()].reduce((s,x)=>s+x,0),formula=6*h-3*b-9+sumB+ad.reduce((s,x)=>s+5*x.a-x.a*x.a,0);
 ck(multi===formula&&[...M.keys()].every(e=>down3.pairs.has(e)));
 let missing=[...down3.pairs].filter(e=>!M.has(e)),charges=new Map(hide.map(p=>[p,[]])),spent=new Set();
 for(let e of missing){let [p,x]=e.split(',').map(Number),T=down3.S.find(T=>T.includes(p)&&T.includes(x)),w=T.find(i=>i!==p&&i!==x);ck(w!==undefined);
  if(single[w].V.has(p))[p,x]=[x,p];ck(!single[w].V.has(p)&&single[w].V.has(x)&&hide.includes(p));let D=Ds.get(p);ck(D.some(([i,j])=>key(i,j)===key(x,w)));charges.get(p).push({x,w});
 }
 for(let p of hide){let a=As.get(p).length,D=Ds.get(p),C=charges.get(p),X=C.map(c=>c.x);if(a===0)ck(C.length<=6);if(a===1)ck(C.length<=2&&D.every(([i,j])=>!X.includes(i)||!X.includes(j)));if(a===3)ck(C.length===0);
  if(a===2){ck(C.length<=1);if(C.length){let {x,w}=C[0],e=key(p,w);ck((M.get(e)||0)>=2&&!spent.has(e));for(let i of As.get(p))ck(single[i].E.has(e));spent.add(e)}}
 }
 totalMissing+=missing.length;totalSpent+=spent.size;totalNoVisible+=hide.length;
 let upper=6*n-3*b-9+sumB;ck(down3.pairs.size<=upper);ck(sumB<=(b===3?0:b));ck(down3.pairs.size<=(b===3?6*n-18:6*n-2*b-9));
 return {kind,n,h,b,hide:hide.length,pairs2:down2.pairs.size,traces2:down2.S.length,pairs3:down3.pairs.size,traces3:down3.S.length,multi,unique:M.size,missing:missing.length,spent:spent.size,sumB,upper,ad};
}
let seed=2748123;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let banks=[];
function randomP(n,kind){for(let a=0;a<10000;a++){let P=[];for(let j=0;j<n;j++){
 if(kind==='convex'){let x=BigInt(j*3+1);P.push([x,x*x,BigInt(rnd(100000)-50000)])}
 else if(kind==='hull3'){let base=[[-4000,-3000],[4000,-3000],[0,5000]];if(j<3)P.push([...base[j].map(BigInt),BigInt(rnd(100)-50)]);else P.push([BigInt(rnd(1000)-500),BigInt(rnd(1000)-500),BigInt(rnd(3000)-1000)])}
 else P.push([BigInt(rnd(2000)-1000),BigInt(rnd(2000)-1000),BigInt(rnd(2000)-1000)]);
 }if(generic(P))return P}throw Error('could not get GP')}
for(let n of [5,6,8,11,14,18])for(let kind of ['convex','hull3','random'])for(let r=0;r<2;r++){let P=randomP(n,kind);banks.push(check(P,kind))}
let totals=banks.reduce((s,b)=>{for(let k of ['n','h','b','hide','pairs2','traces2','pairs3','traces3','multi','unique','missing','spent'])s[k]=(s[k]||0)+b[k];return s},{});
console.log(JSON.stringify({checks,facetTests,feasibility,elims,totalA,totalD,totalMissing,totalSpent,totalNoVisible,totals,banks}));
