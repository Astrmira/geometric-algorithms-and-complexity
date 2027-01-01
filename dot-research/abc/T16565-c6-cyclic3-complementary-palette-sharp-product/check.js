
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


function bank(P){
 let n=P.length,F=[],G=[Array(n).fill(0),Array(n).fill(0)],rankGP=0;
 for(let I of comb(n,5)){assert(det(I.map(i=>P[i]))!==0n,"affine GP");rankGP++}
 for(let I of comb(n,4)){let c=support(I.map(i=>P[i])),O=P.filter((_,i)=>!I.includes(i)).map(p=>dot(c,p));if(O.every(x=>x>0n)||O.every(x=>x<0n)){
   if(O[0]<0n)c=c.map(z=>-z);assert(c[4]!==0n);let s=c[4]>0n?0:1;F.push({I,s});
   for(let [i,j] of comb(4,2)){let a=I[i],b=I[j];G[s][a]|=1<<b;G[s][b]|=1<<a;}
 }}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
   let shared=!!((G[0][i]>>j)&1)&&!!((G[1][i]>>j)&1),boundary=i===0||j===n-1||j===i+1;assert(shared===boundary,"shared projected edges");
 }
 let capChecks=0;
 for(let R of G)for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)for(let l=k+1;l<n;l++){if(((R[i]>>k)&1)&&((R[j]>>l)&1))assert((R[i]>>l)&1,"geometric capped");capChecks++;}
 return {F,G,rankGP,capChecks};
}
function clique(G){let n=G.length,best=0;function pop(x){let c=0;while(x){c++;x&=x-1;}return c}
 function go(S,k){if(k+pop(S)<=best)return;if(!S){best=Math.max(best,k);return}
 while(S){if(k+pop(S)<=best)return;let z=S&-S,i=31-Math.clz32(z);S^=z;go(S&G[i],k+1);}}
 go((1<<n)-1,0);return best}
