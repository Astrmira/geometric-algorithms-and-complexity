"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));

function circle(t){let den=q(1).add(t.pow(2));return {rad:t.mul(2).div(den),z:q(1).sub(t.pow(2)).div(den)}}
function U(v0,v1){let d=q(1).add(v0.pow(2)).add(v1.pow(2));return v(q(1).sub(v0.pow(2)).sub(v1.pow(2)).div(d),v0.mul(2).div(d),v1.mul(2).div(d))}
function physFlip(y,n,k){let den=k.add(n[3]),Pden=q(1).add(y[3]);A(den.cmp(0)>0&&Pden.cmp(0)>0,'opposite stereographic pole gives true inside-ball representation');let p=scale(y.slice(0,3),q(1).div(Pden)),c=scale(n.slice(0,3),q(1).div(den)),b2=norm(c).sub(k.sub(n[3]).div(den)),pw=d2(p,c).sub(b2),score=dot(n,y).sub(k);A(b2.cmp(0)>0&&pw.mul(den).eq(score.mul(q(1).add(norm(p))).neg())&&pw.cmp(0)===-score.cmp(0),'exact opposite-pole ordinary ball power equals lifted affine score');return pw}
let nearBanks=[],nearActualCapChecks=0,nearActualPhysicalPowers=0,nearNonzeroDrop=0,nearMarginChecks=0,nearSignChecks=0;
for(let L of [8,16,32,64,120]){
 let d=dyad(L),delta=d.pow(4),gamma=delta,alpha=gamma.div(d).mul(16),RZ=circle(d),z0=RZ.z,n=v(alpha,0,0,q(1,2)),stock=[];
 for(let i=0;i<3;i++)for(let s of [-1,1])for(let k of [-1,0,1]){
  let uu=circle(d.add(delta.mul(q(k,128)))),xy=[q(0),q(0),q(0)];xy[i]=uu.rad.mul(s);let y=v(...xy,uu.z);A(norm(y).eq(1)&&y[3].sub(z0).abs().cmp(delta)<=0&&norm(y.slice(0,3)).cmp(d.pow(2).mul(9))<=0,'actual collapsed sphere section point');stock.push(y);
 }
 let de=circle(q(1,512)),e=v(de.rad,de.z,0,0),a=v(alpha,0,0,0);A(norm(e).eq(1),'actual rational nearly perpendicular horizontal drop');
 for(let K of [q(-2),q(2)]){
  let k=z0.div(2).add(gamma.mul(K)),H=0;
  for(let x of stock){let err=dot(a,e).mul(dot(e,x)),sc=dot(n,x).sub(k);A(err.abs().cmp(gamma.div(4))<=0,'actual score error bound for near-normal horizontal drop');if(!err.eq(0))nearNonzeroDrop++;
   A(sc.abs().cmp(gamma)>=0,'genuine separated near-normal cap');nearMarginChecks++;A(sc.cmp(0)===sc.sub(err).cmp(0),'actual strict near-normal signs preserved');nearSignChecks++;physFlip(x,n,k);nearActualPhysicalPowers++;if(sc.cmp(0)>0)H++;
  }
  A(H>0&&H<stock.length,'strict nontrivial true inside-ball trace on collapsed sphere bank');nearActualCapChecks++;
 }
 nearBanks.push({L,N:stock.length,actualSeparatedInsideBallQueries:2});
}
let farBanks=[],farActualQueries=0,farSecantChecks=0,farNonzeroErrorChecks=0,farActualPowers=0,farSignChecks=0,farMarginChecks=0;
for(let L of [8,24,64])for(let mode=0;mode<2;mode++){
 let d=dyad(L),delta=d.pow(4),gamma=delta,lat=mode===0?q(1,2):dyad(L/2),rz=circle(lat),r0=rz.rad,z0=rz.z,x0=v(r0,0,0,z0),alpha=gamma.mul(r0).div(d.pow(2)).mul(4),n=v(alpha.mul(q(3,5)),alpha.mul(q(4,5)),0,q(1,2)),groups=[];
 A(norm(n).cmp(1)<=0&&r0.cmp(d.mul(16))>0,'actual far section and bounded near-normal score');
 for(let i of [-1,0,1]){let group=[];for(let j of [-1,0,1]){
    let h0=d.div(r0).mul(q(i,4).add(q(j,65536))),h1=d.div(r0).mul(q(j,65536)),U0=U(h0,h1),Z=circle(lat.add(delta.mul(q(j,128)))),y=v(...scale(U0,Z.rad),Z.z),H=v(y[1],y[2],y[3].sub(z0).div(r0)),g=y[0].sub(r0).add(z0.mul(H[2]));
    A(norm(y).eq(1)&&g.eq(d2(y,x0).div(r0.mul(-2))),'actual exact radial graph tangent defect');group.push({y,H,g});
  }groups.push(group);}
 let stock=groups.flat(),vals=stock.map(x=>dot(n,x.y)).sort((a,b)=>a.cmp(b)),ks=[];for(let jj of [3,6]){let lo=vals[9-jj-1],hi=vals[9-jj];if(hi.sub(lo).cmp(gamma.mul(2))>=0)ks.push(lo.add(hi).div(2));}
 A(ks.length>0,'at least one actual separated inside-ball cap in far bank');farActualQueries+=ks.length;
 for(let i=0;i<groups.length;i++)for(let j=i;j<groups.length;j++){let a=groups[i][0],b=groups[j][0],dh=sub(b.H,a.H),den=norm(dh),grad=den.eq(0)?v(0,0,0):scale(dh,b.g.sub(a.g).div(den));for(let x of i===j?groups[i]:[...groups[i],...groups[j]]){
  let fit=a.g.add(dot(grad,sub(x.H,a.H))),err=fit.sub(x.g);A(err.mul(alpha).abs().cmp(gamma.div(4))<=0,'actual pair-box secant error on clustered far sites');farSecantChecks++;if(!err.eq(0))farNonzeroErrorChecks++;
  for(let k of ks){let sc=dot(n,x.y).sub(k);A(sc.abs().cmp(gamma)>=0,'exact far-bank separated cap margin');farMarginChecks++;A(sc.cmp(0)===sc.add(err.mul(n[0])).cmp(0),'far-bank true cap sign preserved by secant projection');farSignChecks++;physFlip(x.y,n,k);farActualPowers++;}
 }}
 farBanks.push({L,mode,N:stock.length,actualSeparatedInsideBallQueries:ks.length});
}
const result={nearBanks,nearActualCapChecks,nearActualPhysicalPowers,nearNonzeroDrop,nearMarginChecks,nearSignChecks,farBanks,farActualQueries,farSecantChecks,farNonzeroErrorChecks,farActualPowers,farSignChecks,farMarginChecks};if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
