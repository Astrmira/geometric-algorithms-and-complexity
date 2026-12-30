// Exact rational recursive product inner boxes for actual affine-image spheres.
const assert=(x,m)=>{if(!x)throw Error(m||"assert")};
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a};
class F{
 constructor(n,d=1){n=BigInt(n);d=BigInt(d);assert(d!==0n,'division');if(d<0){n=-n;d=-d}let g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(b){b=f(b);return new F(this.n*b.d+b.n*this.d,this.d*b.d)}
 sub(b){b=f(b);return new F(this.n*b.d-b.n*this.d,this.d*b.d)}
 mul(b){b=f(b);return new F(this.n*b.n,this.d*b.d)}
 div(b){b=f(b);return new F(this.n*b.d,this.d*b.n)}
 neg(){return new F(-this.n,this.d)}
 abs(){return this.n<0n?this.neg():this}
 cmp(b){b=f(b);let z=this.n*b.d-b.n*this.d;return z<0n?-1:z>0n?1:0}
 sq(){return this.mul(this)}
 toString(){return this.n.toString()+(this.d===1n?'':'/'+this.d.toString())}
}
const f=x=>x instanceof F?x:new F(x),Z=f(0),O=f(1);
const sum=a=>a.reduce((s,x)=>s.add(x),Z);
const dot=(a,b)=>sum(a.map((x,i)=>x.mul(b[i])));
const sub=(a,b)=>a.map((x,i)=>x.sub(b[i]));
const add=(a,b)=>a.map((x,i)=>x.add(b[i]));
const matvec=(A,x)=>A.map(r=>dot(r,x));
const qform=(Q,x,c)=>{let y=sub(x,c);return dot(y,matvec(Q,y))};
const trans=A=>A[0].map((_,j)=>A.map(r=>r[j]));
const prod=(A,B)=>{let T=trans(B);return A.map(r=>T.map(c=>dot(r,c)))};
const norm2=x=>dot(x,x);
const p2=n=>n>=0?new F(1n<<BigInt(n)):new F(1n,1n<<BigInt(-n));
const tuple=S=>S.reduce((a,s)=>a.flatMap(x=>s.map(y=>[...x,y])),[[]]);
function solve(A,b){
 const n=b.length,M=A.map((r,i)=>[...r,b[i]]);
 for(let c=0;c<n;c++){
  let k=c;while(k<n&&!M[k][c].n)k++;assert(k<n,'SPD solve');[M[c],M[k]]=[M[k],M[c]];
  let v=M[c][c];for(let j=c;j<=n;j++)M[c][j]=M[c][j].div(v);
  for(let i=0;i<n;i++)if(i!==c){let v=M[i][c];for(let j=c;j<=n;j++)M[i][j]=M[i][j].sub(v.mul(M[c][j]));}
 }
 return M.map(r=>r[n]);
}
function metric(A){
 const d=A.length,AI=trans(Array.from({length:d},(_,i)=>solve(A,Array.from({length:d},(_,j)=>f(i===j?1:0)))));
 const sc=sum(AI.flat().map(x=>x.sq())),K=sc.mul(sum(A.flat().map(x=>x.sq()))),Q=prod(trans(A),A).map(r=>r.map(x=>x.mul(sc)));
 assert(K.cmp(1)>=0,'condition bound');
 return{Q,K,sc};
}
const stats={calls:0,deep:0,shallow:0,zeroFaces:0,emptyFaces:0,allSupportPowerChecks:0,gapEndpointChecks:0,descentChecks:0,faceCompleteSquareChecks:0,candidateGapSpacingChecks:0,corners:0,coverChecks:0,localDoublingChecks:0,outerInnerMassChecks:0,maxPairs:0,maxCandidateFaces:0,roots:0,actualSpherePowers:0,rootMarginCoverageChecks:0,actualSphereInnerCorners:0,multiMarginPairCalls:0};
function Rplus(H){let R=O;while(R.sq().cmp(H)<0)R=R.mul(2);while(R.div(2).sq().cmp(H)>=0)R=R.div(2);assert(R.sq().cmp(H)>=0&&R.sq().cmp(H.mul(4))<0,'dyadic radius proxy');return R}
const within=(x,O)=>x.every((v,i)=>v.cmp(O[i][0])>=0&&v.cmp(O[i][1])<=0);
const interval=(p,t)=>[p.sub(t),p.add(t)];
function insert(arr,i,x){return [...arr.slice(0,i),x,...arr.slice(i)]}
function remove(arr,i){return arr.filter((_,j)=>j!==i)}
function verifyPairs(S,Q,c,H,pairs,hits,d){
 stats.maxPairs=Math.max(stats.maxPairs,pairs.length);if(new Set(pairs.map(p=>p.t.toString())).size>1)stats.multiMarginPairCalls++;
 let coverMass=0;
 for(const p of pairs){
  let om=1,im=1;
  for(let i=0;i<d;i++){
   om*=S[i].filter(x=>x.cmp(p.outer[i][0])>=0&&x.cmp(p.outer[i][1])<=0).length;
   im*=S[i].filter(x=>x.cmp(p.inner[i][0])>=0&&x.cmp(p.inner[i][1])<=0).length;
  }
  assert(im>0&&om>=im,'positive physical inner masses');stats.outerInnerMassChecks++;
  for(const z of tuple(p.inner)){
    assert(qform(Q,z,c).cmp(H.sub(p.t.mul(p.eta)))<=0,'whole inner physical margin');stats.corners++;
  }
  assert(p.t.cmp(H)<=0&&p.t.cmp(0)>0,'patch margin <= H');
 }
 for(const x of hits){const depth=H.sub(qform(Q,x,c));assert(pairs.some(p=>within(x,p.outer)&&depth.cmp(p.t)<=0),'cover with patch-specific depth');stats.coverChecks++;}
}
function cover(S,Q,c,H,K){
 let d=S.length;stats.calls++;
 if(d===0){assert(H.cmp(0)>0,'nonempty zero face');stats.zeroFaces++;return[{outer:[],inner:[],t:H,eta:O}];}
 const points=tuple(S);
 let min=null,pmin=null,hits=[];
 for(const x of points){let val=qform(Q,x,c);stats.allSupportPowerChecks++;if(min===null||val.cmp(min)<0){min=val;pmin=x}if(val.cmp(H)<0)hits.push(x)}
 if(!hits.length){stats.emptyFaces++;return[]}
 const M=H.sub(min),R=Rplus(H),a=new F(1,4*d),c0=a.sq().div(K.mul(4)),eta=p2(-d);
 let pairs=[];
 if(M.cmp(c0.mul(H))>=0){
  stats.deep++;let alpha=c0.div(K.mul(64*d));
  const outer=pmin.map(p=>interval(p,R.mul(2))),inner=pmin.map(p=>interval(p,R.mul(alpha)));
  pairs.push({outer,inner,t:M,eta});
 }else{
  stats.shallow++;
  const L0=a.mul(R).div(K),W=M.div(a.mul(R)),gap=L0.sub(W);
  assert(W.cmp(L0.div(4))<=0,'shallow gap width');
  let faces=new Map();
  for(const x of hits){
   let grad=matvec(Q,sub(x,c)),i=grad.findIndex(v=>v.abs().cmp(a.mul(R))>=0);
   assert(i>=0,'large real gradient coordinate');
   let sign=grad[i].cmp(0)>0?-1:1;
   const dist=y=>y.sub(x[i]).mul(sign),near=S[i].filter(y=>dist(y).cmp(0)>=0&&dist(y).cmp(W)<=0);
   let p=near.reduce((p,y)=>dist(y).cmp(dist(p))>0?y:p,x[i]);
   for(const y of S[i]){
     let t=dist(y);assert(!(t.cmp(W)>0&&t.cmp(L0)<=0),'descent forbidden support');
     let t2=y.sub(p).mul(sign);assert(!(t2.cmp(0)>0&&t2.cmp(gap)<=0),'genuine gap endpoint');stats.gapEndpointChecks++;
   }
   const z=x.slice();z[i]=p;
   assert(qform(Q,x,c).sub(qform(Q,z,c)).cmp(a.mul(R).mul(dist(p)))>=0,'true descent margin');stats.descentChecks++;
   let key=i+','+sign+','+p;
   if(!faces.has(key))faces.set(key,{i,sign,p,assigned:[]});faces.get(key).assigned.push(x);
  }
  stats.maxCandidateFaces=Math.max(stats.maxCandidateFaces,faces.size);
  for(let i=0;i<d;i++)for(let sign of [-1,1]){
    let v=[...faces.values()].filter(e=>e.i===i&&e.sign===sign).map(e=>e.p).sort((a,b)=>a.cmp(b));
    for(let j=1;j<v.length;j++){assert(v[j].sub(v[j-1]).cmp(gap)>0,'gap endpoints separated');stats.candidateGapSpacingChecks++;}
  }
  for(const {i,p,assigned} of faces.values()){
   const S2=remove(S,i),Q2=remove(Q,i).map(r=>remove(r,i)),cbase=remove(c,i),v=remove(Q[i],i);
   const t=p.sub(c[i]),z=d===1?[]:solve(Q2,v),c2=sub(cbase,z.map(x=>x.mul(t)));
   const schur=Q[i][i].sub(dot(v,z)),H2=H.sub(t.sq().mul(schur));
   assert(H2.cmp(0)>0,'actual hit face radius');
   for(const x of assigned){
      let y=remove(x,i),full=insert(y,i,p);
      assert(qform(Q,full,c).sub(t.sq().mul(schur)).cmp(qform(Q2,y,c2))===0,'completed square actual power');stats.faceCompleteSquareChecks++;
   }
   const pp=cover(S2,Q2,c2,H2,K);assert(pp.length>0,'assigned face nonempty');
   for(const child of pp){
     const outW=child.t.div(a.mul(R)),inW=child.t.div(R).mul(p2(-(d-1)).div(K.mul(8)));
     const out=interval(p,outW),inn=interval(p,inW);
     const nout=S[i].filter(x=>x.cmp(out[0])>=0&&x.cmp(out[1])<=0).length,nin=S[i].filter(x=>x.cmp(inn[0])>=0&&x.cmp(inn[1])<=0).length;
     let l=0,rr=inW;while(rr.cmp(outW)<0){l++;rr=rr.mul(2)}
     assert(BigInt(nin)*(BigInt(S[i].length)**BigInt(l))>=BigInt(nout),'centered marginal doubling comparison');stats.localDoublingChecks++;
     pairs.push({outer:insert(child.outer,i,out),inner:insert(child.inner,i,inn),t:child.t,eta});
   }
  }
 }
 verifyPairs(S,Q,c,H,pairs,hits,d);
 return pairs;
}
function root(A,S,c,delta,relative=false){
 const {Q,K,sc}=metric(A),pts=tuple(S);let min=null;
 for(const x of pts){let g=qform(Q,x,c);if(min===null||g.cmp(min)<0)min=g}
 const H=min.add(relative?min.add(1).mul(delta):delta);assert(H.cmp(0)>0,'root radius');
 const pairs=cover(S,Q,c,H,K);stats.roots++;
 for(const x of pts){
  const actual=norm2(matvec(A,sub(x,c))),g=qform(Q,x,c);
  assert(actual.mul(sc).cmp(g)===0,'true affine-image Euclidean power');
  assert((actual.cmp(H.div(sc))<0)===(g.cmp(H)<0),'actual sphere hit');stats.actualSpherePowers++;
  if(g.cmp(H)<0){const depth=H.sub(g);assert(pairs.some(p=>within(x,p.outer)&&depth.cmp(p.t)<=0),'root actual margin cover');stats.rootMarginCoverageChecks++;}
 }
 for(const p of pairs)for(const z of tuple(p.inner)){assert(norm2(matvec(A,sub(z,c))).cmp(H.div(sc))<0,'true entire affine-image inner box corners');stats.actualSphereInnerCorners++;}
 return pairs;
}
const A1=[[1,0,0],[0,1,0],[0,0,1]].map(r=>r.map(f));
const A2=[[1,2,0],[0,1,1],[0,0,1]].map(r=>r.map(f));
const A3=[[f(1),f(-1),Z],[p2(-40),p2(-40),Z],[Z,Z,O]];
let S=[
 [0,2,6,8,18,20,24,26].map(x=>new F(x,27)),
 [0,1,4,7,12,13].map(x=>new F(x,16)),
 [0,3,4,8,9].map(x=>new F(x,10))
];
for(let ai=0;ai<3;ai++)for(let j=0;j<8;j++){
 const A=[A1,A2,A3][ai],c=[new F(j-3,7),new F(5-j,9),new F((j*3)%7-2,5)];
 root(A,S,c,new F(1,5+j),true);
 root(A,S,c,p2(-240-j),false);
}
// Deliberate near-ties with gaps in every factor and arbitrary rational offsets.
const A4=[[f(1),f(-1)],[p2(-8),p2(-8)]];
for(let k=0;k<5;k++){
 const eps=p2(-8),xs=[],ys=[];
 for(let j=0;j<5;j++){let t=new F(1,4).add(new F(j,16)),den=O.add(t.sq()),u=O.sub(t.sq()).div(den),v=t.mul(2).div(den);xs.push(v.div(eps).add(u).div(2));ys.push(v.div(eps).sub(u).div(2));}
 if(k)ys[2]=ys[2].add(p2(-160-k));
 root(A4,[xs,ys],[Z,Z],p2(-150),false);
}
// Distinct local margins in several actual near-minimum faces (not all equal-depth contacts).
for(let j of [120,180,240]){const e=p2(-j-20),delta=p2(-j);root(A1,[[f(-1),O.add(e)],[f(-1),O.add(e.mul(2))],[Z]],[Z,Z,Z],delta,false);}
assert(stats.multiMarginPairCalls>0,'real distinct face margin controls');
let lower=[];
for(const e of [8,10,12,14]){
 const eps=p2(-e),step=eps.mul(16),xs=[],ys=[];
 const m=(2**e)/64+1;
 let minGap=null,maxGap=Z;
 for(let j=0;j<m;j++){
  let t=new F(1,4).add(step.mul(j)),den=O.add(t.sq()),u=O.sub(t.sq()).div(den),v=t.mul(2).div(den);
  let x=v.div(eps).add(u).div(2),y=v.div(eps).sub(u).div(2);xs.push(x);ys.push(y);
  if(j){
    for(let diff of [x.sub(xs[j-1]),y.sub(ys[j-1])]){
      assert(diff.cmp(6)>0&&diff.cmp(21)<0,'uniform marginal spacing');
      if(minGap===null||diff.cmp(minGap)<0)minGap=diff;if(diff.cmp(maxGap)>0)maxGap=diff;
    }
  }
 }
 let contact=0,miss=0;
 const g=(x,y)=>x.sub(y).sq().add(eps.mul(x.add(y)).sq());
 for(let i=0;i<m;i++)for(let j=0;j<m;j++){
  let z=g(xs[i],ys[j]);assert(i===j?z.cmp(1)===0:z.cmp(4)>0,'true unit contact and large mixed gap');
  if(i===j)contact++;else miss++;
 }
 // Atomless interval replacement: |coordinate perturbation| <= 2^-12 -> actual linear image norm shift <= 1/512.
 let corner=0;
 const q=p2(-12),H=new F(9,8);
 for(let i=0;i<m;i++){
  for(let a of [-1,1])for(let b of [-1,1]){
    let x=xs[i].add(q.mul(a)),y=ys[i].add(q.mul(b));assert(g(x,y).cmp(H)<0,'all diagonal interval corners inside true ball');corner++;
  }
 }
 // Every mixed product rectangle has |x-y| still > 2 - 2q, hence outside radius² 9/8.
 for(let i=0;i<m;i++)for(let j=0;j<m;j++)if(i!==j){
   let lo=xs[i].sub(ys[j]).abs().sub(q.mul(2));assert(lo.cmp(0)>0&&lo.sq().cmp(H)>0,'entire mixed atomless rectangle outside');
 }
 lower.push({conditionExponent:2*e,m,stock:m*m,contact,strictMixed:miss,diagonalCornerChecks:corner,globalAxisBoxMassRatioUpper:'1/'+m,spacingMinApprox:Number(minGap.n)/Number(minGap.d),spacingMaxApprox:Number(maxGap.n)/Number(maxGap.d)});
}
console.log(JSON.stringify({recursive:stats,lower},null,2));