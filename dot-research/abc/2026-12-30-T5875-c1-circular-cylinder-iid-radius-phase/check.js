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

// Fixed real unit circular cylinder parameter t in [-1/4,1/4], x in [0,1/4].
const pow2=n=>1n<<BigInt(n);
const V=t=>{let q=O.add(t.sq());return[O.sub(t.sq()).div(q),t.mul(2).div(q)]};
const physical=(x,t)=>[x,...V(t)];
const chord=(t,b)=>t.sub(b).sq().mul(4).div(O.add(t.sq()).mul(O.add(b.sq())));
const cost=(x,t,a,b,rho)=>x.sub(a).sq().add(rho.mul(chord(t,b)));
const Xmin=Z,Xmax=new F(1,4),Tmin=new F(-1,4),Tmax=new F(1,4);
const fmin=(a,b)=>a.cmp(b)<=0?a:b,fmax=(a,b)=>a.cmp(b)>=0?a:b;
const interval=(a,b)=>a.cmp(b)<=0?[a,b]:[b,a];
let seed=961037;
const rng=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>4)%n};
const lower=[];
function lowerBank(m,h,bits){
 const L=1<<m,N=L*h,Dn=1<<bits,D=BigInt(Dn),start=Math.ceil(5*m/8);
 let counts=[],queries=[],data=[],signs=0,actualSphereChecks=0,commonChecks=0,radiusChecks=0,innerCorners=0,minSide=Infinity,maxrho=Z,levels=m-start+1;
 for(let l=start;l<=m;l++){
  let k=m-l,A=new F(1,8n*pow2(l)),B=new F(1,4n*pow2(k)),rho=A.div(B).sq();if(rho.cmp(maxrho)>0)maxrho=rho;
  let r2=O.sub(rho).sq().add(A.sq());
  assert(r2.cmp(1)<0&&r2.cmp(O.sub(rho).sq())>0,'true radius strictly below 1, above 1-rho');radiusChecks++;
  counts.push(new Uint32Array(L));let q=[];
  for(let i=0;i<(1<<l);i++)for(let j=0;j<(1<<k);j++){
   let a=new F(2*i+1,8n*pow2(l)),b=new F(2*j+1-(1<<k),4n*pow2(k)),center=[a,...V(b).map(z=>z.mul(rho))];
   assert(norm2(sub([new F(1,8),Z,Z],center)).cmp(r2)<0,'common fixed axis point strict interior');commonChecks++;
   for(let sx of [-1,1])for(let st of [-1,1]){
     let x=a.add(A.mul(sx).div(4)),t=b.add(B.mul(st).div(4));
     assert(cost(x,t,a,b,rho).cmp(A.sq())<0,'true inner box corner');
     assert(norm2(sub(physical(x,t),center)).cmp(r2)<0,'independent full 3D sphere inner corner');actualSphereChecks++;innerCorners++;
   }
   q.push({a,b,rho,r2,center});
  }
  queries.push(q);
 }
 let ids=new Set();
 for(let i=0;i<N;i++){
  const x=rng(Dn-2)+1,y=rng(Dn-2)+1;let key=x+','+y;
  if(ids.has(key)){i--;continue}ids.add(key);data.push([x,y]);
  const Tnum=BigInt(2*y-Dn),Tden=4n*D,P1=Tden*Tden+Tnum*Tnum;
  for(let l=start;l<=m;l++){
   let k=m-l,ix=Math.floor(x/(1<<(bits-l))),iy=Math.floor(y/(1<<(bits-k))),code=ix*(1<<k)+iy,
       Xn=BigInt((1<<(l+1))*x-(2*ix+1)*Dn),Yn=BigInt((1<<(k+1))*y-(2*iy+1)*Dn),
       Bnum=BigInt(2*iy+1-(1<<k)),Bden=4n*pow2(k),Pnum=P1*(Bden*Bden+Bnum*Bnum),Pden=Tden*Tden*Bden*Bden;
   let lhs=Xn*Xn*Pnum+4n*Yn*Yn*Pden,hit=lhs<D*D*Pnum;assert(lhs!==D*D*Pnum,'no exact hit boundary in pseudorandom bank');if(hit)counts[l-start][code]++;signs++;
   if(i<8){
    let q=queries[l-start][code],x0=new F(x,4n*D),t0=new F(Tnum,Tden);
    assert((norm2(sub(physical(x0,t0),q.center)).cmp(q.r2)<0)===hit,'full actual sphere sign');actualSphereChecks++;
   }
  }
 }
 let lo=Math.min(...counts.map(a=>Math.min(...a))),hi=Math.max(...counts.map(a=>Math.max(...a)));
 return{m,L,N,levels,queries:levels*L,integerPowerSigns:signs,independentPhysicalSphereChecks:actualSphereChecks,commonChecks,radiusChecks,innerCorners,minActualHits:lo,maxActualHits:hi,maxRadialCenter:maxrho.toString()};
}
for(const p of [[4,100,14],[8,160,22],[10,180,24]])lower.push(lowerBank(...p));
// Exact upper branch controls on arbitrary true spheres (continuous latent patch).
const Sx=Array.from({length:13},(_,i)=>new F(i,48)),St=Array.from({length:17},(_,i)=>new F(i-8,32));
const P=tuple([Sx,St]);
let stats={queries:0,nonempty:0,supportSigns:0,outerCoverChecks:0,innerCornerChecks:0,bisectionSteps:0,pairedBoxMassChecks:0,anchoredCase:0,stripCase:0,fatCase:0,radiusPhaseQueries:0,radiusPhaseInnerCorners:0,zeroRhoCases:0,branchPairsMax:0};
function split(lo,hi,cuts){
 let z=[lo,...cuts.filter(x=>x.cmp(lo)>0&&x.cmp(hi)<0),hi].sort((a,b)=>a.cmp(b));
 z=z.filter((x,i)=>i===0||x.cmp(z[i-1])!==0);return z.slice(0,-1).map((a,i)=>[a,z[i+1]]);
}
function widths(g,limit,delta){
 if(g(limit).cmp(delta)<=0)return{lo:limit,hi:limit};
 let lo=Z,hi=limit;
 while(lo.cmp(0)<=0||hi.cmp(lo.mul(2))>0){let mid=lo.add(hi).div(2);if(g(mid).cmp(delta)<=0)lo=mid;else hi=mid;stats.bisectionSteps++}
 return{lo,hi};
}
function inside(x,B){return x.every((v,i)=>v.cmp(B[i][0])>=0&&v.cmp(B[i][1])<=0)}
function boxLength(B){return B.reduce((s,a)=>s.mul(a[1].sub(a[0])),O)}
function clipInt(c,w,lo,hi){return[fmax(lo,c.sub(w)),fmin(hi,c.add(w))]}
function Rplus(H){let R=O;while(R.sq().cmp(H)<0)R=R.mul(2);while(R.div(2).sq().cmp(H)>=0)R=R.div(2);return R}
function upperBall(a,b,rho,r2,phase=false){
 stats.queries++;
 const H=r2.sub(O.sub(rho).sq()),center=[a,...V(b).map(x=>x.mul(rho))],hits=[];
 for(const p of P){let hit=norm2(sub(physical(...p),center)).cmp(r2)<0;assert(hit===(cost(...p,a,b,rho).cmp(H)<0),'actual branch ball power identity');if(hit)hits.push(p);stats.supportSigns++}
 if(!hits.length)return;
 stats.nonempty++;if(!rho.n)stats.zeroRhoCases++;
 let xb=split(Xmin,Xmax,[a]),tb=split(Tmin,Tmax,b.n?[b,O.neg().div(b)]:[b]),pairs=[];
 for(let X of xb)for(let T of tb){
   let px=X[0].sub(a).sq().cmp(X[1].sub(a).sq())<=0?X[0]:X[1],qx=px.cmp(X[0])===0?X[1]:X[0],sx=qx.cmp(px)>0?1:-1;
   let pt=chord(T[0],b).cmp(chord(T[1],b))<=0?T[0]:T[1],qt=pt.cmp(T[0])===0?T[1]:T[0],st=qt.cmp(pt)>0?1:-1;
   let base=cost(px,pt,a,b,rho),delta=H.sub(base);if(delta.cmp(0)<=0)continue;
   let gx=z=>px.add(z.mul(sx)).sub(a).sq().sub(px.sub(a).sq()),gt=z=>rho.mul(chord(pt.add(z.mul(st)),b).sub(chord(pt,b)));
   let wx=widths(gx,qx.sub(px).abs(),delta),wt=widths(gt,qt.sub(pt).abs(),delta),out=[interval(px,px.add(wx.hi.mul(sx))),interval(pt,pt.add(wt.hi.mul(st)))],inn=[interval(px,px.add(wx.lo.mul(sx).div(16))),interval(pt,pt.add(wt.lo.mul(st).div(16)))];
   assert(boxLength(inn).mul(1024).cmp(boxLength(out))>=0,'inner projected box comparable mass');
   for(const z of tuple(inn)){assert(norm2(sub(physical(...z),center)).cmp(r2)<0,'entire monotone inner physical corner');stats.innerCornerChecks++}
   stats.pairedBoxMassChecks++;pairs.push({out,inn,px,pt});
 }
 stats.branchPairsMax=Math.max(stats.branchPairsMax,pairs.length);
 for(const p of hits){assert(pairs.some(q=>inside(p,q.out)),'cover every actual cylinder hit');stats.outerCoverChecks++}
 if(phase){
   stats.radiusPhaseQueries++;
   assert(r2.cmp(new F(9,16))<=0||(r2.cmp(1)>=0&&r2.cmp(4)<=0),'allowed gapped radius family');
   let xInside=a.cmp(Xmin)>=0&&a.cmp(Xmax)<=0,tInside=b.cmp(Tmin)>=0&&b.cmp(Tmax)<=0;
   if(!xInside||!tInside){
    stats.anchoredCase++;
    for(const q of pairs){
      assert((q.px.cmp(Xmin)===0||q.px.cmp(Xmax)===0)||(q.pt.cmp(Tmin)===0||q.pt.cmp(Tmax)===0),'each branch anchor real patch boundary');
    }
   }else{
    let R=Rplus(H),out,inn;
    if(r2.cmp(1)>=0&&rho.cmp(1)<=0){
      stats.stripCase++;out=[clipInt(a,R,Xmin,Xmax),[Tmin,Tmax]];inn=[clipInt(a,R.div(16),Xmin,Xmax),[Tmin,Tmax]];
    }else{
      stats.fatCase++;assert(rho.cmp(new F(1,4))>=0&&rho.cmp(3)<=0,'true fixed spectral radial scale bounds');
      out=[clipInt(a,R,Xmin,Xmax),clipInt(b,R.mul(2),Tmin,Tmax)];inn=[clipInt(a,R.div(16),Xmin,Xmax),clipInt(b,R.div(16),Tmin,Tmax)];
      let ax=inn[0][1].sub(inn[0][0]),at=inn[1][1].sub(inn[1][0]);assert(ax.cmp(at.mul(32))<=0&&at.cmp(ax.mul(32))<=0,'fat latent box after clipping');
    }
    for(const p of hits)assert(inside(p,out),'phase-specific entire outer cover');
    for(const p of tuple(inn)){assert(norm2(sub(physical(...p),center)).cmp(r2)<0,'phase-specific true physical corners');stats.radiusPhaseInnerCorners++}
    assert(boxLength(inn).mul(2048).cmp(boxLength(out))>=0,'phase-specific mass compare');
   }
 }
}
for(let j=0;j<110;j++){
 const a=new F((j*7)%21-6,32),b=new F((j*13)%31-15,6),rho=new F((j*11)%23,8),rad=j%2?new F(3,2):new F(1,2);
 let r=j%3===0?O:rad;upperBall(a,b,rho,r.sq(),true);
}
for(let j=0;j<80;j++){
 const a=new F(j%7-2,16),b=new F(j%9-4,20),rho=j%5===0?Z:new F(j%13+1,16);
 let H=new F(1,j%11+1);if(j%7===0)H=p2(-100-j);
 upperBall(a,b,rho,O.sub(rho).sq().add(H),false);
}
// Focused phase branches on inside centers.
for(let j=0;j<12;j++){let a=new F(j%5,20),b=new F(j%7-3,16),rho=new F(j+1,8);upperBall(a,b,rho,O,true);upperBall(a,b,rho,new F(9,4),true)}
console.log(JSON.stringify({lower,upper:stats},null,2));