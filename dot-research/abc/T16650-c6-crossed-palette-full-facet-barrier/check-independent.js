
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


function test(R){
 let out=[];for(let bank of R){let {m,k,N}=bank,P=bank.coordinates.map(r=>r.map(BigInt)),A=Array.from({length:Math.floor(m/2)},(_,i)=>2*i),B0=Array.from({length:Math.floor(k/2)},(_,j)=>2*j),S=A.flatMap(i=>B0.map(j=>i*k+j)),cyc=0,candidates=0;
  for(let a=0;a<m;a++){let d=comb(k,5).map(I=>det(I.map(i=>P[a*k+i])));assert(!d.length||d.every(x=>x!==0n&&sig(x)===sig(d[0])),"row cyclic");cyc+=d.length}
  for(let b=0;b<k;b++){let d=comb(m,5).map(I=>det(I.map(i=>P[i*k+b])));assert(!d.length||d.every(x=>x!==0n&&sig(x)===sig(d[0])),"col cyclic");cyc+=d.length}
  for(let I0 of comb(S.length,4)){let I=I0.map(i=>S[i]),c=support(I.map(i=>P[i]));assert(c.some(x=>x!==0n),"candidate rank");let o=P.filter((_,i)=>!I.includes(i)).map(r=>dot(c,r));assert(o.some(x=>x>0n)&&o.some(x=>x<0n),"could be supporting");candidates++}
  out.push({m,k,N,selected:S.length,cyclicFive:cyc,nonfacetChecks:candidates});
 }return out;
}
if(typeof module!=="undefined"&&require.main===module){const fs=require("fs"),R=JSON.parse(fs.readFileSync(process.argv[2],"utf8"));console.log(JSON.stringify(test(R)));}