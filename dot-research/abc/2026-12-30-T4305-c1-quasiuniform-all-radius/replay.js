"use strict";
const A=(x,m)=>{if(!x)throw Error(m)},R={banks:[],physicalSites:0,trueIntegerPowers:0,heavyQueries:0,deepHeavyQueries:0,coarseTrueHits:0,missedCoarseShellTraces:0,boundaryPopulationChecks:0,disjointHeavyBalls:0,disjointPairChecks:0};
let seed=2481,rnd=k=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)%k};
for(let m of [24,40,64]){
 let H=32,mH=m*H,N=m**3,P=new Int32Array(3*N),depth=new Int32Array(N);
 const id=(i,j,k)=>(i*m+j)*m+k;
 for(let i=0;i<m;i++)for(let j=0;j<m;j++)for(let k=0;k<m;k++){
  let z=id(i,j,k),x=i*H+1+rnd(15),y=j*H+1+rnd(15),w=k*H+1+rnd(15);
  // correlated deterministic adversarial jitter: alternate coordinate offsets
  if((i+j+k)%5===0)x=i*H+15;
  P[3*z]=x;P[3*z+1]=y;P[3*z+2]=w;depth[z]=Math.min(x,y,w,mH-x,mH-y,mH-w);
 }
 R.physicalSites+=N;
 let thresholds=[8,16,24,32].filter(s=>s<=m/1.3),Qs=[];
 for(let s of thresholds){
  let r=s**3,b=Math.max(1,Math.floor(s/8)),coarse=[];
  for(let i=0;i<m;i+=b)for(let j=0;j<m;j+=b)for(let k=0;k<m;k+=b)coarse.push(id(Math.min(i+b-1,m-1),Math.min(j+b-1,m-1),Math.min(k+b-1,m-1)));
  A(3*b*b*16<s*s||b===1,'actual block rep distance bound');
  let shell=0;for(let x of depth)if(x<s*H)shell++;A(shell*m<=6*N*(s+1),'exact elementary boundary shell population bound');R.boundaryPopulationChecks++;
  Qs.push({s,r,b,coarse,shell,heavy:0,missed:0});
 }
 const queries=[];
 for(let i=0;i<21;i++){
  let c=Array.from({length:3},()=>Math.floor((rnd(2001)/1000-.5)*mH)),rad=1+rnd(mH*2);queries.push({c,rr:rad*rad});
 }
 for(let s of thresholds){let c=[Math.floor(mH/2),Math.floor(mH/2),Math.floor(mH/2)],rad=Math.ceil(s*H*.85);queries.push({c,rr:rad*rad});}
 // giant radius near boundary; all first-x-layer points hit, x>=h miss.
 for(let axis=0;axis<3;axis++)for(let sign of [-1,1]){
  let c=[mH/2,mH/2,mH/2],big=1024*mH;c[axis]=sign<0?-big:mH+big;let rad=big+(sign<0?24:31);queries.push({c,rr:rad*rad});
 }
 const inside=(i,B)=>{let a=P[3*i]-B.c[0],b=P[3*i+1]-B.c[1],c=P[3*i+2]-B.c[2];return a*a+b*b+c*c<B.rr;};
 for(let B of queries){
  A(Number.isSafeInteger(B.rr)&&B.c.every(Number.isSafeInteger),'all squared-power integer arithmetic exact');
  let count=0,maxDepth=0;
  for(let i=0;i<N;i++)if(inside(i,B)){count++;maxDepth=Math.max(maxDepth,depth[i]);}
  R.trueIntegerPowers+=N;
  for(let Q of Qs)if(count>=Q.r){
   Q.heavy++;R.heavyQueries++;let hit=false;for(let i of Q.coarse){R.trueIntegerPowers++;if(inside(i,B)){hit=true;break;}}
   if(maxDepth>=Q.s*H){
    R.deepHeavyQueries++;
    A(hit,'every actual deep-interior-heavy ball hit by coarse grid');R.coarseTrueHits++;
   }
   if(!hit){A(maxDepth<Q.s*H&&count<=Q.shell,'true coarse-missed heavy ball supported in boundary layer');Q.missed++;R.missedCoarseShellTraces++;}
  }
 }
 for(let Q of Qs){
  let side=Q.s,rad=Math.ceil(Math.sqrt(3)*side*H/2)+1,balls=[];
  for(let i=0;i+side<=m;i+=3*side)for(let j=0;j+side<=m;j+=3*side)for(let k=0;k+side<=m;k+=3*side){
   let c=[(2*i+side)*H/2,(2*j+side)*H/2,(2*k+side)*H/2],B={c,rr:rad*rad};
   for(let x=i;x<i+side;x++)for(let y=j;y<j+side;y++)for(let z=k;z<k+side;z++)A(inside(id(x,y,z),B),'actual circumscribed heavy block hit');
   balls.push(B);R.disjointHeavyBalls++;
  }
  for(let i=0;i<balls.length;i++)for(let j=0;j<i;j++){let dist=balls[i].c.reduce((u,x,k)=>u+(x-balls[j].c[k])**2,0);A(dist>(2*rad)**2,'actual disjoint heavy ball pair');R.disjointPairChecks++;}
 }
 R.banks.push({m,N,queries:queries.length,thresholds:Qs.map(q=>({s:q.s,r:q.r,block:q.b,coarse:q.coarse.length,shell:q.shell,heavy:q.heavy,missed:q.missed}))});
}
if(typeof console!=="undefined")console.log(JSON.stringify(R,null,2));else text(JSON.stringify(R,null,2));
