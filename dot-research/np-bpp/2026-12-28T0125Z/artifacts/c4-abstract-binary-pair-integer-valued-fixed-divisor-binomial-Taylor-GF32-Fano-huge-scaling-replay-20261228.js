// Immutable integer-valued fixed-divisor binary Taylor-jet replay; exact GF32 and BigInt.
// Pure finite abstract pair stock (not a raw SAT inventory).
"use strict";
const Q=32,mod=37;
function mul(a,b){let r=0;while(b){if(b&1)r^=a;b>>=1;a<<=1;if(a&Q)a^=mod;}return r;}
function pow(a,n){let r=1;while(n){if(n&1)r=mul(r,a);a=mul(a,a);n>>=1;}return r;}
for(let a=1;a<Q;a++)if(mul(a,pow(a,Q-2))!==1)throw Error("field");
function det(X){let n=X.length,A=X.map(r=>r.slice()),d=1;for(let j=0;j<n;j++){let p=j;while(p<n&&!A[p][j])p++;if(p===n)return 0;[A[p],A[j]]=[A[j],A[p]];d=mul(d,A[j][j]);let iv=pow(A[j][j],Q-2);for(let k=j+1;k<n;k++){let f=mul(A[k][j],iv);for(let h=j;h<n;h++)A[k][h]^=mul(f,A[j][h]);}}return d;}
function exps(r,F){if(!r)return[[]];let out=[];for(let j=0;j<=F;j++)for(let x of exps(r-1,F-j))out.push([j,...x]);return out;}
function ring(r,F,grade=null){
 const small=exps(r,F),E=grade===null?small:Array.from({length:grade+1},(_,z)=>small.map(e=>[z,...e])).flat(),ids=new Map(E.map((x,i)=>[x.join(),i])),zero=ids.get(Array(r+(grade!==null?1:0)).fill(0).join()),one=new Map([[zero,1]]);
 function mon(x,a=1){let i=ids.get(x.join());return i===undefined||!a?new Map():new Map([[i,a]]);}
 function add(A,B){let C=new Map(A);for(let[i,x]of B){let v=(C.get(i)||0)^x;if(v)C.set(i,v);else C.delete(i);}return C;}
 function times(A,B){let C=new Map();for(let[i,x]of A)for(let[j,y]of B){let z=E[i].map((a,k)=>a+E[j][k]),idx=ids.get(z.join());if(idx===undefined)continue;let v=(C.get(idx)||0)^mul(x,y);if(v)C.set(idx,v);else C.delete(idx);}return C;}
 function scale(A,a){return new Map([...A].map(([i,v])=>[i,mul(v,a)]).filter(([_,x])=>x));}
 function inverseUnit(A,limit=grade===null?F:grade){if(A.get(zero)!==1)throw Error("nonunit");let Y=add(one,A),p=one,S=one;for(let j=1;j<=limit;j++){p=times(p,Y);S=add(S,p);}let q=times(A,S);if(q.size!==1||q.get(zero)!==1)throw Error("bad inverse");return S;}
 function power(A,a){if(a<0n){A=inverseUnit(A);a=-a;}let out=one;while(a){if(a&1n)out=times(out,A);A=times(A,A);a>>=1n;}return out;}
 return {r,F,grade,E,ids,zero,one,mon,add,times,scale,inverseUnit,power};
}
function countWeight(R,s){let out=R.one;for(let i=0;i<s.length;i++){let e=Array(s.length).fill(0);e[i]=1;out=R.times(out,R.power(R.add(R.one,R.mon(e)),s[i]));}return out;}
function pfJet(N,U,t,B,H){
 const r=B.length,Rz=ring(r,2*H,N),Rx=ring(r,2*H),J=ring(r,H),A=Array.from({length:N},(_,a)=>Array.from({length:N},(_,b)=>a===b?Rz.one:new Map()));
 for(let i=0;i<U.length;i++){const W=countWeight(Rx,B.map(row=>row[i])),[u,v]=U[i];for(let aa=0;aa<N;aa++)for(let bb=0;bb<N;bb++){
   const wt=mul(t[i],mul(u[aa],v[bb])^mul(v[aa],u[bb]));if(!wt)continue;
   for(let[j,x]of W)A[aa][bb]=Rz.add(A[aa][bb],Rz.mon([1,...Rx.E[j]],mul(wt,x)));
 }}
 let D=Rz.one;
 for(let j=0;j<N;j++){const p=A[j][j];if([...p.keys()].some(i=>i!==Rz.zero&&Rz.E[i][0]===0))throw Error("bad z constant");const ip=Rz.inverseUnit(p,N);D=Rz.times(D,p);for(let a=j+1;a<N;a++){const f=Rz.times(A[a][j],ip);for(let b=j+1;b<N;b++)A[a][b]=Rz.add(A[a][b],Rz.times(f,A[j][b]));}}
 const G=new Map();for(let i=0;i<J.E.length;i++){const key=[N,...J.E[i].map(x=>2*x)].join(),v=pow(D.get(Rz.ids.get(key))||0,16);if(v)G.set(i,v);}return {J,G};
}
function rankBits(cols){let basis=[];for(let c of cols){let x=c;for(const b of basis)x=Math.min(x,x^b);if(x){basis.push(x);basis.sort((a,b)=>b-a);}}return basis.length;}

