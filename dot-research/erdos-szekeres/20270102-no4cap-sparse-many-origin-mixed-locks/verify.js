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

function replay(X,Y) {
 const {E,D,n,S,A,L,M,U,C,rows}=setup(X.P,X.E,X.t,X.D),unit=1n<<BigInt(D+3),B=d=>unit>>BigInt(d+1),
 ex=rows.slice(0,D).map((s,y)=>[...s].filter(([d,i])=>d>0&&S[i]===y&&E[i]===M[i]).map(([d,i])=>i).sort((a,b)=>M[a]-M[b]));
 const lock=q=>{for(let r=L[q]+2;r<=Math.min(M[q]+1,D);r++)if(U[q][rows[r].get(0)]===r-L[q])return r;return null},
 p=ex.map(a=>a.find(q=>lock(q)!==null)),b=p.map(q=>q===undefined?Infinity:M[q]),
 key=(y,c)=>y+':'+c, slot=(y,c)=>rows[y].get(c-y), credit=new Map(),reserved=new Map(),groups=new Map(),jobs=[],terminal=[];
 let bonus=0n,paid=0n,cnt={directSources:0,bends:0,groups:0,merged:0,converted:0,native:0,reroutes:0,exceptionalDouble:0};
 for(let y=0;y<D;y++)for(let d=0;d<=D-y+1;d++){let i=rows[y].get(d);ck(d===0||i===undefined||S[i]!==y||E[i]===M[i],'positive neutral');let z=i===undefined?(d===D-y+1?2n*B(d):B(d)):S[i]===y-1&&E[i]===M[i]+1?B(d)/2n:0n;if(z)credit.set(key(y,y+d),z)}
 function take(y,c,m){let z=key(y,c),v=credit.get(z)||0n;ck(v>=m,'credit overflow '+z+' '+m+' > '+v);credit.set(z,v-m);paid+=m}
 function job(y,q,x,m,virtual=false){let r=lock(q);ck(r!==null&&rows[r].get(0)<x&&q<x&&L[x]<=y&&r<M[x]&&A[q][x]>=r&&r>=y+2,'initial job');jobs.push({y,q,x,m,virtual,r});cnt[virtual?'converted':'native']++}
 for(let y of Y)for(let [i,q]of ex[y].entries()){
  let c=M[q],m=B(c-y);bonus+=m;
  if(c<b[y]){
   cnt.directSources++;let z=q,s=y,k=c;
   while(true){let r=s+1;while(r<=k&&slot(r,k)!==undefined){let w=slot(r,k);ck(z<w&&A[z][w]===r,'straight type1');z=w;r++}
    ck(r<k,'no-lock reached diagonal');let d=k-r,f=0;while(rows[r].has(f))f++;
    if(d===f&&z<rows[r].get(f-1)){let w=rows[r].get(f-1);ck(z<w&&A[z][w]===r,'bend type1');z=w;s=r;k--;cnt.bends++;continue}
    let id=key(r,k);if(!groups.has(id))groups.set(id,{r,c:k,z,first:d===f,m:0n,ys:new Set});let G=groups.get(id);ck(G.z===z);if(G.m)cnt.merged++;G.m+=m;G.ys.add(y);break
   }
  }else{
   let q0=p[y],next=i+1<ex[y].length?M[ex[y][i+1]]:D+2;
   for(let e=c+1;e<Math.min(next,D+2);e++){let m0=e===D+1?2n*B(e-y):B(e-y),x=slot(y,e);if(x===undefined){let k=key(y,e);ck(!reserved.has(k));reserved.set(k,q0);take(y,e,m0)}else job(y,q0,x,m0)}
   if(next<=D)job(y,q0,ex[y][i+1],2n*B(next-y));
  }
 }
 cnt.groups=groups.size;
 let remain=[];for(let G of groups.values()){let p0=reserved.get(key(G.r,G.c));if(p0!==undefined){ck(Y.includes(G.r)&&[...G.ys].every(y=>y<G.r),'conversion direction');ck(G.z>p0&&G.m<=B(G.c-G.r),'conversion capacity');job(G.r,p0,G.z,G.m,true)}else remain.push(G)}
 for(let J of jobs)while(true){
   let {y,q,x,r}=J,k=M[x]-r;ck(y<=r-2&&L[x]<=y&&rows[r].get(0)<x&&U[q][rows[r].get(0)]===r-L[q]&&A[q][x]>=r,'terminal invariant');let a=0;while(rows[r].has(a))a++;
   let p0=Y.includes(r)?p[r]:undefined;
   if(p0!==undefined&&M[p0]-r<=Math.min(k,a-1)&&ex[r].some(i=>M[i]>=b[r])){let R=lock(p0);ck(p0<x&&R>r&&R<M[x]&&rows[R].get(0)<x&&A[p0][x]>=R,'reroute');J.q=p0;J.r=R;cnt.reroutes++;continue}
   let opts=[];for(let d=1;d<=Math.min(k,a-1);d++){let w=rows[r].get(d);if(w>x){ck(E[w]===M[w]+1&&S[w]===r-1&&U[q][w]===M[w]-L[q]&&C[q][w]===2,'real terminal double');opts.push(key(r,r+d))}}
   if(a<=k){ck(!reserved.has(key(r,r+a)),'terminal reserved');opts.push(key(r,r+a))}
   ck(opts.length,'empty terminal eligibility');J.k=k;J.a=a;J.opts=opts;terminal.push(J);break
 }
 let v=Y.at(-1);
 for(let G of remain){let c=G.c,r=G.r;if(Y.includes(r-2)&&G.first&&[...G.ys].every(y=>y<r-2)&&E[G.z]!==M[G.z]){ck(S[G.z]===L[G.z]-1&&E[G.z]===M[G.z]+1&&G.m<=B(c-r)/4n,'exceptional double');ck(terminal.every(J=>J.r!==r-1||M[J.x]!==c||!G.ys.has(J.y)),'exceptional contributor deadline untouched');take(r-1,c,G.m);cnt.exceptionalDouble++}else take(r,c,G.m)}
 let late=[];for(let J of terminal)if(Y.includes(J.r-1)){let c=J.r+Math.min(J.k,J.a);ck(J.opts.includes(key(J.r,c)),'deadline eligibility');take(J.r,c,J.m)}else late.push(J);
 // Residual exact maxflow.
 let g=[],ids=new Map;function node(k){if(ids.has(k))return ids.get(k);let i=g.length;ids.set(k,i);g.push([]);return i}
 let source=node('s'),sink=node('t'),tot=0n,INF=unit*BigInt(n+1);
 function edge(u,v,c){if(c<=0n)return;let a={to:v,rev:g[v].length,cap:c},b={to:u,rev:g[u].length,cap:0n};g[u].push(a);g[v].push(b)}
 for(let [k,c]of credit)edge(node(k),sink,c);
 for(let [j,J]of late.entries()){let w=node('job:'+j);edge(source,w,J.m);tot+=J.m;for(let k of J.opts)edge(w,node(k),INF)}
 let flow=0n;while(true){let lv=Array(g.length).fill(-1),Q=[source];lv[source]=0;for(let j=0;j<Q.length;j++){let u=Q[j];for(let e of g[u])if(e.cap>0n&&lv[e.to]<0){lv[e.to]=lv[u]+1;Q.push(e.to)}}if(lv[sink]<0)break;let it=Array(g.length).fill(0);function dfs(u,m){if(u===sink)return m;for(;it[u]<g[u].length;it[u]++){let e=g[u][it[u]];if(e.cap>0n&&lv[e.to]===lv[u]+1){let v=dfs(e.to,e.cap<m?e.cap:m);if(v){e.cap-=v;g[e.to][e.rev].cap+=v;return v}}}return 0n}while(true){let f=dfs(source,INF);if(!f)break;flow+=f}}
 ck(flow===tot,'late matching fail');paid+=flow;ck(paid===bonus,'mass mismatch '+paid+' '+bonus);
 return {kind:X.kind,n,D,Y,unit:String(unit),bonus:String(bonus),paid:String(paid),...cnt}
}
const fixtures=[{"kind":"earliest-occupied-diversion-fail","P":[["0","0"],["1001","1000"],["100000","0"],["105000","6"],["200000","100"],["300000","300"],["301000","150000000"],["301001","139900000"],["350000","10000000"],["400000","401"],["401000","20000000000"],["401001","17000000000"],["500000","602"],["501001","200000300"],["501002","200000601"],["501003","200000903"],["501004","200001206"],["100000000","19800000000000"],["120000000","1000000000000000000"]],"D":6,"E":[0,2,1,2,2,3,4,5,5,4,5,6,5,7,7,7,7,6,7],"t":[1,2,1,1,1,1,4,5,3,1,6,6,1,6,5,4,3,1,1]},{"kind":"dynamic-neutral","P":[["0","0"],["10","1"],["100","0"],["200","100"],["201","100000"],["202","90000"],["203","81000"],["400","-1"],["1000","100000000"],["1001","100000000000"],["1002","90000000000"],["1003","81000000000"],["2000","2"],["3000","1000000000000000000"]],"D":5,"E":[0,1,1,2,3,4,4,3,4,5,6,6,5,6],"t":[1,1,1,1,4,4,2,1,1,4,4,3,1,1]},{"kind":"required-mixed-hall","P":[["0","0"],["100","1"],["101","10000"],["102","9000"],["200","100"],["300","300"],["301","20000000"],["302","18000000"],["303","16200000"],["400","10000000"],["401","10200000"],["700","-1"],["701","9000000"],["5000","0"],["6000","1000000000000000"]],"D":5,"E":[0,1,2,2,2,3,5,5,6,5,6,4,6,5,6],"t":[1,1,2,1,1,1,5,4,5,3,4,1,3,1,1]},{"kind":"no-before-witness-lock","P":[["0","-745199"],["100","1"],["101","10000"],["200","100"],["201","10000000"],["300","300"],["301","1500000"],["302","1507455"],["303","1514913"],["10000","2000000000"],["12000","1000000000000000"]],"D":4,"E":[0,1,2,2,3,3,4,5,5,4,5],"t":[1,1,2,1,4,1,4,4,3,1,1]}];


