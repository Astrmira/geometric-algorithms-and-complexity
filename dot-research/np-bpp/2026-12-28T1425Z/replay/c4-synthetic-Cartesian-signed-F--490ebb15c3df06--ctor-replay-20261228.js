'use strict';
// Pure finite coefficient Cartesian product supports, arbitrary hidden change of basis.
const par=x=>{let z=0;for(;x;x&=x-1)z^=1;return z};
const lead=x=>31-Math.clz32(x);
function add(M,k,c){const v=(M.get(k)||0)+c;if(v)M.set(k,v);else M.delete(k)}
function conv(A,B){const C=new Map;for(const[a,x]of A)for(const[b,y]of B)add(C,a^b,x*y);return C}
function equal(A,B){return A.size===B.size&&[...A].every(([k,v])=>B.get(k)===v)}
function lin(d,vs){const piv=new Map,B=[];function coord(v){let c=0;while(v){const z=piv.get(lead(v));if(!z)break;v^=z[0];c^=z[1]}return[v,c]}
 for(const h of vs){const[r,c]=coord(h);if(r){piv.set(lead(r),[r,c^(1<<B.length)]);B.push(h)}}
 function quotient(v){for(const k of [...piv.keys()].sort((a,b)=>b-a))if(v>>k&1)v^=piv.get(k)[0];return v}
 return{B,coord,quotient}
}
function period(S){const a=S[0],K=new Set(S);return S.map(x=>x^a).filter(h=>S.every(x=>K.has(x^h)))}
function test(spec,shiftMode,transformMode){
 const d=spec.reduce((z,o)=>z+o.d,0),axes=Array.from({length:d},(_,i)=>1<<i);
 // Fixed invertible elementary column operations; explicit inverse permutation on small ambient.
 for(let t=0;t<3*d;t++){const i=(t*3+transformMode)%d,j=(i+1+(t+transformMode)%(d-1))%d;axes[i]^=axes[j]}
 const tr=x=>axes.reduce((s,a,i)=>x>>i&1?s^a:s,0),inv=new Map(Array.from({length:1<<d},(_,x)=>[tr(x),x]));if(inv.size!==1<<d)throw Error('transform');
 const factors=[];let off=0,Q=new Map([[0,1]]),anchor=0;
 for(const o of spec){const F=new Map(o.S.map((x,i)=>[(x<<off),o.c[i]]));factors.push({off,d:o.d,F,H:new Set(period(o.S)),anchor:o.S[0]<<off});anchor^=o.S[0]<<off;
  Q=conv(Q,new Map([...F].map(([h,c])=>[tr(h),c])));off+=o.d}
 const S=[...Q.keys()].sort((a,b)=>a-b),P=new Map(Q);let kappa=shiftMode===0?-(Q.get(0)||0):7;if(shiftMode===0&&!Q.has(0))kappa=5;add(P,0,kappa);
 // Select the true support alternative among the two possible zero-label choices, based on known test generator only.
 const C=[...P.keys()].filter(v=>v!==0);if(S.includes(0))C.push(0);C.sort((a,b)=>a-b);if(C.join(',')!==S.join(','))throw Error('support alternative');
 const H=period(C),HB=lin(d,H),rep=new Map;for(const x of C){const q=HB.quotient(x);if(!rep.has(q))rep.set(q,x)}
 if(H.length!==1<<HB.B.length)throw Error('period rank');
 const T=[...rep.keys()],hist=new Map,low=new Map;for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++){const h=T[i]^T[j];hist.set(h,(hist.get(h)||0)+1);if(!low.has(h))low.set(h,rep.get(T[i])^rep.get(T[j]))}
 const cand=[...hist.keys()].sort((a,b)=>hist.get(b)-hist.get(a)||a-b),G=lin(d,cand),L=G.B.map(h=>low.get(h)),pure=[];
 for(const u of L){let x=inv.get(u),non=0,id=-1;for(let i=0;i<factors.length;i++){const f=factors[i],v=x>>f.off&((1<<f.d)-1);if(!f.H.has(v)){non++;id=i}}if(non!==1)throw Error('mixed accepted quotient');pure.push(id)}
 const s0=C[0],DB=lin(d,[...HB.B,...L]),B=lin(d,[...HB.B,...L,s0]);const hdim=HB.B.length;
 if(B.B.length!==hdim+L.length+(DB.coord(s0)[0]?1:0))throw Error('anchor rank');
 for(const h of C)if(B.coord(h)[0])throw Error('support span');
 // Use s0 chosen from S (not supplied local first tuple): decode its local anchors.
 const hs=inv.get(s0),A=[];
 for(const f of factors){const a=(hs>>f.off&((1<<f.d)-1))<<f.off;A.push(a);if(!f.F.has(a))throw Error('anchor member')}
 const mask=(1<<hdim)-1;
 function condition(F,z){const R=new Map;for(const [h,c]of F){const [r,v]=B.coord(h);if(r)throw Error('phase basis');add(R,v>>hdim,par(v&mask&z)?-c:c)}return R}
 let phases=0,zero=0;
 for(let z=0;z<1<<hdim;z++){
  let R=new Map([[0,1]]);for(let i=0;i<factors.length;i++){const f=factors[i],F=new Map([...f.F].map(([h,c])=>[tr(h^A[i]),c])),J=condition(F,z);
   for(const v of J.keys())for(let q=0;q<L.length;q++)if((v>>q&1)&&pure[q]!==i)throw Error('factor quotient contamination');
   R=conv(R,J)}
  const [rr,v]=B.coord(s0);if(rr)throw Error('anchor basis');const C=new Map;for(const [h,c]of R)add(C,h^(v>>hdim),par(v&mask&z)?-c:c);
  if(!equal(C,condition(Q,z)))throw Error('conditional product');if(!C.size)zero++;
  add(C,0,kappa);if(!equal(C,condition(P,z)))throw Error('conditional shifted objective');phases++;
 }
 return{d,support:S.length,periodRank:hdim,quotient:T.length,pureDirections:L.length,anchorExtra:B.B.length-hdim-L.length,phases,zero}
}
function run(){
 const A=[{d:2,S:[0,1,2],c:[2,-3,1]},{d:2,S:[0,1,2],c:[-1,4,2]}];
 const B=[{d:3,S:[0,1,2,3,4,5],c:[1,1,-2,-2,3,3]},{d:2,S:[0,1,2,3],c:[1,-1,2,-2]},{d:3,S:[4,5,6],c:[-2,1,4]}];
 const C=[{d:3,S:[4,5,6],c:[1,3,-2]},{d:3,S:[0,1,2,3],c:[1,1,1,1]},{d:1,S:[1],c:[5]}];
 const results=[];for(const s of [A,B,C])for(let k=0;k<2;k++)for(let t=0;t<5;t++)results.push(test(s,k,t));
 return{cases:results.length,phaseChecks:results.reduce((s,r)=>s+r.phases,0),zeroFactors:results.reduce((s,r)=>s+r.zero,0),first:results[0],periodAffine:results[10],singletonAnchor:results[20]};
}
if(typeof module!=='undefined')module.exports={run};
if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
