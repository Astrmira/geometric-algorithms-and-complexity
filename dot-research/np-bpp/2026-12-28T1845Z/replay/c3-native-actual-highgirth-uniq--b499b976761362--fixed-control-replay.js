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

const base=localCubePartitions()[2],N0=12,edges=[],a=Array.from({length:24},()=>[]);
for(let [r,es]of base.a.concat(base.U).entries())for(let e of es){let i=edges.length,t=12+e;edges.push({id:i,r,t,e});a[r].push(i);a[t].push(i)}
function cycles(max){let D=new Map;for(let start=0;start<24;start++){let seen=new Set([start]);function rec(v,C){for(let i of a[v]){if(C.some(x=>x.i===i))continue;let e=edges[i],w=v===e.r?e.t:e.r,step={i,s:v===e.r?1:-1};if(w===start&&C.length>=2){let path=C.concat(step),k=path.map(x=>x.i).sort((a,b)=>a-b).join(',');if(!D.has(k))D.set(k,path);continue;}if(w<start||seen.has(w)||C.length+1>=max)continue;seen.add(w);rec(w,C.concat(step));seen.delete(w)}}rec(start,[])}return [...D.values()]}
let all=cycles(12),g0=Math.min(...all.map(c=>c.length)),short=all.filter(c=>c.length<2*g0),groups=edges.map(e=>short.filter(c=>Math.max(...c.map(x=>x.i))===e.id));
function makeField(j){let q=3**(j-1),d=2*q,P=bit(d)|bit(q)|1n,top=bit(d);function mul(a,b){let c=0n;while(b){if(b&1n)c^=a;b>>=1n;a<<=1n;if(a&top)a^=P}return c}function pow(a,n){let z=1n;while(n){if(n%2)z=mul(z,a);a=mul(a,a);n=Math.floor(n/2)}return z}ok(pow(2n,3*q)===1n&&pow(2n,q)!==1n,'primitive cyclotomic root');return {q,d,P,mul,pow}}
let volt=edges.map(()=>0),stages=[],surv=short.slice(),detChecks=0;
let match=[];for(let r=0;r<12;r++){let e=a[r].find(i=>Math.floor(edges[i].e/3)===r);if(e!==undefined){}}
function pmBase(){let M=Array(12).fill(-1);function rec(r,used){if(r===12)return true;for(let i of a[r]){let e=edges[i].e;if(bv(used,e))continue;M[r]=i;if(rec(r+1,used|bit(e)))return true;}return false}ok(rec(0,0n),'literal incidence PM');return M}
match=pmBase();let matchSet=new Set(match);
for(let j=1;j<=Math.ceil(Math.log2(Math.max(...groups.map(c=>c.length))+1));j++){
 let F=makeField(j),q=F.q,weights=edges.map(e=>[0,1,2].map(d=>F.pow(2n,volt[e.id]+q*d))),digit=edges.map(()=>0),present=new Set(match);
 function nonsing(){detChecks++;let A=Array.from({length:12},()=>Array(12).fill(0n));for(let e of edges)if(present.has(e.id))A[e.r][e.e]^=weights[e.id][digit[e.id]];
  for(let k=0;k<12;k++){let p=k;while(p<12&&!A[p][k])p++;if(p===12)return false;[A[k],A[p]]=[A[p],A[k]];for(let i=k+1;i<12;i++)if(A[i][k]){let b=A[i][k],d=A[k][k];for(let l=k+1;l<12;l++)A[i][l]=F.mul(d,A[i][l])^F.mul(b,A[k][l]);A[i][k]=0n}}
  return true;
 }
 ok(nonsing(),'reference matching-only invertible');for(let e of edges)if(!present.has(e.id)){present.add(e.id);let d=[0,1,2].find(z=>{digit[e.id]=z;return nonsing()});ok(d!==undefined,'full field completion')}
 let next=[],before=surv.length;
 for(let e of edges){let G=groups[e.id].filter(c=>surv.includes(c)),allowed=[];
  for(let d=0;d<3;d++){digit[e.id]=d;if(nonsing()){let S=G.filter(c=>{let v=c.reduce((s,x)=>s+x.s*(volt[x.i]+q*digit[x.i]),0);return v%(3*q)===0});allowed.push({d,S})}}
  ok(allowed.length>=2,'at least two allowable digits');allowed.sort((a,b)=>a.S.length-b.S.length||a.d-b.d);digit[e.id]=allowed[0].d;ok(allowed[0].S.length<=G.length/2,'edge-local half');next.push(...allowed[0].S)
 }
 ok(nonsing(),'primitive block final invertible');volt=volt.map((v,i)=>v+q*digit[i]);let actual=short.filter(c=>c.reduce((s,x)=>s+x.s*volt[x.i],0)%(3*q)===0);
 ok(actual.length===next.length&&actual.every(c=>next.includes(c)),'actual short-cycle zero list');surv=next;stages.push({j,L:3*q,before,after:surv.length,degree:F.d,maxGroup:Math.max(...groups.map(c=>c.filter(x=>surv.includes(x)).length))});
 if(!surv.length)break;
}
ok(!surv.length,'all short cycles killed');let L=stages.at(-1).L,W=4*L,by=new Map(edges.map(e=>[e.r+','+e.e,volt[e.id]])),E=[];
for(let e of base.E)for(let t=0;t<L;t++)E.push({id:e.id*L+t,l:e.l*L+(t-by.get(e.l+','+e.id)+L)%L,r:e.r*L+(t-by.get(4+e.r+','+e.id)+L)%L,u:e.u*L+(t-by.get(8+e.u+','+e.id)+L)%L,c:e.c});
let G=finish(W,E),N=G.E.length;
let kernel=rawKernel(base.rows,12).V.map(z=>base.E.reduce((s,e)=>s^(bv(z,e.id)?((1n<<BigInt(L))-1n)<<BigInt(e.id*L):0n),0n)),rr=rank(G.rows);ok(rr===N-2&&kernel.every(z=>G.rows.every(a=>!par(a&z)))&&rank(kernel)===2,'literal full physical GF2 rank and repeated kernel');
function incidence(G){let A=Array.from({length:2*G.E.length},()=>[]);for(let [r,es]of G.a.concat(G.U).entries())for(let e of es){let v=G.E.length+e;A[r].push(v);A[v].push(r)}return A}
function girthBound(G,max){let A=incidence(G),n=A.length,dep=new Int32Array(n),prev=new Int32Array(n),seen=new Int32Array(n),min=max+1,stamp=0;
 for(let r=0;r<n;r++){stamp++;let Q=[r];seen[r]=stamp;dep[r]=0;prev[r]=-1;for(let v of Q){if(dep[v]>Math.floor(max/2))continue;for(let w of A[v])if(seen[w]!==stamp){seen[w]=stamp;dep[w]=dep[v]+1;prev[w]=v;Q.push(w)}else if(prev[v]!==w&&prev[w]!==v){let len=dep[v]+dep[w]+1;if(len<min)min=len}}if(min===2)return min;}
 return min;}
