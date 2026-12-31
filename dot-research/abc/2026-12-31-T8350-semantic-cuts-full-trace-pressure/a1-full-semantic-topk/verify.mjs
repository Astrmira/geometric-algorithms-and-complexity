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
 let stocks=0,states=0,req=0,topReq=0,semanticPairs=0,onlineCases=0,rows=0,nonBip=0,bip=0,paths=0;
 for(let z=0;z<100;z++){let M=make(z),B=build(M),E=exactBrute(M,B),L=solveLP(B),D=solveBip(B,M.n);chk(L.lp2<=2*E.best&&L.cost<=2*E.best&&L.cost>=E.best,'LP and integer bounds');if(D){chk(D.cost===E.best,'exact bip cut');bip++}else nonBip++;
 for(let Y of [L.R,...(D?[D.X]:[])]){let x=B.x.map(A=>A.reduce((a,k)=>a+Y[k],0)),st=0,rd=0;for(let i=0;i<M.n;i++)for(let h=0;h<x[i];h++)st+=M.S[i][h];for(let q=0;q<M.nq;q++){let a=online(M,B,x,q),opt=E.optQ(x,q);chk(a.dual<=opt&&a.cost<=2*opt,'online entire semantic certificate');rows+=a.rows;onlineCases++;req+=a.nontrivial;topReq+=a.topMore;rd+=M.QW[q]*a.cost}chk(st+rd<=2*dot(B.C,Y),'joint exact semantic cost');chk(st+rd<=(D&&Y===D.X?2:4)*E.best,'combined ratio')}
 states+=E.states;stocks++;paths+=M.nq;semanticPairs+=M.orders.reduce((a,x)=>a+x.length,0)
 }
 // Independent mandatory witness oracle: arbitrary nested exact-score intervals from actual affine unit-axis scores.
 // Exhaust every final-level certificate for true unordered top-k in each bank, every current-level setting.
 let witnessBanks=0,witnessRows=0,certificateChecks=0,changedSetChecks=0,lexTies=0;
 for(let z=0;z<240;z++){
 let n=4+(z%2),H=2,k=1+rng(n-1),V=Array.from({length:n},()=>rng(11)-5); // basis q=e1, offset chosen to give these physical affine scores
 let I=V.map(s=>[[s-rng(12),s+rng(12)],[s,s],[s,s]]);for(let i=0;i<n;i++){I[i][1]=[safelo(i),safehi(i)];function safelo(j){return Math.max(I[j][0][0],V[j]-rng(5))}function safehi(j){return Math.min(I[j][0][1],V[j]+rng(5))}}
 let P=Array.from({length:n},(_,i)=>i),T=P.slice().sort((i,j)=>cmp(V[i],V[j],i,j)).slice(0,k),O=T.flatMap(i=>P.filter(j=>!T.includes(j)).map(j=>[i,j])),cert=[];
 allLevels(n,H,Array(n).fill(0),l=>{if(O.every(([i,j])=>cmp(I[i][l[i]][1],I[j][l[j]][0],i,j)<0))cert.push(l)});
 allLevels(n,H,Array(n).fill(0),l=>{let S=P.slice().sort((i,j)=>cmp(I[i][l[i]][1],I[j][l[j]][1],i,j)).slice(0,k),a=S.at(-1),b=P.filter(j=>!S.includes(j)).sort((i,j)=>cmp(I[i][l[i]][0],I[j][l[j]][0],i,j))[0],resolved=cmp(I[a][l[a]][1],I[b][l[b]][0],a,b)<0;
 if(resolved){chk(S.every(i=>T.includes(i)),'certified top-k true');return}
 let same=S.every(i=>T.includes(i));witnessRows++;for(let c of cert){chk(c[a]>l[a]||c[b]>l[b],'mandatory next action in every offline semantic certificate');certificateChecks++;if(!same){chk(c[b]>l[b],'changed provisional set forces b');changedSetChecks++}}
 });
 if(new Set(V).size<V.length)lexTies++;witnessBanks++;
 }
 // True n unit axes with q=e1, known affine offsets and exact score separation.
 // Broad nested coarse intervals, exact top level. One winner refinement certifies set; all n values needed for full rank.
 let separation=[];
 for(let n=3;n<=30;n++){let V=Array.from({length:n},(_,i)=>i===0?-10:i),I=V.map((s,i)=>i===0?[[-20,n+1],[s,s]]:[[-1,n+1],[s,s]]),sem=1,full=n;
 // Any one unresolved loser violates at least one adjacent loser rank comparison, even when all others exact.
 for(let i=1;i<n;i++){let L=Array(n).fill(1);L[i]=0;let unresolved=false;for(let j=0;j<n-1;j++)if(cmp(I[j][L[j]][1],I[j+1][L[j+1]][0],j,j+1)>=0)unresolved=true;chk(unresolved,'full ranking needs every loser');}
 chk(cmp(I[0][1][1],I[1][0][0],0,1)<0&&cmp(I[0][0][1],I[1][1][0],0,1)>=0,'winner only semantic certificate and mandatory winner');separation.push({n,semantic:sem,full});
 }
 return{status:'MATCH',trueQuantizedBeamStocks:stocks,trueAdaptiveBeamPaths:paths,derivedSemanticCrossPairs:semanticPairs,offlineStates:states,bipartiteExactBanks:bip,nonBipartiteBanks:nonBip,onlineCases,nontrivialSemanticRequests:req,unorderedTopKRequestsKMoreThan1:topReq,onlineWitnessRows:rows,independentWitnessBanks:witnessBanks,independentUnresolvedRows:witnessRows,allOfflineCertificateChecks:certificateChecks,changedProvisionalSetForcesBChecks:changedSetChecks,lexTieWitnessBanks:lexTies,rankCertificateSeparation:separation,assertions}
}
console.log(JSON.stringify(verify(),null,2));