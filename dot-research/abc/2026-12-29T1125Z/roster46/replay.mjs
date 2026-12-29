import { readFileSync } from "node:fs";
const cert=JSON.parse(readFileSync(new URL("./negative.json",import.meta.url),"utf8"));
const positive=readFileSync(new URL("./positive.txt",import.meta.url),"utf8");

const ok=(b,s)=>{if(!b)throw Error(s)},B=BigInt,idx=(a,b,c)=>(a*7+b)*7+c,P=cert.P.map(t=>t.map(B)),norm=P.map(t=>t.reduce((s,x)=>s+x*x,0n)),G=new Uint8Array(343); G.fill(1);
const abs=x=>x<0n?-x:x,D0=B(cert.D),Pmax=P.flat().reduce((a,x)=>a>abs(x)?a:abs(x),0n),scale=10n**10n;let farkasChecks=0,pairChecks=0,positiveChecks=0,rankChecks=0,robustNegative=0,robustPositive=0;function det(A){if(A.length===1)return A[0][0];let z=0n;for(let j=0;j<A.length;j++)z+=(j%2?-1n:1n)*A[0][j]*det(A.slice(1).map(t=>t.filter((_,k)=>k!==j)));return z;}
for(const v of cert.excluded){let [i,j,k]=v.t,T=new Set([i,7+j,14+k]),S=[0n,0n,0n],M=0n;for(const [a,b,w0]of v.p){let w=B(w0);ok(w>0n&&T.has(a)&&!T.has(b),"positive Farkas support");for(let d=0;d<3;d++)S[d]+=w*(P[a][d]-P[b][d]);M+=w*(norm[b]-norm[a]);pairChecks++;}
 ok(S.every(x=>x===0n)&&M<0n,"infeasibility sum");let A=[v.p.map(()=>1n),...[0,1,2].map(d=>v.p.map(([a,b])=>P[a][d]-P[b][d]))],detA=det(A);ok(v.p.length===4&&detA!==0n,"independent supports");rankChecks++;
 let den=abs(detA),sgn=detA<0n?-1n:1n,adj=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>(i+j)%2?-det(A.filter((_,r)=>r!==j).map(t=>t.filter((_,c)=>c!==i))):det(A.filter((_,r)=>r!==j).map(t=>t.filter((_,c)=>c!==i)))));
 let Bnum=adj.reduce((m,t)=>{let s=abs(t[0])+D0*(abs(t[1])+abs(t[2])+abs(t[3]));return m>s?m:s;},0n),wnum=adj.map(t=>sgn*t[0]),wmin=wnum.reduce((a,x)=>a<x?a:x);
 let slacknum=-v.p.reduce((s,[a,b],i)=>s+(norm[b]-norm[a])*wnum[i],0n),Knum=(12n*Pmax*D0+6n*D0*D0)*den;
 ok(wmin>0n&&slacknum>0n&&16n*Bnum<=den*scale&&32n*Bnum<=wmin*scale&&2n*(Knum+384n*Pmax*Pmax*Bnum)<=slacknum*scale,"robust Farkas inequalities");robustNegative++;ok(G[idx(i,j,k)]===1,"unique excluded");G[idx(i,j,k)]=0;farkasChecks++;}
ok(farkasChecks===208&&G.reduce((s,x)=>s+x,0)===135&&cert.eligible.every(t=>G[idx(...t)]===1),"eligible cover");let cover=new Set(cert.cover),pairCoverChecks=0;ok(cover.size===46&&[...cover].every(x=>x>=0&&x<147),"pair cover size");for(let i=0;i<7;i++)for(let j=0;j<7;j++)for(let k=0;k<7;k++)if(G[idx(i,j,k)]){ok(cover.has(7*i+j)||cover.has(49+7*i+k)||cover.has(98+7*j+k),"cover every eligible triple");pairCoverChecks++;}
let L=positive.trim().split(/\n/),D=B(L[0]),PP=L.slice(1,22).map(x=>x.trim().split(/\s+/).map(B));ok(D===B(cert.D)&&PP.every((t,i)=>t.every((x,j)=>x===P[i][j])),"same coordinate bank");
let pc=0;for(let line of L.slice(22)){let [i,j,x,y,z,r]=line.trim().split(/\s+/).map(B);i=Number(i);j=Number(j);let k=(4*(i+j))%7,T=new Set([i,7+j,14+k]);for(let a=0;a<21;a++){let d=(P[a][0]-x)**2n+(P[a][1]-y)**2n+(P[a][2]-z)**2n;ok(T.has(a)?d<r:d>r,"strict positive");positiveChecks++;let L1=abs(P[a][0]-x)+abs(P[a][1]-y)+abs(P[a][2]-z);ok(2n*D0*L1+3n*D0*D0<abs(r-d)*scale,"robust positive margin");robustPositive++;}pc++;}
ok(pc===46,"46 positive witnesses");
function permutations(A){if(A.length===0)return[[]];return A.flatMap((x,i)=>permutations(A.filter((y,j)=>j!==i)).map(t=>[x,...t]));}
let AA=permutations([2,3,4,5,6]).map(a=>[0,1,...a]),BB=permutations([1,2,3,4,5,6]).map(b=>[0,...b]);
let total=0,pruned=0,dpCases=0,dpStates=0,best=0,first=null,hist={},maxUpper=0,maxArrangements=[];
let bits=Array(128).fill(0).map((_,i)=>i.toString(2).split('1').length-1);
for(let a of AA)for(let b of BB){let C=new Int16Array(49);for(let i=0;i<7;i++)for(let j=0;j<7;j++){let r=(a[i]+b[j])%7;for(let k=0;k<7;k++)C[7*r+k]+=G[idx(i,j,k)];}
 total++;let upper=0;for(let r=0;r<7;r++)upper+=Math.max(...C.slice(7*r,7*r+7));hist[upper]=(hist[upper]||0)+1;maxUpper=Math.max(maxUpper,upper);if(upper===46)maxArrangements.push({a,b,C:[...C]});if(upper<=46){pruned++;continue;}
 let W=new Int16Array(128);W.fill(-1000);W[0]=0;for(let mask=0;mask<127;mask++){let r=bits[mask];for(let k=0;k<7;k++)if(!(mask&(1<<k))){let x=mask|(1<<k);W[x]=Math.max(W[x],W[mask]+C[7*r+k]);dpStates++;}}dpCases++;ok(W[127]<=46,"assignment upper");if(W[127]>best){best=W[127];first={a,b};}}
ok(total===86400&&pc===46&&maxArrangements.length===1,"complete normalized relabels");let A=maxArrangements[0],symbols=permutations([0,1,2,3,4,5,6]).filter(p=>p.reduce((s,v,r)=>s+A.C[7*r+v],0)===46);ok(symbols.length===1&&symbols[0].join(',')==='0,4,1,5,2,6,3',"unique optimal symbol permutation");
console.log(JSON.stringify({farkasChecks,rankChecks,pairChecks,positiveChecks,robustNegative,robustPositive,pairCoverChecks,eligible:135,total,pruned,dpCases,dpStates,maxUpper,hist,normalizedBest:maxArrangements[0],symbols,upper:46},null,2));