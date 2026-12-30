"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;



const A=assert,circle=t=>v(q(1).sub(t.pow(2)).div(q(1).add(t.pow(2))),t.mul(2).div(q(1).add(t.pow(2)))),R={banks:[],sphere:0,core:0,peaks:0,pairs:0,normal:0,margins:0,ballPowers:0,bisections:0};
for(let [r0,h,m] of [[q(1,3),3,4],[q(1,8),7,8],[q(1,32),12,17],[dyad(10),19,23],[dyad(24),31,32]]){
 let [D,r]=circle(r0),lambda=q(1,1024*(m+1)*(m+1)),a=r.div(D).mul(q(1).sub(lambda)),[dg,g]=circle(a),rp=r.mul(g),Delta=rp.mul(lambda);
 let guards=Array.from({length:m},(_,j)=>{let t=q(j+1,m+1),u=circle(t);return v(g.mul(u[0]),g.mul(u[1]),0,dg)});
 let lat=Array.from({length:h},(_,i)=>circle(q(i+1,1000*(m+1)*(h+1)*(h+1))));
 let core=lat.map((_,i)=>{let b=r.div(D).mul(q(i+1,1000*(m+1)*(h+1)*(h+1))),[d,z]=circle(b);return v(0,0,z,d)});
 let X=[...core,...guards];
 A(X.every(x=>norm(x).eq(1))&&r.pow(2).add(D.pow(2)).eq(1),'true S3 and latitude');R.sphere+=X.length;
 A(rp.add(D.mul(dg)).sub(D).eq(Delta),'exact desired guard peak excess');
 let minMargin=null;
 for(let i=0;i<h;i++){
 let [c,z]=lat[i],fc=core.map(x=>r.mul(z).mul(x[2]).add(D.mul(x[3]))),ci=fc[i],second=fc.filter((_,j)=>i!==j).reduce(max,q(-2));
 A(ci.cmp(second)>0&&ci.cmp(D)>=0,'strict owned latitude');R.core++;
 for(let j=0;j<m;j++){
 let lo=q(j+1,m+1),hi=lo.add(q(1,8*(m+1))),dir=circle(lo),val=t=>rp.mul(c).mul(dot(dir,circle(t))).add(D.mul(dg));
 A(val(lo).cmp(ci)>0&&val(hi).cmp(ci)<0,'peak and shoulder bracket');R.peaks++;
 let chosen=null;
 for(let k=0;k<256;k++){
 let t=lo.add(hi).div(2),uv=circle(t),n=v(r.mul(c).mul(uv[0]),r.mul(c).mul(uv[1]),r.mul(z),D),f=val(t),lower=ci.cmp(f)<=0?ci:f,guardSecond=guards.filter((_,id)=>id!==j).map(x=>dot(n,x)).reduce(max,q(-2)),runner=max(second,guardSecond);R.bisections++;
 if(lower.cmp(runner)>0){chosen={n,lower,runner};break}
 if(f.cmp(ci)>0)lo=t;else hi=t;
 }
 A(chosen!==null,'rational strict pair found');let {n,lower,runner}=chosen,k=lower.add(runner).div(2),gamma=lower.sub(runner).div(2),hit=[];
 A(norm(n).eq(1)&&n[3].eq(D),'same exact unit latitude');R.normal++;
 for(let id=0;id<X.length;id++){let x=X[id],f=dot(n,x).sub(k);A(f.abs().cmp(gamma)>=0,'exact positive separated margin');R.margins++;if(f.cmp(0)>0)hit.push(id);
 let u=scale(x.slice(0,3),q(1).div(q(1).add(x[3]))),cc=D.add(k),center=scale(n.slice(0,3),q(1).div(cc)),rad=norm(center).add(D.sub(k).div(cc));
 A(cc.cmp(0)>0&&rad.cmp(0)>0&&cc.mul(rad.sub(norm(sub(u,center)))).eq(f.mul(q(1).add(norm(u)))),'one common chart actual ball');R.ballPowers++;
 }
 A(JSON.stringify(hit)===JSON.stringify([i,h+j]),'exact desired cross pair');R.pairs++;
 if(minMargin===null||gamma.cmp(minMargin)<0)minMargin=gamma;
 }
 }
 R.banks.push({latitudeParam:r0.str(),h,m,pairs:h*m,minMargin:minMargin.str()});
}
if(typeof console!=="undefined")console.log(JSON.stringify(R,null,2));else text(JSON.stringify(R,null,2));