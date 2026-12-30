// Fixed combined conflict-cutrank/gain-branch DP controls: all56 cube partitions period2, hard pairs p1..2; 128 abstract banks and 4 bicliques.
const result=(function(){
const ok=(b,m)=>{if(!b)throw Error(m)},bit=i=>1n<<BigInt(i),mask=a=>a.reduce((x,i)=>x^bit(i),0n),bv=(x,i)=>Number((x>>BigInt(i))&1n),par=x=>{let b=0;while(x){b^=1;x&=x-1n}return b};
function rank(vs){let P=new Map;for(let x of vs)while(x){let k=x.toString(2).length-1;if(P.has(k))x^=P.get(k);else{P.set(k,x);break}}return P.size}
function rawKernel(rows,n){let A=rows.slice(),piv=[],k=0;for(let j=0;j<n;j++){let z=k;while(z<A.length&&!(A[z]&bit(j)))z++;if(z===A.length)continue;[A[k],A[z]]=[A[z],A[k]];for(let i=0;i<A.length;i++)if(i!==k&&(A[i]&bit(j)))A[i]^=A[k];piv.push(j);k++}
 let P=new Set(piv),V=[];for(let j=0;j<n;j++)if(!P.has(j)){let v=bit(j);for(let i=0;i<k;i++)if(A[i]&bit(j))v^=bit(piv[i]);V.push(v)}return {V,A,piv}}
function finish(W,E){let a=Array.from({length:2*W},()=>[]),U=Array.from({length:W},()=>[]);for(let e of E){a[e.l].push(e.id);a[W+e.r].push(e.id);U[e.u].push(e.id)}ok(a.concat(U).every(x=>x.length===3),'degree');ok(a.every(q=>new Set(q.map(i=>E[i].c)).size===3),'factor');ok(U.every(q=>new Set(q.map(i=>E[i].l)).size===3&&new Set(q.map(i=>E[i].r)).size===3),'proper U');ok(new Set(E.map(e=>e.l+','+e.r)).size===E.length,'simple');let seen=new Set([0]),Q=[0];for(let v of Q)for(let i of a[v]){let e=E[i],w=v===e.l?W+e.r:e.l;if(!seen.has(w)){seen.add(w);Q.push(w)}}ok(seen.size===2*W,'connected');return {W,E,a,U,rows:a.concat(U).map(mask)}}
function surface(G){const types=[[0,1],[0,2],[1,2]],nodes=[],corners=Array.from({length:2*G.W},()=>Array(3));for(let [ti,[p,q]]of types.entries()){let seen=new Set;for(let v=0;v<2*G.W;v++)if(!seen.has(v)){let vs=[v],es=new Set;seen.add(v);let j=nodes.length;for(let x of vs){corners[x][ti]=j;for(let i of G.a[x])if(G.E[i].c===p||G.E[i].c===q){es.add(i);let e=G.E[i],y=x===e.l?G.W+e.r:e.l;if(!seen.has(y)){seen.add(y);vs.push(y)}}}ok(es.size===vs.length,'pair link cycle');nodes.push({ti,vs,es:[...es],col:mask([...es])})}}
 let ends=[];for(let e of G.E){let ts=types.flatMap((q,j)=>q.includes(e.c)?[j]:[]),u=corners[e.l][ts[0]],v=corners[e.l][ts[1]];ok(u===corners[G.W+e.r][ts[0]]&&v===corners[G.W+e.r][ts[1]]&&u!==v,'side gluing');ends.push([u,v]);}
 for(let v=0;v<corners.length;v++){let C=corners[v];ok(new Set(C).size===3,'triangle corners');for(let e of G.a[v])ok(ends[e].every(x=>C.includes(x)),'triangle boundary');for(let node of nodes)ok(!par(node.col&mask(G.a[v])),'coboundary even')}
 let n=nodes.length,cols=nodes.map(x=>x.col);ok(rank(cols)===n-1,'connected coboundary rank');for(let j=0;j<n;j++)ok(cols[j]===mask(ends.flatMap((e,i)=>e.includes(j)?[i]:[])),'edge incidence coboundary');return {nodes,cols,types,corners,ends,genus:(G.W-n+2)/2}}
function turnNormal(G,t){let L=G.a.slice(0,G.W),ref=L.map(q=>q.find(e=>G.E[e].c===t)),inv=[];for(let i of ref)inv[G.E[i].r]=G.E[i].l;let c=(t+1)%3,arc=L.map(q=>q.find(e=>G.E[e].c===c)),pred=[];for(let v=0;v<G.W;v++)pred[inv[G.E[arc[v]].r]]=v;return Array.from({length:G.W},(_,v)=>bit(arc[v])^bit(arc[pred[v]]))}

const Uhard=[[0,3,6],[1,5,10],[2,8,9],[4,7,11]],uc=[];Uhard.forEach((q,c)=>q.forEach(i=>uc[i]=c));function stock(p){let E=[],W=8*p;for(let h=0;h<2*p;h++)for(let l=0;l<4;l++)for(let c=0;c<3;c++){let i=3*l+c;E.push({id:E.length,l:4*h+l,r:4*h+(l+c+1)%4,c,u:4*h+uc[i]})}for(let h=0;h<2*p-1;h++){let a,b;if(h%2===0){a=E[12*h+4];b=E[12*(h+1)+1]}else{a=E[12*h+3];b=E[12*(h+1)+3]}[a.r,b.r]=[b.r,a.r]}return finish(W,E)}
function wt(x){let n=0;while(x){n++;x&=x-1n}return n}
function cnt(es,x){return es.reduce((s,e)=>s+bv(x,e),0)}
function exact(G,x){return G.a.concat(G.U).every(es=>cnt(es,x)===1)}
function defect(G,x){return G.a.concat(G.U).filter(es=>cnt(es,x)%2===0).length}
function allcycles4(G){let masks=new Set;for(let v=0;v<G.a.length;v++){let seen=new Set([v]);function dfs(w,path,edges){if(path===4){if(w===v)masks.add(mask(edges));return}for(let i of G.a[w])if(!edges.includes(i)){let e=G.E[i],z=w===e.l?G.W+e.r:e.l;if(z===v&&path===3){dfs(z,path+1,edges.concat(i));continue}if(seen.has(z)||path>=3)continue;seen.add(z);dfs(z,path+1,edges.concat(i));seen.delete(z)}}dfs(v,0,[])}
 return [...masks]}

function elimination(vs){let A=new Map;for(let x of vs)while(x){let k=x.toString(2).length-1;if(A.has(k))x^=A.get(k);else{A.set(k,x);break}}return x=>{for(let k of [...A.keys()].sort((a,b)=>b-a))if(x&bit(k))x^=A.get(k);return x}}
function coordinates(vs){let A=new Map;for(let [i,v]of vs.entries()){let x=v,y=bit(i);while(x){let k=x.toString(2).length-1;if(A.has(k)){let a=A.get(k);x^=a.x;y^=a.y}else{A.set(k,{x,y});break}}ok(x!==0n,'ind basis')}return x=>{let y=0n;for(let k of [...A.keys()].sort((a,b)=>b-a))if(x&bit(k)){let a=A.get(k);x^=a.x;y^=a.y}ok(!x,'coordinate span');return y}}
function independent(vs){let out=[];for(let x of vs)if(rank(out.concat(x))>out.length)out.push(x);return out}
function cost(G,c){return G.U.filter(es=>es.some(e=>bv(c,e))).length+4*G.a.slice(0,G.W).filter(es=>es.some(e=>bv(c,e))).length}

function solve(rows,rhs,n){let A=rows.map((x,i)=>x|(rhs[i]?bit(n):0n)),k=0,piv=[];for(let j=0;j<n;j++){let z=k;while(z<A.length&&!(A[z]&bit(j)))z++;if(z===A.length)continue;[A[k],A[z]]=[A[z],A[k]];for(let i=0;i<A.length;i++)if(i!==k&&(A[i]&bit(j)))A[i]^=A[k];piv.push(j);k++;}for(let i=k;i<A.length;i++)ok(!A[i],'consistent Kast equations');let x=0n;for(let i=0;i<k;i++)if(bv(A[i],n))x|=bit(piv[i]);return x}
function bits(n){return Array.from({length:n},(_,i)=>bit(i))}
function cup(G,c,d){let s=0;for(let es of G.a){let a=es.find(i=>G.E[i].c===0),b=es.find(i=>G.E[i].c===2);s^=bv(c,a)&bv(d,b)}return s}
function qvalue(G,ori,M0,c){ok(G.a.every(es=>!par(c&mask(es))),'cycle q');let rem=new Set(G.E.flatMap(e=>bv(c,e.id)?[e.id]:[])),q=0;
 while(rem.size){let e=G.E[[...rem][0]],start=e.l,v=start,prev=null,first=null,N=0,L=0;
  let route=[];do{let i=G.a[v].find(i=>rem.has(i)&&i!==prev);ok(i!==undefined,'cycle continuation');if(first===null)first=i;rem.delete(i);let edge=G.E[i],w=v===edge.l?G.W+edge.r:edge.l;route.push([v,i,w]);N^=(v>=G.W?1:0)^bv(ori,i);prev=i;v=w}while(v!==start);
  for(let k=0;k<route.length;k++){let [v,next]=route[k],prev=route[(k+route.length-1)%route.length][1],d=G.a[v].find(i=>bv(M0,i));if(d!==prev&&d!==next){
    let cyc=v<G.W?[0,2,1]:[0,1,2],ip=cyc.indexOf(G.E[prev].c),in0=cyc.indexOf(G.E[next].c),id=cyc.indexOf(G.E[d].c);
    let dis=(ip-in0+3)%3,ds=(id-in0+3)%3;if(ds<dis)L^=1;
  }}
  q^=N^L^1;
 }
 return q;
}
function signDetTerm(G,ori,M){let perm=Array(G.W),s=0;for(let e of G.E)if(bv(M,e.id)){perm[e.l]=e.r;s^=bv(ori,e.id)}for(let i=0;i<G.W;i++)for(let j=0;j<i;j++)if(perm[j]>perm[i])s^=1;return s}
function eachPM(G,visit){let L=G.a.slice(0,G.W);function rec(i,used,z){if(i===G.W){visit(z);return}for(let j of L[i]){let r=G.E[j].r;if(!bv(used,r))rec(i+1,used|bit(r),z|bit(j))}}rec(0,0n,0n)}
function syndrome(G,M){let x=0n;for(let i=0;i<G.W;i++)if(!par(M&mask(G.U[i])))x|=bit(i);return x}
function determinant(A){let B=A.map(x=>x.slice()),z=1n,sign=1n,n=B.length;for(let j=0;j<n-1;j++){let k=j;while(k<n&&B[k][j]===0n)k++;if(k===n)return 0n;if(k!==j){[B[j],B[k]]=[B[k],B[j]];sign=-sign}let p=B[j][j];for(let u=j+1;u<n;u++){for(let v=j+1;v<n;v++){let x=B[u][v]*p-B[u][j]*B[j][v];ok(x%z===0n,'Bareiss exact');B[u][v]=x/z}B[u][j]=0n;}z=p}return sign*B[n-1][n-1]}
function detSum(G,ori,t,a,drop=-1){let A=Array.from({length:G.W},()=>Array(G.W).fill(0n));for(let e of G.E)if(e.id!==drop)A[e.l][e.r]+=((bv(ori,e.id)^bv(t,e.id)^bv(a,e.u))?-1n:1n);return determinant(A)*(par(a)?-1n:1n)}
function localCubePartitions(){let es=[];for(let l=0;l<4;l++)for(let c=0;c<3;c++)es.push({id:es.length,l,r:(l+c+1)%4,c});let P=[];function rec(rem,parts){if(!rem.length){P.push(parts);return}let x=rem[0];for(let i=1;i<rem.length;i++)for(let j=i+1;j<rem.length;j++){let Q=[x,rem[i],rem[j]],E=Q.map(t=>es[t]);if(new Set(E.map(e=>e.l)).size!==3||new Set(E.map(e=>e.r)).size!==3)continue;rec(rem.filter(k=>!Q.includes(k)),parts.concat([Q]));}}
 rec(es.map(e=>e.id),[]);ok(P.length===56,'complete cube partitions');return P.map(parts=>{let E=es.map(e=>({...e,u:parts.findIndex(q=>q.includes(e.id))}));return finish(4,E)})
}

function contract(G,ref=1){let P=G.a.slice(0,G.W).map(es=>es.find(e=>G.E[e].c===ref)),inv=[];for(let e of P)inv[G.E[e].r]=G.E[e].l;let colors=[0,1,2].filter(c=>c!==ref),arcs=colors.map(c=>G.a.slice(0,G.W).map(es=>es.find(e=>G.E[e].c===c))),pi=arcs.map(a=>a.map(e=>inv[G.E[e].r]));ok(pi.every(a=>new Set(a).size===G.W),'two permutations');return {P,arcs,pi,W:G.W}}
function scan(D,k){let {pi,W}=D,ret=new Map,projected=0,reject=0,states=0,words=0;
 for(let p=1;p<=k;p++)for(let a=0;a<(1<<p);a++){words++;let word=Array.from({length:p},(_,j)=>a>>j&1),seen=new Uint8Array(W*p);states+=seen.length;
  for(let z=0;z<seen.length;z++)if(!seen[z]){let v=z,path=[];do{ok(!seen[v],'state permutation cycle');seen[v]=1;let j=v%p,u=Math.floor(v/p);path.push([u,word[j]]);v=pi[word[j]][u]*p+(j+1)%p}while(v!==z);projected++;
   let V=path.map(x=>x[0]);if(new Set(V).size!==V.length){reject++;continue}let c=0n;for(let [u,t]of path)c^=bit(D.P[u])^bit(D.arcs[t][u]);if(!ret.has(c))ret.set(c,{c,period:p,ell:path.length});else ok(ret.get(c).ell===path.length,'dedup projection');}
 }return {ret,projected,reject,states,words}
}
function exactPeriod(cols){for(let p=1;p<=cols.length;p++)if(cols.length%p===0&&cols.every((x,i)=>x===cols[i%p]))return p;throw Error('period')}
function enumerate(D){let ret=new Map,W=D.W;for(let root=0;root<W;root++){let seen=new Set([root]);function dfs(v,V,C){for(let t=0;t<2;t++){let u=D.pi[t][v];if(u===root){let cols=C.concat(t),vs=V,c=0n;for(let [i,v]of vs.entries())c^=bit(D.P[v])^bit(D.arcs[cols[i]][v]);ret.set(c,{c,p:exactPeriod(cols),ell:vs.length})}else if(u>=root&&!seen.has(u)){seen.add(u);dfs(u,V.concat(u),C.concat(t));seen.delete(u)}}}dfs(root,[root],[])}return ret}

function canon(V){let B=new Map;for(let v of V){let x=v;for(let i of [...B.keys()].sort((a,b)=>b-a))if(x&bit(i))x^=B.get(i);if(!x)continue;let i=x.toString(2).length-1;for(let [j,y]of B)if(y&bit(i))B.set(j,y^x);B.set(i,x)}return [...B.keys()].sort((a,b)=>b-a).map(i=>B.get(i))}
function inter(U,V){if(!U.length||!V.length)return [];let B=U.concat(V),m=Math.max(...B.map(x=>x.toString(2).length)),R=[];for(let j=0;j<m;j++)R.push(mask(B.flatMap((v,i)=>bv(v,j)?[i]:[])));let Z=rawKernel(R,B.length).V;return canon(Z.map(z=>U.reduce((s,v,i)=>s^(bv(z,i)?v:0n),0n)))}
function combPre(rows,ids,t){let A=new Map;for(let [i,v]of rows.entries()){let x=v,y=bit(ids[i]);for(let j of [...A.keys()].sort((a,b)=>b-a))if(x&bit(j)){let q=A.get(j);x^=q.x;y^=q.y}if(x)A.set(x.toString(2).length-1,{x,y})}let x=t,y=0n;for(let j of [...A.keys()].sort((a,b)=>b-a))if(x&bit(j)){let q=A.get(j);x^=q.x;y^=q.y}ok(!x,'cross row preimage');return y}
function key(C,L,q){return C.map(x=>x.toString(16)).join(',')+'|'+L.map(x=>x.toString(16)).join(',')+'|'+q}
function bankDP(F,D,cost,rootSplit=null){
 let n=D.length,all=(1n<<BigInt(n))-1n,ids=A=>Array.from({length:n},(_,i)=>i).filter(i=>bv(A,i)),width=0,widthBoundary=0,nodes=0,stateMax=0,merges=0,confReject=0,gainReject=0;
 function info(A){let B=all^A,idsA=ids(A),idsB=ids(B),U=canon(idsA.map(i=>D[i])),V=canon(idsB.map(i=>D[i])),W=inter(U,V),rho=rank(idsA.map(i=>F[i]&B)),bnd=idsA.filter(i=>F[i]&B).length+idsB.filter(i=>F[i]&A).length;let lambda=rho+W.length;width=Math.max(width,lambda);widthBoundary=Math.max(widthBoundary,bnd+W.length);return {A,B,idsA,idsB,W,rho}}
 function verifyState(S,A,rec){let inds=ids(S),C=canon(inds.map(i=>F[i]&A.B)),L=inter(canon(inds.map(i=>D[i])),A.W);ok(key(C,L,inds.length)===key(rec.C,rec.L,rec.q),'literal DP state');ok(rank(inds.map(i=>D[i]))===inds.length&&inds.every(i=>!(F[i]&S)),'actual stable gain-independent state')}
 function solve(I,root){let A=info(mask(I)),R=new Map;nodes++;
  function put(C,L,q,w,S){let K=key(C,L,q),v=R.get(K);if(!v||w<v.w){let V={C,L,q,w,S};verifyState(S,A,V);R.set(K,V)}}
  if(I.length===1){let i=I[0];put([],[],0,0,0n);if(D[i])put(canon([F[i]&A.B]),inter([D[i]],A.W),1,cost[i],bit(i))}
  else{let cut=root&&rootSplit!==null?rootSplit:Math.floor(I.length/2),L=solve(I.slice(0,cut),false),R0=solve(I.slice(cut),false),Xrows=L.A.idsA.map(i=>F[i]&R0.A.A);
   for(let u of L.R.values())for(let v of R0.R.values()){merges++;let Cr=canon(u.C.map(x=>x&R0.A.A)),Cc=canon(v.C.map(x=>x&L.A.A)),conf=false;for(let x of Cr){let pre=combPre(Xrows,L.A.idsA,x);if(Cc.some(y=>par(pre&y))){conf=true;break}}
    let direct=ids(u.S).some(i=>!!(F[i]&v.S));ok(conf===direct,'cross annihilation pairing exact');if(conf){confReject++;continue}
    let Lint=inter(u.L,v.L),GI=inter(canon(ids(u.S).map(i=>D[i])),canon(ids(v.S).map(i=>D[i])));ok(Lint.length===GI.length,'exact cross gain interface');if(Lint.length){gainReject++;continue}
    let C=canon(u.C.concat(v.C).map(x=>x&A.B)),G=inter(canon(u.L.concat(v.L)),A.W);put(C,G,u.q+v.q,u.w+v.w,u.S|v.S);
   }}
  stateMax=Math.max(stateMax,R.size);return {A,R}
 }
 if(!n)return {best:0,costs:[0],width:0,widthBoundary:0,nodes:0,stateMax:1,merges:0,confReject:0,gainReject:0};
 let sol=solve(Array.from({length:n},(_,i)=>i),true),cst=Array(n+1).fill(null);for(let v of sol.R.values())if(cst[v.q]===null||v.w<cst[v.q])cst[v.q]=v.w;return {best:Math.max(...cst.flatMap((x,i)=>x===null?[]:[i])),costs:cst,width,widthBoundary,nodes,stateMax,merges,confReject,gainReject}
}
function brute(F,D,cost){let n=D.length,R=Array(n+1).fill(null);for(let A=0n;A<(1n<<BigInt(n));A++){let I=Array.from({length:n},(_,i)=>i).filter(i=>bv(A,i));if(I.some(i=>F[i]&A))continue;if(rank(I.map(i=>D[i]))!==I.length)continue;let w=I.reduce((z,i)=>z+cost[i],0);if(R[I.length]===null||w<R[I.length])R[I.length]=w}return R}
let stats={abstractBanks:0,actualBanks:0,bicliques:0,weightedRankProfiles:0,nodes:0,merges:0,confReject:0,gainReject:0,submodChecks:0},abstract=[],actual=[],bicliques=[];
function compare(F,D,cost,name,arr){let a=bankDP(F,D,cost),b=brute(F,D,cost);ok(JSON.stringify(a.costs)===JSON.stringify(b),'exact weighted rank profile');stats.weightedRankProfiles+=a.costs.length;for(let t of ['nodes','merges','confReject','gainReject'])stats[t]+=a[t];arr.push({name,n:D.length,...a})}
let rng=20261229|0;function rnd(k){rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;return (rng>>>0)%k}
for(let z=0;z<128;z++){let n=4+rnd(6),r=1+rnd(6),F=Array(n).fill(0n),D=Array.from({length:n},()=>BigInt(rnd(1<<r))),cost=Array.from({length:n},()=>1+rnd(10));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(rnd(3)===0){F[i]|=bit(j);F[j]|=bit(i)}
 compare(F,D,cost,'abstract'+z,abstract);stats.abstractBanks++;
 // Fixed sampled submodularity and subspace rank identity checks.
 let all=(1n<<BigInt(n))-1n,lam=A=>{let B=all^A,ia=Array.from({length:n},(_,i)=>i).filter(i=>bv(A,i)),ib=Array.from({length:n},(_,i)=>i).filter(i=>bv(B,i)),rho=rank(ia.map(i=>F[i]&B)),joint=rank(ia.flatMap(i=>[bit(i),F[i]]))-ia.length;ok(rho===joint,'cutrank rank identity');return rho+rank(ia.map(i=>D[i]))+rank(ib.map(i=>D[i]))-rank(D)};
 for(let j=0;j<20;j++){let A=BigInt(rnd(1<<n)),B=BigInt(rnd(1<<n));ok(lam(A)+lam(B)>=lam(A&B)+lam(A|B)&&lam(A)===lam(all^A),'lambda symmetric submodular');stats.submodChecks++}
}
function gain(G,c){return G.U.reduce((s,es,i)=>s^(par(c&mask(es))?bit(i):0n),0n)}
function physicalBank(G){let D0=contract(G),E=[...scan(D0,2).ret.values()].sort((a,b)=>a.c<b.c?-1:1),verts=E.map(v=>{let V=0n;for(let e of G.E)if(bv(v.c,e.id))V|=bit(e.l)|bit(G.W+e.r);return V}),F=E.map((e,i)=>mask(E.flatMap((f,j)=>i!==j&&(verts[i]&verts[j])?[j]:[]))),D=E.map(e=>gain(G,e.c)),cost=E.map(e=>wt(e.c));return {F,D,cost}}
for(let [i,G]of localCubePartitions().entries()){let {F,D,cost}=physicalBank(G);compare(F,D,cost,'cube'+i,actual);stats.actualBanks++}
for(let p=1;p<=2;p++){let {F,D,cost}=physicalBank(stock(p));compare(F,D,cost,'hard'+p,actual);stats.actualBanks++}
for(let l of [4,8,16,32]){let n=2*l,F=Array.from({length:n},(_,i)=>i<l?((1n<<BigInt(l))-1n)<<BigInt(l):(1n<<BigInt(l))-1n),D=Array.from({length:n},(_,i)=>bit(i)),cost=Array.from({length:n},(_,i)=>1+(i%7)),a=bankDP(F,D,cost,l);
 ok(a.width===1&&a.widthBoundary>=l+1&&a.best===l,'dense conflict rankcut strict');for(let q=0;q<=l;q++){let w=Math.min(cost.slice(0,l).sort((x,y)=>x-y).slice(0,q).reduce((s,x)=>s+x,0),cost.slice(l).sort((x,y)=>x-y).slice(0,q).reduce((s,x)=>s+x,0));ok(a.costs[q]===w,'biclique weighted profile')}stats.bicliques++;for(let t of ['nodes','merges','confReject','gainReject'])stats[t]+=a[t];bicliques.push({n,width:a.width,boundary:a.widthBoundary,maxRank:a.best,maxStates:a.stateMax})}
return {stats,bicliques,actualSummary:{minWidth:Math.min(...actual.map(a=>a.width)),maxWidth:Math.max(...actual.map(a=>a.width)),hard:actual.slice(-2).map(a=>({name:a.name,n:a.n,width:a.width,best:a.best,stateMax:a.stateMax}))},abstractSummary:{minWidth:Math.min(...abstract.map(a=>a.width)),maxWidth:Math.max(...abstract.map(a=>a.width))},actual,abstract};})();text(result.stats);text(result.bicliques);text(result.actualSummary);store("combined_rank_bank_result",result);
