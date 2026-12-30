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

const P=101,mod=x=>((x%P)+P)%P;function inv(a){let b=1,n=P-2;while(n){if(n&1)b=mod(b*a);a=mod(a*a);n>>=1}return b}
function basisFp(vs=[]){let A=[];function add(v){let z=v.map(mod);for(let [i,b]of A)if(z[i]){let c=z[i];z=z.map((a,j)=>mod(a-c*b[j]));}let i=z.findIndex(x=>x);if(i<0)return false;let k=inv(z[i]);A.push([i,z.map(x=>mod(k*x))]);A.sort((a,b)=>a[0]-b[0]);return true}for(let v of vs)add(v);return {A,add};}
function solveFp(A,b,n){let T=A.map((a,i)=>a.map(mod).concat(mod(b[i]))),piv=[],k=0;for(let j=0;j<n;j++){let i=k;while(i<T.length&&!T[i][j])i++;if(i===T.length)continue;[T[k],T[i]]=[T[i],T[k]];let d=inv(T[k][j]);T[k]=T[k].map(x=>mod(x*d));for(let i=0;i<T.length;i++)if(i!==k&&T[i][j]){let d=T[i][j];T[i]=T[i].map((x,s)=>mod(x-d*T[k][s]));}piv.push(j);k++}
 if(T.slice(k).some(a=>a[n]))return null;let x=Array(n).fill(0);piv.forEach((j,i)=>x[j]=T[i][n]);return x}
