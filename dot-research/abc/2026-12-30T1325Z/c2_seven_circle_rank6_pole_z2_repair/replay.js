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

const rho=q(4,5),c=q(3,5),a=q(3,5),rC=q(4,5),k=c.mul(a).div(rho),r0=rho.mul(rC),w0=rho.mul(a),A0=q(1).add(k.pow(2)),B0=c.mul(q(1).sub(a.pow(2))).mul(2);
function pRef(t){let d=q(1).add(t.pow(2));return [rC.mul(q(1).sub(t.pow(2))).div(d),rC.mul(2).mul(t).div(d),a]}
let pars=[q(-3),q(-2),q(-1,3),q(1,4),q(1,2),q(2),q(3)],R=pars.map(pRef),Z=pars.map(t=>q(1).div(t));
function ff(y,z){let [x,b,w]=y;return [q(1),x,b,w,x.pow(2),x.mul(b),x.mul(w),b.pow(2),b.mul(w),w.pow(2),z,z.mul(x),z.mul(b),z.mul(w)]}
const f2=(y,z)=>[...ff(y,z),z.pow(2)];
const ref1=Array.from({length:15},(_,j)=>({2:q(-1).div(rC),10:q(1),11:q(-1).div(rC)}[j]||q(0))),ref2=Array.from({length:15},(_,j)=>({0:q(-1),1:q(-1).div(rC),12:q(1).div(rC)}[j]||q(0))),refs=[ref1,ref2];
function pivots(T){let rows=T.map(a=>a.slice()),piv=[],row=0;for(let col=0;col<T[0].length&&row<T.length;col++){let i=row;while(i<T.length&&!rows[i][col].sign())i++;if(i===T.length)continue;[rows[i],rows[row]]=[rows[row],rows[i]];let z=rows[row][col];rows[row]=rows[row].map(v=>v.div(z));for(let k=row+1;k<T.length;k++)if(rows[k][col].sign()){let v=rows[k][col];rows[k]=rows[k].map((a,j)=>a.sub(v.mul(rows[row][j])))}piv.push(col);row++}return piv}
let T=R.map((p,j)=>f2(p,Z[j])),piv=pivots(T),pivOld=pivots(T.map(r=>r.slice(0,14)));assert(piv.length===7&&pivOld.length===6&&piv.includes(14));assert(T.every(r=>refs.every(a=>dot(a,r).eq(0))));
function point(p,zz,s,ext=q(0)){let alpha=s.mul(zz).div(rho.mul(2)).add(ext),den=q(1).add(alpha.pow(2)),ca=q(1).sub(alpha.pow(2)).div(den),sa=alpha.mul(2).div(den),R=rho.mul(ca).sub(c.mul(sa)),C=c.mul(ca).add(rho.mul(sa));return [...scale(p,R),C]}
function Hessian(row,s){
 let y=[rC,q(0),a],rp=B0.neg().div(r0.mul(2)),rpp=A0.neg().div(r0).sub(B0.pow(2).div(r0.pow(3).mul(4))),yt=[q(0),r0.mul(2).div(rho),q(0)],yz=[rp.div(rho),q(0),k.neg().div(rho)],ytt=[r0.mul(-4).div(rho),q(0),q(0)],ytz=[q(0),rp.mul(2).div(rho),q(0)],yzz=[rpp.div(rho),q(0),q(0)],Q=row.slice(0,10),l=row.slice(11,14),L=row[10].add(dot(l,y)),b=row[14].div(s),[x,yy,w]=y;
 let g=[Q[1].add(Q[4].mul(x).mul(2)).add(Q[5].mul(yy)).add(Q[6].mul(w)),Q[2].add(Q[5].mul(x)).add(Q[7].mul(yy).mul(2)).add(Q[8].mul(w)),Q[3].add(Q[6].mul(x)).add(Q[8].mul(yy)).add(Q[9].mul(w).mul(2))],H=[[Q[4].mul(2),Q[5],Q[6]],[Q[5],Q[7].mul(2),Q[8]],[Q[6],Q[8],Q[9].mul(2)]],quad=(a,b)=>Qsum(a.map((v,j)=>v.mul(dot(H[j],b))));
 let gt=s.mul(dot(g,yt)),gz=s.mul(dot(g,yz)).add(L),htt=s.mul(dot(g,ytt).add(quad(yt,yt))),htz=s.mul(dot(g,ytz).add(quad(yt,yz))).add(dot(l,yt)),hzz=s.mul(dot(g,yzz).add(quad(yz,yz))).add(dot(l,yz).mul(2)).add(b.mul(2));
 return {gt,gz,htt,htz,hzz,b,det:htt.mul(hzz).sub(htz.pow(2))}
}
function run(H){
 let h=p2(-H),gamma=h.pow(2),delta=h.pow(3),s=h.div(2),P=R.map((p,j)=>point(p,Z[j],s)),orig=P.slice();
 for(let j of [0,3]){let p=pRef(pars[j].add(delta.div(17)));P.push(point(p,Z[j],s,delta.mul(10)))}
 assert(P.every(x=>norm2(x).eq(1)));const actualFeatures=x=>f2(x.slice(0,3).map(v=>v.div(rho)),x[3].sub(c).div(s)),TT=orig.map(actualFeatures),M0=TT.map(r=>piv.map(j=>r[j])),rows=refs.map(ref=>{let cs=solve(M0,TT.map(r=>dot(r,ref).neg())),rr=ref.slice();for(let j=0;j<7;j++){assert(cs[j].abs().cmp(s.mul(1000))<=0);rr[piv[j]]=rr[piv[j]].add(cs[j])}assert(TT.every(r=>dot(r,rr).eq(0)));assert(rr[14].abs().cmp(s.mul(1000))<=0);return rr});
 let hs=Hessian(rows[1],s);assert(hs.det.cmp(q(-1))<0&&max(hs.gt.abs(),hs.gz.abs()).cmp(s.mul(1000))<=0&&hs.htt.abs().cmp(s.mul(1000))<=0);
 let EV=orig.map(ev),V=P.map(ev),G=gram(EV),pr=V.map(v=>solve(G,EV.map(a=>dot(a,v)))),res=V.map((v,i)=>sub(v,EV.reduce((a,b,j)=>add(a,scale(b,pr[i][j])),Array(14).fill(q(0))))),er=res.map(t=>q(1).add(l1(t).div(delta))),W=pr.map((a,i)=>a.map(v=>v.div(er[i])));
 let basis=[],best=null,volumeChecks=0;comb(P.length,7,ix=>{let d=det(ix.map(i=>W[i])).abs();volumeChecks++;if(best===null||d.cmp(best)>0){best=d;basis=ix}});assert(basis.join(',')==='0,1,2,3,4,5,6');let copies=Qsum(er.slice(7)).floor()+1n,mean=q(7n*copies).add(Qsum(er.slice(7))).div(q(7n*copies+BigInt(P.length-7)));assert(mean.cmp(q(8,7))<=0);
 let AV=basis.map(i=>V[i]),M=Array.from({length:7},(_,j)=>basis.map(i=>W[i][j])),checks={cramer:0,recon:0,actualExactRows:0,physicalRows:0,tiltResidual:0,margin:0};
 for(let i=0;i<P.length;i++){let a=solve(M,W[i]);for(let v of a){assert(v.abs().cmp(1)<=0);checks.cramer++}let w=a.map((v,j)=>v.mul(er[i]).div(er[basis[j]])),dif=sub(V[i],AV.reduce((s,v,j)=>add(s,scale(v,w[j])),Array(14).fill(q(0))));assert(l1(dif).cmp(er[i].mul(delta).mul(8))<=0);checks.recon++;
  for(let rr of rows){let f=dot(rr,actualFeatures(P[i])).mul(s);if(i<7){assert(f.eq(0));checks.actualExactRows++}assert(f.abs().cmp(er[i].mul(delta).mul(1000))<=0);checks.physicalRows++}
  assert(P[i][2].sub(w0).add(k.mul(P[i][3].sub(c))).abs().cmp(er[i].mul(gamma).mul(1000))<=0);checks.tiltResidual++
 }
 let tests=0;for(let d of [[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1],[1,2,0,2],[-2,1,3,1]]){let u=d.map(v=>q(v,8)),score=P.map(p=>dot(u,p)),ss=score.slice().sort((a,b)=>a.cmp(b));for(let j=1;j<P.length;j++)if(ss[j].sub(ss[j-1]).cmp(gamma.mul(2))>=0){let off=ss[j].add(ss[j-1]).div(-2);tests++;for(let x of score){assert(x.add(off).abs().cmp(gamma)>=0);checks.margin++}}}
 return {H,points:P.length,basis,volumeChecks,anchorCopies:copies.toString(),meanFloor1e6:mean.mul(1000000).floor().toString(),actualZ2Coeff1Floor1e6:rows[0][14].div(s).mul(1000000).floor().toString(),actualZ2Coeff2Floor1e6:rows[1][14].div(s).mul(1000000).floor().toString(),regularRowBaseHessianDetFloor1e6:hs.det.mul(1000000).floor().toString(),regularRowBaseGradientOverSFloor1e6:max(hs.gt.abs(),hs.gz.abs()).div(s).mul(1000000).floor().toString(),tests,checks}
}
let banks=[run(20),run(40)];console.log(JSON.stringify({referenceRankOld:pivOld.length,referenceRankAugmented:piv.length,piv,banks,totals:{points:banks.reduce((s,b)=>s+b.points,0),volumeChecks:banks.reduce((s,b)=>s+b.volumeChecks,0),tests:banks.reduce((s,b)=>s+b.tests,0),...Object.fromEntries(Object.keys(banks[0].checks).map(k=>[k,banks.reduce((s,b)=>s+b.checks[k],0)]))}},null,2));