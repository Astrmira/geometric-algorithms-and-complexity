'use strict';
const assert=(x,m)=>{if(!x)throw Error(m||"assert")},abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a);
class Q{constructor(n,d=1n){n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d;}let g=gcd(n,d);this.n=n/g;this.d=d/g;}add(q){return new Q(this.n*q.d+q.n*this.d,this.d*q.d);}sub(q){return new Q(this.n*q.d-q.n*this.d,this.d*q.d);}mul(q){return new Q(this.n*q.n,this.d*q.d);}sq(){return this.mul(this);}sign(){return this.n<0n?-1:this.n>0n?1:0;}cmp(q){return this.sub(q).sign();}}
const q=(a,b=1)=>new Q(a,b),zero=q(0),one=q(1),two=q(2),sum=L=>L.reduce((x,y)=>x.add(y),zero),norm=P=>sum(P.map(x=>x.sq())),sub=(P,Q)=>P.map((x,i)=>x.sub(Q[i]));

Q.prototype.div=function(b){assert(b.n!==0n);return new Q(this.n*b.d,this.d*b.n)};
Q.prototype.neg=function(){return new Q(-this.n,this.d)};
const dot=(a,b)=>sum(a.map((x,i)=>x.mul(b[i]))),scale=(a,b)=>a.map(x=>x.mul(b)),p3=(x,y,z)=>[x,y,z].map(v=>v instanceof Q?v:q(v)),pow=(p,c,R2)=>norm(sub(p,c)).sub(R2),absq=z=>z.sign()<0?z.neg():z;
let out={banks:[],rank_split_steps:0,recursive_rank_descents:0,final_marker_common_node_checks:0,ratio_buffer_checks:0,physical_form_checks:0,dominant_magnitude_checks:0,coefficient_cases:0,true_normalized_power_difference_checks:0,same_sign_dominance_checks:0,actual_tangent_ball_signs:0,constant_band_classification_checks:0};
function rankTree(order,T){
  function rec(lo,hi){
    let Q={lo,hi,mem:new Set(order.slice(lo,hi)),child:[]};
    if(hi-lo>1){let k=Math.min(T,hi-lo);for(let j=0;j<k;j++)Q.child.push(rec(lo+Math.floor((hi-lo)*j/k),lo+Math.floor((hi-lo)*(j+1)/k)))}
    return Q;
  }return rec(0,order.length);
}
function split(candidates,ratio,T,G){
  let order=ratio.map((_,i)=>i).sort((i,j)=>ratio[i].cmp(ratio[j])||i-j),node=rankTree(order,T),A=candidates.slice();
  // All candidate orderings in this control are monotone in each true ratio.
  while(true){
    assert(A.length>=8&&node.child.length);
    let M=node.child.map(c=>A.filter(i=>c.mem.has(i)));
    let j=M.reduce((b,a,i)=>a.length>M[b].length?i:b,0);
    if(M[j].length>A.length/4){A=M[j];node=node.child[j];out.recursive_rank_descents++;continue}
    let n=0,k=0;
    while(n<A.length/4){n+=M[k].length;k++}
    assert(k>=1&&k<node.child.length);
    let low=M.slice(0,k).flat(),high=M.slice(k).flat();assert(low.length>=2&&high.length>=3);
    let c=ratio[order[node.child[k].lo]];
    assert(low.every(i=>ratio[i].cmp(c)<=0)&&high.every(i=>ratio[i].cmp(c)>=0));
    low.sort((i,j)=>ratio[i].cmp(ratio[j]));high.sort((i,j)=>ratio[i].cmp(ratio[j]));
    low.pop();high.shift();
    for(let i of low){assert(ratio[i].mul(G).cmp(c)<=0);out.ratio_buffer_checks++}
    for(let i of high){assert(ratio[i].cmp(c.mul(G))>=0);out.ratio_buffer_checks++}
    out.rank_split_steps++;return {low,high,c,node};
  }
}
function bank(kind,n,bits){
  let G=q(2n**BigInt(bits)),tmax=q(2n**BigInt(2*bits*n)),rootMax=q(2n**BigInt(bits*n)),a=q(1,7),b=q(-2,9),P=[],F=[];
  let ord=kind===0?[0,1,3,2]:kind===1?[0,1,2,3]:kind===2?[0,2,1,3]:[2,0,1,3];
  for(let i=0;i<n;i++){
    let t=q(2n**BigInt(2*bits*(i+1))),s=q(2n**BigInt(bits*(i+1))),Y;
    if(kind===0)Y=t.mul(t).mul(t).div(tmax.sq().mul(q(10)));
    if(kind===1)Y=t.mul(s).div(rootMax.mul(q(10)));
    if(kind===2)Y=s.div(q(10));
    if(kind===3)Y=one.div(q(10).mul(t));
    let Z=Y.div(q(7)),v=p3(t,a.mul(t).add(Y),b.mul(t).add(Z)),Q2=norm(v);
    assert(Y.sign()>0&&Y.cmp(t.div(q(10)))<=0);
    assert(Q2.cmp(t.sq())>=0&&Q2.cmp(t.sq().mul(q(3)))<=0);
    P.push({t,Y,Z,v,Q2});F.push([one,t,Y,t.sq()]);out.physical_form_checks++;
  }
  let ratios=[0,1,2].map(j=>F.map(v=>v[ord[j+1]].div(v[ord[j]])));
  for(let R of ratios)for(let i=1;i<R.length;i++)assert(R[i].cmp(R[i-1].mul(G))>=0);
  let A=P.map((_,i)=>i),groups=[],cuts=[],nodes=[];
  for(let j=0;j<3;j++){
    let s=split(A,ratios[j],8,G);
    assert(s.low.length>=2);groups.push(s.low.slice(0,2));A=s.high;cuts.push(s.c);nodes.push(s.node);
  }
  assert(A.length>=2);groups.push(A.slice(0,2));let last=groups.at(-1)[0];
  for(let Q of nodes){assert(Q.mem.has(last));out.final_marker_common_node_checks++}
  let weights=[one];for(let c of cuts)weights.push(weights.at(-1).div(c));
  function vals(p){let Factual=[one,p.t,p.Y,p.Q2];return ord.map((k,i)=>Factual[k].mul(weights[i]))}
  for(let j=0;j<4;j++)for(let p of groups[j]){
    let V=vals(P[p]);for(let k=0;k<4;k++)if(k!==j){assert(V[j].cmp(V[k].mul(q(16)))>0);out.dominant_magnitude_checks++}
    for(let k=0;k<3;k++){let r=ratios[k][p],c=cuts[k];if(k<j)assert(r.cmp(c.mul(G))>=0);else assert(r.mul(G).cmp(c)<=0);out.ratio_buffer_checks++}
  }
  // Two opposite true tangent balls about origin: one sees all positive-Z selected marks.
  let minZ=P.reduce((a,p)=>a.cmp(p.Z)<0?a:p.Z,P[0].Z),C=tmax.sq().mul(q(10)).div(minZ),c=scale(p3(b.neg(),0,1),C),R2=norm(c);
  for(let p of groups.flat()){
    assert(pow(P[p].v,c,R2).sign()<0&&pow(P[p].v,scale(c,q(-1)),R2).sign()>0);out.actual_tangent_ball_signs+=2;
  }
  // Every coefficient pattern is a difference of positively normalized real sphere powers
  // with an equal canceled Z coefficient. Test its dominant list against actual powers.
  const linToPhys=(lt,lY,lZ)=>p3(lt.sub(a.mul(lY)).sub(b.mul(lZ)),lY,lZ);
  const realBall=(alpha,lt,lY,lZ,D)=>{let c=scale(linToPhys(lt,lY,lZ),q(-1,2).div(alpha)),R2=norm(c).sub(D.div(alpha));assert(R2.sign()>0);return {alpha,c,R2}};
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)for(let k=-2;k<=2;k++)for(let l=-2;l<=2;l++){
    let A0=[i,j,k,l];if(!A0.some(v=>v))continue;
    let max=A0.reduce((m,v,i)=>Math.abs(v)>Math.abs(A0[m])?i:m,0),coeff=[zero,zero,zero,zero];
    for(let z=0;z<4;z++)coeff[ord[z]]=weights[z].mul(q(A0[z]));
    let [D,lt,lY,lambda]=coeff,K0=absq(D).add(one).neg();
    let alpha=one.add(lambda.sign()>0?lambda:zero),beta=one.add(lambda.sign()<0?lambda.neg():zero);
    let B1=realBall(alpha,lt,lY,one,K0.add(D)),B2=realBall(beta,zero,zero,one,K0);
    for(let p of groups[max]){
      let x=P[p],diff=B1.alpha.mul(pow(x.v,B1.c,B1.R2)).sub(B2.alpha.mul(pow(x.v,B2.c,B2.R2)));
      assert(diff.cmp(sum(vals(x).map((v,z)=>v.mul(q(A0[z])))))===0);
      assert(diff.sign()===Math.sign(A0[max]));out.true_normalized_power_difference_checks++;out.same_sign_dominance_checks++;
    }
    out.coefficient_cases++;
  }
  out.banks.push({kind,n,bits,order:ord,finalMarker:last,groups,cuts:cuts.map(x=>String(x.n).length+"/"+String(x.d).length+" digits")});
}
for(let k=0;k<4;k++)bank(k,128,6);
for(let j of [0,2]){let s=q(1,2n**400n),oldT=null,oldD=null;for(let i=0;i<12;i++){let t=q(2n**BigInt(16*i+5)),f=q(10+i%3,10),Y=s.mul(j===2?t.sq():one).mul(f),Z=Y.div(q(7)),delta=Y.div(t),ratio=Y.div(j===2?t.sq():one);assert(ratio.cmp(s)>=0&&ratio.cmp(s.mul(q(2)))<=0&&Y.cmp(t.div(q(10)))<0);if(oldT){assert(t.cmp(oldT.mul(q(2n**16n)))===0);if(j===2)assert(delta.cmp(oldD.mul(q(2n**15n)))>=0);else assert(oldD.cmp(delta.mul(q(2n**15n)))>=0);}oldT=t;oldD=delta;out.constant_band_classification_checks++;}}
console.log(JSON.stringify(out,null,2));
