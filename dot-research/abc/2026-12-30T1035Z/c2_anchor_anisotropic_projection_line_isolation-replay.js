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

const S2=(t,y)=>{let L=t.pow(2).add(y.pow(2));return [t.mul(2),y.mul(2),q(1).sub(L)].map(v=>v.div(q(1).add(L)))};
function spherePoint(t,y,rho,c,s=q(0),mirror=false){let p=S2(t,y);if(mirror)p[2]=p[2].neg();let den=q(1).add(s.pow(2)),ca=q(1).sub(s.pow(2)).div(den),sa=s.mul(2).div(den),R=rho.mul(ca).sub(c.mul(sa)),C=c.mul(ca).add(rho.mul(sa));return {t,y,p,R,C,x:[...scale(p,R),C],mirror}}
const PAIRS=[[[0,1],[2,3]],[[0,2],[1,3]],[[0,3],[1,2]]];
function dLine2(x,a,b){let v=sub(b,a),w=sub(x,a);return norm2(w).sub(dot(w,v).pow(2).div(norm2(v)))}
function area2(a,b,c){let u=sub(b,a),v=sub(c,a);return u[0].mul(v[1]).sub(u[1].mul(v[0])).abs()}
function run(H,under=false){
 let h=p2(-H),gamma=h.pow(2),d=p2(-3*H/4),s=p2(under?-9*H/10:-7*H/8),rho=q(4,5),c=q(3,5),D0=rho.mul(d),U0=rho.mul(s),orig=[0,1,-1,0].map((z,j)=>spherePoint(d.mul(q(j,3)),s.mul(z),rho,c)),P=orig.slice();
 for(let j=0;j<4;j++){let a=orig[j];P.push(spherePoint(a.t.add(gamma.div(13)),a.y.add(gamma.mul(j%2?1:-1).div(17)),rho,c,gamma.div(11)))}
 for(let j of [0,2]){let a=orig[j];P.push(spherePoint(a.t.sub(gamma.div(13)),a.y.sub(gamma.div(17)),rho,c,gamma.div(11)))}
 for(let j of [0,2]){let a=orig[j];P.push(spherePoint(a.t,a.y,rho,c,gamma.div(19),true))}
 assert(P.every(z=>norm2(z.x).eq(1)));
 let EV=orig.map(z=>ev(z.x)),V=P.map(z=>ev(z.x)),G=gram(EV),pr=V.map(v=>solve(G,EV.map(a=>dot(a,v)))),res=V.map((v,i)=>sub(v,EV.reduce((a,b,j)=>add(a,scale(b,pr[i][j])),Array(14).fill(q(0))))),er=res.map(t=>q(1).add(l1(t).div(gamma))),W=pr.map((a,i)=>a.map(v=>v.div(er[i])));
 let best=null,basis=[],volumeChecks=0;comb(P.length,4,ix=>{let d=det(ix.map(i=>W[i])).abs();volumeChecks++;if(best===null||d.cmp(best)>0){best=d;basis=ix}});
 assert(basis.join(',')==='0,1,2,3','fixed original anchors');let copies=Qsum(er.slice(4)).floor()+1n,mean=q(4n*copies).add(Qsum(er.slice(4))).div(q(4n*copies+BigInt(P.length-4)));assert(mean.cmp(q(5,4))<=0,'certified bounded mean of actual repeated-label multiset');
 let A=basis.map(i=>V[i]),M0=Array.from({length:4},(_,j)=>basis.map(i=>W[i][j])),anc=basis.map(i=>P[i].x),D2=max(...anc.flatMap((a,i)=>anc.slice(i+1).map(b=>norm2(sub(a,b))))),alt2=min(...anc.map((a,j)=>affDist2(a,anc.filter((_,i)=>i!==j))));
 assert(D2.cmp(D0.pow(2))>=0&&D2.cmp(D0.pow(2).mul(16))<=0&&(under?U0.pow(2).cmp(D0.mul(h).div(2))<0:U0.pow(2).cmp(D0.mul(h).div(2))>=0)&&alt2.cmp(gamma)<0&&alt2.cmp(gamma.pow(2))>0,'physical intermediate shape');
 let PP=P.map(p=>[p.x[0].div(D0),p.x[1].div(U0)]),a2=basis.map(i=>PP[i]),tri=0,minArea=min(...a2.map((_,i)=>area2(...a2.filter((_,j)=>j!==i))));assert(minArea.cmp(q(1,4))>=0,'anisotropy regular');for(let a of anc){assert(a[2].cmp(rho.div(2))>=0);tri++}
 let checks={cramer:0,reconstruct:0,slab:0,products:0,projectionNear:0,radialIdentity:0,physicalNear:0,actualProducts:0,actualLow:0,actualHigh:0,actualNear:0,axialBound:0,transverseBound:0,mirrors:0,nearBudget:0,largeBudget:0,partPairs:0,margin:0},minRat=q(0),maxRat=q(0),assign=[];
 for(let i=0;i<P.length;i++){let a=solve(M0,W[i]);for(let v of a){assert(v.abs().cmp(1)<=0);checks.cramer++}let w=a.map((v,j)=>v.mul(er[i]).div(er[basis[j]])),dif=sub(V[i],A.reduce((s,v,j)=>add(s,scale(v,w[j])),Array(14).fill(q(0))));assert(l1(dif).cmp(er[i].mul(gamma).mul(5))<=0);checks.reconstruct++;
  let x=P[i].x,z=x[3].sub(c),budget=er[i].mul(h);assert(z.abs().cmp(er[i].mul(gamma).mul(100))<=0);checks.slab++;
  for(let [I,J]of PAIRS){assert(dLine2(PP[i],a2[I[0]],a2[I[1]]).mul(dLine2(PP[i],a2[J[0]],a2[J[1]])).cmp(er[i].mul(gamma).div(U0.pow(2)).mul(100).pow(2))<=0);checks.products++}
  let sel=0;for(let j=1;j<4;j++)if(norm2(sub(PP[i],a2[j])).cmp(norm2(sub(PP[i],a2[sel])))<0)sel=j;
  for(let [I,J]of PAIRS){assert(dLine2(x,anc[I[0]],anc[I[1]]).mul(dLine2(x,anc[J[0]],anc[J[1]])).cmp(er[i].mul(gamma).mul(100).pow(2))<=0);checks.actualProducts++}
  let selActual=sel,pairActual=null;
  if(er[i].mul(gamma).div(U0.pow(2)).cmp(q(1,100))<=0){
   let k=Array.from({length:4},(_,j)=>j).filter(j=>j!==sel).reduce((m,j)=>a2[j][0].sub(a2[sel][0]).abs().cmp(a2[m][0].sub(a2[sel][0]).abs())>0?j:m),other=[0,1,2,3].filter(j=>j!==sel&&j!==k);
   assert(a2[k][0].sub(a2[sel][0]).abs().cmp(q(1,4))>=0);
   assert(dLine2(x,anc[other[0]],anc[other[1]]).cmp(U0.pow(2).div(100))>=0);
   assert(dLine2(x,anc[sel],anc[k]).cmp(er[i].mul(gamma).div(U0).mul(1000).pow(2))<=0);checks.actualLow++;pairActual=[sel,k];
  }else{
   let ord=[0,1,2,3].sort((a,b)=>a2[a][0].cmp(a2[b][0])),I=[ord[0],ord[2]],J=[ord[1],ord[3]];
   for(let K of [I,J])assert(a2[K[1]][0].sub(a2[K[0]][0]).abs().cmp(q(1,4))>=0);
   let K=dLine2(x,anc[I[0]],anc[I[1]]).cmp(dLine2(x,anc[J[0]],anc[J[1]]))<=0?I:J;selActual=K[0];pairActual=K;
   assert(dLine2(x,anc[K[0]],anc[K[1]]).cmp(er[i].mul(gamma).mul(100))<=0);checks.actualHigh++;
  }
  if(!under){assert(norm2(sub(x,anc[selActual])).cmp(budget.mul(10000).pow(2))<=0,'actual nearest anchor distance');checks.actualNear++;}let al=anc[pairActual[0]],dl=sub(anc[pairActual[1]],al),dl2=norm2(dl),zz=sub(x,al),s2=dot(zz,dl).pow(2).div(dl2);assert(s2.cmp(er[i].mul(gamma).mul(D0).div(U0.pow(2)).mul(10000).pow(2))<=0);checks.axialBound++;assert(dLine2(x,al,anc[pairActual[1]]).cmp(er[i].mul(gamma).div(U0).mul(10000).pow(2))<=0);checks.transverseBound++;
  let aa=anc[sel],zx=sub(PP[i],a2[sel]);assert(norm2(zx).cmp(er[i].mul(gamma).div(U0.pow(2)).mul(1000).pow(2))<=0);checks.projectionNear++;
  assert(x[2].pow(2).sub(aa[2].pow(2)).eq(x[0].pow(2).sub(aa[0].pow(2)).add(x[1].pow(2).sub(aa[1].pow(2))).add(c.mul(z).mul(2)).add(z.pow(2)).neg()));checks.radialIdentity++;
  let ref=aa.slice();if(x[2].sign()<0){ref[2]=ref[2].neg();checks.mirrors++}let dist=norm2(sub(x,ref));assert(dist.cmp(budget.mul(1000).pow(2))<=0);checks.physicalNear++;maxRat=max(maxRat,dist.div(budget.pow(2)));if(budget.cmp(rho)<0)checks.nearBudget++;else checks.largeBudget++;
  let E=q(1);while(E.cmp(er[i])<0)E=E.mul(2);assign.push({sel:selActual,sig:1,E})
 }
 for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)if(assign[i].sel===assign[j].sel&&assign[i].sig===assign[j].sig&&assign[i].E.eq(assign[j].E)){assert(norm2(sub(P[i].x,P[j].x)).cmp(assign[i].E.mul(h).mul(2000).pow(2))<=0);checks.partPairs++}
 let tests=0;for(let dir of [[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1],[2,-1,3,1],[1,1,-1,1],[-1,3,0,1]]){let u=dir.map(v=>q(v,8)),score=P.map(p=>dot(u,p.x)),ss=score.slice().sort((a,b)=>a.cmp(b));for(let k=1;k<P.length;k++)if(ss[k].sub(ss[k-1]).cmp(gamma.mul(2))>=0){let b=ss[k].add(ss[k-1]).div(-2);tests++;for(let x of score){assert(x.add(b).abs().cmp(gamma)>=0);checks.margin++}}}
 return {H,fullShape:!under,uniqueLabels:P.length,originalAnchorMultiplicity:copies.toString(),basis,volumeChecks,minNormalizedTriangleDoubleAreaFloor1e6:minArea.mul(1000000).floor().toString(),D2_over_h: D2.div(h).str(),smallestAltitude2_over_gamma_floor1e6:alt2.div(gamma).mul(1000000).floor().toString(),meanFloor1e6:mean.mul(1000000).floor().toString(),maxPhysicalDistanceOverBudgetSquaredFloor1e6:maxRat.mul(1000000).floor().toString(),tests,checks};
}
let banks=[run(40),run(80),run(40,true)];console.log(JSON.stringify({banks,totals:{uniqueLabels:banks.reduce((s,b)=>s+b.uniqueLabels,0),volumeChecks:banks.reduce((s,b)=>s+b.volumeChecks,0),tests:banks.reduce((s,b)=>s+b.tests,0),...Object.fromEntries(Object.keys(banks[0].checks).map(k=>[k,banks.reduce((s,b)=>s+b.checks[k],0)]))}},null,2));