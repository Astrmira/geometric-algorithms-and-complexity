"use strict";
const assert=(v,m)=>{if(!v)throw Error(m)};
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a};
class Q{
 constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}assert(d>0n,'den');let g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(v){v=as(v);return new Q(this.n*v.d+v.n*this.d,this.d*v.d)}
 sub(v){v=as(v);return new Q(this.n*v.d-v.n*this.d,this.d*v.d)}
 mul(v){v=as(v);return new Q(this.n*v.n,this.d*v.d)}
 div(v){v=as(v);return new Q(this.n*v.d,this.d*v.n)}
 neg(){return new Q(-this.n,this.d)} abs(){return this.n<0n?this.neg():this}
 cmp(v){v=as(v);let a=this.n*v.d-v.n*this.d;return a<0n?-1:a>0n?1:0}
 sign(){return this.n<0n?-1:this.n>0n?1:0} eq(v){return this.cmp(v)===0}
 floor(){let q=this.n/this.d;return this.n<0n&&this.n%this.d?q-1n:q}
 pow(e){return new Q(this.n**BigInt(e),this.d**BigInt(e))}
 str(){return this.n+'/'+this.d}
}
const as=x=>x instanceof Q?x:new Q(x), q=(a,b=1)=>new Q(BigInt(a),BigInt(b)), p2=e=>e>=0?q(1n<<BigInt(e)):q(1n,1n<<BigInt(-e));
const max=(...a)=>a.reduce((x,y)=>x.cmp(y)>=0?x:y),min=(...a)=>a.reduce((x,y)=>x.cmp(y)<=0?x:y);
function flog(x){assert(x.sign()>0,'log');let e=x.n.toString(2).length-x.d.toString(2).length;if(x.cmp(p2(e))<0)e--;assert(x.cmp(p2(e))>=0&&x.cmp(p2(e+1))<0,'log cert');return e}
function gridIdx(y,k,g){let n=k>=0?y.n<<BigInt(k):y.n,d=k>=0?y.d:y.d<<BigInt(-k);if(g){n=3n*n-BigInt(k%2===0?1:-1)*d;d*=3n}let t=n/d;return n<0n&&n%d?t-1n:t}
function sameCell(y,s,k,g){return gridIdx(y,k,g)===gridIdx(s,k,g)}

