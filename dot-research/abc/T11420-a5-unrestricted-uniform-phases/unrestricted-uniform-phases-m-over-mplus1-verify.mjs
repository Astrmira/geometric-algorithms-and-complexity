import assert from "node:assert/strict";
let checks=0;
const gcd=(a,b)=>{if(a<0n)a=-a;while(b){[a,b]=[b,a%b]}return a};
class Q{constructor(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}const g=gcd(a,b);this.a=a/g;this.b=b/g}
 static of(x){return x instanceof Q?x:new Q(x)}
 add(x){x=Q.of(x);return new Q(this.a*x.b+x.a*this.b,this.b*x.b)}
 sub(x){x=Q.of(x);return new Q(this.a*x.b-x.a*this.b,this.b*x.b)}
 mul(x){x=Q.of(x);return new Q(this.a*x.a,this.b*x.b)}
 div(x){x=Q.of(x);return new Q(this.a*x.b,this.b*x.a)}
 cmp(x){x=Q.of(x);const t=this.a*x.b-x.a*this.b;return t<0n?-1:t>0n?1:0}
 sq(){return this.mul(this)} str(){return this.a+"/"+this.b}
}
const z=new Q(0),o=new Q(1),sum=a=>a.reduce((s,x)=>s.add(x),z),eq=(a,b)=>{assert(a.cmp(b)===0);checks++},ge=(a,b)=>{assert(a.cmp(b)>=0);checks++};

