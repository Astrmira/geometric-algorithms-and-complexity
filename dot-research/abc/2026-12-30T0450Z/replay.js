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

const zr=(t,Y)=>{let L=t.pow(2).add(norm2(Y));return {t,Y,L,x:[t.mul(2),...scale(Y,q(2)),q(1).sub(L)].map(x=>x.div(q(1).add(L)))}};
const fmt=z=>[q(1),z.t,z.L,z.t.mul(z.L)];
function dd(T,V){if(T.length===1)return V[0];return dd(T.slice(1),V.slice(1)).sub(dd(T.slice(0,-1),V.slice(0,-1))).div(T[T.length-1].sub(T[0]))}
function ddcol(T,V){return T.map((_,i)=>dd(T.slice(0,i+1),V.slice(0,i+1)))}
function run(name,hExp,kind,rough=false){
 let D=p2(-8),h=p2(-hExp),T=kind===0?[q(0),h,D.sub(h),D]:[q(0),h,h.mul(2),D];
 let A=T.map((t,j)=>zr(t,[t.pow(2).add(t.pow(3).div(2)).add(rough&&j===1?h:q(0)),t.pow(2).div(-3).add(t.pow(3).div(5))]));
 assert(A.every(z=>norm2(z.x).eq(1)),'physical sphere');
 let L=A.map(z=>z.L),tL=A.map(z=>z.t.mul(z.L)),dl=ddcol(T,L),dtl=ddcol(T,tL),a=dl[2],b=dl[3],c=dl[1],
 d=a.pow(2).add(T[3].sub(T[2]).mul(a).mul(b)).sub(b.mul(c)),
 detDD=a.mul(dtl[3]).sub(b.mul(dtl[2]));
 assert(d.eq(detDD)&&dtl[2].eq(T[2].mul(a).add(c))&&dtl[3].eq(T[3].mul(b).add(a)),'exact DD identity');
 let rhs=[0,1].map(k=>ddcol(T,A.map(z=>z.Y[k]))),dmax=max(...rhs.flat().map(x=>x.abs()));
 if(!rough)assert(d.cmp(q(1,2))>=0&&dmax.cmp(2)<=0,'well-conditioned transformed matrix');
 let detOriginal=det(A.map(fmt));assert(detOriginal.sign()&&d.sign(),'rank-four exact evaluation submatrix');
 let coef=[0,1].map(k=>solve(A.map(fmt),A.map(z=>z.Y[k])));
 let coeffMax=max(...coef.flat().map(x=>x.abs()));if(!rough)assert(coeffMax.cmp(3)<=0);
 const QV=Array.from({length:4},(_,k)=>[k===0?q(1):q(0),k===0?T[0]:k===1?q(1):q(0),dl[k],dtl[k]]);
 let compare=0;
 for(let k=0;k<2;k++){let s=solve(QV,rhs[k]);for(let j=0;j<4;j++){assert(s[j].eq(coef[k][j]));compare++}}
 let gramChecks=0;
 // Actual evaluations of each interpolation numerator vanish exactly at each anchor; divided-difference product formula checked fully.
 for(let k=0;k<2;k++)for(let z of A){assert(dot(coef[k],fmt(z)).eq(z.Y[k]));gramChecks++}
 let productChecks=0;
 for(let k=0;k<4;k++)for(let m=0;m<2;m++){
  const Y=A.map(z=>z.Y[m]),v=dd(T.slice(0,k+1),Y.slice(0,k+1).map(y=>y.pow(2)));
  let ss=q(0);for(let i=0;i<=k;i++){ss=ss.add(dd(T.slice(0,i+1),Y.slice(0,i+1)).mul(dd(T.slice(i,k+1),Y.slice(i,k+1))))}
  assert(v.eq(ss),'Newton product');productChecks++;
 }
 return {name,hExp,rough,points:A.length,positiveControl:!rough,coefficientComparisons:compare,numeratorChecks:gramChecks,productChecks,normalizedDDDetSign:d.sign(),normalizedDeterminantFloor1e6:d.mul(1000000).floor().toString(),transverseDDMaxFloor1e6:dmax.mul(1000000).floor().toString(),interpolationCoeffMaxFloor1e6:coeffMax.mul(1000000).floor().toString()};
}
const banks=[run('two near-double keys',120,0),run('three almost coincident keys',200,1),run('rough triple control',80,1,true)];
console.log(JSON.stringify({banks,totals:{points:banks.reduce((s,b)=>s+b.points,0),coefficientComparisons:banks.reduce((s,b)=>s+b.coefficientComparisons,0),numeratorChecks:banks.reduce((s,b)=>s+b.numeratorChecks,0),productChecks:banks.reduce((s,b)=>s+b.productChecks,0)}},null,2));
