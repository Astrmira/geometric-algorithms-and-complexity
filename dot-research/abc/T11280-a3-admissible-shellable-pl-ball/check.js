function orient(P,a,b,c){return (P[b][0]-P[a][0])*(P[c][1]-P[a][1])-(P[b][1]-P[a][1])*(P[c][0]-P[a][0]);}
function crossing(P,a,b,c,d){return a!==c&&a!==d&&b!==c&&b!==d&&orient(P,a,b,c)*orient(P,a,b,d)<0&&orient(P,c,d,a)*orient(P,c,d,b)<0;}
function d2(P,a,b){return(P[a][0]-P[b][0])**2+(P[a][1]-P[b][1])**2;}
function seedRand(seed0){let seed=seed0;return n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;};}
function stock(n,rand){let P=[];while(P.length<n){let q=[rand(41)-20,rand(41)-20],k=P.length;if(P.some(p=>p[0]===q[0]&&p[1]===q[1]))continue;P.push(q);let ok=true;for(let a=0;a<k;a++)for(let b=0;b<a;b++)if(!orient(P,a,b,k))ok=false;if(!ok)P.pop();}return P;}
function make(P){
 let n=P.length,E=[],id=Array.from({length:n},()=>Array(n).fill(-1));for(let a=0;a<n;a++)for(let b=0;b<a;b++){id[a][b]=id[b][a]=E.length;E.push([a,b]);}
 let X=E.map(([a,b])=>E.reduce((m,[c,d],j)=>crossing(P,a,b,c,d)?m|(1n<<BigInt(j)):m,0n)),rows=[];
 for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t){let H=0n;for(let u=0;u<n;u++)if(u!==s&&d2(P,u,t)<d2(P,s,t))H|=1n<<BigInt(id[s][u]);rows.push({s,t,H});}
 let maskBad=m=>rows.some(r=>!(r.H&~m)),good=[];let tests=0,sideTests=0,naiveFalse=0;
 for(let e=0;e<E.length;e++){
  let [a,b]=E[e],ok1=true,ok2=true,naive=true,elen=d2(P,a,b);
  for(let v=0;v<n;v++)for(let t=0;t<n;t++)if(v!==t&&v!==a&&v!==b&&t!==a&&t!==b){let weak=Math.min(d2(P,a,t),d2(P,b,t))>=d2(P,v,t);
   if(crossing(P,a,b,v,t)&&weak)ok1=false;
   if(orient(P,a,b,v)*orient(P,a,b,t)<0&&weak){naive=false;let f=(P[t][0]-P[a][0])*(P[b][0]-P[a][0])+(P[t][1]-P[a][1])*(P[b][1]-P[a][1]);if(f>0&&f<elen)ok2=false;}tests++;}
  if(ok1!==ok2||ok1===maskBad(X[e]))throw Error('single criterion '+JSON.stringify({P,e:E[e],ok1,ok2,bad:maskBad(X[e])}));if(ok1&&!naive)naiveFalse++;good[e]=ok1;sideTests++;
 }
 return {P,n,E,id,X,rows,good,maskBad,tests,sideTests,naiveFalse};
}

function incircle(P,a,b,c,d){let [dx,dy]=P[d].map(BigInt),v=[a,b,c].map(i=>{let x=BigInt(P[i][0])-dx,y=BigInt(P[i][1])-dy;return[x,y,x*x+y*y];});let A=v[0],B=v[1],C=v[2];let det=A[0]*(B[1]*C[2]-B[2]*C[1])-A[1]*(B[0]*C[2]-B[2]*C[0])+A[2]*(B[0]*C[1]-B[1]*C[0]);return orient(P,a,b,c)>0?det:-det;}