function complement(G){let n=G.length;return G.map((r,i)=>((1<<n)-1)&~(1<<i)&~r)}
function independent(G){return clique(complement(G))}
function induced(G,I){return I.map(i=>I.reduce((r,j,h)=>r|(((G[i]>>j)&1)<<h),0))}
function capOK(G){let n=G.length;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)for(let l=k+1;l<n;l++)if(((G[i]>>k)&1)&&((G[j]>>l)&1)&&!((G[i]>>l)&1))return false;return true}
function finish(G){
 let n=G[0].length,R=G.map(g=>g.slice()),added=0;
 for(let len=n-1;len>=1;len--)for(let i=0;i+len<n;i++){
  let j=i+len;if(((R[0][i]|R[1][i])>>j)&1)continue;
  function safe(s){
   for(let a=i+1;a<j;a++)for(let b=j+1;b<n;b++)if(((R[s][a]>>b)&1)&&((R[1-s][i]>>b)&1))return false;
   for(let a=0;a<i;a++)for(let b=i+1;b<j;b++)if(((R[s][a]>>b)&1)&&((R[1-s][a]>>j)&1))return false;
   return true;
  }
  let s=safe(0)?0:1;assert(safe(s),"completion contradiction");R[s][i]|=1<<j;R[s][j]|=1<<i;added++;
 }
 assert(capOK(R[0])&&capOK(R[1]));assert(R[0].every((x,i)=>x===complement(R[1])[i]));
 return {R,added};
}
function exactHoles(G){let n=G.length,h=0;
 for(let S=0;S<(1<<n);S++){let V=[];for(let i=0;i<n;i++)if((S>>i)&1)V.push(i);if(V.length<5)continue;
  if(!V.every(i=>V.filter(j=>(G[i]>>j)&1).length===2))continue;
  let seen=new Set([V[0]]),Q=[V[0]];for(let h=0;h<Q.length;h++)for(let j of V)if(((G[Q[h]]>>j)&1)&&!seen.has(j)){seen.add(j);Q.push(j)}
  assert(Q.length!==V.length,"induced cycle");h++;
 }return h;
}
let seed=873909;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
function random(n){for(let trial=0;;trial++){let P=Array.from({length:n},(_,i)=>[1n,B(i),B(i*i),B(i)**3n,B(rnd()%100003)-50001n]);if(comb(n,5).every(I=>det(I.map(i=>P[i]))!==0n))return P;assert(trial<50);}}
function arbitrary(n){
 let P=random(n),r=bank(P),I=Array.from({length:n},(_,i)=>i).filter(i=>i>0&&i<n-1&&(i%2)),J=r.G.map(G=>induced(G,I));
 assert(J[0].every((x,i)=>(x&J[1][i])===0));
 let f=finish(J),a=independent(r.G[0]),b=independent(r.G[1]),ac=independent(f.R[0]),bc=independent(f.R[1]);assert(ac*bc>=I.length&&a*b>=I.length);exactHoles(f.R[0]);exactHoles(f.R[1]);
 return {n,facets:r.F.length,rankGP:r.rankGP,capChecks:r.capChecks,a,b,I,ac,bc,added:f.added,coords:P.map(r=>r.map(String)),G:r.G,R:f.R};
}
function blocks(m,k){
 let n=m*k,M=Math.max(m,k),K=4n*B(m*m),D=B(100*M**4),P,tries=0,ddChecks=0;
 for(;;){tries++;P=Array.from({length:n},(_,i)=>{let a=B(Math.floor(i/k)),u=B(i%k),t=D*a+u;return [D**4n,D**3n*t,D**2n*t*t,D*t**3n,t**4n+K*u*u*D*D-2n*u**4n]});
 let good=true;for(let I of comb(n,5)){let x=det(I.map(i=>P[i]));ddChecks++;let expected=Math.floor(I[1]/k)===Math.floor(I[3]/k)?-1:1;if(sig(x)!==expected){good=false;break}}
 if(good)break;D*=2n;assert(tries<50);}
 let r=bank(P),a=independent(r.G[0]),b=independent(r.G[1]);let edges=[0,0];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let boundary=i===0||j===n-1||j===i+1,same=Math.floor(i/k)===Math.floor(j/k);for(let s=0;s<2;s++){assert(!!((r.G[s][i]>>j)&1)===(boundary||(s===0?!same:same)));if((r.G[s][i]>>j)&1)edges[s]++;}}
 assert(a===Math.ceil(k/2)&&b===m);
 return {m,k,n,K:String(K),D:String(D),tries,ddChecks,facets:r.F.length,capChecks:r.capChecks,a,b,edges,coords:P.map(r=>r.map(String)),G:r.G};
}
function allPartial(n){
 let E=[],idx=Array.from({length:n},()=>Array(n).fill(-1));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){idx[i][j]=E.length;E.push([i,j]);}
 let Q=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)for(let l=k+1;l<n;l++)Q.push([idx[i][k],idx[j][l],idx[i][l]]);
 let total=0,maxAdded=0,full=0,minProduct=n*n;
 for(let p=0;p<3**E.length;p++){let z=p,V=[];for(let i=0;i<E.length;i++){V.push(z%3);z=Math.floor(z/3)}
  if(!Q.every(([a,b,c])=>V[a]===2||V[a]!==V[b]||V[c]===V[a]))continue;
  let G=[Array(n).fill(0),Array(n).fill(0)];for(let i=0;i<E.length;i++)if(V[i]!==2){let [a,b]=E[i];G[V[i]][a]|=1<<b;G[V[i]][b]|=1<<a;}
  let f=finish(G);total++;maxAdded=Math.max(maxAdded,f.added);let a=independent(f.R[0]),b=independent(f.R[1]);assert(a*b>=n);minProduct=Math.min(minProduct,a*b);if(!f.added){full++;exactHoles(f.R[0]);exactHoles(f.R[1]);}
 }return {n,total,full,maxAdded,minProduct};
}
let result={partial:[allPartial(4),allPartial(5)],arbitrary:[],blocks:[]};
for(let n=5;n<=13;n++)for(let i=0;i<4;i++)result.arbitrary.push(arbitrary(n));
for(let [m,k] of [[3,3],[3,4],[4,4],[4,5],[5,5]])result.blocks.push(blocks(m,k));
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(result));
