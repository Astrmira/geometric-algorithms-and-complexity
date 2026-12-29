"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)};
const gcd=(a,b)=>{while(b){let t=a%b;a=b;b=t}return a};
function grid(M,r){
 assert(r%2===0);const n=r*M,N=n*n,H=(M-1)/2,deg=new Uint32Array(N);let E=0,inc=0,pairs=0,lineChecks=0,seen=new Set();
 const id=(x,y)=> (x-1)*n+y-1;
 for(let h=1;h<=H;h++){assert(gcd(h,M)===1);
  for(let x=1;x<=n/2;x++)for(let y=1;y<=M;y++){
   let row=[];
   for(let t=0;t<r;t++){let i=x+t*h,j=y+t*M;assert(i>=1&&i<=n&&j>=1&&j<=n);assert(M*(i-x)===h*(j-y));row.push(id(i,j));deg[id(i,j)]++;inc++}
   assert(y-M<1&&y+r*M>n);lineChecks++;
   for(let i=0;i<r;i++)for(let j=i+1;j<r;j++){let a=row[i],b=row[j];let key=BigInt(a)*BigInt(N)+BigInt(b);assert(!seen.has(key),"linearity");seen.add(key);pairs++}
   E++;
  }
 }
 assert(inc===r*E&&2*inc===H*N);
 let Delta=0;for(let d of deg)Delta=Math.max(Delta,d);assert(Delta<=H);
 return {M,r,n,N,H,E,inc,pairs,lineChecks,averageNumerator:H,averageDenominator:2,Delta,halfDeletionDegreeNumerator:Delta,halfDeletionDegreeDenominator:(1n<<BigInt(r)).toString()};
}
let banks=[grid(7,2),grid(11,4),grid(23,6),grid(17,12)];
const M=3,r=2,n=M*r,q=5,pts=[];for(let x=1;x<=n;x++)for(let y=1;y<=n;y++)for(let j=1;j<=q;j++)pts.push({x,y,j,p:[BigInt(j),BigInt(j*x),BigInt(j*y)]});
const R2=BigInt(1+(q*q)*(1+2*n*n));let planeChecks=0,physicalChecks=0,traceChecks=0;
for(let h=1;h<=1;h++)for(let x=1;x<=n/2;x++)for(let y=1;y<=M;y++){
 let a=BigInt(M*x-h*y),b=BigInt(-M),c=BigInt(h);let hits=0,base=new Set();
 for(let z of pts){let pw=R2-z.p.reduce((s,v)=>s+v*v,0n);assert(pw>0n);physicalChecks++;
  let plane=a*z.p[0]+b*z.p[1]+c*z.p[2]===0n,v=M*(z.x-x)===h*(z.y-y);
  assert(plane===v);if(plane){hits++;base.add(z.x+','+z.y)}planeChecks++;
 }
 assert(hits===q*r&&base.size===r);traceChecks++;
}
console.log(JSON.stringify({banks,clone:{M,r,n,q,labels:pts.length,planeChecks,physicalChecks,traceChecks}},null,2));