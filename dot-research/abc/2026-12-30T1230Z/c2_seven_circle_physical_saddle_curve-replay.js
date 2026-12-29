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
const pars=[q(-2),q(-1),q(-1,3),q(1,2),q(3,2),q(3)],R=pars.map(circle).concat([[q(0),q(0),q(1)]]),A=p=>q(1,3).add(p[0].div(2)).sub(p[1].div(4)),Z=R.map((p,j)=>j<6?A(p).add(j===2?1:0):q(0)),t0=pars[2];
function ff(y,z){let [x,b,w]=y;return [q(1),x,b,w,x.pow(2),x.mul(b),x.mul(w),b.pow(2),b.mul(w),w.pow(2),z,z.mul(x),z.mul(b),z.mul(w)]}
const refs=[Array.from({length:14},(_,j)=>({0:q(1,60),1:q(1,15),2:q(-1,5),4:q(-1,4),5:q(1,4),7:q(1,4),3:q(-1,60),10:q(-4,5),11:q(1)}[j]||q(0)))];
// Minus the interpolant Q and plus ζ L from the exact exception control. Q=-1/60−x/15+y/5+(x²−y²)/4−(2xy)/8; ambient extension Q−Q(0,0,1)w.
let T=R.map((p,j)=>ff(p,Z[j])),piv=[],mat=T.map(a=>a.slice()),row=0;
assert(T.every(r=>refs.every(a=>dot(a,r).eq(0))));
for(let col=0;col<14&&row<7;col++){let i=row;while(i<7&&!mat[i][col].sign())i++;if(i===7)continue;[mat[i],mat[row]]=[mat[row],mat[i]];let z=mat[row][col];mat[row]=mat[row].map(v=>v.div(z));for(let k=row+1;k<7;k++)if(mat[k][col].sign()){let v=mat[k][col];mat[k]=mat[k].map((a,j)=>a.sub(v.mul(mat[row][j])))}piv.push(col);row++}
assert(row===7);
class J{
 constructor(v,t=q(0),a=q(0),tt=q(0),ta=q(0),aa=q(0)){this.v=as(v);this.t=t;this.a=a;this.tt=tt;this.ta=ta;this.aa=aa}
 add(o){o=o instanceof J?o:new J(o);return new J(this.v.add(o.v),this.t.add(o.t),this.a.add(o.a),this.tt.add(o.tt),this.ta.add(o.ta),this.aa.add(o.aa))}
 neg(){return this.mul(-1)} sub(o){return this.add(o instanceof J?o.neg():as(o).neg())}
 mul(o){o=o instanceof J?o:new J(o);return new J(this.v.mul(o.v),this.t.mul(o.v).add(this.v.mul(o.t)),this.a.mul(o.v).add(this.v.mul(o.a)),this.tt.mul(o.v).add(this.t.mul(o.t).mul(2)).add(this.v.mul(o.tt)),this.ta.mul(o.v).add(this.t.mul(o.a)).add(this.a.mul(o.t)).add(this.v.mul(o.ta)),this.aa.mul(o.v).add(this.a.mul(o.a).mul(2)).add(this.v.mul(o.aa)))}
 inv(){let v=this.v,iv=q(1).div(v),iv2=iv.pow(2),iv3=iv.pow(3);return new J(iv,this.t.neg().mul(iv2),this.a.neg().mul(iv2),this.t.pow(2).mul(2).mul(iv3).sub(this.tt.mul(iv2)),this.t.mul(this.a).mul(2).mul(iv3).sub(this.ta.mul(iv2)),this.a.pow(2).mul(2).mul(iv3).sub(this.aa.mul(iv2)))}
 div(o){return this.mul((o instanceof J?o:new J(o)).inv())}
 sq(){return this.mul(this)}
}
function X(t,alpha){let p=circle(t),den=q(1).add(alpha.pow(2)),r=q(1).sub(alpha.pow(2)).div(den),z=alpha.mul(2).div(den);return {t,alpha,p,r,z,x:[...scale(p,r),z]}}
function point(p,zeta,s){let a=s.mul(zeta).div(2),den=q(1).add(a.pow(2)),r=q(1).sub(a.pow(2)).div(den),z=a.mul(2).div(den);return {p,r,z,alpha:a,x:[...scale(p,r),z]}}
function funJ(row,s,t0,a0){let t=new J(t0,q(1)),a=new J(a0,q(0),q(1)),one=new J(q(1)),td=one.add(t.sq()),ad=one.add(a.sq()),p=one.sub(t.sq()).div(td),r=one.sub(a.sq()).div(ad),y=t.mul(2).div(td).mul(r),x=p.mul(r),z=a.mul(2).div(ad),w=new J(q(0)),ffs=[one,x,y,w,x.sq(),x.mul(y),x.mul(w),y.sq(),y.mul(w),w.sq(),z,z.mul(x),z.mul(y),z.mul(w)];
 return ffs.reduce((v,f,j)=>v.add(f.mul(j<10?row[j].mul(s):row[j])),new J(q(0)))}
