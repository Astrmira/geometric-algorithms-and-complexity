// Intrinsic rank depth: exact nested shifted dyadic cells (integer thirds).
const assert=(x,m)=>{if(!x)throw Error(m)};
function fd(a,b){let z=a/b;if(a<0n&&a%b)z--;return z}
function cell(r,j,g){let s=1n<<BigInt(j);let shift=g?(j%2?-s:s):0n;return fd(3n*BigInt(r)-shift,3n*s)}
function top(N){return Math.ceil(Math.log2(16*N))}
function exit(r,c,m,D,g){assert(cell(r,m,g)===cell(c,m,g),"common top");for(let e=1;e<=D;e++)if(cell(r,m-e,g)!==cell(c,m-e,g))return e;return D+1}
const stats={rankPairs:0,nestingChecks:0,nearRanks:0,metricChecks:0,maxGap:0,adjacentBoundaryControls:[],geometryBanks:0,actualSigns:0,actualCloserRankPairs:0,coordinateTies:0,clippedPivots:0};
let seed=1234567n;const rng=m=>{seed=(1664525n*seed+1013904223n)&((1n<<32n)-1n);return Number(seed%BigInt(m))};
for(let N of [5,17,32,67,256,1024,8191,8192,65537,1048576]){
 let m=top(N),S=2**m;
 for(let j=0;j<m;j++)for(let g=0;g<2;g++)for(let k=0;k<25;k++){
   let r=rng(N)+1,child=cell(r,j,g);
   // Compare grid child's first and last contained integer ranks, if in range.
   let len=2**j;for(let y=Math.max(1,r-len);y<=Math.min(N,r+len);y+=Math.max(1,Math.floor(len/9))){
     if(cell(y,j,g)===child){assert(cell(y,j+1,g)===cell(r,j+1,g),"nested shifted grid");stats.nestingChecks++}
   }
 }
 for(let k of [1,Math.max(2,Math.floor(Math.log2(N))),Math.max(2,Math.floor(Math.sqrt(N))),Math.max(2,Math.floor(N/3))]){
   let R=N/k,L=Math.log(4*R),D=Math.min(m,Math.ceil(Math.log2(S*L**3/k))),end=S/2**D;
   // Here m suffices for integer ranks (length 1 has at most one integer).
   for(let j=0;j<250;j++){
     let c=rng(N)+1,r=rng(N)+1,d=Math.abs(r-c),E=Math.max(exit(r,c,m,D,0),exit(r,c,m,D,1));
     stats.rankPairs++;
     if(d<=8*end+1){stats.nearRanks++;continue}
     let lam=Math.log2(N/(1+d)),gap=Math.abs(E-lam);stats.maxGap=Math.max(stats.maxGap,gap);stats.metricChecks++;
     assert(gap<=8,"grid maximum intrinsic log rank comparison")
   }
 }
 if(N>=32){
   let b=2**Math.floor(Math.log2(N/2)),c=b-1,r=b,D=m;
   let e0=exit(r,c,m,D,0),e1=exit(r,c,m,D,1);
   stats.adjacentBoundaryControls.push({N,ranks:[c,r],gridExits:[e0,e1],intrinsic:Math.log2(N/2)});
   assert(Math.max(e0,e1)>=m-2,"adjacent pair late in some grid");
 }
}
// Actual rational ellipse signs with arbitrary integer rational coordinates and ties.
// Choose denominator 2^E for extreme coordinate gaps, compare exact power.
for(let E of [8,64,256,1024]){
 let w=1n<<BigInt(E),v=[-w*w,-2n*w,-w,-1n,0n,0n,1n,w,2n*w,w*w],P=[];
 for(let i=0;i<v.length;i++)for(let j=0;j<v.length;j++)if(rng(3)!==0)P.push([v[i],v[j]]);
 const ord=[0,1].map(a=>P.map((_,i)=>i).sort((i,j)=>P[i][a]<P[j][a]?-1:P[i][a]>P[j][a]?1:i-j));
 const rank=ord.map((o,a)=>{let r=[];for(let i=0;i<o.length;i++){r[o[i]]=i+1;if(i&&P[o[i]][a]===P[o[i-1]][a])stats.coordinateTies++}return r});
 for(let z=0;z<20;z++){
   let c=[z===0?-2n*w*w:BigInt(rng(7)-3)*w,z===1?2n*w*w:BigInt(rng(7)-3)*w];
   let A=z%3===0?w*w:BigInt(rng(5)+1)*w,B=z%4===0?1n:BigInt(rng(5)+1)*w;
   let pivot=ord.map((o,a)=>{let i=o.findIndex(j=>P[j][a]>=c[a]);if(i<0){stats.clippedPivots++;return o.length}if(i===0&&P[o[0]][a]>c[a])stats.clippedPivots++;return i+1});
   const abs=a=>a<0n?-a:a,sq=a=>a*a;
   const hit=P.map(p=>{let z=sq(p[0]-c[0])*sq(B)+sq(p[1]-c[1])*sq(A)-sq(A)*sq(B);stats.actualSigns++;return z<=0n});
   let ids=P.map((_,i)=>i).filter(i=>hit[i]),quad=i=>Number(P[i][0]>=c[0])+2*Number(P[i][1]>=c[1]);
   for(let i of ids)for(let j of ids)if(quad(i)===quad(j)){
     if(Math.abs(rank[0][j]-pivot[0])<Math.abs(rank[0][i]-pivot[0])&&Math.abs(rank[1][j]-pivot[1])<Math.abs(rank[1][i]-pivot[1])){
       assert(abs(P[j][0]-c[0])<=abs(P[i][0]-c[0])&&abs(P[j][1]-c[1])<=abs(P[i][1]-c[1]),"intrinsic actual coordinate dominance");
       stats.actualCloserRankPairs++;
     }
   }
 }
 stats.geometryBanks++;
}
console.log(JSON.stringify(stats,null,2));
