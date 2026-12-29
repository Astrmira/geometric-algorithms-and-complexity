function audit(I){
 const U=I.points.map(p=>p.map(BigInt)),Z=[...U,...U.map(([x,y,z])=>[x,y,-z])];
 const dot=(p,q)=>p.reduce((s,x,j)=>s+x*q[j],0n),pc=n=>{let c=0;while(n){n&=n-1;c++}return c};
 let masks=new Set,signChecks=0;
 for(let [mask,coef,d] of I.witnesses){let [b,...a]=coef.map(BigInt);d=BigInt(d);let R=dot(a,a)+4n*d*b;if(R<=0n||d<=0n)throw Error('invalid sphere');let seen=0;for(let k=0;k<12;k++){
 const u=Z[k].map((x,j)=>2n*d*x-a[j]),ds=dot(u,u);if(ds===R)throw Error('non-strict');if(ds<R)seen|=1<<k;signChecks++}
 if(seen!==mask||pc(seen)!==3)throw Error('wrong sphere');masks.add(seen)}
 let six=0;for(let m=0;m<4096;m++)if(pc(m)===6){if(![...masks].some(t=>(t&m)===t))throw Error('safe six');six++}
 let L=I.certificateWeights.map(BigInt);for(const j of [-1,0,1,2]){let v=L.reduce((s,t,i)=>s+t*(j===-1?1n:U[i][j]),0n);if(v)throw Error('affine dependence')}
 for(let i=0;i<6;i++)if((I.safeUpperMask>>i&1 ? 1n:-1n)*L[i]<0n)throw Error('witness signs');
 let lift=L.reduce((s,l,i)=>s+l*dot(U[i],U[i]),0n);if(lift<0n||!L.some(x=>x))throw Error('no certificate');
 if((I.safeLowerMask&I.safeUpperMask)||pc(I.safeLowerMask)!==2||pc(I.safeUpperMask)!==3)throw Error('packing');
 return {sphereCount:masks.size,strictSquaredDistanceChecks:signChecks,sixSubsets:six,upperAffineMomentResidual:String(lift),safeFiveMask:I.safeUpperMask|(I.safeLowerMask<<6),tau:7}
}
if(typeof module!=='undefined'&&!module.parent)console.log(JSON.stringify(audit(require('./certificate.json')),null,2));