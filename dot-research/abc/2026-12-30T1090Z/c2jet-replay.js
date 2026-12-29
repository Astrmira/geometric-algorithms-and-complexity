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
const cc=(a,b=0)=>[as(a),as(b)],cadd=(a,b)=>[a[0].add(b[0]),a[1].add(b[1])],csub=(a,b)=>[a[0].sub(b[0]),a[1].sub(b[1])],cmul=(a,b)=>[a[0].mul(b[0]).sub(a[1].mul(b[1])),a[0].mul(b[1]).add(a[1].mul(b[0]))],cscale=(a,k)=>a.map(x=>x.mul(k));
const polyMul=(a,b)=>{let c=Array.from({length:a.length+b.length-1},()=>cc(0));for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=cadd(c[i+j],cmul(a[i],b[j]));return c};
const pars=[q(-2),q(-1,3),q(0),q(1,2),q(3,2)];
const ref=pars.map(circle).concat([[q(0),q(0),q(1)],[q(0),q(0),q(-1)]]),Z=ref.map(p=>p[0].pow(2).sub(p[1].pow(2))),T=ref.map(feat);
let Q0=solve(T,Z),Qx=solve(T,ref.map((p,j)=>Z[j].mul(p[0]))),Qy=solve(T,ref.map((p,j)=>Z[j].mul(p[1])));assert(Q0.every((x,j)=>x.eq(j===3?1:0)));
function refControls(){
 // Multiply Qx+iQy by z^2 on the complex unit-circle parameter z.
 let cp=Array.from({length:6},()=>cc(0)),terms=[
 [[2,cc(1)]],[[3,cc(q(1,2))],[1,cc(q(1,2))]],
 [[3,cc(0,q(-1,2))],[1,cc(0,q(1,2))]],
 [[4,cc(q(1,2))],[0,cc(q(1,2))]],
 [[4,cc(0,q(-1,2))],[0,cc(0,q(1,2))]]
 ];
 for(let k=0;k<5;k++){let a=cc(Qx[k],Qy[k]);for(let [j,b]of terms[k])cp[j]=cadd(cp[j],cmul(a,b))}
 let desired=Array.from({length:6},()=>cc(0));desired[5]=cc(q(1,2));desired[1]=cc(q(1,2));let diff=desired.map((a,j)=>csub(a,cp[j])),product=[cc(q(1,2))];
 for(let p of ref.slice(0,5))product=polyMul(product,[cc(p[0].neg(),p[1].neg()),cc(1)]);
 for(let j=0;j<6;j++)assert(diff[j][0].eq(product[j][0])&&diff[j][1].eq(product[j][1]));
 function grad(B,p){let [x,y,z]=p;return [B[1].add(B[3].mul(x).mul(2)).add(B[4].mul(y).mul(2)),B[2].sub(B[3].mul(y).mul(2)).add(B[4].mul(x).mul(2)),B[5].add(B[6].mul(z).mul(2))]}
 let minJac=null,rankChecks=0;
 for(let j=0;j<ref.length;j++){let p=ref[j],zeta=Z[j],basis=j<5?[[p[1].neg(),p[0],q(0)],[q(0),q(0),q(1)]]:[[q(1),q(0),q(0)],[q(0),q(1),q(0)]],Ls=[q(1),p[0],p[1]],Gs=[[q(0),q(0),q(0)],[q(1),q(0),q(0)],[q(0),q(1),q(0)]],Qs=[Q0,Qx,Qy];
  let J=[[p[2],q(0),p[0]],[q(0),p[2],p[1]]].map(g=>[dot(g,basis[0]),dot(g,basis[1]),q(0)]);
  for(let k=0;k<3;k++){let v=sub(scale(Gs[k],zeta),grad(Qs[k],p));J.push([dot(v,basis[0]),dot(v,basis[1]),Ls[k]])}
  let best=q(0);comb(J.length,3,ix=>{let d=det(ix.map(i=>J[i])).abs();best=max(best,d)});assert(best.sign());minJac=minJac===null?best:min(minJac,best);rankChecks++;
 }
 return {interpolationDeterminantAbs:det(T).abs().str(),complexRootCoefficientChecks:12,rankChecks,minNonzeroJacobianMinorFloor1e6:minJac.mul(1000000).floor().toString(),referenceRows:[Q0,Qx,Qy].map(v=>v.map(x=>x.str()))}
}
function point(p,zz,s,ext=q(0)){let a=s.mul(zz).div(2).add(ext),den=q(1).add(a.pow(2)),R=q(1).sub(a.pow(2)).div(den),z=a.mul(2).div(den);return {p,R,z,x:[...scale(p,R),z]}}
function normRows(y,zeta){return [y[0].mul(y[2]),y[1].mul(y[2]),zeta.sub(dot(Q0,feat(y))),zeta.mul(y[0]).sub(dot(Qx,feat(y))),zeta.mul(y[1]).sub(dot(Qy,feat(y)))]}
function run(H){
 let h=p2(-H),gamma=h.pow(2),delta=h.pow(3),s=p2(-3*H/2),P=ref.map((p,j)=>point(p,Z[j],s)),orig=P.slice();
 for(let j of [0,3]){let p=circle(pars[j].add(delta.div(13))),zeta=p[0].pow(2).sub(p[1].pow(2));P.push(point(p,zeta,s,delta.div(17)))}
 // Pure projected equations vanish on this new equatorial direction, but a mixed row must not.
 let p=circle(q(7,8)),zz=p[0].pow(2).sub(p[1].pow(2));assert(!ref.some(r=>norm2(sub(p,r)).eq(0)));let mixed=normRows(p,zz);assert(mixed[0].eq(0)&&mixed[1].eq(0)&&mixed[2].eq(0)&&(!mixed[3].eq(0)||!mixed[4].eq(0)));P.push(point(p,zz,s));
 assert(P.every(z=>norm2(z.x).eq(1)));let EV=orig.map(z=>ev(z.x)),V=P.map(z=>ev(z.x)),G=gram(EV),pr=V.map(v=>solve(G,EV.map(a=>dot(a,v)))),res=V.map((v,i)=>sub(v,EV.reduce((a,b,j)=>add(a,scale(b,pr[i][j])),Array(14).fill(q(0))))),er=res.map(t=>q(1).add(l1(t).div(delta))),W=pr.map((a,i)=>a.map(v=>v.div(er[i])));
 let best=null,basis=[],volumeChecks=0;comb(P.length,7,ix=>{let d=det(ix.map(i=>W[i])).abs();volumeChecks++;if(best===null||d.cmp(best)>0){best=d;basis=ix}});assert(basis.join(',')==='0,1,2,3,4,5,6','fixed actual seven anchors');let copies=Qsum(er.slice(7)).floor()+1n,mean=q(7n*copies).add(Qsum(er.slice(7))).div(q(7n*copies+BigInt(P.length-7)));assert(mean.cmp(q(8,7))<=0);
 let anc=basis.map(i=>P[i].x),maxS=null,Sidx=[];comb(7,5,ix=>{let A=Array.from({length:5},(_,j)=>ix.map(i=>j===0?q(1):anc[i][j-1])),v=det(A).abs();if(maxS===null||v.cmp(maxS)>0){maxS=v;Sidx=ix}});assert(maxS.sign());let alt=min(...Sidx.map(j=>affDist2(anc[j],Sidx.filter(i=>i!==j).map(i=>anc[i]))));assert(alt.cmp(s.pow(2).div(1000))>=0&&alt.cmp(s.pow(2).mul(1000))<=0&&alt.cmp(gamma)<0&&alt.cmp(gamma.pow(2))>0,'strict intermediate affine altitude');
 let A=basis.map(i=>V[i]),M=Array.from({length:7},(_,j)=>basis.map(i=>W[i][j])),checks={cramer:0,reconstruct:0,anchorRefRows:0,actualRows:0,projectedRows:0,compactRows:0,projection:0,physicalNear:0,margin:0};let maxRat=q(0);
 for(let i=0;i<P.length;i++){let a=solve(M,W[i]);for(let v of a){assert(v.abs().cmp(1)<=0);checks.cramer++}let w=a.map((v,j)=>v.mul(er[i]).div(er[basis[j]])),d=sub(V[i],A.reduce((s,v,j)=>add(s,scale(v,w[j])),Array(14).fill(q(0))));assert(l1(d).cmp(er[i].mul(delta).mul(8))<=0);checks.reconstruct++;
  let p=P[i],y=p.x.slice(0,3),zeta=p.z.div(s),omega=q(1).div(q(1).add(zeta.abs())),lambda=zeta.mul(omega);assert(omega.eq(q(1).sub(lambda.abs())));let F=normRows(y,zeta),G=normRows(p.p,zeta);
  if(i<7){for(let f of F){assert(f.abs().cmp(s.pow(2).mul(100))<=0);checks.anchorRefRows++}}
  for(let f of F){assert(f.abs().cmp(er[i].mul(s.pow(2).add(delta.div(s))).mul(100))<=0);checks.actualRows++}
  assert(norm2(sub(y,p.p)).cmp(er[i].mul(s).mul(100).pow(2))<=0);checks.projection++;
  for(let j=0;j<5;j++){let u=j<2?F[j]:F[j].mul(omega),v=j<2?G[j]:G[j].mul(omega);assert(u.sub(v).abs().cmp(er[i].mul(s).mul(100))<=0);checks.projectedRows++;assert(v.abs().cmp(er[i].mul(h).mul(1000))<=0);checks.compactRows++}
  let dd=min(...ref.map(q0=>norm2(sub(p.x,[...q0,q(0)]))));assert(dd.cmp(er[i].mul(h).mul(1000).pow(2))<=0);checks.physicalNear++;maxRat=max(maxRat,dd.div(er[i].mul(h).pow(2)))
 }
 let tests=0;for(let dir of [[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1],[1,2,-3,2],[-2,1,3,1]]){let u=dir.map(x=>q(x,8)),score=P.map(p=>dot(u,p.x)),ss=score.slice().sort((a,b)=>a.cmp(b));for(let k=1;k<P.length;k++)if(ss[k].sub(ss[k-1]).cmp(gamma.mul(2))>=0){let b=ss[k].add(ss[k-1]).div(-2);tests++;for(let x of score){assert(x.add(b).abs().cmp(gamma)>=0);checks.margin++}}}
 return {H,uniqueLabels:P.length,basis,volumeChecks,anchorCopies:copies.toString(),meanFloor1e6:mean.mul(1000000).floor().toString(),maxVolumeMinAltitude2OverS2Floor1e6:alt.div(s.pow(2)).mul(1000000).floor().toString(),maxActualNearRatioSquaredFloor1e6:maxRat.mul(1000000).floor().toString(),tests,checks};
}
let control=refControls(),banks=[run(20),run(40)];
console.log(JSON.stringify({control,banks,totals:{uniqueLabels:banks.reduce((s,b)=>s+b.uniqueLabels,0),volumeChecks:banks.reduce((s,b)=>s+b.volumeChecks,0),tests:banks.reduce((s,b)=>s+b.tests,0),...Object.fromEntries(Object.keys(banks[0].checks).map(k=>[k,banks.reduce((s,b)=>s+b.checks[k],0)]))}},null,2));