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

const Qsum=a=>a.reduce((s,x)=>s.add(x),q(0)),dot=(a,b)=>Qsum(a.map((x,i)=>x.mul(b[i]))),sub=(a,b)=>a.map((x,i)=>x.sub(b[i])),l1=a=>Qsum(a.map(x=>x.abs())),norm2=a=>dot(a,a);
const scale=(a,c)=>a.map(x=>x.mul(c)),add=(a,b)=>a.map((x,i)=>x.add(b[i]));
function solve(A,b){
  const n=A.length,T=A.map((r,i)=>[...r,b[i]]);
  for(let k=0;k<n;k++){
    let i=k;while(i<n&&!T[i][k].sign())i++;
    assert(i<n,"singular rational solve");
    [T[k],T[i]]=[T[i],T[k]];let z=T[k][k];T[k]=T[k].map(v=>v.div(z));
    for(let j=0;j<n;j++)if(j!==k){let v=T[j][k];if(v.sign())T[j]=T[j].map((x,l)=>x.sub(v.mul(T[k][l])))}
  }
  return T.map(r=>r[n]);
}
function det(A){
  const n=A.length,T=A.map(r=>r.slice());let d=q(1);
  for(let k=0;k<n;k++){
    let i=k;while(i<n&&!T[i][k].sign())i++;
    if(i===n)return q(0);
    if(i!==k){[T[i],T[k]]=[T[k],T[i]];d=d.neg()}
    const p=T[k][k];d=d.mul(p);
    for(let j=k+1;j<n;j++)if(T[j][k].sign()){
      let v=T[j][k].div(p);
      for(let l=k+1;l<n;l++)T[j][l]=T[j][l].sub(v.mul(T[k][l]));
      T[j][k]=q(0);
    }
  }return d;
}
const gram=(A)=>A.map(x=>A.map(y=>dot(x,y)));
function ev(x){
  const [a,b,c,d]=x;
  return [q(1),a,b,c,d,a.mul(a),b.mul(b),c.mul(c),a.mul(b),a.mul(c),a.mul(d),b.mul(c),b.mul(d),c.mul(d)];
}
const unit=(i,s=1)=>Array.from({length:4},(_,j)=>q(i===j?s:0));
function rot(a,b,t){
  assert(dot(a,b).eq(0)&&norm2(a).eq(1)&&norm2(b).eq(1));
  let den=q(1).add(t.pow(2));
  return add(scale(a,q(1).sub(t.pow(2)).div(den)),scale(b,t.mul(2).div(den)));
}
function affDist2(x,A){
  if(A.length===1)return norm2(sub(x,A[0]));
  const W=A.slice(1).map(a=>sub(a,A[0])),v=sub(x,A[0]),c=solve(gram(W),W.map(a=>dot(a,v)));
  return norm2(sub(v,W.reduce((s,a,i)=>add(s,scale(a,c[i])),Array(4).fill(q(0)))));
}
function comb(n,r,cb){let ar=[];function f(j){if(ar.length===r){cb(ar.slice());return}for(let i=j;i<=n-(r-ar.length);i++){ar.push(i);f(i+1);ar.pop()}}f(0)}
function run(name,original,gamma,outlier){
  let P=[];
  for(const a of original){
    P.push(a);
    const j=a.findIndex(x=>x.eq(0));assert(j>=0);
    const t=gamma.div(16);
    P.push(rot(a,unit(j),t),rot(a,unit(j),t.neg()));
  }
  if(outlier)P.push(Array(4).fill(q(1,2)),[q(-1,2),q(1,2),q(1,2),q(1,2)]);
  P=[...new Map(P.map(p=>[p.map(x=>x.str()).join(","),p])).values()];
  assert(P.every(p=>norm2(p).eq(1)),"actual S^3");
  const E=original.map(ev),G=gram(E),r=E.length,V=P.map(ev);
  const proj=V.map(v=>solve(G,E.map(a=>dot(a,v))));
  const res=V.map((v,i)=>sub(v,E.reduce((a,b,j)=>add(a,scale(b,proj[i][j])),Array(14).fill(q(0)))));
  const er=res.map(t=>q(1).add(l1(t).div(gamma))),W=proj.map((a,i)=>a.map(v=>v.div(er[i])));
  let best=null,basis=null,volumeChecks=0;
  comb(P.length,r,ix=>{const d=det(ix.map(i=>W[i])).abs();volumeChecks++;if(best===null||d.cmp(best)>0){best=d;basis=ix}});
  assert(best.sign()>0,"positive max basis");
  const anchors=basis.map(i=>P[i]),A=basis.map(i=>V[i]),M=Array.from({length:r},(_,j)=>basis.map(i=>W[i][j]));
  let cramer=0,reconstruct=0,distChecks=0,productChecks=0;
  for(let i=0;i<P.length;i++){
    const alpha=solve(M,W[i]);for(const a of alpha){assert(a.abs().cmp(1)<=0);cramer++}
    const coef=alpha.map((a,j)=>a.mul(er[i]).div(er[basis[j]])),diff=sub(V[i],A.reduce((a,b,j)=>add(a,scale(b,coef[j])),Array(14).fill(q(0))));
    assert(l1(diff).cmp(er[i].mul(gamma).mul(r+1))<=0,"weighted actual-anchor reconstruction");reconstruct++;
    for(let j=0;j<anchors.length;j++)for(let l=j+1;l<anchors.length;l++){
      let d=affDist2(P[i],[anchors[j],anchors[l]]),prod=norm2(sub(P[i],anchors[j])).mul(norm2(sub(P[i],anchors[l]))).div(4);
      assert(d.cmp(prod)>=0,"literal squared sphere chord-line inequality");distChecks++;
    }
    const ds=anchors.map(a=>norm2(sub(P[i],a))),prod=ds.reduce((s,x)=>s.mul(x),q(1));
    assert(prod.cmp(er[i].mul(gamma).mul(10000).pow(2))<=0,"exact product distance control");productChecks++;
  }
  const diam2=max(...anchors.flatMap((a,i)=>anchors.slice(i+1).map(b=>norm2(sub(a,b)))),q(0));
  let parts=[],seen=new Set();
  for(let j=0;j<r;j++)if(!seen.has(j)){
    let ar=[j];seen.add(j);
    for(let t=0;t<ar.length;t++)for(let l=0;l<r;l++)if(!seen.has(l)&&norm2(sub(anchors[ar[t]],anchors[l])).cmp(diam2.div(16))<0){seen.add(l);ar.push(l);}
    parts.push(ar);
  }
  if(r===4)assert(parts.length>=2,"nontrivial diameter clusters");
  let radiusChecks=0,scaledResidualChecks=0,scaledTestChecks=0; for(let i=0;i<P.length;i++){assert(norm2(sub(P[i],anchors[0])).cmp(er[i].mul(diam2.add(gamma)).mul(10000))<=0,'collapsed mean radius pointwise');radiusChecks++;} let outsideChecks=0,localChecks=0,counts=parts.map(()=>0),means=parts.map(()=>q(0)),maxLocalDist=parts.map(()=>q(0));
  for(let i=0;i<P.length;i++){
    let nearest=0;for(let j=1;j<r;j++)if(norm2(sub(P[i],anchors[j])).cmp(norm2(sub(P[i],anchors[nearest])))<0)nearest=j;
    const h=parts.findIndex(a=>a.includes(nearest)),Aidx=parts[h],Bidx=Array.from({length:r},(_,j)=>j).filter(j=>!Aidx.includes(j));
    counts[h]++;means[h]=means[h].add(er[i]);
    const d=affDist2(P[i],Aidx.map(j=>anchors[j]));maxLocalDist[h]=max(maxLocalDist[h],d);
    for(const j of Bidx){assert(norm2(sub(P[i],anchors[j])).cmp(diam2.div(64))>=0,"exact outside separated nearest");outsideChecks++}
    if(r===4&&Aidx.length>=2){
      const b=affDist2(P[i],Bidx.map(j=>anchors[j]));
      assert(d.mul(b).cmp(er[i].mul(gamma).mul(10000).pow(2))<=0,"affine factor product");
      assert(b.cmp(Bidx.length===1?diam2.div(64):diam2.pow(2).div(16384))>=0,"outside factor lower bound");
      localChecks++;
    }
  }
  
  // For four affine-independent anchors find exact global and local
  // orthogonal affine normals, then perform the actual rational scaling
  // w'=theta w. Use D^4/(1+D^4), which has the same logarithmic angle rate
  // as the general theta~D^3 and is <=const*D^3.
  function nullvec(B){
    let R=B.map(r=>r.slice()),rank=0,piv=[];
    for(let j=0;j<4&&rank<R.length;j++){
      let i=rank;while(i<R.length&&!R[i][j].sign())i++;
      if(i===R.length)continue;[R[i],R[rank]]=[R[rank],R[i]];
      let z=R[rank][j];R[rank]=R[rank].map(x=>x.div(z));
      for(let l=0;l<R.length;l++)if(l!==rank){let z=R[l][j];if(z.sign())R[l]=R[l].map((x,k)=>x.sub(z.mul(R[rank][k])))}
      piv.push(j);rank++;
    }
    let free=[0,1,2,3].find(j=>!piv.includes(j));assert(free!==undefined);
    let v=Array(4).fill(q(0));v[free]=q(1);for(let i=0;i<rank;i++)v[piv[i]]=R[i][free].neg();
    assert(B.every(a=>dot(a,v).eq(0)));
    const mx=max(...v.map(x=>x.abs()));return v.map(x=>x.div(mx.mul(2)));
  }
  if(r===4){
    const n=nullvec(anchors.slice(1).map(a=>sub(a,anchors[0]))),theta=diam2.pow(2).div(q(1).add(diam2.pow(2)));
    for(let i=0;i<P.length;i++){
      let nearest=0;for(let j=1;j<r;j++)if(norm2(sub(P[i],anchors[j])).cmp(norm2(sub(P[i],anchors[nearest])))<0)nearest=j;
      let Aidx=parts.find(a=>a.includes(nearest)),a=anchors[Aidx[0]];
      const w=nullvec([n,...Aidx.slice(1).map(j=>sub(anchors[j],a))]);
      assert(dot(n,w).eq(0)&&norm2(n).cmp(1)<=0&&norm2(w).cmp(1)<=0);
      const z=dot(n,sub(P[i],anchors[0])),v=dot(w,sub(P[i],a)),vp=v.mul(theta);
      assert(z.abs().cmp(er[i].mul(gamma).mul(10000))<=0&&vp.abs().cmp(er[i].mul(gamma).mul(10000))<=0,"scaled second residual");
      scaledResidualChecks+=2;
      for(const coeff of [theta,theta.neg(),theta.div(2)]){
        const old=z.div(2).add(coeff.mul(v)).sub(q(1,8));
        const ne=z.div(2).add(coeff.div(theta).mul(vp)).sub(q(1,8));
        assert(old.eq(ne),"literal affine scaling identity");
        assert(norm2(add(scale(n,q(1,2)),scale(w,coeff.div(theta)))).cmp(2)<=0,"scaled test bounded norm");
        scaledTestChecks++;
      }
    }
  }
  return {name,points:P.length,radiusChecks,scaledResidualChecks,scaledTestChecks,rank:r,gamma:gamma.str(),basis,anchorDiameterSquared:diam2.str(),volumeChecks,cramer,reconstruct,distChecks,productChecks,parts:parts.map((p,j)=>({anchors:p,labels:counts[j],meanWeight:means[j].div(counts[j]).str(),maxLocalDistanceSquared:maxLocalDist[j].str()})),meanWeight:Qsum(er).div(P.length).str(),outsideChecks,localChecks};
}

