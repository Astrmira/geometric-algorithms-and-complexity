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
function sampleSets(B,rand,count){let {E,X,good,maskBad}=B,sets=[[]];function add(allow){let p=E.map((_,i)=>i);for(let j=p.length-1;j>0;j--){let k=rand(j+1);[p[j],p[k]]=[p[k],p[j]];}let q=[],qmask=0n;for(let e of p)if(allow(e)&&!(qmask&X[e])&&rand(3)){q.push(e);qmask|=1n<<BigInt(e);}return q;}
 for(let k=0;k<count;k++){sets.push(add(()=>true));sets.push(add(e=>good[e]));}
 let seen=new Set();return sets.filter(S=>{let k=S.slice().sort((a,b)=>a-b).join(',');if(seen.has(k))return false;seen.add(k);return true;});}
function incircle(P,a,b,c,d){let [dx,dy]=P[d].map(BigInt),v=[a,b,c].map(i=>{let x=BigInt(P[i][0])-dx,y=BigInt(P[i][1])-dy;return[x,y,x*x+y*y];});let A=v[0],B=v[1],C=v[2];let det=A[0]*(B[1]*C[2]-B[2]*C[1])-A[1]*(B[0]*C[2]-B[2]*C[0])+A[2]*(B[0]*C[1]-B[1]*C[0]);return orient(P,a,b,c)>0?det:-det;}
function triangulate(B,S,rand){let {P,E,X,n,id}=B,C=S.reduce((m,e)=>m|1n<<BigInt(e),0n),T=C;let order=E.map((_,i)=>i);for(let i=order.length-1;i>0;i--){let j=rand(i+1);[order[i],order[j]]=[order[j],order[i]];}for(let e of order)if(!(T&X[e]))T|=1n<<BigInt(e);
 function faces(){let F=[];for(let a=0;a<n;a++)for(let b=0;b<a;b++)for(let c=0;c<b;c++){if(!(T>>BigInt(id[a][b])&1n)||!(T>>BigInt(id[a][c])&1n)||!(T>>BigInt(id[b][c])&1n))continue;let ok=true;for(let v=0;v<n;v++)if(v!==a&&v!==b&&v!==c){let x=orient(P,a,b,v),y=orient(P,b,c,v),z=orient(P,c,a,v);if(x>0&&y>0&&z>0||x<0&&y<0&&z<0){ok=false;break;}}if(ok)F.push([a,b,c]);}return F;}
 let flips=0,zero=0;for(;;){let F=faces(),changed=false;for(let e=0;e<E.length;e++)if((T>>BigInt(e)&1n)&&!(C>>BigInt(e)&1n)){let [a,b]=E[e],I=F.filter(f=>f.includes(a)&&f.includes(b));if(I.length!==2)continue;let c=I[0].find(x=>x!==a&&x!==b),d=I[1].find(x=>x!==a&&x!==b);if(!crossing(P,a,b,c,d))continue;let ic=incircle(P,a,b,c,d);if(ic===0n)zero++;if(ic>0n){T=(T&~(1n<<BigInt(e)))|(1n<<BigInt(id[c][d]));flips++;changed=true;break;}}
  if(!changed)return {T,F,flips,zero};if(flips>10000)throw Error('flip loop');
 }}
