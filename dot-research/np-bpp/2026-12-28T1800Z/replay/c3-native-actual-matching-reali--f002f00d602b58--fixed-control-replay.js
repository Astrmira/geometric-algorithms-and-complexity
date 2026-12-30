// Fixed all56 cube U partitions, complete cycles active on some matching via PM pairs, coactivity vs geometric conflict.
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

function gain(G,c){return G.U.reduce((z,es,i)=>z^(par(c&mask(es))?bit(i):0n),0n)}
function cycleData(G,c){
 let es=G.E.filter(e=>bv(c,e.id)),verts=new Set;for(let e of es){verts.add(e.l);verts.add(G.W+e.r)}ok(verts.size===es.length&&[...verts].every(v=>G.a[v].filter(i=>bv(c,i)).length===2),'simple cycle degree');
 let e=es[0],u=e.l,start=u,prev=-1,A=0n,B=0n,k=0;
 do{let i=G.a[u].find(i=>bv(c,i)&&i!==prev);ok(i!==undefined,'cycle successor');let z=G.E[i],v=u===z.l?G.W+z.r:z.l;if(k++%2)B|=bit(i);else A|=bit(i);prev=i;u=v}while(u!==start);
 ok((A^B)===c&&k%2===0,'alternation');return {c,A,B,verts,d:gain(G,c)}
}

function forcedPM(G,F){for(let es of G.a)if(es.filter(i=>bv(F,i)).length>1)return false;let left=Array.from({length:G.W},()=>false),right=Array.from({length:G.W},()=>false);for(let e of G.E)if(bv(F,e.id)){left[e.l]=true;right[e.r]=true}
 let match=Array(G.W).fill(-1);function aug(l,seen){for(let e of G.a[l]){let r=G.E[e].r;if(right[r]||seen[r])continue;seen[r]=true;if(match[r]<0||aug(match[r],seen)){match[r]=l;return true}}return false}
 for(let l=0;l<G.W;l++)if(!left[l]&&!aug(l,Array(G.W).fill(false)))return false;return true
}
function split(G,c){let rem=c,out=[];while(rem){let e=G.E.find(e=>bv(rem,e.id)),v=e.l,start=v,prev=-1,mask0=0n;do{let i=G.a[v].find(i=>bv(rem,i)&&i!==prev);ok(i!==undefined,'diff cycle');mask0|=bit(i);rem^=bit(i);let z=G.E[i];v=v===z.l?G.W+z.r:z.l;prev=i}while(v!==start);out.push(mask0)}return out}
function bank(G,PMs){let S=new Set;for(let i=0;i<PMs.length;i++)for(let j=0;j<i;j++)for(let c of split(G,PMs[i]^PMs[j]))S.add(c);return [...S].sort((a,b)=>a<b?-1:1).map(c=>{let t=cycleData(G,c);t.active=PMs.reduce((s,M,i)=>s^(((M&t.A)===t.A||(M&t.B)===t.B)?bit(i):0n),0n);ok(t.active!==0n,'actual active bank');return t})}
function best(G,PMs,T,F){let maxRank=0,maxReach=0,bankRank=[],bankReach=[],states=0;let H=rank(T.map(t=>t.d));
 function reach(I){let total=0;for(let [j,M]of PMs.entries()){let A=I.flatMap(i=>bv(T[i].active,j)?[T[i]]:[]),used=new Set;for(let t of A)for(let v of t.verts){ok(!used.has(v),'conditional active disjoint');used.add(v)}let ds=A.map(t=>t.d),s=syndrome(G,M);if(rank(ds.concat(s))===ds.length){let co=coordinates(ds)(s),x=M;for(let i=0;i<A.length;i++)if(bv(co,i))x^=A[i].c;ok(exact(G,x),'actual conditional toggle target');total++}}return total}
 function rec(i,ids,Z,H0){states++;let r=ids.length,R=reach(ids);if(r>maxRank){maxRank=r;bankRank=ids.slice()}if(R>maxReach){maxReach=R;bankReach=ids.slice()}
  if(r===H)return;for(let j=i;j<T.length;j++)if(!(F[j]&Z)&&rank(H0.concat(T[j].d))>H0.length)rec(j+1,ids.concat(j),Z|bit(j),H0.concat(T[j].d));
 }rec(0,[],0n,[]);return {maxRank,maxReach,bankRank,bankReach,states}}
let stats={banks:0,PMs:0,cycles:0,overlapPairs:0,forceFeasibility:0,coactivityEdges:0,removedConflicts:0,sameReferencePairs:0,strictRankBanks:0,strictReachBanks:0,bankSubsets:0,activationChanges:0},census=[],firstRank=null,firstReach=null,firstChange=null;
for(let [idx,G]of localCubePartitions().entries()){
 let P=[];eachPM(G,M=>P.push(M));let T=bank(G,P),n=T.length,staticF=Array(n).fill(0n),dynF=Array(n).fill(0n),old=P.filter(M=>exact(G,M)).length;stats.banks++;stats.PMs+=P.length;stats.cycles+=n;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  let geo=[...T[i].verts].some(v=>T[j].verts.has(v));if(!geo)continue;staticF[i]|=bit(j);staticF[j]|=bit(i);stats.overlapPairs++;let possible=false;for(let x of [T[i].A,T[i].B])for(let y of [T[j].A,T[j].B]){stats.forceFeasibility++;if(forcedPM(G,x|y))possible=true}
  ok(possible===!!(T[i].active&T[j].active),'coactivity detection exact');
  if(possible){dynF[i]|=bit(j);dynF[j]|=bit(i);stats.coactivityEdges++}else{
   stats.removedConflicts++;for(let [k,M]of P.entries())if(bv(T[i].active,k)){let N=M^T[i].c;ok(G.a.every(es=>cnt(es,N)===1),'one active flip');let active2=(N&T[j].A)===T[j].A||(N&T[j].B)===T[j].B;if(active2){stats.activationChanges++;if(!firstChange)firstChange={idx,c1:T[i].c.toString(16),c2:T[j].c.toString(16),M:M.toString(16),after:N.toString(16)}}}
  }
 }
 for(let k=0;k<P.length;k++)for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(bv(T[i].active,k)&&bv(T[j].active,k)){ok(bv(staticF[i],j)===bv(dynF[i],j),'same reference equality');stats.sameReferencePairs++}
 let A=best(G,P,T,staticF),B=best(G,P,T,dynF);stats.bankSubsets+=A.states+B.states;ok(B.maxRank>=A.maxRank&&B.maxReach>=A.maxReach,'dynamic superset');if(B.maxRank>A.maxRank){stats.strictRankBanks++;if(!firstRank)firstRank={idx,rank:[A.maxRank,B.maxRank],bank:B.bankRank.map(i=>T[i].c.toString(16)),gains:B.bankRank.map(i=>T[i].d.toString(16))}}
 if(B.maxReach>A.maxReach){stats.strictReachBanks++;if(!firstReach)firstReach={idx,old,reach:[A.maxReach,B.maxReach],bank:B.bankReach.map(i=>T[i].c.toString(16)),gains:B.bankReach.map(i=>T[i].d.toString(16)),activated:B.bankReach.map(i=>T[i].active.toString(16))}}
 census.push({idx,n,old,staticMaxRank:A.maxRank,dynamicMaxRank:B.maxRank,staticMaxReach:A.maxReach,dynamicMaxReach:B.maxReach})
}
return {stats,firstRank,firstReach,firstChange,census};})();text(result.stats);text(result.firstRank);text(result.firstReach);text(result.firstChange);store("coactivity_bank_result",result);
