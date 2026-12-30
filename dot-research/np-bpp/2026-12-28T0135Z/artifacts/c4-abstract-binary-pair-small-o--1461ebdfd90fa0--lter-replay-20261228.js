// Exact small odd-prime residue group algebra over characteristic TWO, not odd-characteristic matroid representation.
// Finite nongraphic Fano pair stock, signed huge and dependent count rows.
"use strict";
const Q=32,mod=37;
function mul(a,b){let r=0;while(b){if(b&1)r^=a;b>>=1;a<<=1;if(a&Q)a^=mod;}return r;}
function pow(a,n){let r=1;while(n){if(n&1)r=mul(r,a);a=mul(a,a);n>>=1;}return r;}
for(let a=1;a<Q;a++)if(mul(a,pow(a,Q-2))!==1)throw Error("field");
function det(X){let n=X.length,A=X.map(r=>r.slice()),d=1;for(let j=0;j<n;j++){let p=j;while(p<n&&!A[p][j])p++;if(p===n)return 0;[A[p],A[j]]=[A[j],A[p]];d=mul(d,A[j][j]);let iv=pow(A[j][j],Q-2);for(let k=j+1;k<n;k++){let f=mul(A[k][j],iv);for(let h=j;h<n;h++)A[k][h]^=mul(f,A[j][h]);}}return d;}
function rankBits(cols){let basis=[];for(let c of cols){let x=c;for(const b of basis)x=Math.min(x,x^b);if(x){basis.push(x);basis.sort((a,b)=>b-a);}}return basis.length;}

function modp(a,p){return Number((a%BigInt(p)+BigInt(p))%BigInt(p));}
function invp(a,p){for(let b=1;b<p;b++)if(a*b%p===1)return b;throw Error("nonunit");}
function basisMod(A,p){const L=A[0].length,a=A.map(row=>modp(row[0],p)),D=A.map((row,i)=>row.map(v=>(modp(v,p)-a[i]+p)%p)),B=[],piv=[];
 for(let row of D){let v=row.slice();for(let j=0;j<B.length;j++){const c=v[piv[j]];for(let i=0;i<L;i++)v[i]=(v[i]-c*B[j][i]%p+p)%p;}let i=v.findIndex(Boolean);if(i>=0){let q=invp(v[i],p);B.push(v.map(x=>x*q%p));piv.push(i);}}
 const T=D.map(row=>{let v=row.slice(),t=[];for(let j=0;j<B.length;j++){const c=v[piv[j]];t.push(c);for(let i=0;i<L;i++)v[i]=(v[i]-c*B[j][i]%p+p)%p;}if(v.some(Boolean))throw Error("bad basis");return t;});
 for(let j=0;j<A.length;j++)for(let i=0;i<L;i++)if(modp(A[j][i],p)!==(a[j]+T[j].reduce((s,x,h)=>s+x*B[h][i],0))%p)throw Error("identity");
 return {a,B,T};}
function gRing(p,r,N){const R=p**r,E=Array.from({length:R},(_,i)=>Array.from({length:r},(_,h)=>Math.floor(i/p**h)%p)),idx=e=>e.reduce((s,x,h)=>s+((x%p+p)%p)*p**h,0),addIdx=E.map(e=>E.map(f=>idx(e.map((x,h)=>x+f[h])))),one=new Map([[0,1]]);
 function mon(z,e,x=1){return z>N||!x?new Map():new Map([[z*R+idx(e),x]]);}
 function add(A,B){let C=new Map(A);for(let[i,x]of B){let v=(C.get(i)||0)^x;if(v)C.set(i,v);else C.delete(i);}return C;}
 function times(A,B){let C=new Map();for(let[i,x]of A)for(let[j,y]of B){const z=Math.floor(i/R)+Math.floor(j/R);if(z>N)continue;const key=z*R+addIdx[i%R][j%R],v=(C.get(key)||0)^mul(x,y);if(v)C.set(key,v);else C.delete(key);}return C;}
 function inverse(A){if(A.get(0)!==1||[...A.keys()].some(i=>i!==0&&i<R))throw Error("nonunit");let Y=add(A,one),S=one,W=one;for(let z=1;z<=N;z++){W=times(W,Y);S=add(S,W);}let C=times(A,S);if(C.size!==1||C.get(0)!==1)throw Error("bad inverse");return S;}
 return {R,E,idx,one,mon,add,times,inverse};}
