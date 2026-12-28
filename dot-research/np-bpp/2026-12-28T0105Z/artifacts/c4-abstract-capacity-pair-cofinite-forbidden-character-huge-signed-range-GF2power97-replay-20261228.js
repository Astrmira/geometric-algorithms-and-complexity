// Pure finite BigInt field control; Node.js, no dependencies.
// Signed 2^80 count range, two forbidden roots, exact marked paired Pfaffians.
"use strict";
const s=97,top=1n<<BigInt(s),mask=top-1n;
function degree(x){return x===0n?-1:x.toString(2).length-1;}
function pm(a,f){let n=degree(f);while(degree(a)>=n)a^=f<<BigInt(degree(a)-n);return a;}
function pgcd(a,b){while(b){let r=pm(a,b);a=b;b=r;}return a;}
function psquare(x,f){let z=0n;for(let i=0;x;i++,x>>=1n)if(x&1n)z|=1n<<BigInt(2*i);return pm(z,f);}
function irr(f){let x=2n;for(let j=1;j<=s;j++){x=psquare(x,f);if(j<=Math.floor(s/2)&&pgcd(x^2n,f)!==1n)return false;}return x===2n;}
let modulus=null,attempts=0;
for(let low=1n;low<4001n;low+=2n){attempts++;const f=top|low;if(irr(f)){modulus=f;break;}}
if(!modulus)throw Error("control field search exhausted");
function mul(a,b){let r=0n;while(b){if(b&1n)r^=a;b>>=1n;a<<=1n;if(a&top)a^=modulus;}return r;}
function pow(a,n){if(n<0n)n=((n%mask)+mask)%mask;let r=1n;while(n){if(n&1n)r=mul(r,a);a=mul(a,a);n>>=1n;}return r;}
function inv(a){if(!a)throw Error("zero inverse");return pow(a,mask-1n);}
function det(X){const n=X.length,A=X.map(r=>r.slice());let d=1n;
 for(let j=0;j<n;j++){let p=j;while(p<n&&!A[p][j])p++;if(p===n)return 0n;
 if(p!==j)[A[p],A[j]]=[A[j],A[p]];let a=A[j][j];d=mul(d,a);let b=inv(a);
 for(let k=j+1;k<n;k++){let f=mul(A[k][j],b);for(let h=j;h<n;h++)A[k][h]^=mul(f,A[j][h]);}}
 return d;
}
let st=0x123456789abcdef0123456789abcdefn,mask128=(1n<<128n)-1n;
function rand(){st^=(st<<23n)&mask128;st^=st>>17n;st^=(st<<26n)&mask128;st&=mask128;return st&mask;}
const alpha=rand();if(!alpha)throw Error("fixed alpha zero");
const edges=[[[0,1],[1,2]],[[2,3],[3,4]],[[4,5],[5,6]],[[0,3],[1,4]],[[2,4],[3,5]],[[0,2],[1,6]]],k=2,N=2*k;
const P=Array.from({length:N},()=>Array.from({length:7},rand)),t=Array.from({length:6},rand),U=edges.map(pair=>pair.map(([a,b])=>P.map(row=>row[a]^row[b])));
const M=1n<<80n,A1=[10n*M+7n,9n*M+5n,-3n*M+2n,2n*M+11n,-M+19n,5n*M+1n],A2=A1.map(x=>x+M),A=[A1,A2],F=[[19n*M+12n],[-2n*M+21n]];
function polyprod(F){let p=[1n];for(let f of F){const a=pow(alpha,f),q=Array(p.length+1).fill(0n);for(let j=0;j<p.length;j++){q[j]^=mul(p[j],a);q[j+1]^=p[j];}p=q;}return p;}
let D=new Map([[Array(6).fill("0").join(),{g:Array(6).fill(0n),coef:1n}]]),sizes=[1];
for(let j=0;j<A.length;j++){
 const p=polyprod(F[j]),newD=new Map();
 for(const {g,coef}of D.values())for(let l=0;l<p.length;l++){
   if(!p[l])continue;const h=g.map((x,i)=>x+BigInt(l)*A[j][i]),beta=h[0],normal=h.map(x=>x-beta),key=normal.map(String).join(),
   val=mul(mul(coef,p[l]),pow(alpha,BigInt(k)*beta)),c=(newD.get(key)?.coef||0n)^val;
   if(c)newD.set(key,{g:normal,coef:c});else newD.delete(key);
 }
 D=newD;sizes.push(D.size);
}
function pfTerm(g){
 const Mx=Array.from({length:N},()=>Array(N).fill(0n));
 for(let i=0;i<6;i++){const x=mul(t[i],pow(alpha,g[i])),[u,v]=U[i];for(let a=0;a<N;a++)for(let b=0;b<N;b++)Mx[a][b]^=mul(x,mul(u[a],v[b])^mul(v[a],u[b]));}
 return pow(det(Mx),1n<<BigInt(s-1));
}
let got=0n;for(const {g,coef} of D.values())got^=mul(coef,pfTerm(g));
class UF{constructor(n){this.p=Array.from({length:n},(_,i)=>i)}f(x){while(x!==this.p[x]){this.p[x]=this.p[this.p[x]];x=this.p[x]}return x;}u(a,b){a=this.f(a);b=this.f(b);if(a===b)return false;this.p[b]=a;return true;}}
function ind(S){const u=new UF(7);for(const i of S)for(const e of edges[i])if(!u.u(...e))return false;return true;}
let direct=0n,independent=0,feasible=0,acceptedZeroWeight=0,forbiddenWeightNonzero=0,range=[];
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){
 const S=[i,j],cs=A.map(row=>row[i]+row[j]);range.push(cs[0]);
 const ok=cs.every((v,r)=>!F[r].includes(v));let w=1n;
 for(let r=0;r<F.length;r++)for(let f of F[r])w=mul(w,pow(alpha,cs[r])^pow(alpha,f));
 if(ok&&!w)acceptedZeroWeight++;if(!ok&&w)forbiddenWeightNonzero++;if(ind(S)){independent++;if(ok)feasible++;}
 const C=Array.from({length:N},(_,row)=>S.flatMap(i=>[U[i][0][row],U[i][1][row]]));
 const v=mul(mul(det(C),t[i]),t[j]);direct^=mul(v,w);
}
const result={degree:s,modulus:"0x"+modulus.toString(16),attempts,alpha:"0x"+alpha.toString(16),range:[range.reduce((a,b)=>a<b?a:b),range.reduce((a,b)=>a>b?a:b)].map(String),sizes,independent,feasible,acceptedZeroWeight,forbiddenWeightNonzero,got:got.toString(16),direct:direct.toString(16),equal:got===direct,yes:got!==0n,rawExpansion:4};
console.log(JSON.stringify(result,null,2));
if(!result.equal||independent!==13||feasible!==11||acceptedZeroWeight||forbiddenWeightNonzero||D.size!==3||result.got!=="15592963225b5130f64bf16e4")throw Error("unexpected exact field control");
