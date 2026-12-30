// Fixed fundamental-basis projection control (not a replay of the sparsity theorem), all 56 physical cube colorings and hard pairs p1..3.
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
function gain(G,c){return G.U.reduce((z,es,i)=>z^(par(c&mask(es))?bit(i):0n),0n)}
function cycleData(G,c){
 let es=G.E.filter(e=>bv(c,e.id)),verts=new Set;for(let e of es){verts.add(e.l);verts.add(G.W+e.r)}ok(verts.size===es.length&&[...verts].every(v=>G.a[v].filter(i=>bv(c,i)).length===2),'simple cycle degree');
 let e=es[0],u=e.l,start=u,prev=-1,A=0n,B=0n,k=0;
 do{let i=G.a[u].find(i=>bv(c,i)&&i!==prev);ok(i!==undefined,'cycle successor');let z=G.E[i],v=u===z.l?G.W+z.r:z.l;if(k++%2)B|=bit(i);else A|=bit(i);prev=i;u=v}while(u!==start);
 ok((A^B)===c&&k%2===0,'alternation');return {c,A,B,verts,d:gain(G,c)}
}
function signMoment(G,a,F,X){
 for(let es of G.a)if(es.filter(e=>bv(F,e)).length>1)return 0n;
 let A=Array.from({length:G.W},()=>Array(G.W).fill(0n));
 for(let e of G.E){let other=G.a[e.l].concat(G.a[G.W+e.r]).some(i=>i!==e.id&&bv(F,i));if(!other)A[e.l][e.r]+=BigInt(X[e.id])*(bv(a,e.u)?-1n:1n)}
 return determinant(A)*(par(a)?-1n:1n);
}


function splitEven(G,z){ok(G.a.every(es=>!(cnt(es,z)%2)),'literal even graph');let rem=z,C=[];while(rem){let first=G.E.find(e=>bv(rem,e.id)),todo=[first.l],seen=new Set(todo),c=0n;
 for(let v of todo)for(let i of G.a[v])if(bv(rem,i)){c|=bit(i);let e=G.E[i],w=v===e.l?G.W+e.r:e.l;if(!seen.has(w)){seen.add(w);todo.push(w)}}
 ok(wt(c)===seen.size&&[...seen].every(v=>cnt(G.a[v],c)===2),'projected simple cycle; parallels allowed');C.push(c);rem^=c;}
 ok(C.reduce((s,c)=>s^c,0n)===z,'partition equality');return C;}
