'use strict';
// Pure rational multi-view spectral recovery on fully positive component laws.
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function rat(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}const g=gcd(n,d);return[n/g,d/g]}
const A=(x,y)=>rat(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),M=(x,y)=>rat(x[0]*y[0],x[1]*y[1]),D=(x,y)=>rat(x[0]*y[1],x[1]*y[0]),N=x=>[-x[0],x[1]],S=(x,y)=>A(x,N(y)),cmp=(x,y)=>x[0]*y[1]<y[0]*x[1]?-1:x[0]*y[1]>y[0]*x[1]?1:0,zero=rat(0),one=rat(1),sum=L=>L.reduce(A,zero),key=x=>x.join('/');
const id=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?one:zero));
function tr(A){return A[0].map((_,i)=>A.map(v=>v[i]))}
function mm(A,B){return A.map(v=>B[0].map((_,i)=>sum(v.map((x,j)=>M(x,B[j][i])))))}
function rank(A){let R=A.map(x=>x.slice()),k=0;for(let j=0;j<R[0].length&&k<R.length;j++){const t=R.findIndex((v,i)=>i>=k&&v[j][0]);if(t<0)continue;[R[k],R[t]]=[R[t],R[k]];const z=R[k][j];R[k]=R[k].map(x=>D(x,z));for(let i=k+1;i<R.length;i++){const x=R[i][j];R[i]=R[i].map((y,l)=>S(y,M(x,R[k][l])))}k++}return k}
function inv(A){const n=A.length,B=A.map((v,i)=>[...v,...id(n)[i]]);
 for(let j=0;j<n;j++){const k=B.findIndex((v,i)=>i>=j&&v[j][0]);if(k<0)throw Error('singular');[B[k],B[j]]=[B[j],B[k]];const z=B[j][j];B[j]=B[j].map(x=>D(x,z));for(let i=0;i<n;i++)if(i!==j){const x=B[i][j];B[i]=B[i].map((y,k)=>S(y,M(x,B[j][k])))}}return B.map(v=>v.slice(n))}
function nullVector(A){const R=A.map(v=>v.slice()),n=A.length,piv=[];let k=0;for(let j=0;j<n&&k<n;j++){const i=R.findIndex((v,t)=>t>=k&&v[j][0]);if(i<0)continue;[R[i],R[k]]=[R[k],R[i]];const z=R[k][j];R[k]=R[k].map(x=>D(x,z));for(let h=0;h<n;h++)if(h!==k){const z=R[h][j];R[h]=R[h].map((x,t)=>S(x,M(z,R[k][t])))}piv.push(j);k++}
 if(k!==n-1)return null;const f=Array.from({length:n},(_,i)=>i).find(i=>!piv.includes(i)),x=Array(n).fill(zero);x[f]=one;for(let i=0;i<piv.length;i++)x[piv[i]]=N(R[i][f]);return x}
function chooseCols(A){const r=rank(A),J=[];for(let j=0;j<A[0].length;j++){const B=A.map(v=>[...J,j].map(i=>v[i]));if(rank(B)>J.length)J.push(j);if(J.length===r)break}return J}
function tuples(M){let A=[[]];for(const m of M)A=A.flatMap(a=>m.map(x=>[...a,x]));return A}
function test(r,p){
 const base=[[[6,1,2],[2,7,1],[1,2,8]],[[4,2,1],[1,6,3],[2,1,7]],[[1,1,2],[1,2,1],[2,1,1]],[[3,2,1],[1,3,2],[2,1,3]]];
 const W=base.map((B,i)=>B.slice(0,r).map((v,z)=>v.map((x,k)=>i!==2?x+(p*(i+z+k+1))%2:x)));
 const all=tuples(Array.from({length:4},()=>[0,1,2])),bank=all.map(x=>({x,w:W[0].reduce((a,_,z)=>a+(z+1)*W.reduce((s,V,i)=>s*V[z][x[i]],1),0)})),total=bank.reduce((s,t)=>s+t.w,0);
 const pair=(i,j,phi)=>Array.from({length:3},(_,a)=>Array.from({length:3},(_,b)=>rat(bank.filter(t=>t.x[i]===a&&t.x[j]===b).reduce((s,t)=>s+BigInt(t.w)*(phi?phi[t.x[2]]:1n),0n),total)));
 const P=pair(0,1,null);if(rank(P)!==r)throw Error('rank');const J=chooseCols(P),Pj=P.map(v=>J.map(j=>v[j])),I=chooseCols(tr(Pj)),B=inv(I.map(i=>Pj[i])),extended=mm(Pj,B);
 let rec=null,tries=0;
 for(let t=0;t<8;t++){tries++;const phi=[1n,BigInt(t),BigInt(t*t)],K=mm(I.map(i=>J.map(j=>pair(0,1,phi)[i][j])),B);
  // Small PURE rational-root check only: search admissible bounded probabilities
  // (general algorithm uses exact polynomial factoring over Q).
  const roots=new Map;for(let den=1;den<=12;den++)for(let num=0;num<=Math.max(1,t*t)*den;num++){const λ=rat(num,den),k=key(λ.map(String));if(roots.has(k))continue;
   const E=K.map((v,i)=>v.map((x,j)=>i===j?S(x,λ):x)),e=nullVector(E);if(e)roots.set(k,e)}
  if(roots.size!==r)continue;const cols=[];for(const e of roots.values()){const z=mm(extended,e.map(v=>[v])).map(v=>v[0]),s=sum(z);cols.push(z.map(x=>D(x,s)))}
  const U=tr(cols),Ui=inv(I.map(i=>U[i])),ma=Array.from({length:3},(_,i)=>rat(bank.filter(t=>t.x[0]===i).reduce((s,t)=>s+t.w,0),total));
  const weights=mm(Ui,I.map(i=>[ma[i]])).map(v=>v[0]),locals=[cols];
  for(let i=1;i<4;i++){const X=mm(Ui,I.map(j=>pair(0,i,null)[j]));locals.push(X.map((v,z)=>v.map(x=>D(x,weights[z]))))}
  for(const L of locals)for(const v of L)if(cmp(sum(v),one)||v.some(x=>x[0]<0n))throw Error('bad distribution');
  if(cmp(sum(weights),one)||weights.some(x=>x[0]<=0n))throw Error('bad weights');
  for(const {x,w}of bank){const q=sum(weights.map((a,z)=>locals.reduce((s,L,i)=>M(s,L[z][x[i]]),a)));if(cmp(q,rat(w,total)))throw Error('mixture mismatch')}
  rec={r,p,tries,checks:bank.length};break
 }
 if(!rec)throw Error('no recovered mixture');return rec
}
function run(){const R=[];for(let r=2;r<=3;r++)for(let p=0;p<2;p++)R.push(test(r,p));return R}
if(typeof module!=='undefined')module.exports={run};
if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
