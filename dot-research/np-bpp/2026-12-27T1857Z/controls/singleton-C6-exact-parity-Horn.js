'use strict';
// Exact C6 singleton cycle active-double port patterns.
function match(d){let need=63^d;for(let es=0;es<64;es++){let mask=0,ok=true;for(let i=0;i<6;i++)if(es&(1<<i)){let m=(1<<i)|(1<<((i+1)%6));if(mask&m){ok=false;break}mask|=m}if(ok&&mask===need)return true}return false}
function test(d){const bits=Array.from({length:6},(_,i)=>(d>>i)&1);return bits.reduce((a,b)=>a^b,0)===0&&bits.every((a,i)=>!(a&&!bits[(i+1)%6]&&bits[(i+2)%6]))}
const valid=[];for(let d=0;d<64;d++){const a=match(d),b=test(d);if(a!==b)throw Error("relation mismatch "+d);if(a)valid.push(d)}
const o={all64Patterns:true,validCount:valid.length,validPatterns:valid,allPass:true};if(typeof console!=="undefined")console.log(JSON.stringify(o,null,2));o;
