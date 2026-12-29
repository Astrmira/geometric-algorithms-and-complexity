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


const ONE=q(1),ZERO=q(0);
function chart(t,y,z){let L=t.pow(2).add(y.pow(2)).add(z.pow(2)),W=ONE.add(L),x=[t.mul(2).div(W),y.mul(2).div(W),z.mul(2).div(W),ONE.sub(L).div(W)];assert(norm2(x).eq(1));return {t,y,z,L,W,x}}
function features(P){let {t,y,z,L,W}=P,A=[ONE,t,L,y,z,t.mul(L),t.mul(y),t.mul(z),L.pow(2),L.mul(y),L.mul(z),y.pow(2),y.mul(z),z.pow(2)];return A.map(v=>v.div(W.pow(2)))}
const keep=new Set([0,1,2,3]);
function bank(m){
 const s=p2(-m),delta=s.pow(3),tc=s.mul(q(3,2)),a=chart(tc,ZERO,ZERO).x,flatHeight=chart(tc,ZERO,ZERO).x[3],rows=33;
 let count=0,originalChecks=0,maximum=ZERO,withThinHeight=0,tangentHits=0,horizontalHits=0,curveBandHits=0,diameterHits=0,nonplane=0;
 for(let i=0;i<rows;i++)for(let j=0;j<rows;j++){
    let t=s.mul(ONE.add(q(i,rows-1))),y=s.pow(2).mul(q(2*j-(rows-1),rows-1)),P=chart(t,y,ZERO);count++;
    let v=features(P);for(let k=0;k<14;k++)if(!keep.has(k)){assert(v[k].abs().cmp(delta.mul(64))<=0,"ten genuine residual columns");maximum=max(maximum,v[k].abs().div(delta));originalChecks++}
    // Tangent plane at t0, y0=0, with normal a in z=0 three-space.
    if(ONE.sub(dot(a,P.x)).abs().cmp(delta)<=0)tangentHits++;
    // Horizontal two-plane in z=0 and x4 fixed.
    if(P.x[3].sub(flatHeight).abs().cmp(delta)<=0)horizontalHits++;
    // Every label within delta of the great-circle y=0 curve must pass this necessary x2 coordinate bound.
    if(P.x[1].abs().cmp(delta)<=0)curveBandHits++;
    if(norm2(sub(P.x,a)).cmp(delta)<=0)diameterHits++;
    // Also exercise independent thin height z at each fifth key sample.
    if((i+j)%5===0){for(let z of [delta,delta.neg()]){let X=chart(t,y,z),v=features(X);for(let k=0;k<14;k++)if(!keep.has(k)){assert(v[k].abs().cmp(delta.mul(64))<=0,"thin-z residual");originalChecks++};withThinHeight++;assert(X.x[2].abs().cmp(delta.mul(2))<=0);}}
 }
 // Any nonzero physical normal within the z=0 3-space produces nonzero chart polynomial at scale s².
 let planeCoeffChecks=0;
 for(let v of [[q(1),ZERO,ZERO,ZERO],[ZERO,q(1),ZERO,ZERO],[ZERO,ZERO,q(1),q(-1)],[q(3,5),ZERO,q(4,5),q(-4,5)],[ZERO,q(3,5),q(4,5),q(-4,5)]]){
    let [a1,a2,a4,b]=v;assert(a1.pow(2).add(a2.pow(2)).add(a4.pow(2)).eq(1));
    let coeff=[b.add(a4),a1.mul(2).mul(s),a2.mul(2).mul(s.pow(2)),b.sub(a4).mul(s.pow(2)),b.sub(a4).mul(s.pow(4))];
    assert(max(...coeff.map(x=>x.abs())).cmp(s.pow(2).div(4))>=0,"scaled nonzero plane polynomial");planeCoeffChecks++;
 }
 return {m,marginalScale:s.str(),residualScale:delta.str(),surfaceLabels:count,thinHeightAdditionalLabels:withThinHeight,originalChecks,maxRawColumnOverDelta:maximum.str(),tangentHits,horizontalHits,curveBandHits,diameterHits,planeCoeffChecks};
}
function shear(){
 const E=q(64),gamma=p2(-24),delta=E.mul(gamma),uStep=gamma.div(delta.mul(64)),P=[],X=[];
 for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){let t=q(i,8),y=q(j,8),z=delta.mul(q((i+j)%3,3));const x=chart(t,y,z).x;P.push([x[0],x[1],x[3],x[2]]);}
 let rowChecks=0,gridProjections=0,finiteQueryChecks=0,queries=0;
 for(let a of [[q(1),q(1,2),ZERO],[p2(-6),p2(-5),ZERO],[ZERO,ZERO,p2(-8)],[q(1,8),q(-1,8),q(1,16)]]){
   let c=q(1,2),u=scale(a,c.div(norm2(a))),uq=u.map(t=>q(t.div(uStep).floor()).mul(uStep));
   let xers=P.map(x=>add(x.slice(0,3),scale(uq,x[3])));gridProjections++;
   for(let i=0;i<P.length;i++){
     let full=dot(a,P[i].slice(0,3)).add(c.mul(P[i][3])),proj=dot(a,xers[i]);assert(full.sub(proj).abs().cmp(gamma.div(4))<=0,"shear score accuracy");rowChecks++;
   }
   for(let sh of [-8,8]){let b=dot(a,P[12].slice(0,3)).add(c.mul(P[12][3])).neg().add(gamma.mul(sh));queries++;
      for(let i=0;i<P.length;i++){let full=dot(a,P[i].slice(0,3)).add(c.mul(P[i][3])).add(b),proj=dot(a,xers[i]).add(b);if(full.abs().cmp(gamma)>=0){assert(full.sign()===proj.sign());finiteQueryChecks++}}
   }
 }
 return {labels:P.length,E:E.str(),gridProjections,queries,rowChecks,finiteQueryChecks};
}
const result={banks:[bank(4),bank(8),bank(12)],shear:shear()};console.log(JSON.stringify(result,null,2));
