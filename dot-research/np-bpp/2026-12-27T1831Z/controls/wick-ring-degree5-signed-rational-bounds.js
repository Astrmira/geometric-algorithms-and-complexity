'use strict';
// n=5 ring, lambda=9/10. Scale by 10²; all moments are exact rational.
let Z=0n;const m=Array(32).fill(0n);
for(let s=0;s<32;s++){
 let trans=0;for(let i=0;i<5;i++)if(((s>>i)&1)!==((s>>((i+1)%5))&1))trans++;
 const k=BigInt(trans/2),w=9n**k*10n**(2n-k);Z+=w;
 for(let mask=0;mask<32;mask++){let parity=0;for(let a=s&mask;a;a&=a-1)parity^=1;m[mask]+=parity?-w:w}
}
const controls=[];
for(let omit=0;omit<5;omit++){
 const a=[0,1,2,3,4].filter(x=>x!==omit),pair=(i,j)=>m[(1<<i)|(1<<j)];
 const lhs=m[31^(1<<omit)]*Z,rhs=pair(a[0],a[1])*pair(a[2],a[3])-pair(a[0],a[2])*pair(a[1],a[3])+pair(a[0],a[3])*pair(a[1],a[2]);
 if(lhs!==rhs)throw Error("Wick failure");controls.push({omit,left:String(lhs),right:String(rhs),pass:true});
}
const oddZero=m.every((v,i)=>{let p=0;for(let a=i;a;a&=a-1)p^=1;return !p||v===0n});
const ratioBound=16n*m[5]<m[3],cavityBound=5*(810+64)<6561;
if(!oddZero||!ratioBound||!cavityBound)throw Error("rational check");
const output={Z:String(Z),pairNearest:String(m[3]),pairFar:String(m[5]),allOddZero:oddZero,quartets:controls,accept:true,bounds:{ratioBound,cavityBound,negativeCostFraction:"(25/64)+(5000/20736)",negativeCostStrict:25*20736+5000*64<64*20736}};
if(typeof console!=="undefined")console.log(JSON.stringify(output,null,2));output;
