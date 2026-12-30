"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;

const A=assert,range=n=>Array.from({length:n},(_,i)=>i),pcross=(a,b)=>a[0].mul(b[1]).sub(a[1].mul(b[0])),d2=(a,b)=>norm(sub(a,b)),dirs=[v(1,0),v(q(3,5),q(4,5)),v(0,1),v(q(-3,5),q(4,5)),v(-1,0),v(q(-3,5),q(-4,5)),v(0,-1),v(q(3,5),q(-4,5))];
let R={banks:[],actualSphere:0,powerIdentity:0,strictBallSigns:0,robustProjectionEdges:0,convexAverage:0,comparisonInequalities:0,directionGrid:0,thirdBallSigns:0,oppositeMisses:0,normalBounds:0};
function ring(d,sign,s){let u=s.div(d),den=q(1).add(u.pow(2)),rad=s.mul(2).div(den),h=d.mul(u.pow(2)).mul(2*sign).div(den),c=v(0,0,d.mul(sign)),P=dirs.map(e=>v(e[0].mul(rad),e[1].mul(rad),h));
 for(let p of P){A(d2(p,c).eq(d.pow(2)),'literal sphere');R.actualSphere++;}
 return {d,sign,c,P};
}
function power(c,p,delta){return delta.add(dot(c,p).mul(2)).sub(norm(p))}
function robust(P,l,a){
 let X=P.map(p=>p.slice(0,2));
 for(let omit=-1;omit<X.length;omit++){let Y=X.filter((p,j)=>j!==omit);for(let j=0;j<Y.length;j++){let x=Y[j],y=Y[(j+1)%Y.length],d=sub(y,x),side=pcross(d,scale(x,q(-1)));
  A(side.cmp(0)>0&&side.pow(2).cmp(norm(d).mul(l.mul(a).pow(2)))>=0,'centered disk survives deletion');R.robustProjectionEdges++;
 }}
}
const s=dyad(12),ell=s.mul(4),a=q(1,8),delta=s.pow(4);
for(let bits of [10,40,80]){
 let I=ring(q(1),1,s),J=ring(q(1n<<B(bits)),-1,s),banks=[I,J];
 for(let a0 of banks){
  robust(a0.P,ell,a);
  A(delta.cmp(a.mul(ell).pow(2).div(2))<=0,'p slack small');for(let p of a0.P){let g=power(a0.c,p,delta),h=p[2].mul(a0.sign);
   A(g.eq(delta)&&norm(p).cmp(ell.pow(2))<=0&&h.eq(norm(p).add(g).sub(delta).div(a0.d.mul(2))),'literal power identity and bounded local layer');R.powerIdentity++;
  }
  let combo=scale(add(a0.P[0],a0.P[4]),q(1,2)),Q=norm(a0.P[0]).add(norm(a0.P[4])).div(2),H=combo[2].mul(a0.sign),other=a0===I?J:I,z=other.c[2].mul(a0.sign);
  A(combo[0].eq(0)&&combo[1].eq(0)&&Q.cmp(a.mul(ell).pow(2))>=0&&H.mul(a0.d).mul(2).eq(Q),'actual centered convex average');R.convexAverage++;
  A(z.mul(2).mul(H).cmp(Q.sub(delta))<=0&&z.cmp(a0.d.mul(2))<=0,'other true ball miss numerical bound');R.comparisonInequalities+=2;
 }
 for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(let p of banks[j].P){let g=power(banks[i].c,p,delta);A((i===j?g.cmp(0)>0:g.cmp(0)<0),'true two ball signs');R.strictBallSigns++;}
 let scaleK=J.d.mul(1024),opposite=0;
 for(let x=-3;x<=3;x++)for(let y=-3;y<=3;y++)for(let z=-3;z<=3;z++)if(x||y||z){
  let c=scale(v(x,y,z),scaleK),n2=norm(c),h1=I.P.map(p=>power(c,p,delta)),h2=J.P.map(p=>power(c,p,delta)),miss1=h1.every(g=>g.cmp(0)<=0),miss2=h2.every(g=>g.cmp(0)<=0);R.directionGrid++;R.thirdBallSigns+=h1.length+h2.length;
  A(!(miss1&&miss2),'no tested larger ball can miss both opposite central stocks');
  for(let [stock,miss] of [[I,miss1],[J,miss2]])if(miss){opposite++;R.oppositeMisses++;let zc=c[2].mul(stock.sign),w2=c[0].pow(2).add(c[1].pow(2));
   A(zc.cmp(0)<0&&zc.cmp(stock.d.mul(2))<=0&&w2.mul(100).cmp(n2)<0&&zc.pow(2).mul(2500).cmp(n2.mul(2401))>0,'actual antipodal normal bound');R.normalBounds++;
  }
 }
 A(opposite>0,'nonvacuous misses of one stock by larger opposite center');R.banks.push({bits,farDistance:J.d.str(),oppositeMisses:opposite});
}
if(typeof console!=="undefined")console.log(JSON.stringify(R,null,2));else text(JSON.stringify(R,null,2));