function dot(a,b){return mod(a.reduce((s,x,i)=>s+x*b[i],0))}
function mon(n,h){let T=[0n];function rec(i,y,d){if(d===h)return;for(let j=i;j<n;j++){let z=y|bit(j);T.push(z);rec(j+1,z,d+1)}}rec(0,0n,0);return T.sort((a,b)=>wt(a)-wt(b)||(a<b?-1:1))}
function phi(f,T){return T.map(z=>Number((f&z)===z))}
function fmask(G,Q,r,gated){let z=gated?r.t:0n,shift=gated?Q.ds.length:0;for(let j=0;j<G.W;j++)if(cnt(G.a[j],r.rep)===3)z|=bit(shift+j);return z;}
function profile(G,Q){let D=[];eachPM(G,M=>{let g=back(G,Q,M,true),u=back(G,Q,M,false);D.push({M,s:syndrome(G,M),g:fmask(G,Q,g,true),u:fmask(G,Q,u,false)});});return D;}
function algebra(G,Q,name){let cf=G.E.map(e=>mask(G.a[e.l].concat(G.a[G.W+e.r]).filter(j=>j!==e.id))),okF=F=>G.E.every(e=>!bv(F,e.id)||!(F&cf[e.id]));
 const term=(a=0n,F=0n,c=1)=>({a,F,c:mod(c)});
 function combine(T){let D=new Map;for(let t of T)if(t.c&&okF(t.F)){let k=t.a+','+t.F;if(D.has(k))D.get(k).c=mod(D.get(k).c+t.c);else D.set(k,{...t})}return [...D.values()].filter(t=>t.c)}
 function mul(A,B){return combine(A.flatMap(x=>B.map(y=>term(x.a^y.a,x.F|y.F,x.c*y.c))))}
 function lin(X,c){return X.map(t=>term(t.a,t.F,t.c*c))}
 let half=inv(2),features=[];
 if(name==="s"){features=Array.from({length:G.W},(_,i)=>[term(0n,0n,half),term(bit(i),0n,-half)])}
 else {
  if(name==="g")for(let [i,t]of Q.T.entries())features.push(mul([term(0n,0n,half),term(Q.cm[i],0n,-half)],[term(),term(0n,t.A,-1),term(0n,t.B,-1)]));
  let xb=G.E.map(e=>{
   if(name==="u"){let a=Q.T.reduce((s,t,i)=>s^(bv(t.c,e.id)?Q.cm[i]:0n),0n);return combine([term(0n,0n,half),term(a,0n,-half),term(a,bit(e.id),1)])}
   let A=[term(),term(0n,bit(e.id),-2)];for(let [i,t]of Q.T.entries())if(bv(t.c,e.id))A=mul(A,[term(),term(0n,t.A,-1),term(0n,t.B,-1),term(Q.cm[i],t.A),term(Q.cm[i],t.B)]);
   return combine([term(0n,0n,half),...lin(A,-half)])});
  for(let es of G.a.slice(0,G.W))features.push(mul(mul(xb[es[0]],xb[es[1]]),xb[es[2]]));
 }
 function poly(z){let A=[term()];for(let i=0;i<features.length;i++)if(bv(z,i))A=mul(A,features[i]);return A}
 return {features,poly,mul,combine,lin,term,okF};
}
let seed=20261229>>>0;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%P}
function detEval(G,terms,X,F,cache,stats){let z=0;for(let t of terms){let K=t.F|F,key=t.a+','+K;if(!cache.has(key)){cache.set(key,Number(signMoment(G,t.a,K,X)%BigInt(P)));stats.detChecks++;}z=mod(z+t.c*cache.get(key));}return z}
function actualTerm(G,x,X){let z=signDetTerm(G,0n,x)?-1:1;for(let e of G.E)if(bv(x,e.id))z=mod(z*X[e.id]);return mod(z)}
let stats={banks:0,spanTests:0,prefixRankTests:0,vectorCoordinates:0,sampleRounds:0,detChecks:0,extractions:0,verifiedExact:0,verifiedNear:0,strictDegreeTests:0,chainMatchingChecks:0,chainFlipChecks:0},cube=[],hard=[];
function runType(G,Q,D,name,hmax,rounds){let A=algebra(G,Q,name),n=A.features.length,T=mon(n,hmax),guards=[Array.from({length:n},(_,i)=>i)];if(name==="u")guards.push(Array.from({length:n-1},(_,i)=>i));
 let basis=guards.map(()=>basisFp()),trueB=guards.map(J=>basisFp(D.filter(x=>J.some(j=>bv(x[name],j))).map(x=>phi(x[name],T))));
 let products=new Map(T.map(z=>[z,A.poly(z)])),Z=Array.from({length:n},(_,j)=>T.map(z=>{let q=z|bit(j);if(!products.has(q))products.set(q,A.poly(q));return products.get(q)}));
 let xs=[];for(let t=0;t<rounds;t++){let X=G.E.map(rand),cache=new Map;xs.push(X);stats.sampleRounds++;
  let ws=D.map(x=>actualTerm(G,x.M,X)),vals=Z.map((row,j)=>row.map((A0,i)=>{let u=detEval(G,A0,X,0n,cache,stats),z=D.reduce((s,x,k)=>s+((x[name]&(T[i]|bit(j)))===(T[i]|bit(j))?ws[k]:0),0);ok(u===mod(z),'nonlinear vector determinant exact');stats.vectorCoordinates++;return u}));
  for(let [g,J]of guards.entries())for(let j of J)basis[g].add(vals[j]);
 }
 let out=[];for(let [g,J]of guards.entries()){let s=basis[g],tb=trueB[g];ok(s.A.length===tb.A.length&&tb.A.every(([i,v])=>!s.add(v)),'coefficient span equals literal support span');stats.spanTests++;
 let mins=-1,LL=null,TT=null;for(let h=0;h<=hmax;h++){let T0=T.filter(z=>wt(z)<=h),d=T0.length,M=s.A.map(([i,v])=>v.slice(0,d)),f0=phi(0n,T0),p=solveFp(M.concat([f0]),M.map(()=>0).concat(1),d);let tm=basisFp(D.filter(x=>J.some(j=>bv(x[name],j))).map(x=>phi(x[name],T0)));ok(!!p===tm.add(f0),'minimal-degree span literal');stats.prefixRankTests++;if(p&&mins<0){mins=h;LL=p;TT=T0;}}
 let target=D.filter(x=>!J.some(j=>bv(x[name],j))),success=false,word=null;
 if(LL){let poly=A.combine(TT.flatMap((z,i)=>A.lin(products.get(z),LL[i])));ok(D.every(x=>!J.some(j=>bv(x[name],j))||dot(LL,phi(x[name],TT))===0),'learned separator literal vanish');
  let allowed=D.filter(x=>dot(LL,phi(x[name],TT))!==0);if(target.some(x=>!x[name]))ok(allowed.length>0,'true zero feature nonzero');
  let X=xs.find(X=>detEval(G,poly,X,0n,new Map,stats)!==0);if(allowed.length)ok(X,'fixed exact polynomial fingerprint hit');
  if(X){let F=0n,cache=new Map;for(let v=0;v<G.W;v++){let e=G.a[v].find(e=>detEval(G,poly,X,F|bit(e),cache,stats)!==0);ok(e!==undefined,'fixed nonzero child');F|=bit(e)}
   let rec=D.find(x=>x.M===F);ok(rec&&!J.some(j=>bv(rec[name],j))&&dot(LL,phi(rec[name],TT))!==0,'extracted actual permitted PM');
   if(name==="s"){ok(exact(G,F),'s exact');stats.verifiedExact++;word=F.toString(16)}
   else{let r=back(G,Q,F,name==="g");if(g===0){ok(exact(G,r.rep),'nonlinear extracted exact');stats.verifiedExact++}else{ok(r.score<=4&&r.wordD<=4,'paid guard legal bound');stats.verifiedNear++}word=r.rep.toString(16)}
   stats.extractions++;success=true;
  }
 }
 out.push({rank:s.A.length,columns:T.length,min:mins,targets:target.length,success,word});
 }
 return out;
}
for(let [i,G]of localCubePartitions().entries()){let Q=setup2(G),D=profile(G,Q),x={i,s:runType(G,Q,D,"s",2,8),g:runType(G,Q,D,"g",2,8),u:runType(G,Q,D,"u",2,8)};cube.push(x);stats.banks++;}
let H=stock(1),HQ=setup2(H),HD=profile(H,HQ);
hard.push({s:runType(H,HQ,HD,"s",3,12),g:runType(H,HQ,HD,"g",2,12),u:runType(H,HQ,HD,"u",2,12)});stats.banks++;
let base=localCubePartitions()[0],K=rawKernel(base.rows,12).V,anchors=bit(0)|bit(1),CC=rawKernel(base.a.map(mask).concat([bit(0),bit(1)]),12).V.flatMap(c=>splitEven(base,c)),DG=independent(CC.map(c=>gain(base,c)));
ok(K.length===2&&rank(K.map(z=>z&anchors))===2&&DG.length===3&&CC.length===3&&CC.every(c=>!(c&anchors)),'local anchor projection and gain iso');
let locPM=[],locTrue=[];eachPM(base,M=>{locPM.push(M);if(exact(base,M))locTrue.push(M)});ok(locTrue.length===3&&locTrue.reduce((a,b)=>a^b,0n)===4095n&&new Set(locTrue.map(x=>(x&anchors).toString())).size===3,'actual local target profiles');
function chain(m){let E=[];for(let h=0;h<m;h++)for(let e of base.E)E.push({...e,id:e.id+12*h,l:e.l+4*h,r:e.r+4*h,u:e.u+4*h});
 for(let h=0;h<m-1;h++){let j=h%2,a=E[12*h+j],b=E[12*(h+1)+j];ok(a.c===b.c,'same factor connector');[a.r,b.r]=[b.r,a.r]}
 let G=finish(4*m,E),T=[];for(let h=0;h<m;h++)for(let c of CC)T.push(cycleData(G,c<<BigInt(12*h)));let ds=T.map(t=>t.d),B=ds.slice();ok(rank(ds)===3*m,'chain independent gain basis');for(let j=0;j<G.W;j++)if(rank(B.concat(bit(j)))>B.length)B.push(bit(j));let coord=coordinates(B),cm=ds.map((d,i)=>Array.from({length:G.W},(_,j)=>bv(coord(bit(j)),i)?bit(j):0n).reduce((x,y)=>x^y,0n));
 let C=rawKernel(G.a.map(mask),G.E.length).V;ok(rank(C.map(c=>gain(G,c)))===3*m,'entire chain gain span');return {G,Q:{T,ds,B,coord,cm}};
}
let chains=[];for(let m=1;m<=4;m++){let {G,Q}=chain(m),n=0,old=0;eachPM(G,M=>{for(let h=0;h<m-1;h++){let j=h%2;ok(bv(M,12*h+j)===bv(M,12*(h+1)+j),'cut equality')}
 let r=back(G,Q,M,false);ok(!r.score&&exact(G,r.rep),'all chain PM retractions exact');n++;if(exact(G,M))old++;
 for(let h=0;h<m;h++){let x=(M>>BigInt(12*h))&4095n,y=(r.rep>>BigInt(12*h))&4095n;ok(locPM.includes(x)&&locTrue.includes(y)&&(x&anchors)===(y&anchors),'restored local PM and preserved anchor');}
 stats.chainMatchingChecks++;
 });
 let S=[];for(let z=0;z<(1<<m);z++){let M=0n;for(let h=0;h<m;h++)M|=((z>>h&1)?0x48cn:0x30cn)<<BigInt(12*h);ok(G.a.every(es=>cnt(es,M)===1)&&exact(G,M)===(z===0),'flip cube matching actual');let s=syndrome(G,M);ok(s===Array.from({length:m},(_,h)=>(z>>h&1)?0xan<<BigInt(4*h):0n).reduce((a,b)=>a^b,0n),'disjoint exact syndrome');S.push(BigInt(z));stats.chainFlipChecks++;}
 for(let h=0;h<=m;h++){let T=mon(m,h),B=basisFp(S.slice(1).map(x=>phi(x,T)));ok(B.add(phi(0n,T))===(h===m),'literal exact cube isolator degree');stats.strictDegreeTests++;}
 chains.push({m,N:G.E.length,PMs:n,old,allRetracted:n,rank:Q.ds.length,overlap:overlap(G.E.length,Q.T.map(t=>t.c)),flip:S.length});
}