function wedgeTest(B,S,D,rand){let {P,E,X,id,n,rows}=B,blocked=S.reduce((m,e)=>m|X[e],0n),{T,F}=D,wedges=0,qTests=0,rowsGood=0,rowsBad=0,strict=0,zero=0;
 for(let s=0;s<n;s++)for(let u=0;u<n;u++)if(u!==s&&!(blocked>>BigInt(id[s][u])&1n)&&!(T>>BigInt(id[s][u])&1n)){
   let f=F.find(f=>{if(!f.includes(s))return false;let [a,b]=f.filter(v=>v!==s),z=orient(P,s,a,b);if(z<0)[a,b]=[b,a];return orient(P,s,a,u)>0&&orient(P,s,u,b)>0;});if(!f)throw Error('wedge absent');
   let [a,b]=f.filter(v=>v!==s);if(orient(P,s,a,b)<0)[a,b]=[b,a];
   let den=BigInt(orient(P,s,a,b)),A=BigInt(orient(P,s,u,b)),Bnum=BigInt(orient(P,s,a,u)),gap=den*BigInt(d2(P,s,u))-A*BigInt(d2(P,s,a))-Bnum*BigInt(d2(P,s,b));if(gap<0n)throw Error('wedge gap');
   wedges++;if(gap===0n)zero++;else strict++;
 }
 for(let r of rows){let visible=!!(r.H&~blocked),tri=!!(r.H&T);if(visible!==tri)throw Error('station row');rowsGood+=visible?1:0;rowsBad+=visible?0:1;}
 for(let k=0;k<20;k++){let t=[rand(121)-60,rand(121)-60];let dd=(s)=>(P[s][0]-t[0])**2+(P[s][1]-t[1])**2;for(let s=0;s<n;s++){let vis=false,tri=false;for(let u=0;u<n;u++)if(u!==s&&dd(u)<dd(s)){if(!(blocked>>BigInt(id[s][u])&1n))vis=true;if(T>>BigInt(id[s][u])&1n)tri=true;}
   if(vis!==tri)throw Error('external row');qTests++;}}
 return {wedges,qTests,rowsGood,rowsBad,strict,zero};}
function H(p){return [BigInt(p[0]),BigInt(p[1]),1n];}
function detH(a,b,c){return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);}
function inTri(T,q,strict){let d=detH(...T),A=detH(T[0],T[1],q)*d,B=detH(T[1],T[2],q)*d,C=detH(T[2],T[0],q)*d;return strict?A>0n&&B>0n&&C>0n:A>=0n&&B>=0n&&C>=0n;}
function ratCross(a,b,c,d){return BigInt(a[0]-b[0])*BigInt(c[1]-d[1])-BigInt(a[1]-b[1])*BigInt(c[0]-d[0]);}
function hit(P,s,u,a,b){let den=ratCross(P[u],P[s],P[b],P[a]),num=ratCross(P[a],P[s],P[b],P[a]);if(den<0n){den=-den;num=-num;}
 if(!(num>0n&&num<den))throw Error('intersection param');return {t:num,D:den,P:[BigInt(P[s][0])*den+BigInt(P[u][0]-P[s][0])*num,BigInt(P[s][1])*den+BigInt(P[u][1]-P[s][1])*num,den]};}
function firstHit(B,S,s,u){let best=null;for(let k of S){let [a,b]=B.E[k];if(crossing(B.P,s,u,a,b)){let h=hit(B.P,s,u,a,b);if(!best||h.t*best.D<best.t*h.D)best={...h,a,b};}}return best;}
function sqdistH(P,s,Q){let dx=Q[0]-BigInt(P[s][0])*Q[2],dy=Q[1]-BigInt(P[s][1])*Q[2];return [dx*dx+dy*dy,Q[2]*Q[2]];}
function shrinkAll(B,S){
 let {P,n}=B,starts=0,steps=0,maxSteps=0,lengthChecks=0,kStrict=0;
 for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t)for(let u=0;u<n;u++)if(u!==s&&d2(P,u,t)<d2(P,s,t)){
  let h=firstHit(B,S,s,u);if(!h)continue;starts++;
  let v=[h.a,h.b].find(a=>d2(P,a,t)<d2(P,s,t));if(v===undefined)throw Error('no improving blocker endpoint');
  let T=[H(P[s]),h.P,H(P[v])],T0=T,count=T=>P.filter(p=>inTri(T,H(p),false)).length,old=count(T),c=1,sa0=d2(P,s,v),[spN,spD]=sqdistH(P,s,h.P);
  if(detH(...T)===0n||old<2)throw Error('start triangle');
  for(;;){h=firstHit(B,S,s,v);if(!h)break;
   let y=[h.a,h.b].filter(y=>inTri(T,H(P[y]),true));if(y.length!==1)throw Error('nested vertex');
   let z=y[0],N=[H(P[s]),h.P,H(P[z])];if(!N.every(p=>inTri(T,p,false))||inTri(N,H(P[v]),false)||count(N)>=old||d2(P,z,t)>=d2(P,s,t))throw Error('shrink');
   kStrict++;T=N;old=count(T);v=z;c++;if(c>n)throw Error('no finish');
  }
  if(!inTri(T0,H(P[v]),false)||d2(P,v,t)>=d2(P,s,t)||BigInt(d2(P,s,v))*spD>spN&&d2(P,s,v)>sa0)throw Error('final length');
  lengthChecks++;steps+=c;maxSteps=Math.max(maxSteps,c);
 }
 return {starts,steps,maxSteps,lengthChecks,kStrict};
}


