// Exact integer-mod-prime rank check of the additive balanced-displacement equations.
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],sum=(V,S)=>V.reduce((a,v,i)=>a.map((x,j)=>x+((S>>i&1)?v[j]:0)),[0,0,0]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
function check(V,p=1000003){
 let n=V.length,N=(1<<n)-1,rank=0,piv=Array(3*n).fill(null),rows=0,mod=x=>((x%p)+p)%p,inv=a=>{let x=1,k=p-2;while(k){if(k&1)x=mod(x*a);a=mod(a*a);k>>=1}return x};
 let sums=Array.from({length:N+1},(_,s)=>sum(V,s));let operations=0;
 for(let a=1;a<=N;a++)for(let b=a+1;b<=N;b++)if(!(a&b)){
  let w=cross(sums[a],sums[b]),r=V.flatMap((v,i)=>(a|b)>>i&1?w:[0,0,0]).map(mod);rows++;
  if(dot(w,sums[a|b])!==0)throw Error("scale solution");
  for(let i=0;i<r.length;i++)if(r[i]){if(!piv[i]){let z=inv(r[i]);piv[i]=r.map(x=>mod(x*z));rank++;break}let c=r[i];for(let j=i;j<r.length;j++){r[j]=mod(r[j]-c*piv[i][j]);operations++}}
 }
 return {n,rows,rank,dim:3*n-rank,operations};
}
let vs=[[1,0,0],[0,1,0],[0,0,1],[3,5,7],[-4,2,11],[13,-5,8]],controls=[];
for(let n=2;n<=6;n++)controls.push({V:vs.slice(0,n),...check(vs.slice(0,n))});
let banks=0,ops=0,totalRows=0;
for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++)for(let c=-5;c<=5;c++){
 if(!a||!b||!c||a===b||b===c||a===c||a===-1||b===-1||c===-1)continue;
 let V=[[1,0,0],[0,1,0],[0,0,1],[a,b,c]],T=V.reduce((s,v)=>s.map((x,i)=>x+v[i]),[0,0,0]);
 if(V.some((v,i)=>V.some((w,j)=>j>i&&dot(cross(v,w),T)===0)))continue;
 let r=check(V);if(r.dim!==1)throw Error("generic rank "+[a,b,c]);banks++;ops+=r.operations;totalRows+=r.rows;
}
console.log(JSON.stringify({controls,banks,ops,totalRows},null,2));