function components(E,skip=new Set){let V=[...new Set(E.flatMap(e=>['L'+e.l,'R'+e.r]))].sort(),adj=new Map(V.map(v=>[v,[]]));for(let e of E)if(!skip.has(e.id)){adj.get('L'+e.l).push('R'+e.r);adj.get('R'+e.r).push('L'+e.l)}
 let C=new Map,k=0;for(let v of V)if(!C.has(v)){let Q=[v];C.set(v,k);for(let u of Q)for(let w of adj.get(u))if(!C.has(w)){Q.push(w);C.set(w,k)}k++}return {C,k}}
function cleanSplit(E){for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){let a=E[i],b=E[j],C=components(E,new Set([a.id,b.id]));if(C.k!==2)continue;
 let side=e=>C.C.get('L'+e.l),rs=e=>C.C.get('R'+e.r);if(side(a)===side(b)||side(a)===rs(a)||side(b)===rs(b))continue;
 let U=new Map,yes=true;for(let e of E){if(U.has(e.u)&&U.get(e.u)!==side(e))yes=false;U.set(e.u,side(e))}if(!yes)continue;
 let E0=E.map(e=>({...e,r:e.id===a.id?b.r:e.id===b.id?a.r:e.r}));let L=E0.filter(e=>side(e)===0),R=E0.filter(e=>side(e)===1);
 ok([L,R].every(Z=>components(Z).k===1&&new Set(Z.map(e=>e.l)).size===new Set(Z.map(e=>e.r)).size),'balanced connected restored pieces');
 return {pair:[a.id,b.id],pieces:[L,R]};
 }return null;}
