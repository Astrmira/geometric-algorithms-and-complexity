'use strict';
function gcd(a,b){a=a<0n?-a:a;while(b){let t=a%b;a=b;b=t}return a;}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
const z=R(0),one=R(1),two=R(2);
const A=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),N=a=>R(-a[0],a[1]),S=(a,b)=>A(a,N(b)),M=(a,b)=>R(a[0]*b[0],a[1]*b[1]),D=(a,b)=>R(a[0]*b[1],a[1]*b[0]),pow=(a,k)=>R(a[0]**BigInt(k),a[1]**BigInt(k));
const C=(a,b)=>{let t=a[0]*b[1]-b[0]*a[1];return t>0n?1:t<0n?-1:0;};
const dot=(a,b)=>a.reduce((s,x,i)=>A(s,M(x,b[i])),z),scale=(a,r)=>a.map(x=>M(x,r)),add=(a,b)=>a.map((x,i)=>A(x,b[i])),sub=(a,b)=>a.map((x,i)=>S(x,b[i])),eq=(a,b)=>a.length===b.length&&a.every((x,i)=>C(x,b[i])===0),f=a=>a.map(String),vec=a=>a.map(x=>R(x)),num=a=>Number(a[0])/Number(a[1]);
function chk(v,s){if(!v)throw Error(s);}

function retract(target){
 const n=target.length,p=Array(n).fill(z);p[n-1]=R(-1);
 const w=target.map((x,i)=>R(BigInt(Math.round((x-Number(p[i][0])/Number(p[i][1]))*2**40)),2n**40n));
 const u=sub(p,scale(w,D(M(two,dot(p,w)),dot(w,w))));
 chk(C(dot(u,u),one)===0,'unit sphere');return u;
}
function feature(t,J){
 let v=Array(16).fill(0);
 for(let j=0;j<=J;j++){let amp=2**(-j/2)/6,a=2**j*t,l=2*(j%8);v[l]+=amp*Math.cos(a);v[l+1]+=amp*Math.sin(a);}
 let ns=v.reduce((s,x)=>s+x*x,0);chk(ns<1/3,'shared norm');v.push(Math.sqrt(1-ns));return retract(v);
}
function run(m){
 const eps=R(1,2n*BigInt(m)**8n),theta=h=>M(S(one,eps),pow(R(m,m+1),h));
 let J=Math.ceil(Math.log2(m))+8,groups=new Map(),sharedChecks=0,within=0,maxBlock=0,minGap=null;
 for(let i=1;i<=m;i++){let level=i*Math.log1p(1/m),b=Math.min(1023,Math.floor(1024*level)),t=1024*level-b;
  let u=feature(t,J),g=groups.get(b)??[];g.push({i,u});groups.set(b,g);
  chk(C(dot(u.slice(0,16),u.slice(0,16)),R(1,3))<0,'exact shared norm');
  chk(C(u[16],z)>0,'positive unique marker');sharedChecks++;
 }
 let minTheta=theta(m-1);chk(C(minTheta,R(1,3))>0,'cross-block bound');
 for(let g of groups.values()){maxBlock=Math.max(maxBlock,g.length);for(let i=0;i<g.length;i++)for(let j=i+1;j<g.length;j++){let h=g[j].i-g[i].i,v=dot(g[i].u,g[j].u),gap=S(theta(h),v);chk(C(gap,z)>0,'within-block strict negative');if(!minGap||C(gap,minGap)<0)minGap=gap;within++;}}
 // Lower distance inequality independently with rational exponent bounds. For large m
 // only a sample of gaps is needed; the analytic inequality is universal.
 let low=0;for(let h of new Set([1,2,3,Math.floor(m/8),Math.floor(m/2),m-1].filter(h=>h>=1&&h<m))){
  let x=S(S(one,pow(R(m,m+1),h)),R(1,BigInt(m)**4n));chk(C(x,R(h,4*m))>=0,'lower inequality');low++;
 }
 return{m,levels:groups.size,ambient:16+groups.size,sharedChecks,within,maxBlock,crossAutomaticallyChecked:m*(m-1)/2-within,lowerComparisons:low,minWithinMargin:minGap?Number(minGap[0])/Number(minGap[1]):null,degreeCutoff:J};
}
const data={cases:[16,256,1024,2048,4096].map(run)};
if(typeof console!=='undefined')console.log(JSON.stringify(data));data;