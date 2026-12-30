// Fixed overlapping independent-gain period<=2 recourse all56 cubes and hard pairs p1..3.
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

function setup(G){let D=contract(G),bank=[...scan(D,2).ret.values()].sort((a,b)=>a.c<b.c?-1:1).map(e=>cycleData(G,e.c)),T=[],ds=[];for(let t of bank)if(rank(ds.concat(t.d))>ds.length){T.push(t);ds.push(t.d)}let B=ds.slice(),d=ds.length;for(let j=0;j<G.W;j++)if(rank(B.concat(bit(j)))>B.length)B.push(bit(j));let coord=coordinates(B),cm=Array(G.W).fill(0n);for(let j=0;j<G.W;j++){let v=coord(bit(j));for(let i=0;i<G.W;i++)if(bv(v,i))cm[i]|=bit(j)}
 let overlap=Math.max(...G.E.map(e=>T.filter(t=>bv(t.c,e.id)).length));ok(overlap<=10,'period word overlap cap');return {bank,T,ds,B,d,coord,cm,overlap}}
function spec(G,Q,M){let s=syndrome(G,M),b=Q.coord(s),rep=M,a=0n,st=b;
 for(let [i,t]of Q.T.entries()){let aa=(M&t.A)===t.A,bb=(M&t.B)===t.B;ok(!(aa&&bb),'activation exclusive');if(aa||bb){a|=bit(i);if(bv(b,i))rep^=t.c;st&=~bit(i)}}
 let sy=Q.B.reduce((z,v,i)=>z^(bv(st,i)?v:0n),0n),W=Q.B.reduce((z,v,i)=>z+(bv(st,i)?wt(v):0),0),left=G.a.slice(0,G.W),right=G.a.slice(G.W);ok(syndrome(G,rep)===sy&&wt(sy)<=W&&G.a.every(es=>cnt(es,rep)%2===1),'syndrome and LR odd recourse');
 let gL=left.flatMap((es,i)=>cnt(es,rep)===3?[i]:[]),gR=right.filter(es=>cnt(es,rep)===3).length,A=gL.length;ok(A===gR&&wt(rep)===G.W+2*A,'equal bad shores and weight');
 let st0=st^(mask(gL)<<BigInt(G.W)),Tscore=W+4*A,word=rep;for(let i of gL){let es=left[i].filter(e=>bv(word,e));ok(es.length===3,'literal bad row trim');word^=bit(es[0])^bit(es[1])}
 ok(wt(word)===G.W&&left.every(es=>cnt(es,word)===1)&&defect(G,word)<=wt(sy)+4*A&&defect(G,word)<=Tscore,'legal exact-weight word');
 let pack=rep;for(let es of G.a.concat(G.U)){let keep=es.filter(e=>bv(pack,e));for(let j=1;j<keep.length;j++)pack^=bit(keep[j])}
 ok(wt(pack)<=G.W&&G.a.concat(G.U).every(es=>cnt(es,pack)<=1)&&defect(G,pack)<=3*Tscore,'optional legal packing');
 ok(exact(G,rep)===(!st0),'augmented zero exact');
 return {M,s,st,st0,rep,sy,A,Tscore,wordD:defect(G,word),packD:defect(G,pack)}
}
function moments(G,Q,PMs){
 let weights=Q.B.map(wt).concat(Array(G.W).fill(4)),conf=G.E.map(e=>mask(G.a[e.l].concat(G.a[G.W+e.r]).filter(j=>j!==e.id))),forcedOK=F=>G.E.every(e=>!bv(F,e.id)||!(F&conf[e.id]));
 function combine(A){let map=new Map;for(let t of A)if(t.c&&forcedOK(t.F)){let k=t.a.toString()+','+t.F.toString(),z=map.get(k);if(z)z.c+=t.c;else map.set(k,{...t})}return [...map.values()].filter(t=>t.c)}
 function plus(A,B){return combine(A.concat(B))}
 function mul(A,B){let Z=[];for(let x of A)for(let y of B)if(forcedOK(x.F|y.F))Z.push({a:x.a^y.a,F:x.F|y.F,c:x.c*y.c});return combine(Z)}
 const term=(a=0n,F=0n,c=1n)=>({a,F,c});
 function factor(i){let t=Q.T[i],a=Q.cm[i];return [term(),term(0n,t.A,-1n),term(0n,t.B,-1n),term(a,t.A),term(a,t.B)]}
 let features=[];for(let i=0;i<G.W;i++){let A=[term(),term(Q.cm[i],0n,-1n)];if(i<Q.d)A=mul(A,[term(),term(0n,Q.T[i].A,-1n),term(0n,Q.T[i].B,-1n)]);features.push(A.map(t=>({...t,c:4n*t.c})))}
 let xb=G.E.map(e=>{let A=[term(),term(0n,bit(e.id),-2n)];for(let [i,t]of Q.T.entries())if(bv(t.c,e.id))A=mul(A,factor(i));return plus([term()],A.map(t=>({...t,c:-t.c})))});
 for(let es of G.a.slice(0,G.W))features.push(mul(mul(xb[es[0]],xb[es[1]]),xb[es[2]])); // all features numerator over 8
 let f=[term(0n,0n,8n)];for(let [i,A]of features.entries())f=plus(f,A.map(t=>({...t,c:-BigInt(weights[i])*t.c}))); // P numerator /8
 let square=mul(f,f),X=G.E.map(e=>1+e.id%3),sum=square.reduce((z,t)=>z+t.c*signMoment(G,t.a,t.F,X),0n),direct=0n;
 for(let r of PMs){let w=G.E.reduce((z,e)=>z*(bv(r.M,e.id)?BigInt(X[e.id]):1n),1n),p=BigInt(1-r.Tscore);direct+=64n*p*p*w*(signDetTerm(G,0n,r.M)?-1n:1n)}ok(sum===direct,'exact expanded overlap recourse signed moment');
 return {terms:square.length,featureTerms:features.reduce((s,t)=>s+t.length,0)}
}
let stats={banks:0,PMs:0,strictGamma:0,oldTargets:0,augmentedTargets:0,augmentedFalseZero:0,legalWordChecks:0,packingChecks:0,momentChecks:0,detTerms:0,featureTerms:0},cube=[],hard=[],first=null;
function run(G,doMoment){let Q=setup(G),PMs=[],rec={bank:Q.bank.length,rank:Q.d,overlap:Q.overlap,PMs:0,oldTargets:0,augmentedTargets:0,falseOnlySZero:0,colliding:0,maxA:0,maxT:0,maxWordD:0};
 eachPM(G,M=>{let r=spec(G,Q,M);PMs.push(r);rec.PMs++;stats.PMs++;stats.legalWordChecks++;stats.packingChecks++;
 if(exact(G,M)){rec.oldTargets++;stats.oldTargets++;ok(!r.st0,'true input remains target')}
 if(!r.st0){rec.augmentedTargets++;stats.augmentedTargets++}if(r.A){rec.colliding++;stats.strictGamma++}
 if(!r.st&&r.A){rec.falseOnlySZero++;stats.augmentedFalseZero++;if(!first)first={N:G.E.length,M:M.toString(16),recourse:r.rep.toString(16),A:r.A,rank:Q.d,cycles:Q.T.map(t=>t.c.toString(16)),gains:Q.ds.map(d=>d.toString(16)),actualWordD:r.wordD}}
 rec.maxA=Math.max(rec.maxA,r.A);rec.maxT=Math.max(rec.maxT,r.Tscore);rec.maxWordD=Math.max(rec.maxWordD,r.wordD);
 });if(doMoment){let v=moments(G,Q,PMs);stats.momentChecks++;stats.detTerms+=v.terms;stats.featureTerms+=v.featureTerms;rec.momentTerms=v.terms}stats.banks++;return rec}
for(let [i,G]of localCubePartitions().entries())cube.push({i,...run(G,true)});
for(let p=1;p<=3;p++)hard.push({p,N:24*p,...run(stock(p),false)});
return {stats,first,cube,hard};})();text(result.stats);text(result.first);text(result.hard);store("overlap_recourse_result",result);
