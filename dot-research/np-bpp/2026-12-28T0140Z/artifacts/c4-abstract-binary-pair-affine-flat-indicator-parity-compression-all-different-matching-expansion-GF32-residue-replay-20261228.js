// Exact F2 affine-flat indicator compression, group-algebra Pfaffian projection and all-different matching expansion.
// Finite genuine nongraphic binary pair stock.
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

function canon(rows,p,r){let A=rows.map(row=>row.map(x=>(x%p+p)%p)),k=0;for(let j=0;j<r;j++){let i=k;while(i<A.length&&!A[i][j])i++;if(i===A.length)continue;[A[k],A[i]]=[A[i],A[k]];let iv=invp(A[k][j],p);A[k]=A[k].map(x=>x*iv%p);for(let i=0;i<A.length;i++)if(i!==k){let q=A[i][j];A[i]=A[i].map((x,h)=>(x-q*A[k][h]%p+p)%p);}k++;}if(A.slice(k).some(row=>row[r]))return null;return A.slice(0,k);}
function key(R){return R.map(row=>row.join(",")).join(";");}
function toggle(M,R){if(R===null)return;let q=key(R);if(M.has(q))M.delete(q);else M.set(q,R);}
function expand(hyp,p,r){let M=new Map([["",[]]]),max=1;for(let H of hyp){let N=new Map(M);for(let R of M.values())toggle(N,canon([...R,H],p,r));M=N;max=Math.max(max,M.size);}return {M,max};}
function matchings(n){let out=[];function rec(V,M){if(!V.length){out.push(M);return;}let i=V[0];rec(V.slice(1),M);for(let h=1;h<V.length;h++)rec(V.slice(1,h).concat(V.slice(h+1)),[...M,[i,V[h]]]);}rec(Array.from({length:n},(_,i)=>i),[]);return out;}
function eqHyp(A,p){let rows=[],edges=[];for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){rows.push(A[i].map((x,h)=>x-A[j][h]));edges.push([i,j]);}return {rows,edges};}
function flatEval(R,p,B,U,t,N){const r=B.length,L=U.length,C=R.map(row=>Array.from({length:L},(_,i)=>row.slice(0,r).reduce((s,x,h)=>s+x*B[h][i],0)%p)),{G,Pf}=pfJet(N,U,t,C,p);return {value:Pf[G.idx(R.map(row=>row[r]))],states:G.R};}
const pairs=[[3,5],[6,8],[1,2],[4,7]],k=2,N=4,b=4,L=pairs.length;
let seed=987654321>>>0;function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed&31;}
const P=Array.from({length:N},()=>Array.from({length:b},rand)),t=Array.from({length:L},rand),U=pairs.map(pair=>pair.map(mask=>P.map(row=>row.reduce((s,x,i)=>((mask>>i)&1)?s^x:s,0))));
const centralBase=[[0n,0n,1n,0n],[0n,0n,1n,1n]],centralA=[...centralBase,centralBase[0].map((x,i)=>x+centralBase[1][i])],D4=[[0n,0n,0n,0n],[0n,1n,0n,0n],[0n,0n,2n,1n],[0n,0n,3n,2n]],eq=eqHyp(D4);
const cases=[
 {name:"central triple",A:centralA,Fv:[[0n],[0n],[0n]],primes:[3,5,7]},
 {name:"four all-different",A:eq.rows,Fv:eq.rows.map(()=>[0n]),edges:eq.edges,ncat:D4.length,primes:[3,5,7]},
 {name:"duplicate affine + empty/whole alternatives",A:[[2n,2n,2n,2n],[1n,1n,3n,1n],[3n,3n,5n,3n],[0n,0n,0n,0n]],Fv:[[7n],[4n,9n],[8n],[1n]],primes:[3,5,7]}
];
const out=[];
for(const{name,A,Fv,edges,ncat,primes}of cases){let tests=[];for(const p of primes){
 const {a,B,T}=basisMod(A,p),r=B.length,hyp=T.flatMap((row,j)=>Fv[j].map(v=>[...row,modp(v-BigInt(k*a[j]),p)])),{M,max}=expand(hyp,p,r),R0=gRing(p,r,0),allowed=e=>hyp.every(row=>row.slice(0,r).reduce((s,x,i)=>s+x*e[i],0)%p!==row[r]);
 let profileChecks=0;for(let e of R0.E){let z=0;for(let R of M.values())if(R.every(row=>row.slice(0,r).reduce((s,x,h)=>s+x*e[h],0)%p===row[r]))z^=1;if(z!==Number(allowed(e)))throw Error("flat identity");profileChecks++;}
 let special=null;if(edges){let J=new Map;for(let mat of matchings(ncat)){let H=mat.map(([i,j])=>hyp[edges.findIndex(([a,b])=>a===i&&b===j)]);toggle(J,canon(H,p,r));}if(J.size!==M.size||[...J.keys()].some(x=>!M.has(x)))throw Error("matching expansion");special={matchings:matchings(ncat).length,distinct:J.size};}
 let got=0,states=0,rankMax=0;for(let R of M.values()){let ev=flatEval(R,p,B,U,t,N);got^=ev.value;states+=ev.states;rankMax=Math.max(rankMax,R.length);}
 const {G,Pf}=pfJet(N,U,t,B,p),whole=Pf.reduce((s,x,i)=>s^(allowed(G.E[i])?x:0),0);let direct=0,witnesses=0;for(let i=0;i<L;i++)for(let j=i+1;j<L;j++){
 const e=B.map(row=>(row[i]+row[j])%p),c=A.map(row=>row[i]+row[j]),ok=Fv.every((F,h)=>F.every(v=>modp(c[h]-v,p)!==0));if(ok!==allowed(e))throw Error("profile");
 const C=Array.from({length:N},(_,aa)=>[...U[i].map(x=>x[aa]),...U[j].map(x=>x[aa])]),weight=mul(mul(det(C),t[i]),t[j]);if(ok)direct^=weight;if(ok&&rankBits(pairs[i].concat(pairs[j]))===4)witnesses++;
 }
 if(got!==direct||got!==whole||Boolean(got)!==Boolean(witnesses))throw Error("unexpected control");tests.push({p,r,flats:M.size,maxIntermediate:max,maxCodim:rankMax,states,full:G.R,profileChecks,special,got,whole,direct,witnesses});
 }out.push({name,tests});}
console.log(JSON.stringify({P,t,out},null,2));