function binom(n,k){let v=1n;for(let i=1;i<=k;i++){v=v*(n-BigInt(i-1))/BigInt(i);}return v;}
function nu2(x){if(x<0n)x=-x;if(x===0n)return null;let v=0;while(!(x&1n)){v++;x>>=1n;}return v;}
function qval(T,a,Fv,k,sig){let q=1n;for(let j=0;j<T.length;j++){let c=a[j]*BigInt(k)+T[j].reduce((s,v,h)=>s+v*sig[h],0n);for(let w of Fv[j])q*=c-w;}return q;}
function finiteDiff(beta,evalQ){let p=0n;function dfs(h,alpha,w){if(h===beta.length){p+=w*evalQ(alpha);return;}for(let i=0;i<=beta[h];i++)dfs(h+1,[...alpha,BigInt(i)],w*binom(BigInt(beta[h]),i)*((beta[h]-i)&1?-1n:1n));}dfs(0,[],1n);return p;}
const M=1n<<80n,pairs=[[3,5],[6,8],[1,2],[4,7]],k=2,N=4,b=4,L=pairs.length;
const cases=[
{name:"huge fixed divisor",B:[[0n,0n,1n,3n]],T:[[M]],a:[0n],Fv:[[0n,M]]},
{name:"higher valuation only",B:[[0n,0n,4n,5n]],T:[[1n]],a:[0n],Fv:[[0n,1n]]},
{name:"signed huge affine counts",B:[[0n,0n,-1n,-3n]],T:[[M]],a:[-2n*M],Fv:[[-4n*M,-5n*M]]},
{name:"signed dependent summary counts",B:[[0n,3n,4n,6n],[0n,1n,-3n,2n]],T:[[2n,1n],[-3n,4n],[1n,-1n]],a:[-3n,2n,-1n],Fv:[[7n],[2n],[9n,12n]]}
];
let seed=987654321>>>0;function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed&31;}
const P=Array.from({length:N},()=>Array.from({length:b},rand)),t=Array.from({length:L},rand),U=pairs.map(pair=>pair.map(mask=>P.map(row=>row.reduce((s,x,i)=>((mask>>i)&1)?s^x:s,0))));
const out=[];
for(const{name,B,T,a,Fv}of cases){
 const F=Fv.reduce((s,L)=>s+L.length,0),E=exps(B.length,F),coeff=E.map(beta=>finiteDiff(beta,x=>qval(T,a,Fv,k,x))),vals=coeff.filter(x=>x!==0n).map(nu2),lambda=vals.length?Math.min(...vals):null;
 const {J,G}=pfJet(N,U,t,B,F);if(JSON.stringify(E)!==JSON.stringify(J.E))throw Error("index");
 const bit=lambda===null?coeff.map(()=>0):coeff.map(x=>Number((x>>BigInt(lambda))&1n));
 const got=bit.reduce((s,w,i)=>s^(w?(G.get(i)||0):0),0);
 let direct=0,GD=new Map(),feasible=[],forbidden=[],gridChecks=0;
 for(let i=0;i<L;i++)for(let j=i+1;j<L;j++){
   const sig=B.map(row=>row[i]+row[j]),q=qval(T,a,Fv,k,sig),v=nu2(q),poly=coeff.reduce((s,c,z)=>s+c*E[z].reduce((p,h,k)=>p*binom(sig[k],h),1n),0n);
   if(poly!==q)throw Error("subset polynomial");
   const C=Array.from({length:N},(_,aa)=>[...U[i].map(x=>x[aa]),...U[j].map(x=>x[aa])]),weight=mul(mul(det(C),t[i]),t[j]);
   GD=J.add(GD,J.scale(countWeight(J,sig),weight));if(v!==null&&v===lambda)direct^=weight;
   if(rankBits(pairs[i].concat(pairs[j]))===4){const obj={I:[i,j],sig:sig.map(String),q:String(q),v,weight,selected:v!==null&&v===lambda};if(v===null)forbidden.push(obj);else feasible.push(obj);}
 }
 function checkGrid(h,x){if(h===B.length){const q=qval(T,a,Fv,k,x),poly=coeff.reduce((s,c,z)=>s+c*E[z].reduce((p,h,k)=>p*binom(x[k],h),1n),0n);if(poly!==q||lambda!==null&&q!==0n&&nu2(q)<lambda)throw Error("grid");gridChecks++;return;}for(let i=-4;i<=4;i++)checkGrid(h+1,[...x,BigInt(i)]);}
 checkGrid(0,[]);
 let jetMismatch=J.E.some((_,i)=>(G.get(i)||0)!==(GD.get(i)||0));if(got!==direct||jetMismatch||(got!==0)!==feasible.some(x=>x.selected))throw Error("unexpected control");
 out.push({name,F,lambda,normalized:bit.map((x,i)=>x?E[i]:null).filter(x=>x),got,direct,jetMismatch,gridChecks,feasible,forbidden});
}
console.log(JSON.stringify({P,t,out},null,2));
