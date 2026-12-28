// Pure finite graph paired Pfaffian truncated Taylor replay. Node.js, no deps.
// Two prescribed actual signed/oriented graphic stocks, prime1009, fixed seeds.
// Direct exact Taylor coefficient and polynomial-filter determinant sum checks.
"use strict";
const p=1009;for(let i=2;i*i<=p;i++)if(p%i===0)throw Error("not prime");
function md(x){x%=p;return x<0?x+p:x;}function mdB(x){return Number((x%BigInt(p)+BigInt(p))%BigInt(p));}
function pow(a,n){let r=1;while(n){if(n&1)r=md(r*a);a=md(a*a);n>>=1;}return r;}
function inv(a){if(!a)throw Error("zero inverse");return pow(a,p-2);}
function det(X){const n=X.length,A=X.map(r=>r.slice());let d=1;
 for(let j=0;j<n;j++){let k=j;while(k<n&&!A[k][j])k++;if(k===n)return 0;if(k!==j){[A[k],A[j]]=[A[j],A[k]];d=md(-d);}
 let x=A[j][j];d=md(d*x);const iv=inv(x);for(let a=j+1;a<n;a++){let t=md(A[a][j]*iv);for(let b=j+1;b<n;b++)A[a][b]=md(A[a][b]-t*A[j][b]);}}
 return d;
}
function basisEx(r,F){if(!r)return[[]];const out=[];for(let j=0;j<=F;j++)for(const q of basisEx(r-1,F-j))out.push([j,...q]);return out;}
function ring(r,F){
 const ex=basisEx(r,F),ids=new Map(ex.map((a,i)=>[a.join(),i])),zero=ids.get(Array(r).fill(0).join()),one=new Map([[zero,1]]);
 function mon(x,a){a=md(a);const i=ids.get(x.join());return a&&i!==undefined?new Map([[i,a]]):new Map();}
 function add(A,B){const C=new Map(A);for(const[i,x]of B){const v=md((C.get(i)||0)+x);if(v)C.set(i,v);else C.delete(i);}return C;}
 function scale(A,a){const C=new Map();for(const[i,x]of A){const v=md(x*a);if(v)C.set(i,v);}return C;}
 function times(A,B){const C=new Map();for(const[i,x]of A)for(const[j,y]of B){const z=ex[i].map((a,k)=>a+ex[j][k]),h=ids.get(z.join());if(h===undefined)continue;const v=md((C.get(h)||0)+x*y);if(v)C.set(h,v);else C.delete(h);}return C;}
 function unitInv(A){const a=A.get(zero)||0;if(!a)throw Error("nonunit");const av=inv(a),R=scale(add(A,mon(ex[zero],-a)),-av);let out=one,power=one;for(let j=1;j<=F;j++){power=times(power,R);out=add(out,power);}out=scale(out,av);const chk=times(A,out);if(chk.size!==1||chk.get(zero)!==1)throw Error("inverse");return out;}
 function binvec(a){const v=[1],x=mdB(a);for(let l=1;l<=F;l++)v.push(md(v[l-1]*md(x-(l-1))*inv(l)));return v;}
 function weight(s){const vs=s.map(binvec),C=new Map();for(let j=0;j<ex.length;j++){let a=1;for(let u=0;u<r;u++)a=md(a*vs[u][ex[j][u]]);if(a)C.set(j,a);}return C;}
 return {r,F,ex,ids,zero,one,mon,add,scale,times,unitInv,weight};
}
function pfJet(A,R){
 const n=A.length;let Pf=R.one;
 function swap(a,b){if(a===b)return;[A[a],A[b]]=[A[b],A[a]];for(let i=0;i<n;i++)[A[i][a],A[i][b]]=[A[i][b],A[i][a]];Pf=R.scale(Pf,-1);}
 for(let j=0;j<n;j+=2){
   let a=-1,b=-1;for(let x=j;x<n&&a<0;x++)for(let y=x+1;y<n;y++)if(A[x][y].get(R.zero)){a=x;b=y;break;}
   if(a<0)throw Error("constant singular");swap(a,j);swap(b,j+1);
   const q=A[j][j+1],iq=R.unitInv(q);Pf=R.times(Pf,q);
   for(let x=j+2;x<n;x++)for(let y=x+1;y<n;y++){
     const diff=R.add(R.times(A[j+1][x],A[j][y]),R.scale(R.times(A[j][x],A[j+1][y]),-1));
     A[x][y]=R.add(A[x][y],R.times(iq,diff));A[y][x]=R.scale(A[x][y],-1);
   }
 }
 return Pf;
}
const edges=[[[0,1],[1,2]],[[2,3],[3,4]],[[4,5],[5,6]],[[0,3],[1,4]],[[2,4],[3,5]],[[0,2],[1,6]]],k=2,n=4;
const M=1n<<80n,A1=[10n*M+7n,9n*M+5n,-3n*M+2n,2n*M+11n,-M+19n,5n*M+1n];
const cases=[
{name:"huge signed r1",B:[A1],T2:[[2],[2]],a2:[0n,2n*M],Fv:[19n*M+12n,-2n*M+21n]},
{name:"dependent six rows denominator2",B:[[0,2,1,3,4,2],[2,0,3,1,2,4]].map(r=>r.map(BigInt)),T2:[[2,0],[0,2],[1,1],[1,-1],[4,2],[6,-2]],a2:Array(6).fill(0n),Fv:[2,2,2,0,6,4].map(BigInt)}
];
class UF{constructor(n){this.p=Array.from({length:n},(_,i)=>i)}f(x){while(x!==this.p[x]){this.p[x]=this.p[this.p[x]];x=this.p[x]}return x;}u(a,b){a=this.f(a);b=this.f(b);if(a===b)return false;this.p[b]=a;return true;}}
function ind(S){const u=new UF(7);for(const i of S)for(const e of edges[i])if(!u.u(...e))return false;return true;}
const out=[];
for(let c=0;c<cases.length;c++){
 const{name,B,T2,a2,Fv}=cases[c],r=B.length,F=Fv.length,R=ring(r,F);
 let seed=(13783291+104729*c)>>>0;function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%p;}
 const P=Array.from({length:n},()=>Array.from({length:7},rand)),t=Array.from({length:6},rand),U=edges.map(pair=>pair.map(([a,b])=>P.map(row=>md(row[a]-row[b]))));
 const A=Array.from({length:n},()=>Array.from({length:n},()=>new Map()));
 for(let i=0;i<6;i++){const[u,v]=U[i],W=R.weight(B.map(row=>row[i]));for(let a=0;a<n;a++)for(let b=0;b<n;b++)A[a][b]=R.add(A[a][b],R.scale(W,md(t[i]*md(u[a]*v[b]-v[a]*u[b]))));}
 const G=pfJet(A,R);
 let q=R.one;
 for(let j=0;j<F;j++){const cst=md(mdB(a2[j]*BigInt(k)-2n*Fv[j])*inv(2));let form=R.mon(Array(r).fill(0),cst);
 for(let h=0;h<r;h++){const e=Array(r).fill(0);e[h]=1;form=R.add(form,R.mon(e,md(T2[j][h]*inv(2))));}q=R.times(q,form);}
 const Stir=Array.from({length:F+1},()=>Array(F+1).fill(0));Stir[0][0]=1;const fact=[1];
 for(let j=1;j<=F;j++){fact[j]=md(fact[j-1]*j);for(let l=1;l<=j;l++)Stir[j][l]=md(Stir[j-1][l-1]+l*Stir[j-1][l]);}
 let qbin=new Map();
 for(const[ix,a]of q){const beta=R.ex[ix];for(const l of R.ex){if(l.some((x,j)=>x>beta[j]))continue;let w=a;for(let j=0;j<r;j++)w=md(w*Stir[beta[j]][l[j]]*fact[l[j]]);qbin=R.add(qbin,R.mon(l,w));}}
 let got=0;for(const[i,x]of qbin)got=md(got+x*(G.get(i)||0));
 let direct=0,GD=new Map(),feasible=0,zeroAllowed=0;
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){
   const S=[i,j],sig=B.map(row=>row[i]+row[j]),count=T2.map((row,h)=>{const a=a2[h]*BigInt(k)+row.reduce((x,y,z)=>x+BigInt(y)*sig[z],0n);if(a%2n)throw Error("integer recovery");return a/2n;}),ok=count.every((c,h)=>c!==Fv[h]);
   let f=1;for(let h=0;h<F;h++)f=md(f*mdB(count[h]-Fv[h]));if(ok&&f===0)zeroAllowed++;if(ok&&ind(S))feasible++;
   const C=Array.from({length:n},(_,a)=>S.flatMap(i=>[U[i][0][a],U[i][1][a]])),v=md(det(C)*t[i]*t[j]);
   direct=md(direct+v*f);GD=R.add(GD,R.scale(R.weight(sig),v));
 }
 let coefMismatch=0;for(let i=0;i<R.ex.length;i++)if((G.get(i)||0)!==(GD.get(i)||0))coefMismatch++;
 out.push({name,p,r,F,jetSize:R.ex.length,feasible,zeroAllowed,got,direct,coefMismatch,orbitRaw:2**F,constantPf:G.get(R.zero)||0});
}
console.log(JSON.stringify(out,null,2));
if(out.some(x=>x.got!==x.direct||x.coefMismatch||x.zeroAllowed)||out[0].got!==61||out[1].got!==45)throw Error("unexpected exact control");
