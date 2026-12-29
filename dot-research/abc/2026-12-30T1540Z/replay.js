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


const one=q(1),zero=q(0),rho=q(4,5),c=q(3,5),kRad=c.neg().div(rho.pow(2));
const C=[[one,zero,zero],[q(3,5),q(4,5),zero],[q(-4,5),q(3,5),zero],[q(-3,5),q(-4,5),zero],[q(4,5),q(-3,5),zero]],O=[[zero,zero,one],[q(2,3),q(2,3),q(1,3)]];
assert([...C,...O].every(x=>norm2(x).eq(1)));
let centers=[...C.slice(0,3),...O],minVol=null,centerVolumes=0;comb(5,4,ix=>{let v=det(ix.map(j=>[one,...centers[j]])).abs();assert(v.sign());if(minVol===null||v.cmp(minVol)<0)minVol=v;centerVolumes++});
let pf=([x,y,z])=>[one,x,y,z,x.pow(2),x.mul(y),x.mul(z),y.pow(2),y.mul(z),z.pow(2)],ff=(y,z)=>[...pf(y),z];
function pivots(T){let rows=T.map(a=>a.slice()),piv=[],row=0;for(let col=0;col<T[0].length&&row<T.length;col++){let i=row;while(i<T.length&&!rows[i][col].sign())i++;if(i===T.length)continue;[rows[i],rows[row]]=[rows[row],rows[i]];let z=rows[row][col];rows[row]=rows[row].map(v=>v.div(z));for(let k=row+1;k<T.length;k++)if(rows[k][col].sign()){let v=rows[k][col];rows[k]=rows[k].map((a,j)=>a.sub(v.mul(rows[row][j])))}piv.push(col);row++}return piv}
const grad=(Q,p)=>{let [x,y,z]=p;return [Q[1].add(Q[4].mul(x).mul(2)).add(Q[5].mul(y)).add(Q[6].mul(z)),Q[2].add(Q[5].mul(x)).add(Q[7].mul(y).mul(2)).add(Q[8].mul(z)),Q[3].add(Q[6].mul(x)).add(Q[8].mul(y)).add(Q[9].mul(z).mul(2))]};
const hess=Q=>[[Q[4].mul(2),Q[5],Q[6]],[Q[5],Q[7].mul(2),Q[8]],[Q[6],Q[8],Q[9].mul(2)]];
const matquad=(A,u,v)=>Qsum(u.map((x,j)=>x.mul(dot(A[j],v))));
const basisQ=j=>Array.from({length:10},(_,i)=>i===j?one:zero),tan=p=>[p[1].mul(-2),p[0].mul(2),zero];
const der1=p=>Array.from({length:10},(_,j)=>dot(grad(basisQ(j),p),tan(p)));
const der2=p=>Array.from({length:10},(_,j)=>dot(grad(basisQ(j),p),scale(p,q(-2))).add(matquad(hess(basisQ(j)),tan(p),tan(p)).div(2)));
const P1=Array.from({length:10},(_,j)=>({6:one,8:q(-1)}[j]||zero)),P2=Array.from({length:10},(_,j)=>({3:q(-1),6:one,9:one}[j]||zero)),refs=[[...P1,zero],[...P2,one],[...P1,one],[...P2,zero]];
assert([...C,...O].every(p=>dot(pf(p),P1).eq(0)&&dot(pf(p),P2).eq(0)));
let circleControls=0,minCircle=null;for(let j=-40;j<=40;j++){let t=q(j,19),d=one.add(t.pow(2)),p=[one.sub(t.pow(2)).div(d),t.mul(2).div(d),zero],a=grad(P1,p)[2].abs(),b=grad(P2,p)[2].abs(),m=max(a,b);assert(m.sign());if(minCircle===null||m.cmp(minCircle)<0)minCircle=m;circleControls++}
function point(p,z,s,ext=zero){let alpha=s.mul(z).div(rho.mul(2)).add(ext),den=one.add(alpha.pow(2)),ca=one.sub(alpha.pow(2)).div(den),sa=alpha.mul(2).div(den),r=rho.mul(ca).sub(c.mul(sa)),C0=c.mul(ca).add(rho.mul(sa));return [...scale(p,r),C0]}
function spin(p,t){let den=one.add(t.pow(2)),ca=one.sub(t.pow(2)).div(den),sa=t.mul(2).div(den);return [p[0].mul(ca).sub(p[1].mul(sa)),p[0].mul(sa).add(p[1].mul(ca)),p[2]]}
function tilt(p,t){let den=one.add(t.pow(2)),ca=one.sub(t.pow(2)).div(den),sa=t.mul(2).div(den);return [p[0].mul(ca).sub(p[2].mul(sa)),p[1],p[0].mul(sa).add(p[2].mul(ca))]}
const yOf=x=>x.slice(0,3).map(v=>v.div(rho)),zOf=x=>x[3].sub(c);
function run(H,kind){
 let h=p2(-H),gamma=h.pow(2),delta=h.pow(3),s=h.div(2),t=p2(-H/2),PR,RefRows,ZZ,circleIx,repCount,choices;
 if(kind==="distinct"){PR=[...C,...O].map((p,j)=>tilt(p,t.mul(j+1).div(17))),RefRows=[...C,...O].map(pf);ZZ=[0,-3,2,-1,4,1,-2].map(v=>q(v));circleIx=[0,1,2,3,4];repCount=7}
 if(kind==="single"){PR=[...C.slice(0,4),...O,spin(C[0],t)];RefRows=[...C.slice(0,4),...O].map(pf).concat([der1(C[0])]);ZZ=[0,-3,2,-1,4,1,-2].map(v=>q(v));circleIx=[0,1,2,3,6];repCount=6}
 if(kind==="two"){let u=p2(-3*H/4);PR=[...centers,spin(C[0],t),spin(C[1],u)];RefRows=centers.map(pf).concat([der1(C[0]),der1(C[1])]);ZZ=[0,0,2,-1,4,1,-2].map(v=>q(v));circleIx=[0,1,2,5,6];repCount=5;choices=[t,u]}
 if(kind==="adaptive"){let u=p2(-H/4),v=u.add(h.pow(3));PR=[...centers,spin(C[0],u),spin(C[0],v)];RefRows=centers.map(pf).concat([der1(C[0]),der2(C[0])]);ZZ=[0,-3,2,-1,4,0,0].map(v=>q(v));circleIx=[0,1,2,5,6];repCount=5}
 let pv=pivots(RefRows);assert(pv.length===7&&RefRows.every(r=>dot(r,P1).eq(0)&&dot(r,P2).eq(0)));
 let P=PR.map((p,j)=>point(p,ZZ[j],s)),orig=P.slice();for(let j of [1,3])P.push(point(tilt(PR[j],h.pow(8).mul(23)),ZZ[j],s,h.pow(8).mul(17)));assert(P.every(x=>norm2(x).eq(1)));
 let TT=orig.map(x=>ff(yOf(x),zOf(x))),HH=TT.slice(0,repCount),theta=null,planeAligned=null;
 if(kind==="single")HH.push(scale(sub(TT[6],TT[0]),one.div(t)));
 if(kind==="two")HH.push(scale(sub(TT[5],TT[0]),one.div(choices[0])),scale(sub(TT[6],TT[1]),one.div(choices[1])));
 if(kind==="adaptive"){
  let cluster=[0,5,6],a0,a1,a2,dist=null;comb(3,2,ix=>{let d0=norm2(sub(orig[cluster[ix[0]]],orig[cluster[ix[1]]]));if(dist===null||d0.cmp(dist)>0){dist=d0;a0=cluster[ix[0]];a1=cluster[ix[1]];a2=cluster.find(j=>j!==a0&&j!==a1)}});
  let d=sub(orig[a1],orig[a0]),r=l1(d),rel=sub(orig[a2],orig[a0]),lam=dot(rel,d).div(norm2(d)),w=sub(rel,scale(d,lam)),geom=lam.mul(one.sub(lam)).mul(r.pow(2)),D=max(l1(w),geom);assert(dot(w,d).eq(0)&&D.sign());
  theta=geom.div(D);assert(theta.sign()&&d[2].eq(0)&&d[3].eq(0)&&w[2].eq(0)&&w[3].eq(0));planeAligned=true;
  HH=[TT[a0],...TT.slice(1,5),scale(sub(TT[a1],TT[a0]),one.div(r)),scale(sub(sub(TT[a2],scale(TT[a0],one.sub(lam))),scale(TT[a1],lam)),one.div(D))];
 }
 let M0=HH.map(r=>pv.map(j=>r[j])),rows=refs.map(Q=>{let cs=solve(M0,HH.map(v=>dot(v,Q).neg())),rr=Q.slice();for(let j=0;j<7;j++){assert(cs[j].abs().cmp(q(1000))<=0);rr[pv[j]]=rr[pv[j]].add(cs[j])}assert(TT.every(v=>dot(v,rr).eq(0)));return rr});
 let minorChecks=0,minActual=null;for(let i of circleIx){
  let p=PR[i],y=yOf(orig[i]),r=dot(y,p).mul(rho),az=orig[i][3],dyZ=scale(p,az.neg().div(r.mul(rho))),ew=[zero,zero,one],dyA=scale(sub(ew,scale(p,p[2])),r.div(rho)),J=rows.map(Q=>[dot(grad(Q,y),dyA),dot(grad(Q,y),dyZ).add(Q[10])]),m=max(det([J[0],J[1]]).abs(),det([J[2],J[3]]).abs());assert(m.sign());if(minActual===null||m.cmp(minActual)<0)minActual=m;minorChecks++;
 }
 let EV=orig.map(ev),V=P.map(ev),GG=gram(EV),pr=V.map(v=>solve(GG,EV.map(a=>dot(a,v)))),res=V.map((v,i)=>sub(v,EV.reduce((w,b,j)=>add(w,scale(b,pr[i][j])),Array(14).fill(zero)))),er=res.map(t=>one.add(l1(t).div(delta))),W=pr.map((u,i)=>u.map(v=>v.div(er[i])));
 let basis=[],best=null,volumeChecks=0;comb(P.length,7,ix=>{let dd=det(ix.map(i=>W[i])).abs();volumeChecks++;if(best===null||dd.cmp(best)>0){best=dd;basis=ix}});assert(basis.join(',')==='0,1,2,3,4,5,6');
 let AV=basis.map(i=>V[i]),M=Array.from({length:7},(_,j)=>basis.map(i=>W[i][j])),checks={cramer:0,recon:0,actualExactRows:0,physicalRows:0,margin:0};
 for(let i=0;i<P.length;i++){let u=solve(M,W[i]);for(let v of u){assert(v.abs().cmp(1)<=0);checks.cramer++}let ww=u.map((v,j)=>v.mul(er[i]).div(er[basis[j]])),dif=sub(V[i],AV.reduce((w,v,j)=>add(w,scale(v,ww[j])),Array(14).fill(zero)));assert(l1(dif).cmp(er[i].mul(delta).mul(8))<=0);checks.recon++;
  for(let Q of rows){let val=dot(Q,ff(yOf(P[i]),zOf(P[i])));if(i<7){assert(val.eq(0));checks.actualExactRows++}assert(val.abs().cmp(er[i].mul(delta).mul(100000))<=0);checks.physicalRows++}
 }
 let tests=0;for(let d0 of [[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1],[1,2,0,2],[-2,1,3,1]]){let u=d0.map(v=>q(v,8)),score=P.map(p=>dot(u,p)),ss=score.slice().sort((a,b)=>a.cmp(b));for(let j=1;j<P.length;j++)if(ss[j].sub(ss[j-1]).cmp(gamma.mul(2))>=0){let off=ss[j].add(ss[j-1]).div(-2);tests++;for(let x of score){assert(x.add(off).abs().cmp(gamma)>=0);checks.margin++}}}
 return {H,kind,referenceRank:pv.length,thetaFloor1e6:theta?theta.mul(1000000).floor().toString():null,planeAligned,minorChecks,minActualCircleMinorFloor1e6:minActual.mul(1000000).floor().toString(),points:P.length,volumeChecks,tests,checks}
}
let banks=["distinct","single","two","adaptive"].map(k=>run(20,k));banks.push(run(40,"adaptive"));
console.log(JSON.stringify({centerVolumes,minVolume:minVol.str(),circleControls,minCircleMinor:minCircle.str(),banks,totals:{points:banks.reduce((s,b)=>s+b.points,0),minorChecks:banks.reduce((s,b)=>s+b.minorChecks,0),volumeChecks:banks.reduce((s,b)=>s+b.volumeChecks,0),tests:banks.reduce((s,b)=>s+b.tests,0),...Object.fromEntries(Object.keys(banks[0].checks).map(k=>[k,banks.reduce((s,b)=>s+b.checks[k],0)]))}},null,2));