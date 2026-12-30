'use strict';
const assert=(x,m)=>{if(!x)throw Error(m||"assert")};
const P=[[0,0,0],[2,0,1],[0,2,0],[2,2,1],[0,0,3],[2,0,3],[0,2,4],[2,2,4],[1,1,1],[1,0,2],[3,1,2],[-1,1,1]];
const N=P.length,all=(1<<N)-1,pop=x=>{let n=0;while(x){x&=x-1;n++;}return n;},norm=x=>x.reduce((s,y)=>s+y*y,0),B=new Map(),centers=P.map(x=>x.map(t=>2*t));
for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)centers.push(P[i].map((x,k)=>x+P[j][k]));
for(const c of centers){let d=P.map(p=>norm(p.map((x,j)=>2*x-c[j]))),vals=[...new Set(d)].sort((a,b)=>a-b);for(let z=0;z+1<vals.length;z++){let R2num=vals[z]+vals[z+1],mask=0;for(let i=0;i<N;i++)if(2*d[i]<R2num)mask|=1<<i;let k=pop(mask);if(k>=3&&k<=6&&!B.has(mask))B.set(mask,{c,R2num});}}
let rows=[...B.keys()],reps=[];
for(let row of rows)if(!reps.some(r=>pop(row&r)>=2))reps.push(row);
assert(rows.every(row=>reps.some(r=>pop(row&r)>=2)));
const locals=reps.map(rep=>rows.map(r=>r&rep).filter(s=>pop(s)>=2)),nets=[];
for(let i=0;i<reps.length;i++){let best=null;for(let s=0;s<=all;s++)if((s&reps[i])===s&&locals[i].every(x=>x&s)&&(best===null||pop(s)<pop(best)))best=s;assert(best!==null);nets.push(best);}
let allRepairs=0,covered=0,badCounts=new Array(reps.length).fill(0),sampleChecks=0;
for(let S=0;S<=all;S++){let T=S;
 for(let i=0;i<reps.length;i++)if(locals[i].some(x=>!(x&S))){T|=nets[i];badCounts[i]++;}
 assert(rows.every(r=>r&T),"global sample + local repairs covers band");allRepairs+=pop(T&~S);covered++;sampleChecks++;
}
for(let i=0;i<reps.length;i++){let fails=new Array(pop(reps[i])+1).fill(0);for(let S=0;S<=all;S++)if((S&reps[i])===S&&locals[i].some(x=>!(x&S)))fails[pop(S)]++;assert(fails.reduce((s,x)=>s+x,0)*(1<<(N-pop(reps[i])))===badCounts[i],"local conditional sample expectation");}
let badSets=new Set();
for(let row of rows){let {c,R2num}=B.get(row);for(let a of [[1,0,0],[0,1,0],[0,0,1],[1,1,0],[1,-1,1]])for(let d=-2;d<=5;d++)for(let w of [1,2]){
 let mask=0;for(let i=0;i<N;i++)if((row&(1<<i))&& (a.reduce((s,x,j)=>s+x*P[i][j],0)-d)**2>w*w*norm(a))mask|=1<<i;if(mask)badSets.add(mask);
 }
 for(let cx=-1;cx<=3;cx++)for(let cy=0;cy<=2;cy++)for(let cz of [0,2,4])for(let R of [1,2]){
 let mask=0;for(let i=0;i<N;i++)if(row&(1<<i)){let x=P[i][0]-cx,y=P[i][1]-cy,z=P[i][2]-cz,lhs=x*x+y*y+z*z+R*R-1;if(lhs>0&&lhs*lhs>4*R*R*(x*x+y*y))mask|=1<<i;}if(mask)badSets.add(mask);
 }
 let mask=0;for(let i=0;i<N;i++)if((row&(1<<i))&&2*norm(P[i].map((x,j)=>2*x-c[j]))<R2num-4)mask|=1<<i;if(mask)badSets.add(mask);
}
function choose(n,k){let t=1;for(let j=1;j<=k;j++)t=t*(n-j+1)/j;return Math.round(t);}
let distributions=0,uniformEvent=0;
for(let mask of badSets){let m=pop(mask),hist=new Array(m+1).fill(0);for(let S=0;S<=all;S++)hist[pop(S&mask)]++;for(let z=0;z<=m;z++)assert(hist[z]===choose(m,z)*(1<<(N-m)),"exact binomial mass for literal geometric bad set");distributions++;}
for(let S=0;S<=all;S++)if([...badSets].every(x=>pop(x)<3||pop(x&S)>=1))uniformEvent++;
let result={N,actualBandRows:rows.length,representatives:reps.length,localRepairSizes:nets.map(pop),allGlobalSamples:sampleChecks,covered,repairExtraNumerator:allRepairs,repairDenominator:1<<N,conditionalRepairChecks:reps.length,geometricBadSets:badSets.size,exactSamplingDistributions:distributions,uniformMassEventSamples:uniformEvent};
console.log(JSON.stringify(result,null,2));