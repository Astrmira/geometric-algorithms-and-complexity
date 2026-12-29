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


const rho=q(4,5),c=q(3,5),b=q(12,25),d=q(3,5),lambda=q(15,41),one=q(1),zero=q(0);
let z1=q(-16,25),z2=lambda.pow(2).mul(2).div(one.add(lambda.pow(2))).sub(z1);
const R=[[zero,zero,one],[q(4,5),zero,d],[q(-4,5),zero,d],[b,lambda.mul(one.sub(z1)),z1],[b,lambda.mul(one.sub(z2)),z2],[b,q(16,25),d],[b,q(-16,25),d]];
assert(R.every(p=>norm2(p).eq(1)));assert(new Set(R.map(p=>p.map(v=>v.str()).join(','))).size===7);
const pf=y=>{let [x,Y,z]=y;return [one,x,Y,z,x.pow(2),x.mul(Y),x.mul(z),Y.pow(2),Y.mul(z),z.pow(2)]};
const Q1=Array.from({length:10},(_,j)=>({2:b.neg(),5:one}[j]||zero)),Q2=Array.from({length:10},(_,j)=>({0:lambda.mul(d),2:d.neg(),3:lambda.mul(one.add(d)).neg(),8:one,9:lambda}[j]||zero)),refs=[Q1,Q2];
assert(R.every(p=>refs.every(v=>dot(pf(p),v).eq(0))));
function pivots(T){let rows=T.map(a=>a.slice()),piv=[],row=0;for(let col=0;col<T[0].length&&row<T.length;col++){let i=row;while(i<T.length&&!rows[i][col].sign())i++;if(i===T.length)continue;[rows[i],rows[row]]=[rows[row],rows[i]];let z=rows[row][col];rows[row]=rows[row].map(v=>v.div(z));for(let k=row+1;k<T.length;k++)if(rows[k][col].sign()){let v=rows[k][col];rows[k]=rows[k].map((a,j)=>a.sub(v.mul(rows[row][j])))}piv.push(col);row++}return piv}
let T=R.map(pf),piv=pivots(T);assert(piv.length===7);let fiveChecks=0,fourDetChecks=0;
comb(7,5,ix=>{let ok=false;comb(5,4,jj=>{fourDetChecks++;if(det(jj.map(j=>[one,...R[ix[j]]])).sign())ok=true});assert(ok);fiveChecks++});
let basisSplitChecks=0;
for(let i=0;i<7;i++){let others=R.map((p,j)=>({v:sub(p,R[i]),j})).filter(r=>r.j!==i),found=false;comb(6,3,ix=>{let jx=Array.from({length:6},(_,j)=>j).filter(j=>!ix.includes(j)),dv=det(ix.map(j=>others[j].v)).mul(det(jx.map(j=>others[j].v)));if(dv.sign())found=true;basisSplitChecks++});assert(found)}
const grad=(Q,p)=>{let [x,y,z]=p;return [Q[1].add(Q[4].mul(x).mul(2)).add(Q[5].mul(y)).add(Q[6].mul(z)),Q[2].add(Q[5].mul(x)).add(Q[7].mul(y).mul(2)).add(Q[8].mul(z)),Q[3].add(Q[6].mul(x)).add(Q[8].mul(y)).add(Q[9].mul(z).mul(2))]};
let jac=R.map(p=>det([p,grad(Q1,p),grad(Q2,p)]));assert(!jac[0].sign()&&jac.slice(1).every(v=>v.sign()));
function jet(Q){let g=grad(Q,R[0]);return {x:g[0],y:g[1],xx:Q[4].mul(2).sub(g[2]),yy:Q[7].mul(2).sub(g[2]),xy:Q[5]}}
function eliminateDerivatives(qq){let f=jet(qq[0]),g=jet(qq[1]),up=f.x.neg().div(f.y),upp=f.xx.add(f.xy.mul(up).mul(2)).add(f.yy.mul(up.pow(2))).neg().div(f.y);return {uprime:up,gprime:g.x.add(g.y.mul(up)),gsecond:g.xx.add(g.xy.mul(up).mul(2)).add(g.yy.mul(up.pow(2))).add(g.y.mul(upp))}}
let refJet=eliminateDerivatives(refs);assert(refJet.gprime.eq(0)&&refJet.gsecond.eq(lambda.mul(one.sub(d)).neg()));
function point(p,zz,s,ext=zero){let alpha=s.mul(zz).div(rho.mul(2)).add(ext),den=one.add(alpha.pow(2)),ca=one.sub(alpha.pow(2)).div(den),sa=alpha.mul(2).div(den),r=rho.mul(ca).sub(c.mul(sa)),C=c.mul(ca).add(rho.mul(sa));return [...scale(p,r),C]}
function rotateXY(p,t){let den=one.add(t.pow(2)),ca=one.sub(t.pow(2)).div(den),sa=t.mul(2).div(den);return [p[0].mul(ca).sub(p[1].mul(sa)),p[0].mul(sa).add(p[1].mul(ca)),p[2]]}
const yOf=x=>x.slice(0,3).map(v=>v.div(rho)),zOf=x=>x[3].sub(c);
function run(H){
 let h=p2(-H),gamma=h.pow(2),delta=h.pow(3),s=h.div(2),drift=p2(-H/2),Rmov=R.map((p,j)=>rotateXY(p,drift.mul(j).div(17))),Z=[0,-3,2,-1,4,1,-2].map(v=>q(v)),jit=[0,2,-3,8,-4,2,1].map(v=>s.pow(2).mul(v).div(19)),P=Rmov.map((p,j)=>point(p,Z[j],s,jit[j])),orig=P.slice();
 for(let j of [1,4])P.push(point(rotateXY(Rmov[j],delta.mul(23)),Z[j],s,jit[j].add(delta.mul(17))));
 assert(P.every(x=>norm2(x).eq(1)));
 let moveChecks=0,minFiveVolume=null;comb(7,5,ix=>{let best=zero;comb(5,4,jj=>{let d=det(jj.map(j=>[one,...Rmov[ix[j]]])).abs();if(d.cmp(best)>0)best=d});assert(best.sign());if(minFiveVolume===null||best.cmp(minFiveVolume)<0)minFiveVolume=best;moveChecks++});assert(minFiveVolume.cmp(q(1,100000))>=0);let TT=orig.map(x=>pf(yOf(x))),M0=TT.map(r=>piv.map(j=>r[j])),rows=refs.map(ref=>{let cs=solve(M0,TT.map(r=>dot(r,ref).neg())),rr=ref.slice();for(let j=0;j<7;j++){assert(cs[j].abs().cmp(drift.mul(1000))<=0);rr[piv[j]]=rr[piv[j]].add(cs[j])}assert(TT.every(r=>dot(r,rr).eq(0)));return rr});
 let js=eliminateDerivatives(rows);assert(jet(rows[0]).y.abs().cmp(b.div(2))>=0&&js.gsecond.abs().cmp(refJet.gsecond.abs().div(2))>=0&&js.gprime.abs().cmp(drift.mul(1000))<=0&&js.gprime.abs().cmp(drift.div(10000))>=0);
 let EV=orig.map(ev),V=P.map(ev),Gr=gram(EV),pr=V.map(v=>solve(Gr,EV.map(a=>dot(a,v)))),res=V.map((v,i)=>sub(v,EV.reduce((w,b,j)=>add(w,scale(b,pr[i][j])),Array(14).fill(zero)))),er=res.map(t=>one.add(l1(t).div(delta))),W=pr.map((u,i)=>u.map(v=>v.div(er[i])));
 let basis=[],best=null,volumeChecks=0;comb(P.length,7,ix=>{let dd=det(ix.map(i=>W[i])).abs();volumeChecks++;if(best===null||dd.cmp(best)>0){best=dd;basis=ix}});assert(basis.join(',')==='0,1,2,3,4,5,6');
 let copies=Qsum(er.slice(7)).floor()+1n,mean=q(7n*copies).add(Qsum(er.slice(7))).div(q(7n*copies+BigInt(P.length-7)));assert(mean.cmp(q(8,7))<=0);
 let AV=basis.map(i=>V[i]),M=Array.from({length:7},(_,j)=>basis.map(i=>W[i][j])),checks={cramer:0,recon:0,actualExactRows:0,physicalRows:0,margin:0};
 for(let i=0;i<P.length;i++){let u=solve(M,W[i]);for(let v of u){assert(v.abs().cmp(1)<=0);checks.cramer++}let ww=u.map((v,j)=>v.mul(er[i]).div(er[basis[j]])),dif=sub(V[i],AV.reduce((w,v,j)=>add(w,scale(v,ww[j])),Array(14).fill(zero)));assert(l1(dif).cmp(er[i].mul(delta).mul(8))<=0);checks.recon++;
  for(let rr of rows){let val=dot(rr,pf(yOf(P[i])));if(i<7){assert(val.eq(0));checks.actualExactRows++}assert(val.abs().cmp(er[i].mul(delta).mul(1000))<=0);checks.physicalRows++}
 }
 let tests=0;for(let d0 of [[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1],[1,2,0,2],[-2,1,3,1]]){let u=d0.map(v=>q(v,8)),score=P.map(p=>dot(u,p)),ss=score.slice().sort((a,b)=>a.cmp(b));for(let j=1;j<P.length;j++)if(ss[j].sub(ss[j-1]).cmp(gamma.mul(2))>=0){let off=ss[j].add(ss[j-1]).div(-2);tests++;for(let x of score){assert(x.add(off).abs().cmp(gamma)>=0);checks.margin++}}}
 // Separate exact local branching control for the fixed reference restrictions at true physical height.
 let t=h.mul(4),den=one.add(t.pow(2)),r=[c.mul(2).mul(t).div(den),zero,rho,c.mul(one.sub(t.pow(2))).div(den)];assert(norm2(r).eq(1)&&refs.every(Q=>dot(Q,pf(yOf(r))).eq(0)));assert(r[0].cmp(h)>0&&r[0].cmp(h.mul(5))<=0);
 let w=gamma.div(10),denw=one.add(w.pow(2)),cw=one.sub(w.pow(2)).div(denw),sw=w.mul(2).div(denw),p=[r[0].mul(cw).add(r[2].mul(sw)),zero,r[2].mul(cw).sub(r[0].mul(sw)),r[3]];
 assert(norm2(p).eq(1)&&p[3].eq(r[3])&&dot(Q1,pf(yOf(p))).eq(0));let rv=dot(Q2,pf(yOf(p)));assert(rv.sign()&&rv.abs().cmp(delta.mul(100))<=0&&l1(sub(p,r)).cmp(gamma)<=0);
 return {H,moveChecks,minFiveVolumeFloor1e6:minFiveVolume.mul(1000000).floor().toString(),points:P.length,basis,volumeChecks,anchorCopies:copies.toString(),meanFloor1e6:mean.mul(1000000).floor().toString(),driftOverH:drift.div(h).str(),actualEliminationFirstOverDriftFloor1e6:js.gprime.div(drift).mul(1000000).floor().toString(),actualEliminationFirstOverHFloor1e6:js.gprime.div(h).mul(1000000).floor().toString(),actualEliminationSecondFloor1e6:js.gsecond.mul(1000000).floor().toString(),localBranchRootRadiusOverHFloor1e6:r[0].div(h).mul(1000000).floor().toString(),localBranchPerturbedResidualOverH3Floor1e6:rv.abs().div(delta).mul(1000000).floor().toString(),tests,checks}
}
let banks=[run(20),run(40)];console.log(JSON.stringify({referencePureRank:piv.length,piv,fiveChecks,fourDetChecks,basisSplitChecks,tangentRankDeterminants:jac.map(x=>x.str()),referenceEliminationSecond:refJet.gsecond.str(),banks,totals:{points:banks.reduce((s,b)=>s+b.points,0),volumeChecks:banks.reduce((s,b)=>s+b.volumeChecks,0),tests:banks.reduce((s,b)=>s+b.tests,0),...Object.fromEntries(Object.keys(banks[0].checks).map(k=>[k,banks.reduce((s,b)=>s+b.checks[k],0)]))}},null,2));