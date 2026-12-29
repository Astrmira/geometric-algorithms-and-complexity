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

const QN=7;
function validate(name,parent,e,a,b,lambda){
 const n=e.length,kids=Array.from({length:n},()=>[]);for(let i=1;i<n;i++)kids[parent[i]].push(i);
 assert(Qsum(e).eq(1)&&a[0].eq(1)&&Qsum(a).eq(Qsum(b)));
 let activeChecks=0,downwardChecks=0,monotone=0;
 for(let i=0;i<n;i++){
  assert(a[i].cmp(0)>=0&&a[i].cmp(1)<=0&&b[i].cmp(0)>=0);
  assert(Qsum(kids[i].map(k=>a[k])).cmp(a[i].mul(QN))<=0);activeChecks++;
  if(i){assert(a[i].cmp(a[parent[i]])<=0&&lambda[i].cmp(lambda[parent[i]])<=0);monotone++}
 }
 function rec(i){let aa=a[i],bb=b[i],cc=[];for(let j of kids[i]){let [u,v,c]=rec(j);aa=aa.add(u);bb=bb.add(v);cc.push(c)}
   assert(bb.cmp(aa)>=0);downwardChecks++;
   cc.sort((a,b)=>b.cmp(a));return [aa,bb,lambda[i].add(Qsum(cc.slice(0,QN)))];
 }
 let mx=rec(0)[2];assert(mx.eq(1));
 let primal=Qsum(e.map((x,i)=>x.div(lambda[i]))),used=Qsum(b.map((x,i)=>x.mul(lambda[i])));assert(used.eq(1));
 // Equality in Cauchy: e_v = primal * lambda_v^2 * b_v, including all zero-mass nodes.
 for(let i=0;i<n;i++)assert(e[i].eq(primal.mul(lambda[i].pow(2)).mul(b[i])));
 return {name,n,objective:primal.str(),maxActiveBudget:mx.str(),activeChecks,downwardChecks,monotonicityChecks:monotone,cauchyChecks:n,aTotal:Qsum(a).str()};
}
function balanced(B,H){
 let parent=[-1],depth=[0];
 for(let i=0;i<parent.length;i++)if(depth[i]+1<H)for(let j=0;j<B;j++){parent.push(i);depth.push(depth[i]+1)}
 let n=parent.length,leaves=depth.filter(d=>d===H-1).length,A=Array.from({length:H},(_,i)=>BigInt(QN)**BigInt(i)).reduce((s,x)=>s+x,0n),
 e=depth.map(d=>d===H-1?q(1,leaves):q(0)),a=depth.map(d=>q(QN,B).pow(d)),b=depth.map(d=>d===H-1?q(A,BigInt(leaves)):q(0)),lambda=depth.map(()=>q(1,A));
 return validate("balanced exit-only "+B+" x "+H,parent,e,a,b,lambda);
}
let banks=[balanced(9,4),
validate("spine pooled masses",[-1,0,1,2],[q(8,49),q(16,49),q(24,49),q(1,49)],Array(4).fill(q(1)),[q(1,2),q(1),q(3,2),q(1)],[q(4,13),q(4,13),q(4,13),q(1,13)]),
validate("branch partial downward transport",[-1,0,0,1],[q(4,17),q(12,17),q(1,34),q(1,34)],Array(4).fill(q(1)),[q(1,2),q(3,2),q(1),q(1)],[q(2,5),q(2,5),q(1,10),q(1,10)])];
function pava(E){
 let blocks=[],prefixChecks=0;for(let i=0;i<E.length;i++){
  blocks.push({n:1,sum:E[i],start:i});
  while(blocks.length>1){let B=blocks[blocks.length-1],A=blocks[blocks.length-2];if(A.sum.div(A.n).cmp(B.sum.div(B.n))>=0)break;blocks.splice(-2,2,{n:A.n+B.n,sum:A.sum.add(B.sum),start:A.start})}
 }
 let b=[];for(let B of blocks){let m=B.sum.div(B.n),s=q(0);for(let i=0;i<B.n;i++){s=s.add(E[B.start+i]);assert(s.cmp(m.mul(i+1))<=0);b.push(E[B.start+i].div(m));prefixChecks++}assert(s.eq(B.sum))}
 assert(Qsum(b).eq(E.length));let pre=q(0);for(let i=0;i<b.length;i++){pre=pre.add(b[i]);assert(pre.cmp(i+1)<=0)}
 return {blocks:blocks.map(B=>({n:B.n,mean:B.sum.div(B.n).str()})),prefixChecks};
}
const tests=[[8,16,24,1],[1,2,3,4,5,6,7,8,9,10],[10,9,8,7,6,5,4,3,2,1],[3,5,6,2,1,9,1,7,1,8,2,1]];
let pool=tests.map(E=>pava(E.map(x=>q(x,E.reduce((s,v)=>s+v,0)))));
console.log(JSON.stringify({banks,pool,totals:{nodes:banks.reduce((s,b)=>s+b.n,0),activeChecks:banks.reduce((s,b)=>s+b.activeChecks,0),downwardChecks:banks.reduce((s,b)=>s+b.downwardChecks,0),monotonicityChecks:banks.reduce((s,b)=>s+b.monotonicityChecks,0),cauchyChecks:banks.reduce((s,b)=>s+b.cauchyChecks,0),poolPrefixChecks:pool.reduce((s,b)=>s+b.prefixChecks,0)}},null,2));