'use strict';
const assert=(x,m)=>{if(!x)throw Error(m||"assert")},abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a);
class Q{constructor(n,d=1n){n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d;}let g=gcd(n,d);this.n=n/g;this.d=d/g;}add(q){return new Q(this.n*q.d+q.n*this.d,this.d*q.d);}sub(q){return new Q(this.n*q.d-q.n*this.d,this.d*q.d);}mul(q){return new Q(this.n*q.n,this.d*q.d);}sq(){return this.mul(this);}sign(){return this.n<0n?-1:this.n>0n?1:0;}cmp(q){return this.sub(q).sign();}}
const q=(a,b=1)=>new Q(a,b),zero=q(0),one=q(1),two=q(2),sum=L=>L.reduce((x,y)=>x.add(y),zero),norm=P=>sum(P.map(x=>x.sq())),sub=(P,Q)=>P.map((x,i)=>x.sub(Q[i]));

Q.prototype.div=function(b){assert(b.n!==0n);return new Q(this.n*b.d,this.d*b.n)};
Q.prototype.neg=function(){return new Q(-this.n,this.d)};
const dot=(a,b)=>sum(a.map((x,i)=>x.mul(b[i]))),scale=(a,b)=>a.map(x=>x.mul(b)),add=(a,b)=>a.map((x,i)=>x.add(b[i])),p3=(x,y,z)=>[x,y,z].map(v=>v instanceof Q?v:q(v)),p2=p=>p.slice(0,2),pow=(p,c,R2)=>norm(sub(p,c)).sub(R2),key=p=>p.map(x=>x.n+"/"+x.d).join(","),cross=(a,b,c)=>b[0].sub(a[0]).mul(c[1].sub(a[1])).sub(b[1].sub(a[1]).mul(c[0].sub(a[0])));
function hull(pts){
  let P=[...new Map(pts.map(p=>[key(p),p])).values()].sort((a,b)=>a[0].cmp(b[0])||a[1].cmp(b[1]));
  if(P.length<=1)return P;
  function half(A){let S=[];for(let p of A){while(S.length>=2&&cross(S.at(-2),S.at(-1),p).sign()<=0)S.pop();S.push(p)}return S.slice(0,-1)}
  return half(P).concat(half(P.slice().reverse()));
}
function inHull(h,p){assert(h.length>=3);return h.every((x,i)=>cross(x,h[(i+1)%h.length],p).sign()>=0)}
function *deletions(A,m){yield [];if(m>=1)for(let i=0;i<A.length;i++)yield [A[i]];if(m>=2)for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)yield [A[i],A[j]]}
function vertical(P,x){
  let lo=null,hi=null;
  function use(z){if(lo===null||z.cmp(lo)<0)lo=z;if(hi===null||z.cmp(hi)>0)hi=z;}
  for(let i=0;i<P.length;i++){
    let a=P[i], A=p2(a);
    if(key(A)===key(x))use(a[2]);
    for(let j=i+1;j<P.length;j++){
      let b=P[j], B=p2(b),v=sub(B,A),w=sub(x,A),k=v[0].sign()?0:1;
      if(v[k].sign()&&cross(A,B,x).sign()===0){let t=w[k].div(v[k]);if(t.sign()>=0&&t.cmp(one)<=0)use(a[2].add(b[2].sub(a[2]).mul(t)));}
      for(let l=j+1;l<P.length;l++){
        let c=P[l], C=p2(c),d=cross(A,B,C);
        if(d.sign()===0)continue;
        let u=cross(x,B,C).div(d),v2=cross(A,x,C).div(d),w2=cross(A,B,x).div(d);
        if(u.sign()>=0&&v2.sign()>=0&&w2.sign()>=0){
          assert(u.add(v2).add(w2).cmp(one)===0);
          use(a[2].mul(u).add(b[2].mul(v2)).add(c[2].mul(w2)));
        }
      }
    }
  }
  assert(lo!==null&&hi!==null,"vertical section empty");return [lo,hi];
}
function intersectI(A,B){return [A[0].cmp(B[0])>=0?A[0]:B[0],A[1].cmp(B[1])<=0?A[1]:B[1]]}
let total={banks:[],literal_ball_signs:0,overlap_checks:0,robust_projection_deletion_cases:0,robust_projection_membership_checks:0,strict_separator_checks:0,tree_insertion_events:0,leaf_interval_checks:0,distinct_adjacent_pairs:0,restricted_incidence:0,vertical_section_cases:0,exact_angular_direction_checks:0};
function push(P,p,kind){let i=P.length;P.push({p,kind});return i;}
function profileBank(m,rotate){
  let P=[], rows=[], inner=[];
  // The actual rotation is orthogonal, while projection coordinates are recovered independently.
  const U=p=>rotate?[p[0].mul(q(3,5)).add(p[2].mul(q(4,5))),p[1],p[2].mul(q(3,5)).sub(p[0].mul(q(4,5)))]:p;
  const inv=p=>rotate?[p[0].mul(q(3,5)).sub(p[2].mul(q(4,5))),p[1],p[0].mul(q(4,5)).add(p[2].mul(q(3,5)))]:p;
  for(let i=0;i<m;i++){
    let z=q(10*i), inn=[],far=[];
    for(let [x,y] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]])inn.push(push(P,U(p3(q(x,4),q(y,4),z)),"core"));
    for(let [x,y] of [[1,0],[-1,0],[0,1],[0,-1]])for(let r of [q(5),q(24,5),q(23,5)])
      far.push(push(P,U(p3(r.mul(q(x)),r.mul(q(y)),z)),"far"));
    rows.push({c:U(p3(0,0,z)),R2:q(36),inn,far,z,assigned:null});
  }
  for(let i=0;i+1<m;i++){
    let p=push(P,U(p3(0,0,10*i+5)),"shared");rows[i].inn.push(p); rows[i+1].inn.push(p);
  }
  let coords=P.map(o=>inv(o.p));for(let i=0;i<P.length;i++)assert(key(U(coords[i]))===key(P[i].p));
  let X=rows.map(B=>P.map((p,i)=>pow(p.p,B.c,B.R2).sign()<0));
  total.literal_ball_signs+=P.length*m;
  for(let i=0;i<m;i++)for(let p=0;p<P.length;p++)assert(X[i][p]===rows[i].inn.concat(rows[i].far).includes(p),"unexpected physical hit");
  for(let i=0;i<m;i++)for(let j=i+1;j<m;j++){
    let overlap=0;
    for(let p=0;p<P.length;p++){
      if(X[i][p]&&X[j][p])overlap++;
      if(X[i][p]!==X[j][p]){
        let v=pow(P[p].p,rows[i].c,rows[i].R2).sub(pow(P[p].p,rows[j].c,rows[j].R2));
        assert(v.sign()===(X[i][p]?-1:1));total.strict_separator_checks++;
      }
    }
    assert(overlap<2);total.overlap_checks++;
  }
  let nodes=[];
  function tree(a,b,old){
    if(a>=b)return;
    let id=nodes.length,i=Math.floor((a+b)/2), labs=[...new Set(rows.slice(a,b).flatMap(B=>B.inn))];
    let list=old.concat(i).sort((i,j)=>rows[i].z.cmp(rows[j].z));nodes.push({id,i,labs,list,a,b});
    rows[i].assigned=id;
    tree(a,i,list);tree(i+1,b,list);
  }
  tree(0,m,[]);
  let edges=new Set,adjAdded=0,priorByNode=new Map;
  for(let Q of nodes){
    let B=rows[Q.i], full=B.inn.concat(B.far), pts=Q.labs.map(p=>p2(coords[p]));
    for(let D of deletions(full,2)){
      let h=hull(B.far.filter(p=>!D.includes(p)).map(p=>p2(coords[p])));
      total.robust_projection_deletion_cases++;
      for(let x of pts){assert(inHull(h,x));total.robust_projection_membership_checks++;}
    }
    // The exclusive far points at every projected x all have the same robust height z_i.
    // This independently checks the actual strict power separator orientation at common x.
    for(let a=0;a<Q.list.length;a++)for(let b=a+1;b<Q.list.length;b++){
      let i=Q.list[a],j=Q.list[b];
      for(let p of Q.labs.slice(0,Math.min(Q.labs.length,3))){
        let [x,y]=coords[p];
        let zi=U(p3(x,y,rows[i].z)),zj=U(p3(x,y,rows[j].z));
        assert(pow(zi,rows[i].c,rows[i].R2).sub(pow(zi,rows[j].c,rows[j].R2)).sign()<0);
        assert(pow(zj,rows[i].c,rows[i].R2).sub(pow(zj,rows[j].c,rows[j].R2)).sign()>0);
        total.strict_separator_checks+=2;
      }
    }
    for(let t=0;t+1<Q.list.length;t++){
      let a=Q.list[t],b=Q.list[t+1],e=a+":"+b;
      if(a===Q.i||b===Q.i)adjAdded++;
      edges.add(e);
    }
  }
  assert(adjAdded<=2*m&&edges.size<=adjAdded);
  total.tree_insertion_events+=m;total.distinct_adjacent_pairs+=edges.size;
  let incid=0,extra=0,used=0,cohit=new Map;
  for(let p=0;p<P.length;p++){
    let chain=nodes.filter(Q=>Q.labs.includes(p)).map(Q=>Q.i).sort((a,b)=>a-b);
    let seen=chain.map(i=>X[i][p]),idx=seen.flatMap((h,i)=>h?[i]:[]);
    if(idx.length){
      used++;incid+=idx.length;extra+=idx.length-1;
      assert(idx.at(-1)-idx[0]+1===idx.length,"noninterval");
      for(let i=idx[0];i<idx.at(-1);i++){
        let e=chain[i]+":"+chain[i+1];assert(edges.has(e));cohit.set(e,(cohit.get(e)||0)+1);
      }
    }
    total.leaf_interval_checks++;
  }
  assert([...cohit.values()].every(x=>x<=1));assert(incid===used+extra&&extra<=edges.size&&incid<=P.length+2*m);
  assert(incid===rows.reduce((s,B)=>s+B.inn.length,0));
  let t=Math.min(...rows.map(B=>B.inn.length));assert(m*(t-2)<=P.length);
  total.restricted_incidence+=incid;
  total.banks.push({kind:"rotated_laminar_vertical",m,rotate,labels:P.length,t,incid,used,extra,edges:edges.size,adjAdded});
}
function physicalBank(bit,gapBit){
  let P=[],rows=[], D=q(2n**10n), G=2n**BigInt(gapBit), M=2n**BigInt(bit), A=q(M*M-1n,M*M+1n), Z=q(2n*M,M*M+1n);
  assert(A.sq().add(Z.sq()).cmp(one)===0);
  let dirs=[p3(A,0,Z),p3(A.neg(),0,Z),p3(0,A,Z),p3(0,A.neg(),Z)],rmax=D.mul(q(G**11n)), C=rmax.div(Z), R2=C.sq().add(q(1,100));
  let shared=push(P,p3(0,0,0),"shared");
  for(let sign of [-1,1]){
    let inn=[shared],far=[],theDirs=[];
    for(let [x,y] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]])inn.push(push(P,p3(q(x,8),q(y,8),q(sign,4)),"core"));
    for(let j=0;j<12;j++){
      let d=dirs[j%4].slice();d[2]=d[2].mul(q(sign));
      let rho=D.mul(q(G**BigInt(j))),p=scale(d,rho),lab=push(P,p,"far");
      assert(norm(d).cmp(one)===0&&norm(p).cmp(rho.sq())===0&&rho.cmp(D)>=0);
      assert(A.cmp(q(3,5))>=0);total.exact_angular_direction_checks++;
      far.push(lab);theDirs.push(d);
    }
    rows.push({c:p3(0,0,C.mul(q(sign))),R2,inn,far,theDirs});
  }
  let cube=P.flatMap((o,i)=>o.p.every(x=>x.cmp(q(-1,2))>=0&&x.cmp(q(1,2))<0)?[i]:[]);
  assert(cube.length===11);
  let X=rows.map(B=>P.map(o=>pow(o.p,B.c,B.R2).sign()<0));
  total.literal_ball_signs+=2*P.length;
  for(let b=0;b<2;b++)for(let i=0;i<P.length;i++)assert(X[b][i]===rows[b].inn.concat(rows[b].far).includes(i),"physical lacunary hit");
  assert(X[0].filter((v,i)=>v&&X[1][i]).length===1);total.overlap_checks++;
  let corners=[p2(p3(q(-1,2),q(-1,2),0)),p2(p3(q(1,2),q(-1,2),0)),p2(p3(q(1,2),q(1,2),0)),p2(p3(q(-1,2),q(1,2),0))];
  let samples=[p2(p3(0,0,0)),p2(p3(q(1,8),0,0)),p2(p3(0,q(1,8),0))];
  let intervals=[];
  for(let b=0;b<2;b++){
    let B=rows[b],full=B.inn.concat(B.far),ints=[];
    for(let D of deletions(full,2)){
      let h=hull(B.far.filter(p=>!D.includes(p)).map(p=>p2(P[p].p)));
      let dh=hull(B.theDirs.filter((d,i)=>!D.includes(B.far[i])).map(p2));
      // Exact diamond contains all four points of the axis-aligned square ±1/4.
      for(let [x,y] of [[-1,-1],[-1,1],[1,-1],[1,1]])assert(inHull(dh,[q(x,4),q(y,4)]));
      total.robust_projection_deletion_cases++;
      for(let x of corners){assert(inHull(h,x));total.robust_projection_membership_checks++;}
    }
    for(let x of samples){
      let cur=null;
      for(let del of deletions(full,1)){
        let S=full.filter(p=>!del.includes(p)).map(p=>P[p].p);
        let v=vertical(S,x);cur=cur?intersectI(cur,v):v;
        total.vertical_section_cases++;
      }
      assert(cur[0].cmp(cur[1])<=0);ints.push(cur);
    }
    intervals.push(ints);
  }
  for(let j=0;j<samples.length;j++){
    assert(intervals[0][j][1].cmp(intervals[1][j][0])<0);
    for(let b=0;b<2;b++){
      let p=samples[j].concat(intervals[b][j][b===0?1:0]);
      let v=pow(p,rows[0].c,R2).sub(pow(p,rows[1].c,R2));
      assert(v.sign()===(b===0?-1:1));total.strict_separator_checks++;
    }
  }
  for(let i=0;i<P.length;i++)if(X[0][i]!==X[1][i]){
    assert(pow(P[i].p,rows[0].c,R2).sub(pow(P[i].p,rows[1].c,R2)).sign()===(X[0][i]?-1:1));total.strict_separator_checks++;
  }
  total.banks.push({kind:"physical_two_opposite_lacunary_near_equator",bit,gapBit,labels:P.length,cube:cube.length,far_per_row:12,shared:1,t:6});
}
for(let m of [1,3,5,8,13,21])profileBank(m,m%2===1);
for(let [bit,gap] of [[3,3],[12,8],[40,20]])physicalBank(bit,gap);
console.log(JSON.stringify(total,null,2));