const ok=v=>{assert(v);checks++},gt=(x,y)=>ok(x.cmp(y)>0),le=(x,y)=>ge(Q.of(y),x),half=new Q(1,2),four=new Q(4);
const stats={mBanks:0,coefficientMargins:0,xPositive:0,xNegativeUncapped:0,xNegativeCapped:0,center:0,boundaryNear:0,rowPartitions:0,pureColumns:0,pureEquality:0,fullColumnsLow:0,fullColumnsHigh:0,nonPureLow:0,highFar:0,extremeVertices:0,examples:[]};
function constants(m){
 const a=new Q(m,m+1),b=o.sub(a),A=a.sub(b),K=a.sq().add(b.sq()),E=a.mul(K),B=b.mul(2).sub(K.mul(3)),P0=a.mul(b).mul(A);
 const ps=s=>s.mul(s.sq().add(A.mul(s)).sub(a.sq()));
 const p=s=>s.cmp(half)<=0?ps(s):z.sub(ps(o.sub(s)));
 const cs= new Q(3).sub(b.mul(8)).add(b.sq().mul(6)).div(new Q(3).sub(b.mul(4)).add(b.sq().mul(2)));
 return {a,b,A,K,E,B,P0,ps,p,cs};
}
function coef(C,r){
 const {a,b,A,K,E,B,P0,ps,p}=C;
 const x=r.sub(a),G=r.sq().sub(E),J=b.mul(A).mul(2).add(new Q(2).add(b).mul(x)).sub(x.sq()),c=o.sub(x.mul(J).div(G));
 gt(G,z);gt(J,z);gt(c,z);gt(c,A);
 eq(c,p(r).sub(B.mul(x)).div(G));
 const uncapped=c.cmp(a.mul(2))<=0,k=c.sub(o),L=uncapped?z.sub(a.sq()).sub(c.sub(A).sq().div(4)):z.sub(a.sq()).add(new Q(1,4)).add(A.sub(c).div(2));
 const H=r.mul(L).sub(B.mul(x)).add(c.mul(E));
 if(x.cmp(0)===0){eq(H,z);eq(c,o);stats.center++}
 else{
  gt(H,z);
  if(x.cmp(0)>0){
   stats.xPositive++;le(c,o);
   eq(c.sub(A).mul(G),b.mul(P0).mul(2).add(b.mul(x).mul(2)).sub(new Q(2).sub(b).mul(x.sq())).add(x.sq().mul(x)));
   const C0=a.sq().mul(new Q(2).sub(b)).sub(b.mul(A)),C1=a.mul(new Q(2).add(a)).sub(new Q(2).add(b).div(2));gt(C0,z);gt(C1,z);
   ge(new Q(2).sub(r.mul(J).div(G)),z);
  }else{
   const v=z.sub(x);le(v,b.mul(A).mul(4).div(7));gt(c,o);
   ge(J,b.mul(A).mul(new Q(2).sub(new Q(4,3)).sub(new Q(2,49))));
   const Hcap=A.mul(A.mul(a).mul(a.sub(new Q(1,4))).sub(new Q(7).mul(a).sub(b.mul(3)).mul(v).div(4)));
   gt(Hcap,z);
   if(uncapped){
    stats.xNegativeUncapped++;ge(k,v.mul(2).div(a).add(v.sq().mul(4).div(P0.mul(3))));
    gt(new Q(2).div(b.mul(3)).sub(o.div(a)),z);
   }else{
    stats.xNegativeCapped++;ge(H,Hcap);gt(E.sub(r.div(2)),z);
   }
  }
 }
 eq(p(r).sub(c.mul(r.sq())),B.mul(x).sub(c.mul(E)));
 const h=s=>z.sub(ps(o.sub(s))).sub(c.mul(s.sq())).sub(L.mul(s));
 ge(h(half),z);le(h(r),z);le(h(o),h(r));
 return {c,L,H,h};
}
function* partitions(total,max){
 if(!total){yield [];return}
 for(let j=Math.min(total,max);j>=1;j--)for(const rem of partitions(total-j,j))yield [j,...rem];
}
for(let m=2;m<=256;m++){
 const C=constants(m),{a,b,A,K,E,B,P0,cs,ps,p}=C;
 stats.mBanks++;
 gt(P0,z);gt(z,B);gt(E,new Q(1,4));gt(E,a.sq().mul(new Q(9,16)));
 eq(P0,a.sq().sub(E));
 gt(cs,z);gt(z.sub(B),cs);
 const t=cs.sub(A);eq(t,b.mul(K).mul(2).div(new Q(3).sub(b.mul(4)).add(b.sq().mul(2))));
 ge(t,b.mul(new Q(10,27)));le(t,b.mul(new Q(18,17)));gt(t.mul(o.sub(t.div(4))),b.sq());
 for(let i=1;i<=97;i++){
  const r=new Q(i,97);
  if(r.sq().cmp(E)>0){coef(C,r);stats.coefficientMargins++}
  const s=r;if(s.cmp(half)<=0)gt(z,ps(s));
  ge(p(s).sub(cs.mul(s.sq())).add(cs.mul(s)),z);
 }
 // Independent exact bisection around the lower residual boundary.
 let lo=half,hi=a;
 for(let j=0;j<30;j++){let mid=lo.add(hi).div(2);if(mid.sq().cmp(E)>0)hi=mid;else lo=mid;}
 coef(C,hi);stats.coefficientMargins++;stats.boundaryNear++;
 coef(C,a);stats.coefficientMargins++;
 const data=coef(C,o);eq(cs,data.c);stats.coefficientMargins++;
 // One exact intermediate c<2a point on each negative-x side.
 let r=a.sub(b.mul(A).div(100));if(r.sq().cmp(E)>0){coef(C,r);stats.coefficientMargins++}
}
let rng=30211;const rnd=n=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng%n};
for(const m of [2,3,4,5,7,12,23]){
 const C=constants(m),{a,b,A,E,B,cs,p}=C;
 for(const d of [5,6,8,9,10,12]){
  const v=Array.from({length:d+1},(_,i)=>new Q(i,d));
  const pp=v.map(p),sq=v.map(s=>s.sq());
  for(const rows of partitions(d,d)){
   le(sum(rows.map(s=>pp[s])),z);stats.rowPartitions++;
  }
  for(let n=1;n<=3*d;n++){
   const M=new Q(n,d),P=Array.from({length:3},(_,q)=> {
    const r=M.sub(q);
    if(r.cmp(o)>0)return {c:cs,q,high:true};
    if(r.cmp(0)>0&&r.sq().cmp(E)>0)return {...coef(C,r),q,high:false};
    return null;
   }).filter(Boolean);
   if(!P.length)continue;
   const cache=P.map(x=>({...x,bound:B.mul(M.sub(new Q(x.q).add(a))).sub(x.c.mul(new Q(x.q).add(E)))}));
   for(const col of partitions(n,d)){
    const price=sum(col.map(s=>pp[s])),energy=sum(col.map(s=>sq[s]));
    for(const x of cache){
     const left=price.sub(x.c.mul(energy));
     ge(left,x.bound);
     if(x.high)stats.fullColumnsHigh++;
     else{
      stats.fullColumnsLow++;
      if(x.q&&col.every(s=>s<d))stats.nonPureLow++;
      if(x.q===0){stats.pureColumns++;if(left.cmp(x.bound)===0){stats.pureEquality++;const large=col[0]>d/2;ok(large?col.length===1:(M.cmp(a)===0&&col.every(s=>v[s].cmp(b)===0)));}}
     }
    }
   }
  }
 }
 // Exact physical residual star average, plus integer translations.
 const energy=a.mul(a.sq()).add(b.mul(new Q(m).mul(b.sq())));
 eq(energy,E);eq(p(a).add(p(b)),z);
 for(let q=1;q<=4;q++){gt(new Q(q).add(a.sq()),new Q(q).add(E));}
 stats.examples.push({m,mu:o.add(a).str(),Efull:o.add(E).str(),normalized:o.add(a).div(o.add(E)).str()});
 // Unbounded high margins with arbitrary fragments and many integer rows.
 for(let iter=0;iter<100;iter++){
  const q=rnd(100),d=29,k=(q+2)*d+rnd(300),col=[];let n=k;
  while(n){let s=1+rnd(Math.min(n,d));col.push(new Q(s,d));n-=s;}
  const M=new Q(k,d),price=sum(col.map(p)),energy=sum(col.map(s=>s.sq())),bound=B.mul(M.sub(new Q(q).add(a))).sub(cs.mul(new Q(q).add(E)));
  ge(price.sub(cs.mul(energy)),bound);stats.highFar++;
 }
 // Independently enumerate every geometric type of vertex of box+sum cap,
 // for actual q up to 20, and for margins from the three price branches.
 for(let q=0;q<=20;q++)for(const r of [a,o,a.sub(b.mul(A).div(100)),a.add(b.div(3))]){
  const {h}=coef(C,r),target=h(o).mul(q).add(h(r)),M=new Q(q).add(r);
  for(let n=0;n<=q+1;n++)for(let nh=0;nh<=2*q+2;nh++){
    const used=new Q(n).add(half.mul(nh));if(used.cmp(M)>0)continue;
    const plain=h(o).mul(n).add(h(half).mul(nh));ge(plain,target);stats.extremeVertices++;
    const rem=M.sub(used);
    if(rem.cmp(half)>0&&rem.cmp(o)<0){ge(plain.add(h(rem)),target);stats.extremeVertices++;}
  }
 }
}
console.log(JSON.stringify({...stats,checks}));
