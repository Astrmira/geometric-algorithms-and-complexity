"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;

const A=assert,range=n=>Array.from({length:n},(_,i)=>i),d2=(a,b)=>norm(sub(a,b)),scale144=q(144);
let R={banks:[],actualBalls:0,actualStockPoints:0,actualMisses:0,actualShallowHits:0,poleBounds:0,truePowerIdentities:0,trueInvertedSigns:0,invertedRadiusBounds:0,distanceIdentities:0,biLipschitz:0};
function control(c,r2,P,shallowCount){
 let powers=P.map(p=>r2.sub(d2(c,p))),miss=powers.findIndex(g=>g.cmp(0)<=0);
 A(miss>=0&&powers.some(g=>g.cmp(0)>0),'actual nonfull ball trace');R.actualMisses+=powers.filter(g=>g.cmp(0)<=0).length;R.actualShallowHits+=shallowCount;
 let j=0;for(let i=1;i<3;i++)if(c[i].abs().cmp(c[j].abs())>0)j=i;
 let pole=v(...range(3).map(i=>i===j? (c[j].cmp(0)>=0?-12:12):0)),Pi=d2(c,pole).sub(r2),qq=P[miss],bound=d2(c,qq).sub(r2).add(dot(c,sub(qq,pole)).mul(2)).add(norm(pole)).sub(norm(qq));
 A(Pi.eq(bound)&&Pi.cmp(0)>0&&Pi.cmp(q(100))>0,'exact actual external pole');R.poleBounds++;
 let cc=add(scale(sub(c,pole),scale144.div(Pi)),pole),rr2=r2.mul(scale144.pow(2)).div(Pi.pow(2));
 A(rr2.cmp(400)<0&&norm(cc).cmp(1600)<0,'fixed bounded transformed radius and center');R.invertedRadiusBounds++;
 let Y=P.map(p=>{let a=sub(p,pole),y=scale(a,q(1).div(norm(a))),y1=add(scale(y,scale144),pole);return {y,y1};});
 for(let i=0;i<P.length;i++){
  let y=Y[i],gNew=rr2.sub(d2(cc,y.y1)),expected=powers[i].mul(norm(y.y)).mul(scale144.pow(2)).div(Pi);
  A(gNew.eq(expected),'true projective inversion power identity');R.truePowerIdentities++;
  A(gNew.cmp(0)===powers[i].cmp(0),'all strict physical signs invariant');R.trueInvertedSigns++;
 }
 for(let i=0;i<P.length;i++)for(let k=0;k<i;k++){
  let dd=d2(P[i],P[k]),ee=d2(Y[i].y1,Y[k].y1),expected=dd.mul(scale144.pow(2)).div(d2(P[i],pole).mul(d2(P[k],pole)));
  A(ee.eq(expected),'exact physical inversion distance identity');R.distanceIdentities++;
  A(ee.cmp(dd.mul(4))<=0&&ee.cmp(dd.div(4))>=0,'constant distortion in unit cell');R.biLipschitz++;
 }
 R.actualBalls++;R.actualStockPoints+=P.length;
}
for(let bits of [8,32,96,240]){
 let d=q(1n<<B(bits)),c=v(0,0,d),delta=dyad(Math.max(12,bits+8)),r2=d.pow(2).add(delta),P=[v(0,0,0)];
 for(let i=1;i<=8;i++){
  let t=q(i,20),u=t.div(d.mul(2)),den=q(1).add(u.pow(2)),x=d.mul(u).mul(2).div(den),z=d.mul(u.pow(2)).mul(2).div(den),p=v(x,0,z);
  A(d2(c,p).eq(d.pow(2))&&r2.sub(d2(c,p)).eq(delta),'actual extremely shallow original sphere mark');P.push(p);P.push(v(x,0,0));
 }
 P.push(v(q(1,2),q(1,2),q(3,4)));control(c,r2,P,9);
 for(let n of [v(q(3,5),q(4,5),0),v(q(-3,5),0,q(4,5)),v(0,q(-3,5),q(-4,5))]){
  let c2=scale(n,d),p0=v(q(1,2),q(1,2),q(1,2)),r22=d2(c2,p0).add(delta),P2=[];
  for(let x of [q(1,8),q(3,8),q(7,8)])for(let y of [q(1,8),q(7,8)])for(let z of [q(1,8),q(7,8)])P2.push(v(x,y,z));
  P2.push(p0);control(c2,r22,P2,1);
 }
 R.banks.push({bits,centerScale:d.str(),rows:4});
}
control(v(0,0,0),q(1,4),[v(0,0,0),v(q(1,4),0,0),v(q(1,2),0,0),v(1,1,1)],0);
if(typeof console!=="undefined")console.log(JSON.stringify(R,null,2));else text(JSON.stringify(R,null,2));
