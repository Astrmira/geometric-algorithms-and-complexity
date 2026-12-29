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


const one=q(1),zero=q(0),rho=q(4,5),c=q(3,5),kRad=c.neg().div(rho.pow(2)),kRad2=q(-1).div(rho.pow(4));
const C=[[one,zero,zero],[q(3,5),q(4,5),zero],[q(-4,5),q(3,5),zero],[q(-3,5),q(-4,5),zero],[q(4,5),q(-3,5),zero]];
let pf=([x,y,z])=>[one,x,y,z,x.pow(2),x.mul(y),x.mul(z),y.pow(2),y.mul(z),z.pow(2)],ff=(y,z)=>[...pf(y),z,...scale(y,z),z.pow(2)];
function pivots(T){let rows=T.map(a=>a.slice()),piv=[],row=0;for(let col=0;col<T[0].length&&row<T.length;col++){let i=row;while(i<T.length&&!rows[i][col].sign())i++;if(i===T.length)continue;[rows[i],rows[row]]=[rows[row],rows[i]];let z=rows[row][col];rows[row]=rows[row].map(v=>v.div(z));for(let k=row+1;k<T.length;k++)if(rows[k][col].sign()){let v=rows[k][col];rows[k]=rows[k].map((a,j)=>a.sub(v.mul(rows[row][j])))}piv.push(col);row++}return piv}
const rank=T=>pivots(T).length;
const grad=(Q,p)=>{let [x,y,z]=p;return [Q[1].add(Q[4].mul(x).mul(2)).add(Q[5].mul(y)).add(Q[6].mul(z)),Q[2].add(Q[5].mul(x)).add(Q[7].mul(y).mul(2)).add(Q[8].mul(z)),Q[3].add(Q[6].mul(x)).add(Q[8].mul(y)).add(Q[9].mul(z).mul(2))]};
const hess=Q=>[[Q[4].mul(2),Q[5],Q[6]],[Q[5],Q[7].mul(2),Q[8]],[Q[6],Q[8],Q[9].mul(2)]],matquad=(A,u,v)=>Qsum(u.map((x,j)=>x.mul(dot(A[j],v))));
const basisQ=j=>Array.from({length:10},(_,i)=>i===j?one:zero),tan=p=>[p[1].neg(),p[0],zero],up=[zero,zero,one],der=(p,d)=>Array.from({length:10},(_,j)=>dot(grad(basisQ(j),p),d));
function prod(A,B){return [A[0].mul(B[0]),A[0].mul(B[1]).add(A[1].mul(B[0])),A[0].mul(B[2]).add(A[2].mul(B[0])),A[0].mul(B[3]).add(A[3].mul(B[0])),A[1].mul(B[1]),A[1].mul(B[2]).add(A[2].mul(B[1])),A[1].mul(B[3]).add(A[3].mul(B[1])),A[2].mul(B[2]),A[2].mul(B[3]).add(A[3].mul(B[2])),A[3].mul(B[3])]}
const U=[zero,zero,zero,one],Z4=Array(4).fill(zero),Z5=Array(5).fill(zero),Z10=Array(10).fill(zero),rowM=M=>[...prod(U,M),...Z5],rowL=L=>[...Z10,...L],E_M=p=>[one,...p,...Z5],E_L=p=>[...Z4,one,...p,zero],J_M=p=>[zero,...tan(p),...Z5],J_L=p=>[...Z4,zero,...tan(p),zero];
function physJet(row,p,z,y){
 let Q=row.slice(0,10),B=row[10],L=row.slice(11,14),bb=row[14],r=rho.mul(dot(p,y)),k1=c.add(z).neg().div(r.mul(rho)),k2=q(-1).div(r.pow(3).mul(rho)),R0=r.div(rho),tt=tan(p),e2=up,D=[scale(tt,R0),scale(e2,R0),scale(p,k1)],D2=[[scale(p,R0.neg()),[zero,zero,zero],scale(tt,k1)],[[zero,zero,zero],scale(p,R0.neg()),scale(e2,k1)],[scale(tt,k1),scale(e2,k1),scale(p,k2)]],G=grad(Q,y),J=D.map(v=>dot(G,v)),HH=D.map((v,i)=>D.map((w,j)=>matquad(hess(Q),v,w).add(dot(G,D2[i][j]))));
 for(let i=0;i<3;i++){J[i]=J[i].add(z.mul(dot(L,D[i])));for(let j=0;j<3;j++)HH[i][j]=HH[i][j].add(z.mul(dot(L,D2[i][j])))}
 J[2]=J[2].add(B).add(dot(L,y)).add(bb.mul(z).mul(2));for(let i=0;i<3;i++){HH[i][2]=HH[i][2].add(dot(L,D[i]));HH[2][i]=HH[2][i].add(dot(L,D[i]))}HH[2][2]=HH[2][2].add(bb.mul(2));return {J,H:HH}
}
function reduced(rows,p,z,y,elim){
 let f=physJet(rows[0],p,z,y),g=physJet(rows[1],p,z,y),idx=elim===1?[0,2]:[0,1],wp=idx.map(i=>f.J[i].neg().div(f.J[elim]));
 let wpp=(i,j)=>f.H[idx[i]][idx[j]].add(f.H[idx[i]][elim].mul(wp[j])).add(f.H[elim][idx[j]].mul(wp[i])).add(f.H[elim][elim].mul(wp[i]).mul(wp[j])).neg().div(f.J[elim]);
 let J=idx.map((k,i)=>g.J[k].add(g.J[elim].mul(wp[i]))),HH=Array.from({length:2},(_,i)=>Array.from({length:2},(_,j)=>g.H[idx[i]][idx[j]].add(g.H[idx[i]][elim].mul(wp[j])).add(g.H[elim][idx[j]].mul(wp[i])).add(g.H[elim][elim].mul(wp[i]).mul(wp[j])).add(g.J[elim].mul(wpp(i,j)))));
 return {J,H:HH,det:det(HH),fE:f.J[elim]}
}
function point(p,z,s,ext=zero){let alpha=s.mul(z).div(rho.mul(2)).add(ext),den=one.add(alpha.pow(2)),ca=one.sub(alpha.pow(2)).div(den),sa=alpha.mul(2).div(den),r=rho.mul(ca).sub(c.mul(sa)),C0=c.mul(ca).add(rho.mul(sa));return [...scale(p,r),C0]}
function upr(p,t){let den=one.add(t.pow(2)),ca=one.sub(t.pow(2)).div(den),sa=t.mul(2).div(den);return [p[0].mul(ca),p[1].mul(ca),sa]}
function spin(p,t){let den=one.add(t.pow(2)),ca=one.sub(t.pow(2)).div(den),sa=t.mul(2).div(den);return [p[0].mul(ca).sub(p[1].mul(sa)),p[0].mul(sa).add(p[1].mul(ca)),p[2]]}
function tilt(p,t){let den=one.add(t.pow(2)),ca=one.sub(t.pow(2)).div(den),sa=t.mul(2).div(den);return [p[0].mul(ca).sub(p[2].mul(sa)),p[1],p[0].mul(sa).add(p[2].mul(ca))]}
const yOf=x=>x.slice(0,3).map(v=>v.div(rho)),zOf=x=>x[3].sub(c);
function run(H,kind){
 let h=p2(-H),gamma=h.pow(2),delta=h.pow(3),s=h.div(2),t=p2(-H/2),u=p2(-H/4),p0=C[0],p1=C[1],PR=[...C],ZZ=[0,0,2,-1,4,1,-2].map(v=>q(v)),refRows=[],S=[],L0=[],limits=[],mode=[],fref=[];
 const dU=p=>[...der(p,up),...Z5],dZ=p=>[...der(p,scale(p,kRad)),one,...p,zero],mixDer=p=>[...Array.from({length:10},(_,j)=>matquad(hess(basisQ(j)),up,tan(p))),...Z5],ch=[q(-2),q(2),one,zero],G0=[zero,zero,one,zero],G1=[zero,p1[1].neg(),p1[0],zero],U1=[q(-3,5),one,zero,zero],U0=[q(-1),one,zero,zero],Lconst=[one,zero,zero,zero,zero],Mconst=[one,zero,zero,zero];
 const asL=M=>[...M,zero];
 if(kind==="MM"){PR.push(upr(p0,t.div(2)),upr(p1,t.div(2)));S=[E_M(p0),E_M(p1)];limits=[dU(p0),dU(p1)];refRows=[rowL(Lconst),rowM(ch)];mode=[{i:0,elim:2,indices:[0,1]},{i:1,elim:2,indices:[0,1]}]}
 if(kind==="LL"){PR.push(p0,p1);ZZ[5]=one;ZZ[6]=q(-2);S=[E_L(p0),E_L(p1)];limits=[dZ(p0),dZ(p1)];refRows=[rowM(Mconst),rowL(asL(ch))];mode=[{i:0,elim:1,indices:[0,1]},{i:1,elim:1,indices:[0,1]}]}
 if(kind==="ML"){PR.push(upr(p0,t.div(2)),p1);S=[E_M(p0),E_L(p1)];limits=[dU(p0),dZ(p1)];refRows=[rowL(asL(U1)),rowM(G0),rowM(U0),rowL(asL(G1))];mode=[{i:0,elim:2,indices:[0,1]},{i:1,elim:1,indices:[2,3]}]}
 if(kind==="rankzero"){PR.push(upr(p0,t.div(2)),p0);S=[E_M(p0),E_L(p0)];limits=[dU(p0),dZ(p0)];mode=[]}
 if(kind==="mixedHessianObstruction"){t=p2(-3*H/4);let pm=spin(p0,u);PR.push(upr(p0,t.div(2)),upr(pm,t.div(2)));ZZ=Array(7).fill(zero);S=[E_M(p0),J_M(p0)];limits=[dU(p0),mixDer(p0).map(v=>v.mul(2))];mode=[]}
 let base=C.map(p=>ff(p,zero)),H0=[...base,...limits],pv=pivots(H0);assert(rank(base)===5&&pv.length===7);
 let exceptionRanks=[0,1].map(i=>rank([...S,E_M(C[i]),E_L(C[i])])-rank(S));
 let Jadds=[0,1].map(i=>{let J=kind==="LL"||(kind==="ML"&&i===1)?J_L(C[i]):J_M(C[i]);let D=[...S,E_M(C[i]),E_L(C[i])];return rank([...D,J])-rank(D)});
 if(mode.length)for(let d of mode){assert(exceptionRanks[d.i]===1&&Jadds[d.i]===1);let rr=mode.length?d.indices.map(j=>refRows[j]):[],r=reduced(rr,C[d.i],zero,C[d.i],d.elim);assert(r.det.sign());fref.push(r.det)}
 if(kind==="rankzero")assert(exceptionRanks[0]===0);
 if(kind==="mixedHessianObstruction")assert(exceptionRanks[0]===1&&Jadds[0]===0);
 assert(refRows.every(Q=>H0.every(r=>dot(r,Q).eq(0))));
 let P=PR.map((p,j)=>point(p,ZZ[j],s)),orig=P.slice();for(let j of [2,3])P.push(point(tilt(PR[j],h.pow(6).mul(23)),ZZ[j],s,h.pow(6).mul(17)));assert(P.every(x=>norm2(x).eq(1)));
 let TT=orig.map(x=>ff(yOf(x),zOf(x))),HH=TT.slice(0,5);
 if(kind==="mixedHessianObstruction"){
  let qv=spin(p0,u),refPure=C.map(pf),piv=pivots(refPure),cs=solve(piv.map(j=>refPure.map(r=>r[j])),piv.map(j=>pf(qv)[j]));assert(pf(qv).every((v,j)=>v.eq(Qsum(cs.map((v,k)=>v.mul(refPure[k][j]))))));let D1=scale(sub(TT[5],TT[0]),one.div(t)),D2=scale(sub(TT[6],TT.slice(0,5).reduce((a,b,j)=>add(a,scale(b,cs[j])),Array(15).fill(zero))),one.div(t));HH.push(D1,scale(sub(D2,D1),one.div(u)))
 }else {
  let reps=kind==="rankzero"?[0,0]:[0,1],scales=kind==="MM"?[t,t]:kind==="LL"?[s,s]:[t,s];HH.push(scale(sub(TT[5],TT[reps[0]]),one.div(scales[0])),scale(sub(TT[6],TT[reps[1]]),one.div(scales[1])))
 }
 let M0=HH.map(r=>pv.map(j=>r[j]));assert(det(M0).sign());let rows=refRows.map(Q=>{let cs=solve(M0,HH.map(v=>dot(v,Q).neg())),rr=Q.slice();for(let j=0;j<7;j++){assert(cs[j].abs().cmp(q(1000))<=0);rr[pv[j]]=rr[pv[j]].add(cs[j])}assert(TT.every(v=>dot(v,rr).eq(0)));return rr});
 let hessInfo=mode.map((d,j)=>{let r=reduced(d.indices.map(i=>rows[i]),C[d.i],zOf(orig[d.i]),yOf(orig[d.i]),d.elim);assert(r.det.abs().cmp(fref[j].abs().div(2))>=0);return {ref:fref[j].str(),actual:r.det.mul(1000000).floor().toString()}});
 let EV=orig.map(ev),V=P.map(ev),GG=gram(EV),pr=V.map(v=>solve(GG,EV.map(a=>dot(a,v)))),res=V.map((v,i)=>sub(v,EV.reduce((w,b,j)=>add(w,scale(b,pr[i][j])),Array(14).fill(zero)))),er=res.map(t=>one.add(l1(t).div(delta))),W=pr.map((u,i)=>u.map(v=>v.div(er[i])));
 let basis=[],best=null,volumeChecks=0;comb(P.length,7,ix=>{let dd=det(ix.map(i=>W[i])).abs();volumeChecks++;if(best===null||dd.cmp(best)>0){best=dd;basis=ix}});assert(basis.join(',')==='0,1,2,3,4,5,6');
 let AV=basis.map(i=>V[i]),M0b=Array.from({length:7},(_,j)=>basis.map(i=>W[i][j])),checks={cramer:0,recon:0,actualExactRows:0,physicalRows:0,margin:0};
 for(let i=0;i<P.length;i++){let u=solve(M0b,W[i]);for(let v of u){assert(v.abs().cmp(1)<=0);checks.cramer++}let ww=u.map((v,j)=>v.mul(er[i].div(er[basis[j]]))),dif=sub(V[i],AV.reduce((w,v,j)=>add(w,scale(v,ww[j])),Array(14).fill(zero)));assert(l1(dif).cmp(er[i].mul(delta).mul(8))<=0);checks.recon++;
  for(let Q of rows){let val=dot(Q,ff(yOf(P[i]),zOf(P[i])));if(i<7){assert(val.eq(0));checks.actualExactRows++}assert(val.abs().cmp(er[i].mul(delta).mul(100000))<=0);checks.physicalRows++}
 }
 let tests=0;for(let d0 of [[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1],[1,2,0,2],[-2,1,3,1]]){let u=d0.map(v=>q(v,8)),score=P.map(p=>dot(u,p)),ss=score.slice().sort((a,b)=>a.cmp(b));for(let j=1;j<P.length;j++)if(ss[j].sub(ss[j-1]).cmp(gamma.mul(2))>=0){let off=ss[j].add(ss[j-1]).div(-2);tests++;for(let x of score){assert(x.add(off).abs().cmp(gamma)>=0);checks.margin++}}}
 return {H,kind,baseRank:rank(base),augmentedRank:pv.length,exceptionGradientRanks:exceptionRanks,productMixedHessianIndependent:Jadds,hessInfo,points:P.length,volumeChecks,tests,checks}
}
let banks=["MM","LL","ML","rankzero","mixedHessianObstruction"].map(k=>run(20,k));banks.push(run(40,"MM"),run(40,"mixedHessianObstruction"));
console.log(JSON.stringify({banks,totals:{points:banks.reduce((s,b)=>s+b.points,0),volumeChecks:banks.reduce((s,b)=>s+b.volumeChecks,0),tests:banks.reduce((s,b)=>s+b.tests,0),...Object.fromEntries(Object.keys(banks[0].checks).map(k=>[k,banks.reduce((s,b)=>s+b.checks[k],0)]))}},null,2));