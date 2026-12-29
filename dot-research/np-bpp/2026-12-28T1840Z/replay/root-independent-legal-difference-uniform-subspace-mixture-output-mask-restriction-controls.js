// Exact legal difference law and tensor restriction monotonicity controls.
let s=20261229;function rnd(n){s=(Math.imul(s,1664525)+1013904223)>>>0;return s%n}
const modes=q=>q===2?[[0],[1]]:[[0,0],[1,0],[0,1]];
function mix(p,q){if(p===2&&q===2)return [{w:1,d:1,V:[[0],[1]],types:[0]}];if(p===3&&q===2)return [{w:3,d:4,V:[[0],[1],[2]],types:[0]},{w:1,d:4,V:[[0]],types:[]}];if(p===2)return [{w:8,d:9,V:[[0,0],[1,0],[0,1],[1,1]],types:[0,1]},{w:1,d:9,V:[[0,0]],types:[]}];return [{w:1,d:3,V:[[0,0],[1,0],[2,0]],types:[0]},{w:1,d:3,V:[[0,0],[0,1],[0,2]],types:[1]},{w:1,d:3,V:[[0,0],[1,2],[2,1]],types:[]}];}
function prod(arr){let V=[[]];for(let A of arr){let W=[];for(let x of V)for(let y of A)W.push(x.concat([y]));V=W;}return V;}
function cat(arr){return arr.flat();}
function gcd(a,b){while(b){let r=a%b;a=b;b=r;}return a;}
function frac(a,b){a=BigInt(a);b=BigInt(b);let g=gcd(a,b);return [a/g,b/g]}
function add(x,y){return frac(x[0]*y[1]+x[1]*y[0],x[1]*y[1]);}
let z={lawChecks:0,banks:0,monotonicity:0,strict:0,mixedExpectationChecks:0,totalInputAssignments:0};
for(let p of [2,3])for(let q of [2,3]){let cnt=new Map();for(let x of modes(q))for(let y of modes(q)){let k=x.map((v,i)=>(v-y[i]+p)%p).join(',');cnt.set(k,(cnt.get(k)||0)+1);}let M=new Map();for(let a of mix(p,q))for(let x of a.V){let k=x.join(',');M.set(k,add(M.get(k)||[0n,1n],frac(a.w,a.d*a.V.length)));}for(let k of new Set([...cnt.keys(),...M.keys()])){let [a,b]=M.get(k)||[0n,1n];if(a*BigInt(q*q)!==b*BigInt(cnt.get(k)||0))throw Error('difference law');z.lawChecks++;}}
for(let p of [2,3])for(let trial=0;trial<44;trial++){let qx=[2+rnd(2),2+rnd(2)],qy=[2+rnd(2),2+rnd(2)],qz=[2+rnd(2),2+rnd(2)],nx=qx.reduce((a,q)=>a+q-1,0),ny=qy.reduce((a,q)=>a+q-1,0),nz=qz.reduce((a,q)=>a+q-1,0),T=Array.from({length:nx*ny*nz},()=>rnd(p)),types=[rnd(2),rnd(2),rnd(2)];
let zi=[],off=0;for(let q of qz){zi.push(types[2]<q-1?off+types[2]:-1);off+=q-1;}
function freq(x,y,idx){let v=0;for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)v+=x[i]*y[j]*T[(i*ny+j)*nz+idx];return v%p;}
function zeroCount(X,Y,ids){let cnt=0;for(let x of X)for(let y of Y)if(ids.every(i=>freq(x,y,i)===0))cnt++;z.totalInputAssignments+=X.length*Y.length;return [cnt,X.length*Y.length];}
let fullMix=[0n,1n],actual=[0n,1n];let d1=prod(qx.map(q=>prod([modes(q),modes(q)]).map(([a,b])=>a.map((v,i)=>(v-b[i]+p)%p)))).map(cat),d2=prod(qy.map(q=>prod([modes(q),modes(q)]).map(([a,b])=>a.map((v,i)=>(v-b[i]+p)%p)))).map(cat);
for(let mask=0;mask<4;mask++){let ids=zi.filter((v,i)=>v>=0&&(mask>>i&1)),k=0;for(let i=0;i<2;i++)k+=mask>>i&1;let wm=frac(19**k*81**(2-k),10000),[a,b]=zeroCount(d1,d2,ids);actual=add(actual,frac(BigInt(a)*wm[0],BigInt(b)*wm[1]));
for(let X of prod(qx.map(q=>mix(p,q))))for(let Y of prod(qy.map(q=>mix(p,q)))){let xx=prod(X.map(v=>v.V)).map(cat),yy=prod(Y.map(v=>v.V)).map(cat);function reduce(B,Q,type){return prod(B.map((v,i)=>{let q=Q[i],l=q-1;if(!v.types.includes(type))return [Array(l).fill(0)];return Array.from({length:p},(_,a)=>Array.from({length:l},(_,j)=>j===type?a:0));})).map(cat);}
let xr=reduce(X,qx,types[0]),yr=reduce(Y,qy,types[1]),[c,d]=zeroCount(xx,yy,ids),[e,f]=zeroCount(xr,yr,ids);if(c*f>e*d)throw Error('restriction monotonicity');if(c*f<e*d)z.strict++;z.monotonicity++;
let w=wm;for(let v of [...X,...Y])w=frac(w[0]*BigInt(v.w),w[1]*BigInt(v.d));fullMix=add(fullMix,frac(w[0]*BigInt(c),w[1]*BigInt(d)));}}
if(actual[0]*fullMix[1]!==fullMix[0]*actual[1])throw Error('mixture output mask identity');z.mixedExpectationChecks++;z.banks++;}

console.log(JSON.stringify(z,null,2));
