// Pure weighted graph metric rounding controls with exact integer-scaled radius arithmetic.
// Supplied feasible metrics only, not an LP optimizer or physical source generator.
const cases=[
 {n:6,D:2,edges:[[0,1,2],[1,2,5],[2,3,1],[3,4,3],[4,5,4]],dist:(i,j)=>Math.min(2,Math.abs(i-j))},
 {n:5,D:8,edges:Array.from({length:5},(_,i)=>Array.from({length:4-i},(_,j)=>[i,i+j+1,1+(i+2*j)%5])).flat(),dist:(i,j)=>Math.abs(i-j)},
 {n:9,D:2,edges:[...Array.from({length:3},(_,t)=>[[3*t,3*t+1,20],[3*t,3*t+2,20],[3*t+1,3*t+2,20]]).flat(),[0,3,1],[3,6,1],[0,6,1]],dist:(i,j)=>Math.floor(i/3)===Math.floor(j/3)?0:2},
 {n:3,D:2,edges:[[0,2,7],[1,2,7]],classes:[0,0,1],dist:(i,j)=>0}
];
let out={stocks:cases.length,metricTriangles:0,compatibilityChecks:0,ballIntervals:0,acceptedBalls:0,cutChecks:0,cases:[]};
for(const S of cases){
 const {n,D,edges}=S,g=n,cls=S.classes||Array.from({length:n},(_,i)=>i),A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>S.dist(i,j))),adj=new Set(edges.map(([u,v])=>[u,v].sort((a,b)=>a-b).join(",")));
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){if(A[i][i]!==0||A[i][j]!==A[j][i]||A[i][j]<0||A[i][j]>D)throw Error("metric");
 if(i!==j&&cls[i]!==cls[j]&&!adj.has([i,j].sort((a,b)=>a-b).join(","))&&A[i][j]!==D)throw Error("incompatible");for(let k=0;k<n;k++){if(A[i][j]>A[i][k]+A[k][j])throw Error("triangle");out.metricTriangles++}}
 let C=edges.reduce((z,[u,v,w])=>z+w*A[u][v],0),L=2*Math.ceil(Math.log2(g+1))+2,clusters=[],U=new Set(Array.from({length:n},(_,i)=>i)),paid=0,charge=0;
 if(C===0){while(U.size){let p=[...U][0],B=[p],bs=new Set(B);for(let i=0;i<B.length;i++)for(const[u,v,w] of edges){const o=u===B[i]?v:v===B[i]?u:-1;if(o>=0&&U.has(o)&&!bs.has(o)){bs.add(o);B.push(o)}}clusters.push(B);for(const x of B)U.delete(x)}}
 else while(U.size){const p=[...U][0],Es=edges.filter(([u,v])=>U.has(u)&&U.has(v)),vals=[...new Set([0,D/2,...[...U].map(x=>A[p][x]).filter(x=>x>0&&x<D/2)])].sort((a,b)=>a-b);let pick=null;
 for(let k=0;k<vals.length-1;k++){const lo=vals[k],hi=vals[k+1],B=[...U].filter(x=>2*A[p][x]<lo+hi),M=new Set(B);let cut=0,b=C,inc=0;
 for(const[u,v,w] of Es){const iu=M.has(u),iv=M.has(v);if(iu||iv)inc+=w*A[u][v];if(iu&&iv)b+=g*w*A[u][v];else if(iu||iv){cut+=w;b-=g*w*A[p][iu?u:v]}}
 out.ballIntervals++;let slope=g*cut;if(cut*D*g>=L*(slope*hi+b))continue;
 let ln=lo,ld=1;if(cut){const tn=cut*D*g-L*b,td=L*slope;if(tn>lo*td){ln=tn;ld=td}}
 const rn=ln+hi*ld,rd=2*ld;if(!(rn>lo*rd&&rn<hi*rd))throw Error("radius interval");
 const Vn=slope*rn+b*rd;if(cut*D*g*rd>L*Vn||Vn>(C+g*inc)*rd)throw Error("ball inequality");
 pick={B,cut,inc};break;
 }
 if(!pick)throw Error("no radius");clusters.push(pick.B);for(const v of pick.B)U.delete(v);paid+=pick.cut;charge+=pick.inc;out.acceptedBalls++;
 }
 let labels=new Array(n);clusters.forEach((B,k)=>{for(const i of B)labels[i]=k;for(const i of B)for(const j of B)if(i!==j&&cls[i]!==cls[j]){if(!adj.has([i,j].sort((a,b)=>a-b).join(",")))throw Error("cluster incompatible");out.compatibilityChecks++}});
 const actualCut=edges.reduce((z,[u,v,w])=>z+(labels[u]!==labels[v]?w:0),0);if(actualCut!==paid||paid*D>2*L*C||charge>C)throw Error("cut bound");out.cutChecks++;
 out.cases.push({n,objectiveNum:C,objectiveDen:D,clusters,paid,logFactor:2*L,chargeNum:charge});
}
console.log(JSON.stringify(out));
// Verified output:
// {"stocks":4,"metricTriangles":1097,"compatibilityChecks":22,"ballIntervals":14,"acceptedBalls":14,"cutChecks":4,"cases":[{"n":6,"objectiveNum":15,"objectiveDen":2,"clusters":[[0],[1],[2],[3],[4],[5]],"paid":15,"logFactor":16,"chargeNum":15},{"n":5,"objectiveNum":60,"objectiveDen":8,"clusters":[[0],[1],[2],[3],[4]],"paid":30,"logFactor":16,"chargeNum":60},{"n":9,"objectiveNum":6,"objectiveDen":2,"clusters":[[0,1,2],[3,4,5],[6,7,8]],"paid":3,"logFactor":20,"chargeNum":6},{"n":3,"objectiveNum":0,"objectiveDen":2,"clusters":[[0,2,1]],"paid":0,"logFactor":12,"chargeNum":0}]}