function overlap(N,C){return Math.max(0,...Array.from({length:N},(_,i)=>C.filter(c=>bv(c,i)).length))}
function subdivBasis(G){let n=2*G.W+G.E.length,P=[],a=Array.from({length:n},()=>[]);for(let e of G.E){let z=2*G.W+e.id;for(let endpoints of [[e.l,z],[z,G.W+e.r]]){let i=P.length;P.push(endpoints);for(let v of endpoints)a[v].push(i)}}
 ok(new Set(P.map(es=>es.join(','))).size===P.length,'simple subdivision graph');
 let par=Array(n).fill(-1),pe=Array(n).fill(-1),dep=Array(n).fill(0),trees=new Set,ncomp=0;
 for(let r=0;r<n;r++)if(par[r]<0){ncomp++;par[r]=r;let q=[r];for(let v of q)for(let i of a[v]){let w=P[i][0]===v?P[i][1]:P[i][0];if(par[w]<0){par[w]=v;pe[w]=i;dep[w]=dep[v]+1;trees.add(i);q.push(w)}}}
 let B=[];for(let [i,[v0,w0]]of P.entries())if(!trees.has(i)){let z=bit(i),v=v0,w=w0;while(v!==w){if(dep[v]>=dep[w]){z^=bit(pe[v]);v=par[v]}else{z^=bit(pe[w]);w=par[w]}}B.push(z)}
 ok(B.length===P.length-n+ncomp&&rank(B)===B.length&&B.every(z=>a.every(es=>!(cnt(es,z)%2))),'actual subdivided fundamental basis');
 let base=B.map(z=>G.E.reduce((s,e)=>{ok(bv(z,2*e.id)===bv(z,2*e.id+1),'both half edges');return s^(bv(z,2*e.id)?bit(e.id):0n)},0n));
 let C=base.flatMap(z=>splitEven(G,z)),k=overlap(G.E.length,base),K=rawKernel(G.a.map(mask),G.E.length).V;
 ok(rank(C)===B.length&&K.length===B.length&&overlap(P.length,B)===k&&overlap(G.E.length,C)===k,'literal rank and overlap equality');
 ok(C.every(c=>!elimination(K)(c))&&K.every(c=>!elimination(C)(c)),'complete projected cycle span');
 return {B,base,C,k,ncomp};
}
function setup2(G){let Q=subdivBasis(G),T=[],ds=[];for(let c of Q.C){let t=cycleData(G,c);if(rank(ds.concat(t.d))>ds.length){T.push(t);ds.push(t.d)}}
 ok(rank(Q.C.map(c=>gain(G,c)))===ds.length,'complete gain image');let B=ds.slice();for(let j=0;j<G.W;j++)if(rank(B.concat(bit(j)))>B.length)B.push(bit(j));let coord=coordinates(B),cm=Array(ds.length).fill(0n);for(let j=0;j<G.W;j++){let z=coord(bit(j));for(let i=0;i<cm.length;i++)if(bv(z,i))cm[i]|=bit(j)}
 return {...Q,T,ds,B,coord,cm,kGain:overlap(G.E.length,T.map(t=>t.c))};
}
function back(G,Q,M,gated){let b=Q.coord(syndrome(G,M));ok((b>>BigInt(Q.ds.length))===0n,'all PM syndrome in gain H');let rep=M,t=0n,active=0;
 for(let [i,g]of Q.T.entries()){let a=(M&g.A)===g.A,bb=(M&g.B)===g.B;ok(!(a&&bb),'exclusive activation');active+=Number(a||bb);if(bv(b,i)){if(!gated||a||bb)rep^=g.c;else t^=bit(i)}}
 let sy=Q.ds.reduce((z,d,i)=>z^(bv(t,i)?d:0n),0n);ok(sy===syndrome(G,rep)&&G.a.every(es=>cnt(es,rep)%2===1),'physical recourse odd and U gain');if(!gated)ok(!sy&&!t,'unconditional U exact parity');
 let L=G.a.slice(0,G.W),R=G.a.slice(G.W),bad=L.flatMap((es,j)=>cnt(es,rep)===3?[j]:[]),a=bad.length;ok(a===R.filter(es=>cnt(es,rep)===3).length&&wt(rep)===G.W+2*a,'balanced LR counts');
 let score=4*a+Q.ds.reduce((s,d,i)=>s+bv(t,i)*wt(d),0),word=rep;
 for(let j of bad){let es=L[j].filter(e=>bv(word,e));ok(es.length===3,'trim original bad L');word^=bit(es[0])^bit(es[1]);}
 ok(wt(word)===G.W&&L.every(es=>cnt(es,word)===1)&&defect(G,word)<=wt(sy)+4*a&&defect(G,word)<=score,'legal parity trim');
 let pack=rep;for(let es of G.a.concat(G.U)){let q=es.filter(e=>bv(pack,e));for(let j=1;j<q.length;j++)pack^=bit(q[j]);}
 ok(G.a.concat(G.U).every(es=>cnt(es,pack)<=1)&&wt(pack)<=G.W&&defect(G,pack)<=3*score,'legal row-disjoint packing');
 ok(exact(G,rep)===(t===0n&&a===0),'zero exactly physical target');if(exact(G,M))ok(!score&&rep===M,'target unchanged');
 return {M,b,rep,t,a,active,score,wordD:defect(G,word),packD:defect(G,pack)};
}

