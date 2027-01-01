'use strict';
const A=(x,m)=>{if(!x)throw Error(m||'assert')};
function base(){return [[1,0,-1],[0,1,1],[0,2,-1],[2,0,1],[2,1,-1],[1,2,1]].map(([b,c,s])=>({b:BigInt(b),c:BigInt(c),s}));}
function coords(p){return [p.b+p.c,p.b,p.c];}
function pairs(P){let R=[],J=P.map(()=>[-1,-1,-1]),G=P.map(()=>[]);for(let k=0;k<3;k++){let M=new Map;P.forEach((p,i)=>{let x=coords(p)[k].toString();if(!M.has(x))M.set(x,[]);M.get(x).push(i);});
 for(let [level,I]of M){A(I.length===2&&P[I[0]].s===-P[I[1]].s);let r=R.length;R.push({k,I,level});J[I[0]][k]=J[I[1]][k]=r;G[I[0]].push(I[1]);G[I[1]].push(I[0]);}}
 A(G.every(L=>new Set(L).size===3));return {R,J,G};}
function glue(P,r){let p=P[r],H=base(),j=H.findIndex(q=>q.s===-p.s),q=H[j],M=Array.from({length:3},(_,k)=>new Set(P.map(t=>coords(t)[k].toString()))),X=null,s=1n;
 for(;;s++){let L=H.map(v=>({b:p.b+s*(v.b-q.b),c:p.c+s*(v.c-q.c),s:v.s})),ok=true;for(let i=0;i<L.length&&ok;i++)for(let k=0;k<3;k++){let a=coords(L[i])[k],b=coords(p)[k];if(a!==b&&M[k].has(a.toString()))ok=false;}
  if(ok){X=L;break;}}
 return {P:P.filter((_,i)=>i!==r).concat(X.filter((_,i)=>i!==j)),scale:s.toString()};}
function ranks(P){return Array.from({length:3},(_,k)=>{let I=P.map((_,i)=>i).sort((i,j)=>{let a=coords(P[i])[k],b=coords(P[j])[k];if(a!==b)return a<b?-1:1;return k===0?P[i].s-P[j].s:P[j].s-P[i].s;});let R=P.map(()=>0);I.forEach((x,i)=>R[x]=i);return {I,R};});}
function connected(G,skip){let a=G.findIndex((_,i)=>i!==skip),S=new Set([a]),Q=[a];for(let t=0;t<Q.length;t++)for(let b of G[Q[t]])if(b!==skip&&!S.has(b)){S.add(b);Q.push(b);}return S.size===G.length-(skip<0?0:1);}
function perturb(P,J,R,r){let n=P.length,m=R.length,removed=new Set(J[r]),G=Array.from({length:m},()=>[]),X=Array(n).fill(0n),Y=Array(n).fill(0n);
 for(let i=0;i<n;i++)if(i!==r)for(let k=1;k<3;k++){let a=J[i][0],b=J[i][k],E={a,b,i,k};G[a].push(E);G[b].push(E);}
 let L=[...removed],N=Array(m).fill(null),seen=new Set(L);
 for(let t=0;t<L.length;t++)for(let E of G[L[t]]){let b=E.a===L[t]?E.b:E.a;if(!seen.has(b)){seen.add(b);L.push(b);N[b]=E;}}
 A(L.length===m);let flow=Array.from({length:m},(_,i)=>removed.has(i)?0n:1n);
 for(let k=L.length-1;k>=0;k--){let v=L[k],E=N[v];if(!E)continue;let s=flow[v]*(v===E.a?1n:-1n),p=v===E.a?E.b:E.a;(E.k===1?X:Y)[E.i]+=s;flow[p]+=flow[v];}
 A([...flow].filter((_,i)=>removed.has(i)).reduce((a,b)=>a+b,0n)===BigInt(m-3));
 let D=P.map((p,i)=>({b:BigInt(p.s)*X[i],c:BigInt(p.s)*Y[i],s:p.s}));
 for(let [j,{k,I}]of R.entries())if(!removed.has(j)){let [a,b]=I.sort((i,j)=>k===0?P[i].s-P[j].s:P[j].s-P[i].s);A(coords(D[b])[k]-coords(D[a])[k]===1n);}
 let Z=D.flatMap(coords).reduce((m,x)=>{let a=x<0n?-x:x;return a>m?a:m;},0n),T=2n*Z+1n;
 let Q=P.map((p,i)=>({b:T*p.b+D[i].b,c:T*p.c+D[i].c,s:p.s}));
 return {Q,T};
}
let P=base(),out={sizes:[],targets:0,pairConsistency:0,cancellationPrefixes:0,connectivity:0,deletions:0,strictPairChecks:0,maxCoord:'0',maxScale:'0',maxPerturb:'0',base:null};
for(let iter=0;iter<=24;iter++){let n=P.length,{R,J,G}=pairs(P),K=ranks(P);A(connected(G,-1));for(let r=0;r<n;r++){A(connected(G,r));out.connectivity++;}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let d=K[0].R[i]<K[0].R[j];A(K[1].R[i]<K[1].R[j]===d||K[2].R[i]<K[2].R[j]===d);out.pairConsistency++;}
 for(let k=0;k<3;k++){let s=0;for(let i of K[k].I){s+=P[i].s;A(k===0?s<=0:s>=0);out.cancellationPrefixes++;}A(s===0);}
 for(let r=0;r<n;r++){let {Q,T}=perturb(P,J,R,r);out.deletions++;if(T>BigInt(out.maxPerturb))out.maxPerturb=T.toString();for(let i=0;i<n;i++)if(i!==r)for(let j=i+1;j<n;j++)if(j!==r)for(let k=0;k<3;k++){let a=coords(Q[i])[k],b=coords(Q[j])[k];A(a!==b&&(a<b)===(K[k].R[i]<K[k].R[j]),'strict');out.strictPairChecks++;}}
 let C=P.flatMap(coords).map(x=>x<0n?-x:x).reduce((a,b)=>a>b?a:b,0n);if(C>BigInt(out.maxCoord))out.maxCoord=C.toString();out.targets++;
 if(iter===0)out.base={P:P.map(p=>[p.b.toString(),p.c.toString(),p.s]),orders:K.map(p=>p.I)};
 out.sizes.push({n,pairs:R.length,coordMax:C.toString()});
 if(iter<24){let {P:Q,scale}=glue(P,(iter*13+1)%n);P=Q;if(BigInt(scale)>BigInt(out.maxScale))out.maxScale=scale;}
}
console.log(JSON.stringify(out,null,2));