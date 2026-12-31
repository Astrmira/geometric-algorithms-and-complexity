function replay(){
 const ck=(x,s)=>{if(!x)throw Error(s)},dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0n),sub=(a,b)=>a.map((v,i)=>v-b[i]),add=(a,b)=>a.map((v,i)=>v+b[i]),mul=(a,k)=>a.map(v=>v*k),nz=a=>a.some(x=>x!==0n);
 function gcd(x,y){x=x<0n?-x:x;y=y<0n?-y:y;while(y)[x,y]=[y,x%y];return x}function red(a){let g=a.reduce(gcd,0n);return g?a.map(x=>x/g):a}
 function rem(a,B){for(let b of B)a=red(sub(mul(a,dot(b,b)),mul(b,dot(a,b))));return a}
 function orth(A){let basis=[];for(let a of A){let x=rem(a,basis);if(nz(x))basis.push(x)}return basis}
 let seed=193129;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed*n/4294967296)};
 let S={realBanks:0,dictionarySubsets:0,completionGradeChecks:0,genericQueryPairs:0,equalAnchorScores:0,nonTieScorePairs:0,weightedOptimumChecks:0,unitPairSharpSizes:0};
 let all=[];for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++)for(let c=-5;c<=5;c++)for(let d=-5;d<=5;d++)if(a*a+b*b+c*c+d*d===25)all.push([a,b,c,d].map(BigInt));
 for(let bank=0;bank<28;bank++){let n=4+bank%5,ids=new Set;while(ids.size<n)ids.add(rnd(all.length));let X=[...ids].map(i=>all[i]),dir=[],edges=[];
 for(let i=0;i<n;i++)for(let j=0;j<i;j++){dir.push(sub(X[i],X[j]));edges.push([i,j])}
 let subset=edges.map((_,i)=>i).filter(j=>rnd(3)===0);if(!subset.length)subset=[0];let cost=X.map(()=>1+rnd(19)),min=[Infinity,Infinity],basis=orth(X);
 let W=[1n,32n,1024n,32768n];ck(dir.every(d=>dot(W,d)!==0n),'generic center');
 for(let m=0;m<(1<<n);m++){S.dictionarySubsets++;let A=X.filter((_,i)=>m>>i&1),B=orth(A),missing=dir.map(d=>nz(rem(d,B))),price=cost.reduce((s,c,i)=>s+((m>>i&1)?c:0),0);
 let covered=[!missing.some(Boolean),!subset.some(i=>missing[i])];ck(covered[0]===(B.length===basis.length),'all-pair vs full rank');for(let j=0;j<2;j++)if(covered[j])min[j]=Math.min(min[j],price);
 if(covered[0])continue;let v;for(let t=1n;t<999n;t++){v=rem([1n,t,t*t,t*t*t],B);if(nz(v)&&dir.every((d,i)=>!missing[i]||dot(v,d)!==0n))break;v=null}ck(v,'generic missing residual');
 let u=sub(mul(W,dot(v,v)),mul(v,dot(v,W))),nmax=dir.reduce((s,d)=>{let i=dot(u,d);if(i<0)i=-i;return i>s?i:s},0n)+1n,plus=add(u,mul(v,nmax)),minus=sub(u,mul(v,nmax));ck(dot(plus,plus)===dot(minus,minus),'equal norm');
 for(let a of A){ck(dot(a,plus)===dot(a,minus),'same observed score');S.equalAnchorScores++}
 let sp=X.map(x=>dot(x,plus)),sm=X.map(x=>dot(x,minus)),mx=t=>t.indexOf(t.reduce((a,b)=>a>b?a:b));ck(mx(sp)!==mx(sm),'different top1');S.genericQueryPairs++;
 for(let k=0;k<edges.length;k++){let [i,j]=edges[k];ck(sp[i]!==sp[j]&&sm[i]!==sm[j],'score tie');ck(((sp[i]>sp[j])!==(sm[i]>sm[j]))===missing[k],'precise difference span characterization');S.nonTieScorePairs++}S.completionGradeChecks+=2}
 let sorted=cost.map((c,i)=>[c,i]).sort((a,b)=>a[0]-b[0]);let B=[],total=0;for(let [c,i] of sorted){let z=rem(X[i],B);if(nz(z)){B.push(z);total+=c}}ck(total===min[0]&&min[1]<=min[0],'min-cost true-stock basis');S.weightedOptimumChecks++;S.realBanks++}
 for(let r=1;r<=6;r++){let X=[];for(let i=0;i<r;i++)for(let sign of [1n,-1n]){let x=Array(2*r).fill(0n);x[i]=sign;x[r+i]=1n;X.push(x)}
 let D=Array.from({length:r},(_,i)=>sub(X[2*i],X[2*i+1]));ck(orth(D).length===r,'secant rank');for(let omit=0;omit<2*r;omit++){let B=orth(X.filter((_,i)=>i!==omit));ck(D.some(d=>nz(rem(d,B))),'all endpoints necessary')}S.unitPairSharpSizes++}
 return S
}
console.log(JSON.stringify(replay(),null,2));
