let assertions=0,coeffChecks=0,levels=0;const Z=0n,O=1n;
function ck(x,m){assertions++;if(!x)throw Error(m)}
function trim(a){while(a.length>1&&a.at(-1)===Z)a.pop();return a}
function add(a,b){return trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??Z)+(b[i]??Z)))}
function sc(a,k){return trim(a.map(x=>x*k))}
function mul(a,b){let c=Array(a.length+b.length-1).fill(Z);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return trim(c)}
function pow(a,k){let p=[O];for(let i=0;i<k;i++)p=mul(p,a);return p}
function diff(a,b){return add(a,sc(b,-O))}
function comp(p,y){let q=[Z];for(let i=p.length-1;i>=0;i--)q=add(mul(q,y),[p[i]]);return q}
function val(p,t){let z=Z;for(let i=p.length-1;i>=0;i--)z=z*t+p[i];return z}
function fall(a,j){let z=O;for(let i=0;i<j;i++)z*=a-BigInt(i);return z}
function bcScaled(p,D){let m=p.length-1;ck(D>=m,"elevation degree");return Array.from({length:D+1},(_,i)=>{
 let s=Z;for(let j=0;j<=m;j++)s+=p[j]*fall(BigInt(i),j)*fall(BigInt(D-j),m-j);coeffChecks++;return s
})}
function binom(n,k){return k<0||k>n?Z:fall(BigInt(n),k)/fall(BigInt(k),k)}
function checkReconstruction(p,D,B){
 // Reconstruct power coefficients via actual Bernstein basis, scaled by (D)_m.
 let sum=[Z];for(let i=0;i<=D;i++)sum=add(sum,sc(mul(pow([Z,O],i),pow([O,-O],D-i)),B[i]*binom(D,i)));
 ck(sum.join()===sc(p,fall(BigInt(D),p.length-1)).join(),"exact Bernstein reconstruction")
}
function compact(q,d,run,l,r){
 if(run==="finite")return comp(q,[l,r-l]);
 let num,den;if(run==="line"){num=[-O,2n];den=[Z,O,-O]}else{num=[l,(run==="right"?O:-O)-l];den=[O,-O]}
 let p=[Z];for(let j=0;j<q.length;j++)p=add(p,sc(mul(pow(num,j),pow(den,d-j)),q[j]));return p
}
function det(A){A=A.map(r=>r.slice());let dp=O,sg=O,n=A.length;if(!n)return O;
 for(let k=0;k<n-1;k++){let j=A.findIndex((r,i)=>i>=k&&r[k]!==Z);if(j<0)return Z;if(j!==k){[A[j],A[k]]=[A[k],A[j]];sg=-sg}let a=A[k][k];
  for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let z=a*A[i][j]-A[i][k]*A[k][j];ck(z%dp===Z,"Bareiss");A[i][j]=z/dp}
  for(let i=k+1;i<n;i++)A[i][k]=Z;dp=a
 }return sg*A[n-1][n-1]
}
function abs(a){return a<Z?-a:a}function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a}
function solveWord(w){
 let n=new Set(w).size,k=4,m=k*(n-1),E=[];
 ck(w.length===m,"max-contact clock length");
 for(let i=1;i<w.length;i++){let z=Array(m).fill(Z);for(let [a,s] of [[+w[i-1],O],[+w[i],-O]])if(a)for(let j=0;j<k;j++)z[(a-1)*k+j]=s*BigInt(i)**BigInt(j);E.push(z)}
 let a=Array.from({length:m},(_,j)=>(j%2?-O:O)*det(E.map(r=>r.filter((_,i)=>j!==i))));
 ck(a.some(x=>x!==Z),"nonzero cofactor");let g=a.reduce(gcd,Z);a=a.map(x=>x/g);
 if(a[0]>Z)a=a.map(x=>-x);
 let p=[[Z,Z,Z,Z],...Array.from({length:n-1},(_,i)=>a.slice(i*k,i*k+k))];
 for(let b=1;b<n;b++)ck(val(p[b],Z)<Z,"first winner");
 for(let i=1;i<w.length;i++)ck(val(diff(p[+w[i-1]],p[+w[i]]),BigInt(i))===Z,"switch equality");
 return p
}
function wordCertificate(w,p,d,offset=0){
 let compBank=[];for(let i=0;i<w.length;i++)for(let b=0;b<p.length;b++)if(+w[i]!==b){
  let q=diff(p[+w[i]],p[b]),l=BigInt(i+offset),r=l+O,kind=i===0?"left":i===w.length-1?"right":"finite";
  if(i===0)l=r;
  compBank.push({i,b,p:compact(q,d,kind,l,r)})
 }
 for(let D=d;D<=1000;D++){
  levels++;let B=compBank.map(x=>bcScaled(x.p,D));
  if(B.every(v=>v.every(x=>x>=Z)&&v.some(x=>x>Z))){
   for(let j=0;j<B.length;j++){let v=B[j];if(D<=32)checkReconstruction(compBank[j].p,D,v);let scaledSum=v.reduce((a,b)=>a+b,Z);ck(scaledSum>=fall(BigInt(D),compBank[j].p.length-1),"sum normalization");}
   return {word:w,p:p.map(r=>r.map(String)),D,comparisons:B.length,coefficients:B.length*(D+1),encoded:compBank.map((x,j)=>({run:x.i,rival:x.b,p:x.p.map(String),B:B[j].map(String)}))}
  }
 }throw Error("not certified within bound")
}
let cases=[];
for(let w of ["0101","01020212","010202131323","012103031323"])cases.push(wordCertificate(w,solveWord(w),3));
// Whole line direct compactification, p(t)=1+t^2; denominator x(1-x).
let line=compact([O,Z,O],3,"line",Z,Z),lineD=0;
for(let D=6;D<=30;D++){let b=bcScaled(line,D);if(b.every(x=>x>=Z)&&b.some(x=>x>Z)){lineD=D;checkReconstruction(line,D,b);break}}
ck(lineD>0,"full-line rational compactification");
// Exact positive near-double-root q_M = M(2x-1)^2+1.
// Degree-elevated minimum numerator = (D)_2 * (1 - M/(D-1 or D)).
let delays=[];
for(let M of [2,3,4,7,16,31,64,101,400,1001]){
 let p=[BigInt(M)+O,-4n*BigInt(M),4n*BigInt(M)],first=0;
 for(let D=2;D<=M+1;D++){let b=bcScaled(p,D),mn=b.reduce((a,b)=>a<b?a:b);
  let expected=D%2?BigInt(D-1)*BigInt(D-M):BigInt(D)*BigInt(D-1-M);
  ck(mn===expected,"near-double-root exact min");
  if(mn>=Z){first=D;break}
 }
 ck(first===(M%2?M:M+1),"first certificate degree");delays.push([M,first])
}
for(let D=2;D<=130;D++)ck(bcScaled([O,-4n,4n],D).some(x=>x<Z),"double root excluded");
// Interior positivity with endpoint multiplicities, exact rational bank factor control.
let endpointCases=0;
for(let a=0;a<=3;a++)for(let b=0;b<=3-a;b++){
 let p=mul(mul(pow([Z,O],a),pow([O,-O],b)),[17n,-64n,64n]),first=0;
 for(let D=p.length-1;D<=100;D++){let c=bcScaled(p,D);if(c.every(x=>x>=Z)&&c.some(x=>x>Z)){first=D;ck(c.slice(0,a).every(x=>x===Z)&&c.slice(D-b+1).every(x=>x===Z),"endpoint exact zeros");break}}
 ck(first>0,"endpoint multiplication eventual");endpointCases++
}
console.log(JSON.stringify({cases:cases.map(({encoded,...c})=>c),lineD,delays,endpointCases,levels,coeffChecks,assertions,status:"PASS"}))