let girth=girthBound(G,14);ok(girth>=2*g0,'literal highgirth lift');

let basePM=[];eachPM(base,M=>basePM.push(M));let t0=0x48cn,A0=0x249n,B0=0x30cn,baseK=rawKernel(base.rows,12).V;
ok(basePM.filter(x=>exact(base,x)).length===1&&exact(base,t0)&&basePM.includes(A0)&&basePM.includes(B0)&&syndrome(base,A0)===0xan&&syndrome(base,B0)===0xan&&baseK.length===2,'literal unique base target and same nonzero syndrome');
ok([t0,A0,B0].every(x=>!(x&(bit(4)|bit(5)))&&bv(x,3)),'literal equal anchor profiles');
let uniqueCensus=[];for(let [i,C0]of localCubePartitions().entries()){let P=[];eachPM(C0,M=>P.push(M));let T=P.filter(M=>exact(C0,M));if(T.length!==1)continue;let pairs=0;for(let v=0;v<C0.W;v++){let e=C0.a[v].find(i=>bv(T[0],i)),Q=P.filter(M=>bv(M,e));for(let j=0;j<Q.length;j++)for(let k=j+1;k<Q.length;k++)if(syndrome(C0,Q[j])&&syndrome(C0,Q[j])===syndrome(C0,Q[k]))pairs++;}uniqueCensus.push({i,pairs})}
ok(uniqueCensus.length===24&&uniqueCensus.every(r=>r.pairs===1),'complete unique-cube fixed census');
let S=G.a[L].filter(i=>[4,5].includes(Math.floor(i/L)));ok(S.length===2,'actual lifted same-L anchors');
function rep(z){return base.E.reduce((s,e)=>s^(bv(z,e.id)?((1n<<BigInt(L))-1n)<<BigInt(e.id*L):0n),0n)}
let T=rep(t0),A=rep(A0),B=rep(B0),s0=syndrome(G,A),ss=Array.from({length:4},(_,j)=>bv(0xan,j)?((1n<<BigInt(L))-1n)<<BigInt(j*L):0n).reduce((z,v)=>z^v,0n);
ok(exact(G,T)&&[A,B].every(x=>G.a.every(es=>cnt(es,x)===1)&&!(x&mask(S)))&&!(T&mask(S))&&s0===ss&&syndrome(G,B)===ss,'literal repeated lifted modes same syndrome and anchor00');
let all1=(1n<<BigInt(N))-1n,odd0=Array.from({length:4},(_,z)=>all1^kernel.reduce((a,b,i)=>a^((z>>i&1)?b:0n),0n));ok(odd0.filter(x=>exact(G,x)).length===1&&odd0.includes(T),'literal 4 local odd modes unique target');
let localA=odd0.map(x=>G.a.slice(0,W).filter(es=>cnt(es,x)===3).length);ok(localA.every(a=>a%L===0)&&localA.filter(a=>a===0).length===1,'local overload multiple sheets');
function binom(n,k){let z=1;for(let j=1;j<=k;j++)z=z*(n-j+1)/j;return z}
function ball(m,j){let n=0;for(let i=0;i<=j;i++)n+=binom(m,i)*3**i;return Math.round(n)}
let chain=[],responseChecks=0,guardTests=0,oddTests=0;for(let m=1;m<=4;m++){
 let EE=[];for(let h=0;h<m;h++)for(let e of G.E)EE.push({...e,id:e.id+N*h,l:e.l+W*h,r:e.r+W*h,u:e.u+W*h});for(let h=0;h<m-1;h++){let i=S[h%2],a=EE[N*h+i],b=EE[N*(h+1)+i];ok(a.c===b.c,'same factor connector');[a.r,b.r]=[b.r,a.r]}let H=finish(W*m,EE),gh=girthBound(H,14);ok(gh>=girth,'chain incidence girth');
 let K=rawKernel(H.rows,H.E.length).V;ok(K.length<=2*m,'global raw chart injects into local modes');let gt=Array.from({length:m},(_,h)=>T<<BigInt(N*h)).reduce((z,v)=>z^v,0n),all=(1n<<BigInt(H.E.length))-1n;
 let globalOdd=[];for(let z=0;z<(1<<K.length);z++){let x=all^K.reduce((a,b,i)=>a^((z>>i&1)?b:0n),0n);ok(H.a.concat(H.U).every(es=>cnt(es,x)%2===1),'literal global odd');let bad=0;for(let h=0;h<m;h++){let y=(x>>BigInt(N*h))&all1;ok(odd0.includes(y),'local restoration repeated one of4 modes');if(y!==T)bad++}let a=H.a.slice(0,H.W).filter(es=>cnt(es,x)===3).length;ok(a>=L*bad&&exact(H,x)===(bad===0),'actual global bad block lower');globalOdd.push({x,a,bad});oddTests++;}
 ok(globalOdd.filter(o=>exact(H,o.x)).length===1&&exact(H,gt),'unique global physical target');
 let countBall=[];for(let j=0;j<=m;j++){let a=globalOdd.filter(o=>o.a<=j*L).length;ok(a<=ball(m,j),'near overload ball count');countBall.push({j,actual:a,upper:ball(m,j)})}
 let cube=[],sb=Array.from({length:m},(_,h)=>ss<<BigInt(W*h)).reduce((z,v)=>z^v,0n);for(let z=0;z<(1<<m);z++){let x=0n;for(let h=0;h<m;h++)x|=((z>>h&1)?B:A)<<BigInt(N*h);ok(H.a.every(es=>cnt(es,x)===1)&&syndrome(H,x)===sb&&!exact(H,x),'matching cube identical nonzero syndrome');cube.push(x)}
 ok(new Set(cube.map(x=>x.toString())).size===(1<<m),'all distinct same-syndrome inputs');
 let c0=cube[0]^gt,corrections=K.length?Array.from({length:1<<K.length},(_,z)=>c0^K.reduce((a,b,i)=>a^((z>>i&1)?b:0n),0n)):[c0];
 let evals=corrections.map(c=>cube.map(x=>{let y=x^c,o=globalOdd.find(o=>o.x===y);ok(o,'full material odd correction');responseChecks++;return o.a;}));
 let bounds=[];for(let b=0;b<=m;b++){let n=1<<b;for(let j=0;j<=m;j++){let good=0;for(let q=0;q<n;q++){let cl=Array.from({length:cube.length},(_,i)=>i).filter(i=>i%n===q);good+=Math.max(...evals.map(R=>cl.filter(i=>R[i]<=j*L).length));}
 ok(good<=Math.min(cube.length,n*ball(m,j)),'all candidate corrections in fixed side guard bound');if(j===0)ok(good===n,'exact success requires distinct guard states on this cube');guardTests++;bounds.push({b,j,good,upper:Math.min(cube.length,n*ball(m,j))});}}
 chain.push({m,N:H.E.length,girth:gh,rawD:K.length,cube:cube.length,oddModes:globalOdd.length,countBall,bounds});
}
return {baseN:12,baseGirth:g0,baseK:baseK.map(x=>x.toString(16)),uniqueCensus,shortCycles:short.length,maxGroup:Math.max(...groups.map(c=>c.length)),stages,detChecks,L,N,girth,rawRank:rr,anchor:S,localA,chain,volt,responseChecks,guardTests,oddTests};})();text({baseGirth:result.baseGirth,baseK:result.baseK,shortCycles:result.shortCycles,maxGroup:result.maxGroup,stages:result.stages,detChecks:result.detChecks,L:result.L,N:result.N,girth:result.girth,rawRank:result.rawRank,anchor:result.anchor,localA:result.localA,responseChecks:result.responseChecks,guardTests:result.guardTests,oddTests:result.oddTests,chain:result.chain.map(({bounds,...r})=>r)});store("sideinfo_same_syndrome_result",result);
