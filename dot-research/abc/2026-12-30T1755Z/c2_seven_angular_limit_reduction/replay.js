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


const z=q(0),one=q(1),zero=z, E=(k,s=1)=>Array.from({length:4},(_,i)=>q(i===k?s:0));
function rot(p,u,t){let d=one.add(t.pow(2)),c=one.sub(t.pow(2)).div(d),s=t.mul(2).div(d);assert(dot(p,u).eq(0)&&norm2(p).eq(1)&&norm2(u).eq(1));return add(scale(p,c),scale(u,s))}
function sphere(u){let d=one.add(norm2(u));return [...scale(u,q(2).div(d)),one.sub(norm2(u)).div(d)]}
function rankRows(A){A=A.map(r=>r.slice());let r=0;for(let j=0;j<A[0].length&&r<A.length;j++){let i=r;while(i<A.length&&!A[i][j].sign())i++;if(i===A.length)continue;[A[i],A[r]]=[A[r],A[i]];let v=A[r][j];for(let k=r+1;k<A.length;k++)if(A[k][j].sign()){let b=A[k][j].div(v);A[k]=A[k].map((a,l)=>a.sub(b.mul(A[r][l])))}r++}return r}
function angleGram(P){let best=z,found=null,count=0;for(let i=0;i<P.length;i++){let J=[...Array(P.length).keys()].filter(j=>j!==i);comb(J.length,3,ix=>{let js=ix.map(j=>J[j]),D=js.map(j=>sub(P[j],P[i])),v=det(gram(D)).div(D.reduce((a,d)=>a.mul(norm2(d)),one));assert(v.cmp(0)>=0&&v.cmp(one)<=0);if(v.cmp(best)>0){best=v;found=[i,...js]}count++})}return {best,found,count}}
function tripletAngle(P,ix){let [a,b,c,d]=ix.map(i=>P[i]),v=sub(b,a),u=sub(c,a),w=sub(d,a),p=sub(u,scale(v,dot(u,v).div(norm2(v)))),r=sub(w,scale(v,dot(w,v).div(norm2(v)))),sin2=one.sub(dot(p,r).pow(2).div(norm2(p).mul(norm2(r))));return {sin2,chord2:norm2(v)}}
function bank(H,kind){
 let h=p2(-H),t=p2(-H/2),D=p2(-H/2),sig=p2(-3*H/4),A=E(0),B=E(0,-1),C=E(1),P,ix=null;
 if(kind==="threeTangential")P=[A,B,C,E(1,-1),rot(A,E(1),t),rot(A,E(1),t.neg()),rot(B,E(1),t)];
 if(kind==="threeTransverse")P=[A,B,C,E(1,-1),rot(A,E(2),t),rot(A,E(1),t.neg()),rot(B,E(1),t)];
 if(kind==="twoFans") {P=[A,B,rot(A,E(1),t),rot(B,E(2),t),rot(A,E(1),t.mul(-2)),rot(B,E(2),t.mul(3)),rot(A,E(1),t.mul(4))];ix=[0,1,2,3]}
 if(kind==="shrinkingFans"){P=[[D,z,z],[D.neg(),z,z],[D,sig,z],[D.neg(),z,sig],[D,sig.mul(-2),z],[D.neg(),z,sig.mul(3)],[D,sig.mul(4),z]].map(sphere);ix=[0,1,2,3]}
 assert(P.every(x=>norm2(x).eq(1)));assert(new Set(P.map(p=>p.map(v=>v.str()).join(','))).size===P.length);
 let a=angleGram(P),r=ix?tripletAngle(P,ix):null,rank=rankRows(P.map(ev));
 if(kind==="threeTangential")assert(a.best.eq(0));
 if(kind==="threeTransverse")assert(a.best.cmp(q(1,10))>=0);
 if(r){assert(a.best.cmp(q(1,10))<0&&r.sin2.cmp(q(9,10))>=0);if(kind==="twoFans")assert(r.chord2.eq(q(4)));else assert(r.chord2.cmp(q(1,10))<0)}
 return {H,kind,fullEvaluationRank:rank,angleStarsEnumerated:a.count,maxDirectionGramDetFloor1e12:a.best.mul(1000000000000n).floor().toString(),bestStar:a.found,tripletSin2Floor1e6:r?r.sin2.mul(1000000).floor().toString():null,chord2:r?r.chord2.str():null};
}
let banks=[];for(let H of [20,40,80])for(let kind of ["threeTangential","threeTransverse","twoFans","shrinkingFans"])banks.push(bank(H,kind));
console.log(JSON.stringify({banks,totalStars:banks.reduce((s,x)=>s+x.angleStarsEnumerated,0)},null,2));