function decomp(G){let leaves=[],pairs=[];function rec(E){let q=cleanSplit(E);if(!q){leaves.push(E);return}pairs.push(q.pair);q.pieces.forEach(rec)}rec(G.E);return {leaves,pairs}}
function compact(E){let L=[...new Set(E.map(e=>e.l))].sort((a,b)=>a-b),R=[...new Set(E.map(e=>e.r))].sort((a,b)=>a-b),U=[...new Set(E.map(e=>e.u))].sort((a,b)=>a-b);ok(L.length===R.length&&R.length===U.length,'leaf square counts');
 let G={W:L.length,E:E.map((e,id)=>({...e,id,orig:e.id,l:L.indexOf(e.l),r:R.indexOf(e.r),u:U.indexOf(e.u)})),a:Array.from({length:2*L.length},()=>[]),U:Array.from({length:U.length},()=>[])};
 for(let e of G.E){G.a[e.l].push(e.id);G.a[G.W+e.r].push(e.id);G.U[e.u].push(e.id)}G.rows=G.a.concat(G.U).map(mask);ok(G.a.concat(G.U).every(es=>es.length===3),'leaf proper degrees');return G}
function pmWithAnchors(G,S,x){let F=G.E.filter(e=>bv(S,e.id)&&bv(x,e.id)),l=new Set,r=new Set;for(let e of F){if(l.has(e.l)||r.has(e.r))return false;l.add(e.l);r.add(e.r)}
 let M=new Map;function dfs(v,seen){for(let i of G.a[v]){let e=G.E[i];if(r.has(e.r)||seen.has(e.r)||bv(S,i)&&!bv(x,i))continue;seen.add(e.r);if(!M.has(e.r)||dfs(M.get(e.r),seen)){M.set(e.r,v);return true}}return false}
 for(let v=0;v<G.W;v++)if(!l.has(v)&&!dfs(v,new Set))return false;return true}
