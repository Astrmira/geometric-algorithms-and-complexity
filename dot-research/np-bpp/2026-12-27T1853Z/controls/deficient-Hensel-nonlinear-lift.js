'use strict';
function mul(a,b,k){let p=0;while(b){if(b&1)p^=a;b>>=1;a<<=1}return p&((1<<k)-1)}
const zw=[];for(let z=0;z<8;z++)for(let w=0;w<8;w++)if(!(z&1)&&!(w&1)&&mul(z,w,3)===4)zw.push([z,w]);
if(zw.length!==4||zw.some(([z,w])=>!((z>>1)&1)||!((w>>1)&1)))throw Error("deficient nonlinear constraint");
const o=[];for(let k=2;k<=7;k++){const q=1<<k;let count=0;for(let x=0;x<q;x++)for(let y=0;y<q;y++)if(mul(x,y,k)===1)for(let z=0;z<8;z++)for(let w=0;w<8;w++)if(!((x&1)&(z&1))&&!((x&1)&(w&1))&&mul(z,w,3)===4)count++;if(count!==2**(k+1))throw Error("count");o.push({k,quotientWordCount:count,expected:2**(k+1),allPass:true})}
const out={zw,counts:o,nonlinearDeficit:"z1*w1=1",allPass:true};if(typeof console!=="undefined")console.log(JSON.stringify(out,null,2));out;
