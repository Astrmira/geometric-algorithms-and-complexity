"use strict";
// Certified real algebraic contacts: exact scaled rational intervals at every operation.
// Analytic construction guarantees incidences exactly; intervals prove strict other-power and determinant signs.
const D=10n**70n,Z=[0n,0n],O=[D,D],TWO=[2n*D,2n*D],A=(b,m)=>{if(!b)throw Error(m)};
function f(n,d){A(d>0n,"den");let q=n/d,r=n%d;return q-(r<0n?1n:0n)}
function ceil(n,d){return -f(-n,d)}
function R(n,d=1){n=BigInt(n);d=BigInt(d);return [f(n*D,d),ceil(n*D,d)]}
const min=a=>a.reduce((x,y)=>x<y?x:y),max=a=>a.reduce((x,y)=>x>y?x:y),neg=a=>[-a[1],-a[0]],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],sub=(a,b)=>add(a,neg(b)),
mul=(a,b)=>{let v=a.flatMap(x=>b.map(y=>x*y));return [f(min(v),D),ceil(max(v),D)]},div=(a,b)=>{A(b[0]>0n||b[1]<0n,"den excludes zero");if(b[1]<0n)return div(neg(a),neg(b));let v=a.flatMap(x=>b.map(y=>[f(x*D,y),ceil(x*D,y)]));return [min(v.map(x=>x[0])),max(v.map(x=>x[1]))]},sq=a=>mul(a,a),
V=(...a)=>a.map(x=>R(x)),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,x)=>a.map(v=>mul(v,x)),
dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),
cross=(a,b)=>[sub(mul(a[1],b[2]),mul(a[2],b[1])),sub(mul(a[2],b[0]),mul(a[0],b[2])),sub(mul(a[0],b[1]),mul(a[1],b[0]))],
sgn=a=>a[0]>0n?1:a[1]<0n?-1:0;
function isqrt(n){A(n>=0n,"sqrt");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)/2n;if(y>=x)return x;x=y;}}
const sqrt=a=>{A(a[0]>=0n,"sqrt interval positive");let l=isqrt(a[0]*D),u=isqrt(a[1]*D);return [l,u+(u*u===a[1]*D?0n:1n)]},unit=a=>scale(a,div(O,sqrt(norm(a)))),pow=(a,n)=>{let b=O;for(let i=0;i<n;i++)b=mul(a,b);return b;};
let seed=123179n;const rand=n=>{seed=(seed*6364136223846793005n+1442695040888963407n)&((1n<<64n)-1n);return Number(seed%BigInt(n));};
function det(M){let n=M.length;if(n===1)return M[0][0];let y=Z;for(let j=0;j<n;j++){let t=mul(M[0][j],det(M.slice(1).map(r=>r.filter((_,k)=>k!==j))));y=j%2?sub(y,t):add(y,t);}return y;}

function gauss(M,y){let n=y.length;if(!n)return [];let a=M.map((r,i)=>r.concat(y[i]?[y[i]]:[Z]));for(let i=0;i<n;i++){let j=i;while(j<n&&!sgn(a[j][i]))j++;A(j<n,"Gram rank");[a[i],a[j]]=[a[j],a[i]];let v=a[i][i];a[i]=a[i].map(w=>div(w,v));for(let k=0;k<n;k++)if(k!==i){let t=a[k][i];a[k]=a[k].map((w,l)=>sub(w,mul(t,a[i][l])));}}return a.map(r=>r[n]);}
function prod(A,B){let c=Array.from({length:A.length+B.length-1},()=>Z);for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++)c[i+j]=add(c[i+j],mul(A[i],B[j]));return c;}
let results=[];
function run(d,m,L){
 let q=d-1,R0=R(100000000),r2=sq(R0),t=Array.from({length:m},(_,i)=>R(i+1,m+1)),C=t.map(x=>Array.from({length:q},(_,i)=>pow(x,i+1))),P=[],strictDirections=0;
 for(let I of L){
  let A0=I.slice(1).map(j=>minus(C[j],C[I[0]])),G=A0.map(a=>A0.map(b=>dot(a,b))),combine=k=>k.reduce((v,x,i)=>plus(v,scale(A0[i],x)),Array(q).fill(Z)),O0=plus(C[I[0]],combine(gauss(G,A0.map(a=>mul(R(1,2),norm(a))))));
  let f=[O];for(let i of I){let g=[neg(t[i]),O];f=prod(f,prod(g,g));}
  let v=Array.from({length:q},(_,i)=>f[i+1]?neg(f[i+1]):Z),r=Array.from({length:q},()=>R(rand(201)-100,100)),w=minus(r,combine(gauss(G,A0.map(a=>dot(a,r))))),u=plus(v,scale(w,R(1,1000000000000)));
  for(let j=0;j<m;j++)if(!I.includes(j)){A(sgn(dot(u,minus(C[I[0]],C[j])))>0,"strict direction");strictDirections++;}
  let T=sqrt(div(sub(r2,norm(minus(O0,C[I[0]]))),norm(u))),p=plus(O0,scale(u,T));P.push(p);
 }
 let sphereSigns=0,incidenceEnclosures=0,volumes=0,angles=0;
 for(let i=0;i<L.length;i++)for(let j=0;j<m;j++){let h=sub(norm(minus(P[i],C[j])),r2);if(L[i].includes(j)){A(h[0]<=0n&&h[1]>=0n,"analytic incidence enclosure");incidenceEnclosures++;}else{A(sgn(h)>0,"strict sphere sign");sphereSigns++;}}
 for(let i=0;i<m;i++){let Q=P.filter((p,j)=>L[j].includes(i));A(Q.length===d,"d contacts");A(sgn(det(Q.slice(1).map(x=>minus(x,Q[0]))))!==0,"certified volume");volumes++;}
 for(let I of L)for(let i=0;i<I.length;i++)for(let j=i+1;j<I.length;j++){let v=norm(minus(C[I[i]],C[I[j]]));A(sgn(sub(div(v,r2),R(1,1000000)))<0,"unit normal chord");angles++;}
 results.push({d,owners:m,sites:L.length,maxSiteDegree:Math.max(...L.map(s=>s.length)),radius:"100000000",strictDirections,sphereSigns,incidenceEnclosures,volumes,angles});
}
let K6=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)K6.push([i,j]);run(5,6,K6);
let P3=[];for(let i=1;i<16;i++)for(let j=i+1;j<16;j++){let k=i^j;if(k>j)P3.push([i-1,j-1,k-1]);}A(P3.length===35,"PG3(2) lines");run(7,15,P3);
console.log(JSON.stringify(results,null,2));
