'use strict';
// finite sufficient debt-flow certificate for an actual weak-anchor stock.
// Every leaf is an actual vacant or double credit; no flow is a general theorem.
const ck=(b,s='assert')=>{if(!b)throw Error(s)};
function setup(P,E,t,D){
 P=P.map(p=>p.map(BigInt));const n=P.length,S=E.map((e,i)=>e-t[i]);
 const area=(i,j,k)=>(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[j][1]-P[i][1])*(P[k][0]-P[i][0]);
 for(let i=0;i<n;i++){ck(i===0||P[i][0]>P[i-1][0]);for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)ck(area(i,j,k)!==0n,'GP')}
 const ranks=sign=>Array.from({length:n},(_,s)=>{const A=Array.from({length:n},()=>Array(n).fill(-1)),R=Array(n).fill(0);for(let j=s+1;j<n;j++)A[s][j]=1;for(let j=s+1;j<n;j++)for(let i=s;i<j;i++)if(A[i][j]>0){R[j]=Math.max(R[j],A[i][j]);for(let k=j+1;k<n;k++)if(BigInt(sign)*area(i,j,k)>0n)A[j][k]=Math.max(A[j][k],A[i][j]+1)}return R});
 const U=ranks(1),C=ranks(-1),u=P.map((_,i)=>Math.max(...U.map(a=>a[i]))),v=C.map(a=>Math.max(...a));ck(Math.max(...v)<=2);
 for(let i=0;i<n;i++){ck(E[i]>=u[i]&&D-S[i]>=v[i]&&t[i]>=1);for(let j=i+1;j<n;j++)ck(E[j]-S[i]>=U[i][j]+C[i][j]-1)}
 const A=Array.from({length:n},()=>Array(n).fill(0)),L=[],M=[];for(let i=n-1;i>=0;i--){L[i]=E[i];for(let j=i+1;j<n;j++)L[i]=Math.min(L[i],A[i][j]-1);M[i]=L[i];for(let h=0;h<i;h++){let z=E[i];for(let j=i+1;j<n;j++)z=Math.min(z,A[i][j]-1+(area(h,i,j)<0n?t[i]:0));M[i]=Math.max(M[i],A[h][i]=z)}}
 let rows=Array.from({length:D+2},()=>new Map());
 for(let i=0;i<n;i++){ck(L[i]>=0&&L[i]<=D+1&&M[i]>=L[i]&&M[i]<=E[i]&&S[i]<=L[i]);let d=M[i]-L[i];ck(!rows[L[i]].has(d));rows[L[i]].set(d,i);if(L[i]<D)ck(M[i]<=D&&[0,1].includes(L[i]-S[i])&&[0,1].includes(E[i]-M[i]))}
 for(let y=0;y<=D+1;y++){let h=rows[y].get(0);ck(h!==undefined&&L[h]===y&&M[h]===y&&E[h]===y&&t[h]===1);if(y>=D)ck(rows[y].size===1)}
 return {P,E,t,D,n,S,A,L,M,U,C,rows};
}
function certificate(X){
 const {P,E,t,D,n,S,A,L,M,U,C,rows}=setup(X.P,X.E,X.t,X.D),unit=1n<<BigInt(D+3),B=d=>unit>>BigInt(d+1),INF=unit*BigInt(n+1);
 const keys=[],ids=new Map(),g=[],records=[];
 function node(key){if(ids.has(key))return ids.get(key);let i=g.length;ids.set(key,i);keys.push(key);g.push([]);return i}
 function edge(u,v,cap,tag=''){if(cap<=0n)return;let a={to:v,rev:g[v].length,cap},b={to:u,rev:g[u].length,cap:0n};g[u].push(a);g[v].push(b);records.push({u,v,cap,a,tag})}
 const source=node('source'),sink=node('sink'),ex=rows.slice(0,D).map((z,y)=>[...z].filter(([d,i])=>d>0&&S[i]===y&&E[i]===M[i]).sort((a,b)=>a[0]-b[0])),neus=[],reserves=new Map(),directs=new Map(),jobs=new Map(),credit=new Map(),built=new Set();
 let total=0n;
 for(let y=0;y<D;y++){
   for(let d=0;d<=D-y+1;d++){let i=rows[y].get(d),cap=i===undefined?(d===D-y+1?2n*B(d):B(d)):S[i]===y-1&&E[i]===M[i]+1?B(d)/2n:0n;
     if(cap){let j=node('credit:'+y+':'+d);edge(j,sink,cap,'actual-credit');credit.set(y+':'+d,j)}}
   // First neutral in filled prefix, only before first actual exact.
   for(let d=1;d<=D-y;d++){let i=rows[y].get(d);if(i===undefined||ex[y].some(([k])=>k<d))break;if(S[i]===y&&E[i]===M[i]+1){neus[y]=i;break}}
 }
 const creditNode=(y,d)=>credit.get(y+':'+d);
 // Geometry-specific actual weak expiry, allowed even if nominal e would
 // be too small, provided the actual incoming A bound is sufficient.
 function validExp(q,x){let arr=[];if(q>=x||S[q]!==L[q]||L[x]>L[q])return arr;for(let r=L[q]+2;r<Math.min(M[x],D+1);r++){let h=rows[r].get(0);if(h<x&&U[q][h]===r-L[q]&&A[q][x]>=r)arr.push(r)}return arr}
 function direct(q){if(directs.has(q))return directs.get(q);let v=node('direct:'+q);directs.set(q,v);let y=L[q],c=M[q],d=c-y;for(let j=d+1;j<=D-y+1;j++){let z=creditNode(y,j);if(z!==undefined&&!rows[y].has(j))edge(v,z,INF,'same-row-vacancy')}
   for(let r=y+1;r<c;r++){let k=c-r,z=creditNode(r,k);if(z!==undefined&&!rows[r].has(k))edge(v,z,INF,'same-column-vacancy')}return v}
 function reserve(q){if(reserves.has(q))return reserves.get(q);let u=node('reserve:'+q),v=node('reserve-body:'+q);reserves.set(q,u);edge(u,v,B(M[q]-L[q]),'one-reserve-total');let y=L[q],d=M[q]-y,next=ex[y].find(([k])=>k>d)?.[0]??D-y+2;
   for(let k=d+1;k<Math.min(next,D-y+2);k++){let cap=k===D-y+1?2n*B(k):B(k),s=node('reserve-slot:'+q+':'+k);edge(v,s,cap,'slot-budget');
     let x=rows[y].get(k);
     if(x===undefined){let z=creditNode(y,k);if(z!==undefined)edge(s,z,INF,'pay-own-vacancy');
       // A real missing column slot may instead be realized via its actual
       // predecessor, if the saturated reserve anchor locks that witness.
       if(y>0&&k<=D-y){let prev=rows[y-1].get(k+1);if(prev!==undefined)for(let r of validExp(q,prev))edge(s,debt(q,prev,r),INF,'vacancy-predecessor-alternative')}
     }else for(let r of validExp(q,x))edge(s,debt(q,x,r),INF,'native-witness');
   }
   if(next<=D-y){let x=rows[y].get(next),s=node('reserve-endpoint:'+q+':'+next);edge(v,s,2n*B(next),'end-tail-budget');for(let r of validExp(q,x))edge(s,debt(q,x,r),INF,'next-exact-witness')}
   // Optional direct-column / own-vacancy mode, also usable for nonlocked q.
   edge(v,direct(q),INF,'reserve-direct-alternative');return u;
 }
 function debt(q,x,r){let key=q+':'+x+':'+r;if(jobs.has(key))return jobs.get(key);let u=node('debt:'+key);jobs.set(key,u);let k=M[x]-r,h=rows[r].get(0);ck(k>0&&h<x&&U[q][h]===r-L[q]&&A[q][x]>=r);
   let a=0;while(a<=k&&rows[r].has(a))a++;let end=Math.min(k,a-1);
   // Only prefix credits that genuinely satisfy the full cup and cap detour.
   for(let j=1;j<=end;j++){let z=rows[r].get(j);if(z>x&&U[q][z]===M[z]-L[q]&&C[q][z]===2&&E[z]===M[z]+1){let c=creditNode(r,j);if(c!==undefined)edge(u,c,INF,'actual-double-target')}}
   if(a<=k){let c=creditNode(r,a);if(c!==undefined)edge(u,c,INF,'first-vacancy-target')}
   let p=ex[r].find(([j])=>j<=end);
   if(p&&p[1]<x){let z=p[1];for(let R of validExp(z,x))edge(u,debt(z,x,R),INF,'real-reroute');edge(u,direct(z),INF,'local-exact-direct')}
   let w=neus[r];if(w!==undefined&&M[w]-r<=Math.min(k,a))edge(u,reserve(w),INF,'neutral-reserve');
   return u;
 }
 for(let y=0;y<D;y++)for(let [d,q]of ex[y]){let i=node('exact-source:'+q),cap=B(d);edge(source,i,cap,'exact-bonus');total+=cap;edge(i,reserve(q),INF,'tail-mode');edge(i,direct(q),INF,'direct-mode')}
 // Dinic exact BigInt capacities.
 function flow(){let value=0n;while(true){let lv=Array(g.length).fill(-1),Q=[source];lv[source]=0;for(let z=0;z<Q.length;z++){let u=Q[z];for(let e of g[u])if(e.cap>0n&&lv[e.to]<0){lv[e.to]=lv[u]+1;Q.push(e.to)}}if(lv[sink]<0)return {value,cut:Q};let it=Array(g.length).fill(0);function dfs(u,m){if(u===sink)return m;for(;it[u]<g[u].length;it[u]++){let e=g[u][it[u]];if(e.cap>0n&&lv[e.to]===lv[u]+1){let f=dfs(e.to,e.cap<m?e.cap:m);if(f){e.cap-=f;g[e.to][e.rev].cap+=f;return f}}}return 0n}while(true){let f=dfs(source,INF);if(!f)break;value+=f}}}
 const {value,cut}=flow(),counts={};for(let e of records)if(e.cap>e.a.cap){let k=e.tag;counts[k]=(counts[k]||0)+1}
 return {kind:X.kind,n,D,nodeCount:g.length,edgeCount:records.length,exactBonus:String(total),paid:String(value),denominator:String(unit),saturated:value===total,usedEdgeTypes:counts,cut:value===total?[]:cut.map(i=>keys[i])};
}
const fixtures=[{"kind":"earliest-occupied-diversion-fail","P":[["0","0"],["1001","1000"],["100000","0"],["105000","6"],["200000","100"],["300000","300"],["301000","150000000"],["301001","139900000"],["350000","10000000"],["400000","401"],["401000","20000000000"],["401001","17000000000"],["500000","602"],["501001","200000300"],["501002","200000601"],["501003","200000903"],["501004","200001206"],["100000000","19800000000000"],["120000000","1000000000000000000"]],"D":6,"E":[0,2,1,2,2,3,4,5,5,4,5,6,5,7,7,7,7,6,7],"t":[1,2,1,1,1,1,4,5,3,1,6,6,1,6,5,4,3,1,1]},{"kind":"dynamic-neutral","P":[["0","0"],["10","1"],["100","0"],["200","100"],["201","100000"],["202","90000"],["203","81000"],["400","-1"],["1000","100000000"],["1001","100000000000"],["1002","90000000000"],["1003","81000000000"],["2000","2"],["3000","1000000000000000000"]],"D":5,"E":[0,1,1,2,3,4,4,3,4,5,6,6,5,6],"t":[1,1,1,1,4,4,2,1,1,4,4,3,1,1]},{"kind":"required-mixed-hall","P":[["0","0"],["100","1"],["101","10000"],["102","9000"],["200","100"],["300","300"],["301","20000000"],["302","18000000"],["303","16200000"],["400","10000000"],["401","10200000"],["700","-1"],["701","9000000"],["5000","0"],["6000","1000000000000000"]],"D":5,"E":[0,1,2,2,2,3,5,5,6,5,6,4,6,5,6],"t":[1,1,2,1,1,1,5,4,5,3,4,1,3,1,1]},{"kind":"no-before-witness-lock","P":[["0","-745199"],["100","1"],["101","10000"],["200","100"],["201","10000000"],["300","300"],["301","1500000"],["302","1507455"],["303","1514913"],["10000","2000000000"],["12000","1000000000000000"]],"D":4,"E":[0,1,2,2,3,3,4,5,5,4,5],"t":[1,1,2,1,4,1,4,4,3,1,1]}];
console.log(JSON.stringify(fixtures.map(certificate),null,2));
