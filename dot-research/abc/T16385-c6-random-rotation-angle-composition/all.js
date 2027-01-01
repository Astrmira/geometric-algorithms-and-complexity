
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


function diff(p,q){return p.slice(1).map((x,i)=>x*q[0]-q[i+1]*p[0])}
let seed=712939;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
function rot(P,d){
 let M=Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>BigInt(i===j))),den0=1n;
 for(let i=0;i<d;i++)for(let j=i+1;j<d;j++){
  let a=BigInt(1+rnd()%7),b=BigInt(1+rnd()%9),den=a*a+b*b,c=a*a-b*b,s=2n*a*b;if(rnd()%2)s=-s;
  let I=M[i].slice(),J=M[j].slice();M=M.map((r,k)=>k===i?I.map((x,h)=>c*x-s*J[h]):k===j?J.map((x,h)=>s*I[h]+c*x):r.map(x=>den*x));den0*=den;
 }
 for(let i=0;i<d;i++)for(let j=0;j<d;j++)assert(dot(M[i],M[j])===(i===j?den0*den0:0n));
 return P.map(p=>prim([p[0]*den0,...M.map(r=>dot(r,p.slice(1)))]));
}
function moment(n,d){return Array.from({length:n},(_,i)=>Array.from({length:d+1},(_,j)=>BigInt(i)**BigInt(j)))}
function bank(d,m,k){
 let U=moment(m,d),C=comb(m*k,d),tries=0,X,pred;
 for(;;){
   tries++;let ok=true;X=Array.from({length:m},()=>rot(moment(k,d),d));pred=[];
   for(let I of C){let G=new Map();for(let j of I){let i=Math.floor(j/k),a=j%k,L=G.get(i)||[];L.push(a);G.set(i,L);}
     let S=[...G.keys()],rows=S.slice(1).map(i=>diff(U[i],U[S[0]]));
     for(let [i,L] of G)for(let j of L.slice(1))rows.push(diff(X[i][j],X[i][L[0]]));
     assert(rows.length===d-1);let n=support(rows);if(n.every(x=>x===0n)){ok=false;break;}
     let O=U.filter((_,j)=>!G.has(j)).map(p=>dot(n,diff(p,U[S[0]])));
     for(let [i,L] of G)for(let a=0;a<k;a++)if(!L.includes(a))O.push(dot(n,diff(X[i][a],X[i][L[0]])));
     if(O.some(x=>x===0n)){ok=false;break;}
     let yes=O.every(x=>x>0n)||O.every(x=>x<0n);
     let typ=[...G.values()].map(L=>L.length).sort((a,b)=>b-a).join("+");pred.push({I,yes,typ});
   }if(ok)break;assert(tries<50);
 }
 function actual(D,early){let P=U.flatMap((u,i)=>X[i].map(x=>prim([D*x[0],...u.slice(1).map((z,l)=>D*x[0]*z+x[l+1])])));
 let count={},F=[];
 for(let q of pred){let h=support(q.I.map(i=>P[i]));let O=P.map((p,i)=>q.I.includes(i)?null:dot(h,p)).filter(x=>x!==null);
   if(O.some(x=>x===0n)||(O.every(x=>x>0n)||O.every(x=>x<0n))!==q.yes){if(early)return null;throw Error("mismatch");}
   if(q.yes){count[q.typ]=(count[q.typ]||0)+1;F.push(q.I);}
 }return {count,F,P};
 }
 let D=2n,rounds=1,R;for(;;){R=actual(D,true);if(R)break;D*=2n;rounds++;assert(rounds<80);}
 let R2=actual(D*1048576n,false);assert(JSON.stringify(R.F)===JSON.stringify(R2.F));
 return {d,m,k,candidates:C.length,tries,rounds,facets:R.F.length,counts:R.count,macro:U.map(r=>r.map(String)),local:X.map(Q=>Q.map(r=>r.map(String))),actualFacets:R.F};
}
let result=[[2,3,3],[2,4,4],[3,4,4],[3,5,5],[4,5,5],[4,6,5]].map(z=>bank(...z));
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(result));
