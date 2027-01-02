
const assert=(v,m)=>{if(!v)throw Error(m||"assert")};
const sub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>a[0]*b[1]-a[1]*b[0],cmpSlope=(a,b)=>-Number(cross(a,b)>0n)+Number(cross(a,b)<0n);
function strictHull(P){
 if(P.length<=2)return P.length;
 const chain=Q=>{let a=[];for(let p of Q){while(a.length>1&&cross(sub(a.at(-1),a.at(-2)),sub(p,a.at(-1)))<=0n)a.pop();a.push(p)}return a};
 return chain(P).length+chain(P.slice().reverse()).length-2;
}
function events(P,l,h){
 let n=P.length,E=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  assert(P[i][0]<P[j][0]);
  for(let k=j+1;k<n;k++)assert(cross(sub(P[j],P[i]),sub(P[k],P[i]))!==0n);
  let e=sub(P[j],P[i]);assert(cmpSlope(e,l)!==0&&cmpSlope(e,h)!==0);let s=cmpSlope(e,l)<0?0:cmpSlope(e,h)>0?2:1;E.push({i,j,e,s});
 }
 E.sort((a,b)=>cmpSlope(a.e,b.e));
 const S=Array.from({length:6},(_,s)=>E.filter(q=>q.s===s%3).map(q=>s<3?[q.i,q.j]:[q.j,q.i]));
 return {E,S};
}
function ranks(P,S){
 function scan(start,len){
  let D=Array(P.length).fill(0),T=Array.from({length:P.length},()=>[]);
  for(let k=0;k<len;k++)for(let[i,j]of S[(start+k)%6])if(D[j]<D[i]+1){D[j]=D[i]+1;T[j]=T[i].concat([[i,j,(start+k)%6]])}
  let m=Math.max(...D);return{rank:m,path:T[D.indexOf(m)]};
 }
 return[scan(0,3),scan(2,3),scan(4,3),scan(0,1),scan(2,1),scan(4,1)]
}

