"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;

const A=assert,y=v(0,1,0),d2=(a,b)=>norm(sub(a,b)),power=(c,p,delta)=>delta.add(dot(c,p).mul(2)).sub(norm(p));
const R={banks:[],actualSpheres:0,meanRatios:0,nonzeroMeans:0,powerSigns:0,truePairOverlap:0,normalSeparation:0,stripMeans:0};
for(let bits of [10,40,100])for(let mode of ["line4","offset3"]){
 let dirs=mode==="line4"?[v(1,0,0),v(0,0,1),v(-1,0,0),v(0,0,-1)]:[v(1,0,0),v(q(-3,5),0,q(4,5)),v(q(-3,5),0,q(-4,5))],s=dyad(12),delta=s.pow(4),rows=[];
 for(let [i,n] of dirs.entries()){
  let d=q(1n<<B(i*bits)),e=v(n[2],0,n[0].neg()),uy=s.div(d),ue=mode==="line4"?q(0):uy.pow(2).div(16),u2=uy.pow(2).add(ue.pow(2)),den=q(1).add(u2),h=d.mul(2).mul(u2).div(den),tz=d.mul(2).mul(ue).div(den),ty=d.mul(2).mul(uy).div(den),P=[1,-1].map(sign=>add(add(scale(y,ty.mul(sign)),scale(e,tz)),scale(n,h))),c=scale(n,d);
  A(norm(n).eq(1)&&norm(e).eq(1)&&dot(n,e).eq(0)&&dot(n,y).eq(0)&&dot(e,y).eq(0),'rational orthonormal frame');
  for(let p of P){A(d2(p,c).eq(d.pow(2)),'actual sphere');R.actualSpheres++;}
  let Q=norm(P[0]).add(norm(P[1])).div(2),mean=scale(add(P[0],P[1]),q(1,2));A(Q.eq(d.mul(h).mul(2))&&norm(mean).cmp(Q.div(d).pow(2))<=0&&delta.cmp(Q.div(2))<=0,'actual barycentric criterion');R.meanRatios++;
  if(mode==="offset3"){A(tz.cmp(0)>0&&dot(mean,e).eq(tz)&&tz.cmp(h.div(16))<=0,'nonzero true tangent mean at controlled scale');R.nonzeroMeans++;}
  let horiz=n[0].abs().cmp(n[2].abs())>=0?2:0,vert=horiz===2?0:2,w=mean[horiz].abs();
  A(n[vert].pow(2).cmp(q(1,2))>=0&&P[0][1].cmp(0)>0&&P[1][1].cmp(0)<0&&mean[1].eq(0)&&Q.cmp(P[0][1].pow(2))>=0&&w.cmp(Q.div(d))<=0,'actual horizontal middle-strip criterion');
  R.stripMeans++;
  rows.push({d,n,c,P,Q,mean});
 }
 for(let i=0;i<rows.length;i++)for(let j=0;j<rows.length;j++)for(let p of rows[j].P){let z=power(rows[i].c,p,delta);A(i===j?z.eq(delta):z.cmp(0)<0,'all actual strict ball powers');R.powerSigns++}
 for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){A(dot(rows[i].n,rows[j].n).cmp(0)<=0&&delta.cmp(0)>0,'actual overlap only p, all own/cross signs checked');R.truePairOverlap++;
  A(rows[j].d.cmp(rows[i].d.mul(16))>=0&&d2(rows[i].n,rows[j].n).cmp(q(1,64))>=0,'exact separated inward normals');R.normalSeparation++;
 }
 R.banks.push({bits,mode,rowCount:rows.length});
}
if(typeof console!=="undefined")console.log(JSON.stringify(R,null,2));else text(JSON.stringify(R,null,2));
