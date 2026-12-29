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

const cr=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const unit3=j=>Array.from({length:3},(_,i)=>q(i===j?1:0));
const largest=A=>A.reduce((m,x,i)=>x.abs().cmp(A[m].abs())>0?i:m,0);
const stereo=y=>{let L=norm2(y);return [...scale(y,q(2)),q(1).sub(L)].map(x=>x.div(q(1).add(L)))};
function plane(A){let v=sub(A[1],A[0]),u=sub(A[2],A[0]),n=cr(v,u);if(!norm2(n).sign()){if(!norm2(v).sign())v=u;if(!norm2(v).sign())n=unit3(2);else for(let j=0;j<3;j++){n=cr(v,unit3(j));if(norm2(n).sign())break}}
 const l=largest(n);n=scale(n,q(1).div(n[l]));let c=dot(n,A[0]);assert(A.every(a=>dot(n,a).eq(c)));return {n,c,l,k:[0,1,2].filter(j=>j!==l)}}
function run(name,exp,Z){
 const D=p2(-exp),gamma=D.pow(4),g=gamma.div(D.pow(2));
 let Y=Z.map(z=>scale(z,D));for(let j=0;j<4;j++)Y.push(add(Y[j],[gamma.div(5),gamma.mul(j%2?1:-1).div(7),gamma.div(9)]));
 let P=Y.map(stereo),zz=Y.map(y=>scale(y,q(1).div(D)));assert(P.every(x=>norm2(x).eq(1)));
 let A0=P.slice(0,4),V=P.map(ev),E=A0.map(ev),G=gram(E),pr=V.map(v=>solve(G,E.map(a=>dot(a,v))));
 let res=V.map((v,i)=>sub(v,E.reduce((a,b,j)=>add(a,scale(b,pr[i][j])),Array(14).fill(q(0)))));
 let er=res.map(t=>q(1).add(l1(t).div(gamma))),W=pr.map((a,i)=>a.map(v=>v.div(er[i]))),best=null,basis=[],volumeChecks=0;
 comb(P.length,4,ix=>{let d=det(ix.map(i=>W[i])).abs();volumeChecks++;if(best===null||d.cmp(best)>0){best=d;basis=ix}});
 let A=basis.map(i=>V[i]),Za=basis.map(i=>zz[i]),M=Array.from({length:4},(_,j)=>basis.map(i=>W[i][j])),planes=Za.map((_,j)=>plane(Za.filter((_,k)=>k!==j)));
 let cramer=0,reconstruction=0,quadratic=0,affineFactorChecks=0,planeChecks=0,scoreChecks=0,marginChecks=0,gridChecks=0,selectedParts=[];
 let diam2=max(...Za.flatMap((a,i)=>Za.slice(i+1).map(b=>norm2(sub(a,b)))));assert(diam2.cmp(q(1,4))>=0);
 let maxDistRatio=q(0);
 for(let i=0;i<P.length;i++){
   const a=solve(M,W[i]);for(let el of a){assert(el.abs().cmp(1)<=0);cramer++}
   let w=a.map((v,j)=>v.mul(er[i]).div(er[basis[j]])),diff=sub(V[i],A.reduce((s,b,j)=>add(s,scale(b,w[j])),Array(14).fill(q(0))));
   assert(l1(diff).cmp(er[i].mul(gamma).mul(5))<=0);reconstruction++;
   let j=Za.reduce((m,a,j)=>norm2(sub(zz[i],a)).cmp(norm2(sub(zz[i],Za[m])))>0?j:m,0);
   let dz=sub(zz[i],Za[j]),k=largest(dz);assert(dz[k].abs().cmp(q(1,8))>=0,'far anchor coordinate');
   let H=planes[j],wz=dot(H.n,zz[i]).sub(H.c),Gz=dz[k];selectedParts.push({j,wz});let L=norm2(Y[i]);
   let f=x=>dot(H.n,x.slice(0,3)).div(D.mul(2)).sub(H.c.mul(q(1).add(x[3])).div(2));
   let gfun=x=>x[k].div(D.mul(2)).sub(Za[j][k].mul(q(1).add(x[3])).div(2));
   for(let l=0;l<4;l++){assert(f(P[basis[l]]).mul(gfun(P[basis[l]])).eq(0));affineFactorChecks++}
   assert(f(P[i]).mul(gfun(P[i])).eq(wz.mul(Gz).div(q(1).add(L).pow(2))));quadratic++;
   let ratio=wz.abs().div(er[i].mul(g));maxDistRatio=max(maxDistRatio,ratio);assert(ratio.cmp(1000)<=0);planeChecks++;
 }
 let mean=Qsum(er).div(P.length);assert(mean.cmp(4)<=0,'mean exact');
 // Unit near-radial physical test directions; offsets between physical scores with actual margin at least gamma.
 let testCount=0;
 for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)for(let c=-2;c<=2;c++){
  let u0=stereo(scale([q(a,4),q(b,4),q(c,4)],D));assert(norm2(u0).eq(1));
  for(let sign of [1,-1]){
   let u=scale(u0,q(sign)),sc=P.map(x=>dot(u,x)),Vsort=sc.slice().sort((a,b)=>a.cmp(b));
   for(let k=1;k<Vsort.length;k++){
    let delta=Vsort[k].sub(Vsort[k-1]);if(delta.cmp(gamma.mul(2))<0)continue;
    let B=Vsort[k].add(Vsort[k-1]).div(-2),alpha=B.sub(u[3]),v=scale(u.slice(0,3),q(2).div(D)),beta=B.add(u[3]).div(D.pow(2));
    assert(alpha.abs().cmp(1)>=0&&alpha.abs().cmp(2)<=0);
    testCount++;
    for(let i=0;i<P.length;i++){
      let actual=sc[i].add(B);assert(actual.abs().cmp(gamma)>=0);marginChecks++;
      let z=zz[i],Qz=norm2(z),raw=alpha.mul(Qz).add(dot(v,z)).add(beta);
      assert(raw.eq(actual.mul(q(1).add(norm2(Y[i]))).div(D.pow(2))));scoreChecks++;
      let {j,wz}=selectedParts[i],H=planes[j],ell=H.l,zSmall=H.k.map(k=>z[k]),vSmall=H.k.map(k=>v[k].sub(v[ell].mul(H.n[k]))),beta2=beta.add(v[ell].mul(H.c));
      let reconstructed=alpha.mul(Qz).add(dot(vSmall,zSmall)).add(beta2).add(v[ell].mul(wz));assert(reconstructed.eq(raw));
      let e=q(1);while(e.cmp(er[i])<0)e=e.mul(2);
      let den=e.mul(16384),r=v[ell].div(alpha),r0=q(r.mul(den).floor()).div(den),sheared=alpha.mul(Qz.add(r0.mul(wz))).add(dot(vSmall,zSmall)).add(beta2);
      assert(sheared.sign()===actual.sign()&&sheared.sub(raw).abs().cmp(g.div(4))<=0);gridChecks++;
    }
   }
  }
 }
 return {name,exp,points:P.length,basis,volumeChecks,cramer,reconstruction,quadratic,affineFactorChecks,planeChecks,testCount,scoreChecks,marginChecks,gridChecks,meanFloor1e6:mean.mul(1000000).floor().toString(),maxPlaneErrorRatioFloor1e6:maxDistRatio.mul(1000000).floor().toString(),partSizes:planes.map((_,j)=>selectedParts.filter(x=>x.j===j).length)};
}
let h=p2(-10);
const banks=[
run("three-dimensional anchor shape",6,[[q(0),q(0),q(0)],[q(1),q(0),q(0)],[q(2,3),q(1,16),q(0)],[q(1,3),q(0),q(1,32)]]),
run("two nearly aligned coalescing pairs",12,[[q(0),q(0),q(0)],[h,q(0),q(0)],[q(1),q(0),q(0)],[q(1),h.div(10),h.pow(2)]])];
console.log(JSON.stringify({banks,totals:Object.fromEntries(["points","volumeChecks","cramer","reconstruction","quadratic","affineFactorChecks","planeChecks","testCount","scoreChecks","marginChecks","gridChecks"].map(k=>[k,banks.reduce((s,b)=>s+b[k],0)]))},null,2));