function construct(b,mode){
 let M=1000000n,P=[[0n,0n],[1000n,-10n]],meta=["U0","U1"],V=[[0,0],[1,0],[2,1],[4,-10],[5,-10],[6,-11]];
 for(let i=0;i<6;i++){let[x,y]=V[i].map(BigInt);P.push([10n*M+1000n*x,10n*M+y-50n*x]);meta.push("V"+i);}
 P.push([11n*M,-M]);meta.push("p");
 let r=mode==="sparse"?b-1:b-3,W=[[0,0],[1,1],[2,4],[3,9],...V.map(([x,y])=>[x+10,y-100])];
 for(let i=1;i<=r;i++){
  let B=mode==="sparse"?[[0,0]]:i===r&&mode==="equality"?W:V;
  for(let j=0;j<B.length;j++){let[x,y]=B[j].map(BigInt);P.push([M*1000n*8n**BigInt(i)+1000n*x,M*BigInt(20+i)+y-50n*x]);meta.push("C"+i+":"+j);}
 }
 return{P,meta,r,L:[1n,-1n],H:[1n,0n]};
}
function compute(P,l,h,b){
 let n=P.length,{E,S}=events(P,l,h),rr=ranks(P,S).map(q=>q.rank),make=()=>Array.from({length:n},(_,u)=>Array.from({length:n},(_,v)=>u===v?0:-99999));
 let U=make(),D=make(),LM=make(),MC=make(),H=make(),HC=make(),alpha=Array(n).fill(0),beta=alpha.slice(),Lout=alpha.slice(),Hin=alpha.slice();
 function relax(A,i,j){for(let u=0;u<=i;u++)if(A[u][i]>=0)A[u][j]=Math.max(A[u][j],A[u][i]+1);}
 for(let {i,j,s}of E){relax(U,i,j);if(s>0)beta[i]=Math.max(beta[i],beta[j]+1);if(s===0)Lout[i]=1;if(s===2)Hin[j]=1;}
 for(let {i,j,s}of E.slice().reverse()){relax(D,i,j);if(s<2){relax(LM,i,j);alpha[j]=Math.max(alpha[j],alpha[i]+1);}if(s===1)relax(MC,i,j);if(s===2)relax(HC,i,j);}
 let HEs=E.filter(e=>e.s===2).sort((a,b)=>a.i-b.i||a.j-b.j);for(let{i,j}of HEs)relax(H,i,j);assert(String(H)===String(HC));
 let C=0,pairs=[],sources=new Set(),targets=new Set(),K=b+2;
 for(let u=0;u<n;u++)for(let z=u+1;z<n;z++)C=Math.max(C,U[u][z]+D[u][z]);
 for(let u=0;u<n;u++)for(let w=u;w<n;w++)if(H[u][w]>=0){
  let q=-99999;for(let z=w;z<n;z++)if(U[u][z]>=0&&LM[w][z]>=0)q=Math.max(q,U[u][z]+LM[w][z]);
  if(H[u][w]+q===K){pairs.push([u,w,"max"]);sources.add(u);targets.add(w);}
  if(H[u][w]+Math.max(...MC[w])+Lout[u]===b){pairs.push([u,w,"rank"]);sources.add(u);targets.add(w);}
 }
 assert(Math.max(...beta.map((v,j)=>v+Lout[j]))===rr[2]&&Math.max(...alpha.map((v,j)=>v+Hin[j]))===rr[1]);
 return{rr,C,H,U,D,LM,MC,Lout,Hin,alpha,beta,pairs,sources:[...sources],targets:[...targets]};
}
function check(b,mode){
 let {P,meta,r,L,H}=construct(b,mode),D=compute(P,L,H,b),n=P.length;assert(String(D.rr)===String([3,3,b,1,1,2])&&D.C===b+2);
 assert(D.sources.length===8&&D.sources.every(p=>meta[p].startsWith("U")||meta[p].startsWith("V")));
 assert(D.pairs.filter(q=>q[2]==="rank").map(q=>q[0]).reduce((S,v)=>S.add(v),new Set()).size===8);
 assert(D.targets.every(p=>meta[p].startsWith("C"+r+":")));
 let rows=[];for(let beta=2;beta<b;beta++){let R=D.beta.map((v,p)=>v===beta&&D.alpha[p]<3?p:-1).filter(p=>p>=0);if(R.length===6)rows.push(beta);}
 let cut=D.targets.slice(),cutD=compute(P.filter((p,j)=>!cut.includes(j)),L,H,b-1);assert(cutD.rr[2]===b-1&&cutD.C<=b+1);
 let interior=null;if(mode==="equality"){
  assert(n===6*b-5&&D.targets.length===6&&String(rows)===String(Array.from({length:b-2},(_,i)=>i+2)));
  // Six actual vertex-disjoint longest original rank paths (one V each, one node in every suffix group, one target each).
  let roots=D.sources.filter(p=>meta[p].startsWith("V")),paths=[];
  for(let t=0;t<6;t++){let q=[roots[t]];for(let i=1;i<r;i++)q.push(meta.indexOf("C"+i+":"+t));q.push(D.targets[t]);assert(q.length===r+1&&q.every((v,i)=>i===0||D.H[q[i-1]][v]===1)&&D.H[q[0]][q.at(-1)]===r&&D.pairs.some(([u,w,k])=>u===q[0]&&w===q.at(-1)&&k==="rank"));paths.push(q);}
  assert(new Set(paths.flat()).size===paths.flat().length);
  if(r>1){let C=meta.map((v,j)=>v.startsWith("C1:")?j:-1).filter(j=>j>=0),X=compute(P.filter((p,j)=>!C.includes(j)),L,H,b-1);assert(C.length===6&&X.C===b+1&&X.rr[2]===b-1);interior=[X.rr[2],X.C];}
 }
 if(mode==="sparse")assert(n===b+8&&D.targets.length===1);
 if(mode==="dense")assert(n===6*b-9);
 return{b,mode,n,rr:D.rr,C:D.C,deficit:6*b-5-n,roots:D.sources.map(p=>meta[p]),targets:D.targets.map(p=>meta[p]),pairs:D.pairs.length,fullRows:rows,cut:[cut.length,cutD.rr[2],cutD.C],interior};
}
function packet(mode){
 let out=[];for(let b of mode==="small"?[4,8]:[4,5,8,12,16,24])for(let t of ["sparse","dense","equality"])out.push(check(b,t));
 return{mode,out,totals:{stocks:out.length,points:out.reduce((s,x)=>s+x.n,0),rankRoots:out.reduce((s,x)=>s+x.roots.length,0)}};
}

