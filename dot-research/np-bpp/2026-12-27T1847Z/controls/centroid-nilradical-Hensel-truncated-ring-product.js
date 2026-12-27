'use strict';
// Truncated binary polynomial ring R=F2[t]/t^k; exact unit product Hensel lift.
function mul(a,b,k){let p=0;while(b){if(b&1)p^=a;b>>=1;a<<=1}return p&((1<<k)-1)}
function solve(x,b,k){let y=1;for(let l=1;l<k;l++){const bit=((mul(x,y,k)^b)>>l)&1;y^=bit<<l}if(mul(x,y,k)!==b)throw Error("lift failed");return y}
const o=[];for(let k=2;k<=8;k++){const q=1<<k,unit=q/2;let checks=0;for(let b=1;b<q;b+=2)for(let x=1;x<q;x+=2){const y=solve(x,b,k);if(!(y&1))throw Error("nonunit");checks++}let brute=0;for(let x=0;x<q;x++)for(let y=0;y<q;y++)if(mul(x,y,k)===1)brute++;if(brute!==unit)throw Error("count");o.push({k,ringSize:q,unitTargetAndXChecks:checks,unitProductCount:brute,expected:unit,allPass:true})}if(typeof console!=="undefined")console.log(JSON.stringify(o,null,2));o;