function pop(x){let c=0;while(x){x&=x-1n;c++;}return c;}
function faces(B,M){let {P,n,id}=B,F=[];for(let a=0;a<n;a++)for(let b=0;b<a;b++)for(let c=0;c<b;c++){if(!(M>>BigInt(id[a][b])&1n)||!(M>>BigInt(id[a][c])&1n)||!(M>>BigInt(id[b][c])&1n))continue;let ok=true;for(let v=0;v<n;v++)if(v!==a&&v!==b&&v!==c){let x=orient(P,a,b,v),y=orient(P,b,c,v),z=orient(P,c,a,v);if(x>0&&y>0&&z>0||x<0&&y<0&&z<0){ok=false;break;}}if(ok)F.push([a,b,c]);}return F;}
function height(B,i){let {P,n}=B;let M=1000000n;return (BigInt(P[i][0])**2n+BigInt(P[i][1])**2n)*M**BigInt(n)+M**BigInt(i);}
function liftCost(B,M){let {P}=B;return faces(B,M).reduce((s,f)=>s+BigInt(Math.abs(orient(P,...f)))*f.reduce((q,i)=>q+height(B,i),0n),0n);}
function liftedDet(B,a,b,c,d){let {P}=B,v=[a,b,c].map(i=>[BigInt(P[i][0]-P[d][0]),BigInt(P[i][1]-P[d][1]),height(B,i)-height(B,d)]),[A,C,D]=v;let det=A[0]*(C[1]*D[2]-C[2]*D[1])-A[1]*(C[0]*D[2]-C[2]*D[0])+A[2]*(C[0]*D[1]-C[1]*D[0]);return orient(P,a,b,c)>0?det:-det;}
function convexRegions(B,M,H,HV){if((M&H)!==H)return false;for(let v=0;v<B.n;v++)if(!HV.has(v)){let adj=[];for(let w=0;w<B.n;w++)if(w!==v&&(M>>BigInt(B.id[v][w])&1n))adj.push(w);if(!adj.length||adj.some(w=>adj.every(x=>orient(B.P,v,w,x)>=0)||adj.every(x=>orient(B.P,v,w,x)<=0)))return false;}return true;}
let rand=seedRand(112372),out={stocks:0,maxN:0,nonCocircular:0,faces:0,facets:0,boundaryRidge:0,internalRidge:0,facetPairs:0,equalEnergyPairs:0,localFlips:0,strictDownFlips:0,firstFacetUnique:0,cocircularStocks:0,incircleTies:0,liftSigns:0,interiorFaces:0,boundaryFaces:0,interiorPredTests:0,navConvexFaces:0,commonEdges:0,linkSpheres:0,linkBalls:0,linkEmpty:0,nontrivial:0,maxFacetCount:0,maxLinkDim:-1};
let samples=[];
function run(P){let n=P.length;let B=make(P),fs=[],all=0,allCommon=0n,goodMask=B.good.reduce((M,g,i)=>M|(g?1n<<BigInt(i):0n),0n),ties=0;
for(let a=0;a<n;a++)for(let b=0;b<a;b++)for(let c=0;c<b;c++)for(let d=0;d<c;d++){let x=incircle(P,a,b,c,d),y=liftedDet(B,a,b,c,d);if(!y||x>0n&&y<0n||x<0n&&y>0n)throw Error('perturb signs');out.liftSigns++;if(!x)ties++;}out.incircleTies+=ties;if(ties)out.cocircularStocks++;else out.nonCocircular++;

function enumF(i,M,X){if(i===B.E.length){all++;for(let j=0;j<B.E.length;j++)if(B.good[j]&&!(M>>BigInt(j)&1n)&&!(X>>BigInt(j)&1n))return;fs.push({M,cost:liftCost(B,M)});return;}enumF(i+1,M,X);if(B.good[i]&&!(X>>BigInt(i)&1n))enumF(i+1,M|(1n<<BigInt(i)),X|B.X[i]);}
enumF(0,0n,0n);fs.sort((a,b)=>a.cost<b.cost?-1:a.cost>b.cost?1:a.M<b.M?-1:1);
let h=0,H=0n,HV=new Set();for(let [a,b] of B.E){let plus=false,minus=false;for(let v=0;v<n;v++)if(v!==a&&v!==b){let z=orient(P,a,b,v);plus||=z>0;minus||=z<0;}if(!(plus&&minus)){h++;H|=1n<<BigInt(B.id[a][b]);HV.add(a);HV.add(b);}}
let m=3*n-3-h;for(let f of fs)if(pop(f.M)!==m||B.rows.some(r=>!(r.H&f.M)))throw Error('nontri facet');
let fullRidges=new Map();for(let {M} of fs)for(let j=0;j<B.E.length;j++)if(M>>BigInt(j)&1n){let k=M&~(1n<<BigInt(j));fullRidges.set(k,(fullRidges.get(k)||0)+1);}
let boundary=[...fullRidges].filter(([k,v])=>v===1).map(([k])=>k);if(n<=6){function checkFace(i,M,X){if(i===B.E.length){let interior=boundary.every(k=>(M&~k)!==0n),nav=B.rows.every(r=>!!(r.H&M)),conv=convexRegions(B,M,H,HV);out.interiorPredTests++;if(interior)out.interiorFaces++;else out.boundaryFaces++;if(nav&&conv)out.navConvexFaces++;if(interior!==(nav&&conv))throw Error('interior criterion '+JSON.stringify(P));return;}checkFace(i+1,M,X);if(B.good[i]&&!(X>>BigInt(i)&1n))checkFace(i+1,M|1n<<BigInt(i),X|B.X[i]);}checkFace(0,0n,0n);}
let common=fs.reduce((a,b)=>a&b.M,fs[0].M),r=m-pop(common),ridges=new Map(),adj=fs.map(()=>[]);
for(let i=0;i<fs.length;i++){let {M}=fs[i];for(let j=0;j<B.E.length;j++)if(M>>BigInt(j)&1n&&!(common>>BigInt(j)&1n)){let k=(M&~(1n<<BigInt(j))).toString();if(!ridges.has(k))ridges.set(k,[]);ridges.get(k).push(i);}}
let bc=0,ic=0;for(let js of ridges.values()){if(js.length===1)bc++;else if(js.length===2){ic++;let [a,b]=js;adj[a].push(b);adj[b].push(a);}else throw Error('nonpseudo-manifold');}
for(let j=1;j<fs.length;j++)for(let i=0;i<j;i++){out.facetPairs++;if(fs[i].cost===fs[j].cost)out.equalEnergyPairs++;let overlap=fs[i].M&fs[j].M;if(!adj[j].some(k=>k<j&&(overlap&~fs[k].M)===0n&&fs[k].cost<fs[j].cost))throw Error('not shelling '+JSON.stringify({P,i,j}));}
for(let j=0;j<fs.length;j++){for(let k of adj[j]){out.localFlips++;if(fs[k].cost<fs[j].cost)out.strictDownFlips++;}if(j>0&&!adj[j].some(k=>fs[k].cost<fs[j].cost))throw Error('nonunique sink');}
if(fs.length>1&&fs[0].cost===fs[1].cost)throw Error('min tie');
out.stocks++;out.maxN=Math.max(out.maxN,n);out.faces+=all;out.facets+=fs.length;out.boundaryRidge+=bc;out.internalRidge+=ic;out.firstFacetUnique++;out.commonEdges+=pop(common);out.maxFacetCount=Math.max(out.maxFacetCount,fs.length);out.maxLinkDim=Math.max(out.maxLinkDim,r-1);if(r===0)out.linkEmpty++;else if(bc)out.linkBalls++;else out.linkSpheres++;if(fs.length>1)out.nontrivial++;
if(samples.every(a=>a.r!==r||a.bc===0!==(bc===0))||fs.length>15&&samples.length<10)samples.push({P,r,bc,ic,facets:fs.length,energyMin:fs[0].cost.toString(),energyMax:fs[fs.length-1].cost.toString(),ties});
}
for(let z=0;z<300;z++)run(stock(5+z%3,rand));
run([[0,0],[8,0],[8,8],[0,8]]);
let R=[];for(let x=-25;x<=25;x++)for(let y=-25;y<=25;y++)if(x*x+y*y===625)R.push([x,y]);
for(let z=0;z<40;z++){let n=4+z%4,P=[];while(P.length<(z%2?n:n-1)){let q=R[rand(R.length)];if(!P.includes(q))P.push(q);}if(P.length<n){for(;;){let q=[rand(15)-7,rand(15)-7],k=P.length;P.push(q);let ok=true;for(let a=0;a<k;a++)for(let b=0;b<a;b++)if(!orient(P,a,b,k))ok=false;if(ok)break;P.pop();}}run(P);}
console.log(JSON.stringify({out,samples},null,2));