function mech(G){let {leaves,pairs}=decomp(G),cut=new Set(pairs.flat()),records=[],globalCycles=[],tables=[];
 for(let E of leaves){let P0=compact(E),K=rawKernel(P0.rows,E.length).V,C=rawKernel(P0.a.map(mask),E.length).V,S=mask(P0.E.filter(e=>cut.has(e.orig)).map(e=>e.id)),k=rank(K.map(z=>z&S));
  if(rank(C.map(z=>z&S))!==k)return {failure:"initial connector projection",leaves:leaves.length,pairs};
  for(let i=0;i<E.length&&k<K.length;i++){let T=S|bit(i),r=rank(K.map(z=>z&T));if(r>k){S=T;k=r;}}
  ok(k===K.length&&rank(C.map(z=>z&S))===k,'mechanical anchor completion projected equal injective');
  let B=rawKernel(P0.a.map(mask).concat(P0.E.filter(e=>bv(S,e.id)).map(e=>bit(e.id))),E.length).V.flatMap(c=>splitEven(P0,c)),H=independent(B.map(c=>gain(P0,c)));
  ok(H.length===B.length&&rank(C.map(c=>gain(P0,c)))===H.length,'leaf gain iso avoid protected anchors');
  let all=(1n<<BigInt(E.length))-1n,att=0,bad=0,maxA=0,table=[];for(let z=0;z<(1<<K.length);z++){let x=all^K.reduce((s,v,i)=>s^((z>>i)&1?v:0n),0n);if(pmWithAnchors(P0,S,x)){att++;let a=P0.a.slice(0,P0.W).filter(es=>cnt(es,x)===3).length;maxA=Math.max(maxA,a);if(!exact(P0,x))bad++;table.push({a,y:P0.E.reduce((z,e)=>z^(bv(x,e.id)?bit(e.orig):0n),0n)});}}
  for(let c of B){let d=P0.E.reduce((z,e)=>z^(bv(c,e.id)?bit(e.orig):0n),0n);ok(G.a.every(es=>cnt(es,d)%2===0),'globally valid restored cycle avoiding connectors');globalCycles.push(d)}
  records.push({N:E.length,rank:K.length,S:P0.E.filter(e=>bv(S,e.id)).map(e=>e.orig),att,bad,maxA});tables.push({ids:E.map(e=>e.id),table});
 }
 let ds=globalCycles.map(c=>gain(G,c)),T=globalCycles.map(c=>cycleData(G,c)),C=rawKernel(G.a.map(mask),G.E.length).V;ok(rank(ds)===ds.length&&rank(C.map(c=>gain(G,c)))===ds.length,'mechanically complete global gain image');let B=ds.slice();for(let j=0;j<G.W;j++)if(rank(B.concat(bit(j)))>B.length)B.push(bit(j));let coord=coordinates(B),cm=ds.map((d,i)=>Array.from({length:G.W},(_,j)=>bv(coord(bit(j)),i)?bit(j):0n).reduce((x,y)=>x^y,0n));return {leaves:leaves.length,pairs,records,tables,Q:{T,ds,B,coord,cm}};
}
let mechanical=[];for(let m=1;m<=4;m++){let {G}=chain(m),M=mech(G);ok(!M.failure&&M.leaves===m&&M.records.every(r=>!r.bad&&r.att===3),'mechanical U-clean split recovers exact leaves');let c=0;eachPM(G,x=>{let r=back(G,M.Q,x,false);ok(exact(G,r.rep),'mechanical full-domain literal retraction');c++});mechanical.push({m,leaves:M.leaves,pairs:M.pairs,records:M.records,checks:c});}


