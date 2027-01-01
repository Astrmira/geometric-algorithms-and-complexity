// Existing Ziegler theorem: only independent arithmetic and r=2 actual product control.
// This does NOT reconstruct Ziegler's high-r projection.
"use strict";
let tests=0, productBanks=0, primalTriples=0, polarTriples=0, actualContacts=0,paddingBands=0;
function ok(v){tests++;if(!v)throw new Error("assertion "+tests)}
function det3(a,b,c,i,j,k){return a[i]*(b[j]*c[k]-b[k]*c[j])-a[j]*(b[i]*c[k]-b[k]*c[i])+a[k]*(b[i]*c[j]-b[j]*c[i]);}
function assertTripleIndependent(R){
 for(let a=0;a<R.length;a++)for(let b=a+1;b<R.length;b++)for(let c=b+1;c<R.length;c++){
  let found=false;
  for(let i=0;i<R[a].length;i++)for(let j=i+1;j<R[a].length;j++)for(let k=j+1;k<R[a].length;k++)if(det3(R[a],R[b],R[c],i,j,k)!==0n)found=true;
  ok(found);
 }
 return R.length*(R.length-1)*(R.length-2)/6;
}
for(let n0 of [4,6,8,10]){
 const n=BigInt(n0), V=[], H=[];
 const a=3n*(n-1n),b=(n-1n)*(2n*n-1n);
 for(let i=0n;i<n;i++)for(let j=0n;j<n;j++)V.push([1n,6n*i-a,6n*i*i-b,6n*j-a,6n*j*j-b]);
 for(let f=0;f<2;f++)for(let i=0n;i<n;i++){
   const u=i<n-1n?2n*i+1n:-(n-1n);
   const v=i<n-1n?-1n:1n;
   const d=i<n-1n?6n*i*(i+1n)-u*a-v*b:-u*a-v*b;
   ok(d>0n);
   H.push(f===0?[d,u,v,0n,0n]:[d,0n,0n,u,v]);
 }
 ok(V.length===n0*n0);ok(H.length===2*n0);
 for(const h of H){
   let count=0;
   for(const v of V){
     let z= -h[0];for(let i=1;i<5;i++)z+=h[i]*v[i];
     ok(z<=0n);if(z===0n)count++;
   }
   ok(count===2*n0);actualContacts+=count;
 }
 primalTriples+=assertTripleIndependent(V);polarTriples+=assertTripleIndependent(H);productBanks++;
}
for(let r=20n;r<=120n;r+=2n){
 const lo=r**r,hi=(r+2n)**(r+2n)-1n;
 ok(hi<(2n*r)**r);
 let past=lo-1n;
 for(let n=r;n<=2n*r;n+=2n){
   const A=n**r,B=(n+2n)**r-1n;
   if(A>hi)break;
   const end=B<hi?B:hi;
   ok(A===past+1n);ok(end<8n*A);
   const M=r*(n**(r-1n));
   ok(M<=A);ok(2n*M>=A);ok(2n*n*M===2n*r*A);
   past=end;paddingBands++;
 }
 ok(past===hi);
}
let output={tests,productBanks,primalTriples,polarTriples,actualContacts,paddingBands};
console.log(JSON.stringify(output));
