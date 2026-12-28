
// Pure affine bad-plane extremal/spectral controls. No physical input.
function run(){
 const dot=(a,b)=>{let x=a&b,t=0;while(x){x&=x-1;t^=1}return t}
 const span=xs=>{let S=new Set([0]);for(const x of xs)for(const y of [...S])S.add(x^y);return [...S].sort((a,b)=>a-b)}
 const rank=xs=>Math.log2(span(xs).length),all=n=>Array.from({length:1<<n},(_,i)=>i)
 const f=r=>(3**r-2**(r+1)+1)/2;
 const h=x=>x===0||x===1?0:-x*Math.log(x)-(1-x)*Math.log(1-x),c=2*Math.log(1.5)/Math.log(3),alpha=1+c,beta=3/alpha;
 let grid=0,minGap=0;
 for(let i=1;i<=300;i++)for(let j=0;j<=300-i;j++){let ps=[i/300,j/300,1-(i+j)/300],H=ps.reduce((s,p)=>s-(p>0?p*Math.log(p):0),0),gap=ps.reduce((s,p)=>s+h(p),0)-alpha*H;if(gap<-1e-10)throw Error("entropy inequality");minGap=Math.min(minGap,gap);grid++}
 function allPlanes(r){let P=new Map();for(let a=1;a<(1<<r);a++)for(let b=a+1;b<(1<<r);b++){let A=span([a,b]).filter(x=>x);P.set(A.join(","),A)}return [...P.values()]}
 const allspan=[];
 for(let r=1;r<=7;r++){
   const P=allPlanes(r),basis=Array.from({length:r+1},(_,i)=>i?1<<(i-1):0),ok=[];
   for(const G of P){
     const pat=new Set(basis.map(a=>dot(a,G[0])+2*dot(a,G[1])));
     if(pat.size>3)continue;
     if(pat.size!==3)throw Error("not full projected affine span");
     const pairs=[];for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)if(!(G[i]&G[j]))pairs.push([G[i],G[j]]);
     if(pairs.length!==1)throw Error("unique disjoint union");ok.push({B:[G[0],G[1]],val:[0,1,2,3].find(x=>!pat.has(x))});
   }
   if(ok.length!==f(r))throw Error("sharp count");
   let feasible=all(r).filter(a=>ok.every(E=>dot(a,E.B[0])+2*dot(a,E.B[1])!==E.val));if(feasible.length!==r+1||!basis.every(a=>feasible.includes(a)))throw Error("simplex sharp");
   const s=2**r-1,uniformSpectral=P.length/s**beta;
   allspan.push({r,fullPlanes:P.length,allowed:ok.length,affineDim:r,s,fullUniformSpectral:uniformSpectral});
 }
 let seed=98213,rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed>>>8};
 let randomChecks=0,robustChecks=0,rankLossChecks=0,weightedEntropyChecks=0,rankLossStrong=0;
 function choose2(k){return k<2?0:(2**k-1)*(2**k-2)/6}
 function bound(r,k){let d=r-k;return 2**(2*k)*f(d)+(k? (2**k-1)*2**(k-1)*(2**d-1):0)+choose2(k)}
 for(let t=0;t<350;t++){
   let r=t%2?3:4,P=allPlanes(r),Es=[];
   for(const G of P)if(rand()%4!==0){let a=G[0],b=G[1],val=rand()%4,w=1+rand()%5;Es.push({G,a,b,val,w});if(rand()%16===0)Es.push({G,a,b,val:(val+1+rand()%3)%4,w:1+rand()%4})}
   let W=Es.reduce((s,E)=>s+E.w,0),cost=a=>Es.reduce((s,E)=>s+(dot(a,E.a)+2*dot(a,E.b)===E.val?E.w:0),0);
   for(let e=0;e<5;e++){
     const S=all(r).filter(a=>cost(a)<=e);if(!S.length)continue;let d=rank(S.map(a=>a^S[0])),m=new Set(Es.map(E=>E.G.join(","))).size;
     const top=Es.map(E=>E.w).sort((a,b)=>b-a).slice(0,f(r)).reduce((s,x)=>s+x,0);
     // If event duplicates identical type were present, collapse weights first; generated distinct lambda per duplicate.
     if(W-top>(r+1)*e&&d===r)throw Error("robust rank failure");
     if(W-top>(r+1)*e)robustChecks++;
     if(e===0){if(m>bound(r,r-d))throw Error("rank-loss upper");rankLossChecks++;
       if(d<r&&m>f(r))rankLossStrong++;
       if(d===r&&m>f(r))throw Error("rank bound");randomChecks++}
   }
 }
 // Weighted entropy test on sharp simplex family under arbitrary weights.
 for(let r=2;r<=6;r++){
   const P=allPlanes(r).filter(G=>G.some((a,i)=>G.some((b,j)=>i<j&&!(a&b))));
   for(let t=0;t<30;t++){
     const weights=P.map(()=>1+rand()%20),W=weights.reduce((a,b)=>a+b,0),deg=new Map();
     P.forEach((G,i)=>G.forEach(a=>deg.set(a,(deg.get(a)||0)+weights[i])));
     let HR=weights.reduce((s,w)=>s-w/W*Math.log(w/W),0),HM=[...deg.values()].reduce((s,w)=>s-w/(3*W)*Math.log(w/(3*W)),0);
     if(HR+Math.log(2)>beta*HM+1e-10)throw Error("weighted entropy");weightedEntropyChecks++;
   }
 }
 function logfact(n){let z=0;for(let i=2;i<=n;i++)z+=Math.log(i);return z}
 let exponents=[];for(let t of [1,3,5,9,15,31,61,101]){let r=3*t,logM=logfact(r)-3*logfact(t),logS=Math.log(2)+logfact(r)-logfact(t)-logfact(2*t);exponents.push({t,r,logRatio:logM/logS})}
 return {alpha,beta,grid,minGap,allspan,randomChecks,robustChecks,rankLossChecks,rankLossStrong,weightedEntropyChecks,exponents}
}

console.log(JSON.stringify(run()));
