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


const one=q(1),zero=q(0),rho=q(4,5),c=q(3,5);
let R=[[one,zero,zero],[q(-1),zero,zero],[zero,one,zero],[zero,zero,one],[q(3,5),q(4,5),zero],[q(4,5),zero,q(3,5)],[zero,q(-3,5),q(4,5)]];
function point(p,z,s,ext=zero){let alpha=s.mul(z).div(rho.mul(2)).add(ext),den=one.add(alpha.pow(2)),ca=one.sub(alpha.pow(2)).div(den),sa=alpha.mul(2).div(den),r=rho.mul(ca).sub(c.mul(sa)),C0=c.mul(ca).add(rho.mul(sa));return [...scale(p,r),C0]}
function spin(p,t){let den=one.add(t.pow(2)),ca=one.sub(t.pow(2)).div(den),sa=t.mul(2).div(den);return [p[0].mul(ca).sub(p[1].mul(sa)),p[0].mul(sa).add(p[1].mul(ca)),p[2]]}
function vecProject(v,A){if(!A.length)return Array(4).fill(zero);let cs=solve(gram(A),A.map(a=>dot(a,v)));return A.reduce((s,a,j)=>add(s,scale(a,cs[j])),Array(4).fill(zero))}
function orthResidual(x,vs){let a=vs[0],A=vs.slice(1).map(v=>sub(v,a)),v=sub(x,a);return sub(v,vecProject(v,A))}
function rankRows(T){let A=T.map(r=>r.slice()),row=0;for(let j=0;j<A[0].length&&row<A.length;j++){let i=row;while(i<A.length&&!A[i][j].sign())i++;if(i===A.length)continue;[A[i],A[row]]=[A[row],A[i]];let v=A[row][j];for(let k=row+1;k<A.length;k++)if(A[k][j].sign()){let c=A[k][j].div(v);A[k]=A[k].map((a,l)=>a.sub(c.mul(A[row][l])))}row++}return row}
function hyperplane(vs){let a=vs[0],cand=vs.slice(1).map(v=>sub(v,a)),A=[];for(let v of cand)if(rankRows([...A,v])>A.length)A.push(v);
 let ns=Array.from({length:4},(_,j)=>Array.from({length:4},(_,i)=>i===j?one:zero)).map(e=>sub(e,vecProject(e,A))),n=ns.reduce((a,b)=>norm2(a).cmp(norm2(b))>=0?a:b);assert(norm2(n).cmp(q(1,4))>=0&&norm2(n).cmp(one)<=0);let off=dot(n,a).neg();assert(vs.every(x=>dot(n,x).add(off).eq(0)));return {n,off}}
