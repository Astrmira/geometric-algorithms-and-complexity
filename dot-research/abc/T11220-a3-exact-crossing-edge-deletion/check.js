const A=(q,m)=>{if(!q)throw Error(m||"assertion")};let seed=6512379;
function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
const key=(a,b)=>a<b?a+","+b:b+","+a;
function comps(n,e){let p=Array.from({length:n},(_,i)=>i);function root(i){while(p[i]!==i)i=p[i];return i;}for(let[a,b]of e)p[root(a)]=root(b);return p.map(root);}
const R={graphs:0,metricGraphs:0,nonmetricGraphs:0,edges:0,defects:0,beta:0,betaH:0,merges:0,pairedEdges:0,rowChecks:0,sharpGraphs:0,sharpRows:0,sharpTriples:0,sharpEdges:0,sharpGabriel:0,sharpRNG:0,sharpBeta:0,sharpMergeSteps:0,sharpDisjointCrossPairs:0,sharpGabrielPlaneChecks:0,subsetControls:0};
function certify(D,E,Qfun){
 let n=D.length,H=E.filter(e=>!Qfun(e)),Q=E.filter(Qfun),p=comps(n,H),c=new Set(p).size,beta=E.length-n+1,betaH=H.length-n+c,cur=p.slice(),seen=new Set(),steps=0,orders=[];
 A(beta>=0&&betaH>=0,"rank");for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t){A(E.some(e=>e.includes(s)&&D[e[0]===s?e[1]:e[0]][t]<D[s][t]),"actual strict row");R.rowChecks++;}
 while(new Set(cur).size>1){let x=-1,y=-1,dist=null;for(let a=0;a<n;a++)for(let b=0;b<a;b++)if(cur[a]!==cur[b]&&(dist===null||D[a][b]<dist)){x=a;y=b;dist=D[a][b];}
  A(dist!==null,"closest cross");A(!E.some(e=>key(...e)===key(x,y)),"closest cross present");
  A(!D.some((_,w)=>w!==x&&w!==y&&D[w][x]<dist&&D[w][y]<dist),"closest cross open lune");
  let u=E.filter(e=>e.includes(x)).map(e=>e.find(t=>t!==x)).find(t=>D[t][y]<dist),v=E.filter(e=>e.includes(y)).map(e=>e.find(t=>t!==y)).find(t=>D[t][x]<dist);
  A(u!==undefined&&v!==undefined&&cur[u]===cur[y]&&cur[v]===cur[x],"directed cross helpers");
  let pair=[key(x,u),key(y,v)];A(pair[0]!==pair[1]&&pair.every(k=>!seen.has(k)&&Q.some(e=>key(...e)===k)),"distinct new defect pair");
  pair.forEach(k=>seen.add(k));let a=cur[x],b=cur[y];cur=cur.map(v=>v===b?a:v);steps++;orders.push({x,y,u,v,pair});
 }
 A(steps===c-1&&seen.size===2*steps&&Q.length>=2*steps&&Q.length<=2*(beta-betaH),"defect tax");
 return{q:Q.length,beta,betaH,c,steps,orders};
}
function randomD(n,mode){let D=Array.from({length:n},()=>Array(n).fill(0));for(let a=0;a<n;a++)for(let b=0;b<a;b++)D[a][b]=D[b][a]=(mode===0?100:1)+rnd(mode===0?101:20);if(mode===1)for(let k=0;k<n;k++)for(let a=0;a<n;a++)for(let b=0;b<n;b++)D[a][b]=Math.min(D[a][b],D[a][k]+D[k][b]);return D;}
function randomG(D,mode){let n=D.length,E=[],rows=[],all=0n;for(let a=0;a<n;a++)for(let b=0;b<a;b++)E.push([b,a]);for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t){all|=1n<<BigInt(rows.length);rows.push([s,t]);}
let pay=E.map(e=>rows.reduce((m,[s,t],k)=>e.includes(s)&&D[e[0]===s?e[1]:e[0]][t]<D[s][t]?m|1n<<BigInt(k):m,0n));let g=E.map((_,i)=>i),ord=g.slice();for(let i=ord.length-1;i>0;i--){let j=rnd(i+1);[ord[i],ord[j]]=[ord[j],ord[i]];}
if(mode!==0)for(let i of ord)if((mode!==2||rnd(2))&&g.filter(k=>k!==i).reduce((m,k)=>m|pay[k],0n)===all)g=g.filter(k=>k!==i);return g.map(i=>E[i]);}
for(let i=0;i<1500;i++){let n=4+rnd(10),mode=i%3,D=randomD(n,mode),E=randomG(D,i%4),bad=([a,b])=>D.some((_,w)=>w!==a&&w!==b&&D[w][a]<D[a][b]&&D[w][b]<D[a][b]);
let z=certify(D,E,bad);R.graphs++;if(mode===2)R.nonmetricGraphs++;else R.metricGraphs++;R.edges+=E.length;R.defects+=z.q;R.beta+=z.beta;R.betaH+=z.betaH;R.merges+=z.steps;R.pairedEdges+=2*z.steps;
let Q=E.filter(e=>bad(e)&&rnd(2)),set=new Set(Q.map(e=>key(...e)));certify(D,E,e=>set.has(key(...e)));R.subsetControls++;
}
function glue(b){
 const base=[[0,0],[27,33],[182,-2],[171,7],[51,-5],[202,0]],cy=[[0,1],[1,4],[4,5],[5,2],[2,3],[3,0]],N=6*b,T=10000,J=1000000n;
 let E=[],P;
 for(let i=0;i<b;i++){for(let[a,c]of cy)E.push([6*i+a,6*i+c]);if(i+1<b)E.push([6*i+5,6*(i+1)]);}
 let attempts=0,trips=0;
 for(;;){attempts++;A(attempts<=100,"generic perturb");P=Array.from({length:N},(_,i)=>{let[x,y]=base[i%6];return[BigInt(x+T*Math.floor(i/6))*J+BigInt(rnd(201)-100),BigInt(y)*J+BigInt(rnd(201)-100)];});let ok=true;trips=0;
  for(let i=0;i<N;i++)for(let j=0;j<i;j++)for(let k=0;k<j;k++){let[a,b]=P[i],[c,d]=P[j],[e,f]=P[k];if((c-a)*(f-b)-(d-b)*(e-a)===0n)ok=false;trips++;}
  if(!ok)continue;
  let D=P.map(p=>P.map(q=>(p[0]-q[0])**2n+(p[1]-q[1])**2n)),ds=[];for(let i=0;i<N;i++)for(let j=0;j<i;j++)ds.push(D[i][j]);if(new Set(ds).size!==ds.length)continue;
  let gab=([a,b])=>D.some((_,w)=>w!==a&&w!==b&&D[w][a]+D[w][b]<=D[a][b]),rng=([a,b])=>D.some((_,w)=>w!==a&&w!==b&&D[w][a]<D[a][b]&&D[w][b]<D[a][b]);
  let z=certify(D,E,gab),k=certify(D,E,rng);A(z.beta===b&&z.q===2*b&&k.q===2*b,"sharp independent cycles");
  function o(i,j,k){return(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[j][1]-P[i][1])*(P[k][0]-P[i][0]);}
  function cross(e,f){return o(e[0],e[1],f[0])*o(e[0],e[1],f[1])<0n&&o(f[0],f[1],e[0])*o(f[0],f[1],e[1])<0n;}
  for(let i=0;i<b;i++){let a=6*i;A(cross([a+2,a+3],[a+4,a+5])&&cross([a+1,a+4],[a+0,a+3]),"sharp edge-disjoint crossing pairs");R.sharpDisjointCrossPairs+=2;}
  let good=E.filter(e=>!gab(e));for(let i=0;i<good.length;i++)for(let j=0;j<i;j++){A(!cross(good[i],good[j]),"all Gabriel plane");R.sharpGabrielPlaneChecks++;}

  R.sharpGraphs++;R.sharpRows+=N*(N-1);R.sharpTriples+=trips;R.sharpEdges+=E.length;R.sharpBeta+=b;R.sharpGabriel+=z.q;R.sharpRNG+=k.q;R.sharpMergeSteps+=z.steps;
  return{b,N,attempts,edges:E.length,gabriel:z.q,rng:k.q,beta:z.beta,components:z.c,mergeSteps:z.steps};}
}
let sharp=[1,2,3,5,10,20].map(glue);
console.log(JSON.stringify({totals:R,sharp},null,2));