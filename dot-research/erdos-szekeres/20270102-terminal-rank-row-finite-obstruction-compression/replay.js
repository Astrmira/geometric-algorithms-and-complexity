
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
function compute(P,l,h,b,pre=null){
 let n=P.length,{E,S}=pre||events(P,l,h),rr=ranks(P,S).map(q=>q.rank),make=()=>Array.from({length:n},(_,u)=>Array.from({length:n},(_,v)=>u===v?0:-99999));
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

function fullSweep(F,S,T,allow,budget=9){
 let rows=S.rows,W=6,points=rows.map(R=>R.groups.flat()),nr=rows.length,active=T.active;
 let incoming=Array.from({length:nr},(_,i)=>Array.from({length:W},(_,t)=>{let A=[];for(let j=Math.max(0,i-5);j<i;j++)for(let u=0;u<W;u++)if(F.adj[points[j][u]].includes(points[i][t]))A.push([j-i,u,i-j-1]);return A;}));
 let states=new Map([["",{hist:[],cost:0,cut:[]}]]),peak=1,visited=0;
 for(let i=0;i<nr;i++){
  let next=new Map(),masks=allow.includes(i)?Array.from({length:64},(_,j)=>j):[0];
  for(let V of states.values())for(let m of masks){
   let cnt=0;for(let j=0;j<W;j++)if(m>>j&1)cnt++;let cost=V.cost+cnt;if(cost>budget)continue;
   let R=Array.from({length:W},(_,t)=>Array.from({length:W},(_,s)=>{
    if(m>>t&1)return 5;if(i===0)return s===t?0:5;let z=5;
    for(let[k,j,c]of incoming[i][t])z=Math.min(z,V.hist[V.hist.length+k][j][s]+c);
    return z;
   }));
   if(i===nr-1&&active.some((row,s)=>row.some((v,t)=>R[t][s]<=v)))continue;
   let hist=[...V.hist,R].slice(-5),key=hist.flat(2).join(""),cut=V.cut.concat(points[i].filter((v,j)=>m>>j&1)),old=next.get(key);
   if(!old||cost<old.cost)next.set(key,{hist,cost,cut});visited++;
  }
  states=next;peak=Math.max(peak,states.size);
 }
 let best=[...states.values()].reduce((a,b)=>!a||b.cost<a.cost?b:a,null);if(best)assert(T.test(best.cut)&&direct(F,S,best.cut));
 return{cost:best?.cost??null,cut:best?.cut??[],peak,visited};
}
function fullCheck(F,outer){
 let S=afterOuter(F,outer),T=transfer(F,S,true),N=transfer(F,S,false),allow=[5,6];assert(allow[1]<S.rows.length-5);let P=allow.flatMap(i=>S.rows[i].groups.flat()),best=Infinity,good=0,costs=Array(13).fill(0);
 for(let mask=0;mask<1<<P.length;mask++){
  let X=P.filter((p,j)=>mask>>j&1),a=T.test(X),b=direct(F,S,X),c=N.test(X);assert(a===b&&b===c);
  if(a){good++;costs[X.length]++;best=Math.min(best,X.length);}
 }
 let sweep=fullSweep(F,S,T,allow,9);assert((best<=9?best:null)===sweep.cost);
 return{kind:F.kind,b:F.b,outer:outer.map(p=>F.Q.meta[p]),allowed:allow.map(i=>S.rows[i].rank),masks:1<<P.length,good,costs,opt:sweep.cost,peak:sweep.peak,visited:sweep.visited};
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

const INF=5;
function setup(Q,kind,b){
 let P=Q.P.map(p=>p.map(BigInt)),l=(Q.l||Q.L).map(BigInt),h=(Q.h||Q.H).map(BigInt),ev=events(P,l,h),D=compute(P,l,h,b,ev),n=P.length,Hedges=ev.E.filter(e=>e.s===2),adj=Array.from({length:n},()=>[]);
 for(let{i,j}of Hedges)adj[i].push(j);
 let rows=[],get=name=>Q.meta.indexOf(name);
 if(kind==="phase"){
  for(let i=1;i<=Q.m-3;i++)rows.push({rank:Q.m+1-i,groups:[Array.from({length:3},(_,j)=>get("A"+i+":"+j)),Array.from({length:3},(_,j)=>get("B"+i+":"+j))]});
 }else for(let i=1;i<=b-4;i++)rows.push({rank:b-1-i,groups:[Array.from({length:6},(_,j)=>get("C"+i+":"+j))]});
 assert(rows.every(R=>R.groups.flat().length===6&&R.groups.flat().every(p=>p>=0&&D.beta[p]===R.rank)));
 assert(D.sources.every(p=>D.beta[p]>rows[0].rank)&&D.targets.every(p=>D.beta[p]<rows.at(-1).rank));
 let tight=new Map();for(let u of D.sources)tight.set(u,adj.map((R,p)=>R.filter(q=>D.H[u][p]>=0&&D.H[u][p]+1===D.H[u][q])));return{Q,P,l,h,D,n,b,kind,adj,rows,tight,ev};
}
function afterOuter(F,outer){
 let B=new Set(outer),n=F.n,D=F.D,H=Array.from({length:n},(_,u)=>Array.from({length:n},(_,v)=>u===v&&!B.has(u)?0:-99999));
 for(let p=0;p<n;p++)if(!B.has(p))for(let q of F.adj[p])if(!B.has(q))for(let u=0;u<=p;u++)if(H[u][p]>=0)H[u][q]=Math.max(H[u][q],H[u][p]+1);
 let pairs=D.pairs.filter(([u,w])=>H[u][w]>=0&&H[u][w]===D.H[u][w]),sources=[...new Set(pairs.map(p=>p[0]))],targets=[...new Set(pairs.map(p=>p[1]))];
 let f=(u,p)=>H[u][p]<0?5:Math.min(5,D.beta[u]-D.beta[p]-H[u][p]),g=(p,w)=>H[p][w]<0?5:Math.min(5,D.beta[p]-D.beta[w]-H[p][w]),d=(u,w)=>D.beta[u]-D.beta[w]-D.H[u][w];
 let runs=[];for(let R of F.rows){let key=JSON.stringify(R.groups.flat().map(p=>[...sources.map(u=>f(u,p)),...targets.map(w=>g(p,w))]));if(!runs.length||runs.at(-1).key!==key)runs.push({key,rows:[]});runs.at(-1).rows.push(R);}
 let rows=runs.reduce((A,B)=>A.rows.length>=B.rows.length?A:B).rows;
 assert(rows.length>=11,"stationary run too short "+JSON.stringify(runs.map(r=>r.rows.length)));
 return{B,H,pairs,sources,targets,f,g,d,rows};
}
function transfer(F,S,stationary){
 let rows=S.rows,slab=rows.flatMap(R=>R.groups.flat()),V=new Set(slab),pos=new Map(slab.map((v,i)=>[v,i])),A=Array.from({length:slab.length},()=>[]),B=F.D.beta;
 // slab rank order may differ from x, but every H comparison strictly lowers beta.
 for(let p of slab)for(let q of F.adj[p])if(V.has(q)){let c=B[p]-B[q]-1;if(c<=4){assert(c>=0&&pos.get(q)>pos.get(p));A[pos.get(p)].push([pos.get(q),c]);}}
 let entr=stationary?rows[0].groups.flat():rows.slice(0,5).flatMap(R=>R.groups.flat()),exit=stationary?rows.at(-1).groups.flat():rows.slice(-5).flatMap(R=>R.groups.flat());
 function distances(X,entries=entr){let del=new Set(X.map(p=>pos.get(p)));return entries.map(p=>{let D=Array(slab.length).fill(5),a=pos.get(p);assert(!del.has(a));D[a]=0;for(let v=a;v<D.length;v++)if(D[v]<5&&!del.has(v))for(let[q,c]of A[v])if(!del.has(q))D[q]=Math.min(D[q],D[v]+c,5);return exit.map(q=>D[pos.get(q)]);});}
 let init=distances([]),active=init.map((row,i)=>row.map((v,j)=>v<5&&S.pairs.some(([u,w])=>S.f(u,entr[i])+v+S.g(exit[j],w)===S.d(u,w))?v:-1));
 function test(X){
 let del=new Set(X.map(p=>pos.get(p)));
 for(let i=0;i<entr.length;i++){let row=active[i];if(!row.some(v=>v>=0))continue;let D=Array(slab.length).fill(5),a=pos.get(entr[i]);assert(!del.has(a));D[a]=0;
  for(let v=a;v<D.length;v++)if(D[v]<5&&!del.has(v))for(let[q,c]of A[v])if(!del.has(q))D[q]=Math.min(D[q],D[v]+c,5);
  for(let j=0;j<exit.length;j++)if(row[j]>=0&&D[pos.get(exit[j])]<=row[j])return false;
 }
 return true;
}
 return{rows,entr,exit,active,init,test,distances,A,pos,slab};
}
function direct(F,S,X){
 let del=new Set([...S.B,...X]),D=F.D;
 for(let u of S.sources){if(del.has(u))continue;let seen=Array(F.n).fill(false);seen[u]=true;
  let adj=F.tight.get(u);for(let p=u;p<F.n;p++)if(seen[p])for(let q of adj[p])if(!del.has(q))seen[q]=true;
  if(S.pairs.some(([r,w])=>r===u&&seen[w]))return false;
 }
 return true;
}
function collapse(F,S,T){
 let rows=S.rows,W=rows[0].groups.length,group=rows[0].groups[0].length;assert(rows.every(R=>R.groups.length===W&&R.groups.every(q=>q.length===group)));
 for(let h=0;h<rows.length;h++)for(let i=0;i<W;i++)for(let j=h;j<rows.length;j++)for(let t=0;t<W;t++){
  let Q=rows[h].groups[i],R=rows[j].groups[t],x=F.adj[Q[0]].includes(R[0]);assert(Q.every(p=>R.every(q=>F.adj[p].includes(q)===x)));
 }
 let active=Array.from({length:W},(_,i)=>Array.from({length:W},(_,j)=>{let a=T.active[i*group][j*group];for(let p=0;p<group;p++)for(let q=0;q<group;q++)assert(T.active[i*group+p][j*group+q]===a);return a;}));
 return{W,group,active};
}
function macroSweep(F,S,T,budget=9){
 let M=collapse(F,S,T),rows=S.rows,W=M.W,g=M.group,active=M.active,states=new Map([["",{hist:[],cost:0,cut:[]}]]),peak=1,visited=0,nr=rows.length;
 let incoming=Array.from({length:nr},(_,i)=>Array.from({length:W},(_,t)=>{let arr=[];for(let j=Math.max(0,i-5);j<i;j++)for(let s=0;s<W;s++)if(F.adj[rows[j].groups[s][0]].includes(rows[i].groups[t][0]))arr.push([j-i,s,i-j-1]);return arr;}));
 for(let i=0;i<nr;i++){
  let next=new Map(),masks=i>=5&&i<nr-5?Array.from({length:1<<W},(_,j)=>j):[0];
  for(let V of states.values())for(let m of masks){
   let weight=0;for(let j=0;j<W;j++)if(m>>j&1)weight+=g;
   let cost=V.cost+weight;if(cost>budget)continue;
   let R=Array.from({length:W},(_,t)=>Array.from({length:W},(_,s)=>{
    if(m>>t&1)return 5;if(i===0)return s===t?0:5;let b=5;
    for(let[k,j,c]of incoming[i][t])b=Math.min(b,V.hist[V.hist.length+k][j][s]+c);
    return b;
   }));
   if(i===nr-1&&active.some((row,s)=>row.some((v,t)=>R[t][s]<=v)))continue;
   let hist=[...V.hist,R].slice(-5),key=hist.flat(2).join(""),cut=V.cut.concat(rows[i].groups.flatMap((Q,t)=>m>>t&1?Q:[])),old=next.get(key);
   if(!old||cost<old.cost)next.set(key,{hist,cost,cut});visited++;
  }
  states=next;peak=Math.max(peak,states.size);
 }
 let best=[...states.values()].reduce((a,b)=>!a||b.cost<a.cost?b:a,null);
 if(best)assert(T.test(best.cut)&&direct(F,S,best.cut));
 return{cost:best?.cost??null,cut:best?.cut??[],peak,visited,W,group:g,active};
}
let rseed=0x7be119;function rand(m){rseed^=rseed<<13;rseed^=rseed>>>17;rseed^=rseed<<5;rseed>>>=0;return rseed%m;}
function cutCheck(F,outer,randomN){
 let S=afterOuter(F,outer),T=transfer(F,S,true),N=transfer(F,S,false),M=collapse(F,S,T),eligible=S.rows.slice(5,-5).flatMap(R=>R.groups),allPoints=eligible.flat(),stats={trials:0,good:0,macro:0,macroGood:0};
 assert(eligible.length>0);
 function run(X,macro=false){
  let yes=direct(F,S,X),s=T.test(X),n=N.test(X);assert(yes===s&&s===n,"actual transfer mismatch "+JSON.stringify({kind:F.kind,b:F.b,outer,X,yes,s,n}));stats.trials++;stats.good+=+yes;if(macro){stats.macro++;stats.macroGood+=+yes;}
  return yes;
 }
 let exact=Infinity;
 function rec(i,X){
  if(run(X,true))exact=Math.min(exact,X.length);if(X.length+M.group>9)return;
  for(let j=i;j<eligible.length;j++)rec(j+1,X.concat(eligible[j]));
 }rec(0,[]);
 for(let k=0;k<randomN;k++){let X=[],w=rand(Math.min(10,allPoints.length+1));for(let j=0;j<w;j++){let p=allPoints[rand(allPoints.length)];if(!X.includes(p))X.push(p);}run(X);}
 let sweep=macroSweep(F,S,T,9);assert((Number.isFinite(exact)?exact:null)===sweep.cost);
 let activeTypes=Array.from({length:6},(_,t)=>S.pairs.some(([u,w])=>S.f(u,S.rows[0].groups.flat()[t])+S.g(S.rows[0].groups.flat()[t],w)===S.d(u,w))).filter(Boolean).length;
 if(sweep.cost!==null){let P=F.P.filter((p,j)=>!outer.includes(j)&&!sweep.cut.includes(j)),D=compute(P,F.l,F.h,F.b-1);assert(D.C<=F.b+1&&D.rr[2]<=F.b-1);}
 return{outer:outer.map(p=>F.Q.meta[p]),sources:S.sources.length,targets:S.targets.length,pairs:S.pairs.length,rows:S.rows.length,activeTypes,active:T.active.flat().filter(v=>v>=0).length,nonstationary:N.active.flat().filter(v=>v>=0).length,stats,centerOpt:sweep.cost,global:sweep.cost===null?null:outer.length+sweep.cost,cut:sweep.cut.map(p=>F.Q.meta[p]),peak:sweep.peak,visited:sweep.visited};
}

function componentMatch(F,E){
 let S=afterOuter(F,E),R=S.rows,V=new Map(),D=F.D;
 for(let row of R)for(let [t,p]of row.groups.flat().entries())V.set(p,t);
 let graph=Array.from({length:6},(_,i)=>Array.from({length:6},(_,j)=>i===j)),edges=[];
 for(let[p,s]of V)for(let q of F.adj[p])if(V.has(q)&&!S.B.has(q)&&S.pairs.some(([u,w])=>S.H[u][p]>=0&&S.H[q][w]>=0&&S.H[u][p]+1+S.H[q][w]===D.H[u][w])){let t=V.get(q),c=D.beta[p]-D.beta[q]-1;graph[s][t]=true;edges.push({s,t,c});}
 for(let k=0;k<6;k++)for(let i=0;i<6;i++)for(let j=0;j<6;j++)graph[i][j]||=graph[i][k]&&graph[k][j];
 let components=[],seen=new Set();for(let i=0;i<6;i++)if(!seen.has(i)){let C=Array.from({length:6},(_,j)=>j).filter(j=>graph[i][j]&&graph[j][i]);C.forEach(x=>seen.add(x));components.push(C);}
 let out=[];
 for(let C of components){
  let pairs=S.pairs.filter(([u,w])=>C.some(t=>S.f(u,R[0].groups.flat()[t])+S.g(R[0].groups.flat()[t],w)===S.d(u,w))),adj=new Map();
  for(let[u,w]of pairs){if(!adj.has(u))adj.set(u,new Set());adj.get(u).add(w);}
  let M=new Map();function aug(u,Q){for(let w of adj.get(u)){if(Q.has(w))continue;Q.add(w);if(!M.has(w)||aug(M.get(w),Q)){M.set(w,u);return true;}}return false;}
  for(let u of adj.keys())aug(u,new Set());
  let positive=edges.some(e=>e.c>0&&C.includes(e.s)&&C.includes(e.t));out.push({C,positive,pairs:pairs.length,roots:adj.size,targets:new Set(pairs.map(p=>p[1])).size,match:M.size});
 }
 return{kind:F.kind,b:F.b,outer:E.map(p=>F.Q.meta[p]),slab:R.length,components:out};
}
function packet(){
 let out=[];for(let b of[16,20]){
  let Q=phaseStock(b),F=setup(Q,"phase",Q.b),id=s=>Q.meta.indexOf(s);
  for(let E of[[],[id("X:0")],[id("XA:0")],[id("X:0"),id("XA:0")]])out.push(componentMatch(F,E));
  let H=hybrid(b),G=setup(H,"hybrid",b);out.push(componentMatch(G,[]));
  let W=construct(b,"equality"),I=setup(W,"equality",b);out.push(componentMatch(I,[]));
 }
 return out;
}

function inducedEvents(F,keep){let inv=new Map(keep.map((v,j)=>[v,j])),E=F.ev.E.filter(({i,j})=>inv.has(i)&&inv.has(j)).map(q=>({...q,i:inv.get(q.i),j:inv.get(q.j)})),S=Array.from({length:6},(_,s)=>E.filter(q=>q.s===s%3).map(q=>s<3?[q.i,q.j]:[q.j,q.i]));return{E,S};}
function updated(F,E){
 let gone=new Set(E),keep=Array.from({length:F.n},(_,i)=>i).filter(i=>!gone.has(i)),P=keep.map(p=>F.P[p]),ev=inducedEvents(F,keep),D=compute(P,F.l,F.h,F.b,ev),EE=ev.E,n=P.length;
 const mk=()=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?[i]:null));
 let U=mk(),LM=mk(),MC=mk();
 function relax(M,i,j){for(let u=0;u<=i;u++)if(M[u][i]&&(M[u][j]?.length||0)<M[u][i].length+1)M[u][j]=M[u][i].concat(j);}
 for(let{i,j}of EE)relax(U,i,j);for(let{i,j,s}of EE.slice().reverse()){if(s<2)relax(LM,i,j);if(s===1)relax(MC,i,j);}
 let L=Array(n).fill(-1);for(let{i,j,s}of EE)if(s===0)L[i]=j;
 let M=new Set(),pairs=[],marks=[];
 for(let[u,w,k]of D.pairs){
  let v=keep[u],q=keep[w];assert(F.D.pairs.some(([a,b,c])=>a===v&&b===q&&c===k));assert(D.H[u][w]===F.D.H[v][q]);
  let W=[];
  if(k==="max"){let z=Array.from({length:n-w},(_,j)=>w+j).find(z=>U[u][z]&&LM[w][z]&&D.H[u][w]+U[u][z].length+LM[w][z].length-2===F.b+2);assert(z!==undefined);W=[...U[u][z],...LM[w][z]];}
  else{let a=MC[w].filter(Boolean).reduce((x,y)=>x.length>=y.length?x:y);assert(D.H[u][w]+a.length-1+(L[u]>=0?1:0)===F.b);W=[...a,...(L[u]>=0?[L[u]]:[])];}
  let A=[...new Set(W.map(p=>keep[p]).filter(p=>p!==v&&p!==q))];assert(A.length<=(k==="max"?5:3));A.forEach(p=>M.add(p));pairs.push([v,q,k]);marks.push([v,q,k,A]);
 }
 // old H-only conservative pair set; retain only same original H length
 let S=afterOuter(F,E),sources=[...new Set(pairs.map(p=>p[0]))],targets=[...new Set(pairs.map(p=>p[1]))],removed=S.pairs.filter(p=>!pairs.some(q=>String(p)===String(q))),runs=[];
 for(let row of F.rows){
  if(row.groups.flat().some(p=>M.has(p)||gone.has(p)||sources.includes(p)||targets.includes(p))){runs.push({key:null,rows:[]});continue;}
  // joint profiles of OLD and new pair set, to compare both stationary transfers soundly
  let key=JSON.stringify(row.groups.flat().map(p=>[...S.sources.map(u=>S.f(u,p)),...S.targets.map(w=>S.g(p,w))]));
  if(!runs.length||runs.at(-1).key!==key)runs.push({key,rows:[]});runs.at(-1).rows.push(row);
 }
 let rows=runs.reduce((a,b)=>a.rows.length>=b.rows.length?a:b,{rows:[]}).rows;
 return{D,M,marks,removed,S:{...S,rows},A:{...S,pairs,sources,targets,rows}};
}
function checkReward(kind,m,E_names,N0){
 let Q=kind==="phase"?phaseStock(m):kind==="hybrid"?hybrid(m):construct(m,"equality"),F=setup(Q,kind,kind==="phase"?Q.b:m),id=n=>Q.meta.indexOf(n),E=E_names.map(id);assert(E.every(p=>p>=0));let {D,M,marks,removed,S,A}=updated(F,E),rows=A.rows;assert(rows.length>=11,"not enough rows "+rows.length);
 let T=transfer(F,A,true),N=transfer(F,A,false),O=transfer(F,S,true),group=rows[Math.floor(rows.length/2)].groups,all=rows.slice(5,-5).flatMap(row=>row.groups.flat());
 const CUT=[[],...group,group.flat(),...group.flat().map(p=>[p])];
 for(let j=0;j<N0;j++){let X=[],k=rand(Math.min(8,all.length+1));for(let v=0;v<k;v++){let p=all[rand(all.length)];if(!X.includes(p))X.push(p);}CUT.push(X);}
 let stats={checks:0,truth:0,old:0,newOnly:0},strict=[];
 for(let X of CUT){assert(X.every(p=>!M.has(p)));let save=new Set([...E,...X]),keep=Array.from({length:F.n},(_,j)=>j).filter(j=>!save.has(j)),PP=keep.map(j=>F.P[j]),D2=compute(PP,F.l,F.h,F.b-1,inducedEvents(F,keep)),truth=D2.rr[2]<=F.b-1&&D2.C<=F.b+1,y=direct(F,A,X),z=T.test(X),n=N.test(X),o=O.test(X);
  assert(truth===y&&y===z&&z===n&&o===direct(F,S,X));assert(!o||truth);stats.checks++;stats.truth+=+truth;stats.old+=+o;stats.newOnly+=+(truth&&!o);if(truth&&!o)strict.push(X.map(p=>Q.meta[p]));
 }
 if(kind==="phase"&&E_names.includes("X:0")&&(E_names.includes("XA:1")||E_names.includes("XA:2"))){assert(removed.some(([u,w,k])=>Q.meta[u]==="XA:0"&&k==="max"));assert(strict.some(X=>X.length===3&&X.every(v=>v.startsWith("B"))));}
 return{kind,m,b:F.b,n:F.n,outer:E_names,oldPairs:S.pairs.length,newPairs:A.pairs.length,removed:removed.map(([u,w,k])=>[Q.meta[u],Q.meta[w],k]),marks:M.size,witnesses:marks.length,rows:rows.length,stats,strict};
}
function packetReward(mode){
 let out=[],M0=mode==="small"?[16]:[16,20];
 for(let m of M0){for(let names of [["X:0","XA:1"],["X:0","XA:2"],["A"+m+":0"],["B0:2"]])out.push(checkReward("phase",m,names,mode==="small"?0:3));}
 // Hybrid equality: deleting p removes shared Rank L-out markers of V roots, with H prefixes unchanged.
 for(let n of M0)out.push(checkReward("hybrid",n,["p"],0));
 return{mode,out,totals:out.reduce((s,v)=>({stocks:s.stocks+1,checks:s.checks+v.stats.checks,newOnly:s.newOnly+v.stats.newOnly,removed:s.removed+v.removed.length}),{stocks:0,checks:0,newOnly:0,removed:0})};
}

