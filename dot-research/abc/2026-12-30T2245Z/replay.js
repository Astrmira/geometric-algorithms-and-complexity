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
function sphere(t,y,z){let L=t.pow(2).add(y.pow(2)).add(z.pow(2)),W=ONE.add(L),x=[t.mul(2).div(W),y.mul(2).div(W),z.mul(2).div(W),ONE.sub(L).div(W)];assert(norm2(x).eq(1));return {t,y,z,L,W,x}}
const E=q(64),gamma=p2(-200),delta=E.mul(gamma),P=[];
for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){let t=q(i,8),y=q(j,8),z=delta.mul(q((i+j)%3,3));const X=sphere(t,y,z).x;P.push([X[0],X[1],X[3],X[2]]);}
function band(a){let m=max(...a.map(x=>x.abs())),n=0,U=p2(0);while(U.cmp(m)<0){n++;U=U.mul(2)}while(U.div(2).cmp(m)>=0){n--;U=U.div(2)}assert(U.cmp(m)>=0&&U.div(2).cmp(m)<0);return {n,U}}
const A=[];
for(let ex of [0,-4,-16,-40,-80,-120,-180])A.push([p2(ex),p2(ex-1),p2(ex-2)]);
let scoreChecks=0,marginChecks=0,gridChecks=0,largestGridIndex=0n,bandPowers=[];
for(let a of A){
  const c=q(1,2),{n,U}=band(a),v=scale(a,c.div(norm2(a))),step=gamma.div(delta.mul(U).mul(128));
  let approx=v.map(x=>q(x.div(step).floor()).mul(step));bandPowers.push(n);
  for(let i=0;i<3;i++){let z=v[i].div(step).floor();if(z<0n)z=-z;if(z>largestGridIndex)largestGridIndex=z;assert(q(z).cmp(E.mul(1024))<=0,"independent number lattice positions");gridChecks++}
  for(let i=0;i<P.length;i++){const x=P[i],xp=add(x.slice(0,3),scale(approx,x[3])),before=dot(a,x.slice(0,3)).add(c.mul(x[3])),after=dot(a,xp);assert(before.sub(after).abs().cmp(gamma.div(4))<=0);scoreChecks++;
    for(let shift of [-4,4,8]){let b=gamma.mul(shift),pre=before.add(b),post=after.add(b);if(pre.abs().cmp(gamma)>=0){assert(pre.sign()===post.sign());marginChecks++;}}
  }
}
let surfaceScoreChecks=0,virtualErrorChecks=0,queries=0;
for(let p of [8,12,20]){
 let s=p2(-p),D=s.pow(3),g=D.div(E),pts=[];
 for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)pts.push(sphere(s.mul(2).add(s.mul(q(i,8))),s.pow(2).mul(q(j,3)),D.mul(q((i+j)%3,3))));
 const cap=p2(2).mul(s); // allowance E^(1/3)*s in this exact control
 let width=g.div(cap.div(s).mul(128));
 for(let v of [s,cap,cap.neg()])for(let w of [q(0),q(1),q(-1)])for(let c of [q(1),q(-1)]){
    let a=g.div(2),b=s.pow(2).mul(q(-1));queries++;
    for(let pt of pts){const r=pt.y.pow(2).add(pt.z.pow(2)),h=s.mul(pt.y),qr=q(r.div(width).floor()).mul(width),qh=q(h.div(width).floor()).mul(width),qz=q(pt.z.div(width).floor()).mul(width);
      let orig=a.add(b.mul(pt.t)).add(c.mul(pt.L)).add(v.mul(pt.y)).add(w.mul(pt.z));
      let repl=a.add(b.mul(pt.t)).add(c.mul(pt.t.pow(2))).add(c.mul(qr)).add(v.div(s).mul(qh)).add(w.mul(qz));
      assert(orig.sub(repl).abs().cmp(g.div(4))<=0,"scaled free-y remainder");
      assert(h.abs().cmp(D)<=0&&r.cmp(D.mul(2))<=0);virtualErrorChecks+=2;
      if(orig.abs().cmp(g)>=0){assert(orig.sign()===repl.sign());surfaceScoreChecks++}
    }
 }
}
const out={shear:{labels:P.length,bands:A.length,bandPowers,gridChecks,largestGridIndex:largestGridIndex.toString(),E:E.str(),scoreChecks,marginChecks},surface:{queries,virtualErrorChecks,surfaceScoreChecks}};console.log(JSON.stringify(out,null,2));