function compile(logical){let M=logical.length,vars=[...new Set(logical.flat())],occ=new Map(vars.map(v=>[v,[]])),O=[];
 for(let [a,q]of logical.entries())for(let [b,v]of q.entries()){let j=occ.get(v).length,o={a,b,v,j,id:O.length};O.push(o);occ.get(v).push(o);}
 let E=[],get=(o,r)=>3*o.id+r;for(let o of O)for(let r=0;r<3;r++)E.push({type:'clone',o:o.id,v:o.v,j:o.j,r,id:E.length});
 let rows=[[],[],[]],data=[];function row(color,es,meta){ok(es.length===3&&new Set(es).size===3,'literal distinct material IDs per row');rows[color].push(es);data.push({color,es,...meta})}
 for(let a=0;a<M;a++)for(let r=0;r<3;r++)row(r,O.filter(o=>o.a===a).map(o=>get(o,r)),{type:'payload',a,r});
 let groups=[];for(let [v,J]of occ){let d=J.length;for(let k=0;k<d;k++)for(let side of ['left','right']){let j=(k+d-1)%d,os=side==='left'?[J[k],J[k],J[j]]:[J[j],J[k],J[k]],ids=os.map((o,r)=>get(o,r)),p=E.length,q=p+1;
 E.push({id:p,type:'p',v,k,side},{id:q,type:'q',v,k,side});groups.push({v,k,side,p,q,ids,atomOcc:J[j].id});
 for(let r=0;r<3;r++)row((r+(side==='left'?1:2))%3,[ids[r],p,q],{type:'group',v,k,side,r,p,q});}}
 let N=E.length,A=rows.flat(),own=Array.from({length:N},()=>Array(3));
 for(let c=0;c<3;c++)for(let [j,q]of rows[c].entries())for(let i of q){ok(own[i][c]===undefined,'one owner each dual color');own[i][c]=j}
 ok(N===21*M&&rows.every(q=>q.length===7*M)&&new Set(A.map(q=>q.slice().sort((a,b)=>a-b).join(','))).size===N,'actual compiler counts distinct row scopes');
 let atoms=Array(N).fill(-1),n=0;for(let i=0;i<N;i++)if(atoms[i]<0){let Q=[i];atoms[i]=n;for(let e of Q)for(let c of [0,2])for(let j of rows[c][own[e][c]])if(atoms[j]<0){atoms[j]=n;Q.push(j)}n++}
 ok(n===M,'canonical constant atoms');let ids=Array.from({length:n},(_,i)=>E.filter(e=>atoms[e.id]===i).map(e=>e.id)),source=ids.map(es=>{let a=new Set(es.map(i=>E[i].type==='clone'?O[E[i].r===1?occ.get(E[i].v)[(E[i].j+occ.get(E[i].v).length-1)%occ.get(E[i].v).length].id:E[i].o].a:O[groups.find(g=>g.p===i||g.q===i).atomOcc].a));ok(a.size===1,'all atom labels actual source row');return [...a][0]});ok(new Set(source).size===M&&ids.every(es=>es.length===21),'atom size21');
 return {M,N,vars,occ,O,E,rows,A,own,groups,atoms,ids,source,logical};
}

function solve2(A,b,n){let T=A.map((x,i)=>x|(b[i]?bit(n):0n)),k=0,piv=[];for(let j=0;j<n;j++){let i=k;while(i<T.length&&!bv(T[i],j))i++;if(i===T.length)continue;[T[k],T[i]]=[T[i],T[k]];for(let l=0;l<T.length;l++)if(l!==k&&bv(T[l],j))T[l]^=T[k];piv.push(j);k++}if(T.slice(k).some(z=>bv(z,n)))return null;let x=0n;for(let [i,j]of piv.entries())if(bv(T[i],n))x|=bit(j);return x}
function mul(a,b){let z=0;while(b){if(b&1)z^=a;b>>=1;a<<=1;if(a&16)a^=19}return z}
function pow(a,n){let z=1;while(n){if(n&1)z=mul(z,a);a=mul(a,a);n>>=1}return z}
function inv(a){ok(a,'nonzero field denominator');return pow(a,14)}
function pf(A){let z=1,n=A.length;ok(n%2===0,'even alternating size');for(let k=0;k<n;k+=2){let p=k+1;while(p<n&&!A[k][p])p++;if(p===n)return 0;if(p!==k+1){[A[p],A[k+1]]=[A[k+1],A[p]];for(let j=0;j<n;j++)[A[j][p],A[j][k+1]]=[A[j][k+1],A[j][p]]}let x=A[k][k+1],u=inv(x);z=mul(z,x);for(let i=k+2;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]^=mul(u,mul(A[k][i],A[k+1][j])^mul(A[k][j],A[k+1][i]));A[j][i]=A[i][j];}}
 return z}
