"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;

const A=assert,range=n=>Array.from({length:n},(_,i)=>i),d2=(a,b)=>norm(sub(a,b)),pc=x=>{let k=0;while(x){x&=x-1;k++;}return k},lift=x=>{let n=norm(x),den=q(1).add(n);return v(...scale(x,q(2).div(den)),n.sub(1).div(den))},cyl=(x,y)=>v(x,y,y.pow(2).div(2));
let R={banks:[],actualLabels:0,sphereLift:0,onSameCylinder:0,physicalBallPower:0,coeffRecovery:0,uniformRoundError:0,strictMarginInclusions:0,nearBoundary:0,strictSignChanges:0,exactHittingTransfer:0,hittingSubsets:0};
function form(c,rr){let D=norm(c).sub(rr),z=v(D.add(1).div(2),...scale(c,q(-1)),q(1).sub(D).div(2)),s=z.reduce((a,b)=>max(a,b.abs()),q(0));return {nu:scale(z,q(1).div(s)),scale:s};}
const fc=(nu,x)=>dot(nu,v(1,...lift(x)));
function tau(n,rows,k){let H=rows.filter(r=>pc(r)>=k);if(!H.length)return 0;let ans=n;for(let s=0;s<(1<<n);s++){let c=pc(s);if(c>=ans)continue;R.hittingSubsets++;if(H.every(h=>h&s))ans=c;}return ans;}
let seed=5921,rnd=k=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)%k};
for(let bits of [20,60,120]){
 let delta=dyad(bits),e=delta.mul(64),P=[],Q=[],n=14;
 for(let i=0;i<n;i++){
  let x=q((i%7)-3,8),y=q(Math.floor(i/7)*3+(i%3)-2,9),x0=x.add(delta.mul(q((i%3)-1,8))),y0=y.add(delta.mul(q((i%5)-2,16)));
  let p=cyl(x0,y0),u=cyl(x,y);A(norm(sub(p,u)).cmp(delta.pow(2))<=0&&p[2].mul(2).eq(p[1].pow(2))&&u[2].mul(2).eq(u[1].pow(2)),'actual same-cylinder low-bit representative');R.onSameCylinder++;
  P.push(p);Q.push(u);A(norm(lift(p)).eq(1)&&norm(lift(u)).eq(1),'actual spherical lifts');R.sphereLift+=2;R.actualLabels++;
 }
 for(let i=0;i<n;i++)for(let j=0;j<i;j++)A(d2(Q[i],Q[j]).cmp(0)>0,'distinct low bit labels');
 let balls=[];
 for(let i=0;i<50;i++){
  let c=v(q(rnd(17)-8,7),q(rnd(15)-7,8),q(rnd(17)-8,6)),rr=q(1+rnd(21),20);balls.push({c,rr});
 }
 for(let i=0;i<n;i++){
  let c=v(q(2,3),q((i%5)-2,7),q(3,4)),rr=norm(sub(P[i],c)).add(delta.pow(2));balls.push({c,rr});
 }
 for(let i=0;i<n;i+=3){
  let c=v(q(1n<<B(bits/2)),q(-2,3),q(1,4)),rr=norm(sub(P[i],c)).add(delta.pow(2));balls.push({c,rr});
 }
 let orig=[],shr=[],sMax=0;
 for(let {c,rr} of balls){
  let fo=form(c,rr),nu=fo.nu,[a0,a1,a2,a3,a4]=nu,co=[a0.sub(a4),a1.mul(2),a2.mul(2),a3.add(a0).add(a4),a0.add(a4),a0.add(a4).div(4)];
  A(co[0].add(co[4]).div(2).eq(a0)&&co[4].sub(co[0]).div(2).eq(a4)&&co[1].div(2).eq(a1)&&co[2].div(2).eq(a2)&&co[3].sub(co[4]).eq(a3),'actual cylinder polynomial coefficient recovery');
  A(co.reduce((a,b)=>max(a,b.abs()),q(0)).cmp(q(1,2))>=0,'normalized form cannot vanish on cylinder');R.coeffRecovery++;
  let op=0,cl=0,critical=0;
  for(let i=0;i<n;i++){
   let a=fc(nu,P[i]),b=fc(nu,Q[i]),trueP=d2(P[i],c).sub(rr).div(q(1).add(norm(P[i])).mul(fo.scale)),trueQ=d2(Q[i],c).sub(rr).div(q(1).add(norm(Q[i])).mul(fo.scale));
   A(a.eq(trueP)&&b.eq(trueQ),'true normalized Euclidean ball powers');R.physicalBallPower+=2;
   A(a.sub(b).abs().cmp(e)<=0,'uniform actual normalized rounding error');R.uniformRoundError++;
   if(a.abs().cmp(e.mul(2))<=0){critical++;R.nearBoundary++;}
   if((a.cmp(0)<0)!==(b.cmp(0)<0))R.strictSignChanges++;
   if(a.cmp(0)<0)op|=1<<i;
   if(b.cmp(e.neg())<0){cl|=1<<i;A(a.cmp(0)<0,'actual inward round hit true original');R.strictMarginInclusions++;}
   if(a.cmp(e.mul(-2))<0)A(b.cmp(e.neg())<0,'all original deep hits retained inward');
  }
  A((cl&~op)===0&&pc(op)-pc(cl)<=critical,'actual trace transfer inequality');sMax=Math.max(sMax,critical);orig.push(op);shr.push(cl);
 }
 for(let r=sMax+1;r<=n;r++){A(tau(n,orig,r)<=tau(n,shr,r-sMax),'exact finite-family transversal transfer');R.exactHittingTransfer++;}
 R.banks.push({bits,n,queryCount:balls.length,criticalBound:sMax});
}
if(typeof console!=="undefined")console.log(JSON.stringify(R,null,2));else text(JSON.stringify(R,null,2));