function rewardCover(F,obligations,allowed,K){
 const AL=new Set(allowed),E=F.ev.E,rev=E.slice().reverse(),n=F.n,original=F.D,byKey=new Map();let evals=0,nodes=0,pruned=0;
 function live(X){
  let key=X.slice().sort((a,b)=>a-b).join(",");if(byKey.has(key))return byKey.get(key);evals++;let gone=new Set(X),U=new Map(),C=new Map(),M=new Map(),L=new Map();
  function path(s,K){
   let cache=K==="U"?U:K==="C"?C:M;if(cache.has(s))return cache.get(s);let P=Array(n).fill(null);P[s]=[s];
   for(let{i,j,s:k}of K==="U"?E:rev)if(!gone.has(i)&&!gone.has(j)&&P[i]&&(K==="U"||K==="C"&&k<2||K==="M"&&k===1)&&(!P[j]||P[i].length>=P[j].length))P[j]=P[i].concat(j);
   cache.set(s,P);return P;
  }
  function low(u){if(!L.has(u))L.set(u,E.find(q=>q.i===u&&q.s===0&&!gone.has(q.j))?.j??-1);return L.get(u);}
  let W=[],killed=0;
  for(let[u,w,k]of obligations){
   if(gone.has(u)||gone.has(w)){killed++;continue;}
   let h=original.H[u][w],Q=null;
   if(k==="max"){let A=path(u,"U"),B=path(w,"C"),r=F.b+2-h;for(let z=w;z<n;z++)if(A[z]&&B[z]&&A[z].length+B[z].length-2===r){Q=[u,w,...A[z],...B[z]];break;}}
   else{let A=path(w,"M").filter(Boolean).reduce((a,b)=>a.length>=b.length?a:b),r=F.b-h,l=low(u);if(A.length-1+(l>=0?1:0)===r)Q=[u,w,...A,...(l>=0?[l]:[])];}
   if(!Q){killed++;continue;}
   Q=[...new Set(Q)];assert(Q.length<=(k==="max"?7:5)&&Q.every(v=>!gone.has(v)));W.push(Q.filter(p=>AL.has(p)));
  }
  let seen=new Set(),R=[];for(let q of W){q=q.slice().sort((a,b)=>a-b);let k=q.join(",");if(!seen.has(k)){seen.add(k);R.push(q);}}
  R.sort((a,b)=>a.length-b.length);let res={W:R,killed};byKey.set(key,res);return res;
 }
 function dfs(X,k,dead){
   nodes++;let key=X.slice().sort((a,b)=>a-b).join(",");if(dead.has(key)){pruned++;return null;}
   let V=live(X);if(!V.W.length)return X;
   if(X.length===k||V.W[0].length===0){dead.add(key);return null;}
   let used=new Set(),lb=0;for(let q of V.W)if(q.every(v=>!used.has(v))){lb++;q.forEach(v=>used.add(v));}
   if(X.length+lb>k){pruned++;dead.add(key);return null;}
   let q=V.W[0].slice().sort((a,b)=>V.W.filter(q=>q.includes(b)).length-V.W.filter(q=>q.includes(a)).length);
   for(let p of q){let R=dfs(X.concat(p),k,dead);if(R)return R;}
   dead.add(key);return null;
 }
 let R=null,trials=[];for(let k=0;k<=K;k++){let n0=nodes,e0=evals;R=dfs([],k,new Set());trials.push({k,nodes:nodes-n0,evals:evals-e0});if(R!==null)break;}
 if(R!==null)assert(live(R).W.length===0);
 return{cut:R,cost:R?.length??null,nodes,evals,pruned,trials};
}
function coverPacket(mode){
 let out=[],cases=mode==="small"?[8]:[8,12,16];
 for(let n of cases)for(let kind of["phase","hybrid","equality"]){let Q=kind==="phase"?phaseStock(n):kind==="hybrid"?hybrid(n):construct(n,"equality"),F=setup(Q,kind,kind==="phase"?Q.b:n),V=new Set(F.rows.flatMap(q=>q.groups.flat())),allowed=Array.from({length:F.n},(_,j)=>j).filter(j=>!V.has(j)),R=rewardCover(F,F.D.pairs,allowed,6);
  if(R.cut!==null){let G=new Set(R.cut),keep=Array.from({length:F.n},(_,j)=>j).filter(j=>!G.has(j)),D2=compute(keep.map(j=>F.P[j]),F.l,F.h,F.b-1,inducedEvents(F,keep));assert(D2.C<=F.b+1&&D2.rr[2]<=F.b-1);}
  out.push({kind,n,b:F.b,points:F.n,pairs:F.D.pairs.length,allowed:allowed.length,roots:F.D.sources.length,targets:F.D.targets.length,...R,cut:R.cut?.map(p=>Q.meta[p])??null});
 }return{mode,out};
}

