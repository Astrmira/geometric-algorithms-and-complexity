
"use strict";
function ck(x,m=""){if(!x)throw Error(m)}
function det(A){let a=A.map(r=>r.map(BigInt)),n=a.length,s=1n,p0=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&!a[j][i])j++;if(j===n)return 0n;if(j!==i){[a[i],a[j]]=[a[j],a[i]];s=-s}let p=a[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)a[j][k]=(a[j][k]*p-a[j][i]*a[i][k])/p0;for(let j=i+1;j<n;j++)a[j][i]=0n;p0=p}return s*a[n-1][n-1]}
function comb(A,k){let out=[];function rec(i,b){if(b.length===k){out.push(b.slice());return}for(let j=i;j<=A.length-k+b.length;j++){b.push(A[j]);rec(j+1,b);b.pop()}}rec(0,[]);return out}
function range(n){return Array.from({length:n},(_,i)=>i)}
function sign(z){return z<0n?-1:z>0n?1:0}
function key(a){return a.join(",")}
function parity(x){return x%2?-1:1}

function facetCatalog(H,d){let n=H.length,all=range(n),B=comb(all,d+1),C=new Map(),ct=0;for(let I of B){let s=sign(det(I.map(i=>H[i])));ck(s!==0,"not GP");C.set(key(I),s);ct++}let F=[],tests=0;for(let I of comb(all,d)){let sg=0,good=true;for(let j of all)if(!I.includes(j)){let J=I.concat(j).sort((a,b)=>a-b),z=C.get(key(J))*parity(I.filter(x=>x>j).length);tests++;if(sg&&sg!==z)good=false;else sg=z}if(good)F.push(I)}return {F,ct,tests}}
function skeleton(P,f){let H=P.map(([x,y])=>f(BigInt(x),BigInt(y))),d=H[0].length-1,C=facetCatalog(H,d),E=new Set;for(let F of C.F)for(let I of comb(F,2))E.add(key(I));return {E,ct:C.ct,tests:C.tests}}
function graphBank(P){let G=[skeleton(P,(x,y)=>[1n,x,y]),skeleton(P,(x,y)=>[1n,x,y,x*x]),skeleton(P,(x,y)=>[1n,x,y,y*y]),skeleton(P,(x,y)=>[1n,x,y,x*x-y*y])];ck([...G[0].E].every(k=>G.slice(1).every(g=>g.E.has(k))));return G}
let seed=343818;function rnd(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0}
function locals(m,k){let P=[];for(let i=0;i<m;i++)for(let tries=0;;tries++){ck(tries<10000);let a=range(k).map(()=>[(rnd()%51)-25,(rnd()%51)-25]);if(new Set(a.map(key)).size!==k)continue;try{graphBank(a);P.push(a);break}catch(e){}}return P}
function makeF(M,P,q){let H=[];for(let i=0;i<M.length;i++){let [a,b]=M[i].map(BigInt);for(let [u,v] of P[i].map(r=>r.map(BigInt))){let X=q*a+u,Y=q*b+v;H.push([q*q,q*X,q*Y,X*X,Y*Y])}}return H}
function makeT(M,P,q){let H=[];for(let i=0;i<M.length;i++){let [a,b]=M[i].map(r=>r.map(BigInt));for(let [u,v] of P[i].map(r=>r.map(BigInt))){let U=q*q+u*u,V=q*q+v*v,d=2n*U*V;let A0=(q*q-u*u)*a[0]-2n*q*u*a[1],A1=(q*q-u*u)*a[1]+2n*q*u*a[0],B0=(q*q-v*v)*b[0]-2n*q*v*b[1],B1=(q*q-v*v)*b[1]+2n*q*v*b[0];let row=[d,V*A0,V*A1,U*B0,U*B1];ck(d*d===row.slice(1).reduce((s,x)=>s+x*x,0n));H.push(row)}}return H}
function checkBank(kind,M,P,q){let k=P[0].length,n=M.length*k,graphs=P.map(graphBank),H=kind==="F"?makeF(M,P,q):makeT(M,P,q),R=facetCatalog(H,4),cts={N:n,gp:R.ct,supportTests:R.tests,facets:R.F.length,twoTwo:0,planarBothMiss:0,featureBothMiss:0,usesBothAntipodal:0,antipodalDiffNeeded:0,sharedCoordTwoTwo:0,distinctCoordTwoTwo:0};
let example=null;
for(let F of R.F){let m=new Map;for(let j of F){let i=Math.floor(j/k),b=j%k;if(!m.has(i))m.set(i,[]);m.get(i).push(b)}if(m.size!==2||[...m.values()].some(a=>a.length!==2))continue;cts.twoTwo++;let [a,b]=[...m.keys()],gs=kind==="F"?2:3,A=M[a],B=M[b],shared=kind==="F"?(A[0]===B[0]||A[1]===B[1]):A.some((p,i)=>key(p)===key(B[i])),anti=kind==="T"&&A.every((p,i)=>key(p.map(x=>-x))===key(B[i])),parallel=kind==="T"&&A.some((p,i)=>key(p)===key(B[i])||key(p.map(x=>-x))===key(B[i]));
if(shared)cts.sharedCoordTwoTwo++;if(anti)cts.usesBothAntipodal++;if(kind==="F"&&!shared||kind==="T"&&!parallel)cts.distinctCoordTwoTwo++;
let aa=[a,b].some(i=>graphs[i][0].E.has(key(m.get(i)))),bb=[a,b].some(i=>graphs[i].slice(1,gs+1).some(g=>g.E.has(key(m.get(i)))));if(!aa){cts.planarBothMiss++;if(!example)example={F,macro:[a,b],localPairs:[m.get(a),m.get(b)]};if(kind==="F"&&!shared||kind==="T"&&!parallel)throw Error("distinct macro planar miss")}
if(!bb)cts.featureBothMiss++;ck(bb,"union miss");if(anti&&!([a,b].some(i=>graphs[i].slice(1,3).some(g=>g.E.has(key(m.get(i)))))))cts.antipodalDiffNeeded++;
}
return {kind,q:String(q),M,P,cts,example,localEdges:graphs.map(g=>g.map(x=>x.E.size))}}

