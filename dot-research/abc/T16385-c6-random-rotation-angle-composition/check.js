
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
function rot(r){
 // Six rational plane rotations; same orthogonal matrix applied to all vertices.
 let M=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>BigInt(i===j)));
 let d=1n;
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
  let a=BigInt(1+rnd()%11),b=BigInt(1+rnd()%13),den=a*a+b*b,c=a*a-b*b,s=2n*a*b;if(rnd()%2)s=-s;
  let I=M[i].slice(),J=M[j].slice();
  M=M.map((row,k)=>k===i?I.map((x,h)=>c*x-s*J[h]):k===j?J.map((x,h)=>s*I[h]+c*x):row.map(x=>den*x));d*=den;
 }
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)assert(dot(M[i],M[j])===(i===j?d*d:0n));
 return r.map(p=>prim([p[0]*d,...M.map(row=>dot(row,p.slice(1)))]));
}
let seed=993641;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
function bank(m,k,mode){
 const U=mode==="cyclic"?Array.from({length:m},(_,i)=>[1n,B(i),B(i*i),B(i)**3n,B(i)**4n]):Array.from({length:m},(_,i)=>[1n,B(i),B(i*i),B(rnd()%31)-15n,B(rnd()%37)-18n]);
 assert(comb(m,5).every(I=>det(I.map(i=>U[i]))!==0n));
 let tries=0,X,C=comb(k,2),ledger,PRED;
 for(;;){tries++;X=Array.from({length:m},(_,i)=>rot(Array.from({length:k},(_,j)=>[1n,B(j),B(j*j),B(j)**3n,B(j)**4n])));
 ledger=[];PRED=[];
 let ok=true;
 for(let [i,j] of comb(m,2))for(let e of C)for(let f of C){
   let n=support([diff(U[j],U[i]),diff(X[i][e[1]],X[i][e[0]]),diff(X[j][f[1]],X[j][f[0]])]);
   if(n.every(x=>x===0n)){ok=false;continue}
   let o=U.filter((_,h)=>h!==i&&h!==j).map(p=>dot(n,diff(p,U[i])));
   let a=X[i].filter((_,h)=>!e.includes(h)).map(p=>dot(n,diff(p,X[i][e[0]])));
   let b=X[j].filter((_,h)=>!f.includes(h)).map(p=>dot(n,diff(p,X[j][f[0]])));
   let L=[...o,...a,...b];if(L.some(x=>x===0n)){ok=false;continue}
   let yes=L.every(x=>x>0n)||L.every(x=>x<0n);
   if(yes)PRED.push([i,j,e,f]);
   ledger.push({I:[i*k+e[0],i*k+e[1],j*k+f[0],j*k+f[1]],yes});
 }
 if(ok)break;assert(tries<50);
 }
 assert(ledger.length===comb(m,2).length*C.length*C.length);
 let D=2n,rounds=1,actual,P;
 for(;;){
   P=U.flatMap((u,i)=>X[i].map(x=>prim([D*x[0],...u.slice(1).map((z,l)=>D*x[0]*z+x[l+1])])));
   actual=[];let good=true;
   for(let entry of ledger){let n=support(entry.I.map(i=>P[i]));if(n.every(x=>x===0n)){good=false;break}
      let o=P.filter((_,i)=>!entry.I.includes(i)).map(p=>dot(n,p));let yes=o.every(x=>x>0n)||o.every(x=>x<0n);
      if(o.some(x=>x===0n)||yes!==entry.yes){good=false;break}if(yes)actual.push(entry.I);
   }
   if(good)break;D*=2n;rounds++;assert(rounds<100);
 }
 // exact repeat at a much smaller epsilon, not a proof for all small parameters.
 let D2=D*1048576n,P2=U.flatMap((u,i)=>X[i].map(x=>prim([D2*x[0],...u.slice(1).map((z,l)=>D2*x[0]*z+x[l+1])])));
 for(let entry of ledger){let n=support(entry.I.map(i=>P2[i])),o=P2.filter((_,i)=>!entry.I.includes(i)).map(p=>dot(n,p));assert(o.every(x=>x!==0n));assert((o.every(x=>x>0n)||o.every(x=>x<0n))===entry.yes);}
 return {m,k,mode,tries,candidates:ledger.length,macroPairs:comb(m,2).length,rounds,facets22:actual.length,predictedByMacro:comb(m,2).map(([i,j])=>PRED.filter(q=>q[0]===i&&q[1]===j).length),U:U.map(r=>r.map(String)),X:X.map(Q=>Q.map(r=>r.map(String))),actual};
}
let result=[[5,5,"cyclic"],[5,6,"cyclic"],[6,5,"cyclic"],[6,6,"cyclic"],[7,5,"shadow"],[7,6,"shadow"]].map(z=>bank(...z));
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(result));
