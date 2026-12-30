"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;
function isqrt(n){if(n<2n)return n;let x=1n<<B(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
const sr=q(1n,1n<<120n),den=sr.b,near=(Q,h)=>h.add(q(isqrt(Q.a*den*den/Q.b),den)).sub(sr);
let result={K:32,pairBanks:[],physicalPowerChecks:0,binsChecked:0,largestUnsharedBins:0,collisionUpperChecks:0};
for(let kind of ["ellipse","parabolic ball"]){let E=[];
 for(let i=0;i<28;i++){if(kind==="ellipse"){let c=q((i*13)%31-15,100),a=q(2+(i*7)%11,1+(i%2)),b=q(2+(i*17)%9,2),h=q((i*11)%13-6,71),qfun=u=>b.pow(2).mul(q(1).sub(u.sub(c).pow(2).div(a.pow(2))));E.push({h,qfun,power:p=>p[1].sub(h).pow(2).sub(qfun(p[0]))});}else{let h=q((i*7)%19-9,83),cz=q((i*11)%31-15,13),cy=q((i*3)%17-8,53),c0=q(8+i%7),r2=c0.add(cy.pow(2)).add(cz.pow(2)),C=[h,cy,cz],qfun=u=>c0.sub(u.pow(4)).add(cz.mul(2).sub(1).mul(u.pow(2))).add(cy.mul(2).mul(u));E.push({h,qfun,power:p=>norm(sub([p[1],p[0],p[0].pow(2)],C)).sub(r2)})}}
 let max=0,nonzero=0,m=0;
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){let A=E[i],B=E[j],bad=0;for(let g=0;g<32;g++){let left=q(g-16,32),step=q(1,32),ua=left.add(step.div(10)),ub=left.add(step.mul(q(9,10))),qa=A.qfun(ua),qb=B.qfun(ub);assert(qa.cmp(0)>0&&qb.cmp(0)>0);let p=[ua,near(qa,A.h)],r=[ub,near(qb,B.h)];assert(p[1].cmp(A.h)>0&&p[1].cmp(B.h)>0&&r[1].cmp(A.h)>0&&r[1].cmp(B.h)>0,"common side");let aa=A.power(p),bb=B.power(r),ab=B.power(p),ba=A.power(r);assert(aa.cmp(0)<0&&bb.cmp(0)<0,"own graph strict");if(ab.cmp(0)>=0&&ba.cmp(0)>=0)bad++;result.physicalPowerChecks+=4;result.binsChecked++}
  assert(bad<=4,"pair has at most four unshared bins");if(bad>0)nonzero++;max=Math.max(max,bad);m++;result.collisionUpperChecks++;}
 result.pairBanks.push({kind,columns:E.length,pairChecks:m,pairsWithCrossingBin:nonzero,maxUnsharedBins:max});result.largestUnsharedBins=Math.max(result.largestUnsharedBins,max)
}
console.log(JSON.stringify(result,null,2));