// Fixed all56 cube U partitions plus hard-pair chains p=1..3 full PM census; conditional-active cycle orbit quotient.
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
function greedy(G){let bank=allcycles4(G).map(c=>cycleData(G,c)).sort((a,b)=>a.c<b.c?-1:1),T=[],used=new Set,H=[];for(let a of bank)if(![...a.verts].some(v=>used.has(v))&&rank(H.concat(a.d))>H.length){T.push(a);H.push(a.d);for(let v of a.verts)used.add(v)}
 for(let a of bank)ok([...a.verts].some(v=>used.has(v))||rank(H.concat(a.d))===H.length,'greedy maximal');return T}
function quotient(G,T){
 let ds=T.map(t=>t.d),B=ds.slice(),used=new Set;for(let t of T)for(let v of t.verts){ok(!used.has(v),'disjoint');used.add(v)}ok(rank(ds)===ds.length,'independent gain');
 for(let j=0;j<G.W;j++)if(rank(B.concat(bit(j)))>B.length)B.push(bit(j));ok(B.length===G.W,'basis');let coord=coordinates(B),d=ds.length,cm=Array(G.W).fill(0n);
 for(let j=0;j<G.W;j++){let v=coord(bit(j));for(let i=0;i<G.W;i++)if(bv(v,i))cm[i]|=bit(j)}
 return {T,ds,B,coord,d,cm}
}
function spec(G,Q,M){let s=syndrome(G,M),b=Q.coord(s),a=0n,st=b,rep=M;
 for(let [i,T]of Q.T.entries()){let aa=(M&T.A)===T.A,bb=(M&T.B)===T.B;ok(!(aa&&bb),'exclusive active modes');if(aa||bb){a|=bit(i);if(bv(b,i))rep^=T.c;st&=~bit(i)}}
 let reconstructed=Q.B.reduce((z,x,i)=>z^(bv(st,i)?x:0n),0n),W=Q.B.reduce((z,x,i)=>z+(bv(st,i)?wt(x):0),0);
 ok(G.a.every(es=>cnt(es,rep)===1)&&syndrome(G,rep)===reconstructed&&wt(reconstructed)<=W,'actual toggle backfill');
 let pack=0n,n0=0;for(let es of G.U){let e=es.find(e=>bv(rep,e));if(e===undefined)n0++;else pack|=bit(e)}
 ok(defect(G,pack)===3*n0&&wt(pack)<=G.W&&G.a.concat(G.U).every(es=>cnt(es,pack)<=1)&&defect(G,pack)<=3*W,'actual weighted bound');return {s,b,a,st,rep,reconstructed,W,D:defect(G,pack)}
}
function featTerms(Q,j){let arr=[];let f=[0n];if(j<Q.d)f.push(Q.T[j].A,Q.T[j].B);for(let [i,v]of f.entries())for(let k=0;k<2;k++)arr.push({a:k?Q.cm[j]:0n,F:v,sg:(i? -1:1)*(k?-1:1)});return arr}
function signMoment(G,a,F,X){
 for(let es of G.a)if(es.filter(e=>bv(F,e)).length>1)return 0n;
 let A=Array.from({length:G.W},()=>Array(G.W).fill(0n));
 for(let e of G.E){let other=G.a[e.l].concat(G.a[G.W+e.r]).some(i=>i!==e.id&&bv(F,i));if(!other)A[e.l][e.r]+=BigInt(X[e.id])*(bv(a,e.u)?-1n:1n)}
 return determinant(A)*(par(a)?-1n:1n);
}
let stats={banks:0,PMs:0,activatedChecks:0,explicitToggleModes:0,orbitStates:0,weightedNearChecks:0,greedyBankChecks:0,symbolicMomentChecks:0,detTerms:0,facePMs:0},cube=[],hard=[];
function run(G,T,full){let Q=quotient(G,T),PMs=[],zeros=0,old=0,activeAll=0,states=new Set;
 eachPM(G,M=>{stats.PMs++;let s=spec(G,Q,M);if(!s.s)old++;if(!s.st)zeros++;if(wt(s.a)===Q.d)activeAll++;stats.activatedChecks+=Q.d;
  let yes=false,act=Q.T.flatMap((t,i)=>bv(s.a,i)?[t.c]:[]);for(let b=0;b<2**act.length;b++){let x=M;for(let i=0;i<act.length;i++)if(b>>i&1)x^=act[i];ok(G.a.every(es=>cnt(es,x)===1),'all active toggles PM');if(!syndrome(G,x))yes=true;stats.explicitToggleModes++}
  ok(yes===(!s.st),'exact quotient');stats.weightedNearChecks++;states.add(s.st.toString());PMs.push({M,...s})
 });
 stats.orbitStates+=states.size;
 if(full){ // exact P(S*)=1-wt(S*) squared moment, independently expanded through forced-edge chars
  let X=G.E.map(e=>1+(e.id%3)),z=4n*signMoment(G,0n,0n,X);stats.detTerms++;
  for(let i=0;i<G.W;i++){let A=featTerms(Q,i);for(let t of A){z-=2n*BigInt(t.sg)*signMoment(G,t.a,t.F,X);stats.detTerms++}
   for(let j=i+1;j<G.W;j++)for(let t of A)for(let u of featTerms(Q,j)){z+=2n*BigInt(t.sg*u.sg)*signMoment(G,t.a^u.a,t.F|u.F,X);stats.detTerms++}}
  // 4*(1 - sum y + 2 sum y_i y_j), each coordinate denomin 2.
  let direct=0n;for(let v of PMs){let c=BigInt(1-wt(v.st)),w=G.E.reduce((a,e)=>a*(bv(v.M,e.id)?BigInt(X[e.id]):1n),1n);direct+=4n*c*c*w*(signDetTerm(G,0n,v.M)?-1n:1n)}
  ok(z===direct,'exact forced-edge determinant moment');stats.symbolicMomentChecks++;
 }
 stats.banks++;return {d:Q.d,PMs:PMs.length,oldTargets:old,modifiedTargets:zeros,activeAll,states:states.size,Q}
}
for(let [i,G]of localCubePartitions().entries()){let T=greedy(G),R=run(G,T,true);stats.greedyBankChecks++;cube.push({id:i,rank:R.d,old:R.oldTargets,modified:R.modifiedTargets,states:R.states.size??R.states})}
for(let p=1;p<=3;p++){let G=stock(p),T=[],t=0n,union=0n;for(let h=0;h<2*p;h++){let r=0x780n<<BigInt(12*h);T.push(cycleData(G,r));t|=0x48cn<<BigInt(12*h);union|=r}union|=t;let R=run(G,T,false),gre=greedy(G);ok(R.oldTargets===1&&R.modifiedTargets===2**(2*p),'strict orbit count');ok(gre.length*5>=T.length,'greedy comparator factor');stats.greedyBankChecks++;
 let face=0;eachPM(G,M=>{if((M&union)===M){let v=spec(G,R.Q,M);ok(!v.st&&wt(v.a)===T.length,'all fixed face representatives collapsed');face++;stats.facePMs++}});ok(face===2**(2*p),'face support exact');
 hard.push({p,N:G.E.length,rank:R.d,PMs:R.PMs,old:R.oldTargets,modified:R.modifiedTargets,activeAll:R.activeAll,states:R.states,greedyRank:gre.length,facePMs:face})}
return {stats,cube,hard};})();text(result.stats);text(result.hard);store("active_orbit_result",result);