function compatible(P,n){let pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);function w(a,b){return mask(pairs.flatMap(([i,j],k)=>((bv(a,i)&bv(b,j))^(bv(a,j)&bv(b,i)))?[k]:[]))}
 let A=[],B=[];for(let p of P){A.push(w(p[0],p[1]));B.push(1);}for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)if(rank(P[i].concat(P[j]))===4)for(let a of P[i])for(let b of P[j]){A.push(w(a,b));B.push(0)}
 let z=solve2(A,B,pairs.length);if(z===null)return null;return (a,b)=>par(z&w(a,b));}
function diagPf(P,form,w){let V=P.flat(),C=Array.from({length:V.length},()=>Array(V.length).fill(0));for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){let t=form(V[i],V[j]),a=i%2===0?w[Math.floor(i/2)]:1,b=j%2===0?w[Math.floor(j/2)]:1;C[i][j]=t?mul(a,b):0;if(i%2===0&&j===i+1)C[i][j]^=1;C[j][i]=C[i][j]}return pf(C)}
function quot(q){if(!q)return x=>x;let i=q.toString(2).length-1;return x=>bv(x,i)?x^q:x;}
let seed=20261229>>>0;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>12)&15}
let stats={abstractBanks:0,abstractChecks:0,formFailures:0,weightedChecks:0,actualChoices:0,extracted:0};
let Pbad=[[1n,2n],[1n,4n],[1n,6n]];ok(compatible(Pbad,3)===null,'strict no compatible alternating form');
function abstract(n,P,q){let F=compatible(P,n);if(!F){stats.formFailures++;return false}let Q=quot(q),P2=P.map(p=>p.map(Q)),keep=P2.flatMap((p,j)=>rank(p)===2?[j]:[]),F2=q?compatible(keep.map(j=>P2[j]),n):null;if(q&&!F2){stats.formFailures++;return false}
 stats.abstractBanks++;
 for(let t=0;t<4;t++){let w=P.map(rand),sum=0;for(let z=0;z<(1<<P.length);z++){let S=P.flatMap((a,i)=>z>>i&1?a:[]);if(rank(S)!==S.length||elimination(S)(q))continue;let a=1;for(let i=0;i<P.length;i++)if(z>>i&1)a=mul(a,w[i]);sum^=a}
 let f=diagPf(P,F,w);if(q)f^=diagPf(keep.map(j=>P2[j]),F2,keep.map(j=>w[j]));ok(f===sum,'actual abstract weighted independent plane containment');stats.abstractChecks++}
 return true}
