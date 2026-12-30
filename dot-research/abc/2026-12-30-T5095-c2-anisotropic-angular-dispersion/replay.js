'use strict';
const assert=(x,m)=>{if(!x)throw Error(m||"assert")},abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a);
class Q{constructor(n,d=1n){n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d;}let g=gcd(n,d);this.n=n/g;this.d=d/g;}add(q){return new Q(this.n*q.d+q.n*this.d,this.d*q.d);}sub(q){return new Q(this.n*q.d-q.n*this.d,this.d*q.d);}mul(q){return new Q(this.n*q.n,this.d*q.d);}sq(){return this.mul(this);}sign(){return this.n<0n?-1:this.n>0n?1:0;}cmp(q){return this.sub(q).sign();}}
const q=(a,b=1)=>new Q(a,b),zero=q(0),one=q(1),two=q(2),sum=L=>L.reduce((x,y)=>x.add(y),zero),norm=P=>sum(P.map(x=>x.sq())),sub=(P,Q)=>P.map((x,i)=>x.sub(Q[i]));

Q.prototype.div=function(b){assert(b.n!==0n);return new Q(this.n*b.d,this.d*b.n)};
Q.prototype.neg=function(){return new Q(-this.n,this.d)};
const dot=(a,b)=>sum(a.map((x,i)=>x.mul(b[i]))),add=(a,b)=>a.map((x,i)=>x.add(b[i])),scale=(a,b)=>a.map(x=>x.mul(b)),p3=(x,y,z)=>[x,y,z].map(v=>v instanceof Q?v:q(v)),key=p=>p.map(x=>x.n+"/"+x.d).join(","),pow=(p,c,R2)=>norm(sub(p,c)).sub(R2),absq=z=>z.sign()<0?z.neg():z;
function sphereDir(s,t){
  let d=one.add(s.sq()).add(t.sq());return [one.sub(s.sq()).sub(t.sq()).div(d),two.mul(s).div(d),two.mul(t).div(d)];
}
let out={banks:[],literal_power_signs:0,physical_form_equivalence:0,quadratic_comparability_checks:0,unit_direction_checks:0,inner_outer_buffer_checks:0,cap_transverse_checks:0,normalized_separator_identities:0,nontrivial_three_list_cases:0,outer_same_sign_checks:0,actual_four_list_overlap_checks:0,rank_interval_checks:0,rank_window_codes:0,rank_conditional_counts:0};
function rankTree(n,T){
  let all=[];
  function rec(lo,hi,depth){
    let Q={lo,hi,depth,child:[]};all.push(Q);
    if(hi-lo>1){let k=Math.min(T,hi-lo);for(let j=0;j<k;j++)Q.child.push(rec(lo+Math.floor((hi-lo)*j/k),lo+Math.floor((hi-lo)*(j+1)/k),depth+1))}
    return Q;
  }
  let root=rec(0,n,0),J=1+Math.ceil(Math.log(n)/Math.log(T)),codes=new Map;
  for(let Q of all){
    if(!Q.child.length){codes.set(Q.lo+":"+Q.hi,{lo:Q.lo,hi:Q.hi});continue}
    for(let i=0;i<Q.child.length;i++)for(let j=i;j<Q.child.length;j++){let lo=Q.child[i].lo,hi=Q.child[j].hi;codes.set(lo+":"+hi,{lo,hi})}
  }
  function cover(Q,a,b,W){
    if(Q.lo>=b||Q.hi<=a)return;
    if(a<=Q.lo&&Q.hi<=b){W.push({lo:Q.lo,hi:Q.hi});return}
    let full=Q.child.filter(v=>a<=v.lo&&v.hi<=b);
    if(full.length)W.push({lo:full[0].lo,hi:full.at(-1).hi});
    for(let V of Q.child)if(!full.includes(V)&&V.lo<b&&V.hi>a)cover(V,a,b,W);
  }
  for(let a=0;a<n;a++)for(let b=a+1;b<=n;b++){
    let W=[];cover(root,a,b,W);W.sort((a,b)=>a.lo-b.lo);
    assert(W.length<=2*J+1&&W[0].lo===a&&W.at(-1).hi===b);
    for(let i=0;i<W.length;i++){assert(codes.has(W[i].lo+":"+W[i].hi));if(i)assert(W[i-1].hi===W[i].lo)}
    out.rank_interval_checks++;
  }
  for(let p=0;p<n;p++){assert([...codes.values()].filter(W=>W.lo<=p&&p<W.hi).length<=T*T*J+1);out.rank_conditional_counts++}
  out.rank_window_codes+=codes.size;
}
function bank(bits,gapBit){
  const L=q(1,2n**BigInt(bits)),a=q(1,7),b=q(-2,9),G=q(2n**BigInt(gapBit)),r0=q(2n**10n),u0=r0.mul(G.mul(G).mul(G)),h=one.div(G),rho=q(1,2),d=p3(1,0,0),w=p3(0,1,0),M=2n**14n;
  const toPhysical=p=>[p[0],a.mul(p[0]).add(L.mul(p[1])),b.mul(p[0]).add(L.mul(p[2]))];
  const toChart=p=>[p[0],p[1].sub(a.mul(p[0])).div(L),p[2].sub(b.mul(p[0])).div(L)];
  const Qprime=x=>norm(toPhysical(x));
  let P=[],lists=[];
  for(let sign of [-1,1]){
    const cap=sphereDir(zero,q(sign,M)),tr=sphereDir(q(1,8),q(sign,M)),inL=sphereDir(q(-1,8),q(sign,M)),inR=sphereDir(q(1,8),q(sign,M));
    let dirs=[inL,inR,cap,cap,tr,tr,cap,tr],rad=[r0.div(G.sq()),r0.div(G),r0,r0.mul(G),r0.mul(G.sq()),u0,u0.mul(G),u0.mul(G.sq())],labels=[];
    for(let i=0;i<8;i++){
      let x=scale(dirs[i],rad[i]),p=toPhysical(x);assert(key(toChart(p))===key(x));out.physical_form_equivalence++;
      assert(norm(dirs[i]).cmp(one)===0&&norm(x).cmp(rad[i].sq())===0);out.unit_direction_checks++;
      assert(Qprime(x).cmp(norm(x).div(q(4)))>=0&&Qprime(x).cmp(norm(x).mul(q(4)))<=0);out.quadratic_comparability_checks++;
      assert(absq(x[1].div(x[0])).cmp(q(1,2))<=0&&absq(x[2].div(x[0])).cmp(q(1,2))<=0);
      if(i<2){assert(rad[i].cmp(h.mul(r0))<=0);out.inner_outer_buffer_checks++}
      else if(i>=6){assert(rad[i].cmp(u0.div(h))>=0);out.inner_outer_buffer_checks++}
      else if(i<4){assert(norm(sub(dirs[i],d)).cmp(rho.div(q(1024)).sq())<=0);out.cap_transverse_checks++}
      else{assert(dot(dirs[i],w).cmp(rho.div(q(8)))>=0);out.cap_transverse_checks++}
      labels.push(P.length);P.push({p,x,rad:rad[i],dir:dirs[i]});
    }
    lists.push(labels);
  }
  // True tangent balls on opposite sides of the arbitrarily thin angular cone.
  let C=u0.mul(G.sq()).mul(q(100000)).div(L),c0=scale(p3(b.neg(),0,1),C);
  let balls=[{c:scale(c0,q(-1)),R2:norm(c0)},{c:c0,R2:norm(c0)},{c:scale(c0,q(2)),R2:norm(c0).mul(q(4))}];
  let signs=balls.map(B=>P.map(p=>pow(p.p,B.c,B.R2).sign()<0));out.literal_power_signs+=balls.length*P.length;
  assert(signs[0].every((v,i)=>v===lists[0].includes(i))&&signs[1].every((v,i)=>v===lists[1].includes(i))&&signs[2].every((v,i)=>v===lists[1].includes(i)));
  // Two same-sign balls have actual true hits in each list, but cannot give the required exclusive witnesses.
  let both=lists[1];for(let j=0;j<4;j++){assert(both.slice(2*j,2*j+2).every(p=>signs[1][p]&&signs[2][p]));out.actual_four_list_overlap_checks++}
  // Construct an arbitrary normalized sphere-power difference in the canceled-normal model,
  // with opposite signs on all three inner/middle lists and forced same sign on outer.
  let S=lists[1],cap=P[S[2]].dir,tr=P[S[4]].dir,lambda=one.div(u0);
  let capAvg=P[S[2]].rad.add(P[S[3]].rad).div(two),trAvg=P[S[4]].rad.add(P[S[5]].rad).div(two);
  let ad=lambda.mul(Qprime(cap)).mul(capAvg).neg().div(cap[0]);
  let aw=lambda.mul(Qprime(tr)).mul(trAvg).add(ad.mul(tr[0])).neg().div(tr[1]);
  let diff=p=>lambda.mul(Qprime(p.x)).add(ad.mul(p.x[0])).add(aw.mul(p.x[1]));
  for(let j=0;j<3;j++){let q0=P[S[2*j]],q1=P[S[2*j+1]];assert(diff(q0).sign()*diff(q1).sign()<0);out.nontrivial_three_list_cases++}
  for(let p of S.slice(6)){assert(diff(P[p]).sign()>0);out.outer_same_sign_checks++}
  // Realize that difference as positively normalized powers of two real balls.
  // z' coefficients equal +1, true Qprime coefficients differ by lambda.
  const chartLinearToPhysical=ell=>[ell[0].sub(a.mul(ell[1]).div(L)).sub(b.mul(ell[2]).div(L)),ell[1].div(L),ell[2].div(L)];
  function realBall(alpha,ell,D0){let B=scale(chartLinearToPhysical(ell),one.div(alpha)),c=scale(B,q(-1,2)),R2=norm(c).sub(D0.div(alpha));assert(R2.sign()>0);return {alpha,c,R2}}
  let A=realBall(one.add(lambda),p3(ad,aw,1),q(-1)),B=realBall(one,p3(0,0,1),q(-1));
  for(let p of P){
    let da=A.alpha.mul(pow(p.p,A.c,A.R2)).sub(B.alpha.mul(pow(p.p,B.c,B.R2)));
    assert(da.cmp(diff(p))===0);out.normalized_separator_identities++;
  }
  // Verify local chart geometry for a dense angular stock: distinct 2D angular directions,
  // extremely tiny original square, and a common spherical quadratic on real chart positions.
  let angular=[],n=9;
  for(let j=0;j<n;j++)for(let k=0;k<n;k++){
    let u=q(j-(n-1)/2,n),v=q(k-(n-1)/2,n),t=q(2n**BigInt(gapBit*(j*n+k)+5)),x=p3(t,t.mul(u),t.mul(v)),p=toPhysical(x);
    assert(key(toChart(p))===key(x));assert(Qprime(x).cmp(norm(x).div(q(4)))>=0&&Qprime(x).cmp(norm(x).mul(q(4)))<=0);
    let ang=[p[1].div(p[0]),p[2].div(p[0])];angular.push(ang);out.quadratic_comparability_checks++;out.physical_form_equivalence++;
  }
  // Every coordinate square of side L/(2n) contains at most one of the grid marks.
  for(let i=0;i<angular.length;i++)for(let j=i+1;j<angular.length;j++){
    let d=sub(angular[i],angular[j]);assert(absq(d[0]).cmp(L.div(q(2*n)))>0||absq(d[1]).cmp(L.div(q(2*n)))>0);
  }
  out.banks.push({bits,gapBit,physicalLabels:P.length,angularGrid:angular.length,normalizedSign:"same",firstThreeOpposite:true,outerAllPositive:true});
}
for(let [bits,gap] of [[12,24],[80,26],[200,30]])bank(bits,gap);
rankTree(39,4);rankTree(63,8);rankTree(95,8);
console.log(JSON.stringify(out,null,2));
