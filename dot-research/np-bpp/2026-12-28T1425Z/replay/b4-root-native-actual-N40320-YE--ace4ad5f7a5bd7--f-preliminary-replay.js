"use strict";
const data=INPUT;const d=data.rank;
let normals=[...new Set(data.types.map(x=>x[0]).filter(x=>BigInt(x)!==0n))].map(BigInt).sort((a,b)=>a<b?-1:a>b?1:0);
const n=normals.length,actualUnits=normals.filter(x=>(x&(x-1n))===0n);if(actualUnits.length!==d)throw Error("basis missing");
const unitSet=new Set(actualUnits.map(String)),actualExtra=normals.filter(x=>!unitSet.has(String(x))),L=[...actualUnits,...actualExtra],m=n-d;
const units=Array.from({length:d},(_,j)=>1n<<BigInt(j)),coord=x=>{let y=0n,rem=x;for(let j=0;j<d;j++)if(x&actualUnits[j]){y|=units[j];rem^=actualUnits[j]}if(rem)throw Error("outside measured basis");return y};const extra=actualExtra.map(coord);
const bits=x=>{let a=[];for(let j=0;x;j++,x>>=1n)if(x&1n)a.push(j);return a};
const h=x=>"0x"+x.toString(16);
const B=[...units,...extra];
let dual=Array.from({length:d},(_,j)=>extra.reduce((s,x,i)=>s|(((x>>BigInt(j))&1n)<<BigInt(i)),0n)).concat(Array.from({length:m},(_,i)=>1n<<BigInt(i)));
function directFano(A){let set=new Set(A.filter(x=>x!==0n).map(String)),V=[...new Set(A.filter(x=>x!==0n).map(String))].map(BigInt),planes=new Map(),checked=0;for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){let c=V[i]^V[j];if(set.has(String(c))){let k=[V[i],V[j],c].sort((a,b)=>a<b?-1:a>b?1:0).map(String).join(",");planes.set(k,[V[i],V[j],c])}}
 for(let P of planes.values())for(let x of V){if(P.includes(x))continue;checked++;if(P.every(y=>set.has(String(x^y))))return{planes:planes.size,checked,witness:[...P,x,...P.map(y=>x^y)].map(h)}}return{planes:planes.size,checked,witness:null}}
function projScan(A,r,basisLabels){let cand=new Set(),map=A.map(bits);
 for(let s of map)for(let a=0;a<s.length;a++)for(let b=a+1;b<s.length;b++)for(let c=b+1;c<s.length;c++)cand.add(s[a]+","+s[b]+","+s[c]);
 let checked=0;
 for(let str of cand){let t=str.split(",").map(Number),ms=[1n<<BigInt(t[0]),1n<<BigInt(t[1]),1n<<BigInt(t[2])],w=Array(8).fill(-1);
 for(let j=0;j<A.length;j++){let x=(A[j]&ms[0]?1:0)+(A[j]&ms[1]?2:0)+(A[j]&ms[2]?4:0);if(x&&w[x]<0)w[x]=j}
 checked++;if(w.slice(1).every(j=>j>=0))return{candidates:cand.size,checked,witness:{axes:t,basisLabels:t.map(j=>basisLabels[j]),labels:w.slice(1),actualNormals:w.slice(1).map(j=>h(L[j])),projectedMasks:w.slice(1).map(j=>A[j]&ms[0]?1:0).map((_,j)=>j+1),contractionBasisLabels:basisLabels.filter((_,j)=>!t.includes(j))}}
 }
 return{candidates:cand.size,checked,witness:null}}
function pivotScan(A,r,basisLabels){let bset=new Set(basisLabels),count=0,triples=0;for(let j=0;j<A.length;j++)if(!bset.has(j))for(let i of bits(A[j])){count++;let mask=1n<<BigInt(i),v=A[j],Ap=A.map(x=>x&mask?x^v^mask:x),bp=basisLabels.slice();bp[i]=j;let x=projScan(Ap,r,bp);triples+=x.checked;if(x.witness)return{bases:count,triples,pivot:{enter:j,leave:basisLabels[i],axis:i},result:x}}return{bases:count,triples,witness:null}}
let direct=directFano(B),dDirect=directFano(dual);
let baseLabels=Array.from({length:d},(_,j)=>j),dualLabels=Array.from({length:m},(_,j)=>d+j);
let primary=projScan(B,d,baseLabels),du=projScan(dual,m,dualLabels);
let p1=pivotScan(B,d,baseLabels),p2=pivotScan(dual,m,dualLabels);
let result={scope:"one fixed derived rank296 type dictionary; no raw, no rechart input; simplify zeros/parallel; exact linear minors only",typeCount:data.types.length,rank:d,labels:n,dualRank:m,normalSupportHistogram:Object.fromEntries([1,2,3].map(k=>[k,normals.filter(x=>bits(x).length===k).length])),dualMaxSupport:Math.max(...dual.map(x=>bits(x).length)),direct,dualDirect:dDirect,baseProjection:primary,dualBaseProjection:du,oneExchange:p1,dualOneExchange:p2};
JSON.stringify(result,null,2)