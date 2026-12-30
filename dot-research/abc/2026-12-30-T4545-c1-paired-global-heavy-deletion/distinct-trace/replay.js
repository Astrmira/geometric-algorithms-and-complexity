'use strict';
const assert=(x,m)=>{if(!x)throw Error(m||'assert')},ones=n=>(1n<<BigInt(n))-1n;
const res={banks:[],effectiveQueries:0,emptyQueries:0,nonemptyTraces:0,reconstructedAddresses:0,layerBlockTests:0,absentLayerRecovery:0,crossPrecisionDisjointTests:0,formulaChecks:0};
function bank(k,m){
 const a=k+2*m,b=k+m,labels=[];
 for(let i=1;i<=k;i++)for(let h=0;h<(1<<a);h++){let u=h&~((1<<(i-1))-1),w=h&((1<<(i-1))-1);for(let q=0;q<=m;q++)if(u&(1<<(i+2*q-1)))w|=1<<(i+q-1);labels.push({i,u,w});}
 let allTraces=new Set();
 for(let j=0;j<=m;j++){
  const M=new Map();for(let z=0;z<labels.length;z++){let x=labels[z],key=[x.i,x.u>>(x.i+2*j-1),x.w&((1<<(x.i+j))-1)].join(':');if(!M.has(key))M.set(key,[]);M.get(key).push(z);}
  for(let A of M.values())assert(A.length===(1<<j),'exact block size');
  let seen=new Set(),empty=0,E=2*k+2*m-j,nS=1<<(a-2*j),nT=1<<(k+j);
  for(let s0=0;s0<nS;s0++)for(let t=0;t<nT;t++){
   let s=s0<<(2*j),H=[],hitLayers=[];res.effectiveQueries++;
   for(let i=1;i<=k;i++){let key=[i,s>>(i+2*j-1),t&((1<<(i+j))-1)].join(':'),B=M.get(key),eq=((s>>(i+2*j-1))&1)===((t>>(i+j-1))&1);assert(Boolean(B)===eq,'paired equality');res.layerBlockTests++;if(B){H.push(...B);hitLayers.push({i,z:B[0]});}}
   if(!H.length){empty++;res.emptyQueries++;continue;}
   let key=H.join(',');assert(!seen.has(key),'nonempty injectivity');seen.add(key);assert(!allTraces.has(key),'cross-precision trace');allTraces.add(key);res.crossPrecisionDisjointTests++;
   let F=hitLayers[0],Z=hitLayers[hitLayers.length-1],ss=(labels[F.z].u>>(F.i+2*j-1))<<(F.i+2*j-1),tt=labels[Z.z].w&((1<<(Z.i+j))-1);
   for(let i=1;i<F.i;i++){let p=i+2*j-1,v=(tt>>(i+j-1))&1;ss|=(1-v)<<p;res.absentLayerRecovery++;}
   for(let i=Z.i+1;i<=k;i++){let p=i+j-1,v=(ss>>(i+2*j-1))&1;tt|=(1-v)<<p;res.absentLayerRecovery++;}
   assert(ss===s&&tt===t,'exact reconstruction');res.reconstructedAddresses++;
  }
  assert(empty===2**(E-k)&&seen.size===(2**k-1)*2**(E-k),'formula');res.formulaChecks++;res.nonemptyTraces+=seen.size;res.banks.push({k,m,j,labels:labels.length,effectiveBits:E,empty,nonempty:seen.size});
 }
}
bank(1,1);bank(2,2);bank(3,2);bank(4,2);bank(5,3);
console.log(JSON.stringify(res,null,2));