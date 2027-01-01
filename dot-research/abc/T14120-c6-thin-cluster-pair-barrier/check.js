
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

function thinGraphs(P){let G=[skeleton(P,(b,c)=>[1n,b,c]),skeleton(P,(b,c)=>[1n,b,c,b*b]),skeleton(P,(b,c)=>[1n,b,c,c*c]),skeleton(P,(b,c)=>[1n,b,c,b*c])];ck([...G[0].E].every(k=>G.slice(1).every(g=>g.E.has(k))));return G}
function thinLocals(m,k){let P=[];for(let i=0;i<m;i++)for(let tries=0;;tries++){ck(tries<10000);let a=range(k).map(()=>[(rnd()%51)-25,(rnd()%51)-25]);if(new Set(a.map(x=>x[0])).size!==k)continue;try{thinGraphs(a);P.push(a);break}catch(e){}}return P}
function thinF(M,P,W,Z,q){let H=[];for(let i=0;i<M.length;i++){let [x,y]=M[i].map(BigInt),[wx,wy]=W[i].map(BigInt),[zx,zy]=Z[i].map(BigInt);for(let [b,c] of P[i].map(r=>r.map(BigInt))){let D=q*q,X=D*x+q*wx*b+zx*c,Y=D*y+q*wy*b+zy*c;H.push([D*D,D*X,D*Y,X*X,Y*Y])}}return H}
function thinT(M,P,W,Z,q){let H=[];for(let i=0;i<M.length;i++){let [a,b]=M[i].map(r=>r.map(BigInt)),[wx,wy]=W[i].map(BigInt),[zx,zy]=Z[i].map(BigInt);for(let [s,t] of P[i].map(r=>r.map(BigInt))){let D=q*q,DD=D*D,u=q*wx*s+zx*t,v=q*wy*s+zy*t,U=DD+u*u,V=DD+v*v,den=2n*U*V;
let A0=(DD-u*u)*a[0]-2n*D*u*a[1],A1=(DD-u*u)*a[1]+2n*D*u*a[0],B0=(DD-v*v)*b[0]-2n*D*v*b[1],B1=(DD-v*v)*b[1]+2n*D*v*b[0],row=[den,V*A0,V*A1,U*B0,U*B1];ck(den*den===row.slice(1).reduce((s,x)=>s+x*x,0n));H.push(row)}}return H}
function thinBank(kind,M,P,W,Z,q){let k=P[0].length,n=M.length*k,G=P.map(thinGraphs),H=kind==="F"?thinF(M,P,W,Z,q):thinT(M,P,W,Z,q),R=facetCatalog(H,4),ct={N:n,gp:R.ct,sides:R.tests,facets:R.F.length,twoTwo:0,firstMiss:0,firstSecondMiss:0,allMiss:0},examples={};for(let F of R.F){let m=new Map;for(let r of F){let i=Math.floor(r/k),j=r%k;if(!m.has(i))m.set(i,[]);m.get(i).push(j)}if(m.size!==2||[...m.values()].some(x=>x.length!==2))continue;ct.twoTwo++;let a=[...m.keys()],yes=range(3).map(j=>a.some(i=>G[i][j+1].E.has(key(m.get(i)))));if(!yes[0]){ct.firstMiss++;if(!examples.first)examples.first={F,parents:a,yes}}if(!yes[0]&&!yes[1]){ct.firstSecondMiss++;if(!examples.second)examples.second={F,parents:a,yes}}if(!yes[0]&&!yes[1]&&(kind==="F"||!yes[2]))ct.allMiss++;ck(ct.allMiss===0,"thin feature miss")}
return {kind,M,P,W,Z,q:String(q),ct,examples}}
function marked(kind,M,P,W,Z,q,K){let H=kind==="F"?thinF(M,P,W,Z,q):thinT(M,P,W,Z,q),sg=0,tests=0;for(let j of range(H.length))if(!K.includes(j)){let x=sign(det(K.concat(j).map(i=>H[i])));ck(x!==0&&(!sg||sg===x),"marked strict");sg=x;tests++}let bad=0,base=0;for(let I of comb(range(H.length),5)){base++;if(det(I.map(i=>H[i]))===0n)bad++}
let G=P.slice(0,2).map(thinGraphs),edgeStates=G.map(g=>g.map(x=>x.E.has("0,1")));return {kind,M,P,W,Z,q:String(q),K,tests,sg,base,bad,edgeStates}}

const P=thinLocals(5,5),M1=[[0,0],[0,3],[4,0],[4,3],[2,1]],M2=[[0,0],[1,4],[3,2],[4,6],[5,1]],A=[1,1],B=[-1,1],N=[-1,-1],M3=[[A,A],[N,N],[B,A],[N,B],[N,A]],M4=[[A,A],[A,B],[B,A],[N,N],[B,N]],v=(a)=>Array(5).fill(a);
let R=[thinBank("F",M1,P,v([0,1]),v([1,0]),1000n),thinBank("F",M2,P,v([1,2]),v([0,1]),1000n),thinBank("T",M3,P,v([1,1]),v([1,-1]),1000n),thinBank("T",M4,P,v([0,1]),v([1,0]),1000n)];
let J=[[1000,1000],[-1000,-1000],[-7,2493],[-1,-2502],[2000,1990],[-1997,-1990],[2999,-3003],[-3000,2996]],J2=J.map(([b,c])=>[2*b,c]),K=[0,1,8,9],banks=[J,J2,[[13,7]],[[2,-5]],[[9,3]]],Q=[[1000,-2000],[-1000,2000],[-7,493],[-1,-502],[2000,-10],[-1997,10],[2999,2997],[-3000,-3004]],Q2=Q.map(([b,c])=>[b,-c]),BA=[Q,Q2,[[1,7]],[[13,-2]],[[-29,3]]];
let E=[marked("F",M1,banks,v([0,1]),v([1,0]),1000000n,K),marked("T",[[A,A],[A,B],[B,A],[B,N],[N,N]],banks,v([0,1]),v([1,0]),1000000n,K),marked("T",M3,BA,v([1,1]),v([1,-1]),1000000n,K)];
ck(E.every(x=>x.bad===0));ck(E.slice(0,2).every(x=>x.edgeStates.every(y=>!y[0]&&!y[1]&&y[2])));ck(E[2].edgeStates.every(y=>!y[0]&&!y[1]&&!y[2]&&y[3]));console.log(JSON.stringify({banks:R,sharp:E},null,2));
