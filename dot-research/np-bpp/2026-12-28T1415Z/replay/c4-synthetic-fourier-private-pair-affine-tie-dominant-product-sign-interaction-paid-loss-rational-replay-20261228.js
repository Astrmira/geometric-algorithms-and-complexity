'use strict';
// Pure rational integer-scaled Fourier pair-affine tie checks; no physical data.
const pop=x=>{let n=0;for(;x;x>>=1)n+=x&1;return n};
function evalF(a,x){return a.reduce((s,c,k)=>s+c*(pop(k&x)%2?-1:1),0)}
function convolve(a,b){const c=Array(a.length).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i^j]+=a[i]*b[j];return c}
function isqrtceil(n){if(n<0||!Number.isSafeInteger(n))throw Error('bad radicand');let lo=0,hi=1;while(hi*hi<n)hi*=2;while(lo<hi){const m=Math.floor((lo+hi)/2);if(m*m>=n)hi=m;else lo=m+1}return lo}
function oneTest(F,L,G,t,s){
 const H=convolve(F,L),m=H.reduce((z,x)=>z+Math.abs(x),0),g=G.reduce((z,x)=>z+Math.abs(x),0);
 const delta=Math.max(0,m-Math.abs(H[t])-s*H[t]),gamma=Math.max(0,g-Math.abs(G[t])+s*G[t]);
 const rho=isqrtceil(delta),lossBound=2*rho+2*gamma;let checks=0;
 for(let x=0;x<F.length;x++){const f=evalF(F,x),l=evalF(L,x),h=evalF(H,x),gg=evalF(G,x),q=s*(pop(t&x)%2?-1:1);
  if(h!==f*l||q*h< -delta||q*gg>gamma)throw Error('pointwise coefficient bound');
  const vals=[];for(const u of [-1,1])for(const v of [-1,1])vals.push([u,v,u*f+v*l+u*v*gg]);
  const opt=Math.min(...vals.map(v=>v[2])),tied=Math.min(...vals.filter(v=>v[1]===q*v[0]).map(v=>v[2]));
  const closed=q*gg-Math.abs(f+q*l);if(tied!==closed)throw Error('closed formula');
  if(tied-opt<0||tied-opt>lossBound||(delta===0&&gamma===0&&tied!==opt))throw Error('tie loss bound');
  checks++;
 }
 return {delta,gamma,lossBound,checks}
}
function run(){
 const bank=[];for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)bank.push([i,j]);
 let tuples=0,tests=0,checks=0,zero=0;
 for(const F of bank)for(const L of bank)for(const G of bank){tuples++;for(let t=0;t<2;t++)for(const s of [-1,1]){const z=oneTest(F,L,G,t,s);tests++;checks+=z.checks;if(z.lossBound===0)zero++}}
 const nonproportional=oneTest([2,1],[3,-1],[-1,0],0,1);
 const paid=oneTest([1,0,0,0],[0,1,1,1],[0,0,0,0],1,1);
 return {tuples,tests,checks,zero,nonproportional,paid};
}
if(typeof module!=='undefined')module.exports={run,oneTest};
if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
