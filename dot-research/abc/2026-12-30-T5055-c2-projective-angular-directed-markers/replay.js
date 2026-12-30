'use strict';
const assert=(x,m)=>{if(!x)throw Error(m||"assert")},abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a);
class Q{constructor(n,d=1n){n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d;}let g=gcd(n,d);this.n=n/g;this.d=d/g;}add(q){return new Q(this.n*q.d+q.n*this.d,this.d*q.d);}sub(q){return new Q(this.n*q.d-q.n*this.d,this.d*q.d);}mul(q){return new Q(this.n*q.n,this.d*q.d);}sq(){return this.mul(this);}sign(){return this.n<0n?-1:this.n>0n?1:0;}cmp(q){return this.sub(q).sign();}}
const q=(a,b=1)=>new Q(a,b),zero=q(0),one=q(1),two=q(2),sum=L=>L.reduce((x,y)=>x.add(y),zero),norm=P=>sum(P.map(x=>x.sq())),sub=(P,Q)=>P.map((x,i)=>x.sub(Q[i]));

Q.prototype.div=function(b){assert(b.n!==0n);return new Q(this.n*b.d,this.d*b.n)};
Q.prototype.neg=function(){return new Q(-this.n,this.d)};
const dot=(a,b)=>sum(a.map((x,i)=>x.mul(b[i]))),scale=(a,b)=>a.map(x=>x.mul(b)),p3=(x,y,z)=>[x,y,z].map(v=>v instanceof Q?v:q(v)),pow=(p,c,R2)=>norm(sub(p,c)).sub(R2),key=p=>p.map(x=>x.n+"/"+x.d).join(","),cross=(a,b,c)=>b[0].sub(a[0]).mul(c[1].sub(a[1])).sub(b[1].sub(a[1]).mul(c[0].sub(a[0])));
function project(p){assert(p[0].sign()>0);return [p[1].div(p[0]),p[2].div(p[0]),one.div(p[0])]}
const xy=p=>p.slice(0,2),phi=p=>one.add(p[0].sq()).add(p[1].sq()).div(p[2]),score=(t,B)=>phi(t).sub(two.mul(B.c[0].add(B.c[1].mul(t[0])).add(B.c[2].mul(t[1])))).add(B.D.mul(t[2]));
function hull(pts){let P=[...new Map(pts.map(p=>[key(p),p])).values()].sort((a,b)=>a[0].cmp(b[0])||a[1].cmp(b[1]));if(P.length<=1)return P;function f(A){let S=[];for(let p of A){while(S.length>=2&&cross(S.at(-2),S.at(-1),p).sign()<=0)S.pop();S.push(p)}return S.slice(0,-1)}return f(P).concat(f(P.slice().reverse()))}
function inside(H,p){assert(H.length>=3);return H.every((x,i)=>cross(x,H[(i+1)%H.length],p).sign()>=0)}
function *deletions(A,m){yield [];if(m>=1)for(let i=0;i<A.length;i++)yield [A[i]];if(m>=2)for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)yield [A[i],A[j]]}
function witness(P,A,x){
  for(let i=0;i<A.length;i++){
    let a=xy(P[A[i]]);
    if(key(a)===key(x))return [A[i]];
    for(let j=i+1;j<A.length;j++){
      let b=xy(P[A[j]]),v=sub(b,a),w=sub(x,a),r=v[0].sign()?0:1;
      if(v[r].sign()&&cross(a,b,x).sign()===0){let t=w[r].div(v[r]);if(t.sign()>=0&&t.cmp(one)<=0)return [A[i],A[j]];}
      for(let k=j+1;k<A.length;k++){
        let c=xy(P[A[k]]),d=cross(a,b,c);if(d.sign()===0)continue;
        if([cross(x,b,c),cross(a,x,c),cross(a,b,x)].every(v=>v.sign()*d.sign()>=0))return [A[i],A[j],A[k]];
      }
    }
  }
  throw Error("missing Caratheodory witness");
}
let out={banks:[],projective_power_identities:0,directed_mark_overlap_checks:0,full_overlap_gt_one:0,strict_separator_checks:0,robust_projection_cases:0,projection_membership_checks:0,interval_insertions:0,interval_deletions:0,distinct_adjacent_pairs:0,actual_hit_interval_checks:0,marked_charges:0,witness_kernel_nodes:0,kernel_deletion_checks:0};
function robustKernel(P,A,corners,s){
  let chosen=new Set;
  for(let x of corners){
    function rec(D){
      let W=witness(P,A.filter(p=>!D.includes(p)),x);
      assert(W.every(p=>!D.includes(p)));out.witness_kernel_nodes++;
      for(let p of W)chosen.add(p);
      if(D.length<2*s)for(let p of W)rec(D.concat(p));
    }
    rec([]);
  }
  let K=[...chosen];assert(K.length<=corners.length*3*(3**(2*s+1)-1)/2);
  for(let D of deletions(K,2)){let H=hull(K.filter(p=>!D.includes(p)).map(p=>xy(P[p])));for(let x of corners){assert(inside(H,x));out.kernel_deletion_checks++;}}
  return K;
}
function check(P,rows){
  let Y=P.map(project),hit=rows.map(B=>P.map(p=>pow(p,B.c,B.R2).sign()<0));
  for(let i=0;i<rows.length;i++){
    let B=rows[i];B.D=norm(B.c).sub(B.R2);
    for(let p=0;p<P.length;p++){
      assert(score(Y[p],B).cmp(pow(P[p],B.c,B.R2).div(P[p][0]))===0);assert((score(Y[p],B).sign()<0)===hit[i][p]);out.projective_power_identities++;
    }
    assert(B.S.every(p=>hit[i][p]));
  }
  for(let i=0;i<rows.length;i++)for(let j=0;j<rows.length;j++)if(i!==j){
    assert(rows[i].S.filter(p=>hit[j][p]).length<=1);out.directed_mark_overlap_checks++;
    if(i<j){let over=hit[i].filter((h,p)=>h&&hit[j][p]).length;if(over>1)out.full_overlap_gt_one++;
      for(let p=0;p<P.length;p++)if(hit[i][p]!==hit[j][p]){
        let E=score(Y[p],rows[i]).sub(score(Y[p],rows[j]));
        // Direct affine difference independent of the nonlinear common phi.
        let B=rows[i],C=rows[j],t=Y[p];
        let d=two.mul(C.c[0].sub(B.c[0]).add(C.c[1].sub(B.c[1]).mul(t[0])).add(C.c[2].sub(B.c[2]).mul(t[1]))).add(B.D.sub(C.D).mul(t[2]));
        assert(E.cmp(d)===0&&d.sign()===(hit[i][p]?-1:1));out.strict_separator_checks++;
      }
    }
  }
  return {Y,hit};
}
function intervalBank(m,scaleBit){
  let P=[],rows=[],innerOrder=[],X=q(2n**BigInt(scaleBit));
  const add=(x,y,z)=>{let i=P.length;P.push(scale(p3(x,y,z),X));return i};
  for(let i=0;i<m;i++){
    let t=20+10*i,core=[],far=[];
    for(let [y,z] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]])core.push(add(t,q(y,20),q(z,20)));
    for(let [y,z] of [[1,0],[-1,0],[0,1],[0,-1]])for(let a of [q(5),q(24,5),q(23,5)])far.push(add(t,a.mul(q(y)),a.mul(q(z))));
    rows.push({c:scale(p3(t,0,0),X),R2:q(36).mul(X.sq()),core,far,shared:[],Q:[],S:[]});innerOrder.push(...core);
    if(i+1<m){
      let shared=[];for(let j=-2;j<=2;j++)shared.push(add(t+5,q(j,40),q((j*j)%3,50)));
      rows[i].shared.push(shared[2]);rows[i].after=shared;innerOrder.push(...shared);
    }
  }
  let pos=new Map(innerOrder.map((p,i)=>[p,i]));
  for(let i=0;i<m;i++){
    let lo=pos.get(rows[Math.max(0,i-1)].core[0]),hi=pos.get(rows[Math.min(m-1,i+1)].core.at(-1));
    rows[i].S=rows[i].core.concat(rows[i].far,rows[i].shared);
    rows[i].Q=innerOrder.slice(lo,hi+1);
    rows[i].lo=lo;rows[i].hi=hi+1;
  }
  let {Y,hit}=check(P,rows);
  for(let B of rows){
    for(let D of deletions(B.S,2)){
      let H=hull(B.far.filter(p=>!D.includes(p)).map(p=>xy(Y[p])));
      out.robust_projection_cases++;
      for(let p of B.Q){assert(inside(H,xy(Y[p])));out.projection_membership_checks++;}
    }
  }
  const cmp=(i,j)=>rows[j].D.cmp(rows[i].D)||i-j;
  let active=[],adj=new Set,inc=0,used=0,charges=0,chargedPairs=new Map,newEdges=0;
  function update(i,insert){
    let old=new Set(active.slice(0,-1).map((j,k)=>j+":"+active[k+1]));
    if(insert){active.push(i);active.sort(cmp);out.interval_insertions++;}
    else{active=active.filter(j=>j!==i);out.interval_deletions++;}
    let add=0;for(let k=0;k+1<active.length;k++){let e=active[k]+":"+active[k+1];if(!old.has(e))add++;adj.add(e)}
    assert(add<=(insert?2:1));newEdges+=add;
  }
  for(let h=0;h<=innerOrder.length;h++){
    for(let i=0;i<m;i++)if(rows[i].hi===h)update(i,false);
    for(let i=0;i<m;i++)if(rows[i].lo===h)update(i,true);
    if(h===innerOrder.length)break;
    let p=innerOrder[h],idx=active.flatMap((i,k)=>hit[i][p]?[k]:[]);
    if(idx.length)assert(idx.at(-1)-idx[0]+1===idx.length);
    out.actual_hit_interval_checks++;
    for(let k of idx)if(rows[active[k]].S.includes(p)){
      inc++;
      if(k===idx[0])used++;
      else{let e=active[k-1]+":"+active[k];assert(adj.has(e));charges++;chargedPairs.set(e,(chargedPairs.get(e)||0)+1);}
    }
  }
  assert(charges===inc-used&&[...chargedPairs.values()].every(v=>v<=1)&&adj.size<=newEdges&&newEdges<=3*m&&inc<=P.length+3*m);
  assert(inc===rows.reduce((s,B)=>s+B.S.filter(p=>B.Q.includes(p)).length,0));out.distinct_adjacent_pairs+=adj.size;out.marked_charges+=charges;
  out.banks.push({kind:"actual_nonlaminar_intervals_full_overlap5",m,scaleBit,labels:P.length,markedIncid:inc,firstMarked:used,charged:charges,adjPairs:adj.size,newEdges});
}
function angularBank(bit,gapBit){
  let P=[],rows=[],delta=q(1,2n**BigInt(bit)),G=2n**BigInt(gapBit),D=2n**5n;
  let rmax=q(D*G**16n),C=rmax.mul(q(4)).div(delta),R2=C.sq();
  function add(t,u,v){let i=P.length;P.push(p3(t,t.mul(u),t.mul(v)));return i}
  for(let sign of [-1,1]){
    let V=delta.mul(q(3*sign)),far=[],core=[],corn=[];
    for(let x of [-2,2])for(let y of [-1,1]){
      let u=delta.mul(q(x)),v=V.add(delta.mul(q(y)));
      for(let j=0;j<3;j++)far.push(add(q(D*G**BigInt(far.length)),u,v));
    }
    for(let [x,y] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]])core.push(add(q(D*G**BigInt(12+core.length)),delta.mul(q(x,8)),V.add(delta.mul(q(y,8)))));
    for(let x of [-1,1])for(let y of [-1,1])corn.push([delta.mul(q(x,2)),V.add(delta.mul(q(y,2)))]);
    rows.push({c:p3(0,0,C.mul(q(sign))),R2,far,core,corn,S:far.concat(core),Q:core.slice()});
  }
  let P0=P.map(project);
  for(let B of rows){
    let S0=robustKernel(P0,B.far,B.corn,1);
    B.S=S0.concat(B.core);
  }
  let {Y,hit}=check(P,rows);
  for(let B of rows){
    for(let D of deletions(B.S,2)){
      let H=hull(B.S.filter(p=>!D.includes(p)).map(p=>xy(Y[p])));out.robust_projection_cases++;
      for(let x of B.corn){assert(inside(H,x));out.projection_membership_checks++}
    }
    assert(B.core.every(p=>B.S.includes(p)));assert(B.S.every(p=>hit[rows.indexOf(B)][p]));
  }
  out.banks.push({kind:"tiny_angular_core_huge_radial_lacunarity",bit,gapBit,labels:P.length,markers:rows.map(B=>B.S.length),actualDepthBits:bit});
}
for(let [m,b] of [[5,0],[13,30],[21,150]])intervalBank(m,b);
for(let [b,g] of [[10,8],[50,12],[150,20]])angularBank(b,g);
assert(out.full_overlap_gt_one>0&&out.marked_charges>0&&out.kernel_deletion_checks>0);
console.log(JSON.stringify(out,null,2));