function pfJet(N,U,t,B,p){const r=B.length,G=gRing(p,r,N),A=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>i===j?G.one:new Map()));
 for(let i=0;i<U.length;i++){const e=B.map(row=>row[i]),[u,v]=U[i];for(let a=0;a<N;a++)for(let b=0;b<N;b++){const x=mul(t[i],mul(u[a],v[b])^mul(v[a],u[b]));A[a][b]=G.add(A[a][b],G.mon(1,e,x));}}
 let D=G.one;for(let j=0;j<N;j++){const p=A[j][j],iv=G.inverse(p);D=G.times(D,p);for(let a=j+1;a<N;a++){const f=G.times(A[a][j],iv);for(let b=j+1;b<N;b++)A[a][b]=G.add(A[a][b],G.times(f,A[j][b]));}}
 const Pf=G.E.map(e=>pow(D.get(N*G.R+G.idx(e.map(x=>2*x)))||0,16));return {G,Pf};}
const M=1n<<80n,pairs=[[3,5],[6,8],[1,2],[4,7]],k=2,N=4,b=4,L=pairs.length;
const cases=[
 {name:"higher valuations, both accepted",A:[[0n,0n,4n,5n]],Fv:[[0n,1n]],primes:[3,5,7]},
 {name:"bad prime erases both",A:[[0n,0n,6n,7n]],Fv:[[0n,1n]],primes:[3,5,7]},
 {name:"signed huge count",A:[[0n,0n,-M,-3n*M]],Fv:[[0n,-M]],primes:[3,5,7,31]},
 {name:"actual mod-p rank drop",A:[[0n,3n,4n,6n],[0n,0n,3n,-6n],[0n,9n,21n,0n]],Fv:[[7n],[2n],[9n,12n]],primes:[3,5,7]}
];
let seed=987654321>>>0;function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed&31;}
const P=Array.from({length:N},()=>Array.from({length:b},rand)),t=Array.from({length:L},rand),U=pairs.map(pair=>pair.map(mask=>P.map(row=>row.reduce((s,x,i)=>((mask>>i)&1)?s^x:s,0))));
const out=[];for(const{name,A,Fv,primes}of cases){const tests=[];for(const p of primes){
 const {a,B,T}=basisMod(A,p),{G,Pf}=pfJet(N,U,t,B,p);
 const allowed=e=>T.every((row,j)=>{let c=(k*a[j]+row.reduce((s,x,h)=>s+x*e[h],0))%p;return Fv[j].every(v=>c!==modp(v,p));});
 const got=Pf.reduce((s,x,i)=>s^(allowed(G.E[i])?x:0),0),direct=Array(G.R).fill(0);let exact=0,modular=0,safe=true;
 for(let i=0;i<L;i++)for(let j=i+1;j<L;j++){
  const e=B.map(row=>row[i]+row[j]),c=A.map(row=>row[i]+row[j]),actual=Fv.every((F,h)=>F.every(v=>c[h]!==v)),ok=Fv.every((F,h)=>F.every(v=>modp(c[h]-v,p)!==0));
  if(ok!==allowed(e.map(x=>x%p)))throw Error("profile");if(ok&&!actual)safe=false;
  const C=Array.from({length:N},(_,aa)=>[...U[i].map(x=>x[aa]),...U[j].map(x=>x[aa])]),weight=mul(mul(det(C),t[i]),t[j]);direct[G.idx(e)]^=weight;
  if(rankBits(pairs[i].concat(pairs[j]))===4){exact+=actual?1:0;modular+=ok?1:0;}
 }
 const agg=direct.reduce((s,x,i)=>s^(allowed(G.E[i])?x:0),0);if(!safe||got!==agg||Pf.some((x,i)=>x!==direct[i])||Boolean(got)!==Boolean(modular))throw Error("unexpected control");
 tests.push({p,rank:B.length,R:G.R,got,agg,exact,modular,safe,coeffs:G.R});
 }out.push({name,tests});}
console.log(JSON.stringify({P,t,out},null,2));
