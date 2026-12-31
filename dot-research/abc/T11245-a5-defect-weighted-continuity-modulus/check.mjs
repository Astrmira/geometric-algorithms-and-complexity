import assert from "node:assert/strict";
let checks=0,cases=0;
const gcd=(a,b)=>{if(a<0n)a=-a;while(b){[a,b]=[b,a%b]}return a};
class Q{constructor(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}const g=gcd(a,b);this.a=a/g;this.b=b/g} static of(x){return x instanceof Q?x:new Q(x)}
add(x){x=Q.of(x);return new Q(this.a*x.b+x.a*this.b,this.b*x.b)} sub(x){x=Q.of(x);return new Q(this.a*x.b-x.a*this.b,this.b*x.b)}
mul(x){x=Q.of(x);return new Q(this.a*x.a,this.b*x.b)}div(x){x=Q.of(x);return new Q(this.a*x.b,this.b*x.a)}cmp(x){x=Q.of(x);let t=this.a*x.b-x.a*this.b;return t<0n?-1:t>0n?1:0}sq(){return this.mul(this)}}
const o=new Q(1),z=new Q(0),min=(a,b)=>a.cmp(b)<=0?a:b,max=(a,b)=>a.cmp(b)>=0?a:b;
function ge(a,b){assert(a.cmp(b)>=0);checks++}
for(let B=2;B<=15;B++)for(let n=1;n<=20;n++){
 const p=new Q(1,100000*(B+1)**2*n),w=new Q(n*B),g=p.mul(w.sq()),root=p.mul(w),U=max(new Q(4*B),w),s=o.sub(p),pt=g.mul(2).div(U),r=p.mul(U).mul(8).div(s),alpha=o.sub(r);
 ge(new Q(B),g);ge(new Q(1,2),pt);ge(new Q(1,2),r);
 ge(s.mul(r).div(4).sub(p.mul(U)),p.mul(U));ge(g.div(U),z);ge(root,g.div(U));
 ge(p.mul(4*B).add(root),p.mul(U));
 const loss=o.sub(alpha.sq().mul(s).mul(o.sub(pt))),bound=r.mul(2).add(p).add(pt);
 ge(bound,loss);ge(p.mul(128*B+1).add(root.mul(34)),bound);
 cases++;
}
console.log(JSON.stringify({cases,checks},null,2));