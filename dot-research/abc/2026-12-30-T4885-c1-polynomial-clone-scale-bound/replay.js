'use strict';
const assert=(x,m)=>{if(!x)throw Error(m||"assert")},abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a);
class Q{constructor(n,d=1n){n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d;}let g=gcd(n,d);this.n=n/g;this.d=d/g;}add(q){return new Q(this.n*q.d+q.n*this.d,this.d*q.d);}sub(q){return new Q(this.n*q.d-q.n*this.d,this.d*q.d);}mul(q){return new Q(this.n*q.n,this.d*q.d);}sq(){return this.mul(this);}sign(){return this.n<0n?-1:this.n>0n?1:0;}cmp(q){return this.sub(q).sign();}}
const q=(a,b=1)=>new Q(a,b),zero=q(0),one=q(1),two=q(2),sum=L=>L.reduce((x,y)=>x.add(y),zero),norm=P=>sum(P.map(x=>x.sq())),sub=(P,Q)=>P.map((x,i)=>x.sub(Q[i]));
const absQ=x=>x.sign()<0?x.mul(q(-1)):x;
function addPoly(A,B){return Array.from({length:Math.max(A.length,B.length)},(_,i)=>(A[i]||zero).add(B[i]||zero));}
function mulPoly(A,B){let C=Array.from({length:A.length+B.length-1},()=>zero);for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++)C[i+j]=C[i+j].add(A[i].mul(B[j]));return C;}
function scPoly(A,a){return A.map(x=>x.mul(a));}
function evalPoly(A,x){let v=zero;for(let i=A.length-1;i>=0;i--)v=v.mul(x).add(A[i]);return v;}
function power(x,n){let y=one;for(let i=0;i<n;i++)y=y.mul(x);return y;}
function divQ(a,b){return new Q(a.n*b.d,a.d*b.n);}
function maxQ(v){return v.reduce((a,b)=>a.cmp(b)>0?a:b,zero);}
const eps=j=>q(1n, (1n<<BigInt(6+j)));
function intervals(indices,triple){let f=[zero,one];for(let j of indices){let e=eps(j),a=e.mul(triple?q(3,2):q(1,2)),b=e.mul(triple?q(5,2):q(3,2));f=mulPoly(f,[a.mul(q(-1)),one]);f=mulPoly(f,[b.mul(q(-1)),one]);}return f;}
function bank(kind,triple){
 let f;
 if(kind==="single")f=[[zero,one],[zero,q(-2)],[zero,zero,q(1,7)],[zero,zero,zero,q(-1,3)]];
 else if(kind==="mixed")f=[[zero,q(-1),q(1n<<18n),q(-1n<<40n)],[zero,zero,q(1n,1n<<28n),q(-1)],[zero,q(1n,1n<<33n),q(-1)],[zero,zero,zero,q(-1)]]; 
 else {let I=indices(kind),F=intervals(I,triple);f=[F,F,F,F];}
 let b=Math.max(...f.map(x=>x.length-1)),D=2*b,M=10*D,smax=eps(0).mul(q(3));
 let sup=maxQ(f.map(A=>sum(A.map((a,i)=>absQ(a).mul(power(smax,i))))));
 let k=1000000n*3n**BigInt(D),lambda=divQ(one,q(k).mul(one.add(sup)));
 f=f.map(A=>scPoly(A,lambda));let G=f.map(A=>addPoly(scPoly(A,two),mulPoly(A,A)));
 let omega=maxQ(f.map(A=>sum(A.map((x,i)=>absQ(x).mul(power(smax,i))))));assert(omega.cmp(q(1,k))<=0,"uniform physical clone displacement");
 let hits=0,good=0,bad=0,exactAnySphereChecks=0,success=[],crossCounts=0;
 const tlist=triple?[1,2,3]:[0,1,2];let S=Array.from({length:81},(_,j)=>j);
 for(let j of S){let e=eps(j),end=e.mul(q(triple?3:2)),badscale=false;
  for(let poly of G)for(let i=1;i<poly.length;i++)if(poly[i].sign())for(let l=i+1;l<poly.length;l++)if(poly[l].sign()){
   let r0=divQ(absQ(poly[i]).mul(power(e,i)),absQ(poly[l]).mul(power(e,l))),r1=divQ(absQ(poly[i]).mul(power(end,i)),absQ(poly[l]).mul(power(end,l)));
   if(!(r0.cmp(q(M))>0&&r1.cmp(q(M))>0)&&!(r0.cmp(q(1,M))<0&&r1.cmp(q(1,M))<0)){badscale=true;crossCounts++;}
  }
  let values=G.map((poly,i)=>tlist.map(t=>{let s=e.mul(q(t)),g=evalPoly(poly,s),r=one.add(evalPoly(f[i],s));assert(r.sq().sub(one).cmp(g)===0,"actual true radial clone power");return g;}));
  if(values.every(v=>v[0].sign()>=0&&v[1].sign()<0&&v[2].sign()>=0)){assert(badscale,"any actual success must be crossover");success.push(j);hits++;}
  if(badscale){bad++;continue;}good++;
  let A=maxQ(values.flat().map(absQ));if(!A.sign()){exactAnySphereChecks++;continue;}
  // For the noncoplanar tetrahedron, |center shift|_1<=4 max|base power|;
  // a genuine hit and miss bound that maximum <=2A, once all paths within omega.
  let err=A.mul(omega).mul(q(32));
  let possible=false;
  for(let v of values){if(v[1].sub(v[0]).cmp(err)>0||v[2].sub(v[1]).cmp(err.mul(q(-1)))<0)possible=true;}
  assert(possible,"literal monotone difference defeats any testing sphere on good scale");exactAnySphereChecks++;
 }
 return{kind,triple,b,D,scales:S.length,good,bad,crossCounts,actualCenteredSphereSuccesses:success,exactAnySphereChecks};
}
function indices(k){return k==="tuned"?[22]:[10,18,31,45,61];}
let banks=[];for(let triple of [false,true])for(let kind of ["single","mixed","tuned","multi-tuned"])banks.push(bank(kind,triple));
const result={banks,scales:banks.reduce((s,x)=>s+x.scales,0),goodCertificates:banks.reduce((s,x)=>s+x.exactAnySphereChecks,0),actualTunedSuccesses:banks.reduce((s,x)=>s+x.actualCenteredSphereSuccesses.length,0),badScales:banks.reduce((s,x)=>s+x.bad,0)};
console.log(JSON.stringify(result,null,2));