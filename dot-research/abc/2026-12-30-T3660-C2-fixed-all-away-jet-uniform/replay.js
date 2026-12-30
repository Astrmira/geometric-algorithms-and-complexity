"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;
const A=assert,range=n=>Array.from({length:n},(_,i)=>i),mx=a=>a.map(x=>x.abs()).reduce(max),pk=(a,b)=>a+","+b,mon=d=>{let r=[];for(let a=0;a<=d;a++)for(let b=0;b<=d-a;b++)r.push([a,b]);return r};
function pol(entries){let m=new Map();for(let [a,b,c] of entries){let k=pk(a,b);m.set(k,(m.get(k)??q(0)).add(c))}for(let [k,v]of m)if(v.eq(0))m.delete(k);return m}
function pmul(A0,B0){let rows=[];for(let [k,a]of A0)for(let [l,b]of B0){let i=k.split(",").map(Number),j=l.split(",").map(Number);rows.push([i[0]+j[0],i[1]+j[1],a.mul(b)])}return pol(rows)}
function pplus(A0,B0){let rows=[];for(let M of [A0,B0])for(let [k,c]of M){let [a,b]=k.split(",").map(Number);rows.push([a,b,c])}return pol(rows)}
function pval(P,x,y){let s=q(0);for(let [k,c]of P){let [a,b]=k.split(",").map(Number);s=s.add(c.mul(x.pow(a)).mul(y.pow(b)))}return s}
function pnorm(P){return mx([...P.values()])}
function solve(M,b){let n=b.length,W=M.map((r,i)=>[...r,b[i]]);for(let i=0;i<n;i++){let j=i;while(j<n&&W[j][i].eq(0))j++;A(j<n,"nonsingular fixed interpolation");[W[j],W[i]]=[W[i],W[j]];let z=W[i][i];for(let h=i;h<=n;h++)W[i][h]=W[i][h].div(z);for(let k=0;k<n;k++)if(k!==i){let t=W[k][i];for(let h=i;h<=n;h++)W[k][h]=W[k][h].sub(t.mul(W[i][h]))}}return W.map(r=>r[n])}

