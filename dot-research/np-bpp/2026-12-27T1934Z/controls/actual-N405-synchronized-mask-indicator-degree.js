'use strict';
// Actual synchronized core chart for N405 K3,3 carrier: exact checkerboard product indicator.
const m=6,d=12,N=1<<d,E=[];for(let i=0;i<3;i++)for(let j=3;j<6;j++)E.push([i,j]);
function defect(x){const f=Array.from({length:m},(_,i)=>((x>>(2*i))&1)&((x>>(2*i+1))&1));return E.reduce((s,[i,j])=>s+Number((f[i]^f[j])!==1),0)}
const truth=Array.from({length:N},(_,x)=>+(defect(x)===0)),a=truth.slice();for(let i=0;i<d;i++)for(let x=0;x<N;x++)if(x&(1<<i))a[x]^=a[x^(1<<i)];const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};const degree=Math.max(...a.flatMap((v,i)=>v?[pop(i)]:[])),hist=Array(d+1).fill(0);a.forEach((v,i)=>{if(v)hist[pop(i)]++});if(degree!==2*(m-1)||truth.reduce((a,b)=>a+b,0)!==54)throw Error("indicator degree");
const o={m,sourceBits:d,all4096Profiles:true,exactCoreWords:54,exactIndicatorANFDegree:degree,ANFTermDegreeHistogram:hist,minimumQuadraticMaskCountForExactCover:Math.ceil(degree/2),allPass:true};if(typeof console!=="undefined")console.log(JSON.stringify(o,null,2));o;
