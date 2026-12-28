"use strict";
const data=INPUT;let V=[...new Set(data.types.map(x=>x[0]).filter(x=>BigInt(x)!==0n))].map(BigInt).sort((a,b)=>a<b?-1:a>b?1:0),U=V.filter(x=>!(x&(x-1n))),d=U.length;if(d!==data.rank)throw Error("rank");
let idx=V.map(x=>U.map((y,i)=>x&y?i:-1).filter(i=>i>=0));for(let j=0;j<V.length;j++)if(idx[j].reduce((x,i)=>x^U[i],0n)!==V[j])throw Error("basis");
let wt=new Map();for(let [hx,b,m] of data.types){let a=wt.get(String(BigInt(hx)))||[0,0];a[0]+=b*m;a[1]+=(1-b)*m;wt.set(String(BigInt(hx)),a)}let W=V.map(x=>wt.get(String(x))),zero=wt.get("0")[0],n=V.length,L=V.map(x=>"0x"+x.toString(16)),map=new Map(V.map((x,i)=>[String(x),i]));
let T=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let k=map.get(String(V[i]^V[j]));if(k!==undefined&&k>j)T.push([i,j,k])}
let adj=Array.from({length:n},()=>[]),uf=Array.from({length:n+T.length},(_,i)=>i),find=i=>uf[i]===i?i:(uf[i]=find(uf[i]));for(let i=0;i<T.length;i++)for(let a of T[i]){let u=find(a),v=find(n+i);if(u===v)throw Error("triangle bank not tree");uf[u]=v;adj[a].push(i)}
let comps=new Map();for(let i=0;i<n;i++){let u=find(i);if(!comps.has(u))comps.set(u,[]);comps.get(u).push(i)}
function rank(A){let basis=new Map;for(let x of A)while(x){let j=x.toString(2).length-1;if(basis.has(j))x^=basis.get(j);else{basis.set(j,x);break}}return basis.size}
let rel=T.map(t=>t.reduce((a,j)=>a^(1n<<BigInt(j)),0n));if(rank(rel)!==n-d||T.length!==n-d)throw Error("complete triangle relation rank");
let atoms=[],forced=[],sumMin=zero,minCount=1n,compStats=[],seenVar=new Set,seenFactor=new Set;
function varSolve(a,parent){if(seenVar.has(a))throw Error("var visited twice");seenVar.add(a);let v=W[a].slice();for(let fi of adj[a])if(fi!==parent){let msg=factorSolve(fi,a);v[0]+=msg[0];v[1]+=msg[1]}return v}
function factorSolve(fi,parent){if(seenFactor.has(fi))throw Error("factor visited twice");seenFactor.add(fi);let [p,q]=T[fi].filter(j=>j!==parent),P=varSolve(p,fi),Q=varSolve(q,fi),msg=[0,0];for(let b=0;b<2;b++){msg[b]=Math.min(P[0]+Q[b],P[1]+Q[b^1]);for(let t=0;t<2;t++){let s=P[t]+Q[t^b]-msg[b];if(s<0)throw Error("slack");if(s)atoms.push({rank:2,plane:fi,labels:[parent,p,q],phase:[b,t,t^b],lambdaW:s})}}return msg}
for(let C of [...comps.values()].sort((a,b)=>a[0]-b[0])){
 let axes=[...new Set(C.flatMap(j=>idx[j]))].sort((a,b)=>a-b),r=axes.length;if(rank(C.map(j=>V[j]))!==r)throw Error("rank component");let A=C.map(j=>idx[j].reduce((x,i)=>x^(1<<axes.indexOf(i)),0)),mins=C.map(()=>[Infinity,Infinity]),m=Infinity,cnt=0;
 for(let t=0;t<1<<r;t++){let ys=A.map(x=>{let y=0;for(let z=x&t;z;z&=z-1)y^=1;return y}),cost=ys.reduce((s,b,i)=>s+W[C[i]][b],0);if(cost<m){m=cost;cnt=1}else if(cost===m)cnt++;for(let j=0;j<C.length;j++)mins[j][ys[j]]=Math.min(mins[j][ys[j]],cost)}
 let F=[];for(let j=0;j<C.length;j++){if(mins[j][0]!==m||mins[j][1]!==m){let b=mins[j][0]===m?0:1,wrong=b^1,gap=mins[j][wrong]-m;if(!gap)throw Error("gap");F.push({label:C[j],phase:b,wrong,conditionalMinW:mins[j],gapW:gap,actualMultiplicity:W[C[j]][0]+W[C[j]][1]})}}
 if(F.length>1)throw Error("control expected <=1 forced per comp");
 let root=F.length?F[0].label:C[0],rt=varSolve(root,-1);if(Math.min(...rt)!==m||JSON.stringify(rt)!==JSON.stringify(mins[C.indexOf(root)]))throw Error("reroot minima");
 for(let b=0;b<2;b++)if(rt[b]>m)atoms.push({rank:1,labels:[root],phase:[b],lambdaW:rt[b]-m});forced.push(...F);sumMin+=m;minCount*=BigInt(cnt);compStats.push({rank:r,n:C.length,root,rootMin:rt,min:m,count:cnt,forced:F.length})
}
if(seenVar.size!==n||seenFactor.size!==T.length)throw Error("coverage");
let const4=0,coeff4=Array(n).fill(0);for(let a of atoms){if(a.rank===1){const4+=2*a.lambdaW;coeff4[a.labels[0]]+=2*a.lambdaW*(a.phase[0]?-1:1)}else{const4+=a.lambdaW;if(!a.labels.every(j=>T[a.plane].includes(j)))throw Error("plane");for(let j=0;j<3;j++)coeff4[a.labels[j]]+=a.lambdaW*(a.phase[j]?-1:1)}}
let expectedConst4=4*(zero-sumMin)+2*W.reduce((s,a)=>s+a[0]+a[1],0),expectedCoeff4=W.map(a=>2*(a[0]-a[1]));
if(const4!==expectedConst4||coeff4.some((x,j)=>x!==expectedCoeff4[j]))throw Error("exact Fourier scaled identity");
let gapSum=forced.reduce((s,x)=>s+x.gapW,0),rankF=rank(forced.map(x=>V[x.label])),forcedMult=forced.reduce((s,x)=>s+x.actualMultiplicity,0),trueForced=forced.map(x=>({...x,normal:L[x.label],scaled4QPenalty:6*x.gapW}));
let hist={};for(let f of forced)hist[f.gapW]=(hist[f.gapW]||0)+1;
let result={scope:"one fixed derived rank296 chart, no new pins/rechart; exact reroot local rank2 indicator cert",rank:d,labelCount:n,triangleCount:T.length,componentCount:comps.size,relationRank:rank(rel),triangleForest:true,minW:sumMin,targetCount:String(minCount),forcedCount:forced.length,forcedRank:rankF,forcedPhysicalMultiplicity:forcedMult,forcedGapHistogram:hist,maxUnaryMassW:gapSum,maxUnaryMassQ3:String(3*gapSum/2),maxUnaryMass4Q:6*gapSum,positiveAtomsByRank:{1:atoms.filter(a=>a.rank===1).length,2:atoms.filter(a=>a.rank===2).length},allFourierChecks:true,constant4W:const4,labelHex:L,trianglePlanes:T,forced:trueForced,atoms,componentStats:compStats,coeff4W:coeff4};
JSON.stringify(result)