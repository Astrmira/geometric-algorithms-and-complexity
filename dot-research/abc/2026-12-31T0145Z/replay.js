'use strict';
function assert(x,m){if(!x)throw Error(m);}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t;}return a||1n;}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denom');if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];}
const Z=Q(0),ONE=Q(1),HALF=Q(1,2),add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,eq=(a,b)=>cmp(a,b)===0,sq=x=>mul(x,x),neg=x=>sub(Z,x),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z);
function isqrt(n){if(n<2n)return n;let a=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let b=(a+n/a)>>1n;if(b>=a)return a;a=b;}}
function hom(p){let D=p.reduce((s,x)=>s/gcd(s,x[1])*x[1],1n),A=p.map(x=>x[0]*(D/x[1])).concat(D),g=A.reduce(gcd);A=A.map(a=>a/g);assert(A[3]>0n&&A[0]**2n+A[1]**2n+A[2]**2n===A[3]**2n,'unit hom');return A;}
function sign(a,b){let s=2n*(a[0]*b[0]+a[1]*b[1]+a[2]*b[2])-a[3]*b[3];return s>0n?1:s<0n?-1:0;}
const lens=[[Q(225,289),Q(120,289),Q(-8,17)],[Q(225,289),Q(-120,289),Q(-8,17)],[Z,Z,ONE],
 [Q(3080,4745),Q(2688,4745),Q(33,65)],[Q(3080,4745),Q(-2688,4745),Q(33,65)]];
const U=lens.map(hom);assert(sign(U[0],U[1])>0&&sign(U[0],U[3])>0&&sign(U[1],U[4])>0&&sign(U[2],U[3])>0&&sign(U[2],U[4])>0&&sign(U[3],U[4])<0,'sphere lens fail');
assert(cmp(mul(Q(3,4),sq(Q(225,289))),sq(Q(25,34)))<0,'triple cap exclusion square');
let lensPairs=0;for(let i=0;i<U.length;i++)for(let j=i+1;j<U.length;j++){assert(U.some(w=>sign(w,U[i])>0&&sign(w,U[j])>0),'not 2-club');lensPairs++;}
assert(U.every(p=>sign(U[0],p)>0||sign(U[2],p)>0),'a,c must cover literal bank');
let hemi=[Q(1),Z,Q(1,10)];assert(lens.every(p=>cmp(dot(p,hemi),Z)>0),'separator');
let result={lens:{unitPoints:5,commonPairs:lensPairs,numerators:lens.map(p=>p.map(x=>x[0]+"/"+x[1]))},banks:0,points:0,ordered:0,primalRows:0,dualCols:0,integerBlockChecks:0,crossMisses:0,details:[]};
for(let m=1;m<=12;m++){
 const L=100000000n*BigInt(m)**2n,v=Q(2n*L-isqrt(3n*L*L),L),v2=sq(v),alpha=div(mul(Q(2),v),add(ONE,v2)),beta=div(sub(ONE,v2),add(ONE,v2)),q=div(beta,alpha),g=sub(Q(3),sq(q));
 assert(cmp(g,Z)>0&&cmp(g,Q(1,1000000*m*m))<0&&cmp(alpha,Q(51,100))<0&&cmp(beta,Q(87,100))<0,'latitude');
 let blocks=[];for(let axis=0;axis<3;axis++)for(let cs of [1,-1]){let p=[];for(let role of [1,-1])for(let i=1;i<=m;i++){
   let t=Q(i,1000*m),t2=sq(t),r=[div(sub(ONE,t2),add(ONE,t2)),div(mul(Q(2),t),add(ONE,t2))],u=Array(3).fill(Z);
   u[axis]=mul(Q(cs),beta);u[(axis+1)%3]=mul(Q(role),mul(alpha,r[0]));u[(axis+2)%3]=mul(Q(role),mul(alpha,r[1]));p.push(hom(u));
  }blocks.push(p);}
 for(let k=1;k<=6;k++){
  let P=blocks.slice(0,k).flat(),N=P.length;let seen=new Set(P.map(x=>x.join(',')));assert(seen.size===N,'duplicates');
  for(let i=0;i<N;i++){let row=0,col=0,block=Math.floor(i/(2*m)),j0=i%(2*m),r0=j0<m?0:1,t0=j0%m;
   for(let j=0;j<N;j++){let b=Math.floor(j/(2*m)),j1=j%(2*m),r1=j1<m?0:1,t1=j1%m,want=block===b&&!(r0!==r1&&t0===t1);let s=sign(P[i],P[j]);assert(s!==0&&(s>0)===want,'bad crown/block compare');if(block!==b)result.crossMisses++;if(s>0){row++;col++;}result.ordered++;}
   assert(row===2*m-1&&col===2*m-1,'uniform primal dual');
   assert(sign(P[block*2*m],P[i])>0||sign(P[block*2*m+m],P[i])>0,'pair fails in block');result.primalRows++;result.dualCols++;result.integerBlockChecks++;
  }
  result.banks++;result.points+=N;result.details.push({m,blocks:k,N,K:2*k,W:(2*k*m)+'/'+(2*m-1),gap:(2*m-1)+'/'+m});
 }
}
if(typeof console!=="undefined")console.log(JSON.stringify(result));if(typeof returnResult==="function")returnResult(result);