fixtures.push({kind:'native3',P:[[0,0],[1001,1000],[100000,0],[105000,6],[200000,100],[300000,300],[301000,150000000],[400000,401],[401000,20000000000],[500000,602],[501000,200000000],[501001,200000300],[501002,200000601],[501003,200000903],[501004,200001206],["100000000","19800000000000"],["120000000","1000000000000000000"]],D:6,E:[0,2,1,2,2,3,4,4,5,5,7,7,7,7,7,6,7],t:[1,2,1,1,1,1,4,1,6,1,7,6,5,4,3,1,1]});
fixtures.push({kind:'bend-a3',P:[[0,0],[100000,0],[105000,6],[106000,150000000],[200000,100],[201000,50500000],[300000,300],[400000,401],[401000,50000000000],[401001,46000000000],[500000,602],[501000,200000000],[501001,200000500],[501002,200001001],[501003,200001503],["100000000","17000000000000"],["120000000","1000000000000000000"]],D:6,E:[0,1,2,4,2,3,3,4,5,5,5,7,7,7,7,6,7],t:[1,1,2,4,1,3,1,1,6,5,1,6,5,4,3,1,1]});

fixtures.push({kind:'actual-low-to-high-conversion',P:[[0,0],[100000,0],[105000,6],[200000,100],[300000,300],[301000,150000000],[400000,401],[401000,20000000000],[500000,602],[501000,200000000],[501001,200000300],[501002,200000601],[501003,200000903],[501004,200001206],["100000000","19800000000000"],["120000000","1000000000000000000"]],D:6,E:[0,1,2,2,3,4,4,5,5,7,7,7,7,7,6,7],t:[1,1,1,1,1,4,1,6,1,7,6,5,4,3,1,1]});
let mutant=JSON.parse(JSON.stringify(fixtures[0]));mutant.kind='prelock-direct-through-occupied-slot';mutant.t[1]=3;fixtures.push(mutant);

