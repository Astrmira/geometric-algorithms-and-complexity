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

const S3=y=>{let L=norm2(y);return [...scale(y,q(2)),q(1).sub(L)].map(v=>v.div(q(1).add(L)))};
const S2=(t,y)=>{let L=t.pow(2).add(y.pow(2));return [t.mul(2),y.mul(2),q(1).sub(L)].map(v=>v.div(q(1).add(L)))};
function Hstock(t,y,rho,c,s=q(0)){let p=S2(t,y),den=q(1).add(s.pow(2)),ca=q(1).sub(s.pow(2)).div(den),sa=s.mul(2).div(den),R=rho.mul(ca).sub(c.mul(sa)),C=c.mul(ca).add(rho.mul(sa));return [...scale(p,R),C]}
function bank(kind,H){
 let h=p2(-H),gamma=h.pow(2),delta=h.pow(3),D=p2(-H/2),P=[],sig=q(0),rho=q(4,5),c=q(3,5),YS,D2=q(0);
 if(kind==='simplex'){
  YS=[[0,0,0],[1,0,0],[0,1,0],[0,0,1],[2,1,1],[-1,1,0],[1,0,-1]].map(v=>v.map(z=>D.mul(z)));
  P=YS.map(S3);for(let j of [1,5])P.push(S3(add(YS[j],[delta.div(13),delta.div(17),delta.div(19)])));c=q(0)
 }else if(kind==='radius'){
  YS=[[0,0,0],[1,0,0],[0,1,0],[0,0,1],[2,1,1],[-1,1,0],[1,0,-1]].map(v=>v.map(z=>h.mul(z)));
  P=YS.map(S3);for(let j of [1,5])P.push(S3(add(YS[j],[delta.div(13),delta.div(17),delta.div(19)])));c=q(0)
 }else{
  let keys=[[0,0],[1,0],[0,1],[1,1],[-1,1],[1,-1],[2,1]].map(v=>v.map(z=>q(z,8)));
  if(kind==='nearflat')sig=gamma.div(8*H);
  P=keys.map(([t,y],j)=>Hstock(t,y,rho,c,sig.mul(q((j*3)%7-3,8))));
  for(let j of [1,5])P.push(Hstock(keys[j][0].add(delta.div(13)),keys[j][1].add(delta.div(17)),rho,c,sig.mul(q((j*3)%7-3,8)).add(delta.div(19))));
 }
 assert(P.every(x=>norm2(x).eq(1)));let EV=P.slice(0,7).map(ev),V=P.map(ev),G=gram(EV),pr=V.map(v=>solve(G,EV.map(a=>dot(a,v)))),res=V.map((v,i)=>sub(v,EV.reduce((a,b,j)=>add(a,scale(b,pr[i][j])),Array(14).fill(q(0))))),er=res.map(t=>q(1).add(l1(t).div(delta))),W=pr.map((a,i)=>a.map(v=>v.div(er[i])));
 let best=null,basis=[],volumeChecks=0;comb(P.length,7,ix=>{let d=det(ix.map(i=>W[i])).abs();volumeChecks++;if(best===null||d.cmp(best)>0){best=d;basis=ix}});
 assert(basis.join(',')==='0,1,2,3,4,5,6','original seven actual anchors');assert(Qsum(er).div(P.length).cmp(10)<=0,'mean');let A=basis.map(i=>V[i]),M0=Array.from({length:7},(_,j)=>basis.map(i=>W[i][j])),anc=basis.map(i=>P[i]),checks={cramer:0,reconstruct:0,slab:0,simplexVolumeChecks:0,maxVolumeBarycentric:0,altitude:0,lambda:0,complementProduct:0,complementDistance:0,diameterRadius:0,queryMargins:0,roundedSigns:0};D2=max(...anc.flatMap((x,i)=>anc.slice(i+1).map(y=>norm2(sub(x,y)))));
 let maxS=null,Sidx=[];comb(anc.length,5,ix=>{let A=Array.from({length:5},(_,i)=>ix.map(j=>i===0?q(1):anc[j][i-1])),vl=det(A).abs();checks.simplexVolumeChecks++;if(maxS===null||vl.cmp(maxS)>0){maxS=vl;Sidx=ix}});
 let maxAlt=null;
 if(maxS.sign()){let A=Array.from({length:5},(_,i)=>Sidx.map(j=>i===0?q(1):anc[j][i-1]));for(let x of anc){let lc=solve(A,[q(1),...x]);for(let d of lc){assert(d.abs().cmp(1)<=0);checks.maxVolumeBarycentric++}}maxAlt=min(...Sidx.map(j=>affDist2(anc[j],Sidx.filter(k=>k!==j).map(k=>anc[k]))))}
 let flat=kind==='flat'||kind==='nearflat',simplex=kind==='simplex',rad=kind==='radius',alt=[],aff=[];
 if(simplex){let base=anc.slice(0,5);aff=Array.from({length:5},(_,i)=>base.map(x=>i===0?q(1):x[i-1]));for(let j=0;j<5;j++){let aa=affDist2(base[j],base.filter((_,i)=>i!==j));assert(aa.cmp(h.pow(2).div(100))>=0);alt.push(aa);checks.altitude++}}
 if(rad)assert(D2.cmp(gamma.mul(100))<=0);if(kind==='nearflat')assert(maxAlt!==null&&maxAlt.cmp(sig.pow(2).mul(100))<=0);
 for(let i=0;i<P.length;i++){let a=solve(M0,W[i]);for(let v of a){assert(v.abs().cmp(1)<=0);checks.cramer++}let w=a.map((v,j)=>v.mul(er[i]).div(er[basis[j]])),d=sub(V[i],A.reduce((s,v,j)=>add(s,scale(v,w[j])),Array(14).fill(q(0))));assert(l1(d).cmp(er[i].mul(delta).mul(8))<=0);checks.reconstruct++;
  if(flat){assert(P[i][3].sub(c).abs().cmp(er[i].mul(sig.add(delta)).mul(100))<=0);checks.slab++}
  if(rad){assert(norm2(sub(P[i],anc[0])).cmp(er[i].mul(D2.add(delta)).mul(100))<=0);checks.diameterRadius++}
  if(simplex){let la=solve(aff,[q(1),...P[i]]),j=la.reduce((m,v,j)=>v.abs().cmp(la[m].abs())>0?j:m,0);assert(Qsum(la).eq(1)&&la[j].abs().cmp(q(1,5))>=0);checks.lambda++;
   let C=[anc[j],anc[5],anc[6]],dd=affDist2(P[i],C);assert(la[j].pow(2).mul(alt[j]).mul(dd).cmp(er[i].mul(delta).mul(100).pow(2))<=0);checks.complementProduct++;assert(dd.cmp(er[i].mul(gamma).mul(10000).pow(2))<=0);checks.complementDistance++}
 }
 let tests=0;for(let dir of [[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1],[2,-1,3,1],[-1,2,1,-1],[1,1,-1,3]]){let u=dir.map(v=>q(v,8)),sc=P.map(x=>dot(x,u)),ss=sc.slice().sort((a,b)=>a.cmp(b));for(let k=1;k<P.length;k++)if(ss[k].sub(ss[k-1]).cmp(gamma.mul(2))>=0){let b=ss[k].add(ss[k-1]).div(-2);tests++;for(let i=0;i<P.length;i++){let s=sc[i].add(b);assert(s.abs().cmp(gamma)>=0);checks.queryMargins++;if(flat){let zz=P[i][3].sub(c),step=gamma.div(8),r=q(zz.div(step).floor()).mul(step),newScore=dot(P[i].slice(0,3),u.slice(0,3)).add(u[3].mul(r.add(c))).add(b);assert(newScore.sign()===s.sign());checks.roundedSigns++}}}}
 return {kind,H,points:P.length,basis,volumeChecks,tests,actualMeanFloor1e6:Qsum(er).div(P.length).mul(1000000).floor().toString(),rhoSigmaOverGamma:sig.div(gamma).str(),maxVolumeSimplexMinAltitudeSquaredOverGamma:maxAlt===null?null:maxAlt.div(gamma).str(),minAltitudeSquaredOverGamma:simplex?min(...alt).div(gamma).str():null,checks};
}
function ceilLogQ(x){let e=Math.max(0,x.n.toString(2).length-x.d.toString(2).length);while(p2(e).cmp(x)<0)e++;return e}
function layerControls(){let arr=[];for(let H of [10,100,1000]){let J=3*H+8,B0=1+ceilLogQ(q(2+2*H)),A=q(1,1+ceilLogQ(q(2+B0))),sum=q(0),first=0,mid=0,tail=0;for(let j=0;j<=J;j++){let E=p2(j),AE=A.mul(E);if(AE.cmp(1)<=0)first++;else if(AE.cmp(B0)<=0)mid++;else tail++;let f=min(q(1).add(AE),q(B0+ceilLogQ(q(2).add(AE))));sum=sum.add(f.div(E))}assert(sum.cmp(10)<=0);arr.push({H,J,B0,A:A.str(),lowLayers:first,middleLayers:mid,tailLayers:tail,exactSumBoundFloor1e6:sum.mul(1000000).floor().toString()})}return arr}
let banks=[bank('flat',20),bank('nearflat',30),bank('simplex',20),bank('radius',20)];console.log(JSON.stringify({banks,layerControls:layerControls(),totals:{points:banks.reduce((s,b)=>s+b.points,0),volumeChecks:banks.reduce((s,b)=>s+b.volumeChecks,0),tests:banks.reduce((s,b)=>s+b.tests,0),...Object.fromEntries(Object.keys(banks[0].checks).map(k=>[k,banks.reduce((s,b)=>s+b.checks[k],0)]))}},null,2));