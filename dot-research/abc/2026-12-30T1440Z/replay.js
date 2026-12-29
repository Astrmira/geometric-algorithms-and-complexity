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


const one=q(1),zero=q(0),rho=q(4,5),c=q(3,5),kRad=c.neg().div(rho.pow(2)),kRad2=q(-1).div(rho.pow(4)),bZ=q(3,2);
function sphere(u,v){let d=one.add(u.pow(2)).add(v.pow(2));return [u.mul(2).div(d),v.mul(2).div(d),one.sub(u.pow(2)).sub(v.pow(2)).div(d)]}
let pars=[[q(0),q(0)],[q(1,3),q(1,2)],[q(-1),q(1,4)],[q(2,3),q(-4,5)],[q(3,2),q(2,3)]],R=pars.map(([u,v])=>sphere(u,v));assert(R.every(x=>norm2(x).eq(1)));
let minVol=null,centerVolumes=0;comb(5,4,ix=>{let v=det(ix.map(j=>[one,...R[j]])).abs();assert(v.sign());if(minVol===null||v.cmp(minVol)<0)minVol=v;centerVolumes++});
let pf=([x,y,z])=>[one,x,y,z,x.pow(2),x.mul(y),x.mul(z),y.pow(2),y.mul(z)],ff=(y,z)=>[...pf(y),z,...scale(y,z)];
function pivots(T){let rows=T.map(a=>a.slice()),piv=[],row=0;for(let col=0;col<T[0].length&&row<T.length;col++){let i=row;while(i<T.length&&!rows[i][col].sign())i++;if(i===T.length)continue;[rows[i],rows[row]]=[rows[row],rows[i]];let z=rows[row][col];rows[row]=rows[row].map(v=>v.div(z));for(let k=row+1;k<T.length;k++)if(rows[k][col].sign()){let v=rows[k][col];rows[k]=rows[k].map((a,j)=>a.sub(v.mul(rows[row][j])))}piv.push(col);row++}return piv}
const grad=(Q,p)=>{let [x,y,z]=p;return [Q[1].add(Q[4].mul(x).mul(2)).add(Q[5].mul(y)).add(Q[6].mul(z)),Q[2].add(Q[5].mul(x)).add(Q[7].mul(y).mul(2)).add(Q[8].mul(z)),Q[3].add(Q[6].mul(x)).add(Q[8].mul(y))]};
const cross=(u,v)=>[u[1].mul(v[2]).sub(u[2].mul(v[1])),u[2].mul(v[0]).sub(u[0].mul(v[2])),u[0].mul(v[1]).sub(u[1].mul(v[0]))];
const hess=Q=>[[Q[4].mul(2),Q[5],Q[6]],[Q[5],Q[7].mul(2),Q[8]],[Q[6],Q[8],zero]];
const matquad=(A,u,v)=>Qsum(u.map((x,j)=>x.mul(dot(A[j],v))));
let tanFar=[q(2),zero,zero],tanMix0=[zero,one,zero],tanMix1=[R[1][1].neg(),R[1][0],zero];
const der=(p,t)=>Array.from({length:9},(_,j)=>dot(grad(Array.from({length:9},(_,i)=>i===j?one:zero),p),t));
const dz=(row,p)=>dot(grad(row.slice(0,9),p),scale(p,kRad)).add(row[9]).add(dot(row.slice(10,13),p));
const minor=(row1,row2,p,t)=>dot(grad(row1.slice(0,9),p),t).mul(dz(row2,p)).sub(dot(grad(row2.slice(0,9),p),t).mul(dz(row1,p)));
function physicalJet(row){
 let Q=row.slice(0,9),B=row[9],L=row.slice(10,13),p=R[0],e1=[one,zero,zero],e2=[zero,one,zero],e3=scale(p,kRad),D=[e1,e2,e3],D2=[[scale(p,q(-1)),[zero,zero,zero],scale(e1,kRad)],[[zero,zero,zero],scale(p,q(-1)),scale(e2,kRad)],[scale(e1,kRad),scale(e2,kRad),scale(p,kRad2)]],g=grad(Q,p),J=D.map(v=>dot(g,v)),HH=D.map((u,i)=>D.map((v,j)=>matquad(hess(Q),u,v).add(dot(g,D2[i][j]))));J[2]=J[2].add(B).add(dot(L,p));for(let i=0;i<3;i++){HH[i][2]=HH[i][2].add(dot(L,D[i]));HH[2][i]=HH[2][i].add(dot(L,D[i]))}return {J,H:HH}
}
function reduced(rows){
 let f=physicalJet(rows[0]),g=physicalJet(rows[1]),idx=[0,2],yp=idx.map(i=>f.J[i].neg().div(f.J[1]));
 let ypp=(i,j)=>f.H[idx[i]][idx[j]].add(f.H[idx[i]][1].mul(yp[j])).add(f.H[1][idx[j]].mul(yp[i])).add(f.H[1][1].mul(yp[i]).mul(yp[j])).neg().div(f.J[1]);
 let J=idx.map((k,i)=>g.J[k].add(g.J[1].mul(yp[i]))),HH=Array.from({length:2},(_,i)=>Array.from({length:2},(_,j)=>g.H[idx[i]][idx[j]].add(g.H[idx[i]][1].mul(yp[j])).add(g.H[1][idx[j]].mul(yp[i])).add(g.H[1][1].mul(yp[i]).mul(yp[j])).add(g.J[1].mul(ypp(i,j)))));
 return {J,H:HH,det:det(HH),fY:f.J[1]}
}
function reference(triple){
 let base=R.map(pf),pure=[...base,der(R[0],tanFar)],purePiv=pivots(pure);assert(pivots(base).length===5&&purePiv.length===6);
 let free=[...Array(9).keys()].filter(j=>!purePiv.includes(j)),M=pure.map(r=>purePiv.map(j=>r[j])),K=free.map(j=>{let cs=solve(M,pure.map(r=>r[j].neg())),Q=Array(9).fill(zero);Q[j]=one;for(let k=0;k<6;k++)Q[purePiv[k]]=cs[k];assert(pure.every(r=>dot(r,Q).eq(0)));return Q});
 let pm=triple?R[0]:R[1],tM=triple?tanMix0:tanMix1,dyM=add(tM,scale(pm,kRad.mul(bZ))),full=[...R.map(p=>ff(p,zero)),[...der(R[0],tanFar),zero,zero,zero,zero],[...der(pm,dyM),bZ,...scale(pm,bZ)]],pv=[...purePiv,9];assert(pivots(full).length===7&&det(full.map(r=>pv.map(j=>r[j]))).sign());
 const lift=(Q,L=[zero,zero,zero])=>[...Q,dot(grad(Q,pm),dyM).neg().div(bZ).sub(dot(L,pm)),...L];
 let refRows=[],jinfo=null,Q1=K.find(Q=>grad(Q,R[0])[1].sign());assert(Q1);
 if(triple){refRows=[lift(Q1),[...Array(9).fill(zero),zero,one,zero,zero]];let r=reduced(refRows);assert(r.J.every(v=>v.eq(0))&&r.det.eq(q(-1)));jinfo={refDet:r.det.str()}}
 else{
  let Q2=K.find(Q=>Q!==Q1),row1=lift(Q1),row2=null,m0=null;
  for(let v of [zero,one,q(2)]){let L=scale(sub(R[0],pm),v),cand=lift(Q2,L),m=minor(row1,cand,R[0],[zero,one,zero]);if(m.sign()){row2=cand;m0=m;break}}
  assert(row2);let vv=null;comb(3,2,ix=>{let d=det([pm,grad(K[ix[0]],pm),grad(K[ix[1]],pm)]);if(!vv&&d.sign())vv={rows:ix.map(i=>lift(K[i])),d}});
  assert(vv);refRows=[row1,row2,...vv.rows];jinfo={refMinor0:m0.str(),refTangentMinor1:vv.d.str()};
 }
 assert(refRows.every(Q=>full.every(v=>dot(v,Q).eq(0))));return {refRows,pv,jinfo}
}
function point(p,z,s,ext=zero){let alpha=s.mul(z).div(rho.mul(2)).add(ext),den=one.add(alpha.pow(2)),ca=one.sub(alpha.pow(2)).div(den),sa=alpha.mul(2).div(den),r=rho.mul(ca).sub(c.mul(sa)),C=c.mul(ca).add(rho.mul(sa));return [...scale(p,r),C]}
function spin(p,t){let den=one.add(t.pow(2)),ca=one.sub(t.pow(2)).div(den),sa=t.mul(2).div(den);return [p[0].mul(ca).sub(p[1].mul(sa)),p[0].mul(sa).add(p[1].mul(ca)),p[2]]}
const yOf=x=>x.slice(0,3).map(v=>v.div(rho)),zOf=x=>x[3].sub(c);
function run(H,triple){
 let ref=reference(triple),h=p2(-H),gamma=h.pow(2),delta=h.pow(3),s=h.div(2),tA=p2(-H/2),tB=h.div(2),rep2=triple?0:1,PR=[...R,sphere(tA,zero),triple?sphere(zero,tB):spin(R[1],tB)],ZZ=[0,0,2,-1,4,1,3].map(v=>q(v)),P=PR.map((p,j)=>point(p,ZZ[j],s)),orig=P.slice();
 for(let j of [2,4])P.push(point(spin(PR[j],delta.mul(23)),ZZ[j],s,delta.mul(17)));assert(P.every(x=>norm2(x).eq(1)));
 let TT=orig.map(x=>ff(yOf(x),zOf(x))),D1=sub(TT[5],TT[0]).map(v=>v.div(tA)),D2=sub(TT[6],TT[rep2]).map(v=>v.div(h)),HH=[...TT.slice(0,5),D1,D2],M0=HH.map(r=>ref.pv.map(j=>r[j]));
 let rows=ref.refRows.map(Q=>{let cs=solve(M0,HH.map(v=>dot(v,Q).neg())),rr=Q.slice();for(let j=0;j<7;j++){assert(cs[j].abs().cmp(tA.mul(100000))<=0);rr[ref.pv[j]]=rr[ref.pv[j]].add(cs[j])}assert(TT.every(v=>dot(v,rr).eq(0)));return rr});
 let ji;if(triple){let r=reduced(rows);assert(r.fY.sign()&&r.det.cmp(q(-1,2))<0);ji={ref:ref.jinfo,actualDetFloor1e6:r.det.mul(1000000).floor().toString(),actualFirstDerivativeYFloor1e6:r.fY.mul(1000000).floor().toString(),actualGradientFloor1e6:l1(r.J).mul(1000000).floor().toString()}}
 else {let m0=minor(rows[0],rows[1],R[0],[zero,one,zero]),m1=det([R[1],grad(rows[2].slice(0,9),R[1]),grad(rows[3].slice(0,9),R[1])]);assert(m0.sign()&&m1.sign());ji={ref:ref.jinfo,actualMinor0Floor1e6:m0.mul(1000000).floor().toString(),actualMinor1Floor1e6:m1.mul(1000000).floor().toString()}}
 let EV=orig.map(ev),V=P.map(ev),GG=gram(EV),pr=V.map(v=>solve(GG,EV.map(a=>dot(a,v)))),res=V.map((v,i)=>sub(v,EV.reduce((w,b,j)=>add(w,scale(b,pr[i][j])),Array(14).fill(zero)))),er=res.map(t=>one.add(l1(t).div(delta))),W=pr.map((u,i)=>u.map(v=>v.div(er[i])));
 let basis=[],best=null,volumeChecks=0;comb(P.length,7,ix=>{let dd=det(ix.map(i=>W[i])).abs();volumeChecks++;if(best===null||dd.cmp(best)>0){best=dd;basis=ix}});assert(basis.join(',')==='0,1,2,3,4,5,6');
 let copies=Qsum(er.slice(7)).floor()+1n,mean=q(7n*copies).add(Qsum(er.slice(7))).div(q(7n*copies+BigInt(P.length-7)));assert(mean.cmp(q(8,7))<=0);
 let AV=basis.map(i=>V[i]),M=Array.from({length:7},(_,j)=>basis.map(i=>W[i][j])),checks={cramer:0,recon:0,actualExactRows:0,physicalRows:0,margin:0};
 for(let i=0;i<P.length;i++){let u=solve(M,W[i]);for(let v of u){assert(v.abs().cmp(1)<=0);checks.cramer++}let ww=u.map((v,j)=>v.mul(er[i]).div(er[basis[j]])),dif=sub(V[i],AV.reduce((w,v,j)=>add(w,scale(v,ww[j])),Array(14).fill(zero)));assert(l1(dif).cmp(er[i].mul(delta).mul(8))<=0);checks.recon++;
  for(let Q of rows){let val=dot(Q,ff(yOf(P[i]),zOf(P[i])));if(i<7){assert(val.eq(0));checks.actualExactRows++}assert(val.abs().cmp(er[i].mul(delta).mul(100000))<=0);checks.physicalRows++}
 }
 let tests=0;for(let d0 of [[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1],[1,2,0,2],[-2,1,3,1]]){let u=d0.map(v=>q(v,8)),score=P.map(p=>dot(u,p)),ss=score.slice().sort((a,b)=>a.cmp(b));for(let j=1;j<P.length;j++)if(ss[j].sub(ss[j-1]).cmp(gamma.mul(2))>=0){let off=ss[j].add(ss[j-1]).div(-2);tests++;for(let x of score){assert(x.add(off).abs().cmp(gamma)>=0);checks.margin++}}}
 return {H,triple,tAOverH:tA.div(h).str(),tBOverH:tB.div(h).str(),mixedHeightOverHFloor1e6:zOf(orig[6]).sub(zOf(orig[rep2])).div(h).mul(1000000).floor().toString(),points:P.length,volumeChecks,anchorCopies:copies.toString(),meanFloor1e6:mean.mul(1000000).floor().toString(),jinfo:ji,tests,checks}
}
let banks=[run(20,false),run(40,false),run(20,true),run(40,true)];console.log(JSON.stringify({centerVolumes,minVolume:minVol.str(),referenceRanks:{values:5,pureTangent:6,mixedHermite:7},banks,totals:{points:banks.reduce((s,b)=>s+b.points,0),volumeChecks:banks.reduce((s,b)=>s+b.volumeChecks,0),tests:banks.reduce((s,b)=>s+b.tests,0),...Object.fromEntries(Object.keys(banks[0].checks).map(k=>[k,banks.reduce((s,b)=>s+b.checks[k],0)]))}},null,2));