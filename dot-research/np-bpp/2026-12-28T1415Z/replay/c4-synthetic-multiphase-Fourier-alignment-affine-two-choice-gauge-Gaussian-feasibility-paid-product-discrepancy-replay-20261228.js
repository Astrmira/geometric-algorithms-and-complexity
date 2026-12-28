'use strict';
// Pure finite coefficient-field gauge and alignment checks, no actual stock.
const parity=v=>{let p=0;for(;v;v>>=1)p^=v&1;return p};
const ev=(f,x)=>f[0]+(x?-f[1]:f[1]);
const conv=(f,g)=>[f[0]*g[0]+f[1]*g[1],f[0]*g[1]+f[1]*g[0]];
const mass=f=>Math.abs(f[0])+Math.abs(f[1]);
const signOfGauge=(g,x)=>parity(g&1)*x^(g>>1)?-1:1;
function xorGauge(g,S){let z=0;for(let i=0;i<g.length;i++)if(S>>i&1)z^=g[i];return z}
function allowed(H,neg){
 const M=mass(H);if(!M)return null;
 const arr=[];for(let t=0;t<2;t++)if(Math.abs(H[t])*2>=M){const eps=(H[t]<0?1:0)^neg;arr.push(t+2*eps)}
 if(arr.length>2)throw Error('too many');return arr
}
function constraints(F){
 const E=[],O=[];
 for(let S=1;S<8;S++)if(mass(F[S]))(parity(S)?O:E).push(S);
 const C=[];for(const S of E)C.push([S,allowed(F[S],1)]);
 for(let i=0;i<O.length;i++)for(let j=i+1;j<O.length;j++)C.push([O[i]^O[j],allowed(conv(F[O[i]],F[O[j]]),0)]);
 return C.filter(c=>c[1]!==null)
}
function solveGauge(C){
 let nv=6,eq=[];
 for(const [S,A]of C){if(!A.length)return null;const z=A.length===2?nv++:-1;for(let b=0;b<2;b++){let v=0n;for(let i=0;i<3;i++)if(S>>i&1)v^=1n<<BigInt(2*i+b);if(z>=0&&((A[0]^A[1])>>b&1))v^=1n<<BigInt(z);eq.push([v,A[0]>>b&1])}}
 const p=new Map();for(let [v,b]of eq){while(v){const k=v.toString(2).length-1,z=p.get(k);if(!z){p.set(k,[v,b]);break}v^=z[0];b^=z[1]}if(!v&&b)return null}
 let x=0n;for(const k of [...p.keys()].sort((a,b)=>a-b)){let [v,b]=p.get(k);v&=x;while(v){b^=1;v&=v-1n}if(b)x|=1n<<BigInt(k)}
 return [0,1,2].map(i=>Number(x>>BigInt(2*i)&3n))
}
function charges(F,g){
 let D=0,G=0;const O=[];
 for(let S=1;S<8;S++){if(!mass(F[S]))continue;if(parity(S))O.push(S);else{const v=xorGauge(g,S),t=v&1,s=v>>1?-1:1;G+=Math.max(0,mass(F[S])-Math.abs(F[S][t])+s*F[S][t])}}
 for(let i=0;i<O.length;i++)for(let j=i+1;j<O.length;j++){const H=conv(F[O[i]],F[O[j]]),v=xorGauge(g,O[i]^O[j]),t=v&1,s=v>>1?-1:1;D+=Math.max(0,mass(H)-Math.abs(H[t])-s*H[t])}
 return {D,G}
}
function testTie(F,g){
 const {D,G}=charges(F,g);let z=0;while(z*z<D)z++;
 for(let x=0;x<2;x++){const val=y=>{let w=0;for(let S=1;S<8;S++)w+=(parity(S&y)?-1:1)*signOfGauge(xorGauge(g,S),x)*ev(F[S],x);return w};
  const vals=Array.from({length:8},(_,y)=>val(y)),opt=Math.min(...vals),tied=Math.min(vals[0],vals[7]);if(tied-opt<0||tied-opt>2*z+2*G||(D===0&&G===0&&tied!==opt))throw Error('loss');
 }
}
function run(){
 const B=[];for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)B.push([a,b]);let cases=0,feasible=0,gauges=0,paidChecks=0;
 for(let a=0;a<9;a++)for(let b=0;b<9;b++)for(let c=0;c<9;c++){
  const F=[[0,0],B[a],B[b],B[(a+2*b+c)%9],B[c],B[(b+2*c+a+1)%9],B[(c+2*a+b+2)%9],B[(a+b+c)%9]];
  const C=constraints(F),sol=solveGauge(C);let exists=false;
  for(let q=0;q<64;q++){const g=[q&3,q>>2&3,q>>4&3],ok=C.every(([S,A])=>A.includes(xorGauge(g,S)));exists||=ok;gauges++;testTie(F,g);paidChecks+=2}
  if(Boolean(sol)!==exists)throw Error('gaussian gate');if(sol){if(!C.every(([S,A])=>A.includes(xorGauge(sol,S))))throw Error('bad witness');const z=charges(F,sol);if(z.D||z.G)throw Error('nonzero exact');testTie(F,sol);feasible++}
  cases++;
 }
 const anti=[[0,0],[0,0],[0,0],[1,0],[0,0],[1,0],[1,0],[0,0]];
 if(solveGauge(constraints(anti))!==null)throw Error('triangle contradiction');
 return {cases,feasible,infeasible:cases-feasible,gauges,paidChecks,antiTriangleInfeasible:true};
}
if(typeof module!=='undefined')module.exports={run};
if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