const P=locals(5,5),M1=[[0,0],[0,3],[4,0],[4,3],[2,1]],M2=[[0,0],[1,4],[3,2],[4,6],[5,1]],a=[1,1],b=[-1,1],na=[-1,-1],nb=[1,-1],M3=[[a,a],[a,b],[b,a],[na,na],[b,nb]],M4=[[a,a],[na,na],[a,b],[b,na],[a,na]];
let R=[checkBank("F",M1,P,1000n),checkBank("F",M2,P,1000n),checkBank("T",M3,P,1000n),checkBank("T",M4,P,1000n)];
let PA=[[1000,2000],[-1000,-2000],[-7,493],[-1,-502],[2000,-10],[-1997,10],[2999,2997],[-3000,-3004]],P2=PA.map(([u,v])=>[v,u]),M=[[a,a],[na,na],[b,a],[na,b],[na,a]],banks=[PA,P2,[[1,7]],[[13,-2]],[[-29,3]]],q=1000000,H=makeT(M,banks,BigInt(q)),K=[0,1,8,9],sg=0,checks=0;
for(let j of range(H.length))if(!K.includes(j)){let z=sign(det(K.concat(j).map(i=>H[i])));ck(z!==0&&(!sg||sg===z),"strict anti selected");sg=z;checks++}
let bad=0;for(let I of comb(range(H.length),5))if(det(I.map(i=>H[i]))===0n)bad++;ck(bad===0);let g1=graphBank(PA),g2=graphBank(P2),edgeStates=[g1,g2].map(G=>G.map(g=>g.E.has("0,1")));ck(edgeStates.every(x=>JSON.stringify(x)==="[false,false,false,true]"));
let anti={M,banks,q,facet:K,supportSign:sg,checks,bad,allBases:comb(range(H.length),5).length,edgeStates};console.log(JSON.stringify({banks:R,anti},null,2));