function hybrid(b){
 let Q=construct(b,"equality"),r=Q.r,M=1000000n,D=10n**15n*8n**BigInt(b),P=[],meta=[];
 for(let j=0;j<Q.P.length;j++)if(!Q.meta[j].startsWith("C"+r+":")){P.push(Q.P[j].map(x=>x*(D/M)));meta.push(Q.meta[j]);}
 let V=[[0,0],[1,0],[2,1],[4,-10],[5,-10],[6,-11]].map(([x,y])=>[x,1000*(y-50*x)]),W=[...V,[10,10000],[1000,-400000],[1001,-400405],[1002,-400809]];
 for(let i=0;i<W.length;i++){let[x,y]=W[i].map(BigInt);P.push([D*1000n*8n**BigInt(r)+x*(D/M),D*BigInt(20+r)+y]);meta.push("T"+i);}
 return{P,meta,L:Q.L,H:Q.H};
}


function phaseStock(m){
 let B=8n,L=8*m+60,centers=[];
 const add=(name,r,s,type,k)=>centers.push({name,r:10+r,s:10+s,type,k});
 add("X",-6,-1,"single",1);add("Btop",-4,7,"single",1);add("XA",2,5,"deepcup",3);
 for(let i=0;i<=m;i++){add("A"+i,4*i+6,4*i+6,i===m?"endCup":i===0?"A0mid":"cap",i===0?2:i===m-1?1:3);add("B"+i,4*i,4*i+8,i===m?"terminal":i===0?"Lcap":"cup",3);}
 let P=centers.map(q=>({...q,p:[B**BigInt(q.r),-(B**BigInt(L-q.s))]}));let Z=1n+P.flatMap(q=>q.p).reduce((x,y)=>x>(y<0n?-y:y)?x:(y<0n?-y:y)),S=100n*Z,Q=10000n*Z**3n,local=[];let pa=P.find(q=>q.name==="A0").p,pb=P.find(q=>q.name==="B0").p,pc=P.find(q=>q.name==="B1").p,e=sub(pa,pc),f=sub(pa,pb),ym=(e[1]*f[0]+f[1]*e[0])*Q/(2n*e[0]*f[0]);
 for(let q of P){
   let v=[];
   for(let j=0;j<q.k;j++){let k=BigInt(j),y=-16n*k+(q.type==="cap"?-1n:1n)*k*k;
     if(q.type==="A0mid")y=ym*k;if(q.type==="deepcup")y=-S*Q*k+k*k;if(q.type==="Lcap")y=-3n*S*Q*k-k*k;
     if(q.type==="terminal")y=j===0?0n:j===1?-S*Q:-5n*S*Q;if(q.type==="endCup")y=j===0?0n:j===1?-4n*S*Q:-4n*S*Q-16n;
     v.push([Q*k,y]);}
   local.push(v);
 }
 let M=1n+local.flat(2).reduce((x,y)=>x>(y<0n?-y:y)?x:(y<0n?-y:y)),C=1000000n*(Z+1n)**6n*(M+1n)**2n*(S+1n)**2n;
 let Y=[];for(let i=0;i<P.length;i++)for(let j=0;j<local[i].length;j++)Y.push({p:P[i].p.map((x,u)=>C*x+local[i][j][u]),name:P[i].name+":"+j});
 Y.sort((a,b)=>a.p[0]<b.p[0]?-1:1);
 return{A:3,a:3,b:m+3,d:2,P:Y.map(v=>v.p.map(String)),l:["1",String(-2n*S)],h:["1","0"],meta:Y.map(v=>v.name),m};
}