function treeDP(G,M){let L=M.tables,owner=new Map;L.forEach((t,i)=>t.ids.forEach(e=>owner.set(e,i)));let adj=L.map(()=>[]);for(let [a,b]of M.pairs){let u=owner.get(a),v=owner.get(b);ok(u!==v,'tree cut endpoints distinct leaves');adj[u].push({v,a,b});adj[v].push({v:u,a:b,b:a});}
 let seen=new Set;function rec(v,par){ok(!seen.has(v),'recursive split tree acyclic');seen.add(v);let kids=adj[v].filter(e=>e.v!==par).map(e=>({...e,R:rec(e.v,v)}));return L[v].table.flatMap(r=>{let cost=r.a,y=r.y;for(let e of kids){let T=e.R.filter(z=>bv(z.y,e.b)===bv(r.y,e.a)).sort((a,b)=>a.cost-b.cost);if(!T.length)return [];cost+=T[0].cost;y|=T[0].y}return [{cost,y}]});}
 let T=rec(0,-1).sort((a,b)=>a.cost-b.cost);ok(seen.size===L.length&&M.pairs.length===L.length-1&&T.length,'tree complete and feasible');let {cost,y}=T[0];ok(G.a.concat(G.U).every(es=>cnt(es,y)%2===1)&&G.a.slice(0,G.W).filter(es=>cnt(es,y)===3).length===cost,'DP exact raw odd and overload');let word=y;for(let es of G.a.slice(0,G.W))if(cnt(es,y)===3){let [e,f]=es;word^=bit(e)^bit(f)}ok(wt(word)===G.W&&defect(G,word)<=4*cost,'DP literal legal trim');return {cost,wordD:defect(G,word)};
}
let dp={cubes:[],hard:[],chains:[],matchingChecks:0,passed:0,failures:0};
function dpTest(G){let M=mech(G);if(M.failure){dp.failures++;return {failure:M.failure,leaves:M.leaves}}
 let T=treeDP(G,M),best=Infinity,old=0;eachPM(G,x=>{let r=back(G,M.Q,x,false);best=Math.min(best,r.a);if(exact(G,x))old++;dp.matchingChecks++});
 ok(best===T.cost&&(T.cost===0)===(old>0),'tree DP min exact over actual PM recourses/exact target');dp.passed++;return {leaves:M.leaves,best:T.cost,D:T.wordD,old};
}
for(let [i,G]of localCubePartitions().entries())dp.cubes.push({i,...dpTest(G)});
for(let p=1;p<=3;p++)dp.hard.push({p,...dpTest(stock(p))});
for(let m=1;m<=4;m++)dp.chains.push({m,...dpTest(chain(m).G)});

let hist={};for(let r of cube){let k=[r.s[0].min,r.g[0].min,r.u[0].min].join(',');hist[k]=(hist[k]??0)+1;}
return {stats,hist,cube,hard,mechanical,dp,local:{K:K.map(x=>x.toString(16)),C:CC.map(x=>x.toString(16)),gain:DG.map(x=>x.toString(16)),true:locTrue.map(x=>x.toString(16))},chains};})();text(result.stats);text(result.hist);text(result.hard);text(result.local);text(result.chains);text(result.mechanical);text(result.dp);store("nonlinear_span_result",result);