for(let n=2;n<=6;n++)for(let s=0;s<20;s++){let P=[];for(let i=0;i<4;i++){let a=BigInt(rand()%(1<<Math.min(n,4))),b=BigInt(rand()%(1<<Math.min(n,4)));if(rank([a,b])===2)P.push([a,b]);}if(P.length)abstract(n,P,BigInt(rand()% (1<<Math.min(n,4))));}
for(let n of [2,4,6,8,10,12]){let P=Array.from({length:n/2},(_,i)=>[bit(2*i),bit(2*i+1)]);ok(abstract(n,P,n>2?bit(0):0n),'favorable disjoint rank');}
function makeSource(n){let q=[];for(let j=0;j<n;j++){q.push(['t'+j,'v'+j,'v'+j]);q.push(['t'+j,'v'+j,'v'+((j+1)%n)]);}return q}
function actual(n){let C=compile(makeSource(n)),{M,N,E,O,occ,groups,ids,source,atoms,rows}=C;let tables=Array.from({length:M},()=>[]);for(let a=0;a<M;a++)for(let j=0;j<3;j++){let o=O.find(o=>o.a===a&&o.b===j),z=0n;for(let e of E){if(e.type==='clone'){let o0=e.r===1?occ.get(e.v)[(e.j+occ.get(e.v).length-1)%occ.get(e.v).length]:O[e.o];if(o0.id===o.id)z|=bit(e.id)}else if(e.type==='q'){let g=groups.find(g=>g.q===e.id);if(g.atomOcc!==o.id&&O[g.atomOcc].a===a)z|=bit(e.id);}}
 ok(rows[0].concat(rows[2]).filter(es=>source[atoms[es[0]]]===a).every(es=>cnt(es,z)===1),'actual local LU canonical perfect matching');let v=mask(rows[1].flatMap((es,i)=>par(mask(es)&z)?[i]:[]));tables[a].push({z,v});}
 let zero=tables.reduce((a,T)=>a^T[0].v,0n),target=(1n<<BigInt(rows[1].length))-1n;ok(zero===target,'baseline first occurrence exact');let order=tables.map((T,i)=>i===0?[1,0,2]:[0,1,2]),base=tables.reduce((z,T,i)=>z^T[order[i][0]].v,0n),q=target^base,labels=tables.map((T,i)=>[T[order[i][0]].v^T[order[i][1]].v,T[order[i][0]].v^T[order[i][2]].v]);ok(q===labels[0][0]&&q!==0n&&rank(labels.flat())===2*M-1,'actual nonzero target shift and high rank');
 let R=rows[1].length,Qu=quot(q);
 function make(quotient){let A=labels.map(P=>P.map(quotient)),f=[];for(let i=0;i<M;i++){let D=A[i].filter(x=>x),b=D.map(()=>1);for(let j=0;j<i;j++)for(let x of A[j])if(x){D.push(x);b.push(0)}let u=solve2(D,b,R);ok(u!==null,'mechanically triangular dual functional');f.push(u);}
 let P=[],J=[];for(let i=0;i<M;i++)for(let j=0;j<2;j++)if(A[i][j]){P.push([A[i][j],bit(R+i)]);J.push({i,j})}
 let mask0=(1n<<BigInt(R))-1n,form=(x,y)=>{let a=x&mask0,b=y&mask0,u=x>>BigInt(R),v=y>>BigInt(R),z=0;for(let i=0;i<M;i++){if(bv(u,i))z^=par(f[i]&b);if(bv(v,i))z^=par(f[i]&a)}return z};
 return {P,J,form,f};}
 let U=make(x=>x),V=make(Qu);
 function evalPoly(w){let d=w.map(x=>x[0]^x[1]^x[2]);if(d.some(x=>!x))throw Error('zero denominator in fixed test');let scale=d.reduce(mul,1),I=diagPf(U.P,U.form,U.J.map(({i,j})=>mul(w[i][j+1],inv(d[i])))),Q=diagPf(V.P,V.form,V.J.map(({i,j})=>mul(w[i][j+1],inv(d[i]))));return mul(scale,I^Q);}
 let P=[];function rec(i,v,choices,x){if(i===M){stats.actualChoices++;if(v===target){ok(C.rows.flat().every(es=>cnt(es,x)===1),'actual exact physical selector tuple');P.push({choices,x});}return}for(let j=0;j<3;j++){let a=tables[i][order[i][j]];rec(i+1,v^a.v,choices.concat(j),x|a.z)}}rec(0,0n,[],0n);ok(P.length===1,'unique true selector choice actual');
 let points=[],nonzero=0;for(let s=0;s<8;s++){let w=Array.from({length:M},()=>{let a=rand(),b=rand(),d=1+rand()%15;return [d^a^b,a,b]}),x=evalPoly(w),y=P.reduce((z,t)=>z^t.choices.reduce((a,j,i)=>mul(a,w[i][j]),1),0);ok(x===y,'actual weighted exact parity coefficient');stats.weightedChecks++;if(x){nonzero++;points.push(w);}}
 ok(points.length,'fixed ordinary PIT hit');let w=points[0].map(x=>x.slice()),sel=[];for(let i=0;i<M;i++){let old=w[i].slice(),hit=false;for(let j=0;j<3;j++)if(old[j]){w[i]=[0,0,0];w[i][j]=old[j];if(evalPoly(w)){sel.push(j);hit=true;break}}ok(hit,'exact nonzero child after forcing one choice');}
 let Z=sel.reduce((z,j,i)=>z|tables[i][order[i][j]].z,0n);ok(C.rows.flat().every(es=>cnt(es,Z)===1),'literal actual allrow exact extracted');stats.extracted++;
 return {n,M,N,rank:rank(labels.flat()),target:q.toString(16),planeFull:U.P.length,planeQuot:V.P.length,nonzero,trueChoices:P.length,selected:sel};
}
let actuals=[2,3,4].map(actual);return {stats,actuals,incompatible:Pbad.map(P=>P.map(v=>v.toString(16)))};})();text(result);store("symplectic_parity_result",result);