function binom(n,k){if(n<k)return 0;k=Math.min(k,n-k);let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return Math.round(r);}
function gateCheck(P,l,h,b,label){
 let D=compute(P,l,h,b),n=P.length,K=b+2,E=events(P,l,h).E,T=Array.from({length:n},()=>Array(n).fill(-1)),S=E.forEach(e=>T[e.i][e.j]=e.s),counts={label,n,rankRoots:0,surplus:0,gateGroups:0,maxGate:0,allHin:0,shadowGroups:0,shadowPoints:0,maxShadow:0,Lshadow:0,Ltransfer:0,Lcritical:0};
 assert(String(D.rr)===String([3,3,b,1,1,2])&&D.C===K);
 let roots=D.sources.filter(u=>D.beta[u]+D.Lout[u]===b);counts.rankRoots=roots.length;
 for(let w=0;w<n;w++)for(let z=w+1;z<n;z++)if(D.LM[w][z]>=0){
  let delta=D.LM[w][z]-D.beta[w];if(delta<1)continue;counts.surplus++;
  for(let B of[b,b-1]){
   let R=roots.filter(u=>D.beta[u]===B&&D.H[u][w]>=0&&D.H[u][w]===B-D.beta[w]&&T[u][z]===2),p=K-B-delta;
   if(!R.length)continue;assert(p>=1);
   counts.gateGroups++;counts.maxGate=Math.max(counts.maxGate,R.length);
   let hin=R.every(u=>D.Hin[u]),q=2;
   if(hin)counts.allHin++;assert(R.length<=binom(p-1+q,q));
   for(let u of R){assert(D.U[u][z]<=p);for(let v of R)if(u<v)assert(T[u][v]!==2&&(B!==b||T[u][v]===1));}
   if(R.length>=2){let X=compute(R.map(p=>P[p]),l,h,b);assert(X.rr[0]<=p-1&&Math.max(...X.alpha)<=q);}
  }
 }
 for(let r=0;r<n;r++)for(let z=r+1;z<n;z++)if(D.U[r][z]<=2&&D.U[r][z]>=1&&D.D[r][z]+D.U[r][z]===K){
  let k=D.U[r][z],groups=new Map();
  for(let p=r+1;p<z;p++)if(T[r][p]!==2&&T[p][z]===2&&D.Hin[p]){
   let R=groups.get(D.beta[p])||[];R.push(p);groups.set(D.beta[p],R);
  }
  if(k===1){assert(groups.size===0);continue;}
  for(let R of groups.values()){
   counts.shadowGroups++;counts.shadowPoints+=R.length;counts.maxShadow=Math.max(counts.maxShadow,R.length);
   assert(R.length<=3);
   if(R.every(p=>T[r][p]===0)){counts.Lshadow++;assert(R.length<=2);}
   for(let p of R)for(let q of R)if(p<q){assert(T[p][q]!==2);assert(cmpSlope(sub(P[q],P[p]),sub(P[p],P[r]))<0);}
   for(let p of R)for(let q of R)for(let s of R)if(p<q&&q<s)assert(cmpSlope(sub(P[q],P[p]),sub(P[s],P[q]))<0);
  }
 }
 for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)if(T[u][v]===0)for(let z=v+1;z<n;z++){
  assert(D.U[u][z]>=D.U[v][z]);counts.Ltransfer++;
  for(let w=v;w<=z;w++)if(D.H[u][w]>=0&&D.H[v][w]>=0&&D.LM[w][z]>=0&&D.H[v][w]+D.LM[w][z]+D.U[v][z]===K){assert(D.H[u][w]<=D.H[v][w]);counts.Lcritical++;}
 }
 return counts;
}


