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
const pars=[q(-2),q(-1),q(-1,3),q(1,2),q(3,2),q(3)],R=pars.map(circle).concat([[q(0),q(0),q(1)]]),Z=pars.map(t=>q(1).div(t)).concat(q(0));
function ff(y,z){let [x,b,w]=y;return [q(1),x,b,w,x.pow(2),x.mul(b),x.mul(w),b.pow(2),b.mul(w),w.pow(2),z,z.mul(x),z.mul(b),z.mul(w)]}
const refs=[Array.from({length:14},(_,j)=>q(j===2?-1:j===10?1:j===11?-1:0)),Array.from({length:14},(_,j)=>q(j===0||j===1?-1:j===3||j===12?1:0))];
let T=R.map((p,j)=>ff(p,Z[j])),piv=[],mat=T.map(a=>a.slice()),row=0;
for(let col=0;col<14&&row<7;col++){let i=row;while(i<7&&!mat[i][col].sign())i++;if(i===7)continue;[mat[i],mat[row]]=[mat[row],mat[i]];let z=mat[row][col];mat[row]=mat[row].map(v=>v.div(z));for(let k=row+1;k<7;k++)if(mat[k][col].sign()){let v=mat[k][col];mat[k]=mat[k].map((a,j)=>a.sub(v.mul(mat[row][j])))}piv.push(col);row++}
assert(row===7&&T.every(r=>refs.every(a=>dot(a,r).eq(0))));
function X(t,alpha){let p=circle(t),den=q(1).add(alpha.pow(2)),r=q(1).sub(alpha.pow(2)).div(den),z=alpha.mul(2).div(den);return {t,alpha,p,r,z,x:[...scale(p,r),z]}}
function anchorPoint(p,zz,s){let a=s.mul(zz).div(2),den=q(1).add(a.pow(2)),r=q(1).sub(a.pow(2)).div(den),z=a.mul(2).div(den);return {p,r,z,alpha:a,x:[...scale(p,r),z]}}
function run(H){
 let h=p2(-H),gamma=h.pow(2),delta=h.pow(3),s=p2(-3*H/2),P=R.map((p,j)=>anchorPoint(p,Z[j],s)),orig=P.slice();
 let ts=[q(3,4),s.mul(1000).div(h),s.mul(20).div(h)];
 for(let t of ts){let zz=q(1).div(t),a=s.mul(zz).div(2).add(delta.div(17));P.push(X(t,a))}
 assert(P.every(z=>norm2(z.x).eq(1)));
 let T0=orig.map(p=>ff(p.x.slice(0,3),p.z.div(s))),M0=T0.map(r=>piv.map(j=>r[j])),rows=refs.map(ref=>{let corr=solve(M0,T0.map(row=>dot(row,ref).neg())),out=ref.slice();for(let j=0;j<7;j++){assert(corr[j].abs().cmp(s.mul(1000))<=0);out[piv[j]]=out[piv[j]].add(corr[j])}assert(T0.every(r=>dot(out,r).eq(0)));return out});
 let EV=orig.map(z=>ev(z.x)),V=P.map(z=>ev(z.x)),G=gram(EV),pr=V.map(v=>solve(G,EV.map(a=>dot(a,v)))),res=V.map((v,i)=>sub(v,EV.reduce((a,b,j)=>add(a,scale(b,pr[i][j])),Array(14).fill(q(0))))),er=res.map(t=>q(1).add(l1(t).div(delta))),W=pr.map((a,i)=>a.map(v=>v.div(er[i])));
 let basis=[],best=null,volumeChecks=0;comb(P.length,7,ix=>{let v=det(ix.map(i=>W[i])).abs();volumeChecks++;if(best===null||v.cmp(best)>0){best=v;basis=ix}});assert(basis.join(',')==='0,1,2,3,4,5,6','actual fixed anchor basis');let copies=Qsum(er.slice(7)).floor()+1n,mean=q(7n*copies).add(Qsum(er.slice(7))).div(q(7n*copies+BigInt(P.length-7)));assert(mean.cmp(q(8,7))<=0);
 let A=basis.map(i=>V[i]),M=Array.from({length:7},(_,j)=>basis.map(i=>W[i][j])),checks={cramer:0,recon:0,exactRows:0,actualResidual:0,rootBrackets:0,bisections:0,scoreDerivative:0,physicalCurve:0,margin:0},controls=[];
 for(let i=0;i<P.length;i++){let a=solve(M,W[i]);for(let v of a){assert(v.abs().cmp(1)<=0);checks.cramer++}let w=a.map((v,j)=>v.mul(er[i]).div(er[basis[j]])),dif=sub(V[i],A.reduce((s,v,j)=>add(s,scale(v,w[j])),Array(14).fill(q(0))));assert(l1(dif).cmp(er[i].mul(delta).mul(8))<=0);checks.recon++;
  let p=P[i],zeta=p.z.div(s);for(let r of rows){let f=dot(r,ff(p.x.slice(0,3),zeta));if(i<7){assert(f.eq(0));checks.exactRows++}assert(f.abs().cmp(er[i].mul(delta).div(s).mul(1000))<=0);checks.actualResidual++}
  if(i<7)continue;let branch=i===9?'fixed_z_near_pole':'fixed_angle',fixed=branch==='fixed_angle'?p.t:p.alpha,param=branch==='fixed_angle'?p.alpha:p.t,fun=t=>{let q0=branch==='fixed_angle'?X(fixed,t):X(t,fixed);return dot(rows[1],ff(q0.x.slice(0,3),q0.z.div(s)))};
  let f=fun(param),width=(branch==='fixed_angle'?s.mul(q(1).add(zeta.abs())).mul(f.abs().add(delta)):f.abs().add(delta).div(q(1).add(zeta.abs()))).mul(16),lo=param.sub(width),hi=param.add(width),expansions=0;
  while(fun(lo).sign()*fun(hi).sign()>0&&expansions<16){width=width.mul(2);lo=param.sub(width);hi=param.add(width);expansions++}
  let fl=fun(lo),fh=fun(hi);assert(fl.sign()*fh.sign()<=0,'exact root bracket exists');checks.rootBrackets++;
  const sg=fh.cmp(fl);assert(sg!==0);let q1=lo.add(hi).div(2);assert(fun(q1).cmp(fl)*sg>=0&&fh.cmp(fun(q1))*sg>=0);checks.scoreDerivative++;
  while(hi.sub(lo).cmp(gamma.div(1024))>0){let mid=lo.add(hi).div(2),fm=fun(mid);if(fm.sign()===0){lo=hi=mid;break}if(fm.sign()===fl.sign())lo=mid;else hi=mid;checks.bisections++}
  let root=lo.add(hi).div(2),pc=branch==='fixed_angle'?X(fixed,root):X(root,fixed),dist=norm2(sub(p.x,pc.x));assert(dist.cmp(er[i].mul(gamma).mul(1000).pow(2))<=0,'actual curve distance');checks.physicalCurve++;
  controls.push({branch,H,absZetaFloor:zeta.abs().floor().toString(),zOverHFloor1e6:p.z.abs().div(h).mul(1000000).floor().toString(),eTimesHFloor1e6:er[i].mul(h).mul(1000000).floor().toString(),rawFOverActualBudgetFloor1e6:f.abs().div(er[i].mul(delta).div(s)).mul(1000000).floor().toString(),distance2OverBudget2Floor1e6:dist.div(er[i].mul(gamma).pow(2)).mul(1000000).floor().toString(),expansions});
 }
 let tests=0;for(let d of [[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1],[1,2,0,2],[-2,1,3,1]]){let u=d.map(v=>q(v,8)),score=P.map(p=>dot(p.x,u)),ss=score.slice().sort((a,b)=>a.cmp(b));for(let k=1;k<P.length;k++)if(ss[k].sub(ss[k-1]).cmp(gamma.mul(2))>=0){let b=ss[k].add(ss[k-1]).div(-2);tests++;for(let x of score){assert(x.add(b).abs().cmp(gamma)>=0);checks.margin++}}}
 return {H,uniqueLabels:P.length,basis,volumeChecks,anchorCopies:copies.toString(),meanFloor1e6:mean.mul(1000000).floor().toString(),normRowsPivotColumns:piv,tests,controls,checks}
}
let banks=[run(40),run(60)];console.log(JSON.stringify({banks,totals:{uniqueLabels:banks.reduce((s,b)=>s+b.uniqueLabels,0),volumeChecks:banks.reduce((s,b)=>s+b.volumeChecks,0),tests:banks.reduce((s,b)=>s+b.tests,0),...Object.fromEntries(Object.keys(banks[0].checks).map(k=>[k,banks.reduce((s,b)=>s+b.checks[k],0)]))}},null,2));