'use strict';const assert=require('assert/strict'),HH=require('crypto').createHash('sha256');
function alt(a,b,c,d){if(new Set([a,b,c,d]).size<4)return false;if(a>b)[a,b]=[b,a];return(a<c&&c<b)!==(a<d&&d<b);}
function cycles(R){let seen=new Set,F=[];for(let a=0;a<R.length;a++)for(let b of R[a])if(!seen.has(a+','+b)){let u=a,v=b,L=[];do{let key=u+','+v;assert(!seen.has(key));seen.add(key);L.push(u);let j=R[v].indexOf(u);assert(j>=0);[u,v]=[v,R[v][(j+R[v].length-1)%R[v].length]];}while(u!==a||v!==b);F.push(L);}assert.equal(R.length-R.reduce((s,x)=>s+x.length,0)/2+F.length,2);return F;}
function outer(F,n){return F.length===2*n&&F.every((a,j)=>a<2*n&&F[(j+1)%F.length]===(a<n?n+(a+n-1)%n:a-n));}
const ek=(a,b)=>Math.min(a,b)+','+Math.max(a,b);let seed=937147;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
let T={stocks:0,maxN:0,maxR:0,price0:0,price1:0,price2:0,priceLong:0,r2allSingleton:0,r2singleLongDirect:0,r2singleLongBlocked:0,r2multiLong:0,actualPaid:0,darts:0,relations:0,rows:0,fullRelations:0,weightedBanks:0,weightedStates:0,oddFamilies:0,evenFamilies:0,activeChecks:0,permission:0,fullD:0,noD:0};
function run(sizes,mode){let r=sizes.length/2,n=sizes.reduce((a,b)=>a+b,0),N=2*n,L=[],next=0;for(let k of sizes)L.push(Array.from({length:k},()=>next++));let cls=L.flatMap((A,i)=>A.map(()=>i&1)),E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(cls[a]!==cls[b])E.push([a,b]);let D=new Set(E.filter(()=>mode===2||mode===1&&rnd(2)).map(L=>ek(...L)));
let cross=[],active=new Set;for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(alt(...E[i],...E[j])){cross.push([i,j]);for(let k of [...E[i],...E[j]])active.add(k);}
let K,kind,cover=[],long=sizes.flatMap((k,i)=>k>=2?[i]:[]);
if(r===1){if(sizes[0]===1||sizes[1]===1){K=E.every(L=>D.has(ek(...L)))?0:1;kind=K?'ring':'direct';}else{K=1;kind='ring';}}
else if(r===2&&long.length===0){let U=E.filter(L=>!D.has(ek(...L)));let best=99;for(let m=0;m<1<<n;m++){let C=Array.from({length:n},(_,i)=>i).filter(i=>m>>i&1),S=new Set(C);if(C.length<best&&U.every(([a,b])=>S.has(a)||S.has(b))){best=C.length;cover=C;}}K=best;kind='cover';T.r2allSingleton++;}
else if(r===2&&long.length===1){let a=(long[0]+2)%4,v=L[a][0],U=E.filter(e=>e.includes(v));assert.equal(active.size,n-1);assert(!active.has(v));T.activeChecks++;
if(U.every(e=>D.has(ek(...e)))){K=1;kind='hubGap';T.r2singleLongDirect++;}else{K=2;kind='ring';T.r2singleLongBlocked++;}}
else{K=r;kind='ring';if(r===2){assert.equal(active.size,n);T.activeChecks++;T.r2multiLong++;}}
let R=Array.from({length:N+2*K},()=>[]);
// Force ring: all p literals equal along q_i OR p_(i+1), actual poles ordered in alternating ring.
if(kind==='ring'){assert.equal(K,r);for(let i=0;i<2*K;i++){let h=N+i;for(let v of L[i]){R[v]=[n+v,h,n+(v+n-1)%n];R[n+v]=[(v+1)%n,v];}R[h]=K===1?[N+(i^1),...L[i]]:[N+(i+1)%(2*K),N+(i+2*K-1)%(2*K),...L[i]];}}
else if(kind==='hubGap'){let k=long[0],v=L[(k+2)%4][0],A=L[k],B=[L[(k+1)%4][0],L[(k+3)%4][0]];if((B[1]-B[0]+n)%n>n/2&&k===2){} // keep cyclic order from adjacent long run
let p=N,q=N+1;
for(let a of A)R[a]=[n+a,p,n+(a+n-1)%n];R[p]=[q,...A];
for(let b of B){let F=[{v:q,dir:(A[0]-b+n)%n},{v:v,dir:(v-b+n)%n}].sort((a,b)=>a.dir-b.dir);R[b]=[n+b,...F.map(x=>x.v),n+(b+n-1)%n];}R[q]=[p,...B];let F=B.slice().sort((a,b)=>(a-v+n)%n-(b-v+n)%n);R[v]=[n+v,...F,n+(v+n-1)%n];for(let i=0;i<n;i++)R[n+i]=[(i+1)%n,i];}
else{let P=new Map(cover.map((v,i)=>[v,[N+2*i,N+2*i+1]])),term=v=>P.has(v)?P.get(v)[1]:v,F=Array.from({length:n},()=>[]);for(let[a,b]of E){assert(P.has(a)||P.has(b)||D.has(ek(a,b)));F[a].push({v:term(b),d:(b-a+n)%n});F[b].push({v:term(a),d:(a-b+n)%n});}
for(let i=0;i<n;i++){let L=F[i].sort((a,b)=>a.d-b.d).map(x=>x.v);if(P.has(i)){let[p,q]=P.get(i);R[i]=[n+i,p,n+(i+n-1)%n];R[p]=[q,i];R[q]=[p,...L];}else R[i]=[n+i,...L,n+(i+n-1)%n];R[n+i]=[(i+1)%n,i];}}
assert(cycles(R).some(f=>outer(f,n)));
let W=R.slice(0,n).map(L=>L.filter(v=>v>=N).map(v=>v-N)),A=Array.from({length:2*K},()=>[]);for(let a=N;a<R.length;a++)for(let b of R[a])if(b>a&&((a-N)>>1)!==((b-N)>>1)){A[(a-N)^1].push(b-N);A[(b-N)^1].push(a-N);}
let V=W.map(L=>{let U=new Set(L),Q=[...U];for(let i=0;i<Q.length;i++)for(let h of A[Q[i]])if(!U.has(h)){U.add(h);Q.push(h);}assert(Q.every(h=>!U.has(h^1)));return U;});for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){assert.equal(R[a].includes(b)||W[a].some(h=>V[b].has(h^1)),cls[a]!==cls[b]);if(R[a].includes(b))assert(D.has(ek(a,b)));T.relations++;}
if(K<=13){let rows=W.map(()=>[]);for(let z=0;z<1<<K;z++){let yes=h=>(z>>(h>>1)&1)===(h&1?0:1);if(A.some((L,a)=>yes(a)&&L.some(b=>!yes(b))))continue;T.rows++;for(let i=0;i<n;i++)if(W[i].every(yes))rows[i].push(z);}for(let i=0;i<n;i++){assert(rows[i].length);for(let j=i+1;j<n;j++){assert.equal(R[i].includes(j)||!rows[i].some(m=>rows[j].includes(m)),cls[i]!==cls[j]);T.fullRelations++;}}}
// Independently build the odd pairwise-crossing families of the analytic lower.
let fam=[];function diam(A){let m=A.length/2,F0=[];assert(m%2===1);for(let i=0;i<m;i++){let a=A[i],b=A[i+m];assert(cls[a]!==cls[b]);F0.push(E.findIndex(([u,v])=>ek(u,v)===ek(a,b)));}assert(F0.every(i=>i>=0));for(let i=0;i<F0.length;i++)for(let j=i+1;j<F0.length;j++)assert(alt(...E[F0[i]],...E[F0[j]]));return F0;}
if(r>=3&&r%2){fam.push(diam(L.map(A=>A[0])));T.oddFamilies++;}else if(r>=4){for(let skip=0;skip<2;skip++)fam.push(diam(L.filter((_,i)=>Math.floor(i/2)!==skip).map(A=>A[0])));T.evenFamilies+=2;}
if(n<=7){let Req=E.flatMap(([a,b],i)=>D.has(ek(a,b))?[]:[[i]]).concat(cross,fam),U=(1n<<BigInt(Req.length))-1n,Codes=[],full=(1<<n)-1,maskA=cls.reduce((m,c,i)=>c?m:m|1<<i,0),maskB=full^maskA;
for(let p=maskA;p;p=(p-1)&maskA)for(let q=maskB;q;q=(q-1)&maskB){let opp=i=>{let[a,b]=E[i];return !!((p>>a&1)&&(q>>b&1)||(q>>a&1)&&(p>>b&1));},cov=0n;Req.forEach((Q,j)=>{if(Q.every(opp))cov|=1n<<BigInt(j);});if(cov){let L=Array.from({length:n},(_,i)=>p>>i&1?1:q>>i&1?0:-1).filter(x=>x>=0),w=L.filter((x,i)=>x!==L[(i+1)%L.length]).length/2;Codes.push({cov,w});}}
let memo=new Map;function f(U){if(!U)return 0;if(memo.has(U))return memo.get(U);let b=U&-U,z=Infinity;for(let C of Codes)if(C.cov&b)z=Math.min(z,C.w+f(U&~C.cov));memo.set(U,z);return z;}assert.equal(f(U),K);T.weightedBanks++;T.weightedStates+=memo.size;}
T.stocks++;T.maxN=Math.max(T.maxN,n);T.maxR=Math.max(T.maxR,r);T.actualPaid+=K;T.darts+=R.reduce((s,L)=>s+L.length,0);if(K===0)T.price0++;else if(K===1)T.price1++;else if(K===2)T.price2++;else T.priceLong++;if(D.size)T.permission++;if(D.size===E.length)T.fullD++;if(!D.size)T.noD++;HH.update(JSON.stringify({sizes,D:[...D],K,R}));}
for(let a=1;a<=8;a++)for(let b=1;b<=8;b++)for(let mode=0;mode<3;mode++)run([a,b],mode);
for(let a=1;a<=4;a++)for(let b=1;b<=4;b++)for(let c=1;c<=4;c++)for(let d=1;d<=4;d++)for(let mode=0;mode<3;mode++)run([a,b,c,d],mode);
for(let r=3;r<=15;r++)for(let mode=0;mode<3;mode++)for(let j=0;j<5;j++)run(Array.from({length:2*r},()=>1+(j?rnd(4):0)),mode);
console.log(JSON.stringify({...T,sha:HH.digest('hex')}));