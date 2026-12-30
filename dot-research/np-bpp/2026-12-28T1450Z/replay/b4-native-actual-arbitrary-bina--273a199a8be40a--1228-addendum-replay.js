"use strict";
function parity(n){let p=0;for(;n;n&=n-1)p^=1;return p}
function circuits(T){
 const C=[];
 for(let s=1;s<(1<<T.length);s++){
  let a=0;for(let j=0;j<T.length;j++)if((s>>j)&1)a^=T[j];
  if(a||C.some(t=>(t&s)===t))continue;
  C.push(s);
 }
 return C.map(s=>T.flatMap((t,j)=>(s>>j)&1?[j]:[]));
}
function validCircuit(T,d,C){
 for(const c of C)for(let s=1;s<(1<<c.length);s++)if(parity(s)){
  let w=0;for(let j=0;j<c.length;j++)w+=(s>>j)&1?3-d[c[j]]:d[c[j]];
  if(w<3)return false;
 }
 return true;
}
function distances(k,M){
 const L=1<<(k+1);let d=Array(L).fill(1e9),used=Array(L).fill(false);d[0]=0;
 for(let i=0;i<L;i++){let u=-1;for(let j=0;j<L;j++)if(!used[j]&&(u<0||d[j]<d[u]))u=j;
  if(d[u]===1e9)break;used[u]=true;
  for(const [t,w] of M){d[u^(t<<1)]=Math.min(d[u^(t<<1)],d[u]+w);d[u^(t<<1)^1]=Math.min(d[u^(t<<1)^1],d[u]+3-w);}
 }return d;
}
function fullCheck(k,M){
 const d0=0;
 for(let a=1;a<(1<<k);a++)for(let b=a+1;b<(1<<k);b++)if((a^b)>b){
  const x=M.get(a),y=M.get(b),z=M.get(a^b);
  if([x,y,z].some(v=>v===undefined)||x+y+z>6||x>y+z||y>x+z||z>x+y)throw Error("plane");
 }
}
function complete(k,T,d){
 let M=new Map(T.map((a,i)=>[a,d[i]]));
 let D=distances(k,M);if(D[1]!==3)throw Error("odd cost");
 for(let g=1;g<(1<<k);g++)if(!M.has(g)){
  let a=D[g<<1],b=D[(g<<1)|1],lo=Math.max(0,3-b),hi=Math.min(3,a);
  if(lo>hi)throw Error("empty interval");
  M.set(g,lo);D=distances(k,M);
  if(D[1]!==3)throw Error("completion violates odd");
 }
 fullCheck(k,M);return M;
}
function run(k,T){
 let C=circuits(T),feas=0,reject=0,completeN=0,checks=0;
 for(let mask=0;mask<4**T.length;mask++){
  let d=T.map((_,j)=>(mask>>(2*j))&3);
  if(!validCircuit(T,d,C)){reject++;continue}
  feas++;let M=complete(k,T,d);checks+=(2**k-1)*(2**k-2)/6;
  if(T.some((t,j)=>M.get(t)!==d[j]))throw Error("projection");
  completeN++;
 }
 return {k,T,circuitSizes:C.map(c=>c.length),gridPoints:4**T.length,feasibleCircuit:feas,rejected:reject,completed:completeN,fullPlaneChecks:checks};
}
function pinned(k,T,W,xi){
 let evalW=new Map;for(let s=0;s<(1<<W.length);s++){let g=0;for(let i=0;i<W.length;i++)if((s>>i)&1)g^=W[i];evalW.set(g,parity(s&xi));}
 let M=new Map;for(const [w,v] of evalW)if(w)M.set(w,3*v);
 for(let g=1;g<(1<<k);g++)if(!evalW.has(g)&&!M.has(g)){
  let orient=0,seen=false;
  for(const [w,v] of evalW)if(T.includes(g^w)){
   if(seen&&v!==orient)throw Error("phase conflicts");orient=v;seen=true;
  } 
  for(const [w,v] of evalW)M.set(g^w,(v^orient)?1:2);
 }
 fullCheck(k,M);
 if(T.some(t=>M.get(t)!==2))throw Error("mean");
 return {k,T,W,xi,normalCount:M.size,planeChecks:(2**k-1)*(2**k-2)/6,uniformActual:true};
}
let cases=[run(3,[1,2,4,3]),run(4,[1,2,4,8,15]),run(4,[1,2,4,8,3,6,12,9])];
let pins=[0,1,2,3].map(x=>pinned(6,[1,2,4,8,16,32],[7,56],x));
pins.push(pinned(4,[1,2,4,8],[3],0));
let fanoT=[1,2,3,4,5,6,7],d=Array(7).fill(2),fanoC=circuits(fanoT),fanoM=complete(3,fanoT,d),fanoQ=[];
for(let x=0;x<8;x++){let Q=0;for(let a=1;a<8;a++)for(let b=a+1;b<8;b++)if((a^b)>b&&!parity(x&a)&&!parity(x&b))Q++;fanoQ.push(Q);}
let result={cases,pins,fano:{actualMeans:[...fanoM],actualQByPhase:fanoQ,circuitCount:fanoC.length,uniformPseudoQ:0},status:"PASS"};
console.log(JSON.stringify(result,null,2));