let counts={literal:0,ratio:0,denDominant:0,shiftCancellation:0,resDominant:0,positiveExp:0,negativeExp:0,denException:0,numException:0,identicalZero:0,angularSign:0};
const trim=A=>{A=[...A];while(A.length&&A[A.length-1].sign()===0)A.pop();return A};
const add=(A,B)=>trim(Array.from({length:Math.max(A.length,B.length)},(_,i)=>(A[i]||q(0)).add(B[i]||q(0))));
const scale=(A,v)=>trim(A.map(x=>x.mul(v)));
const mul=(A,B)=>{let R=Array(A.length+B.length-1).fill(q(0));for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++)R[i+j]=R[i+j].add(A[i].mul(B[j]));return trim(R)};
const shift=(A,d)=>Array(d).fill(q(0)).concat(A);
function ev(A,x){return A.reduceRight((t,a)=>t.mul(x).add(a),q(0))}
function dominant(A,x){let terms=A.map((a,i)=>({i,val:a.mul(x.pow(i))})).filter(t=>t.val.sign()!==0).sort((a,b)=>b.val.abs().cmp(a.val.abs()));if(!terms.length)return {zero:true};if(terms.length>1&&terms[0].val.abs().cmp(terms[1].val.abs().mul(64))<0)return {exception:true};let v=ev(A,x),t=terms[0];assert(v.sign()===t.val.sign()&&v.abs().cmp(t.val.abs().div(2))>=0&&v.abs().cmp(t.val.abs().mul(2))<=0,'dominant polynomial');return {i:t.i,coeff:A[t.i]}}
let fixtures=[
 {name:'cone',P:[q(0),q(3,4)],Q:[q(1)]},
 {name:'parabolic revolution',P:[q(1,5),q(0),q(1)],Q:[q(1)]},
 {name:'rational changing denominator',P:[p2(-150),q(1),q(1,2)],Q:[p2(-100),q(1)]},
 {name:'second rational meridian',P:[q(1,9),p2(-115),q(0),q(1)],Q:[p2(-160),q(0),q(1)]}
],out=[];
for(let F of fixtures){let stat={name:F.name,sites:0,tests:0,positive:0,negative:0,denDegree:[],shifts:0,identicalZero:0},denDegrees=new Set();
 let stock=[];for(let i=1;i<=7;i++){let exp=-40*i,x=p2(exp),z=ev(F.P,x).div(ev(F.Q,x));for(let t of [q(1,3),q(1,3).add(p2(-60*i)),q(3,5).sub(p2(-80*i))]){let D=q(1).add(t.pow(2)),cos=q(1).sub(t.pow(2)).div(D),sin=t.mul(2).div(D);stock.push({x,t,z,cos,sin})}}stat.sites=stock.length;
 let QQ=mul(F.Q,F.Q),PP=mul(F.P,F.P),PQ=mul(F.P,F.Q),den=shift(QQ,1);
 for(let cx of [q(0),q(1,4),q(-1,3)])for(let cy of [q(0),q(1,5)])for(let cz of [q(0),q(1,2),q(-1,7)])for(let r2 of [q(1),q(1,5),cx.pow(2).add(cy.pow(2)).add(cz.pow(2))]){if(r2.sign()<=0)continue;
 stat.tests++;let C0=cx.pow(2).add(cy.pow(2)).add(cz.pow(2)).sub(r2),num=add(add(shift(QQ,2),PP),add(scale(PQ,cz.mul(-2)),scale(QQ,C0)));
 for(let p of stock){let f=ev(num,p.x).div(ev(den,p.x)),g=cx.mul(p.cos).add(cy.mul(p.sin)).mul(-2),actual=p.x.mul(p.cos).sub(cx).pow(2).add(p.x.mul(p.sin).sub(cy).pow(2)).add(p.z.sub(cz).pow(2)).sub(r2).div(p.x);assert(f.add(g).eq(actual),'real radial power divided by rho');counts.literal++;
 let d=dominant(den,p.x);if(d.exception){counts.denException++;continue}assert(!d.zero,'den nonzero');counts.denDominant++;denDegrees.add(d.i);let h=(num[d.i]||q(0)).div(den[d.i]),M=add(num,scale(den,h.neg()));assert(!M[d.i]||M[d.i].sign()===0,'cancel denominator exponent exactly');counts.shiftCancellation++;if(h.sign())stat.shifts++;
 let f2=ev(M,p.x).div(ev(den,p.x));assert(f2.add(g).add(h).eq(actual),'shift exact');counts.ratio++;
 let m=dominant(M,p.x);if(m.zero){counts.identicalZero++;stat.identicalZero++;continue}if(m.exception){counts.numException++;continue}
 assert(m.i!==d.i,'residual exponent not zero');let a=m.i-d.i,coef=m.coeff.div(d.coeff),scaleX=a>=0?p.x.pow(a):q(1).div(p.x.pow(-a)),approx=coef.mul(scaleX);
 assert(f2.sign()===approx.sign()&&f2.abs().cmp(approx.abs().div(4))>=0&&f2.abs().cmp(approx.abs().mul(4))<=0,'rational dominant ratio');counts.resDominant++;if(a>0){counts.positiveExp++;stat.positive++}else{counts.negativeExp++;stat.negative++}
 let angularNumerator=h.mul(q(1).add(p.t.pow(2))).sub(cx.mul(2).mul(q(1).sub(p.t.pow(2)))).sub(cy.mul(4).mul(p.t));assert(angularNumerator.div(q(1).add(p.t.pow(2))).eq(g.add(h)),'shifted angular numerator');counts.angularSign++;
 }
 }
 stat.denDegree=[...denDegrees].sort((a,b)=>a-b);out.push(stat)
}
assert(counts.positiveExp&&counts.negativeExp&&out.some(x=>x.denDegree.length>1),'nonvacuous exponents');
let result={checks:counts,stocks:out};if(typeof console!=='undefined')console.log(JSON.stringify(result,null,2));result;