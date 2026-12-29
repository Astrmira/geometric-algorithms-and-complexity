/* Self-contained exact hyperbola+isolated K3 lower control.
node A4-planar-K3-three-halves-lower-replay.js */
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let z=a%b;a=b;b=z}return a};
class Q{constructor(a,b=1n){if(a instanceof Q){this.a=a.a;this.b=a.b;return}a=BigInt(a);b=BigInt(b);if(b<0){a=-a;b=-b}if(!b)throw Error("zero");let g=gcd(a,b);this.a=a/g;this.b=b/g}
add(x){x=new Q(x);return new Q(this.a*x.b+x.a*this.b,this.b*x.b)}
sub(x){x=new Q(x);return new Q(this.a*x.b-x.a*this.b,this.b*x.b)}
mul(x){x=new Q(x);return new Q(this.a*x.a,this.b*x.b)}
div(x){x=new Q(x);return new Q(this.a*x.b,this.b*x.a)}
neg(){return new Q(-this.a,this.b)}
cmp(x){let a=this.sub(x).a;return a<0n?-1:a>0n?1:0}
toString(){return this.a+"/"+this.b}}
const q=(a,b=1)=>new Q(a,b),dot=(a,b)=>a[0].mul(b[0]).add(a[1].mul(b[1])),norm=a=>dot(a,a),mul=(a,s)=>a.map(x=>x.mul(s)),assert=x=>{if(!x)throw Error("assert")};
const totals={banks:0,sites:0,coverageSigns:0,isolatedCrossSigns:0,primalChecks:0,dualChecks:0,distinctCorePairCovers:0};
const records=[];
for(const [num,e] of [[193186n,5],[1931851653n,9],[1931851652578137n,15]]){
 const base=q(num,10n**BigInt(e)),base2=base.mul(base);assert(base2.mul(base2).sub(base2.mul(4)).add(1).a>0n&&base.cmp(1)>0);
 for(const m of [2,3,5,10,20,50]){
  const step=q(1,BigInt(m)*10n**BigInt(e+4)),eps=step.mul(step).div(10),a=Array.from({length:m},(_,i)=>base.add(step.mul(i)));
  const U=a.map(t=>{let v=[t,q(1).div(t)];return mul(v,q(1).div(norm(v)))}),T=a.map(t=>mul([q(1).div(t),t],q(1).div(q(4).add(eps.mul(2))))),z=mul(U[0],q(-1)),P=[...U,...T,z],n=P.length;
  const cov=P.map((u,i)=>P.map((t,j)=>{
   const yes=dot(u,t).mul(2).cmp(norm(u))>0;let expected=i===2*m||j===2*m?i===j:i<m?j<m||j-m!==i:j>=m;assert(yes===expected);totals.coverageSigns++;if((i===2*m)!==(j===2*m))totals.isolatedCrossSigns++;return yes;
  }));
  const x=P.map((_,i)=>i===2*m?q(1):i<m?q(1,m):q(1,m*m)),y=P.map((_,i)=>i===2*m?q(1):i<m?q(1,m*m):q(1,m));
  const sum=a=>a.reduce((s,x)=>s.add(x),q(0)),W=q(2).add(q(1,m));assert(sum(x).cmp(W)===0&&sum(y).cmp(W)===0);
  for(let j=0;j<n;j++){assert(sum(x.filter((_,i)=>cov[i][j])).cmp(1)>=0);totals.primalChecks++}
  for(let i=0;i<n;i++){assert(sum(y.filter((_,j)=>cov[i][j])).cmp(1)<=0);totals.dualChecks++}
  for(let i=0;i<m;i++)for(let j=i+1;j<m;j++){assert(P.every((_,k)=>cov[i][k]||cov[j][k]||cov[2*m][k]));totals.distinctCorePairCovers++}
  assert(!cov.some((row,i)=>i!==2*m&&row.slice(0,2*m).every(Boolean)));
  const r2=P.map(norm),lo=r2.reduce((a,b)=>a.cmp(b)<0?a:b),hi=r2.reduce((a,b)=>a.cmp(b)>0?a:b);
  assert(hi.div(lo).cmp(q(1).add(q(1,10n**BigInt(e-2))).mul(q(1).add(q(1,10n**BigInt(e-2)))))<0);
  totals.banks++;totals.sites+=n;records.push({m,e,base:base.toString(),step:step.toString(),eps:eps.toString(),aspectSquared:hi.div(lo).toString(),W:W.toString(),K:3,gap:q(3).div(W).toString()});
 }
}
const result={totals,records,scope:"Exact rational actual hyperbola coverage table plus same-radius isolated point; primal/dual optimum and K3 proof. Thin-annulus limit follows analytically from older main family."};
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(result,null,2));else{store("K3lowerResult",result);text(totals)}