function strictProduct(m){
 let blocks=[[[0,0],[1,100],[2,150]].map(p=>p.map(BigInt))],V=[[0,0],[1,0],[2,1],[4,-10],[5,-10],[6,-11]];
 for(let i=1;i<=m;i++)blocks.push(V.map(([x,y])=>[1000n*BigInt(x),BigInt(y-50*x)]));
 blocks.push([[0,0],[1,10],[2,9],[3,-1]].map(p=>p.map(BigInt)));
 let P=[],meta=[],K=BigInt(10*(m+2)),D=10n**12n;
 for(let i=0;i<blocks.length;i++){let I=BigInt(i),x=D*K*I,y=D*(25n*K*I-I*I),tag=i===0?"R":i===m+1?"T":"B"+i;for(let j=0;j<blocks[i].length;j++){P.push([blocks[i][j][0]+x,blocks[i][j][1]+y]);meta.push(tag+":"+j);}}
 return{P,meta,L:[1n,-5n],H:[1n,0n],b:m+5,productM:m};
}
function fullSetup(Q,kind,b){
 let P=Q.P.map(p=>p.map(BigInt)),l=(Q.l||Q.L).map(BigInt),h=(Q.h||Q.H).map(BigInt),ev=events(P,l,h),D=compute(P,l,h,b,ev),n=P.length,groups=[];
 if(kind==="Rdiff0"){
  groups.push(Q.meta.map((v,i)=>v.startsWith("R:")?i:-1).filter(i=>i>=0));
  for(let j=1;j<=Q.productM;j++)groups.push(Q.meta.map((v,i)=>v.startsWith("B"+j+":")?i:-1).filter(i=>i>=0));
  groups.push(Q.meta.map((v,i)=>v.startsWith("T:")?i:-1).filter(i=>i>=0));
 }else{
  groups.push(Q.meta.map((v,i)=>v.startsWith("U")||v.startsWith("V")||v==="p"?i:-1).filter(i=>i>=0));
  for(let j=1;j<=b-4;j++)groups.push(Q.meta.map((v,i)=>v.startsWith("C"+j+":")?i:-1).filter(i=>i>=0));
  groups.push(Q.meta.map((v,i)=>v.startsWith(kind==="hybrid"?"T":"C"+(b-3)+":")?i:-1).filter(i=>i>=0));
 }
 let G=new Map();groups.forEach((r,j)=>r.forEach(p=>G.set(p,j)));assert(groups.flat().length===n&&groups.every(g=>g.length>0)&&String(groups.flat())===String(Array.from({length:n},(_,i)=>i)));
 for(let{i,j,s}of ev.E)if(G.get(i)!==G.get(j))assert(s===2);else if(G.get(i)>0&&G.get(i)<groups.length-1)assert(s!==2);
 return{Q,P,l,h,b,ev,D,n,groups};
}
function local(F,I,side){
 let P=I.map(j=>F.P[j]),ev=inducedEvents(F,I),D=compute(P,F.l,F.h,F.b,ev),n=P.length,E=ev.E;
 function path(u,k,gone){
  let A=Array(n).fill(null);A[u]=[u];
  for(let{i,j,s}of (k==="cup"?E:E.slice().reverse()))if(!gone.has(i)&&!gone.has(j)&&A[i]&&(k==="M"?s===1:s<2)&&(!A[j]||A[i].length>=A[j].length))A[j]=A[i].concat(j);
  return A.filter(Boolean).reduce((x,y)=>x.length>=y.length?x:y);
 }
 let h=side==="R"?D.H.map(r=>Math.max(...r)):Array.from({length:n},(_,j)=>Math.max(...D.H.map(r=>r[j]))),rank=[],poly=[];
 for(let u=0;u<n;u++){rank.push(side==="R"?D.Lout[u]:path(u,"M",new Set()).length-1);poly.push(path(u,side==="R"?"cup":"LM",new Set()).length-1);}
 let S=Math.max(...h.map((v,i)=>v+rank[i])),P0=Math.max(...h.map((v,i)=>v+poly[i])),A=rank.map((v,i)=>v+h[i]===S?i:-1).filter(j=>j>=0),B=poly.map((v,i)=>v+h[i]===P0?i:-1).filter(j=>j>=0);
 function cover(useR,useP){
  let roots=[...(useR?A.map(u=>[u,"r"]):[]),...(useP?B.map(u=>[u,"p"]):[])],nodes=0;
  function witness(u,k,gone){
   if(gone.has(u))return null;
   if(side==="R"&&k==="r"){
    if(rank[u]===0)return[u];let j=E.find(q=>q.i===u&&q.s===0&&!gone.has(q.j))?.j;return j===undefined?null:[u,j];
   }
   let W=path(u,k==="r"?"M":side==="R"?"cup":"LM",gone),value=(k==="r"?rank:poly)[u];return W.length-1===value?W:null;
  }
  function search(X,k,D0){nodes++;let key=X.slice().sort((a,b)=>a-b).join(",");if(D0.has(key))return null;let g=new Set(X),W=roots.map(([u,k])=>witness(u,k,g)).filter(Boolean);if(!W.length)return X;if(X.length===k){D0.add(key);return null;}
   W.sort((a,b)=>a.length-b.length);for(let p of W[0]){let r=search(X.concat(p),k,D0);if(r!==null)return r;}D0.add(key);return null;
  }
  for(let k=0;k<=6;k++){let X=search([],k,new Set());if(X!==null)return{cost:X.length,cut:X.map(j=>I[j]),nodes};}return{cost:null,cut:null,nodes};
 }
 return{S,P:P0,rank:A.map(j=>I[j]),poly:B.map(j=>I[j]),r:cover(true,false),p:cover(false,true),both:cover(true,true)};
}
function productOne(kind,b){
 let Q=kind==="Rdiff0"?strictProduct(b):kind==="hybrid"?hybrid(b):construct(b,"equality"),F=fullSetup(Q,kind,kind==="Rdiff0"?Q.b:b),m=F.groups.length-2,R=local(F,F.groups[0],"R"),T=local(F,F.groups.at(-1),"T"),D=F.D;
 assert(F.b===m+1+R.S+T.S&&D.C===m+2+R.P+T.P&&D.C===F.b+2);
 assert(D.rr.every((v,i)=>v<=[3,3,F.b,1,1,2][i])&&D.rr[2]===F.b);
 let pairs=[];for(let u of R.rank)for(let w of T.rank)pairs.push([u,w,"rank"]);for(let u of R.poly)for(let w of T.poly)pairs.push([u,w,"max"]);
 const normalize=A=>A.map(q=>q.join(",")).sort().join(";");assert(normalize(pairs)===normalize(D.pairs));
 let opts=[R.both.cost,T.both.cost,R.r.cost+T.p.cost,R.p.cost+T.r.cost],G=rewardCover(F,D.pairs,Array.from({length:F.n},(_,i)=>i),6);assert(G.cost===Math.min(...opts));
 return{kind,b:F.b,m,n:F.n,scores:[R.S,R.P,T.S,T.P],roots:[R.rank.length,R.poly.length],targets:[T.rank.length,T.poly.length],pairs:pairs.length,localCosts:[R.r.cost,R.p.cost,R.both.cost,T.r.cost,T.p.cost,T.both.cost],opts,global:G.cost,globalNodes:G.nodes,localNodes:[R.r.nodes,R.p.nodes,R.both.nodes,T.r.nodes,T.p.nodes,T.both.nodes].reduce((s,x)=>s+x,0)};
}
function productPacket(mode){let out=[];for(let b of mode==="small"?[6,8]:[6,8,12,16])for(let kind of["hybrid","equality","Rdiff0"])out.push(productOne(kind,b));return{mode,out};}

