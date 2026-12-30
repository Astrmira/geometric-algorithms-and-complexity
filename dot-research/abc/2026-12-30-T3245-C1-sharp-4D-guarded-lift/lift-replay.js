"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;

const A=assert,range=n=>Array.from({length:n},(_,i)=>i);
function isqrt(n){A(n>=0n);if(n<2n)return n;let x=1n<<B(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
function sqrtFloorDyadic(r,K){A(r.cmp(0)>=0);let n=(r.a<<(2n*B(K)))/r.b,a=isqrt(n);let ans=q(a,1n<<B(K));A(ans.pow(2).cmp(r)<=0&&ans.add(dyad(K)).pow(2).cmp(r)>0,"exact dyadic sqrt bracket");return ans}
const result={banks:[],variableRadiusPowerIdentities:0,variableRadiusSigns:0,fixedRadiusSigns:0,unitScaleIdentities:0,exactSqrtBrackets:0,baseAndGuardChecks:0};
const base=[];for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)base.push(v(i,j));
const lines=[];
for(let c=-2;c<=2;c++)lines.push(v(0,1,c));
for(let [a,b] of [[1,1],[1,-1],[2,3],[-3,2],[4,1],[2,-1]])for(let c=-2;c<=2;c++)lines.push(v(a,b,c));
for(let bits of [30,90,180]){
 const h=dyad(bits),eps=dyad(2*bits+20),width2=h.pow(2).div(9),P=base.flatMap(([x,y])=>[-1,0,1].map(j=>({p:v(x,y.add(h.mul(j))),base:v(x,y),guard:j!==0})));
 function map(p){let [x,y]=p;return [eps.mul(x),eps.mul(y),eps.pow(2).mul(x.pow(2).sub(y.pow(2))),eps.pow(2).mul(x.mul(y).mul(2))]}
 let minVar=null,minFixed=null;
 for(let [a,b,c]of lines){
  let n=a.pow(2).add(b.pow(2)),Cv=[eps.mul(c).mul(a).mul(-2).div(n),eps.mul(c).mul(b).mul(-2).div(n),a.pow(2).sub(b.pow(2)).neg().div(n.mul(2)),a.mul(b).neg().div(n)];
  A(norm(Cv.slice(2)).eq(q(1,4)));
  let R2=norm(Cv).sub(eps.pow(2).mul(2).mul(c.pow(2).sub(width2)).div(n));A(R2.cmp(0)>0,"real positive radius");
  let s2=q(1).sub(eps.pow(2).mul(8).mul(c.pow(2).add(width2)).div(n));A(s2.cmp(0)>0&&s2.cmp(1)<0);
  let s=sqrtFloorDyadic(s2,8*bits+100);result.exactSqrtBrackets++;
  const Cf=[Cv[0],Cv[1],Cv[2].mul(s),Cv[3].mul(s)];
  for(let {p,base:u,guard}of P){
   let z=map(p),L=a.mul(p[0]).add(b.mul(p[1])).add(c),score=L.pow(2).sub(width2);
   let physical=norm(sub(z,Cv)).sub(R2),formula=eps.pow(2).mul(2).mul(score).div(n).add(eps.pow(4).mul(norm(p).pow(2)));
   A(physical.eq(formula),"exact four-dimensional Euclidean ball identity");result.variableRadiusPowerIdentities++;
   const intended=!guard&&a.mul(u[0]).add(b.mul(u[1])).add(c).eq(0);
   A((score.cmp(0)<0)===intended,"actual planar strip guard test");result.baseAndGuardChecks++;
   A(physical.cmp(0)===score.cmp(0),"variable ball strict sign");result.variableRadiusSigns++;
   let fixed=norm(sub(z,Cf)).sub(q(1,4));
   A(fixed.cmp(0)===score.cmp(0),"true equal-radius ball strict sign");result.fixedRadiusSigns++;
   let unit=norm(sub(scale(z,q(2)),scale(Cf,q(2)))).sub(1);
   A(unit.eq(fixed.mul(4)),"true unit-ball scaling");result.unitScaleIdentities++;
   minVar=minVar===null||physical.abs().cmp(minVar)<0?physical.abs():minVar;
   minFixed=minFixed===null||fixed.abs().cmp(minFixed)<0?fixed.abs():minFixed;
  }
 }
 result.banks.push({guardBits:bits,epsilonBits:2*bits+20,baseLabels:base.length,guardLabels:P.length-base.length,queries:lines.length,strictTests:P.length*lines.length,variableMarginNumeratorBits:minVar.a.toString(2).length,variableMarginDenominatorBits:minVar.b.toString(2).length,fixedMarginNumeratorBits:minFixed.a.toString(2).length,fixedMarginDenominatorBits:minFixed.b.toString(2).length});
}
console.log(JSON.stringify(result,null,2))