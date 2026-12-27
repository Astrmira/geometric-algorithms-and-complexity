'use strict';
// Synthetic strict GF4×GF4 dependent flag-capacity provider carrier.
function mul(a,b){let c=0;while(b){if(b&1)c^=a;b>>=1;a<<=1;if(a&4)a^=7}return c}
function test(L){const n=3*L,F=[],vec=(terms)=>{const a=Array(n).fill(0);for(const[i,v]of terms)a[i]=v;return a};function add(a,b,s){F.push({a,b,s})}
 const ps=[[1,1],[2,1],[3,1],[3,2],[3,3]];
 for(let l=0;l<L;l++){const i=3*l;for(let j=0;j<3;j++){const e=vec([[i+j,1]]);add(e,e,0)}
  for(const[x,y]of[[i,i+1],[i+1,i+2]])ps.forEach(([a,b],j)=>add(vec([[x,a],[y,1]]),vec([[x,b],[y,1]]),j<2?0:1));
  if(l>0){const e=vec([[i-1,1],[i,1]]);add(e,e,0)}
 }
 const evalf=(x,a)=>a.reduce((s,v,i)=>s^mul(v,x[i]||0),0),layer=a=>a.findLastIndex(v=>v!==0),values=[],capacity=[];
 for(let s=0;s<2;s++){let x=[],caps=[];for(let j=0;j<n;j++){const assigned=F.filter(f=>f.s===s&&layer(s?f.b:f.a)===j);caps.push(assigned.length);if(assigned.length>3)throw Error("cap");const v=[0,1,2,3].find(v=>assigned.every(f=>evalf([...x,v],s?f.b:f.a)!==0));if(v===undefined)throw Error("no value");x.push(v)}values.push(x);capacity.push(caps)}
 if(F.some(f=>!evalf(values[0],f.a)&&!evalf(values[1],f.b)))throw Error("nonzero");
 function binaryNormals(f){const normals=[];for(let s=0;s<2;s++)for(let k=0;k<2;k++){const a=s?f.b:f.a;let mask=0n;for(let j=0;j<n;j++)for(let b=0;b<2;b++)if((mul(a[j],1<<b)>>k)&1)mask|=1n<<BigInt(2*n*s+2*j+b);normals.push(mask)}return normals}
 const spans=F.map(f=>{let a=[0n];for(const b of binaryNormals(f))a=a.concat(a.map(x=>x^b));return [...new Set(a.map(String))].sort().join(",")});if(new Set(spans).size!==F.length||F.length<=4*n)throw Error("not strict rank excess");
 return {L,binaryDimension:4*n,factors:F.length,distinctRank4Planes:new Set(spans).size,capacity,values,allFactorsNonzero:true,allPass:true}
}
const out=[1,2,4].map(test);if(typeof console!=="undefined")console.log(JSON.stringify(out,null,2));out;
