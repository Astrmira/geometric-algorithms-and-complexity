'use strict';
// Synthetic dual-number GF4 triangular field flag flow, fixed chosen rank4 basis groups.
function mul(a,b){let c=0;while(b){if(b&1)c^=a;b>>=1;a<<=1;if(a&4)a^=7}return c}
function test(r){const factors=[],topOrder=Array.from({length:r},(_,i)=>i),bottomOrder=Array.from({length:r},(_,i)=>(i+5)%r),topPos=Array(r),bottomPos=Array(r);topOrder.forEach((v,i)=>topPos[v]=i);bottomOrder.forEach((v,i)=>bottomPos[v]=i);const endSector=Array(r);
 for(let i=0;i<r;i++){const W=Array.from({length:5},(_,j)=>(i+j)%r),internal=W.slice(1),avoidTop=!internal.includes(0),avoidBottom=!internal.includes(5);if(!avoidTop&&!avoidBottom)throw Error("window both cuts");const sec=avoidTop?0:1;endSector[W[4]]=sec;for(const[a,b]of[[1,0],[2,0],[1,1]])factors.push({W,a,b,sec});if(avoidTop&&avoidBottom)factors.push({W,a:2,b:1,sec:1})}
 for(let i=0;i<r;i++)factors.push({W:[i],a:1,b:0,sec:1-endSector[i]});
 function last(f,s){const p=s?bottomPos:topPos;return f.W.reduce((a,b)=>p[a]>p[b]?a:b)}
 function ev(f,T,B){let top=0,bot=0;for(let i=0;i<f.W.length;i++){const v=f.W[i],a=i===0?f.a:1,b=i===0?f.b:0;top^=mul(a,T[v]||0);bot^=mul(a,B[v]||0)^mul(b,T[v]||0)}return [top,bot]}
 const T=Array(r).fill(0),B=Array(r).fill(0),cap=[[],[]];for(let s=0;s<2;s++)for(const v of (s?bottomOrder:topOrder)){const L=factors.filter(f=>f.sec===s&&last(f,s)===v);cap[s].push(L.length);if(L.length>3)throw Error("capacity");const x=[0,1,2,3].find(x=>{if(s)B[v]=x;else T[v]=x;return L.every(f=>ev(f,T,B)[s]!==0)});if(x===undefined)throw Error("no choice")}
 if(factors.some(f=>ev(f,T,B)[f.sec]===0))throw Error("bad factor");
 function signature(f){let normals=Array(4).fill(0n);for(let v=0;v<r;v++)for(let b=0;b<4;b++){let t=Array(r).fill(0),q=Array(r).fill(0);if(b<2)t[v]=1<<b;else q[v]=1<<(b-2);const a=ev(f,t,q);for(let k=0;k<4;k++)if((a[k>>1]>>(k&1))&1)normals[k]|=1n<<BigInt(4*v+b)}
 let span=[0n];for(const a of normals)span=span.concat(span.map(x=>x^a));if(new Set(span.map(String)).size!==16)throw Error("rank");return span.map(String).sort().join(",")}
 const unique=new Set(factors.map(signature)).size,minDegree=Math.min(...Array.from({length:r},(_,v)=>factors.filter(f=>f.W.includes(v)).length));if(unique!==factors.length||factors.length!==5*r-8||minDegree<16)throw Error("strict carrier");
 return {r,binaryDimension:4*r,factors:factors.length,distinctRank4Planes:unique,minWholeVectorLastLayer:minDegree,wholeVectorCapacity:15,flagCapacities:cap,allFactorsNonzero:true,allPass:true}}
const o=[10,12].map(test);if(typeof console!=="undefined")console.log(JSON.stringify(o,null,2));o;
