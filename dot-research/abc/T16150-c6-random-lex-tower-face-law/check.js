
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
function lcm(a,b){return abs(a/gcd(a,b)*b)}
function facets(rows){let d=rows[0].length-1,N=rows.length,F=[],normal=[];for(let I of comb(N,d)){let c=support(I.map(a=>rows[a])),s=rows.filter((_,j)=>!I.includes(j)).map(r=>sig(dot(r,c)));assert(s.every(x=>x!==0),"nongp");if(s.every(x=>x===s[0])){if(s[0]<0)c=c.map(x=>-x);F.push(I);normal.push(c)}}return {F,normal}}
function subset(A,B0){return A.every(a=>B0.includes(a))}

function fsub(Q,S){let g=facets(S.map(a=>Q[a]));return {F:g.F.map(I=>I.map(i=>S[i])),normal:g.normal}}
function vis(Q,S,b){let R=S.filter(a=>a!==b),{F,normal}=fsub(Q,R);return F.filter((_,j)=>dot(normal[j],Q[b])<0n).length}
function lex(Q,O,sg){let n=Q.length,d=Q[0].length-1,L=Q.reduce((a,r)=>lcm(a,r[0]),1n),P=Q.map(r=>r.map(x=>x*L/r[0])),mx=1n;for(let I of comb(n,d+1)){let x=abs(det(I.map(a=>P[a])));assert(x!==0n);if(x>mx)mx=x}
 let base=B(d+3)*mx+1n,H=[];O.forEach((a,j)=>H[a]=B(sg[a])*base**B(n-j));return P.map((r,i)=>[...r,H[i]])}
function checkLift(Q,O,sg){let n=Q.length,d=Q[0].length-1,rows=lex(Q,O,sg),nf=facets(rows).F.length,ledger=[],f={},v={},dinc={};
 for(let s=n;s>=d+1;s--){let S=O.slice(n-s),F=fsub(Q,S).F;f[s]=F.length;assert(Array.from(S).every(a=>F.some(I=>I.includes(a))));if(s>=d+2){let b=S[0];v[s]=vis(Q,S,b);dinc[s]=F.filter(I=>I.includes(b)).length}}
 for(let s=n;s>=d+2;s--){assert(dinc[s]-v[s]===f[s]-f[s-1]);ledger.push([s,f[s],dinc[s],v[s]])}
 let t=n-1;while(t>=d+2&&sg[O[n-t]]===sg[O[0]])t--;let expected=f[n-1];for(let s=t+1;s<n;s++)expected+=v[s];expected+=t===d+1?1:f[t]-dinc[t];assert(nf===expected,"facet count");
 assert(nf<=2*f[n]+2*Object.values(v).reduce((a,b)=>a+b,0));return {rows,rec:{d,n,O,sg,t,nf,ledger}}}
function binom(n,k){if(k<0||k>n)return 0n;let z=1n;for(let j=1;j<=k;j++)z=z*B(n-j+1)/B(j);return z}
function cyclicF(d,n){let m=Math.floor(d/2);return d%2?2n*binom(n-m-1,m):binom(n-m,m)+binom(n-m-1,m-1)}
function fraction(a,b){let g=gcd(a,b);return [a/g,b/g]}
function add(a,b){return fraction(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function mul(a,b){return fraction(a[0]*b[0],a[1]*b[1])}
function fact(n){let a=1n;for(let i=2;i<=n;i++)a*=B(i);return a}
function expCyclic(d,n){let r=[B(d+2),1n];for(let s=d+2;s<=n-1;s++)r=add(r,[B(d)*cyclicF(d,s),B(s)]);return r}
function allOrders(d,n){let Q=Array.from({length:n},(_,i)=>Array.from({length:d+1},(_,j)=>B(i+1)**B(j))),M=new Map(),tests=0;
 for(let s=d+1;s<=n;s++)for(let S of comb(n,s)){let F=fsub(Q,S).F;assert(B(F.length)===cyclicF(d,s));let v={};if(s>=d+2){let total=0;for(let b of S){let x=vis(Q,S,b),di=F.filter(I=>I.includes(b)).length,sm=fsub(Q,S.filter(a=>a!==b)).F.length;assert(di-x===F.length-sm);v[b]=x;total+=x;tests++}assert(total===d*F.length-s*(F.length-Number(cyclicF(d,s-1))))}M.set(key(S),v)}
 let count=0,sum=0,lo=Infinity,hi=0;function go(S,c){if(S.length===d+1){let f=Number(cyclicF(d,n-1))+c+1;sum+=f;count++;lo=Math.min(lo,f);hi=Math.max(hi,f);return}
 for(let b of S)go(S.filter(a=>a!==b),c+(S.length===n?0:M.get(key(S))[b]))}
 go(Array.from({length:n},(_,i)=>i),0);let ex=expCyclic(d,n);assert(B(sum)*ex[1]===B(count)*ex[0]);return {d,n,count,tests,sum,min:lo,max:hi,expected:ex.map(String)}}
let seed=67932;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
function perm(n){let A=Array.from({length:n},(_,i)=>i);for(let j=n-1;j>0;j--){let k=rnd()%(j+1);[A[j],A[k]]=[A[k],A[j]]}return A}
function tower(n,D,mode){let rows=Array.from({length:n},(_,i)=>[1n,B(i),B(i*i)]),stages=[];for(let d=2;d<D;d++){let O=perm(n),sg=O.map(()=>mode==="same"?1:(rnd()>>>30&1?1:-1)),r=checkLift(rows,O,sg);rows=r.rows;stages.push(r.rec)}return {n,D,mode,stages,finalRowBits:Math.max(...rows.flat().map(a=>abs(a).toString(2).length))}}
let tab={};function E(D,n){let key=D+","+n;if(tab[key])return tab[key];if(D===2)return [B(n),1n];let r=[B(D+1),1n];for(let s=D+1;s<n;s++)r=add(r,mul([B(D-1),B(s)],E(D-1,s)));tab[key]=r;return r}
let expect=[];for(let D=2;D<=8;D++)for(let n of [D+1,D+2,12,20,40])if(n>=D+1){let r=E(D,n);assert(r[0]<=fact(D-1)*B(n)*r[1]);expect.push({D,n,F:r.map(String)})}
let out={cyclicAllOrders:[allOrders(2,7),allOrders(3,8),allOrders(4,8),allOrders(5,9)],towers:[tower(8,4,"same"),tower(9,5,"same"),tower(9,5,"mixed"),tower(10,6,"mixed"),tower(8,6,"same")],expect};
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(out));