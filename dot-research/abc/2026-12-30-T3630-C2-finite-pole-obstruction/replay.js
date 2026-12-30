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

const out={banks:[],actualRankChecks:0,actualSphereChecks:0,fullJetBasisChecks:0,affineRowChecks:0,numeratorIdentityChecks:0,residualUpperBoundChecks:0,gramChecks:0,scoreGapChecks:0,actualDistinctThresholds:0,actualMarginChecks:0,actualBallPowerChecks:0,positiveBallRadius:0,menuScanChecks:0};
const outer=(a,b)=>a.flatMap(x=>b.map(y=>x.mul(y))),sym=(a,b)=>add(outer(a,b),outer(b,a)),dotI=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
const e1=v(1,0,0,0),e2=v(0,1,0,0),e3=v(0,0,1,0),n=v(0,0,0,1);
const min=(a,b)=>a.cmp(b)<=0?a:b;
for(let L of [4,6,8,10,12,14]){
 let s=dyad(L),r=s.mul(2).div(q(1).add(s.pow(2))),d=q(1).sub(s.pow(2)).div(q(1).add(s.pow(2))),r2=r.pow(2),xp=add(scale(n,d),scale(e3,r)),xm=sub(scale(n,d),scale(e3,r)),J0=v(1,...xp),J1=v(0,...scale(e1,r.mul(2))),J2=v(0,...scale(e2,r.mul(2))),J3=v(1,...xm),P=sub(J3,J0);
 let W=[outer(J0,J0),sym(J0,J1),sym(J0,J2),add(sym(J0,J3),outer(J1,J1))],G=W.map(M=>W.map(N=>dot(M,N)));
 for(let W0 of W){A(W0[0].sub(W0[6]).sub(W0[12]).sub(W0[18]).sub(W0[24]).eq(0),"actual sphere relation");let col=range(5).map(i=>W0[5*i]);A(dot(n,col.slice(1)).eq(d.mul(col[0])));out.affineRowChecks++}
 // Solve on exact Gram to establish rank4 rather than assuming.
 for(let i=0;i<4;i++){let rhs=range(4).map(j=>q(i===j?1:0)),c=solve(G,rhs);A(G.every((row,j)=>dot(row,c).eq(rhs[j])));out.actualRankChecks++}
 let X0=v(1,...n),lim=[outer(X0,X0),sym(X0,v(0,...e1)),sym(X0,v(0,...e2)),sym(X0,v(0,...e3))],S=[W[0],scale(W[1],q(1).div(r.mul(2))),scale(W[2],q(1).div(r.mul(2))),scale(sub(W[3],scale(W[0],q(2))),q(1).div(r.mul(-2)))];
 for(let i=0;i<4;i++){A(norm(sub(S[i],lim[i])).cmp(r2.mul(64))<=0);out.fullJetBasisChecks++}
 let h=s.div(4),N=1+(1<<(L-2)),Pbank=[],score=[],gam=r2.div(32),a=q(1,16),chartBase=sub(scale(e3,r),scale(n,d)),eh=add(scale(n,r),scale(e3,d));
 for(let i=0;i<N;i++){
  let u=a.add(h.mul(i)),den=q(1).add(u.pow(2)),X=scale(add(add(J0,scale(J1,u)),scale(J3,u.pow(2))),q(1).div(den)),x=X.slice(1);A(norm(x).eq(1)&&dot(n,x).eq(d));out.actualSphereChecks++;
  let score0=dot(e1,x);if(i>0){A(score0.sub(score.at(-1)).cmp(r2.div(8))>=0);out.scoreGapChecks++}
  score.push(score0);Pbank.push({u,den,X,x});
  if(i===0||i===N-1||i%Math.max(1,Math.floor(N/16))===0){
   let approx=add(add(add(W[0],scale(W[1],u.add(u.pow(3)))),scale(W[3],u.pow(2).add(u.pow(4)))),scale(W[0],u.pow(4).neg())),V=outer(X,X),err=sub(scale(V,den.pow(2)),approx),
       literal=add(scale(sym(J1,P),u.pow(3)),scale(sub(outer(P,P),outer(J1,J1)),u.pow(4)));
   A(err.every((z,j)=>z.eq(literal[j])),"exact actual numerator residual witness");out.numeratorIdentityChecks++;
   let rhs=W.map(M=>dot(M,V)),coeff=solve(G,rhs),d2=norm(V).sub(dot(rhs,coeff));A(d2.cmp(0)>=0&&d2.cmp(norm(err).div(den.pow(4)))<=0,"true original Frobenius Gram residual below witness");out.gramChecks++;
   A(d2.cmp(gam.pow(2))<0);out.residualUpperBoundChecks++;
  }
 }
 let kbank=[];
 for(let j=0;j<Math.floor(N/2);j++){
  let k=score[j].add(score[j+1]).div(2);kbank.push(k);
  A(score[j].sub(k).cmp(gam.neg())<=0&&score[j+1].sub(k).cmp(gam)>=0);out.actualMarginChecks+=2;out.actualDistinctThresholds++;
  let R2=q(1).div(k.pow(2)).sub(1),center=scale(e1,q(1).div(k));A(k.cmp(0)>0&&R2.cmp(0)>0);out.positiveBallRadius++;
  for(let i of new Set([0,j,j+1,N-1])){
   let {u,x}=Pbank[i],zeta=scale(add(scale(e1,u),scale(eh,d)),q(1).div(r)),power=R2.sub(norm(sub(zeta,center)));A(power.mul(k).div(q(1).add(norm(zeta))).eq(dot(e1,x).sub(k)),"true bounded ball vs actual physical score");A(power.cmp(0)===(i>j?1:-1));out.actualBallPowerChecks++;
  }
 }
 let covers={};for(let K of [1,2,4,8]){
  let span=r2.mul(2*K),left=0,best=0;for(let j=0;j<kbank.length;j++){while(kbank[j].sub(kbank[left]).cmp(span)>0)left++;best=Math.max(best,j-left+1);out.menuScanChecks++}
  A(best<=16*K+1,"exact fixed arbitrary real center interval covers only constant thresholds");
  covers[K]={maxThresholdsPerPole:best,necessaryPoles:Math.ceil(kbank.length/Math.max(1,best))}
 }
 out.banks.push({collapseBits:L,N,heavyThresholds:kbank.length,covers});
}
console.log(JSON.stringify(out,null,2));
