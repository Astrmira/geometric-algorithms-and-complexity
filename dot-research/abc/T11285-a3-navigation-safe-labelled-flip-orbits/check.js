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

function DSU(n){let p=Array.from({length:n},(_,i)=>i);return {get:function get(i){return p[i]===i?i:p[i]=get(p[i]);},join:function(a,b){a=this.get(a);b=this.get(b);p[a]=b;},same:function(a,b){return this.get(a)===this.get(b);}};}
function bits(B,M){return B.E.map((_,i)=>i).filter(i=>M>>BigInt(i)&1n);}
function changed(B,M,N){let a=bits(B,M&~N),b=bits(B,N&~M);if(a.length!==1||b.length!==1)throw Error('nonflip');return[a[0],b[0]];}
function transport(B,M,N,L){let [a,b]=changed(B,M,N),Q=L.slice();if(Q[a]<0||Q[b]>=0)throw Error('label witness');Q[b]=Q[a];Q[a]=-1;return Q;}
function factorial(x){let p=1;for(let i=2;i<=x;i++)p*=i;return p;}
let rand=seedRand(112372),out={stocks:0,nmax:0,facets:0,flipEdges:0,safeQuads:0,orbitClasses:0,maxOrbit:0,orbitPairs:0,transportLoops:0,interiorCodim2:0,squareLoops:0,pentagonLoops:0,permutationSupport:0,groupOrderSum:0,labelStates:0,labelTransitions:0,maxGroupOrder:0,maxStates:0};let samples=[];
function run(P){
let B=make(P),n=B.n,fs=[];
function en(i,M,X){if(i===B.E.length){for(let j=0;j<B.E.length;j++)if(B.good[j]&&!(M>>BigInt(j)&1n)&&!(X>>BigInt(j)&1n))return;fs.push(M);return;}
en(i+1,M,X);if(B.good[i]&&!(X>>BigInt(i)&1n))en(i+1,M|(1n<<BigInt(i)),X|B.X[i]);}en(0,0n,0n);
let ne=B.E.length,adj=fs.map(()=>[]),D=DSU(ne),D0=DSU(ne),Q=DSU(ne),F=DSU(ne),L0=bits(B,fs[0]),m=L0.length;
for(let i=0;i<fs.length;i++)for(let j=0;j<i;j++)if(pop(fs[i]^fs[j])===2){adj[i].push(j);adj[j].push(i);let [a,b]=changed(B,fs[i],fs[j]);D.join(a,b);out.flipEdges++;}
for(let e=0;e<ne;e++)for(let f=0;f<e;f++)if(B.X[e]>>BigInt(f)&1n){if(!B.good[e]||!B.good[f])continue;let U=B.E[e].concat(B.E[f]),ok=true;for(let a of U)for(let b of U)if(a!==b&&!B.good[B.id[a][b]])ok=false;if(!ok)continue;
 // For a convex quadrilateral with crossing diagonals ab,cd, order a-c-b-d or a-d-b-c.
 let [a,b]=B.E[e],[c,d]=B.E[f],cyc=[a,c,b,d];if(orient(P,a,c,b)<0)cyc.reverse();
 for(let v=0;v<n;v++)if(!U.includes(v)&&cyc.every((a,k)=>orient(P,a,cyc[(k+1)%4],v)>0))ok=false;
 if(ok){D0.join(e,f);out.safeQuads++;if(!fs.some(M=>(M>>BigInt(e)&1n)&&[ [a,c],[a,d],[b,c],[b,d] ].every(([x,y])=>M>>BigInt(B.id[x][y])&1n)))throw Error('safe quad no facet');}}
for(let a=0;a<ne;a++)for(let b=0;b<a;b++)if(D.same(a,b)!==D0.same(a,b))throw Error('safe quad graph mismatch');
let labels=fs.map(()=>null);labels[0]=Array(ne).fill(-1);for(let e of L0)labels[0][e]=e;
let queue=[0];for(let i=0;i<queue.length;i++){let j=queue[i];for(let k of adj[j])if(labels[k]===null){labels[k]=transport(B,fs[j],fs[k],labels[j]);queue.push(k);}}
if(queue.length!==fs.length)throw Error('disconnected');
function compareMap(A,C){let M=[];for(let e=0;e<ne;e++)if(A[e]>=0){if(C[e]<0)throw Error('label support');if(A[e]!==C[e])M.push([A[e],C[e]]);}return M;}
for(let j=0;j<fs.length;j++)for(let k of adj[j])if(j<k){let L=transport(B,fs[j],fs[k],labels[j]),M=compareMap(L,labels[k]);for(let [a,b] of M)F.join(a,b);out.transportLoops++;}
let R=new Map();for(let j=0;j<fs.length;j++){let b=bits(B,fs[j]);for(let i=0;i<b.length;i++)for(let k=0;k<i;k++){let key=fs[j]&~(1n<<BigInt(b[i]))&~(1n<<BigInt(b[k]));if(!R.has(key))R.set(key,[]);R.get(key).push(j);}}
for(let [key,V] of R){
 let set=new Set(V);if(!V.every(j=>adj[j].filter(k=>set.has(k)).length===2))continue;
 let seq=[V[0]],prev=-1;for(;;){let j=seq[seq.length-1],k=adj[j].find(k=>k!==prev&&set.has(k));if(k===seq[0])break;if(seq.includes(k))throw Error('short cycle');prev=j;seq.push(k);}if(seq.length!==V.length)throw Error('cycle disconnected');
 let L=labels[seq[0]].slice();for(let j=0;j<seq.length;j++)L=transport(B,fs[seq[j]],fs[seq[(j+1)%seq.length]],L);
 let M=compareMap(L,labels[seq[0]]);if(seq.length===4){if(M.length!==0)throw Error('square permutation');out.squareLoops++;}
 else if(seq.length===5){if(M.length!==2||M[0][0]!==M[1][1]||M[0][1]!==M[1][0])throw Error('pentagon permutation');Q.join(M[0][0],M[0][1]);out.pentagonLoops++;}
 else throw Error('codim2 cycle length '+seq.length);
 out.interiorCodim2++;out.permutationSupport+=M.length;
}
for(let a of L0)for(let b of L0)if(a>b){out.orbitPairs++;if(D.same(a,b)!==F.same(a,b)||D.same(a,b)!==Q.same(a,b))throw Error('label orbit mismatch');}
let sizes=new Map();for(let a of L0){let k=D.get(a);sizes.set(k,(sizes.get(k)||0)+1);}let prod=1;for(let x of sizes.values()){prod*=factorial(x);out.maxOrbit=Math.max(out.maxOrbit,x);}out.orbitClasses+=sizes.size;out.maxGroupOrder=Math.max(out.maxGroupOrder,prod);out.groupOrderSum+=prod;
 // Exact labelled-state BFS: vertices = underlying admitted triangulation + label map.
 let seen=new Set(),todo=[[0,labels[0]]];seen.add('0:'+L0.join(','));let masks=fs.map(M=>bits(B,M)),at0=0;
 for(let i=0;i<todo.length;i++){let [j,L]=todo[i];if(j===0)at0++;
 for(let k of adj[j]){out.labelTransitions++;let Q=transport(B,fs[j],fs[k],L),key=k+':'+masks[k].map(e=>Q[e]).join(',');if(!seen.has(key)){seen.add(key);todo.push([k,Q]);}}}
 if(todo.length!==fs.length*prod||at0!==prod)throw Error('label group size');
 out.labelStates+=todo.length;out.maxStates=Math.max(out.maxStates,todo.length);
 if(samples.length<8&&(!samples.some(s=>s.prod===prod)||prod>=24))samples.push({P,facets:fs.length,prod,states:todo.length,orbitSizes:[...sizes.values()].sort((a,b)=>b-a)});
 out.stocks++;out.nmax=Math.max(out.nmax,n);out.facets+=fs.length;
}
for(let z=0;z<300;z++)run(stock(5+z%3,rand));
run([[0,0],[8,0],[8,8],[0,8]]);
let R=[];for(let x=-25;x<=25;x++)for(let y=-25;y<=25;y++)if(x*x+y*y===625)R.push([x,y]);
for(let z=0;z<40;z++){let n=4+z%4,P=[];while(P.length<(z%2?n:n-1)){let q=R[rand(R.length)];if(!P.includes(q))P.push(q);}if(P.length<n){for(;;){let q=[rand(15)-7,rand(15)-7],k=P.length;P.push(q);let ok=true;for(let a=0;a<k;a++)for(let b=0;b<a;b++)if(!orient(P,a,b,k))ok=false;if(ok)break;P.pop();}}run(P);}
console.log(JSON.stringify({out,samples},null,2));