function run(H){
 let h=p2(-H),gamma=h.pow(2),delta=h.pow(3),s=p2(-3*H/2),ZZ=[0,0,0,0,1,-2,3].map(v=>q(v)),P=R.map((p,j)=>point(p,ZZ[j],s)),orig=P.slice();
 for(let j of [0,3])P.push(point(spin(R[j],delta.mul(5)),ZZ[j],s,delta.mul(7)));
 assert(P.every(x=>norm2(x).eq(1)));
 let L=[orig[0],orig[1]],P1=[orig[0],orig[1],orig[2]],P2=[orig[0],orig[1],orig[3]],Ps=[P1,P2],compl=[orig.filter((_,j)=>![0,1,2].includes(j)),orig.filter((_,j)=>![0,1,3].includes(j))],ell=compl.map(hyperplane);
 let J1=orthResidual(orig[2],L),J2=orthResidual(orig[3],L);assert(dot(J1,J2).eq(0)&&norm2(sub(L[0],L[1])).eq(rho.pow(2).mul(4)));
 let tet=det([1,2,3,4].map(i=>sub(orig[i],orig[0])));assert(tet.sign()&&tet.abs().cmp(s.div(10))>=0);
 let best=null,bestIx=[],simplexChecks=0;comb(7,5,ix=>{let dd=det(ix.slice(1).map(i=>sub(orig[i],orig[ix[0]]))).abs();simplexChecks++;if(best===null||dd.cmp(best)>0){best=dd;bestIx=ix}});assert(best.sign());let minAlt=min(...bestIx.map(j=>affDist2(orig[j],bestIx.filter(i=>i!==j).map(i=>orig[i]))));assert(minAlt.cmp(gamma.div(10))<0);
 let EV=orig.map(ev),V=P.map(ev),GG=gram(EV),pr=V.map(v=>solve(GG,EV.map(a=>dot(a,v)))),res=V.map((v,i)=>sub(v,EV.reduce((w,b,j)=>add(w,scale(b,pr[i][j])),Array(14).fill(zero)))),er=res.map(t=>one.add(l1(t).div(delta))),W=pr.map((u,i)=>u.map(v=>v.div(er[i])));
 let basis=[],bd=null,volumeChecks=0;comb(P.length,7,ix=>{let dd=det(ix.map(i=>W[i])).abs();volumeChecks++;if(bd===null||dd.cmp(bd)>0){bd=dd;basis=ix}});assert(basis.join(',')==='0,1,2,3,4,5,6');
 let copies=Qsum(er.slice(7)).floor()+1n,mean=q(7n*copies).add(Qsum(er.slice(7))).div(q(7n*copies+BigInt(P.length-7)));assert(mean.cmp(q(8,7))<=0);
 let AV=basis.map(i=>V[i]),M=Array.from({length:7},(_,j)=>basis.map(i=>W[i][j])),checks={cramer:0,recon:0,products:0,productBounds:0,farSlab:0,nearLine:0,nearDiameter:0,rounding:0,margin:0},groups=[[],[],[]],rounded=[];
 for(let i=0;i<P.length;i++){let u=solve(M,W[i]);for(let v of u){assert(v.abs().cmp(1)<=0);checks.cramer++}let ww=u.map((v,j)=>v.mul(er[i].div(er[basis[j]]))),dif=sub(V[i],AV.reduce((w,v,j)=>add(w,scale(v,ww[j])),Array(14).fill(zero)));assert(l1(dif).cmp(er[i].mul(delta).mul(8))<=0);checks.recon++;
  let ds=Ps.map(Q=>orthResidual(P[i],Q)),ds2=ds.map(norm2),es=ell.map(q0=>dot(q0.n,P[i]).add(q0.off));
  for(let j=0;j<2;j++){let gf=x=>dot(ds[j],sub(x,Ps[j][0]));for(let a of orig){let lf=dot(ell[j].n,a).add(ell[j].off);assert(lf.mul(gf(a)).eq(0));checks.products++}
   assert(es[j].pow(2).mul(ds2[j]).cmp(er[i].mul(delta).mul(100).pow(2))<=0);checks.productBounds++}
  let thresh=er[i].mul(h).pow(2),j=ds2[0].cmp(thresh)>=0?0:ds2[1].cmp(thresh)>=0?1:2;groups[j].push(i);
  if(j<2){assert(es[j].abs().cmp(gamma.mul(100))<=0);checks.farSlab++;let width=gamma.div(16),k0=es[j].div(width).floor(),rep=q(k0).mul(width),x=add(P[i],scale(ell[j].n,rep.sub(es[j]).div(norm2(ell[j].n))));assert(dot(ell[j].n,x).add(ell[j].off).eq(rep)&&norm2(sub(x,P[i])).cmp(gamma.pow(2).div(64))<=0);rounded[i]=x}
  else{let lineD=norm2(orthResidual(P[i],L));assert(lineD.cmp(thresh.mul(2))<=0);checks.nearLine++;assert(min(...L.map(a=>norm2(sub(P[i],a)))).cmp(thresh.mul(100))<=0);checks.nearDiameter++}
 }
 assert(groups.every(g=>g.length));
 let tests=0;for(let d0 of [[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1],[1,2,0,2],[-2,1,3,1]]){let u=d0.map(v=>q(v,8)),score=P.map(p=>dot(u,p)),ss=score.slice().sort((a,b)=>a.cmp(b));for(let j=1;j<P.length;j++)if(ss[j].sub(ss[j-1]).cmp(gamma.mul(2))>=0){let off=ss[j].add(ss[j-1]).div(-2);tests++;for(let i=0;i<P.length;i++){let v=score[i].add(off);assert(v.abs().cmp(gamma)>=0);checks.margin++;if(rounded[i]){assert(dot(u,rounded[i]).add(off).sign()===v.sign());checks.rounding++}}}}
 return {H,sOverGamma:s.div(gamma).str(),tetOverSFloor1e6:tet.abs().div(s).mul(1000000).floor().toString(),simplexChecks,maxSimplexMinAlt2OverGammaFloor1e9:minAlt.div(gamma).mul(1000000000).floor().toString(),points:P.length,volumeChecks,groups:groups.map(g=>g.length),tests,checks}
}
let banks=[run(20),run(40)];console.log(JSON.stringify({banks,totals:{points:banks.reduce((s,b)=>s+b.points,0),simplexChecks:banks.reduce((s,b)=>s+b.simplexChecks,0),volumeChecks:banks.reduce((s,b)=>s+b.volumeChecks,0),tests:banks.reduce((s,b)=>s+b.tests,0),...Object.fromEntries(Object.keys(banks[0].checks).map(k=>[k,banks.reduce((s,b)=>s+b.checks[k],0)]))}},null,2));