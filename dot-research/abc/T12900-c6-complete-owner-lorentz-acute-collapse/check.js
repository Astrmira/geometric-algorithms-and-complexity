"use strict";
const A=(x,m)=>{if(!x)throw Error(m)},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c;}return a;};
function R(a,b=1n){A(b!==0n,"division nonzero");if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return [a/g,b/g];}
const rat=a=>R(BigInt(a)),neg=a=>[-a[0],a[1]],add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),min=(a,b)=>a[0]*b[1]<=b[0]*a[1]?a:b,
 V=(...a)=>a.map(rat),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,c)=>a.map(x=>mul(x,c)),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),rat(0)),
 cross=(a,b)=>[sub(mul(a[1],b[2]),mul(a[2],b[1])),sub(mul(a[2],b[0]),mul(a[0],b[2])),sub(mul(a[0],b[1]),mul(a[1],b[0]))],norm=a=>dot(a,a),nonzero=a=>a.some(x=>x[0]!==0n),
 key=a=>a.map(x=>x.join("/")).join(",");
function solve(a,b,c,y){let d=dot(a,cross(b,c));A(d[0]!==0n,"independent plane");return scale(plus(plus(scale(cross(b,c),y[0]),scale(cross(c,a),y[1])),scale(cross(a,b),y[2])),div(rat(1),d));}

const sign=a=>a[0]>0n?1:a[0]<0n?-1:0,power=(p,S)=>sub(norm(minus(p,S.C)),S.r2);
function gaussian(M,y){let a=M.map((r,i)=>r.concat([y[i]])),n=M.length;for(let i=0;i<n;i++){let j=i;while(j<n&&!a[j][i][0])j++;A(j<n,"affine contact invertible");[a[i],a[j]]=[a[j],a[i]];let p=a[i][i];a[i]=a[i].map(v=>div(v,p));for(let j=0;j<n;j++)if(j!==i){let c=a[j][i];a[j]=a[j].map((v,k)=>sub(v,mul(c,a[i][k])));}}return a.map(r=>r[n]);}

function isqrt(n){A(n>=0n,"sqrt nonnegative");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)/2n;if(y>=x)return x;x=y;}}
const sqrt=a=>{let D=10n**70n;return R(isqrt(a[0]*D*D/a[1]),D)};
let seed=781724123n;function rand(n){seed=(seed*6364136223846793005n+1442695040888963407n)&((1n<<64n)-1n);return Number(seed%BigInt(n));}

const R0=(a,b=1)=>R(BigInt(a),BigInt(b));

const pow0=(a,n)=>R(a[0]**BigInt(n),a[1]**BigInt(n));
const sq=a=>mul(a,a),ONE=rat(1),TWO=rat(2),EX=V(1,0,0);

const div2=x=>div(x,rat(2));

const lin=(a,b)=>sub(dot(a.slice(0,4),b.slice(0,4)),mul(a[4],b[4]));
let s0=V(0,0,0,-1,0),one=rat(1),tw=rat(2),half=R0(1,2),K=rat(10n**20n),out=[];
function boost(s,k){let u=mul(add(s[4],s[0]),k),v=div(sub(s[4],s[0]),k);return [mul(half,sub(u,v)),s[1],s[2],s[3],mul(half,add(u,v))];}
for(let eta of [R0(1,100),R0(1,1000)]){
 let C=[V(0,0,0),V(3,0,0),V(1,1,0),V(2,0,1),V(2,-1,1)].map(x=>scale(x,eta)),S=C.map(x=>[...x,mul(half,sub(norm(x),tw)),mul(half,norm(x))]),delta=mul(R0(9,2),mul(eta,eta)),B=S.map(s=>boost(s,K));
 let anchor=B.map((x,i)=>({i,time:abs(x[4][0])===x[4][0]?x[4]:neg(x[4])})).reduce((a,b)=>sign(sub(a.time,b.time))>0?a:b);
 A(anchor.i===1&&B[1][1][0]===0n&&B[1][2][0]===0n,"anchor axis");let u=add(B[1][0],B[1][4]),k=div(mul(rat(3),eta),u),Z=B.map(s=>boost(s,k)),gram=0,positive=0,maxnorm=rat(0),maxDef=rat(0);
 for(let i=0;i<S.length;i++){for(let a of [S[i],B[i],Z[i]]){A(sign(sub(lin(a,a),one))===0,"unit Lorentz norm");A(sign(sub(a[4],a[3]))>0,"bounded orientation");positive++;}
  let q=norm(minus(Z[i],s0));A(sign(sub(q,mul(rat(100),delta)))<0,"collapse norm");if(sign(sub(q,maxnorm))>0)maxnorm=q;
  for(let j=i+1;j<S.length;j++){let z=lin(S[i],S[j]);A(sign(sub(z,lin(B[i],B[j])))===0&&sign(sub(z,lin(Z[i],Z[j])))===0,"all Gram preserved");let de=sub(one,z);A(sign(de)>0&&sign(sub(de,delta))<=0,"pair acute deficit");if(sign(sub(de,maxDef))>0)maxDef=de;gram++;}}
 A(sign(sub(maxDef,delta))===0,"max delta exact");
 out.push({eta:eta.map(String),boost:String(K[0]),anchor:anchor.i,gramChecks:gram,unitAndPositiveChecks:positive,delta:delta.map(String),maxEuclidSqOverDeltaScaled1e6:String(div(maxnorm,delta)[0]*1000000n/div(maxnorm,delta)[1])});
}
console.log(JSON.stringify(out,null,2));
