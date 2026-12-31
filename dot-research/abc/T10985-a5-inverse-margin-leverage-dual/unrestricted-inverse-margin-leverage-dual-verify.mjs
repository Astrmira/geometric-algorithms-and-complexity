import assert from "node:assert/strict";
let checks=0;
const gcd=(a,b)=>{if(a<0n)a=-a;while(b){[a,b]=[b,a%b]}return a};
class Q {
 constructor(a,b=1n){a=BigInt(a);b=BigInt(b);assert(b!==0n);if(b<0n){a=-a;b=-b}const g=gcd(a,b);this.a=a/g;this.b=b/g}
 static of(x){return x instanceof Q?x:new Q(x)}
 add(x){x=Q.of(x);return new Q(this.a*x.b+this.b*x.a,this.b*x.b)}
 sub(x){x=Q.of(x);return new Q(this.a*x.b-this.b*x.a,this.b*x.b)}
 mul(x){x=Q.of(x);return new Q(this.a*x.a,this.b*x.b)}
 div(x){x=Q.of(x);return new Q(this.a*x.b,this.b*x.a)}
 cmp(x){x=Q.of(x);const s=this.a*x.b-this.b*x.a;return s<0n?-1:s>0n?1:0}
 sq(){return this.mul(this)}
 floor(){assert(this.a>=0n);return this.a/this.b}
}
const one=new Q(1),zero=new Q(0), min=(a,b)=>a.cmp(b)<=0?a:b,max=(a,b)=>a.cmp(b)>=0?a:b;
function ge(a,b){assert(a.cmp(b)>=0);checks++}
function eq(a,b){assert(a.cmp(b)===0);checks++}
function f(m){const q=m.floor();return new Q(q).add(m.sub(q).sq())}
let cases=0,low=0,high=0,grid=0;
for(let q0=1;q0<=5;q0++)for(let d=2;d<=15;d++)for(let p=1;p<d;p++){
 if(gcd(BigInt(p),BigInt(d))!==1n)continue;
 const q=new Q(q0),z=new Q(p,d),x=z.sq(),e=q.add(x),y=q.add(z),w=x.mul(one.sub(x));
 const Bmax=q.mul(y).mul(one.sub(z));
 const a=w.mul(x).div(q.mul(e.sq())),b=one.div(e).sub(one.div(y));
 const base=e.add(w),lowBranch=base.cmp(y)<0;
 const Bs=[zero,Bmax]; let Bstar=zero;
 const R=z.sq().mul(z).mul(one.add(z)).mul(q.add(z)).div(q.mul(q.add(x)));
 eq(a.div(b),R);
 eq(y.sub(b.mul(Bmax)).sub(base),z.sq().mul(z).mul(q.mul(z.sub(one)).add(one).sub(z.mul(2)).add(z.sq().mul(z))).div(e));
 ge(q.sq(),Bmax);
 if(lowBranch){
  low++; Bstar=y.sub(base).div(a.add(b));Bs.push(Bstar);
  assert(Bstar.cmp(zero)>0&&Bstar.cmp(Bmax)<0);checks++;
  const val=base.add(a.mul(Bstar)); eq(val,y.sub(b.mul(Bstar)));
  eq(val,q.add(x.mul(2).sub(x.sq()).add(R.mul(z)).div(one.add(R))));
  assert(val.cmp(base)>0&&val.cmp(y)<0);checks++;
 }else {high++;ge(base,y)}
 for(const B of Bs){
  const A=e.add(B.div(q));
  const L=m=>min(one,f(m).div(e));
  const residual=m=>m.sub(L(m).mul(max(zero,A.sub(B.div(m)))));
  const alpha=min(residual(e),residual(y));
  eq(alpha.add(A).sub(B.div(e)),min(base.add(a.mul(B)),y.sub(b.mul(B))));
  const ms=[q,e,y,e.add(1),new Q(1,100),new Q(q0+5)];
  for(let j=1;j<=4*(q0+3);j++)ms.push(new Q(j,4));
  for(let j=1;j<=8;j++)ms.push(q.add(z.mul(new Q(j,8))));
  for(const m of ms){
   ge(residual(m),zero); if(m.cmp(e)>=0)ge(residual(m),alpha);
   grid++;
  }
 }
 cases++;
}
console.log(JSON.stringify({cases,low,high,grid,checks},null,2));