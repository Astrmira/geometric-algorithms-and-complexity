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

const rho=q(4,5),c=q(3,5),a=q(3,5),rC=q(4,5),w0=rho.mul(a),k=c.mul(a).div(rho),r0=rho.mul(rC),A=q(1).add(k.pow(2)),B=c.mul(q(1).sub(a.pow(2))).mul(2),q0=B.neg().div(r0.mul(2));
const circ=t=>{let L=t.pow(2);return [q(1).sub(L).div(q(1).add(L)),t.mul(2).div(q(1).add(L))]};
const pRef=t=>[...scale(circ(t),rC),a];
function ff(y,z){let [x,b,w]=y;return [q(1),x,b,w,x.pow(2),x.mul(b),x.mul(w),b.pow(2),b.mul(w),w.pow(2),z,z.mul(x),z.mul(b),z.mul(w)]}
function baseline(t,qv){let z=B.add(r0.mul(qv).mul(2)).neg().div(A.add(qv.pow(2))),rr=r0.add(qv.mul(z)),ww=w0.sub(k.mul(z)),[X,Y]=circ(t),x=[rr.mul(X),rr.mul(Y),ww,c.add(z)];assert(norm2(x).eq(1));return {t,qv,z,x}}
function qNearHeight(z){return q0.sub(z.mul(A.add(q0.pow(2))).div(r0.mul(2)))}
function refPoint(t,zz,s){let alpha=s.mul(zz).div(rho.mul(2)),den=q(1).add(alpha.pow(2)),ca=q(1).sub(alpha.pow(2)).div(den),sa=alpha.mul(2).div(den),R=rho.mul(ca).sub(c.mul(sa)),C=c.mul(ca).add(rho.mul(sa)),p=pRef(t);return {t,x:[...scale(p,R),C],z:C.sub(c),p,zz}}
function run(kind,H,low=false){
 let h=p2(-H),gamma=h.pow(2),delta=h.pow(3),s=low?p2(-5*H/4):h.div(2),pars=kind==='double'?[-3,-2,-1,1,2,3,4].map(q0=>q(q0)):[-3,-2,-1,0,1,2,3].map(q0=>q(q0));
 // use moderate nonzero nodes not all symmetric in normalized polynomial rows
 if(kind==='double')pars=[q(-3),q(-2),q(-1,3),q(1,2),q(1),q(2),q(3)];
 else pars=[q(-3),q(-1,2),q(-1,3),q(0),q(1,2),q(2),q(3)];
 const Z=t=>kind==='double'?q(1).div(q(1).sub(circ(t)[0])):t.sign()?q(1).div(t):q(0);
 let R=pars.map(pRef),zz=pars.map(Z),ref=Array.from({length:14},(_,j)=>kind==='double'?(j===0?q(-1):j===10?q(1):j===11?q(-1).div(rC):q(0)):(j===2?q(-1).div(rC):j===10?q(1):j===11?q(-1).div(rC):q(0)));
 let T=R.map((p,j)=>ff(p,zz[j]));assert(T.every(r=>dot(r,ref).eq(0)));let mat=T.map(a=>a.slice()),piv=[],row=0;
 for(let col=0;col<14&&row<7;col++){let i=row;while(i<7&&!mat[i][col].sign())i++;if(i===7)continue;[mat[i],mat[row]]=[mat[row],mat[i]];let z=mat[row][col];mat[row]=mat[row].map(v=>v.div(z));for(let k=row+1;k<7;k++)if(mat[k][col].sign()){let v=mat[k][col];mat[k]=mat[k].map((a,j)=>a.sub(v.mul(mat[row][j])))}piv.push(col);row++}
 assert(row===7,'unique normalized mixed multiplier rank');
 let orig=pars.map((t,j)=>refPoint(t,zz[j],s)),P=orig.slice();
 let tNear=kind==='double'?p2(-Math.floor(H/5)-3):p2(-Math.floor(H/3)-3),tFar=low?q(1,8):kind==='double'?p2(-Math.floor(H/5)+3):p2(-Math.floor(H/3)+3);
 for(let t of [tNear,min(q(1,2),tFar)]){let z=s.mul(Z(t)),qv=qNearHeight(z);P.push(baseline(t,qv))}
 // small general perturbation of an anchor in the normal direction, for actual weighted mean control
 let p=orig[0];P.push(refPoint(p.t.add(delta.div(13)),p.zz.add(delta.div(s.mul(17))),s));
 assert(P.every(p=>norm2(p.x).eq(1)));let TT=orig.map(p=>ff(p.x.slice(0,3).map(v=>v.div(rho)),p.z.div(s))),M0=TT.map(r=>piv.map(j=>r[j])),corr=solve(M0,TT.map(r=>dot(r,ref).neg())),ar=ref.slice();for(let j=0;j<7;j++){assert(corr[j].abs().cmp(s.mul(1000))<=0);ar[piv[j]]=ar[piv[j]].add(corr[j])}assert(TT.every(r=>dot(r,ar).eq(0)));
 let EV=orig.map(z=>ev(z.x)),V=P.map(z=>ev(z.x)),G=gram(EV),pr=V.map(v=>solve(G,EV.map(a=>dot(a,v)))),res=V.map((v,i)=>sub(v,EV.reduce((a,b,j)=>add(a,scale(b,pr[i][j])),Array(14).fill(q(0))))),er=res.map(t=>q(1).add(l1(t).div(delta))),W=pr.map((a,i)=>a.map(v=>v.div(er[i])));
 let basis=[],best=null,volumeChecks=0;comb(P.length,7,ix=>{let d=det(ix.map(i=>W[i])).abs();volumeChecks++;if(best===null||d.cmp(best)>0){best=d;basis=ix}});assert(basis.join(',')==='0,1,2,3,4,5,6','actual original anchor basis');let copies=Qsum(er.slice(7)).floor()+1n,mean=q(7n*copies).add(Qsum(er.slice(7))).div(q(7n*copies+BigInt(P.length-7)));assert(mean.cmp(q(8,7))<=0);
 let AV=basis.map(i=>V[i]),M=Array.from({length:7},(_,j)=>basis.map(i=>W[i][j])),checks={cramer:0,recon:0,exactRows:0,trueRow:0,heightMoment:0,tiltResidual:0,nearPole:0,regularBracket:0,bisections:0,curveNear:0,margin:0},controls=[],pole=[rho.mul(rC),q(0),rho.mul(a),c];
 for(let i=0;i<P.length;i++){let a0=solve(M,W[i]);for(let v of a0){assert(v.abs().cmp(1)<=0);checks.cramer++}let w=a0.map((v,j)=>v.mul(er[i]).div(er[basis[j]])),diff=sub(V[i],AV.reduce((s,v,j)=>add(s,scale(v,w[j])),Array(14).fill(q(0))));assert(l1(diff).cmp(er[i].mul(delta).mul(8))<=0);checks.recon++;
  let p=P[i],y=p.x.slice(0,3).map(v=>v.div(rho)),zeta=p.z.div(s),F=dot(ar,ff(y,zeta)).mul(s);if(i<7){assert(F.eq(0));checks.exactRows++}
  assert(F.abs().cmp(er[i].mul(delta).mul(1000))<=0);checks.trueRow++;assert(p.z.pow(2).cmp(er[i].mul(s.pow(2).add(delta)).mul(1000))<=0);checks.heightMoment++;assert(p.x[2].sub(w0).add(k.mul(p.z)).abs().cmp(er[i].mul(gamma).mul(1000))<=0);checks.tiltResidual++;
  if(i===7){let dist=norm2(sub(p.x,pole));assert(dist.cmp(er[i].mul(h).mul(1000).pow(2))<=0);checks.nearPole++;controls.push({branch:'near_double_root',t:p.t.str(),zOverHFloor1e6:p.z.abs().div(h).mul(1000000).floor().toString(),eTimesHFloor1e6:er[i].mul(h).mul(1000000).floor().toString(),distance2OverBudget2Floor1e6:dist.div(er[i].mul(h).pow(2)).mul(1000000).floor().toString()})}
  if(i===8){let t=p.t,param=p.qv,fn=qv=>{let x=baseline(t,qv);return dot(ar,ff(x.x.slice(0,3).map(v=>v.div(rho)),x.z.div(s))).mul(s)},f=fn(param),width=f.abs().add(delta).div(t.pow(2)).mul(64),lo=param.sub(width),hi=param.add(width),expand=0;
   while(fn(lo).sign()*fn(hi).sign()>0&&expand<16){width=width.mul(2);lo=param.sub(width);hi=param.add(width);expand++}let fl=fn(lo),fh=fn(hi);assert(fl.sign()*fh.sign()<=0,'exact root bracket');checks.regularBracket++;
   while(hi.sub(lo).cmp(gamma.div(1024))>0){let mid=lo.add(hi).div(2),fm=fn(mid);if(!fm.sign()){lo=hi=mid;break}if(fm.sign()===fl.sign())lo=mid;else hi=mid;checks.bisections++}let r=baseline(t,lo.add(hi).div(2)),dist=norm2(sub(p.x,r.x));assert(dist.cmp(er[i].mul(gamma).mul(1000).pow(2))<=0);checks.curveNear++;controls.push({branch:'fixed_angle',t:t.str(),zOverT2Floor1e6:p.z.abs().div(t.pow(2)).mul(1000000).floor().toString(),eTimesHFloor1e6:er[i].mul(h).mul(1000000).floor().toString(),physicalCurveError2OverBudget2Floor1e6:dist.div(er[i].mul(gamma).pow(2)).mul(1000000).floor().toString(),expand})}
 }
 let tests=0;for(let d of [[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1],[1,2,0,2],[-2,1,3,1]]){let u=d.map(v=>q(v,8)),score=P.map(p=>dot(p.x,u)),ss=score.slice().sort((a,b)=>a.cmp(b));for(let j=1;j<P.length;j++)if(ss[j].sub(ss[j-1]).cmp(gamma.mul(2))>=0){let off=ss[j].add(ss[j-1]).div(-2);tests++;for(let x of score){assert(x.add(off).abs().cmp(gamma)>=0);checks.margin++}}}
 return {kind,H,lowScale:low,uniqueLabels:P.length,basis,volumeChecks,anchorCopies:copies.toString(),meanFloor1e6:mean.mul(1000000).floor().toString(),normalizedRank:row,piv,tests,controls,checks}
}
let banks=[run('double',20),run('simple',24),run('double',32,true),run('simple',32,true)];console.log(JSON.stringify({banks,totals:{uniqueLabels:banks.reduce((s,b)=>s+b.uniqueLabels,0),volumeChecks:banks.reduce((s,b)=>s+b.volumeChecks,0),tests:banks.reduce((s,b)=>s+b.tests,0),...Object.fromEntries(Object.keys(banks[0].checks).map(k=>[k,banks.reduce((s,b)=>s+b.checks[k],0)]))}},null,2));