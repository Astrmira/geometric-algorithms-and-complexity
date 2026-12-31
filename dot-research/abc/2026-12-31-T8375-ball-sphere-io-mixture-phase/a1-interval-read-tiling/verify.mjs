function verify(){
 let seed=0x5f231f07;function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
 let assertions=0;function chk(x,w){assertions++;if(!x)throw Error(w)}
 const dot=(a,b)=>a.reduce((z,x,j)=>z+x*b[j],0),pool=[[65,0],[-65,0],[0,65],[0,-65],[39,52],[-39,52],[39,-52],[-39,-52],[25,60],[-25,60],[25,-60],[-25,-60],[52,39],[-52,39],[52,-39],[-52,-39]];
 function cmp(a,b,i,j){return a<b?-1:a>b?1:i<j?-1:i>j?1:0}
 function allLevels(n,H,lo,cb){let A=Array(n).fill(0);function r(i){if(i===n){cb(A.slice());return}for(let x=lo[i];x<=H;x++){A[i]=x;r(i+1)}}r(0)}
 function cut(C,arcs,fixed){const N=C.length,S=N,T=N+1,A=Array.from({length:N+2},()=>[]);function edge(i,j,c){let a={j,c,rev:A[j].length},b={j:i,c:0,rev:A[i].length};A[i].push(a);A[j].push(b)}let INF=1+C.reduce((a,x)=>a+Math.abs(x),0);for(let i=0;i<N;i++)if(C[i]>=0)edge(i,T,C[i]);else edge(S,i,-C[i]);for(let [i,j] of arcs)edge(i,j,INF);for(let [i,v] of fixed)v?edge(S,i,INF):edge(i,T,INF);
 while(true){let L=Array(N+2).fill(-1),Q=[S];L[S]=0;for(let k=0;k<Q.length;k++){let i=Q[k];for(let e of A[i])if(e.c>0&&L[e.j]<0){L[e.j]=L[i]+1;Q.push(e.j)}}if(L[T]<0)break;let it=Array(N+2).fill(0);function dfs(i,f){if(i===T)return f;for(;it[i]<A[i].length;it[i]++){let e=A[i][it[i]];if(e.c>0&&L[e.j]===L[i]+1){let v=dfs(e.j,Math.min(e.c,f));if(v){e.c-=v;A[e.j][e.rev].c+=v;return v}}}return 0}while(dfs(S,INF));}
 let R=Array(N+2).fill(0),Q=[S];R[S]=1;for(let k=0;k<Q.length;k++)for(let e of A[Q[k]])if(e.c>0&&!R[e.j]){R[e.j]=1;Q.push(e.j)}let x=R.slice(0,N);chk(arcs.every(([i,j])=>x[i]<=x[j])&&fixed.every(([i,v])=>x[i]===v),'closure cut constraint');return x}
 function build(M){let {n,nq,H,I,orders,S,R,QW}=M,C=[],item=[],imp=[],OR=[],fix=[];function node(c,i){let k=C.length;C.push(c);item.push(i);return k}let x=Array.from({length:n},(_,i)=>Array.from({length:H},(_,h)=>node(S[i][h],i))),z=Array.from({length:nq},(_,q)=>Array.from({length:n},(_,i)=>Array.from({length:H},(_,h)=>{let c=R[q][i][h]*QW[q];C[x[i][h]]-=c;return node(c,i)})));
 for(let i=0;i<n;i++)for(let h=0;h<H;h++){if(h+1<H)imp.push([x[i][h+1],x[i][h]]);for(let q=0;q<nq;q++){imp.push([x[i][h],z[q][i][h]]);if(h+1<H)imp.push([z[q][i][h+1],z[q][i][h]])}}
 const resolved=(q,i,j,a,b)=>{let U=I[q][i][a][1],L=I[q][j][b][0];return cmp(U,L,i,j)<0};
 for(let q=0;q<nq;q++)for(let [i,j] of orders[q])for(let a=0;a<=H;a++)for(let b=0;b<=H;b++)if(!resolved(q,i,j,a,b)){chk(a<H||b<H,'actual full precision comparator');if(a===H)fix.push([z[q][j][b],1]);else if(b===H)fix.push([z[q][i][a],1]);else OR.push([z[q][i][a],z[q][j][b]])}
 return {C,item,imp,OR,fix,x,z,resolved}}
 function solveLP(B){let {C,imp,OR,fix}=B,nn=C.length,A=[],F=[];for(let [i,j] of imp){A.push([i,j]);A.push([nn+j,nn+i])}for(let [i,j] of OR){A.push([nn+i,j]);A.push([nn+j,i])}for(let [i,v] of fix){F.push([i,v]);F.push([nn+i,1-v])}let y=cut(C.concat(C.map(c=>-c)),A,F),X=C.map((_,i)=>y[i]+1-y[nn+i]);chk(imp.every(([i,j])=>X[i]<=X[j])&&OR.every(([i,j])=>X[i]+X[j]>=2)&&fix.every(([i,v])=>X[i]===2*v),'decoded half integral LP');let R=X.map(t=>Number(t>=1));chk(imp.every(([i,j])=>R[i]<=R[j])&&OR.every(([i,j])=>R[i]+R[j]>=1)&&fix.every(([i,v])=>R[i]===v),'threshold feasible');let lp2=dot(C,X),cost=dot(C,R);chk(cost<=lp2,'factor two LP');return {lp2,R,X,cost}}
 function solveBip(B,n){let {C,item,imp,OR,fix}=B,adj=Array.from({length:n},()=>[]);for(let [a,b] of OR){let i=item[a],j=item[b];adj[i].push(j);adj[j].push(i)}let col=Array(n).fill(-1);for(let i=0;i<n;i++)if(col[i]<0){col[i]=0;let Q=[i];for(let k=0;k<Q.length;k++)for(let j of adj[Q[k]]){if(col[j]<0){col[j]=1-col[Q[k]];Q.push(j)}else if(col[j]===col[Q[k]])return null}}
 let v=item.map(i=>col[i]),A=[],F=[];for(let [a,b] of imp){chk(v[a]===v[b],'same item implication');A.push(v[a]?[b,a]:[a,b])}for(let[a,b]of OR){chk(v[a]!==v[b],'opposite clause colors');A.push(v[a]?[a,b]:[b,a])}for(let[a,b]of fix)F.push([a,v[a]?1-b:b]);let y=cut(C.map((c,i)=>v[i]?-c:c),A,F),X=y.map((x,i)=>v[i]?1-x:x);chk(imp.every(([i,j])=>X[i]<=X[j])&&OR.every(([i,j])=>X[i]+X[j]>=1)&&fix.every(([i,v])=>X[i]===v),'direct bipartite decode');return {cost:dot(C,X),X}}
 function exactBrute(M,B){let {n,nq,H,orders,S,R,QW}=M,best=Infinity,store=null,states=0,optQ=(x,q)=>{let best=Infinity;allLevels(n,H,x,z=>{states++;if(!orders[q].every(([i,j])=>B.resolved(q,i,j,z[i],z[j])))return;let c=0;for(let i=0;i<n;i++)for(let h=x[i];h<z[i];h++)c+=R[q][i][h];best=Math.min(best,c)});return best};allLevels(n,H,Array(n).fill(0),x=>{let c=0;for(let i=0;i<n;i++)for(let h=0;h<x[i];h++)c+=S[i][h];for(let q=0;q<nq;q++)c+=QW[q]*optQ(x,q);if(c<best){best=c;store=x}});return{best,store,optQ,states}}

 function runBeam(G,entry,width,choose){let seen=new Set([entry]),front=new Set([entry]),acc=[entry],exp=[],trace=[];
 function ask(P,k){P=[...P].sort((a,b)=>a-b);let S=choose(P,k).slice().sort((a,b)=>a-b);chk(S.length===k&&S.every(i=>P.includes(i)),'valid semantic request');trace.push({P,k,S});return S}
 while(front.size){let [u]=ask([...front],1);front.delete(u);exp.push(u);chk(exp.length<=G.length,'actual expanding no duplicates');for(let v of G[u])if(!seen.has(v)){seen.add(v);let next=ask(acc.concat(v),Math.min(width,acc.length+1));if(next.includes(v))front.add(v);for(let w of acc)if(!next.includes(w))front.delete(w);acc=next}}
 let out=[],P=acc.slice();while(P.length){let [u]=ask(P,1);out.push(u);P=P.filter(v=>v!==u)}return{exp,trace,out}
 }
 function make(z){let n=5,nq=2,H=2,ids=pool.map((_,i)=>i);for(let i=ids.length-1;i>0;i--){let j=rng(i+1),t=ids[i];ids[i]=ids[j];ids[j]=t}
 let P=ids.slice(0,n).map(i=>pool[i]),Qs=Array.from({length:nq},()=>pool[rng(pool.length)]),off=P.map(()=>rng(1001)-500);if(z%3===0)off[1]=off[0]+dot(Qs[0],P[1])-dot(Qs[0],P[0]);chk(P.every(p=>dot(p,p)===4225)&&Qs.every(p=>dot(p,p)===4225),'true normalized vectors scaled by 65');
 let G=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>j).filter(j=>j!==i&&rng(5)!==0));for(let a of G)for(let k=a.length-1;k>0;k--){let j=rng(k+1),t=a[k];a[k]=a[j];a[j]=t}
 let I=[],orders=[],refs=[],entries=[],width=2+z%2;for(let q=0;q<nq;q++){let Q=Qs[q],V=P.map((p,i)=>-dot(Q,p)+off[i]),J=P.map((p,i)=>{let A=[];for(let h=0;h<=H;h++){let d=[45,14,1][h],v=p.map(a=>Math.round(a/d)*d),c=-dot(Q,v)+off[i],e=h===H?0:Math.ceil(d/2)*(Math.abs(Q[0])+Math.abs(Q[1])),lo=c-e,hi=c+e;if(h){lo=Math.max(lo,A[h-1][0]);hi=Math.min(hi,A[h-1][1])}chk(lo<=V[i]&&V[i]<=hi,'actual reliable nested score intervals');A.push([lo,hi])}return A});I.push(J);
 let ent=rng(n);entries.push(ent);let ref=runBeam(G,ent,width,(P,k)=>P.slice().sort((i,j)=>cmp(V[i],V[j],i,j)).slice(0,k));refs.push(ref);orders.push(ref.trace.flatMap(T=>T.S.flatMap(i=>T.P.filter(j=>!T.S.includes(j)).map(j=>[i,j]))));
 }
 let S=Array.from({length:n},()=>Array.from({length:H},()=>rng(9))),R=Array.from({length:nq},()=>Array.from({length:n},()=>Array.from({length:H},()=>rng(7)))),QW=Array.from({length:nq},()=>1+rng(3));return{n,nq,H,I,orders,S,R,QW,refs,G,entries,width}}
 function online(M,B,x,q){let {n,H,R,I}=M,level=x.slice(),load=Array.from({length:n},()=>Array(H).fill(0)),dual=0,cost=0,rows=0,nontrivial=0,topMore=0;
 let upper=i=>I[q][i][level[i]][1],lower=i=>I[q][i][level[i]][0];
 function choose(P,k){if(k===P.length)return P;nontrivial++;if(k>1)topMore++;while(true){let S=P.slice().sort((i,j)=>cmp(upper(i),upper(j),i,j)).slice(0,k),a=S.at(-1),b=P.filter(j=>!S.includes(j)).sort((i,j)=>cmp(lower(i),lower(j),i,j))[0];if(cmp(upper(a),lower(b),a,b)<0)return S;
 let E=[a,b].filter(i=>level[i]<H).map(i=>[i,level[i]]);chk(E.length>0,'fully exact top-k resolves');let d=Math.min(...E.map(([i,h])=>R[q][i][h]-load[i][h]));chk(d>=0,'dual feasible');dual+=d;rows++;for(let[i,h]of E)load[i][h]+=d;let bought=0;for(let[i,h]of E)if(load[i][h]===R[q][i][h]){level[i]++;cost+=R[q][i][h];bought++}chk(bought>0,'next stages bought');
 }}
 let ref=runBeam(M.G,M.entries[q],M.width,choose);chk(JSON.stringify(ref)===JSON.stringify(M.refs[q]),'whole actual semantic beam transcript preserved');chk(cost<=2*dual,'dual charges');return{cost,rows,dual,nontrivial,topMore}}

 const bit=(m,p)=>m>>p&1,maskSum=(a,m)=>a.reduce((s,v,p)=>s+(bit(m,p)?v:0),0);
 function newBuild(M){let C=[],imp=[],OR=[],fix=[],node=c=>{let i=C.length;C.push(c);return i},x=M.SP.map(node),z=M.RP.map((R,q)=>R.map((r,p)=>{let c=r*M.QW[q];C[x[p]]-=c;return node(c)})),u=Array.from({length:M.nq},()=>Array.from({length:M.n},()=>Array.from({length:M.H},()=>node(0))));
 for(let q=0;q<M.nq;q++){for(let p=0;p<M.nb;p++)imp.push([x[p],z[q][p]]);for(let i=0;i<M.n;i++)for(let h=0;h<M.H;h++){if(h+1<M.H)imp.push([u[q][i][h+1],u[q][i][h]]);for(let p=0;p<M.nb;p++)if(bit(M.need[i][h],p))imp.push([u[q][i][h],z[q][p]])}}
 let resolved=(q,i,j,a,b)=>cmp(M.I[q][i][a][1],M.I[q][j][b][0],i,j)<0;for(let q=0;q<M.nq;q++)for(let [i,j]of M.orders[q])for(let a=0;a<=M.H;a++)for(let b=0;b<=M.H;b++)if(!resolved(q,i,j,a,b)){chk(a<M.H||b<M.H,'ref exact comparator');if(a===M.H)fix.push([u[q][j][b],1]);else if(b===M.H)fix.push([u[q][i][a],1]);else OR.push([u[q][i][a],u[q][j][b]])}
 return{C,imp,OR,fix,x,z,u,resolved}}
 function balanced(B){let {C,imp,OR,fix}=B,N=C.length,A=Array.from({length:N},()=>[]);for(let [i,j]of imp){A[i].push([j,0]);A[j].push([i,0])}for(let [i,j]of OR){A[i].push([j,1]);A[j].push([i,1])}
 let col=Array(N).fill(-1);for(let i=0;i<N;i++)if(col[i]<0){let Q=[i];col[i]=0;for(let k=0;k<Q.length;k++)for(let [j,t]of A[Q[k]]){let c=col[Q[k]]^t;if(col[j]<0){col[j]=c;Q.push(j)}else if(col[j]!==c)return null}}
 let arcs=imp.map(([i,j])=>col[i]?[j,i]:[i,j]);for(let [i,j]of OR)arcs.push(col[i]?[i,j]:[j,i]);let F=fix.map(([i,v])=>[i,col[i]?1-v:v]),Y=cut(C.map((c,i)=>col[i]?-c:c),arcs,F),X=Y.map((v,i)=>col[i]?1-v:v);chk(imp.every(([i,j])=>X[i]<=X[j])&&OR.every(([i,j])=>X[i]+X[j]>=1)&&fix.every(([i,v])=>X[i]===v),'balanced exact cut feasible');return {X,cost:dot(C,X)}}
 function levels(M,P){return M.need.map(A=>A.reduce((l,m)=>((m&P)===m?l+1:l),0))}
 function bruteBlocks(M,B){let best=Infinity,states=0,xbest=0,optQ=(X,q)=>{let r=Infinity;for(let Z=0;Z<1<<M.nb;Z++)if((X&Z)===X){states++;let L=levels(M,Z);if(M.orders[q].every(([i,j])=>B.resolved(q,i,j,L[i],L[j])))r=Math.min(r,maskSum(M.RP[q],Z&~X))}return r};for(let X=0;X<1<<M.nb;X++){let v=maskSum(M.SP,X);for(let q=0;q<M.nq;q++)v+=M.QW[q]*optQ(X,q);if(v<best){best=v;xbest=X}}return{best,xbest,optQ,states}}
 function coveredOnline(M,B,X,q,runner){let N=M.n*M.H,G=M.need.flat(),P=X,D=1<<N,load=Array(N).fill(0),dual=0,rows=0,cutCalls=0,subsetChecks=0,prefetch=0,freeClosures=0,avail=0;
 const F=Array.from({length:1<<N},(_,A)=>{let p=0;for(let a=0;a<N;a++)if(bit(A,a))p|=G[a];return maskSum(M.RP[q],p&~X)*D});
 function maskAvail(){let S=0;for(let a=0;a<N;a++)if((G[a]&P)===G[a])S|=1<<a;return S}
 function needRow(R){let best=Infinity,Tbest=0,found=0;for(let T=1;T<1<<R.length;T++){
  let f=[],count=0;for(let k=0;k<R.length;k++){f.push([R[k],bit(T,k)]);count+=bit(T,k)}let C=load.map(x=>-x).concat(M.RP[q].map((c,p)=>bit(X,p)?0:c*D)),arcs=[];for(let a=0;a<N;a++)for(let p=0;p<M.nb;p++)if(bit(G[a],p))arcs.push([a,N+p]);
  let Y=cut(C,arcs,f),A=Y.slice(0,N).reduce((v,x,i)=>v|(x<<i),0),slack=F[A]-maskSum(load,A);cutCalls++;let direct=Infinity;for(let S=0;S<1<<N;S++)if(R.every((a,k)=>bit(S,a)===bit(T,k))){direct=Math.min(direct,F[S]-maskSum(load,S));subsetChecks++}
  chk(slack===direct&&slack>=0,'closure slack exact exhaustive');let delta=slack/count;chk(Number.isInteger(delta),'dyadic exact scale');if(delta<best){best=delta;Tbest=A;found=T}
 }
 chk(Number.isFinite(best)&&found,'positive mandatory row option');let old=avail;for(let a of R)load[a]+=best;dual+=best;rows++;
 chk(F[Tbest]===maskSum(load,Tbest),'new prefetched set tight');for(let a=0;a<N;a++)if(bit(Tbest,a))P|=G[a];avail=maskAvail();
 chk(R.some(a=>bit(avail,a)),'at least one actual next stage now available');chk((avail&old)===old,'no eviction');chk(F[avail]===maskSum(load,avail),'all loaded action set tight');chk(F[avail]===maskSum(M.RP[q],P&~X)*D,'actual block-union physical count');for(let S=0;S<1<<N;S++){chk(maskSum(load,S)<=F[S],'polymatroid load feasible');subsetChecks++}
 for(let a=0;a<N;a++)if(bit(avail,a)&&!bit(old,a)&&!R.includes(a))prefetch++;for(let a=0;a<N;a++)if(bit(avail,a)&&!bit(old,a)&&!bit(Tbest,a))freeClosures++;
 }
 avail=maskAvail();chk(F[avail]===0&&maskSum(load,avail)===0,'initial resident actions free');
 function choose(Pool,k){if(k===Pool.length)return Pool;while(true){let L=levels(M,P),hi=i=>M.I[q][i][L[i]][1],lo=i=>M.I[q][i][L[i]][0],S=Pool.slice().sort((i,j)=>cmp(hi(i),hi(j),i,j)).slice(0,k),a=S.at(-1),b=Pool.filter(j=>!S.includes(j)).sort((i,j)=>cmp(lo(i),lo(j),i,j))[0];if(cmp(hi(a),lo(b),a,b)<0)return S;let R=[a,b].filter(i=>L[i]<M.H).map(i=>i*M.H+L[i]);chk(R.length&&R.every(a=>!bit(avail,a)),'actual next required blocks');needRow(R)}}
 let out=runner(choose);let cost=maskSum(M.RP[q],P&~X);chk(cost*D<=2*dual&&rows<=N,'full block union online 2x dual');return{cost,dual,D,rows,cutCalls,subsetChecks,prefetch,freeClosures,out}}

 function pop(m){return m.toString(2).split('1').length-1}
 function unionLen(intervals){let z=0,a=0,b=0,live=false;for(let [l,r]of intervals.slice().sort((x,y)=>x[0]-y[0])){if(!live){a=l;b=r;live=true}else if(l>b){z+=b-a;a=l;b=r}else b=Math.max(b,r)}return live?z+b-a:0}
 function coalesced(required,np,h,c){let R=Array.from({length:np},(_,i)=>i).filter(i=>bit(required,i));if(!R.length)return 0;let v=h+c*R.length;for(let i=1;i<R.length;i++)v+=Math.min(h,c*(R[i]-R[i-1]-1));return v}
 function direct(required,np,h,c){let R=Array.from({length:np},(_,i)=>i).filter(i=>bit(required,i)),D=Array(R.length+1).fill(Infinity);D[0]=0;for(let j=1;j<=R.length;j++)for(let i=0;i<j;i++)D[j]=Math.min(D[j],D[i]+h+c*(R[j-1]-R[i]+1));return D.at(-1)}
 function tiling(np,K,shift,h,c){let G=[];for(let L=shift-K;L<np;L+=K){let a=Math.max(0,L),b=Math.min(np,L+K);if(b<=a)continue;let m=0;for(let p=a;p<b;p++)m|=1<<p;G.push({m,cost:h+c*(b-a),a,b})}chk(G.reduce((v,g)=>v|g.m,0)===(1<<np)-1,'complete file tile partition');return G}
 function tileMask(G,required){return G.reduce((v,g,i)=>v|((g.m&required)?1<<i:0),0)}
 function tileCost(G,required){return G.reduce((v,g)=>v+((g.m&required)?g.cost:0),0)}
 let dpCases=0,dilationCases=0,submodCases=0,cacheCases=0;
 for(let np=1;np<=10;np++)for(let h of [1,3,7,11,23])for(let c of [1,2,5])for(let R=0;R<1<<np;R++){
 let d=direct(R,np,h,c),f=coalesced(R,np,h,c);chk(f===d,'gap formula vs exact interval grouping DP');dpCases++;let intervals=Array.from({length:np},(_,i)=>i).filter(i=>bit(R,i)).map(i=>[c*i,c*(i+1)+h]);chk(unionLen(intervals)===f,'virtual right-dilation union exact');dilationCases++;let S=rng(1<<np);chk(coalesced(R|S,np,h,c)+coalesced(R&S,np,h,c)<=f+coalesced(S,np,h,c),'coalesced set cost submodular');submodCases++;
 let cache=rng(1<<np),T=R&~cache;chk(coalesced(T,np,h,c)===direct(T,np,h,c),'fixed cache removal exact grouping');cacheCases++}
 let countCases=0,expectedCases=0,detCases=0;
 for(let K=1;K<=20;K++)for(let m=1;m<=100;m++){let N=Array.from({length:K},(_,r)=>1+Math.floor((r+m-1)/K));chk(N.reduce((a,x)=>a+x,0)===K+m-1&&Math.max(...N)===1+Math.ceil((m-1)/K),'exact integer tile counts');countCases++}
 for(let h=1;h<=50;h++)for(let c=1;c<=20;c++){let Ke=Math.max(1,Math.ceil(h/c)),Kd=Math.max(1,Math.ceil(h/(2*c)));for(let m=1;m<=150;m++){
 chk((h+c*Ke)*(Ke+m-1)<=2*Ke*(h+c*m),'integer expected tile factor 2');expectedCases++;
 chk((h+c*Kd)*(1+Math.ceil((m-1)/Kd))<=3*(h+c*m),'integer deterministic tile factor 3');detCases++;
 }}
 function coalescedOpt(M,q,np,h,c,cache){let best=Infinity,bestR=0,states=0;allLevels(M.n,M.H,Array(M.n).fill(0),l=>{states++;if(!M.orders[q].every(([i,j])=>cmp(M.I[q][i][l[i]][1],M.I[q][j][l[j]][0],i,j)<0))return;let R=0;for(let i=0;i<M.n;i++)if(l[i])R|=M.need[i][l[i]-1];R&=~cache;let f=coalesced(R,np,h,c);if(f<best){best=f;bestR=R}});return{best,bestR,states}}
 function tileOpt(M,q){let best=Infinity,states=0;allLevels(M.n,M.H,Array(M.n).fill(0),l=>{states++;if(!M.orders[q].every(([i,j])=>cmp(M.I[q][i][l[i]][1],M.I[q][j][l[j]][0],i,j)<0))return;let B=0;for(let i=0;i<M.n;i++)if(l[i])B|=M.need[i][l[i]-1];best=Math.min(best,maskSum(M.RP[q],B))});return{best,states}}
 let banks=0,queries=0,runtime=0,shifts=0,rows=0,cuts=0,subsets=0,offline=0,maxE=0,maxD=0,nonzeroCache=0,actualReads=0;
 for(let b=0;b<48;b++){let M=make(b),np=10,h=1+rng(12),c=1+rng(5),cache=rng(1<<np)&rng(1<<np);if(cache)nonzeroCache++;M.need=Array.from({length:M.n},()=>{let a=(1<<rng(np))|(1<<rng(np)),z=a|(1<<rng(np))|(1<<rng(np));return[a,z]});let Ke=Math.max(1,Math.ceil(h/c)),Kd=Math.max(1,Math.ceil(h/(2*c)));
 for(let q=0;q<M.nq;q++){let O=coalescedOpt(M,q,np,h,c,cache);offline+=O.states;let exp=0,expCover=0;
 for(let shift=0;shift<Ke;shift++){let G=tiling(np,Ke,shift,h,c),T={...M,nb:G.length,need:M.need.map(A=>A.map(m=>tileMask(G,m&~cache))),RP:Array.from({length:M.nq},()=>G.map(g=>g.cost))};let E=tileOpt(T,q);offline+=E.states;let fixed=tileCost(G,O.bestR);chk(E.best<=fixed,'tile reads cover same offline optimum certificate');
 let a=coveredOnline(T,null,0,q,ch=>runBeam(M.G,M.entries[q],M.width,ch));chk(JSON.stringify(a.out)===JSON.stringify(M.refs[q]),'actual semantic beam intact tiled read');chk(a.cost<=2*E.best,'tile policy exact online 2x');exp+=a.cost;expCover+=fixed;shifts++;runtime++;rows+=a.rows;cuts+=a.cutCalls;subsets+=a.subsetChecks;actualReads+=a.cost;
 }chk(expCover<=2*O.best*Ke&&exp<=4*O.best*Ke,'expected actual interval-read factor 4');if(O.best)maxE=Math.max(maxE,exp/(O.best*Ke));
 for(let shift=0;shift<Kd;shift++){let G=tiling(np,Kd,shift,h,c),T={...M,nb:G.length,need:M.need.map(A=>A.map(m=>tileMask(G,m&~cache))),RP:Array.from({length:M.nq},()=>G.map(g=>g.cost))};let E=tileOpt(T,q);offline+=E.states;let fixed=tileCost(G,O.bestR);chk(E.best<=fixed&&fixed<=3*O.best,'deterministic coalesced tiling bound');
 let a=coveredOnline(T,null,0,q,ch=>runBeam(M.G,M.entries[q],M.width,ch));chk(JSON.stringify(a.out)===JSON.stringify(M.refs[q])&&a.cost<=2*E.best&&a.cost<=6*O.best,'actual deterministic tile semantic factor6');if(O.best)maxD=Math.max(maxD,a.cost/O.best);runtime++;rows+=a.rows;cuts+=a.cutCalls;subsets+=a.subsetChecks;actualReads+=a.cost;
 }queries++;
 }banks++}
 return{status:'MATCH',exactOfflineGroupingDP:dpCases,exactVirtualDilationCases:dilationCases,coalescedSubmodularityChecks:submodCases,fixedCacheRemovalCases:cacheCases,exactTileCountBanks:countCases,expectedFactor2Inequalities:expectedCases,deterministicFactor3Inequalities:detCases,trueQuantizedBeamBanks:banks,trueActualQueries:queries,nonemptyInitialCacheBanks:nonzeroCache,actualOnlineShiftRuntimes:runtime,uniformRandomShiftRuntimes:shifts,exhaustiveOfflineLevelStates:offline,actualWitnessRows:rows,exactSlackCuts:cuts,slackAndLoadSubsetChecks:subsets,maximumObservedExpectedRatio:maxE,maximumObservedDeterministicRatio:maxD,syntheticIntervalReadTotalTariff:actualReads,assertions}
}
console.log(JSON.stringify(verify(),null,2));