function HessDet(j){return j.tt.mul(j.aa).sub(j.ta.pow(2))}
const refJ=funJ(refs[0],q(0),t0,q(0));assert(refJ.t.eq(0)&&refJ.a.eq(0)&&HessDet(refJ).sign()<0);
function run(H){
 let h=p2(-H),gamma=h.pow(2),delta=h.pow(3),s=p2(-3*H/2),P=R.map((p,j)=>point(p,Z[j],s)),orig=P.slice();
 for(let dt of [h.div(100),h.mul(5),h.mul(80)]){let t=t0.add(dt),zeta=A(circle(t)),a=s.mul(zeta).div(2).add(delta.div(17));let q0=X(t,a),rr=q(1).sub(a.pow(2)).div(q(1).add(a.pow(2))),k=delta.mul(1024),den=q(1).add(k.pow(2)),ca=q(1).sub(k.pow(2)).div(den),sa=k.mul(2).div(den);q0.x=[q0.x[0].mul(ca),q0.x[1].mul(ca),rr.mul(sa),q0.x[3]];P.push(q0)}
 
 assert(P.every(z=>norm2(z.x).eq(1)));
 let T0=orig.map(p=>ff(p.x.slice(0,3),p.z.div(s))),M0=T0.map(r=>piv.map(j=>r[j])),ref=refs[0],corr=solve(M0,T0.map(r=>dot(r,ref).neg())),ar=ref.slice();for(let j=0;j<7;j++){assert(corr[j].abs().cmp(s.mul(1000))<=0);ar[piv[j]]=ar[piv[j]].add(corr[j])}assert(T0.every(r=>dot(ar,r).eq(0)));
 let H0=[[refJ.tt,refJ.ta],[refJ.ta,refJ.aa]],j0=funJ(ar,s,t0,q(0)),step=solve(H0,[j0.t.neg(),j0.a.neg()]),tc=t0.add(step[0]),ac=step[1],jc=j0;assert(max(...step.map(v=>v.abs())).cmp(s.mul(1000))<=0);assert(HessDet(jc).sign()<0);
 let centre=X(tc,ac);
 let EV=orig.map(z=>ev(z.x)),V=P.map(z=>ev(z.x)),G=gram(EV),pr=V.map(v=>solve(G,EV.map(a=>dot(a,v)))),res=V.map((v,i)=>sub(v,EV.reduce((a,b,j)=>add(a,scale(b,pr[i][j])),Array(14).fill(q(0))))),er=res.map(t=>q(1).add(l1(t).div(delta))),W=pr.map((a,i)=>a.map(v=>v.div(er[i])));
 let best=null,basis=[],volumeChecks=0;comb(P.length,7,ix=>{let d=det(ix.map(i=>W[i])).abs();volumeChecks++;if(best===null||d.cmp(best)>0){best=d;basis=ix}});if(basis.join(',')!=='0,1,2,3,4,5,6')throw Error('maxVol:'+JSON.stringify(basis)+':'+er.map(x=>x.floor()).join(','));let copies=Qsum(er.slice(7)).floor()+1n,mean=q(7n*copies).add(Qsum(er.slice(7))).div(q(7n*copies+BigInt(P.length-7)));assert(mean.cmp(q(8,7))<=0);
 let A0=basis.map(i=>V[i]),M=Array.from({length:7},(_,j)=>basis.map(i=>W[i][j])),checks={cramer:0,recon:0,actualRows:0,centreNear:0,regularRoot:0,bisections:0,curves:0,margin:0},controls=[];
 for(let i=0;i<P.length;i++){let a=solve(M,W[i]);for(let v of a){assert(v.abs().cmp(1)<=0);checks.cramer++}let w=a.map((v,j)=>v.mul(er[i]).div(er[basis[j]])),d=sub(V[i],A0.reduce((s,v,j)=>add(s,scale(v,w[j])),Array(14).fill(q(0))));assert(l1(d).cmp(er[i].mul(delta).mul(8))<=0);checks.recon++;
  let p=P[i],F=dot(ar,ff(p.x.slice(0,3),p.z.div(s))).mul(s);assert(F.abs().cmp(er[i].mul(delta).mul(1000))<=0);checks.actualRows++;
  if(i<7)continue;let dist2=p.t.sub(tc).pow(2).add(p.alpha.sub(ac).pow(2));
  if(dist2.cmp(h.pow(2))<=0){assert(norm2(sub(p.x,centre.x)).cmp(er[i].mul(h).mul(1000).pow(2))<=0);checks.centreNear++;controls.push({branch:'near_saddle',errorTimesHFloor1e6:er[i].mul(h).mul(1000000).floor().toString(),distance2OverH2Floor1e6:dist2.div(h.pow(2)).mul(1000000).floor().toString()});continue}
  let jj=funJ(ar,s,p.t,p.alpha),useT=jj.t.abs().cmp(jj.a.abs())>=0,der=(useT?jj.t:jj.a),param=useT?p.t:p.alpha;assert(der.sign());let fn=x=>{let r=useT?X(x,p.alpha):X(p.t,x);return dot(ar,ff(r.x.slice(0,3),r.z.div(s))).mul(s)},width=jj.v.abs().add(delta).div(der.abs()).mul(4),lo=param.sub(width),hi=param.add(width),expansions=0;
  while(fn(lo).sign()*fn(hi).sign()>0&&expansions<16){width=width.mul(2);lo=param.sub(width);hi=param.add(width);expansions++}let fl=fn(lo),fh=fn(hi);assert(fl.sign()*fh.sign()<=0);checks.regularRoot++;
  while(hi.sub(lo).cmp(gamma.div(1024))>0){let mid=lo.add(hi).div(2),fm=fn(mid);if(!fm.sign()){lo=hi=mid;break}if(fm.sign()===fl.sign())lo=mid;else hi=mid;checks.bisections++}
  let root=lo.add(hi).div(2),q0=useT?X(root,p.alpha):X(p.t,root),d2=norm2(sub(p.x,q0.x));assert(d2.cmp(er[i].mul(gamma).mul(1000).pow(2))<=0);checks.curves++;controls.push({branch:useT?'solve_t':'solve_alpha',errorTimesHFloor1e6:er[i].mul(h).mul(1000000).floor().toString(),distance2OverH2Floor1e6:dist2.div(h.pow(2)).mul(1000000).floor().toString(),curveErrorOverEGammaSquaredFloor1e6:d2.div(er[i].mul(gamma).pow(2)).mul(1000000).floor().toString()})
 }
 let tests=0;for(let d of [[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1],[1,2,0,2],[-2,1,3,1]]){let u=d.map(v=>q(v,8)),sc=P.map(p=>dot(p.x,u)),ss=sc.slice().sort((a,b)=>a.cmp(b));for(let k=1;k<P.length;k++)if(ss[k].sub(ss[k-1]).cmp(gamma.mul(2))>=0){let b=ss[k].add(ss[k-1]).div(-2);tests++;for(let x of sc){assert(x.add(b).abs().cmp(gamma)>=0);checks.margin++}}}
 return {H,uniqueLabels:P.length,basis,volumeChecks,anchorCopies:copies.toString(),meanFloor1e6:mean.mul(1000000).floor().toString(),refHessianDet:HessDet(refJ).str(),actualHessianDetFloor1e6:HessDet(jc).mul(1000000).floor().toString(),criticalStepOverSFloor1e6:max(...step.map(v=>v.abs())).div(s).mul(1000000).floor().toString(),tests,controls,checks}
}
function sevenCircleControl(){
 let tt=[q(-3),q(-2),q(-1,3),q(1,4),q(1,2),q(2),q(3)],p=tt.map(circle),zet=p.map(v=>q(1).div(v[0])),A=p.map((v,j)=>ff(v,zet[j])),M=A.map(r=>r.slice()),rank=0;
 for(let col=0;col<14&&rank<7;col++){let j=rank;while(j<7&&!M[j][col].sign())j++;if(j===7)continue;[M[j],M[rank]]=[M[rank],M[j]];let d=M[rank][col];M[rank]=M[rank].map(v=>v.div(d));for(let k=rank+1;k<7;k++)if(M[k][col].sign()){let f=M[k][col];M[k]=M[k].map((v,j)=>v.sub(f.mul(M[rank][j])))}rank++}
 assert(rank===7);let rr=Array.from({length:14},(_,j)=>q(j===0?-1:j===11?1:0));assert(A.every(a=>dot(a,rr).eq(0)));let a=funJ(rr,q(0),q(1),q(0)),b=funJ(rr,q(0),q(-1),q(0));assert(a.t.eq(0)&&a.a.eq(0)&&b.t.eq(0)&&b.a.eq(0)&&HessDet(a).eq(-4)&&HessDet(b).eq(-4));return {normalizedReferenceRank:rank,actualSimpleRootChecks:2,hessianDeterminants:[HessDet(a).str(),HessDet(b).str()],literalNodeMixedRows:p.length}
}
let banks=[run(16),run(24)];console.log(JSON.stringify({banks,sevenCircleControl:sevenCircleControl(),totals:{uniqueLabels:banks.reduce((s,b)=>s+b.uniqueLabels,0),volumeChecks:banks.reduce((s,b)=>s+b.volumeChecks,0),tests:banks.reduce((s,b)=>s+b.tests,0),...Object.fromEntries(Object.keys(banks[0].checks).map(k=>[k,banks.reduce((s,b)=>s+b.checks[k],0)]))}},null,2));