function concatenate(A,B){
 const ap=A.P.map(p=>p.map(BigInt)),bp=B.P.map(p=>p.map(BigInt)),abs=x=>x<0n?-x:x;
 const ceil=(a,b)=>a>=0n?(a+b-1n)/b:a/b, floor=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b);
 let maxA=null,minB=null;
 for(let i=0;i<ap.length;i++)for(let j=i+1;j<ap.length;j++){let s=ceil(ap[j][1]-ap[i][1],ap[j][0]-ap[i][0]);if(maxA===null||s>maxA)maxA=s}
 for(let i=0;i<bp.length;i++)for(let j=i+1;j<bp.length;j++){let s=floor(bp[j][1]-bp[i][1],bp[j][0]-bp[i][0]);if(minB===null||s<minB)minB=s}
 let H=maxA-minB+10n,T=maxA+5n,bq=bp.map(([x,y])=>[x,y+H*x]),err=0n;
 for(let a of ap)for(let b of bq){let E=abs(b[1]-a[1]-T*(b[0]-a[0]));if(E>err)err=E}
 let X=2n*err+2n*(abs(ap.at(-1)[0])+abs(bq.at(-1)[0])+1n)+1n,Y=T*X,K=A.D+2;
 const P=[...ap,...bq.map(([x,y])=>[x+X,y+Y])];let C={kind:'cup-concat-three-sparse',P:P.map(p=>p.map(String)),E:[...A.E,...B.E.map(e=>e+K)],t:[...A.t,...B.t],D:K+B.D};
 let R=setup(C.P,C.E,C.t,C.D),Ra=setup(A.P,A.E,A.t,A.D),Rb=setup(B.P,B.E,B.t,B.D);
 ck(Ra.L.every((l,i)=>R.L[i]===l&&R.M[i]===Ra.M[i]));ck(Rb.L.every((l,i)=>R.L[ap.length+i]===l+K&&R.M[ap.length+i]===Rb.M[i]+K));
 const area=(i,j,k)=>(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[j][1]-P[i][1])*(P[k][0]-P[i][0]);let cross=0;
 for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++)if(i<ap.length&&k>=ap.length){ck(area(i,j,k)>0n);cross++}
 return {C,cross,shift:K,L:R.L,M:R.M};
}
let Z=concatenate(fixtures.find(x=>x.kind==='actual-low-to-high-conversion'),fixtures.find(x=>x.kind==='bend-a3'));let R=setup(Z.C.P,Z.C.E,Z.C.t,Z.C.D),Y=[];for(let y=0;y<Z.C.D;y++)if([...R.rows[y]].some(([d,i])=>d>0&&R.S[i]===y&&R.E[i]===R.M[i]))Y.push(y);ck(Y.length===3&&Y.every(y=>Y.filter(z=>z<y).reduce((s,z)=>s+(1n<<BigInt(z)),0n)*2n<=(1n<<BigInt(y))));console.log(JSON.stringify({concat:{n:Z.C.P.length,D:Z.C.D,cross:Z.cross,shift:Z.shift},replay:replay(Z.C,Y)},null,2));