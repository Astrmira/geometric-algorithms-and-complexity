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


const rho=q(4,5),c=q(3,5),a=q(3,5),rC=q(4,5),kap=c.mul(a).div(rho),w0=rho.mul(a),coefK=a.neg().div(rho.pow(3).mul(2));
function pRef(t){let d=q(1).add(t.pow(2));return [rC.mul(q(1).sub(t.pow(2))).div(d),rC.mul(2).mul(t).div(d),a]}
let pars=[q(-3),q(-2),q(-1,3),q(1,4),q(1,2),q(3),q(0)],R=pars.map(pRef);
function ff(y,z){let [x,b,w]=y;return [q(1),x,b,w,x.pow(2),x.mul(b),x.mul(w),b.pow(2),b.mul(w),w.pow(2),z,z.mul(x),z.mul(b),z.mul(w)]}
const ref1=Array.from({length:14},(_,j)=>({1:q(-1).div(rC),4:q(1).div(rC.pow(2)),10:q(1),11:q(-1).div(rC)}[j]||q(0))),ref2=Array.from({length:14},(_,j)=>({5:q(-1).div(rC.pow(2)),12:q(1).div(rC)}[j]||q(0))),refs=[ref1,ref2];
function pivots(T){let rows=T.map(a=>a.slice()),piv=[],row=0;for(let col=0;col<T[0].length&&row<T.length;col++){let i=row;while(i<T.length&&!rows[i][col].sign())i++;if(i===T.length)continue;[rows[i],rows[row]]=[rows[row],rows[i]];let z=rows[row][col];rows[row]=rows[row].map(v=>v.div(z));for(let k=row+1;k<T.length;k++)if(rows[k][col].sign()){let v=rows[k][col];rows[k]=rows[k].map((a,j)=>a.sub(v.mul(rows[row][j])))}piv.push(col);row++}return piv}
let Z=R.map((p,j)=>p[0].div(rC).add(j===6?q(1):q(0))),T=R.map((p,j)=>ff(p,Z[j])),piv=pivots(T);assert(piv.length===6);assert(T.every(r=>refs.every(a=>dot(a,r).eq(0))));
const Gs=[[q(1),q(0),q(0),q(0)],[q(0),q(1).div(rC),q(0),q(0)],[q(0),q(0),q(1).div(rC),q(0)]],gv=(G,y)=>dot(G,[q(1),...y]);
let gi=Gs.findIndex(G=>pivots(T.map((r,j)=>[...r,coefK.mul(Z[j].pow(2)).mul(gv(G,R[j]))])).length===7);assert(gi>=0);let G=Gs[gi];
let aug=T.map((r,j)=>[...r,coefK.mul(Z[j].pow(2)).mul(gv(G,R[j]))]),piv2=pivots(aug);assert(piv2.length===7);
function point(p,zz,s,ext=q(0)){
 let alpha=s.mul(zz).div(rho.mul(2)).add(ext),den=q(1).add(alpha.pow(2)),ca=q(1).sub(alpha.pow(2)).div(den),sa=alpha.mul(2).div(den),RR=rho.mul(ca).sub(c.mul(sa)),C=c.mul(ca).add(rho.mul(sa));
 return [...scale(p,RR),C]
}
const yOf=x=>x.slice(0,3).map(v=>v.div(rho)),zOf=x=>x[3].sub(c),tilt=x=>x[2].sub(w0).add(kap.mul(zOf(x))),cone=x=>x[2].pow(2).sub(a.pow(2).mul(q(1).sub(x[3].pow(2))));
function Hessian(row,b,s){
 let y=[rC,q(0),a],rp=c.neg().div(rho),rpp=q(-1).div(rho.pow(3)),yt=[q(0),rC.mul(2),q(0)],yz=scale(y,rp.div(rho)),ytt=[rC.mul(-4),q(0),q(0)],ytz=scale(yt,rp.div(rho)),yzz=scale(y,rpp.div(rho)),Q=row.slice(0,10),l=row.slice(11,14),L=row[10].add(dot(l,y)),[x,yy,w]=y;
 let g=[Q[1].add(Q[4].mul(x).mul(2)).add(Q[5].mul(yy)).add(Q[6].mul(w)),Q[2].add(Q[5].mul(x)).add(Q[7].mul(yy).mul(2)).add(Q[8].mul(w)),Q[3].add(Q[6].mul(x)).add(Q[8].mul(yy)).add(Q[9].mul(w).mul(2))],H=[[Q[4].mul(2),Q[5],Q[6]],[Q[5],Q[7].mul(2),Q[8]],[Q[6],Q[8],Q[9].mul(2)]],quad=(a,b)=>Qsum(a.map((v,j)=>v.mul(dot(H[j],b))));
 let gt=s.mul(dot(g,yt)),gz=s.mul(dot(g,yz)).add(L),htt=s.mul(dot(g,ytt).add(quad(yt,yt))),htz=s.mul(dot(g,ytz).add(quad(yt,yz))).add(dot(l,yt)),hzz=s.mul(dot(g,yzz).add(quad(yz,yz))).add(dot(l,yz).mul(2)).add(b.mul(coefK).mul(2).mul(gv(G,y)));
 return {gt,gz,htt,htz,hzz,det:htt.mul(hzz).sub(htz.pow(2))}
}
function run(H,constant){
 let h=p2(-H),gamma=h.pow(2),delta=h.pow(3),s=h.div(2),ZZ=constant?R.map((p,j)=>q(2,3).add(j===6?q(1):q(0))):Z;
 const jitter=[-5,2,6,-1,3,-4,4].map(v=>s.pow(2).mul(v).div(17));
 let P=R.map((p,j)=>point(p,ZZ[j],s,jitter[j])),orig=P.slice(),Base=P.slice();
 for(let j of [0,3]) {let p=pRef(pars[j].add(delta.div(17))),beta=delta.mul(17),den=q(1).add(beta.pow(2)),ca=q(1).sub(beta.pow(2)).div(den),sa=beta.mul(2).div(den),rNew=rC.mul(ca).sub(a.mul(sa)),aNew=a.mul(ca).add(rC.mul(sa)),pp=[p[0].mul(rNew).div(rC),p[1].mul(rNew).div(rC),aNew];P.push(point(pp,ZZ[j],s,jitter[j].add(delta.mul(12))));Base.push(point(p,ZZ[j],s,jitter[j].add(delta.mul(12))))}
 assert(P.every(x=>norm2(x).eq(1)));let z0=zOf(orig[0]),ze=zOf(orig[6]),sec=orig[6][2].sub(orig[0][2]).div(ze.sub(z0)),slab=x=>x[2].sub(orig[0][2]).sub(sec.mul(zOf(x).sub(z0))),rows=[],hs=null,Csl=q(10000);
 if(!constant){
  let TT=orig.map(x=>{let y=yOf(x),z=zOf(x);return {old:ff(y,z.div(s)),extra:tilt(x).mul(gv(G,y)).div(s.pow(2))}}),M=TT.map(r=>[...piv.map(j=>r.old[j]),r.extra]);
  assert(det(M).sign());
  rows=refs.map(ref=>{let cs=solve(M,TT.map(r=>dot(r.old,ref).neg())),rr=ref.slice();for(let j=0;j<6;j++){assert(cs[j].abs().cmp(s.mul(1000))<=0);rr[piv[j]]=rr[piv[j]].add(cs[j])}let b=cs[6].div(s);assert(b.abs().cmp(q(1000))<=0);assert(TT.every(r=>dot(r.old,rr).add(cs[6].mul(r.extra)).eq(0)));return {rr,b}});
  hs=Hessian(rows[1].rr,rows[1].b,s);
  assert(hs.det.cmp(q(-1))<0&&max(hs.gt.abs(),hs.gz.abs()).cmp(s.mul(1000))<=0&&hs.htt.abs().cmp(s.mul(1000))<=0);
 } else {assert(sec.abs().cmp(q(5))<0);assert(ze.sub(z0).abs().cmp(s.div(2))>0);assert(orig.every(x=>slab(x).abs().cmp(Csl.mul(s.pow(3)))<=0))}
 let EV=orig.map(ev),V=P.map(ev),Gr=gram(EV),pr=V.map(v=>solve(Gr,EV.map(a=>dot(a,v)))),res=V.map((v,i)=>sub(v,EV.reduce((w,b,j)=>add(w,scale(b,pr[i][j])),Array(14).fill(q(0))))),er=res.map(t=>q(1).add(l1(t).div(delta))),W=pr.map((u,i)=>u.map(v=>v.div(er[i])));
 let basis=[],best=null,volumeChecks=0;comb(P.length,7,ix=>{let d=det(ix.map(i=>W[i])).abs();volumeChecks++;if(best===null||d.cmp(best)>0){best=d;basis=ix}});assert(basis.join(',')==='0,1,2,3,4,5,6');
 let copies=Qsum(er.slice(7)).floor()+1n,mean=q(7n*copies).add(Qsum(er.slice(7))).div(q(7n*copies+BigInt(P.length-7)));assert(mean.cmp(q(8,7))<=0);
 let AV=basis.map(i=>V[i]),M=Array.from({length:7},(_,j)=>basis.map(i=>W[i][j])),checks={cramer:0,recon:0,actualExactRows:0,physicalRows:0,coneZeros:0,physicalCone:0,nonzeroCone:0,baselineGap:0,slabAnchor:0,physicalSlab:0,margin:0};
 for(let i=0;i<P.length;i++){let u=solve(M,W[i]);for(let v of u){assert(v.abs().cmp(1)<=0);checks.cramer++}let ww=u.map((v,j)=>v.mul(er[i]).div(er[basis[j]])),dif=sub(V[i],AV.reduce((w,v,j)=>add(w,scale(v,ww[j])),Array(14).fill(q(0))));assert(l1(dif).cmp(er[i].mul(delta).mul(8))<=0);checks.recon++;
  if(i<7){assert(cone(P[i]).eq(0));checks.coneZeros++;}
  assert(cone(P[i]).abs().cmp(er[i].mul(delta).mul(1000))<=0);checks.physicalCone++;if(i>=7){assert(cone(P[i]).sign()!==0);checks.nonzeroCone++}assert(zOf(P[i]).eq(zOf(Base[i]))&&cone(Base[i]).eq(0)&&l1(sub(P[i],Base[i])).cmp(er[i].mul(delta).mul(1000))<=0);checks.baselineGap++;
  let y=yOf(P[i]),z=zOf(P[i]);for(let {rr,b} of rows){let f=dot(rr,ff(y,z.div(s))).mul(s).add(b.mul(tilt(P[i])).mul(gv(G,y)));if(i<7){assert(f.eq(0));checks.actualExactRows++}assert(f.abs().cmp(er[i].mul(delta).mul(10000))<=0);checks.physicalRows++}
  if(constant){if(i<7){assert(slab(P[i]).abs().cmp(Csl.mul(s.pow(3)))<=0);checks.slabAnchor++}assert(slab(P[i]).abs().cmp(er[i].mul(delta).mul(10000))<=0);checks.physicalSlab++}
 }
 let tests=0;for(let d of [[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1],[1,2,0,2],[-2,1,3,1]]){let u=d.map(v=>q(v,8)),score=P.map(p=>dot(u,p)),ss=score.slice().sort((a,b)=>a.cmp(b));for(let j=1;j<P.length;j++)if(ss[j].sub(ss[j-1]).cmp(gamma.mul(2))>=0){let off=ss[j].add(ss[j-1]).div(-2);tests++;for(let x of score){assert(x.add(off).abs().cmp(gamma)>=0);checks.margin++}}}
 return {H,constant,points:P.length,basis,volumeChecks,anchorCopies:copies.toString(),meanFloor1e6:mean.mul(1000000).floor().toString(),physicalCorrectionCoefficientsFloor1e6:rows.map(r=>r.b.mul(1000000).floor().toString()),HessianDetFloor1e6:hs?hs.det.mul(1000000).floor().toString():null,slabMaxOverS3Floor1e6:constant?max(...orig.map(x=>slab(x).abs())).div(s.pow(3)).mul(1000000).floor().toString():null,tests,checks}
}
let banks=[run(20,false),run(40,false),run(20,true),run(40,true)];console.log(JSON.stringify({referenceRankOld:piv.length,referenceRankAugmented:piv2.length,newGIndex:gi,piv2,banks,totals:{points:banks.reduce((s,b)=>s+b.points,0),volumeChecks:banks.reduce((s,b)=>s+b.volumeChecks,0),tests:banks.reduce((s,b)=>s+b.tests,0),...Object.fromEntries(Object.keys(banks[0].checks).map(k=>[k,banks.reduce((s,b)=>s+b.checks[k],0)]))}},null,2));