function componentGate(Q){
 let P=Q.P.map(p=>p.map(BigInt)),l=Q.l.map(BigInt),h=Q.h.map(BigInt),D=compute(P,l,h,Q.b),m=Q.m,n=P.length,rankRoots=D.sources.filter(u=>D.beta[u]+D.Lout[u]===Q.b);
 let T=new Map(),rows=Array.from({length:m-3},(_,i)=>Array(6).fill(-1));
 for(let p=0;p<n;p++){let z=/^([AB])(\d+):(\d+)$/.exec(Q.meta[p]);if(!z)continue;let i=Number(z[2]),j=Number(z[3]);if(i<1||i>m-3)continue;let t=(z[1]==="A"?0:3)+j;assert(j<3);T.set(p,t);rows[i-1][t]=p;}
 assert(rows.every(q=>q.every(v=>v>=0)));
 let G=Array.from({length:6},(_,i)=>Array.from({length:6},(_,j)=>i===j)),edges=[];
 for(let r of D.sources)for(let t=0;t<6;t++){let x=rows.map(q=>D.H[r][q[t]]>=0);assert(x.every(v=>v===x[0]));}
 for(let {i:p,j:q,s}of events(P,l,h).E)if(s===2&&T.has(p)&&T.has(q)&&D.pairs.some(([u,w])=>D.H[u][p]>=0&&D.H[q][w]>=0&&D.H[u][p]+1+D.H[q][w]===D.H[u][w])){G[T.get(p)][T.get(q)]=true;edges.push([p,q]);}
 for(let k=0;k<6;k++)for(let i=0;i<6;i++)for(let j=0;j<6;j++)G[i][j]||=G[i][k]&&G[k][j];
 // all actual phase lanes form one SCC
 assert(G.every(r=>r.every(Boolean)));
 let gates=new Map(),exposures=0,transfers=0,positive=0;
 for(let r of rankRoots)for(let w=r;w<n;w++)if(D.H[r][w]>=0&&[...T.keys()].some(p=>D.H[r][p]>=0&&D.H[p][w]>0))for(let z=w+1;z<n;z++)if(D.H[r][z]>0&&D.LM[w][z]>=0&&D.LM[w][z]-D.beta[w]-(D.beta[r]-D.beta[w]-D.H[r][w])>=1){
  if(!gates.has(r))gates.set(r,[]);gates.get(r).push([w,z]);exposures++;
  assert(D.U[r][z]<=Q.b+1-D.beta[r]);
 }
 for(let [r,A]of gates)for(let [w,z]of A)for(let [s]of gates){assert(D.H[s][w]>0&&s<z);transfers++;}
 for(let B of[Q.b,Q.b-1])assert([...gates.keys()].filter(u=>D.beta[u]===B).length<=(B===Q.b?1:3));
 for(let[p,q]of edges)if(D.beta[p]-D.beta[q]>1)for(let[u,w,k]of D.pairs)if(k==="max"&&D.H[u][p]>=0&&D.H[q][w]>=0&&D.H[u][p]+1+D.H[q][w]===D.H[u][w])for(let z=w;z<n;z++)if(D.LM[w][z]>=0&&D.U[u][z]>=0&&D.H[u][w]+D.U[u][z]+D.LM[w][z]===Q.b+2){
  if(D.beta[u]>Q.b-1&&D.U[u][z]>2)continue;
  for(let r of rankRoots)if(D.H[r][q]>=0&&D.beta[r]-D.beta[q]-D.H[r][q]===0&&D.H[r][z]>0){
   assert(gates.get(r)?.some(([a,b])=>a===w&&b===z));positive++;
  }
 }
 return{m,rows:rows.length,edges:edges.length,gated:[...gates.keys()].map(p=>Q.meta[p]),exposures,transfers,positive};
}
function gateStock(b){
 let M=1000000n,P=[[0n,0n],[1000n,-10n],[2000n,-30n],[10000n,-M]],V=[[0,0],[1,0],[2,1],[4,-10],[5,-10],[6,-11]];
 let r=b-2;
 for(let i=1;i<=r;i++){
  let W=i===1?V.map(([x,y])=>[1000*x,y-50*x]):i===r?[[0,0],[1000,-100],[2000,-3000]]:[[0,0]];
  for(let[x,y]of W)P.push([M*1000n*8n**BigInt(i)+BigInt(x),M*BigInt(20+i)+BigInt(y)]);
 }
 return{P,L:[1n,-1n],H:[1n,0n]};
}
function gatePacket(mode){
 let out=[];
 for(let b of mode==="small"?[4,8]:[4,6,10,14]){
  let Q=construct(b,"equality");out.push(gateCheck(Q.P,Q.L,Q.H,b,"root8eq-"+b));Q=hybrid(b);out.push(gateCheck(Q.P,Q.L,Q.H,b,"hybrid-"+b));}
 for(let m of mode==="small"?[6]:[6,10,14]){let Q=phaseStock(m);out.push(gateCheck(Q.P.map(p=>p.map(BigInt)),Q.l.map(BigInt),Q.h.map(BigInt),Q.b,"phase-"+m));}
 for(let b of mode==="small"?[6]:[4,8,16]){let Q=gateStock(b);let r=gateCheck(Q.P,Q.L,Q.H,b,"rank3-"+b);assert(r.maxGate===3);out.push(r);}
 let totals={};for(let k of Object.keys(out[0]))if(k!=="label")totals[k]=k.startsWith("max")?Math.max(...out.map(q=>q[k])):out.reduce((s,x)=>s+x[k],0);
 let components=(mode==="small"?[6]:[6,10,14]).map(m=>componentGate(phaseStock(m)));return{mode,out,totals,components};
}
if(typeof process!=="undefined")console.log(JSON.stringify(gatePacket(process.argv[2]||"default")));
