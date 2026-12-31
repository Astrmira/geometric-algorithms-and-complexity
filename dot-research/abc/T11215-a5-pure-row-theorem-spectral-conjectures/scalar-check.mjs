import assert from "node:assert/strict";
let checks=0,stocks=0,transfers=0,translationBanks=0;
const eq=(a,b)=>{assert(a===b);checks++},ge=(a,b)=>{assert(a>=b);checks++},gt=(a,b)=>{assert(a>b);checks++};
const sum=a=>a.reduce((x,y)=>x+y,0n),min=(a,b)=>a<b?a:b;
let seed=523091;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function pure(row,D){return row.findIndex(x=>x===D)}
function energy(V,p){return sum(V.flatMap(r=>r.map(x=>x**p)))}
function purify(V,D){
 const M=V.length,K=V[0].length,m=Array.from({length:K},(_,i)=>sum(V.map(r=>r[i])));
 while(true){const pc=Array(K).fill(0n),oldPure=new Map;for(let j=0;j<M;j++){const a=pure(V[j],D);if(a>=0){pc[a]++;oldPure.set(j,a)}}
  let i=m.findIndex((x,j)=>pc[j]<x/D);if(i<0){for(let a=0;a<K;a++)eq(pc[a],m[a]/D);return}
  let r=-1;for(let j=0;j<M;j++)if(!oldPure.has(j)&&(r<0||V[j][i]>V[r][i]))r=j;assert(r>=0);
  const before=[2n,3n,4n,7n].map(p=>energy(V,p)),x=V[r][i],d=D-x;gt(d,0n);
  let rem=d, t=Array(M).fill(0n);for(let j=0;j<M&&rem>0n;j++)if(j!==r&&!oldPure.has(j)){t[j]=min(rem,V[j][i]);V[j][i]-=t[j];rem-=t[j]}eq(rem,0n);
  const z=[...V[r]];z[i]=0n;V[r]=Array.from({length:K},(_,a)=>a===i?D:0n);
  for(let j=0;j<M;j++){let left=t[j];for(let a=0;a<K&&left>0n;a++){const q=min(left,z[a]);V[j][a]+=q;z[a]-=q;left-=q}eq(left,0n)}
  eq(sum(z),0n);for(const row of V){eq(sum(row),D);for(const q of row)ge(q,0n)}
  for(let a=0;a<K;a++)eq(sum(V.map(row=>row[a])),m[a]);
  for(const [j,a] of oldPure)eq(BigInt(pure(V[j],D)),BigInt(a));
  eq(BigInt(pure(V[r],D)),BigInt(i));
  for(let j=0;j<4;j++)gt(energy(V,[2n,3n,4n,7n][j]),before[j]);
  ge(energy(V,2n)-before[0],sum(t.map(v=>v*v)));
  transfers++;
 }
}
for(let M=2;M<=13;M++)for(let K=2;K<=9;K++)for(let rep=0;rep<20;rep++){
 const D=BigInt(5+rand(19)),V=Array.from({length:M},()=>{const r=Array(K).fill(0n);for(let n=0;n<Number(D);n++)r[rand(K)]++;return r});purify(V,D);stocks++;
}
const gcd=(a,b)=>{if(a<0n)a=-a;while(b){[a,b]=[b,a%b]}return a};
class Q{constructor(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}const g=gcd(a,b);this.a=a/g;this.b=b/g}
 static of(x){return x instanceof Q?x:new Q(x)}
 add(x){x=Q.of(x);return new Q(this.a*x.b+x.a*this.b,this.b*x.b)}
 sub(x){x=Q.of(x);return new Q(this.a*x.b-x.a*this.b,this.b*x.b)}
 mul(x){x=Q.of(x);return new Q(this.a*x.a,this.b*x.b)}
 div(x){x=Q.of(x);return new Q(this.a*x.b,this.b*x.a)}
 cmp(x){x=Q.of(x);const t=this.a*x.b-x.a*this.b;return t<0n?-1:t>0n?1:0}
 sq(){return this.mul(this)}
}
const z=new Q(0),o=new Q(1),qs=a=>a.reduce((s,x)=>s.add(x),z),qe=(a,b)=>{assert(a.cmp(b)===0);checks++},qge=(a,b)=>{assert(a.cmp(b)>=0);checks++};
const res=[[[17,13,0,0,0],[0,0,18,0,12],[0,4,0,19,7]],[[0,12,18,0,0],[17,0,0,0,13],[0,5,0,19,6]],[[0,17,13,0,0],[17,0,0,0,13],[0,0,5,19,6]],[[0,17,0,13,0],[17,0,0,0,13],[0,0,18,6,6]]];
const wts=[new Q(3376,9011),new Q(7541,270330),new Q(506019,1171430),new Q(58156,351429)],types=[0,0,1,2,2],n=[2,1,2],e0=new Q(701563,540660),w=[new Q(-1,15),z,new Q(1,15)];
qe(qs(wts),o);
let baseF=null;
for(let r=0;r<=40;r++){
 const M=8+5*r,ma=[new Q(47,30).add(r),new Q(48,30).add(r),new Q(49,30).add(r)],mu=new Q(M,5),e=e0.add(r),B=Array.from({length:3},()=>Array(3).fill(z)),diag=Array(3).fill(z);
 for(let b=0;b<4;b++){
  const V=[];for(let c=0;c<5;c++)for(let t=0;t<=r;t++)V.push(Array.from({length:5},(_,i)=>i===c?30:0));V.push(...res[b]);
  eq(BigInt(V.length),BigInt(M));
  for(let c=0;c<5;c++)qe(new Q(V.reduce((s,x)=>s+x[c],0),30),ma[types[c]]);
  for(const row of V){
   eq(BigInt(row.reduce((s,x)=>s+x,0)),30n);const a=[0,0,0],dn=[0,0,0];for(let c=0;c<5;c++){a[types[c]]+=row[c];dn[types[c]]+=row[c]**2}
   for(let i=0;i<3;i++){diag[i]=diag[i].add(wts[b].mul(new Q(dn[i],900*n[i])));for(let j=0;j<3;j++)B[i][j]=B[i][j].add(wts[b].mul(new Q(a[i]*a[j],900)))}
  }
 }
 for(const x of diag)qe(x,e);
 const F=B.map((row,i)=>row.map((x,j)=>ma[i].mul(ma[j]).mul(n[i]*n[j]).div(M).add(e.mul(new Q(i===j?n[i]:0).sub(new Q(n[i]*n[j],5)))).sub(x)));
 if(r===0){baseF=F;qe(F[0][1],new Q(-9267,1802200));qe(F[0][2],z);qe(F[1][2],new Q(-59837,1081320));qge(new Q(9267,1802200),new Q(1,900));qge(new Q(59837,1081320),new Q(1,900))}
 const coeff=new Q(1,8).sub(new Q(1,M));
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)qe(F[i][j],baseF[i][j].sub(coeff.mul(w[i]).mul(w[j])));
 for(let i=0;i<3;i++){qe(qs(F[i]),z);qge(F[i][i],z);for(let j=i+1;j<3;j++)qge(F[i][i].mul(F[j][j]),F[i][j].sq())}
 // 3x3 determinant zero because exact row sums.
 const det=F[0][0].mul(F[1][1].mul(F[2][2]).sub(F[1][2].mul(F[2][1]))).sub(F[0][1].mul(F[1][0].mul(F[2][2]).sub(F[1][2].mul(F[2][0])))).add(F[0][2].mul(F[1][0].mul(F[2][1]).sub(F[1][1].mul(F[2][0]))));qe(det,z);
 qe(e.sub(new Q(162,125).add(r)),new Q(21691,13516500));translationBanks++;
}
console.log(JSON.stringify({stocks,transfers,translationBanks,checks},null,2));