const out={referenceBanks:[],actualSphereChecks:0,actualJetRankChecks:0,actualCompressionFormulaChecks:0,actualGramResidualChecks:0,fixedJetGlobalBoundChecks:0,patchBudgetBanks:[],conditionalBudgetChecks:0,shareHitChecks:0,vanishingGroupChecks:0,tailBanks:[],outsideBudgetChecks:0,outsideNaiveSelectionFailures:0,dyadicAllocationChecks:0};
const outer=(a,b)=>a.flatMap(x=>b.map(y=>x.mul(y))),sym=(a,b)=>add(outer(a,b),outer(b,a)),E4=range(4).map(j=>range(4).map(i=>q(i===j?1:0))),ref=E4[3];
const sph=p=>{let d=q(1).add(norm(p));return scale(p,q(2).div(d)).concat([q(1).sub(norm(p)).div(d)])};
function rotBasis(x0){let v0=sub(ref,x0);if(norm(v0).eq(0))return E4;return E4.map(e=>sub(e,scale(v0,dot(v0,e).mul(2).div(norm(v0)))))}
for(let x0 of [ref,ref.map(z=>z.neg()),sph(v(1,1,1)),sph(v(q(1,3),q(-4,5),q(3,7))),sph(v(dyad(70),dyad(40),q(1,2)))]){
 let B=rotBasis(x0);A(B[3].every((z,i)=>z.eq(x0[i])));for(let i=0;i<4;i++)for(let j=0;j<4;j++)A(dot(B[i],B[j]).eq(i===j?1:0));
 let X0=v(1,...x0),W=[outer(X0,X0),...B.slice(0,3).map(b=>sym(X0,v(0,...b)))],G=W.map(a=>W.map(b=>dot(a,b)));
 for(let i=0;i<4;i++){let rhs=range(4).map(j=>q(i===j?1:0)),x=solve(G,rhs);A(G.every((r,j)=>dot(r,x).eq(rhs[j])));out.actualJetRankChecks++}
 let ps=[x0,x0.map(z=>z.neg()),ref,sph(v(0,0,0))];for(let j of [1,3,10,30,80,140])ps.push(sph(v(dyad(j),dyad(j+1).neg(),q(1,3))));
 for(let t of ps){
  let X=v(1,...t),V=outer(X,X),c=dot(t,x0),P=sub(X,scale(X0,dot(X,X0).div(2))),pn=norm(P),rhs=W.map(w=>dot(w,V)),coef=solve(G,rhs),delta2=norm(V).sub(dot(rhs,coef)),res=V;
  for(let j=0;j<4;j++)res=sub(res,scale(W[j],coef[j]));
  A(norm(t).eq(1));out.actualSphereChecks++;
  A(pn.eq(q(1).sub(c).mul(q(3).add(c)).div(2))&&pn.cmp(norm(sub(t,x0)).div(2))>=0,"global actual jet compression formula");out.actualCompressionFormulaChecks++;
  A(delta2.eq(norm(res))&&delta2.cmp(pn.pow(2))>=0);out.actualGramResidualChecks++;
  A(norm(sub(t,x0)).pow(2).cmp(delta2.mul(4))<=0,"actual global squared-distance residual inequality");out.fixedJetGlobalBoundChecks++;
 }
 out.referenceBanks.push({zero:x0.map(z=>z.str()),sites:ps.length})
}
let seed=24681357;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
for(let pnum of [1,2,3,4,5]){
 for(let N of [30,400,20000,1000000]){
  let sizes=range(pnum).map(i=>i===0?N:0);
  for(let i=1;i<pnum;i++){let m=i%2===0?0:1+rnd(Math.max(1,Math.floor(sizes[0]/2)));sizes[0]-=m;sizes[i]=m}
  let Z=range(pnum).map(i=>sizes[i]===0?q(0):q(rnd(20),10).mul(N));let M=Z.reduce((a,b)=>a.add(b),q(0)),K=M.div(N);let k=Math.max(2*pnum,Math.min(N,Math.floor(N/3))),b=q(k,2*pnum),bound=q(0);
  for(let i=0;i<pnum;i++){if(!sizes[i]){out.vanishingGroupChecks++;continue}let p=q(sizes[i],N),Ki=Z[i].div(sizes[i]);A(p.mul(Ki).eq(Z[i].div(N)));bound=bound.add(q(sizes[i]).add(Z[i]).div(b));out.conditionalBudgetChecks++;if(sizes[i]===1)out.vanishingGroupChecks++}
  A(bound.eq(q(N).add(M).div(b)));
  for(let rep=0;rep<40;rep++){let hits=sizes.map(n=>rnd(n+1));if(hits.reduce((a,b)=>a+b,0)>=k){A(hits.some(h=>q(h).cmp(b)>=0));out.shareHitChecks++}}
  out.patchBudgetBanks.push({N,k,groups:sizes,globalMeanRatio:K.str(),linearCostProxy:bound.str()})
 }
}
// Vanishing positive masses and empty groups, with order-N conditional residual ratios.
for(let N of [1000,100000000]){
 let nn=[N-5,1,1,0,3],z=[q(N,4),q(N,10),q(N,5),q(0),q(N,20)],total=z.reduce((a,b)=>a.add(b),q(0)),k=q(N,10),share=k.div(10),sum=q(0);
 for(let i=0;i<nn.length;i++){if(!nn[i]){out.vanishingGroupChecks++;continue}let p=q(nn[i],N),cond=z[i].div(nn[i]);A(p.mul(cond).eq(z[i].div(N)));out.conditionalBudgetChecks++;if(nn[i]===1)out.vanishingGroupChecks++;sum=sum.add(q(nn[i]).add(z[i]).div(share))}
 A(sum.eq(q(N).add(total).div(share)));
 out.patchBudgetBanks.push({N,k:k.str(),groups:nn,globalMeanRatio:total.div(N).str(),linearCostProxy:sum.str()})
}
// Explicit outside-selection pitfall and actual bounded outside conditional fraction.
for(let e of [2,4,8,16,32]){
 let N=1n<<BigInt(2*e+20),gamma=dyad(e),K=q(2),c=q(1,4),m=N/(1n<<BigInt(e+1)),k=m/2n,R=q(N,k),mean=q(m).mul(c).div(N);
 A(mean.cmp(K.mul(gamma))<=0&&q(m,N).cmp(K.mul(gamma).div(c))<=0);out.outsideBudgetChecks++;
 if(q(m).cmp(R.mul(10))>0)out.outsideNaiveSelectionFailures++;
 out.tailBanks.push({N:N.toString(),k:k.toString(),m:m.toString(),R:R.str(),gamma:gamma.str(),outsideSelectVsR:q(m).div(R).str()})
}
// Dyadic shares and linear height budget aggregation used for fixed full jet.
for(let N of [100,2000,100000]){
 let n=range(20).map(j=>j===0?N:Math.floor(N/(2**j*(j+1)**2))),weighted=n.reduce((a,m,j)=>a+BigInt(m)*(1n<<BigInt(j)),0n),k=q(Math.floor(N/10)),cost=q(0),shares=q(0);
 for(let j=0;j<n.length;j++){let d=1n<<BigInt(Math.ceil(j/2)),b=k.div(q(8n*d));shares=shares.add(b);cost=cost.add(q((j+1)*n[j]).div(b));out.dyadicAllocationChecks++}
 A(shares.cmp(k)<0&&cost.cmp(q(weighted).mul(24).div(k))<=0);
}
console.log(JSON.stringify(out,null,2));
