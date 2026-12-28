// Exact formal characteristic-two 2-adic count filter controls. Node.js no dependencies.
// True Fano-containing nonregular binary pair representation and huge signed graphic count stock.
// BigInt integer exponents and valuations, exact field coefficients, no raw data.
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
function filterJet(R0,G,H,T,a,Fv,k){
 const r=R0.r,R=ring(r+1,H);let P=new Map();for(const[i,v]of G)P=R.add(P,R.mon([0,...R0.E[i]],v));const ex0=Array(r+1).fill(0);ex0[0]=1;const oneX=R.add(R.one,R.mon(ex0));
 for(let j=0;j<T.length;j++){
   const Zsub=[];for(let l=0;l<r;l++){const e=Array(r+1).fill(0);e[l+1]=1;Zsub.push(R.add(R.times(R.add(R.one,R.mon(e)),R.power(oneX,T[j][l])),R.one));}
   for(const v of Fv[j]){
     let shifted=new Map();
     for(const[i,x]of P){const exp=R.E[i],e=Array(r+1).fill(0);e[0]=exp[0];let W=R.mon(e,x);for(let l=0;l<r;l++){let power=R.one;for(let z=0;z<exp[l+1];z++)power=R.times(power,Zsub[l]);W=R.times(W,power);}shifted=R.add(shifted,W);}
     shifted=R.times(shifted,R.power(oneX,a[j]*BigInt(k)));P=R.add(shifted,R.times(P,R.power(oneX,v)));
   }
 }
 return Array.from({length:H+1},(_,i)=>P.get(R.ids.get([i,...Array(r).fill(0)].join()))||0);
}
function rankBits(cols){let basis=[];for(let c of cols){let x=c;for(const b of basis)x=Math.min(x,x^b);if(x){basis.push(x);basis.sort((a,b)=>b-a);}}return basis.length;}
const graphEdges=[[[0,1],[1,2]],[[2,3],[3,4]],[[4,5],[5,6]],[[0,3],[1,4]],[[2,4],[3,5]],[[0,2],[1,6]]],M=1n<<80n,GA=[10n*M+7n,9n*M+5n,-3n*M+2n,2n*M+11n,-M+19n,5n*M+1n];
const cases=[
 {name:"nongraphic Fano restriction",b:4,pairs:[[3,5],[6,8],[1,2],[4,7]],B:[[0n,3n,4n,6n]],T:[[1n],[2n]],a:[-2n,-3n],Fv:[[3n],[9n]],thresholds:[0,1,2,3,4,5]},
 {name:"graphic huge signed exponent",b:7,pairs:graphEdges.map(L=>L.map(([a,b])=>(1<<a)^(1<<b))),B:[GA.map(x=>x-GA[0])],T:[[1n],[1n]],a:[GA[0],GA[0]+M],Fv:[[19n*M+12n],[-2n*M+21n]],thresholds:[2,3,4,5,6]}
];
function val2(n){if(n<0n)n=-n;if(!n)return null;let a=0n;while(!(n&1n)){a++;n>>=1n;}return 1n<<a;}
const out=[];
for(let ci=0;ci<cases.length;ci++){
 const{name,b,pairs,B,T,a,Fv,thresholds}=cases[ci],L=pairs.length,k=2,N=4;let seed=(987654321+104729*ci)>>>0;function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed&31;}
 const P=Array.from({length:N},()=>Array.from({length:b},rand)),t=Array.from({length:L},rand),U=pairs.map(pair=>pair.map(mask=>P.map(row=>row.reduce((s,x,i)=>((mask>>i)&1)?s^x:s,0))));
 const feasible=[];
 for(let i=0;i<L;i++)for(let j=i+1;j<L;j++){
   const sig=B.map(row=>row[i]+row[j]),cnt=T.map((row,j)=>a[j]*2n+row.reduce((s,v,i)=>s+v*sig[i],0n));
   let val=0n,ok=true;for(let h=0;h<Fv.length;h++)for(const v of Fv[h]){const q=val2(cnt[h]-v);if(q===null)ok=false;else val+=q;}
   if(rankBits(pairs[i].concat(pairs[j]))===4&&ok)feasible.push({I:[i,j],val:val.toString(),cnt:cnt.map(String)});
 }
 const rep={name,feasible,tests:[]};
 for(const H of thresholds){
   const {J,G}=pfJet(N,U,t,B,H),got=filterJet(J,G,H,T,a,Fv,k),Rx=ring(1,H),oneX=Rx.add(Rx.one,Rx.mon([1]));let D=new Map(),GD=new Map();
   for(let i=0;i<L;i++)for(let j=i+1;j<L;j++){
     const sig=B.map(row=>row[i]+row[j]),cnt=T.map((row,j)=>a[j]*2n+row.reduce((s,v,i)=>s+v*sig[i],0n)),C=Array.from({length:N},(_,aa)=>[...U[i].map(x=>x[aa]),...U[j].map(x=>x[aa])]),weight=mul(mul(det(C),t[i]),t[j]);
     let f=Rx.one;for(let h=0;h<Fv.length;h++)for(const v of Fv[h])f=Rx.times(f,Rx.add(Rx.power(oneX,cnt[h]),Rx.power(oneX,v)));
     D=Rx.add(D,Rx.scale(f,weight));GD=J.add(GD,J.scale(countWeight(J,sig),weight));
   }
   const direct=Array.from({length:H+1},(_,i)=>D.get(Rx.ids.get([i].join()))||0),mismatch=got.some((v,i)=>v!==direct[i]),jetMismatch=J.E.some((_,i)=>(G.get(i)||0)!==(GD.get(i)||0)),count=feasible.filter(x=>BigInt(x.val)<=BigInt(H)).length;
   rep.tests.push({H,got,direct,mismatch,jetMismatch,count,yes:got.some(Boolean)});
 }
 out.push(rep);
}
console.log(JSON.stringify(out,null,2));
if(out.flatMap(x=>x.tests).some(x=>x.mismatch||x.jetMismatch||x.yes!==Boolean(x.count)))throw Error("unexpected exact control");