const e1=unit(0),e2=unit(1),e3=unit(2),e4=unit(3);
const banks=[
run("full collapse at squared-margin scale",[e1,rot(e1,e2,p2(-18)),rot(e1,e3,p2(-18)),rot(e1,e4,p2(-18))],p2(-36),false),
run("intermediate common collapse",[e1,rot(e1,e2,p2(-18)),rot(e1,e3,p2(-18)),rot(e1,e4,p2(-18))],p2(-100),false),
run("distinct near triple plus fourth, all collapse",[e1,rot(e1,e2,p2(-32)),rot(e1,e3,p2(-32)),rot(e1,e4,p2(-16))],p2(-98),false)
];
function physicalLift(){
  const pts=[];
  for(let i=0;i<20;i++)pts.push([q(i-10,3),q((i*7)%9-4,2),q((i*11)%13-6,4)]);
  const sigma=p2(-450),V=pts.map(y=>{
    const t=scale(y,sigma),L=norm2(t),D=q(1).add(L);
    const x=[...t.map(z=>z.mul(2).div(D)),q(1).sub(L).div(D)];
    assert(norm2(x).eq(1));const back=x.slice(0,3).map(z=>z.div(q(1).add(x[3])).div(sigma));assert(back.every((a,j)=>a.eq(y[j])));
    const modes=[];
    for(let i=0;i<3;i++)for(let j=i;j<3;j++)modes.push(t[i].mul(t[j]).div(D.pow(2)));
    modes.push(...t.map(z=>z.mul(L).div(D.pow(2))),L.pow(2).div(D.pow(2)));
    assert(modes.length===10&&modes.every(z=>z.abs().cmp(L)<=0));
    return {x,L,modes};
  });
  const centers=[[q(0),q(0),q(0)],[p2(400),q(1),q(0)],[q(0),p2(390),q(2)],[q(3),q(-4),q(2)]],tests=[];
  let signs=0,margin=0,modeChecks=pts.length*10,roundTrips=pts.length,hugeCenters=0;
  for(const c of centers){
    const dist=pts.map(y=>norm2(sub(y,c))),sorted=dist.slice().sort((a,b)=>a.cmp(b));
    const gaps=[];for(let j=1;j<sorted.length;j++)if(sorted[j].sub(sorted[j-1]).cmp(2)>=0)gaps.push(j);
    for(const g of gaps.slice(0,4)){
      const radi=sorted[g].add(sorted[g-1]).div(2);
      for(const sg of [1,-1]){
        const a=c.map(x=>x.mul(2*sg)),b=radi.sub(norm2(c)).mul(sg),cc=q(-sg);
        const U=a.map(x=>x.mul(sigma).div(2)),v=b.mul(sigma.pow(2)).sub(cc).div(2),B=b.mul(sigma.pow(2)).add(cc).div(2);
        assert(norm2([...U,v]).cmp(1)<=0,"bounded actual lifted spherical normal");
        for(let i=0;i<pts.length;i++){
          const G=dot(a,pts[i]).add(b).add(cc.mul(norm2(pts[i]))),F=dot([...U,v],V[i].x).add(B);
          assert(G.abs().cmp(1)>=0&&F.abs().cmp(sigma.pow(2).div(2))>=0,"absolute physical and lifted margins");margin++;
          assert(F.eq(sigma.pow(2).mul(G).div(q(1).add(V[i].L)))&&(F.sign()===G.sign()),"literal stereo power identity");signs++;
        }
        tests.push({sg,g});
        if(c.some(x=>x.abs().cmp(p2(380))>0))hugeCenters++;
      }
    }
  }
  return {points:pts.length,tests:tests.length,hugeCenters,signs,margin,modeChecks,roundTrips,sigma:"2^-450",meanNormSquared:Qsum(pts.map(norm2)).div(pts.length).str()};
}
console.log(JSON.stringify({banks: banks.map(b=>({name:b.name,points:b.points,diameterSquared:b.anchorDiameterSquared,gamma:b.gamma,volumeChecks:b.volumeChecks,cramer:b.cramer,reconstruct:b.reconstruct,radiusChecks:b.radiusChecks,scaledResidualChecks:b.scaledResidualChecks,scaledTestChecks:b.scaledTestChecks})),physicalLift:physicalLift()},null,2));