const dot=(a,b)=>a[0]*b[0]+a[1]*b[1];function rays(K){let U=[];for(let s=0;s<K;s++)U.push([BigInt(K-2*s),1n]);return U.concat(U.map(u=>u.map(x=>-x)));}
function canonicalLarge(b,shuffle=true){
 let A=3,a=3,d=2,K=b+2,s0=(K-A)&1,dl=A+a-2,dr=A+b-2,sL=(s0+dl)%(2*K),sR=(s0-dr+2*K)%(2*K),I=[s0,sL,sR],R=[A,a,b],C=[];
 for(let s=0;s<2*K;s++)C.push(Array.from({length:K},(_,i)=>Number((i>=s%K)!==(s>=K))));
 const dist=(v,w)=>v.reduce((z,x,i)=>z+Number(x!==w[i]),0),W=[];
 function rec(pos,rem,w){if(!rem){if(w.reduce((a,b)=>a+b,0)%2===0&&I.every((i,j)=>dist(w,C[i])<=R[j]))W.push(w.slice());return;}for(let j=pos;j<=K-rem;j++){w[j]^=1;rec(j+1,rem-1,w);w[j]^=1;}}
 for(let t=0;t<=A;t++)rec(0,t,C[s0].slice());assert(W.length===6*b-5);
 let U=rays(K),X=W.map(w=>Array.from({length:K},(_,i)=>(dist(w,C[i])+i-K)/2)),T=[];
 for(let s=0;s<K;s++){let lo=Math.min(...X.map(x=>x[s])),hi=Math.max(...X.map(x=>x[s])),m=hi-lo;for(let k=1;k<=m;k++)T.push({s,j:lo+k,v:U[s].map((u,t)=>BigInt(m+1-k)*u+BigInt(k)*U[s+1][t])});}
 if(shuffle)for(let i=T.length-1;i>0;i--){let j=rand(i+1);[T[i],T[j]]=[T[j],T[i]];}let H=T.flatMap(t=>t.v).concat(U.flat()).map(x=>x<0n?-x:x).reduce((a,b)=>a>b?a:b)+1n,B=10n*H*H;
 let p=1n;for(let t of T){t.w=t.v.map(x=>p*x);p*=B;}
 let P=X.map(x=>{let p=[0n,0n];for(let t of T)if(x[t.s]>=t.j)p=p.map((q,j)=>q+t.w[j]);return p;});
 let u0=U[s0],B0=P.map(p=>[cross(p,u0),dot(p,u0)]).sort((a,b)=>a[0]<b[0]?-1:1),uL=[cross(U[sL],u0),dot(U[sL],u0)],uR=[cross(U[sR],u0),dot(U[sR],u0)];if(uL[0]>0n){[uL,uR]=[uR,uL];[a,b]=[b,a]}
 let l=uR,h=uL.map(x=>-x);return{A,a,b,K,d,original:B0.length,P:B0.map(p=>p.map(String)),l:l.map(String),h:h.map(String)};
}

