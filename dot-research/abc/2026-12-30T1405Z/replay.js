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


function example(c,rho,extraOnly=false){
const one=q(1),zero=q(0);
function sphere(u,v){let d=one.add(u.pow(2)).add(v.pow(2));return [u.mul(2).div(d),v.mul(2).div(d),one.sub(u.pow(2)).sub(v.pow(2)).div(d)]}
let pars=[[q(0),q(0)],[q(1,3),q(1,2)],[q(-1),q(1,4)],[q(2,3),q(-4,5)],[q(3,2),q(2,3)],[q(-2,3),q(-5,4)]],R=pars.map(([u,v])=>sphere(u,v));assert(R.every(x=>norm2(x).eq(1)));
let minVol=null,centerVolumes=0;comb(6,4,ix=>{let v=det(ix.map(j=>[one,...R[j]])).abs();assert(v.sign());if(minVol===null||v.cmp(minVol)<0)minVol=v;centerVolumes++});
let pf=([x,y,z])=>[one,x,y,z,x.pow(2),x.mul(y),x.mul(z),y.pow(2),y.mul(z),z.pow(2)],pf9=x=>pf(x).slice(0,9);
function pivots(T){let rows=T.map(a=>a.slice()),piv=[],row=0;for(let col=0;col<T[0].length&&row<T.length;col++){let i=row;while(i<T.length&&!rows[i][col].sign())i++;if(i===T.length)continue;[rows[i],rows[row]]=[rows[row],rows[i]];let z=rows[row][col];rows[row]=rows[row].map(v=>v.div(z));for(let k=row+1;k<T.length;k++)if(rows[k][col].sign()){let v=rows[k][col];rows[k]=rows[k].map((a,j)=>a.sub(v.mul(rows[row][j])))}piv.push(col);row++}return piv}
const grad=(Q,p)=>{let [x,y,z]=p;return [Q[1].add(Q[4].mul(x).mul(2)).add(Q[5].mul(y)).add(Q[6].mul(z)),Q[2].add(Q[5].mul(x)).add(Q[7].mul(y).mul(2)).add(Q[8].mul(z)),Q[3].add(Q[6].mul(x)).add(Q[8].mul(y)).add((Q[9]||zero).mul(z).mul(2))]};
const cross=(u,v)=>[u[1].mul(v[2]).sub(u[2].mul(v[1])),u[2].mul(v[0]).sub(u[0].mul(v[2])),u[0].mul(v[1]).sub(u[1].mul(v[0]))];
const plane=ix=>{let p=R[ix[0]],n=cross(sub(R[ix[1]],p),sub(R[ix[2]],p));assert(norm2(n).sign());return [dot(n,p).neg(),...n]};
function prod(U,V){return [U[0].mul(V[0]),U[0].mul(V[1]).add(U[1].mul(V[0])),U[0].mul(V[2]).add(U[2].mul(V[0])),U[0].mul(V[3]).add(U[3].mul(V[0])),U[1].mul(V[1]),U[1].mul(V[2]).add(U[2].mul(V[1])),U[1].mul(V[3]).add(U[3].mul(V[1])),U[2].mul(V[2]),U[2].mul(V[3]).add(U[3].mul(V[2])),U[3].mul(V[3])]}
let products=[];comb(6,3,ix=>{if(!ix.includes(0))return;let jx=Array.from({length:6},(_,i)=>i).filter(i=>!ix.includes(i));products.push(prod(plane(ix),plane(jx)))});
assert(products.length===10&&products.every(Q=>R.every(p=>dot(Q,pf(p)).eq(0))));
let tangentChecks=0,tangentMax=[];
for(let p of R){let m=zero;comb(products.length,2,ix=>{let v=det([p,grad(products[ix[0]],p),grad(products[ix[1]],p)]).abs();if(v.cmp(m)>0)m=v;tangentChecks++});assert(m.sign());tangentMax.push(m.str())}
let base=R.map(pf9),der=Array.from({length:9},(_,j)=>grad(Array.from({length:9},(_,i)=>i===j?one:zero),R[0])[0].mul(2)),Herm=[...base,der],pv=pivots(Herm);assert(pivots(base).length===6&&pv.length===7);
let free=Array.from({length:9},(_,j)=>j).filter(j=>!pv.includes(j)),A0=Herm.map(r=>pv.map(j=>r[j])),refs=free.map(j=>{let cs=solve(A0,Herm.map(r=>r[j].neg())),Q=Array(9).fill(zero);Q[j]=one;for(let k=0;k<7;k++)Q[pv[k]]=cs[k];assert(Herm.every(r=>dot(r,Q).eq(0)));return Q});
if(!grad(refs[0],R[0])[1].sign())refs.reverse();assert(grad(refs[0],R[0])[1].sign());assert(refs.every(Q=>grad(Q,R[0])[0].eq(0)));
const dzRad=Q=>grad(Q,R[0])[2].mul(c.neg()).div(rho.pow(2)),detYZ=(Q1,Q2,B)=>grad(Q1,R[0])[1].mul(dzRad(Q2).add(B)).sub(grad(Q2,R[0])[1].mul(dzRad(Q1)));
let B=q(1);if(!detYZ(...refs,B).sign())B=q(2);let targetDet=detYZ(...refs,B),withoutHeight=detYZ(...refs,zero);assert(targetDet.sign());if(!c.sign())assert(withoutHeight.eq(0));
function point(p,z,s,ext=zero){let alpha=s.mul(z).div(rho.mul(2)).add(ext),den=one.add(alpha.pow(2)),ca=one.sub(alpha.pow(2)).div(den),sa=alpha.mul(2).div(den),r=rho.mul(ca).sub(c.mul(sa)),C=c.mul(ca).add(rho.mul(sa));return [...scale(p,r),C]}
function spin(p,t){let den=one.add(t.pow(2)),ca=one.sub(t.pow(2)).div(den),sa=t.mul(2).div(den);return [p[0].mul(ca).sub(p[1].mul(sa)),p[0].mul(sa).add(p[1].mul(ca)),p[2]]}
const yOf=x=>x.slice(0,3).map(v=>v.div(rho)),zOf=x=>x[3].sub(c);
function run(H,far){
 let h=p2(-H),gamma=h.pow(2),delta=h.pow(3),s=h.div(2),t=far?p2(-H/2):h.div(2),PR=[...R,sphere(t,zero)],ZZ=[0,-3,2,-1,4,1,3].map(v=>q(v)),P=PR.map((p,j)=>point(p,ZZ[j],s)),orig=P.slice();
 for(let j of [1,4])P.push(point(spin(PR[j],delta.mul(23)),ZZ[j],s,delta.mul(17)));
 assert(P.every(x=>norm2(x).eq(1)));
 let rows=[],actualD=null;
 if(far){
  let TT=orig.map(x=>pf9(yOf(x))),DD=sub(TT[6],TT[0]).map(v=>v.div(t)),M0=[...TT.slice(0,6),DD].map(r=>pv.map(j=>r[j])),zDiff=zOf(orig[6]).sub(zOf(orig[0])).div(t);
  rows=refs.map((ref,k)=>{let bz=k===0?zero:B,rhs=orig.slice(0,6).map((x,i)=>dot(TT[i],ref).add(bz.mul(zOf(x))).neg());rhs.push(dot(DD,ref).add(bz.mul(zDiff)).neg());let cs=solve(M0,rhs),Q=ref.slice();for(let j=0;j<7;j++){assert(cs[j].abs().cmp(t.mul(10000))<=0);Q[pv[j]]=Q[pv[j]].add(cs[j])}assert(orig.every((x,i)=>dot(TT[i],Q).add(bz.mul(zOf(x))).eq(0)));return {Q,bz}});
  actualD=detYZ(rows[0].Q,rows[1].Q,B);assert(actualD.abs().cmp(targetDet.abs().div(2))>=0);
 }
 let EV=orig.map(ev),V=P.map(ev),GG=gram(EV),pr=V.map(v=>solve(GG,EV.map(a=>dot(a,v)))),res=V.map((v,i)=>sub(v,EV.reduce((w,b,j)=>add(w,scale(b,pr[i][j])),Array(14).fill(zero)))),er=res.map(t=>one.add(l1(t).div(delta))),W=pr.map((u,i)=>u.map(v=>v.div(er[i])));
 let basis=[],best=null,volumeChecks=0;comb(P.length,7,ix=>{let dd=det(ix.map(i=>W[i])).abs();volumeChecks++;if(best===null||dd.cmp(best)>0){best=dd;basis=ix}});assert(basis.join(',')==='0,1,2,3,4,5,6');
 let copies=Qsum(er.slice(7)).floor()+1n,mean=q(7n*copies).add(Qsum(er.slice(7))).div(q(7n*copies+BigInt(P.length-7)));assert(mean.cmp(q(8,7))<=0);
 let AV=basis.map(i=>V[i]),M=Array.from({length:7},(_,j)=>basis.map(i=>W[i][j])),checks={cramer:0,recon:0,actualExactRows:0,physicalRows:0,nearProductAnchor:0,nearProductPhysical:0,margin:0};
 for(let i=0;i<P.length;i++){let u=solve(M,W[i]);for(let v of u){assert(v.abs().cmp(1)<=0);checks.cramer++}let ww=u.map((v,j)=>v.mul(er[i]).div(er[basis[j]])),dif=sub(V[i],AV.reduce((w,v,j)=>add(w,scale(v,ww[j])),Array(14).fill(zero)));assert(l1(dif).cmp(er[i].mul(delta).mul(8))<=0);checks.recon++;
  if(far){for(let {Q,bz} of rows){let val=dot(Q,pf9(yOf(P[i]))).add(bz.mul(zOf(P[i])));if(i<7){assert(val.eq(0));checks.actualExactRows++}assert(val.abs().cmp(er[i].mul(delta).mul(100000))<=0);checks.physicalRows++}}
  else {for(let Q of products){let val=dot(Q,pf(yOf(P[i])));if(i<7){assert(val.abs().cmp(h.mul(1000))<=0);checks.nearProductAnchor++}assert(val.abs().cmp(er[i].mul(h).mul(10000))<=0);checks.nearProductPhysical++}}
 }
 let tests=0;for(let d0 of [[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1],[1,2,0,2],[-2,1,3,1]]){let u=d0.map(v=>q(v,8)),score=P.map(p=>dot(u,p)),ss=score.slice().sort((a,b)=>a.cmp(b));for(let j=1;j<P.length;j++)if(ss[j].sub(ss[j-1]).cmp(gamma.mul(2))>=0){let off=ss[j].add(ss[j-1]).div(-2);tests++;for(let x of score){assert(x.add(off).abs().cmp(gamma)>=0);checks.margin++}}}
 return {H,far,tOverH:t.div(h).str(),points:P.length,basis,volumeChecks,anchorCopies:copies.toString(),meanFloor1e6:mean.mul(1000000).floor().toString(),actualJYZFloor1e6:actualD?actualD.mul(1000000).floor().toString():null,tests,checks}
}
let banks=extraOnly?[run(20,true)]:[run(20,false),run(40,false),run(20,true),run(40,true)];return {centerVolumes,minVolume:minVol.str(),productRows:products.length,tangentChecks,tangentMax,referencePureRank:pivots(base).length,HermiteRank:pv.length,HermitePivots:pv,physicalHeightCoefficient:B.str(),referenceJYZ:targetDet.str(),referenceJYZWithoutHeight:withoutHeight.str(),banks,totals:{points:banks.reduce((s,b)=>s+b.points,0),volumeChecks:banks.reduce((s,b)=>s+b.volumeChecks,0),tests:banks.reduce((s,b)=>s+b.tests,0),...Object.fromEntries(Object.keys(banks[0].checks).map(k=>[k,banks.reduce((s,b)=>s+b.checks[k],0)]))}};
}
console.log(JSON.stringify({shifted:example(q(3,5),q(4,5)),equatorial:example(q(0),q(1),true)},null,2));