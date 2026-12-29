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

function mul(a,b){let z=0;while(b){if(b&1)z^=a;b>>=1;a<<=1;if(a&16)a^=19}return z}
function inv(a){ok(a,'GF16 inverse');let z=1,n=14;while(n){if(n&1)z=mul(z,a);a=mul(a,a);n>>=1}return z}
function det(A){let z=1;for(let j=0;j<A.length;j++){let p=j;while(p<A.length&&!A[p][j])p++;if(p===A.length)return 0;[A[j],A[p]]=[A[p],A[j]];let a=A[j][j],b=inv(a);z=mul(z,a);for(let i=j+1;i<A.length;i++)if(A[i][j]){let f=mul(A[i][j],b);for(let k=j+1;k<A.length;k++)A[i][k]^=mul(f,A[j][k]);A[i][j]=0}}return z}
function moment(G,F,X){if(G.a.some(q=>q.filter(e=>bv(F,e)).length>1))return 0;let A=Array.from({length:G.W},()=>Array(G.W).fill(0));for(let e of G.E)if(!G.a[e.l].concat(G.a[G.W+e.r]).some(j=>j!==e.id&&bv(F,j)))A[e.l][e.r]^=X[e.id];return det(A)}
function mons(n){let T=[0n];for(let i=0;i<n;i++)T.push(bit(i));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)T.push(bit(i)|bit(j));return T}
function phi(M,T){return mask(T.flatMap((f,i)=>(M&f)===f?[i]:[]))}
function basis(){let M=new Map;return {add(v){while(v){let k=v.toString(2).length-1;if(M.has(k))v^=M.get(k);else{M.set(k,v);return true}}return false},get V(){return [...M.values()]}}}
let seed=20261229>>>0;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>12)&15}
let stats={banks:0,spanChecks:0,vectorCoordinates:0,detChecks:0,rounds:0,configurations:0,sat:0,unsat:0,matchingChecks:0,strictLiteralTests:0,strictLiteralPass:0,originalExact:0,nearChecks:0};
function learn(G,rounds){let T=mons(G.E.length),P=[];eachPM(G,M=>P.push({M,f:phi(M,T)}));let B=basis(),trueB=independent(P.map(p=>p.f));for(let j=0;j<rounds;j++){let X=G.E.map(rand),ws=P.map(p=>G.E.reduce((z,e)=>bv(p.M,e.id)?mul(z,X[e.id]):z,1)),V=T.map(F=>{let z=moment(G,F,X),a=0;for(let [i,p]of P.entries())if((p.M&F)===F)a^=ws[i];ok(a===z,'actual independent GF16 forced determinant vector');stats.vectorCoordinates++;stats.detChecks++;return z});for(let d=0;d<4;d++)B.add(mask(V.flatMap((x,i)=>x>>d&1?[i]:[])));stats.rounds++}
 ok(B.V.length===trueB.length&&trueB.every(v=>!B.add(v)),'coefficient restriction GF2 support span');stats.spanChecks++;return {T,B:B.V,P};
}
function solveBin(A,rhs,n){let T=A.map((x,i)=>x|(rhs[i]?bit(n):0n)),k=0,piv=[];for(let j=0;j<n;j++){let i=k;while(i<T.length&&!bv(T[i],j))i++;if(i===T.length)continue;[T[k],T[i]]=[T[i],T[k]];for(let i=0;i<T.length;i++)if(i!==k&&bv(T[i],j))T[i]^=T[k];piv.push(j);k++}
 if(T.slice(k).some(z=>bv(z,n)))return null;let x=0n;for(let [i,j]of piv.entries())if(bv(T[i],n))x|=bit(j);return x;
}
function synthesis(G,Q,L,protect){let n=G.E.length,r=Q.ds.length,T=L.T,index=new Map(T.map((z,i)=>[z.toString(),i])),get=z=>bit(index.get(z.toString())),pa=i=>get(bit(i)),f1=get(0n);
 function product(f,g){let z=0n;for(let i=0;i<T.length;i++)if(bv(f,i))for(let j=0;j<T.length;j++)if(bv(g,j)){ok(wt(T[i]|T[j])<=2,'degree2 product');z^=get(T[i]|T[j]);}return z}
 let alp=Q.cm.map(c=>{let z=par(c)?f1:0n;for(let e of G.E)if(bv(c,e.u))z^=pa(e.id);return z}),A=[],b=[],add=(p,q)=>{A.push(p);b.push(q)},varb=(e,i)=>bit(e*r+i);
 for(let i=0;i<r;i++){for(let es of G.a)add(es.reduce((z,e)=>z^varb(e,i),0n),0);for(let [j,es]of G.U.entries())add(es.reduce((z,e)=>z^varb(e,i),0n),bv(Q.ds[i],j))}
 let forms=[];for(let v of protect){let h=Math.floor(v/4),j=v%4,e=G.a[v][0],other=G.a[v][1],x0=pa(12*h),x1=pa(12*h+1),g=[x0,f1^x0^x1,x1,f1^x0^x1][j];forms.push({v,e,other,g});
 for(let p of L.B){add(alp.reduce((z,a,i)=>z^(par(a&p)?varb(e,i):0n),0n),par((pa(e)^g)&p));add(alp.reduce((z,a,i)=>z^(par(product(g,a)&p)?varb(other,i):0n),0n),par(product(g,pa(other))&p));}}
 stats.configurations++;let x=solveBin(A,b,n*r);if(x===null){stats.unsat++;return {possible:false,protected:protect.length,equations:A.length}}
 stats.sat++;let cols=Array.from({length:r},(_,i)=>mask(G.E.flatMap(e=>bv(x,e.id*r+i)?[e.id]:[])));
 ok(cols.every((c,i)=>G.a.every(es=>cnt(es,c)%2===0)&&gain(G,c)===Q.ds[i]),'synthesized actual right inverse');
 let actualExact=0,maxDefect=0,maxA=0,virtual=0;
 for(let f of forms)if(L.P.some(p=>par(f.g&p.f)!==bv(p.M,f.e)))virtual++;
 for(let p of L.P){let z=Q.coord(syndrome(G,p.M)),y=p.M^cols.reduce((s,c,i)=>s^(bv(z,i)?c:0n),0n);ok(G.a.concat(G.U).every(es=>cnt(es,y)%2===1),'full raw parity');
 for(let f of forms)ok(bv(y,f.e)===par(f.g&p.f)&&cnt(G.a[f.v],y)===1,'verified virtual protected row exact');
 if(exact(G,p.M)){ok(y===p.M,'true original unchanged');stats.originalExact++;}if(exact(G,y))actualExact++;
 let a=G.a.slice(0,G.W).filter(es=>cnt(es,y)===3).length;ok(a<=G.W-protect.length,'paid L overload cap');maxA=Math.max(maxA,a);let out=y;for(let q of G.a.slice(0,G.W))if(cnt(q,y)===3)out^=bit(q[0])^bit(q[1]);let D=defect(G,out);ok(wt(out)===G.W&&D<=4*(G.W-protect.length),'actual legal paid trim');maxDefect=Math.max(maxDefect,D);stats.matchingChecks++;stats.nearChecks++;}
 return {possible:true,protected:protect.length,equations:A.length,virtual,actualExact,maxDefect,maxA,cols:cols.map(x=>x.toString(16))};
}
let C=[],first=null;for(let [i,G]of localCubePartitions().entries()){let Q=setup2(G),L=learn(G,12),all=Array.from({length:G.W},(_,i)=>i),r={i,rank:L.B.length,all:synthesis(G,Q,L,all),paid:synthesis(G,Q,L,all.filter(v=>v%4<2)),none:synthesis(G,Q,L,[])};C.push(r);stats.banks++;
 if(i===0){ok(r.all.possible&&r.all.virtual>=1&&r.all.actualExact===9,'strict virtual all-domain');
 let passed=0,max=0,rc=G.a.map(mask),S=[];function rec(v){if(v===G.W){let H=rawKernel(rc.concat(S.map(bit)),G.E.length).V,R=rank(H.map(x=>gain(G,x)));stats.strictLiteralTests++;if(R===Q.ds.length){passed++;stats.strictLiteralPass++;}max=Math.max(max,R);return}for(let e of G.a[v]){S.push(e);rec(v+1);S.pop()}}rec(0);ok(passed===0,'all literal one-anchor per L fail');first={full:r.all,choices:81,pass:passed,maxRank:max,gainRank:Q.ds.length};}
}
let G=stock(1),Q=setup2(G),L=learn(G,24),all=Array.from({length:G.W},(_,i)=>i),hard={rank:L.B.length,all:synthesis(G,Q,L,all),paid:synthesis(G,Q,L,all.filter(v=>v%4<2)),none:synthesis(G,Q,L,[])};stats.banks++;
return {stats,first,hard,cubes:C,census:{all:C.filter(r=>r.all.possible).length,paid:C.filter(r=>r.paid.possible).length,none:C.filter(r=>r.none.possible).length}};})();text(result.stats);text(result.first);text(result.hard);text(result.census);store("virtual_anchor_synthesis_result",result);
