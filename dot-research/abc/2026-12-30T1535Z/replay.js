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


const one=q(1),zero=q(0),rho=q(4,5),c=q(3,5),mu=q(2,3);
function sphere(u,v){let d=one.add(u.pow(2)).add(v.pow(2));return [u.mul(2).div(d),v.mul(2).div(d),one.sub(u.pow(2)).sub(v.pow(2)).div(d)]}
let pars=[[q(0),q(0)],[q(1,3),q(1,2)],[q(-1),q(1,4)],[q(2,3),q(-4,5)],[q(3,2),q(2,3)]],R=pars.map(([u,v])=>sphere(u,v));let minVol=null,centerVolumes=0;comb(5,4,ix=>{let v=det(ix.map(j=>[one,...R[j]])).abs();assert(v.sign());if(minVol===null||v.cmp(minVol)<0)minVol=v;centerVolumes++});
function point(p,z,s,ext=zero){let alpha=s.mul(z).div(rho.mul(2)).add(ext),den=one.add(alpha.pow(2)),ca=one.sub(alpha.pow(2)).div(den),sa=alpha.mul(2).div(den),r=rho.mul(ca).sub(c.mul(sa)),C=c.mul(ca).add(rho.mul(sa));return [...scale(p,r),C]}
function spin(p,t){let den=one.add(t.pow(2)),ca=one.sub(t.pow(2)).div(den),sa=t.mul(2).div(den);return [p[0].mul(ca).sub(p[1].mul(sa)),p[0].mul(sa).add(p[1].mul(ca)),p[2]]}
function projRows(vs){let M=gram(vs),n=vs[0].length;return Array.from({length:n},(_,i)=>{let cs=solve(M,vs.map(v=>v[i]));return Array.from({length:n},(_,j)=>Qsum(cs.map((x,k)=>x.mul(vs[k][j]))))})}
function frob2(A,B){return Qsum(A.flatMap((r,i)=>r.map((v,j)=>v.sub(B[i][j]).pow(2))))}
function run(H,kind){
 let h=p2(-H),gamma=h.pow(2),delta=h.pow(3),s=h.div(2),t=p2(-H/2),u=t,v=t,aa=q(0),bb=q(0),PR,ZZ=[0,-3,2,-1,4].map(v=>q(v));
 if(kind==="near"){u=h.div(2);v=h;PR=[...R,sphere(u,zero),sphere(zero,v)];aa=q(1);bb=q(3)}
 if(kind==="independent"){u=t;v=p2(-3*H/4);PR=[...R,sphere(u,zero),sphere(zero,v)];aa=q(1);bb=q(-2)}
 if(kind==="pure-close-extra"){u=p2(-H/4);v=u.add(h.pow(3));PR=[...R,sphere(u,mu.mul(u.pow(2))),sphere(v,mu.mul(v.pow(2)))];aa=zero;bb=zero}
 if(kind==="normal-dominated"){u=p2(-H/4);v=h.pow(2);PR=[...R,sphere(u,zero),sphere(v,zero)];aa=zero;bb=q(3)}
 if(kind==="mixed-second"){u=t;v=t.mul(2);PR=[...R,sphere(u,mu.mul(u.pow(2))),sphere(v,mu.mul(v.pow(2)))];aa=u.pow(2).div(s);bb=v.pow(2).div(s)}
 ZZ.push(aa,bb);let P=PR.map((p,j)=>point(p,ZZ[j],s)),orig=P.slice();for(let j of [2,4])P.push(point(spin(PR[j],h.pow(8).mul(23)),ZZ[j],s,h.pow(8).mul(17)));assert(P.every(x=>norm2(x).eq(1)));
 let cluster=[0,5,6],a0,a1,a2,dist2=null,closest2=null;comb(3,2,ix=>{let v0=norm2(sub(P[cluster[ix[0]]],P[cluster[ix[1]]]));assert(v0.sign());if(dist2===null||v0.cmp(dist2)>0){dist2=v0;a0=cluster[ix[0]];a1=cluster[ix[1]];a2=cluster.find(j=>j!==a0&&j!==a1)}if(closest2===null||v0.cmp(closest2)<0)closest2=v0});
 let d=sub(P[a1],P[a0]),r=l1(d),rel=sub(P[a2],P[a0]),lam=dot(rel,d).div(norm2(d)),w=sub(rel,scale(d,lam)),geom=lam.mul(one.sub(lam)).mul(r.pow(2)),D=max(l1(w),geom),theta=geom.div(D),omega=scale(w,one.div(D)),vv=scale(d,one.div(r));
 assert(lam.cmp(0)>0&&lam.cmp(1)<0&&dot(w,d).eq(0)&&D.sign()&&max(theta,l1(omega)).eq(1));assert(dot(P[a0],omega).mul(2).sub(theta.mul(norm2(vv))).add(scale(w,one.div(D)).reduce((s,v,j)=>s.add(v.mul(w[j])),zero)).add(dot(d,w).mul(lam).mul(2).div(D)).eq(0));
 let U=projRows([d,w]),minPlane=null,planeChecks=0;comb(4,2,ix=>{let x=ix[0]+1,y=ix[1]+1,V=projRows([ [...sub(R[x],R[0]),zero], [...sub(R[y],R[0]),zero]]),f=frob2(U,V);assert(f.sign());if(minPlane===null||f.cmp(minPlane)<0)minPlane=f;planeChecks++});
 assert(minPlane.cmp(q(1,1000))>=0);
 let EV=orig.map(ev),V=P.map(ev),S1=scale(sub(EV[a1],EV[a0]),one.div(r)),S2=scale(sub(sub(EV[a2],scale(EV[a0],one.sub(lam))),scale(EV[a1],lam)),one.div(D)),trans=[EV[a0],...EV.slice(1,5),S1,S2],gd=det(gram(trans));assert(gd.sign()>0&&gd.cmp(q(1,1000000000000000000n))>0);assert(l1(S1).cmp(q(100))<=0&&l1(S2).cmp(q(100))<=0);
 let GG=gram(EV),pr=V.map(v=>solve(GG,EV.map(a=>dot(a,v)))),res=V.map((v,i)=>sub(v,EV.reduce((w,b,j)=>add(w,scale(b,pr[i][j])),Array(14).fill(zero)))),er=res.map(t=>one.add(l1(t).div(delta))),W=pr.map((u,i)=>u.map(v=>v.div(er[i])));
 let basis=[],best=null,volumeChecks=0;comb(P.length,7,ix=>{let dd=det(ix.map(i=>W[i])).abs();volumeChecks++;if(best===null||dd.cmp(best)>0){best=dd;basis=ix}});assert(cluster.every(j=>basis.includes(j)));
 let copies=Qsum(er.slice(7)).floor()+1n,mean=q(7n*copies).add(Qsum(er.slice(7))).div(q(7n*copies+BigInt(P.length-7)));assert(mean.cmp(q(8,7))<=0);let AV=basis.map(i=>V[i]),M=Array.from({length:7},(_,j)=>basis.map(i=>W[i][j])),checks={cramer:0,recon:0,margin:0};
 for(let i=0;i<P.length;i++){let u=solve(M,W[i]);for(let v of u){assert(v.abs().cmp(1)<=0);checks.cramer++}let ww=u.map((v,j)=>v.mul(er[i]).div(er[basis[j]])),dif=sub(V[i],AV.reduce((w,v,j)=>add(w,scale(v,ww[j])),Array(14).fill(zero)));assert(l1(dif).cmp(er[i].mul(delta).mul(8))<=0);checks.recon++}
 let tests=0;for(let d0 of [[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1],[1,2,0,2],[-2,1,3,1]]){let u=d0.map(v=>q(v,8)),score=P.map(p=>dot(u,p)),ss=score.slice().sort((a,b)=>a.cmp(b));for(let j=1;j<P.length;j++)if(ss[j].sub(ss[j-1]).cmp(gamma.mul(2))>=0){let off=ss[j].add(ss[j-1]).div(-2);tests++;for(let x of score){assert(x.add(off).abs().cmp(gamma)>=0);checks.margin++}}}
 return {H,kind,farSquaredOverH2Floor:dist2.div(gamma).floor().toString(),closestSquaredOverH2Floor:closest2.div(gamma).floor().toString(),thetaFloor1e6:theta.mul(1000000).floor().toString(),omegaNorm1Floor1e6:l1(omega).mul(1000000).floor().toString(),omegaHeightFloor1e6:omega[3].mul(1000000).floor().toString(),firstHeightFloor1e6:vv[3].mul(1000000).floor().toString(),minPlaneFrobSquaredFloor1e6:minPlane.mul(1000000).floor().toString(),normalizedGramDetFloor1e9:gd.mul(1000000000).floor().toString(),points:P.length,basis,planeChecks,volumeChecks,tests,checks}
}
let banks=["near","independent","pure-close-extra","normal-dominated","mixed-second"].map(k=>run(20,k));banks.push(run(40,"pure-close-extra"),run(40,"normal-dominated"),run(40,"mixed-second"));
console.log(JSON.stringify({centerVolumes,minVolume:minVol.str(),banks,totals:{points:banks.reduce((s,b)=>s+b.points,0),planeChecks:banks.reduce((s,b)=>s+b.planeChecks,0),volumeChecks:banks.reduce((s,b)=>s+b.volumeChecks,0),tests:banks.reduce((s,b)=>s+b.tests,0),...Object.fromEntries(Object.keys(banks[0].checks).map(k=>[k,banks.reduce((s,b)=>s+b.checks[k],0)]))}},null,2));