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

const base=[[1n,1n,-29874n],[4n,16n,20245n],[7n,49n,11344n],[10n,100n,36399n],[13n,169n,6082n],[16n,256n,43993n]];
function union(P){let A=P.map((_,i)=>i),H=hull(P,A),del=A.map(i=>hull(P,A.filter(j=>j!==i))),U=new Set(H.E);for(let V of del)for(let e of V.E)U.add(e);return {H,del,U}}
function degree(E,i){return [...E].filter(e=>e.split(',').map(Number).includes(i)).length}
function same(A,B){return A.size===B.size&&[...A].every(x=>B.has(x))}
function maxBits(P){return Math.max(...P.flat().map(v=>abs(v).toString(2).length))}
let P=base,order=P.map((_,i)=>i),V=union(P),checksOld=checks;ck(generic(P)&&V.U.size===15);let baseFM=traces(P,order,3);ck(same(V.U,baseFM.pairs)&&baseFM.pairs.size===15);
const baseData={points:P.map(r=>r.map(String)),facets:V.H.T,edges:[...V.H.E],deletions:V.del.map(x=>[...x.E]),top3:baseFM.S};
let banks=[{n:6,pairs:V.U.size,capFM:baseFM.pairs.size,top3:baseFM.S.length,bits:maxBits(P)}],epsTests=0,oldFacetTests=0,allPreserved=0;
for(let n=6;n<18;n++){
 let i=order.find(j=>degree(V.H.E,j)===2);ck(i!==undefined);let pos=order.indexOf(i),l=order[(pos+n-1)%n],r=order[(pos+1)%n],s=order[(pos+2)%n],u=P[i],v=P[r],d=[v[0]-u[0],v[1]-u[1]],N=[d[1],-d[0]],K=1n;
 let others=order.filter(j=>j!==i);
 comb(others,2,([j,k])=>{let D=ori(P[i],P[j],P[k]),num=ori(P[j],P[k],v)*u[2]+ori(P[k],u,v)*P[j][2]+ori(u,P[j],v)*P[k][2]-D*u[2];let ceil=(abs(num)+abs(D)-1n)/abs(D);if(K<ceil+2n)K=ceil+2n});
 let O=order.slice();O.splice(pos+1,0,n);let Q=null,W=null,used=0;
 for(let k=2;k<10000;k++){epsTests++;let den=1n<<BigInt(2*k),M=1n<<BigInt(k),Q0=P.map(a=>a.map(x=>x*den));Q0.push([u[0]*den+d[0]*M+N[0],u[1]*den+d[1]*M+N[1],u[2]*den+K*M]);let good=true;
    comb(O,3,([a,b,c])=>{if(ori(Q0[a],Q0[b],Q0[c])<=0n)good=false});if(!good)continue;
    comb(order,3,T=>{if(lift(Q0,...T,n)===0n)good=false});if(!good)continue;
    let need=[V.H,...V.del.filter((_,j)=>j!==i)];for(let H of need){for(let T of H.T){oldFacetTests++;if(lift(Q0,...T,n)<=0n){good=false;break}}if(!good)break}if(!good)continue;
    // Deleting i: actual lower triangle set equals original after replacing i by n.
    let Hd=hull(Q0,O.filter(j=>j!==i)),Mtri=T=>T.map(j=>j===i?n:j).sort((a,b)=>a-b).join(',');
    let moved=new Set(V.H.T.map(Mtri)),actual=new Set(Hd.T.map(T=>T.slice().sort((a,b)=>a-b).join(',')));if(!same(moved,actual))continue;
    Q=Q0;W=union(Q);used=k;break;
 }
 ck(Q!==null&&W!==null&&used>0);ck(generic(Q));ck([...V.U].every(e=>W.U.has(e)));allPreserved+=V.U.size;
 let four=[key(n,i),key(n,l),key(n,r),key(n,s)];ck(new Set(four).size===4&&four.every(e=>W.U.has(e)));
 ck(W.U.size===4*(n+1)-9&&W.U.size===V.U.size+4);
 ck(W.H.T.length===V.H.T.length+1);for(let j=0;j<n;j++)if(j!==i){ck(W.del[j].T.length===V.del[j].T.length+1);ck([...V.del[j].E].every(e=>W.del[j].E.has(e)))}
 let F=null;if(n+1<=12||n+1===18){F=traces(Q,O,3);ck(same(F.pairs,W.U))}
 banks.push({n:n+1,ear:i,left:l,right:r,next:s,K:String(K),k:used,pairs:W.U.size,oldPairs:V.U.size,capFM:F?F.pairs.size:null,top3:F?F.S.length:null,four,bits:maxBits(Q)});
 P=Q;order=O;V=W;
}
let seed=113355;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let quad=[];
for(let n of [5,6,8,11,14,18])for(let t=0;t<3;t++){let Q;
 for(let a=0;a<10000;a++){Q=[[0n,0n,1n],[1000n,0n,3n],[1000n,1000n,-1n],[0n,1000n,8n]];for(let j=4;j<n;j++)Q.push([BigInt(10+rnd(980)),BigInt(10+rnd(980)),BigInt(rnd(2000)-1000)]);if(generic(Q))break}
 ck(generic(Q));let A=Q.map((_,i)=>i),H=projHull(Q,A);ck(H.length===4);let sz=H.map(i=>projHull(Q,A.filter(j=>j!==i)).length);ck(sz.filter(b=>b>=4).length>=2);let sum=sz.reduce((s,b)=>s+4-b,0);ck(sum<=2);quad.push({n,deletionHullSizes:sz,sum})
}
console.log(JSON.stringify({checks,epsTests,oldFacetTests,facetTests,feasibility,elims,allPreserved,baseData,banks,quad}));