const assert=(q,m)=>{if(!q)throw Error(m||"assertion");};
const rand=seedRand(42919604);
const totals={stocks:0,graphs:0,bridges:0,blocks:0,nontrivialBlocks:0,blocksWithRays:0,multiRayBlocks:0,maxRays:0,bridgeCutPairs:0,rayPairs:0,aux:0,blocked:0,shrinkSteps:0,secondSteps:0,rows:0,exitRows:0,internalRows:0,externalRows:0,dominance:0,flips:0,zero:0,originalBridgeCrosses:0,newEdges:0,wholePairs:0,residualEdges:0,internalResidual:0,bridgeResidual:0,directedReplacements:0,coveredDirectedRows:0,commonBlocked:0,commonNested:0,commonStrictShorter:0,sparseEdges:0,sparseResidual:0,capSum:0,sparsePairs:0,allInputGraphs:0,trees:0,unicyclic:0,tiedGraphs:0,nonGabriel:0,retainedGabriel:0,shortCycleChecks:0,scaleEdgeChecks:0,strictCycles:0,armEdges:0,centralEdges:0,cycleCrossings:0,controlSmallRplane:0,nestedSuffixRows:0,nestedSets:0,singleDirection:0,singleShort:0,singleLong:0,hardestTargetMembership:0,minNeighborLong:0,minNeighborShort:0,maxMinRatioSq:0,edgePairs:0,pairOver2:0,pairOver2SingleResidual:0,maxPairRatio:0,pairExamples:[],minLongExamples:[]};
function over(a,b,l){let t=4n*BigInt(l)-BigInt(a)-BigInt(b);return t<0n||t*t<4n*BigInt(a)*BigInt(b);}
function comp(n,es){let p=Array.from({length:n},(_,i)=>i);function root(i){while(p[i]!==i)i=p[i];return i;}for(let [a,b]of es){a=root(a);b=root(b);p[a]=b;}return p.map(root);}
function prepare(P){const n=P.length,E=[],rows=[];let all=0n;
for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t){all|=1n<<BigInt(rows.length);rows.push([s,t]);}
const cover=E.map(e=>rows.reduce((m,[s,t],k)=>e.includes(s)&&d2(P,e[0]===s?e[1]:e[0],t)<d2(P,s,t)?m|1n<<BigInt(k):m,0n));return {E,rows,all,cover};}
function sample(P,B,mode){let order=B.E.map((_,i)=>i);for(let i=order.length-1;i>0;i--){let j=rand(i+1);[order[i],order[j]]=[order[j],order[i]];}
if(mode===0)order.sort((i,j)=>d2(P,...B.E[j])-d2(P,...B.E[i]));
if(mode===1)order.sort((i,j)=>d2(P,...B.E[i])-d2(P,...B.E[j]));
let F=order.slice();for(let e of order){let m=F.filter(f=>f!==e).reduce((q,f)=>q|B.cover[f],0n);if(m===B.all)F=F.filter(f=>f!==e);}
return F.map(i=>B.E[i]);}
function graphCheck(P,E){const n=P.length;totals.allInputGraphs++;if(E.length!==n-1&&E.length!==n)return;totals.graphs++;if(E.length===n-1)totals.trees++;else totals.unicyclic++;if(new Set(P.flatMap((_,i)=>P.slice(i+1).map((_,j)=>d2(P,i,i+j+1)))).size<n*(n-1)/2)totals.tiedGraphs++;
 let N=prepare(P);let kset=E.map(e=>N.E.findIndex(f=>f[0]===Math.min(...e)&&f[1]===Math.max(...e)));
 assert(kset.every(i=>i>=0)&&kset.reduce((m,i)=>m|N.cover[i],0n)===N.all,"not navigating");
 let bridges=E.filter((e,i)=>new Set(comp(n,E.filter((_,j)=>j!==i))).size>1);
 let non=E.filter(e=>!bridges.includes(e));let p=comp(n,non),CC=[...new Set(p)].map(k=>p.map((v,i)=>v===k?i:-1).filter(i=>i>=0));
 assert(CC.length===bridges.length+1,"tree count");totals.bridges+=bridges.length;totals.blocks+=CC.length;
 let info=bridges.map(e=>({e,part:comp(n,E.filter(f=>f!==e))}));
 for(let {e:[a,b],part} of info){for(let x=0;x<n;x++)for(let y=0;y<n;y++)if(part[x]===part[a]&&part[y]===part[b]){totals.bridgeCutPairs++;assert((x===a&&y===b)||d2(P,x,y)>d2(P,a,b),"cut unique");assert(d2(P,a,x)<d2(P,b,x)&&d2(P,b,y)<d2(P,a,y),"bisector");assert(x===a||d2(P,a,y)<d2(P,x,y),"nearest A");assert(y===b||d2(P,b,x)<d2(P,y,x),"nearest B");}}
 for(let i=0;i<bridges.length;i++)for(let j=0;j<i;j++)assert(!crossing(P,...bridges[i],...bridges[j]),"bridge crossing");
 for(let e of bridges)for(let f of non)if(crossing(P,...e,...f))totals.originalBridgeCrosses++;
 let G=bridges.map(e=>e.slice());let forced=N.E.filter(([a,b])=>d2(P,a,b)===Math.min(...P.map((_,i)=>i===a?Infinity:d2(P,a,i)))||d2(P,a,b)===Math.min(...P.map((_,i)=>i===b?Infinity:d2(P,b,i))));const key=e=>e.slice().sort((a,b)=>a-b).join(',');let fkeys=new Set(forced.map(key)),sparse=new Map([...bridges,...forced].map(e=>[key(e),e.slice()]));AForce:for(let f of forced)assert(E.some(e=>key(e)===key(f)),'forced absent');let R=E.filter(e=>!fkeys.has(key(e))),RB=bridges.filter(e=>!fkeys.has(key(e)));totals.residualEdges+=R.length;totals.bridgeResidual+=RB.length;totals.internalResidual+=R.length-RB.length;let nong=new Set();
 for(let C of CC){
  let rays=info.filter(({e})=>C.includes(e[0])!==C.includes(e[1])).map(({e,part})=>C.includes(e[0])?{a:e[0],b:e[1],part}:{a:e[1],b:e[0],part});
  totals.maxRays=Math.max(totals.maxRays,rays.length);if(rays.length)totals.blocksWithRays++;if(rays.length>1)totals.multiRayBlocks++;
  if(C.length>=2)totals.nontrivialBlocks++;
  let Q=C.map(i=>P[i].slice()),q=C.length;
  for(let r of rays){r.i=C.indexOf(r.a);let pa=P[r.a],pb=P[r.b],dx=pb[0]-pa[0],dy=pb[1]-pa[1],z=null;
   for(let k=3;k<10000;k++){
    let w=[pa[0]+k*dx,pa[1]+k*dy];
    if(P.some(t=>C.some(s=>(w[0]-t[0])**2+(w[1]-t[1])**2<=(P[s][0]-t[0])**2+(P[s][1]-t[1])**2)))continue;
    if(rays.some(f=>f!==r&&((P[f.b][0]-P[f.a][0])*(w[1]-P[f.a][1])-(P[f.b][1]-P[f.a][1])*(w[0]-P[f.a][0]))===0))continue;
    if(Q.some(v=>v[0]===w[0]&&v[1]===w[1]))continue;
    let temp=[...Q,w],j=Q.length,ok=true;for(let u=0;u<j;u++)for(let v=0;v<u;v++)if(!orient(temp,u,v,j))ok=false;
    if(ok){z=w;break;}}
   assert(z,"no aux");r.j=Q.length;Q.push(z);totals.aux++;
  }
  for(let i=0;i<rays.length;i++)for(let j=0;j<i;j++){assert(!crossing(Q,rays[i].i,rays[i].j,rays[j].i,rays[j].j),"ray crossing");totals.rayPairs++;}
  if(q===1){for(let t=0;t<n;t++)if(t!==C[0]){let e=rays.filter(r=>r.part[t]!==r.part[r.a]);assert(e.length===1&&e[0].a===C[0]&&d2(P,e[0].b,t)<d2(P,C[0],t),"single exit");totals.rows++;totals.exitRows++;}continue;}
  if(q===2){G.push(C.slice());sparse.set(key(C),C.slice());continue;}
  let cyc=E.filter(e=>e.every(v=>C.includes(v))),D2=Math.max(...C.flatMap(a=>C.map(b=>d2(P,a,b))));
  assert(cyc.length===q&&C.every(a=>cyc.filter(e=>e.includes(a)).length===2),"cycle block");
  let pairCount=new Set(C.flatMap((a,i)=>C.slice(i+1).map(b=>d2(P,a,b)))).size,strict=pairCount===q*(q-1)/2;
  for(let e of cyc){let [a,b]=e,L2=d2(P,a,b),w=C.find(v=>v!==a&&v!==b&&d2(P,a,v)+d2(P,b,v)<=L2);
   if(w===undefined){sparse.set(key(e),e.slice());totals.retainedGabriel++;for(let r of rays)assert(!crossing(P,a,b,r.a,r.b),"Gabriel ray");}
   else{assert(!fkeys.has(key(e)),"nongab F");nong.add(key(e));totals.nonGabriel++;assert(9*L2>=D2,"shortcycle diameter");for(let u of C){assert(d2(P,u,a)<L2||d2(P,u,b)<L2,"lune union");totals.shortCycleChecks++;}}
  }
  if(strict){totals.strictCycles++;let [x,y]=C.flatMap((a,i)=>C.slice(i+1).map(b=>[a,b])).find(e=>d2(P,...e)===D2);let A=C.filter(p=>d2(P,p,x)<d2(P,p,y));let mids=cyc.filter(e=>A.includes(e[0])!==A.includes(e[1]));assert(mids.length===2,"two central");totals.centralEdges+=mids.length;
    for(let e of cyc)if(!mids.includes(e)){totals.armEdges++;let[a,b]=e;assert(C.every(w=>w===a||w===b||d2(P,a,w)>d2(P,a,b)||d2(P,b,w)>d2(P,a,b)),"arm RNG");}
    for(let i=0;i<cyc.length;i++)for(let j=0;j<i;j++)if(crossing(P,...cyc[i],...cyc[j])){assert(mids.includes(cyc[i])||mids.includes(cyc[j]),"cross cover");totals.cycleCrossings++;}
  }
  if(cyc.every(e=>!nong.has(key(e)))){assert(!E.some((e,i)=>E.slice(0,i).some(f=>crossing(P,...e,...f))),"all Gabriel original plane");totals.controlSmallRplane++;}

  let B=make(Q),S=rays.map(r=>B.id[r.i][r.j]),D=triangulate(B,S,rand),T=D.T;totals.flips+=D.flips;totals.zero+=D.zero;
  for(let e=0;e<B.E.length;e++)if(T>>BigInt(e)&1n){let [a,b]=B.E[e];if(a<q&&b<q){G.push([C[a],C[b]]);totals.newEdges++;}}
  function queryDist(v,t){return (Q[v][0]-P[t][0])**2+(Q[v][1]-P[t][1])**2;}
  let pairs=new Map();for(let ee of R.filter(e=>e.every(v=>C.includes(v))&&nong.has(key(e))))for(let rev=0;rev<2;rev++){
    let s=C.indexOf(ee[rev]),u=C.indexOf(ee[1-rev]),start=u,targets=P.map((_,i)=>i).filter(t=>queryDist(u,t)<queryDist(s,t));
    assert(targets.length>0,"directed rows");totals.directedReplacements++;totals.coveredDirectedRows+=targets.length;
    let h=firstHit(B,S,s,u);
    if(h){totals.commonBlocked++;let v=[h.a,h.b].find(v=>v<q);assert(v!==undefined&&targets.every(t=>queryDist(v,t)<queryDist(s,t))&&d2(Q,s,v)<d2(Q,s,u),"common dominance");
      let K=[H(Q[s]),h.P,H(Q[v])],c=1,count=T=>Q.slice(0,q).filter(p=>inTri(T,H(p),false)).length;
      for(;;){h=firstHit(B,S,s,v);if(!h)break;let w=[h.a,h.b].filter(v=>v<q&&inTri(K,H(Q[v]),true));assert(w.length===1,"common nested vertex");w=w[0];let J=[H(Q[s]),h.P,H(Q[w])];assert(count(J)<count(K)&&targets.every(t=>queryDist(w,t)<queryDist(s,t)),"common shrink");v=w;K=J;c++;totals.commonNested++;assert(c<=q,"common terminate");}
      u=v;assert(d2(Q,s,u)<d2(Q,s,start),"common shorter");totals.commonStrictShorter++;
    }
    let W;if(T>>BigInt(B.id[s][u])&1n)W=[u];else{let f=D.F.find(f=>{if(!f.includes(s))return false;let[a,b]=f.filter(v=>v!==s);if(orient(Q,s,a,b)<0)[a,b]=[b,a];return orient(Q,s,a,u)>0&&orient(Q,s,u,b)>0;});assert(f,"common wedge");W=f.filter(v=>v!==s&&v<q);}
    assert(W.length>=1&&W.length<=2&&targets.every(t=>W.some(v=>queryDist(v,t)<queryDist(s,t))),"wedge inherits common");
    let path=[C[s]],prev=-1;for(;;){let v=path[path.length-1];if(v===C[start])break;let ne=cyc.find(e=>key(e)!==key(ee)&&e.includes(v)&&!e.includes(prev));assert(ne,"complement path");prev=v;path.push(ne.find(x=>x!==v));assert(path.length<=q,"cycle path loop");}assert(path.length===q,"full complement path");
    let hardest=-1,index=-1;for(let t of targets){let k=path.findIndex(v=>d2(P,v,t)<d2(P,C[s],t));assert(k>=1&&k<q,"suffix nonempty");for(let j=0;j<q;j++){assert((d2(P,path[j],t)<d2(P,C[s],t))===(j>=k),"nested suffix");totals.nestedSuffixRows++;}if(k>index){index=k;hardest=t;}totals.nestedSets++;}
    let allV=Array.from({length:q},(_,i)=>i).filter(v=>v!==s&&(T>>BigInt(B.id[s][v])&1n)&&queryDist(v,hardest)<queryDist(s,hardest)).sort((a,b)=>d2(Q,s,a)-d2(Q,s,b));assert(allV.length,"all true neighbor");let v=allV[0];let R2=d2(Q,s,v)/d2(P,...ee);totals.maxMinRatioSq=Math.max(totals.maxMinRatioSq,R2);if(R2>1){totals.minNeighborLong++;if(totals.minLongExamples.length<8)totals.minLongExamples.push({P,E,C,ee,s:C[s],v:C[v],hardest,targets,ratio2:R2});}else totals.minNeighborShort++;assert(v!==undefined,"hardest helper");assert(path.slice(index).includes(C[v]),"hardest membership");totals.hardestTargetMembership++;assert(targets.every(t=>queryDist(v,t)<queryDist(s,t)),"single covers all");let pk=key(ee),chosen=[C[s],C[v]];if(!pairs.has(pk))pairs.set(pk,[]);pairs.get(pk).push({edge:chosen,d:nong.has(key(chosen))||!cyc.some(e=>key(e)===key(chosen))?d2(Q,s,v):0,raw:d2(Q,s,v)});totals.singleDirection++;if(d2(Q,s,v)<=d2(P,...ee))totals.singleShort++;else totals.singleLong++;W=[v];
    for(let v of W){assert(d2(Q,s,v)<=9*d2(P,...ee),'scale cost');totals.scaleEdgeChecks++;sparse.set(key([C[s],C[v]]),[C[s],C[v]]);}
  }

  for(let [k,ps] of pairs){if(ps.length!==2)throw Error('pair');let l=d2(P,...k.split(',').map(Number)),a=ps[0].d,b=key(ps[0].edge)===key(ps[1].edge)?0:ps[1].d;totals.edgePairs++;totals.maxPairRatio=Math.max(totals.maxPairRatio,(Math.sqrt(a)+Math.sqrt(b))/Math.sqrt(l));if(over(a,b,l)){totals.pairOver2++;if(R.length===1)totals.pairOver2SingleResidual++;if(totals.pairExamples.length<5)totals.pairExamples.push({P,E,k,ps,R,ratio:(Math.sqrt(a)+Math.sqrt(b))/Math.sqrt(l)});}}
 for(let s=0;s<q;s++)for(let t=0;t<n;t++)if(t!==C[s]){
    totals.rows++;
    for(let j=q;j<Q.length;j++)assert(queryDist(j,t)>queryDist(s,t),"nonimprove aux");
    let ext=!C.includes(t),exit=null;
    if(ext){totals.externalRows++;let ex=rays.filter(r=>r.part[t]!==r.part[r.a]);assert(ex.length===1,"unique exit");exit=ex[0];if(exit.i===s){totals.exitRows++;assert(d2(P,exit.b,t)<d2(P,C[s],t),"exit progress");continue;}}
    else totals.internalRows++;
    let u=ext?exit.i:C.indexOf(t);assert(queryDist(u,t)<queryDist(s,t),"start improve");
    for(let v=0;v<q;v++)if(v!==s&&queryDist(v,t)<=queryDist(s,t)){
      for(let r of rays)if(crossing(Q,s,v,r.i,r.j)){
       totals.dominance++;assert(queryDist(r.i,t)<queryDist(s,t),"inward dominance");
      }}
    let h=firstHit(B,S,s,u);
    if(h){totals.blocked++;let inward=h.a<q?h.a:h.b;assert(inward<q&&queryDist(inward,t)<queryDist(s,t),"inward");let K=[H(Q[s]),h.P,H(Q[inward])],c=1;
      let count=R=>Q.slice(0,q).filter(p=>inTri(R,H(p),false)).length;
      for(;;){h=firstHit(B,S,s,inward);if(!h)break;let v=[h.a,h.b].filter(v=>v<q&&inTri(K,H(Q[v]),true));assert(v.length===1,"nested inward");let w=v[0],J=[H(Q[s]),h.P,H(Q[w])];
        assert(J.every(p=>inTri(K,p,false))&&!inTri(J,H(Q[inward]),false)&&count(J)<count(K)&&queryDist(w,t)<queryDist(s,t),"triangle descend");
        inward=w;K=J;c++;totals.secondSteps++;assert(c<=q,"termination");}
      u=inward;totals.shrinkSteps+=c;
    }
    assert(!firstHit(B,S,s,u)&&queryDist(u,t)<queryDist(s,t),"visible");
    assert(B.E.some(([a,b],i)=>(T>>BigInt(i)&1n)&&a<q&&b<q&&(a===s&&queryDist(b,t)<queryDist(s,t)||b===s&&queryDist(a,t)<queryDist(s,t))),"CDT retained row");
  }
 }
 for(let i=0;i<G.length;i++)for(let j=0;j<i;j++){totals.wholePairs++;assert(!crossing(P,...G[i],...G[j]),"assembly crossing");}
 for(let [s,t]of N.rows)assert(G.some(e=>e.includes(s)&&d2(P,e[0]===s?e[1]:e[0],t)<d2(P,s,t)),"assembled row");

 let Hs=[...sparse.values()];totals.sparseEdges+=Hs.length;
 let sr=Hs.filter(e=>!fkeys.has(key(e))).length,cap=R.length+3*nong.size;totals.sparseResidual+=sr;totals.capSum+=cap;assert(sr<=cap,"sparse cap");
 for(let e of Hs)assert(G.some(f=>key(e)===key(f)),"subgraph completion");
 for(let[s,t]of N.rows)assert(Hs.some(e=>e.includes(s)&&d2(P,e[0]===s?e[1]:e[0],t)<d2(P,s,t)),"sparse final row");
 for(let i=0;i<Hs.length;i++)for(let j=0;j<i;j++){totals.sparsePairs++;assert(!crossing(P,...Hs[i],...Hs[j]),"sparse crossing");}
 for(let {e,part}of info){let pp=comp(n,Hs.filter(f=>key(f)!==key(e)));assert(new Set(pp).size===2,"sparse bridge");for(let i=0;i<n;i++)for(let j=0;j<n;j++)assert((part[i]===part[j])===(pp[i]===pp[j]),"sparse cut");}
 for(let e of G)if(p[e[0]]!==p[e[1]])assert(bridges.some(f=>f[0]===e[0]&&f[1]===e[1]),"new cross block");
 for(let {e,part}of info){let es=G.filter(f=>f.join(",")!==e.join(",")),pp=comp(n,es);assert(new Set(pp).size===2,"not bridge");for(let i=0;i<n;i++)for(let j=0;j<n;j++)assert((part[i]===part[j])===(pp[i]===pp[j]),"cut changed");}
}
let special=[
 {P:[[21,7],[27,29],[13,26],[12,27],[10,2],[11,20],[22,5]],E:[[2,3],[0,6],[2,5],[0,4],[1,2],[5,6],[0,3]]},
 {P:[[17,14],[14,14],[9,24],[9,23],[15,17],[8,25]],E:[[2,3],[2,5],[0,1],[1,4],[4,5],[0,3]]},
 {P:[[30,12],[24,22],[29,0],[5,1],[20,27],[2,3],[16,19]],E:[[3,5],[1,4],[1,6],[0,1],[0,2],[3,6],[2,5]]},
 {P:[[0,0],[3,0],[1,3],[-40,-20],[43,-20],[0,50]],E:[[0,1],[1,2],[2,0],[0,3],[1,4],[2,5]]},
 {P:[[0,0],[2,1],[2,0],[0,1]],E:[[0,1],[1,2],[2,3],[3,0]]},
 {P:[[5,0],[3,4],[-3,4],[-5,0],[-3,-4],[3,-4]],E:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0]]}
];
for(let {P,E}of special){totals.stocks++;graphCheck(P,E);}
for(let r=0;r<800;r++){let P=stock(5+rand(8),rand),B=prepare(P);totals.stocks++;for(let mode=0;mode<6;mode++)graphCheck(P,sample(P,B,mode));}
console.log(JSON.stringify(totals,null,2));