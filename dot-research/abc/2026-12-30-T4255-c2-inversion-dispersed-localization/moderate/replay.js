"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;

const A=assert,range=n=>Array.from({length:n},(_,i)=>i),d2=(a,b)=>norm(sub(a,b)),cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))],pcross=(a,b)=>a[0].mul(b[1]).sub(a[1].mul(b[0])),floorQ=z=>{let a=z.a/z.b;return z.a<0n&&z.a%z.b!==0n?a-1n:a};
let R={banks:[],actualThinSites:0,thinTruePowers:0,thinQuadraticRelation:0,thinDeterminants:0,thinCovectorRank:0,actualWideSites:0,wideTruePowers:0,wideTripleAreas:0,wideProjectedDeterminants:0,roundedPowerBounds:0,roundedDeepPreserved:0,actualMisses:0};
for(let bits of [8,16,24]){
 let F=q(1n<<B(bits)),d=F.pow(4);
 let eps=q(1).div(F.pow(8)),rows=[];
 for(let sign of [-1,1]){
  let c=v(0,0,d.mul(sign)),r2=d.pow(2).add(eps),P=[];
  // rational stereographic line through the center tangent, each parameter exact
  for(let i=0;i<16;i++){
   let t0=q(2*i-15,64),u=t0.div(d.mul(2)),den=q(1).add(u.pow(2)),xx=d.mul(u).mul(2).div(den),zz=d.mul(u.pow(2)).mul(2*sign).div(den),p=v(xx,0,zz);
   A(d2(p,c).eq(d.pow(2))&&r2.sub(d2(p,c)).eq(eps)&&zz.abs().cmp(q(1).div(F.pow(3)))<0,'actual shallow circle line markers');R.actualThinSites++;
   P.push(p);
  }
  rows.push({c,r2,P,sign});
 }
 for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(let p of rows[j].P){let g=rows[i].r2.sub(d2(p,rows[i].c));A(i===j?g.eq(eps):g.cmp(0)<0,'real opposite ball powers');R.thinTruePowers++}
 for(let row of rows){
  let c_q=add(row.c,v(eps.div(2),eps.div(3),0)),u=q(1).div(F.pow(4)),lq=v(q(1).sub(u.pow(2)).div(q(1).add(u.pow(2))),u.mul(2).div(q(1).add(u.pow(2))),0),X=[];
  A(norm(lq).eq(1)&&norm(cross(lq,c_q)).cmp(0)>0,'two actual independent covectors');R.thinCovectorRank++;
  for(let p of row.P){let t=dot(lq,p),Y=dot(c_q,p).mul(2),B0=norm(row.c).sub(row.r2),g=row.r2.sub(d2(p,row.c));
   A(Y.sub(norm(p).add(B0).add(g)).abs().cmp(eps.mul(4))<=0&&Y.sub(t.pow(2)).abs().cmp(q(1).div(F.pow(3)))<=0,'actual linear ordinate shallow quadratic compatibility');R.thinQuadraticRelation++;X.push(v(t,Y));}
  for(let i=0;i<X.length;i++)for(let j=i+1;j<X.length;j++)for(let k=j+1;k<X.length;k++){
   let x=X[i],y0=X[j],z=X[k],dd=pcross(sub(y0,x),sub(z,x)),a=y0[0].sub(x[0]),b=z[0].sub(y0[0]);
   A(a.cmp(q(1).div(F.mul(100)))>0&&b.cmp(q(1).div(F.mul(100)))>0&&dd.cmp(q(1).div(F.pow(3)).div(100000))>0,'actual strict t curvature area');R.thinDeterminants++;
  }
 }
 let wide=range(16).map(i=>{let t=q(i-8,32);return v(t,t.pow(2),t.pow(3))});
 for(let p of wide){A(norm(p).cmp(1)<0,'actual wide ball hit');R.actualWideSites++;R.wideTruePowers++;}
 for(let i=0;i<wide.length;i++)for(let j=i+1;j<wide.length;j++)for(let k=j+1;k<wide.length;k++){
  let a=sub(wide[j],wide[i]),b=sub(wide[k],wide[i]),cr=cross(a,b),proj=cr[2];
  A(norm(cr).cmp(q(1).div(F.pow(12)))>0&&proj.cmp(q(1).div(F.pow(12)))>0,'wide actual triple and fixed projection determinants');R.wideTripleAreas++;R.wideProjectedDeterminants++;
 }
 // deep rounding subtrace; p near quadratic surface with deliberately signed physical slack
 let c=v(q(1,7),q(-1,11),F.pow(2).add(q(1,13))),r2=norm(c),Acoef=q(0),mesh=q(1).div(F.pow(8)),cq=c.map(z=>q(floorQ(z.div(mesh))).mul(mesh)),Aq=q(floorQ(Acoef.sub(mesh.mul(6)).div(mesh))).mul(mesh);
 let hits=0,miss=0;
 for(let i=0;i<128;i++){
  let x=q((i%9)-4,100).div(F.pow(2)),y0=q((i%7)-3,100).div(F.pow(2)),z0=x.pow(2).add(y0.pow(2)).sub(c[0].mul(x).mul(2)).sub(c[1].mul(y0).mul(2)).div(c[2].mul(2)),sg=(i%3===0?-1:1),z=z0.add(q(sg*(i+2)).div(F.pow(6).mul(c[2]))),p=v(x,y0,z),g=r2.sub(d2(p,c)),gg=Aq.add(dot(cq,p).mul(2)).sub(norm(p));
  A(gg.cmp(g)<=0&&g.sub(gg).cmp(q(1).div(F.pow(6)).div(2))<=0,'actual inward-rounded power comparison');R.roundedPowerBounds++;
  if(g.cmp(q(1).div(F.pow(6)))>=0){A(gg.cmp(0)>0,'deep genuine hit preserved');R.roundedDeepPreserved++;hits++;}
  if(g.cmp(0)<0){A(gg.cmp(0)<0,'genuine miss not added');R.actualMisses++;miss++;}
 }
 A(hits>0&&miss>0,'nontrivial deep/miss rounding');R.banks.push({bits,thinCenterDistance:d.str(),deep:hits,miss});
}
if(typeof console!=="undefined")console.log(JSON.stringify(R,null,2));else text(JSON.stringify(R,null,2));
