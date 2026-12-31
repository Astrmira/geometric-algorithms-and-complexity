'use strict';
// Actual integer spheres, lifted rank orders and exact fractional repair coverage.
const B=BigInt,A=(x,m)=>{if(!x)throw Error(m);},sg=x=>x<0n?-1:x>0n?1:0,ab=x=>x<0n?-x:x;
const dot=(a,b)=>a.reduce((z,x,j)=>z+x*b[j],0n),norm=a=>dot(a,a),sort=(x,y)=>x-y;
const rowKey=X=>[...X].sort(sort).join(',');
function guard(X,rows,h){let needs=rows.map(I=>X.reduce((s,i,j)=>s|(I.has(i)?1<<j:0),0)).filter(m=>pop(m)>=h),best=null;
 for(let s=1;s<1<<X.length;s++){if(best!==null&&pop(s)>=pop(best))continue;if(needs.every(m=>(s&m)!==0))best=s;}
 A(best!==null,'physical local guard');return X.filter((_,j)=>best>>j&1);}
function pop(s){let n=0;for(;s;s&=s-1)n++;return n;}
let stats={sites:0,actualBallRows:0,rankDirections:0,rankSorts:0,boundaryScoreTies:0,markedWindows:0,goodDirectionQualifications:0,weightedBlockNames:0,weightedBlockOccurrences:0,eligibleTrueRows:0,sampleControls:0,residualRows:0,failedWeightedBlocks:0,fractionalCoverChecks:0,minimumCoverageRatio:1e9,guardWeightSumChecks:0,quantileRows:0,positiveQuantileMargins:0,perturbations:0,strictPairChecks:0};
for(let seed=1;seed<=8;seed++){
 let P=Array.from({length:15},(_,i)=>[B((i*7+seed)%19-9),B((i*i*3+seed*5)%17-8),B((i*11+seed*2)%13-6)]),Z=P.map(p=>[...p,norm(p)]),N=P.length,rows=[];
 for(let j=0;j<17;j++){let c=[B(j%7-3),B((j*5+seed)%9-4),B(j%5-2)],rad=B(3+j%10),I=new Set(P.flatMap((p,i)=>p.reduce((s,x,h)=>s+(x-c[h])**2n,0n)<=rad*rad?[i]:[]));
 if(I.size>=3)rows.push({I,n:[...c.map(x=>-2n*x),1n]});}
 stats.sites+=N;stats.actualBallRows+=rows.length;
 let dirs=Array.from({length:67},(_,z)=>z<rows.length?rows[z].n:Array.from({length:4},(_,j)=>B(((7*z+3*j+seed)*(4*j+seed+3))%29-14)));
 let m=6,h=3,hh=2,qden=dirs.length,q0=64,weights=new Map,quals=Array(rows.length).fill(0),mass=Array(rows.length).fill(0);
 for(let v of dirs){stats.rankDirections++;let F=Z.map(z=>dot(v,z)),ids=P.map((_,i)=>i).sort((i,j)=>sg(F[i]-F[j])||i-j);stats.rankSorts++;
 for(let i=1;i<N;i++)if(F[ids[i]]===F[ids[i-1]])stats.boundaryScoreTies++;
 let blocks=[];for(let j=0;j<N;j+=m){let X=ids.slice(j,j+m);if(X.length<hh)continue;blocks.push(X);let key=rowKey(X),o=weights.get(key)||{X:[...X].sort(sort),w:0};o.w++;weights.set(key,o);stats.weightedBlockOccurrences++;}
 for(let z=0;z<rows.length;z++){let I=rows[z].I,good=false;for(let s=0;s+m<=N;s++){let C=ids.slice(s,s+m).filter(i=>I.has(i)).length;
 if(C>=h){good=true;stats.markedWindows++;}}
 if(good){quals[z]++;stats.goodDirectionQualifications++;A(blocks.some(X=>X.filter(i=>I.has(i)).length>=hh),'window partition proxy');}
 for(let X of blocks)if(X.filter(i=>I.has(i)).length>=hh)mass[z]++;}
 }
 stats.weightedBlockNames+=weights.size;for(let i=0;i<rows.length;i++)A(mass[i]>=quals[i],'fractional block availability');
 let eligible=rows.filter((_,i)=>quals[i]>=q0).map(x=>x.I);stats.eligibleTrueRows+=eligible.length;
 for(let s0=0;s0<37;s0++){let sample=new Set(P.flatMap((_,i)=>(i*17+s0*7+seed)%31<1+s0%9?[i]:[])),res=eligible.filter(I=>![...I].some(i=>sample.has(i))),lambda=Array(N).fill(0),expectedSum=0;
 stats.sampleControls++;stats.residualRows+=res.length;
 for(let {X,w} of weights.values())if(res.some(I=>X.filter(i=>I.has(i)).length>=hh)){let S=guard(X,eligible,hh);stats.failedWeightedBlocks++;expectedSum+=w*S.length;for(let i of S)lambda[i]+=w;}
 A(lambda.reduce((s,x)=>s+x,0)===expectedSum,'cost sum identity');stats.guardWeightSumChecks++;
 for(let I of res){let L=[...I].reduce((s,i)=>s+lambda[i],0);A(L>=q0,'fractional repair truly hits all retained residuals');stats.fractionalCoverChecks++;
 stats.minimumCoverageRatio=Math.min(stats.minimumCoverageRatio,L/q0);}
 }
 for(let {I,n} of rows){let a=Z.map(z=>dot(n,z)),order=P.map((_,i)=>i).sort((i,j)=>sg(a[i]-a[j])||i-j),T=order.slice(0,h);A(T.every(i=>I.has(i)),'actual power prefix');
 let q=Math.min(N-1,Math.max(h+2,I.size+1)),margin=a[order[q]]-a[order[h-1]];stats.quantileRows++;if(margin<=0n)continue;stats.positiveQuantileMargins++;
 let M=Z.map(z=>z.reduce((s,x)=>s+ab(x),0n)).reduce((x,y)=>x>y?x:y),scale=16n*M,outs=order.slice(q);
 for(let e=0;e<32;e++){let v=n.map((x,j)=>scale*x+margin*B((e>>j)&1?1:-1)),scores=Z.map(z=>dot(v,z)),rank=P.map((_,i)=>i).sort((i,j)=>sg(scores[i]-scores[j])||i-j);stats.perturbations++;
 A(T.every(i=>rank.indexOf(i)<q),'actual h marks within robust prefix');for(let i of T)for(let j of outs){A(scores[j]>scores[i],'strict allowed margin outside prefix');stats.strictPairChecks++;}}
 }
}
console.log(JSON.stringify({complete:true,...stats},null,2));