function general(Q){let P=Q.P.map(p=>p.map(BigInt)),l=Q.l.map(BigInt),h=Q.h.map(BigInt),b=Q.b,ev=events(P,l,h),D=compute(P,l,h,b,ev);return{Q,P,l,h,b,ev,D,n:P.length};}
function terminalSearch(N){
 let stats={stocks:0,modules:0,cost:{},byScore:{},maxRoots:0,maxN:0,nodes:0},bad=null,heavy=null;
 for(let k=0;k<N;k++){
  let b=4+rand(9),Q=canonicalLarge(b,true);if(Q.b!==b)continue;let F=general(Q);stats.stocks++;
  // original alpha <=2 ensures external-H compatible; delete some old prefixes and random points.
  let A=Array.from({length:F.n},(_,i)=>i).filter(i=>F.D.alpha[i]<=2);
  let cut=rand(Math.max(1,Math.floor(A.length/2))),I=A.slice(cut).filter(i=>rand(100)<(k%3===0?100:k%3===1?90:75));
  if(I.length<7)continue;
  let R=local(F,I,"T");if(R.S<2||R.P-R.S>1)continue;
  stats.modules++;stats.cost[R.both.cost??"fail"]=(stats.cost[R.both.cost??"fail"]||0)+1;let key=R.S+":"+R.P;stats.byScore[key]=(stats.byScore[key]||0)+1;stats.maxRoots=Math.max(stats.maxRoots,R.rank.length+R.poly.length);stats.maxN=Math.max(stats.maxN,I.length);stats.nodes+=R.both.nodes;
  let q={b,points:I.length,S:R.S,P:R.P,rank:R.rank.length,poly:R.poly.length,costs:[R.r.cost,R.p.cost,R.both.cost],cut:R.both.cut,nodes:R.both.nodes};
  if(!heavy||q.rank+q.poly>heavy.rank+heavy.poly)heavy=q;
  if(R.both.cost===null){bad={Q,I,q};break;}
 }
 return{stats,bad,heavy};
}

