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

const circle=t=>{let L=t.pow(2);return [q(1).sub(L).div(q(1).add(L)),t.mul(2).div(q(1).add(L)),q(0)]};
const feat=p=>{let [x,y,z]=p;return [q(1),x,y,x.pow(2).sub(y.pow(2)),x.mul(y).mul(2),z,z.pow(2)]};
const pars=[q(-2),q(-1,3),q(0),q(1,2),q(3,2)],ref=pars.map(circle).concat([[q(0),q(0),q(1)],[q(0),q(0),q(-1)]]),aff=p=>q(1,3).add(p[0].div(2)).sub(p[1].div(4)),Z=ref.map((p,j)=>j<5?aff(p):q(0)),T=ref.map(feat),Qs=[solve(T,Z),solve(T,ref.map((p,j)=>Z[j].mul(p[0]))),solve(T,ref.map((p,j)=>Z[j].mul(p[1])))];
function point(p,zz,s,ext=q(0)){let a=s.mul(zz).div(2).add(ext),den=q(1).add(a.pow(2)),R=q(1).sub(a.pow(2)).div(den),z=a.mul(2).div(den);return {p,R,z,x:[...scale(p,R),z]}}
function refControls(){let nonroot=0;for(let j=0;j<23;j++){let t=q(j-11,7);if(pars.some(a=>a.eq(t)))continue;let p=circle(t),zz=aff(p),A=feat(p);assert(dot(Qs[0],A).eq(zz)&&dot(Qs[1],A).eq(zz.mul(p[0]))&&dot(Qs[2],A).eq(zz.mul(p[1]))&&p[2].eq(0));nonroot++}return {nonIsolatedMixedZeroEquatorialSamples:nonroot,interpolationDetAbs:det(T).abs().str()}}
function run(H){
 let h=p2(-H),gamma=h.pow(2),delta=h.pow(3),s=p2(-3*H/2),P=ref.map((p,j)=>point(p,Z[j],s)),orig=P.slice();
 for(let j of [0,3]){let p=circle(pars[j].add(delta.div(13))),a=delta.div(11),den=q(1).add(a.pow(2)),ca=q(1).sub(a.pow(2)).div(den),sa=a.mul(2).div(den),q0=[p[0].mul(ca),p[1].mul(ca),sa];P.push(point(q0,aff(q0),s,delta.div(17)))}
 // An actual extra equatorial site with deliberately incorrect affine lifted height.
 let p=circle(q(7,8));P.push(point(p,aff(p).add(1),s));assert(P.every(z=>norm2(z.x).eq(1)));
 let EV=orig.map(z=>ev(z.x)),V=P.map(z=>ev(z.x)),G=gram(EV),pr=V.map(v=>solve(G,EV.map(a=>dot(a,v)))),res=V.map((v,i)=>sub(v,EV.reduce((a,b,j)=>add(a,scale(b,pr[i][j])),Array(14).fill(q(0))))),er=res.map(t=>q(1).add(l1(t).div(delta))),W=pr.map((a,i)=>a.map(v=>v.div(er[i])));
 let best=null,basis=[],volumeChecks=0;comb(P.length,7,ix=>{let d=det(ix.map(i=>W[i])).abs();volumeChecks++;if(best===null||d.cmp(best)>0){best=d;basis=ix}});assert(basis.join(',')==='0,1,2,3,4,5,6','fixed actual seven anchors');let copies=Qsum(er.slice(7)).floor()+1n,mean=q(7n*copies).add(Qsum(er.slice(7))).div(q(7n*copies+BigInt(P.length-7)));assert(mean.cmp(q(8,7))<=0);
 let anc=basis.map(i=>P[i].x),maxS=null,Sidx=[];comb(7,5,ix=>{let A=Array.from({length:5},(_,j)=>ix.map(i=>j===0?q(1):anc[i][j-1])),v=det(A).abs();if(maxS===null||v.cmp(maxS)>0){maxS=v;Sidx=ix}});assert(maxS.sign());let alt=min(...Sidx.map(j=>affDist2(anc[j],Sidx.filter(i=>i!==j).map(i=>anc[i]))));assert(alt.cmp(s.pow(2).div(1000))>=0&&alt.cmp(s.pow(2).mul(1000))<=0&&alt.cmp(gamma)<0&&alt.cmp(gamma.pow(2))>0);
 let A=basis.map(i=>V[i]),M=Array.from({length:7},(_,j)=>basis.map(i=>W[i][j])),L1=x=>x[2],L2=x=>x[3].sub(s.mul(q(1,3).add(x[0].div(2)).sub(x[1].div(4)))),checks={cramer:0,reconstruct:0,anchorTiltResidual:0,pureResidual:0,circleProjectionClass:0,outerNear:0,outsideLineDistance:0,product:0,doubleFlat:0,largeBudget:0,margin:0},maxTilt=q(0);
 for(let j=0;j<5;j++){for(let L of [L1,L2]){assert(L(anc[j]).abs().cmp(s.pow(2).mul(100))<=0);checks.anchorTiltResidual++}}
 for(let i=0;i<P.length;i++){let a=solve(M,W[i]);for(let v of a){assert(v.abs().cmp(1)<=0);checks.cramer++}let w=a.map((v,j)=>v.mul(er[i]).div(er[basis[j]])),d=sub(V[i],A.reduce((s,v,j)=>add(s,scale(v,w[j])),Array(14).fill(q(0))));assert(l1(d).cmp(er[i].mul(delta).mul(8))<=0);checks.reconstruct++;
  let p=P[i],y=p.x.slice(0,3),err=er[i].mul(h);for(let f of [y[0].mul(y[2]),y[1].mul(y[2])]){assert(f.abs().cmp(er[i].mul(delta.add(s)).mul(100))<=0);checks.pureResidual++}
  let pure2=p.p[2].pow(2).mul(q(1).sub(p.p[2].pow(2)));
  // Squared proxy for the two true geometric distances: either |w| or horizontal radius.
  assert(min(p.p[2].pow(2),q(1).sub(p.p[2].pow(2))).cmp(pure2.mul(2))<=0);checks.circleProjectionClass++;
  if(err.cmp(q(1,16))>=0){checks.largeBudget++;continue}
  if(p.p[2].pow(2).cmp(q(1,2))>0){let root=[q(0),q(0),q(p.p[2].sign()),q(0)];assert(norm2(sub(p.x,root)).cmp(err.mul(1000).pow(2))<=0);checks.outerNear++;continue}
  let u=sub(anc[6],anc[5]),v=sub(p.x,anc[5]),distance2=norm2(v).sub(dot(v,u).pow(2).div(norm2(u)));assert(distance2.cmp(q(1,4))>=0);checks.outsideLineDistance++;
  for(let L of [L1,L2]){assert(L(p.x).pow(2).mul(distance2).cmp(er[i].mul(s.pow(2).add(delta)).mul(100).pow(2))<=0);checks.product++;assert(L(p.x).abs().cmp(er[i].mul(gamma).mul(1000))<=0);checks.doubleFlat++;maxTilt=max(maxTilt,L(p.x).abs().div(er[i].mul(gamma)))}
 }
 let tests=0;for(let dir of [[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1],[1,2,-3,2],[-2,1,3,1]]){let u=dir.map(x=>q(x,8)),score=P.map(p=>dot(u,p.x)),ss=score.slice().sort((a,b)=>a.cmp(b));for(let k=1;k<P.length;k++)if(ss[k].sub(ss[k-1]).cmp(gamma.mul(2))>=0){let b=ss[k].add(ss[k-1]).div(-2);tests++;for(let x of score){assert(x.add(b).abs().cmp(gamma)>=0);checks.margin++}}}
 return {H,uniqueLabels:P.length,basis,volumeChecks,anchorCopies:copies.toString(),meanFloor1e6:mean.mul(1000000).floor().toString(),maxVolumeMinAltitude2OverS2Floor1e6:alt.div(s.pow(2)).mul(1000000).floor().toString(),maxTiltResidualOverEGammaFloor1e6:maxTilt.mul(1000000).floor().toString(),tests,checks};
}
let control=refControls(),banks=[run(20),run(40)];
console.log(JSON.stringify({control,banks,totals:{uniqueLabels:banks.reduce((s,b)=>s+b.uniqueLabels,0),volumeChecks:banks.reduce((s,b)=>s+b.volumeChecks,0),tests:banks.reduce((s,b)=>s+b.tests,0),...Object.fromEntries(Object.keys(banks[0].checks).map(k=>[k,banks.reduce((s,b)=>s+b.checks[k],0)]))}},null,2));