function tails(F,I){
 let P=I.map(j=>F.P[j]),ev=inducedEvents(F,I),D=compute(P,F.l,F.h,F.b,ev),n=P.length,q=D.H[0].map((_,j)=>Math.max(...D.H.map(r=>r[j]))),LM=D.LM.map(r=>Math.max(...r)),M=D.MC.map(r=>Math.max(...r)),p=Math.max(...q.map((v,i)=>v+LM[i])),s=Math.max(...q.map((v,i)=>v+M[i])),T=Array.from({length:n},()=>Array(n).fill(-1));for(let{i,j,s}of ev.E)T[i][j]=s;
 assert(Math.max(...LM)<=2);
 let W={max:[],rank:[]};
 for(let kind of["max","rank"])for(let u=0;u<n;u++){
  let target=kind==="max"?p:s,L=kind==="max"?LM[u]:M[u],good=(a,b)=>kind==="max"?T[a][b]>=0&&T[a][b]<2:T[a][b]===1;
  if(q[u]+L!==target)continue;
  if(!L){W[kind].push([u]);continue;}
  if(L===1){for(let v=u+1;v<n;v++)if(good(u,v))W[kind].push([u,v]);continue;}
  assert(L===2);
  for(let v=u+1;v<n;v++)if(good(u,v))for(let z=v+1;z<n;z++)if(good(v,z)&&cmpSlope(sub(P[v],P[u]),sub(P[z],P[v]))>0)W[kind].push([u,v,z]);
 }
 assert(W.max.length>0&&W.rank.length>0);
 return{P,ev,D,q,LM,M,p,s,W,I};
}
function minTrans(F,K=6){
 let V=F.map(e=>[...new Set(e)]);function rec(S,k){let r=V.find(e=>!e.some(v=>S.has(v)));if(!r)return true;if(!k)return false;for(let v of r){S.add(v);if(rec(S,k-1))return true;S.delete(v);}return false;}
 for(let k=0;k<=K;k++)if(rec(new Set(),k))return k;return K+1;
}
function compressionCheck(F,I){
 let A=tails(F,I);if(A.p-A.s>1||A.s<1)return null;let cut=A.p-(A.p===A.s?2:3);if(cut<0)cut=0;
 let selected=[];for(let k of["max","rank"]){let count=1+rand(Math.min(4,A.W[k].length));for(let j=0;j<count;j++){let W=A.W[k][rand(A.W[k].length)];selected.push({k,W});}}
 let keepLow=new Set();for(let z of selected)for(let v of z.W.slice(1))if(A.q[v]<cut)keepLow.add(A.q[v]);assert(selected.every(z=>A.q[z.W[0]]>=cut));
 let removed=Array.from({length:cut},(_,j)=>j).filter(j=>!keepLow.has(j)),V=Array.from({length:I.length},(_,j)=>j).filter(j=>A.q[j]>=cut||keepLow.has(A.q[j])),B=tails(F,V.map(j=>I[j])),idx=new Map(V.map((v,j)=>[v,j]));
 assert(B.p===A.p-removed.length&&B.s===A.s-removed.length);
 for(let j=0;j<V.length;j++)assert(B.q[j]===A.q[V[j]]-removed.filter(t=>t<A.q[V[j]]).length);
 for(let z of selected){let w=z.W.map(v=>idx.get(v));assert(w.every(v=>v!==undefined)&&B.W[z.k].some(v=>String(v)===String(w)));}
 let trans=minTrans(selected.map(z=>z.W)),trans2=minTrans(selected.map(z=>z.W.map(v=>idx.get(v))));assert(trans===trans2);
 // Extra arbitrary full H-rank-row deletion: independent exact compression identity.
 let all=[...new Set(A.q)],Del=new Set(all.filter(q=>rand(3)===0)),V2=Array.from({length:I.length},(_,j)=>j).filter(j=>!Del.has(A.q[j])),rankChecks=V.length;
 if(V2.length){let B2=tails(F,V2.map(j=>I[j]));for(let j=0;j<V2.length;j++)assert(B2.q[j]===A.q[V2[j]]-[...Del].filter(t=>t<A.q[V2[j]]).length);rankChecks+=V2.length;}
 return{oldP:A.p,newP:B.p,oldS:A.s,newS:B.s,oldN:I.length,newN:V.length,removed:removed.length,selected:selected.length,trans,rankChecks};
}
function compressionPacket(mode){
 let out=[],N=mode==="small"?30:180;
 for(let j=0;j<N;j++){let b=4+rand(11),Q=canonicalLarge(b,true);if(Q.b!==b)continue;let F=general(Q),A=Array.from({length:F.n},(_,i)=>i).filter(i=>F.D.alpha[i]<=2),cut=rand(Math.max(1,Math.floor(A.length/3))),I=A.slice(cut).filter(i=>rand(100)<90);if(I.length<3)continue;let R=compressionCheck(F,I);if(R)out.push(R);}
 // Independent rank-3 minimal-critical set-pair/padding fixtures (abstract only).
 let K8=[];for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)K8.push([i,j]);let disj=Array.from({length:7},(_,i)=>[3*i,3*i+1,3*i+2]),fixtures=[];
 for(let [name,F]of [["K8 edges",K8],["seven disjoint triples",disj]]){
  assert(minTrans(F)===7&&F.every((e,j)=>minTrans(F.filter((x,i)=>i!==j))===6));
  let next=1+Math.max(...F.flat()),P=F.map(e=>{let r=e.slice();while(r.length<3)r.push(next++);return r;});assert(minTrans(P)===7&&P.every((e,j)=>minTrans(P.filter((x,i)=>i!==j))===6));fixtures.push({name,edges:F.length,real:new Set(F.flat()).size,padded:new Set(P.flat()).size});
 }
 return{mode,totals:out.reduce((s,v)=>({stocks:s.stocks+1,oldN:s.oldN+v.oldN,newN:s.newN+v.newN,removed:s.removed+v.removed,selected:s.selected+v.selected,rankChecks:s.rankChecks+v.rankChecks,maxOldP:Math.max(s.maxOldP,v.oldP),minNewP:Math.min(s.minNewP,v.newP)}),{stocks:0,oldN:0,newN:0,removed:0,selected:0,rankChecks:0,maxOldP:0,minNewP:999}),out,fixtures};
}
if(typeof process!=="undefined")console.log(JSON.stringify(compressionPacket(process.argv[2]||"default")));
