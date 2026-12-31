'use strict';
const ck=(b,s)=>{if(!b)throw Error(s||'assert')};
function frac(n,d=1n){if(d<0){n=-n;d=-d}let a=n<0?-n:n,b=d;while(b){let c=a%b;a=b;b=c}return [n/a,d/a]}
function add(a,b){return frac(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function sub(a,b){return frac(a[0]*b[1]-b[0]*a[1],a[1]*b[1])}
function mul(a,b){return frac(a[0]*b[0],a[1]*b[1])}
function cmp(a,b){let d=a[0]*b[1]-b[0]*a[1];return d<0n?-1:d>0n?1:0}
const fmt=a=>a.join('/');
let rng=0x849f135e;function rnd(n){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng%n}
const cross=(a,b,c,d)=>a!==c&&a!==d&&b!==c&&b!==d&&((Math.min(a,b)<c&&c<Math.max(a,b))!==(Math.min(a,b)<d&&d<Math.max(a,b)));
function prepare(n){
 for(let trial=0;;trial++){
  let tt=[BigInt(1+rnd(20))];for(let i=1;i<2*n+1;i++)tt.push(tt.at(-1)+BigInt(1+rnd(100)));
  let t=Array.from({length:n},(_,i)=>tt[2*i]),pts=new Map,C=new Map,success=true;
  for(let a=0;a<n;a++)for(let c=a+1;c<n;c++)for(let b=c+1;b<n;b++)for(let d=b+1;d<n;d++){
   let x=frac(t[a]*t[b]-t[c]*t[d],t[a]+t[b]-t[c]-t[d]),y=sub(mul(frac(t[a]+t[b]),x),frac(t[a]*t[b])),key=fmt(x)+':'+fmt(y);
   if(pts.has(key)){success=false;break}let p={x,y,id:n+pts.size};pts.set(key,p);C.set([a,c,b,d].join(','),p);
  }
  if(success){let byid=new Map([...pts.values()].map(x=>[x.id,x]));return {t,tt,C,byid,trial}}
 }
}
function cp(M,a,b,c,d){let [w,x,y,z]=[a,b,c,d].sort((u,v)=>u-v);let p=M.C.get([w,x,y,z].join(','));ck(p);return p}


function greedyPrepare(n){
 let p=[];
 function collect(t){let C=new Map,pts=new Map,m=t.length;
  for(let a=0;a<m;a++)for(let c=a+1;c<m;c++)for(let b=c+1;b<m;b++)for(let d=b+1;d<m;d++){
   let x=frac(t[a]*t[b]-t[c]*t[d],t[a]+t[b]-t[c]-t[d]),y=sub(mul(frac(t[a]+t[b]),x),frac(t[a]*t[b])),k=fmt(x)+':'+fmt(y);if(pts.has(k))return null;let z={x,y,id:n+pts.size};pts.set(k,z);C.set([a,c,b,d].join(','),z);
  }
  return {C,byid:new Map([...pts.values()].map(x=>[x.id,x]))}
 }
 for(let i=0;i<n;i++){let t=i?p.at(-1)+2n:2n,ok=false;for(let j=0;j<=1+i**5*15;j++,t+=2n){if(collect([...p,t])){p.push(t);ok=true;break}}ck(ok,'finite excluded roots')}
 let tt=p.flatMap(x=>[x,x+1n]);tt.push(p.at(-1)+2n);return {t:p,tt,...collect(p)};
}


function directedCounterRotation(n,G,verifyRotation=true,learn=false){
 let {E,C,L,sign}=G,pairs=[],D=[],R=new Map,arms=new Map,oldFans=Array.from({length:n},()=>[]);let h=C.length;
 const push=(v,a,w)=>{let z=arms.get(v)||[];z.push([a,w]);arms.set(v,z)};
 for(let i=0;i<E.length;i++){let [a,b]=E[i],Q=L[i].map(k=>({v:n+k,s:C[k][0]===i?0:sign[k]}));if(!Q.length)Q.push({v:n+h++,s:0});
  let Z=[{v:a,s:0},...Q,{v:b,s:1}];oldFans[a].push([b,Z[1].v]);oldFans[b].push([a,Z[Z.length-2].v]);
  for(let j=1;j<Z.length-1;j++){let v=Z[j].v;push(v,a,Z[j-1].v);push(v,b,Z[j+1].v)}
  for(let j=1;j<Z.length;j++)D.push([Z[j-1].v,Z[j-1].s,Z[j].v,1-Z[j].s])
 }
 let N=n+h,lookup=new Map,key=(a,b)=>a<b?a+','+b:b+','+a;
 for(let e of D){let [a,p,b,q]=e,k=key(a,b);ck(!lookup.has(k));lookup.set(k,e)}
 const s=(a,b)=>{let e=lookup.get(key(a,b));ck(e);return e[0]===a?e[1]:e[3]};
 const port=(a,b)=>a<n||a>=N?'o'+a:'h'+a+':'+s(a,b),neg=x=>x.startsWith('o')?'z'+x.slice(1):x.slice(0,-1)+(x.endsWith('0')?'1':'0');
 let O=new Map;
 function arc(a,b){let z=O.get(a)||[];z.push(b);O.set(a,z)}
 for(let [a,p,b,q]of D){let u=port(a,b),v=port(b,a);arc(u,neg(v));arc(v,neg(u))}
 let H=new Set(E.map(e=>e.join(','))),reaches=0,learned=[],self=[];for(let i=0;i<n;i++){let Q=['o'+i],S=new Set(Q);for(let j=0;j<Q.length;j++)for(let v of O.get(Q[j])||[])if(!S.has(v)){S.add(v);Q.push(v)}for(let j=0;j<n;j++){let got=S.has('z'+j),want=i!==j&&H.has(key(i,j));if(!learn&&got!==want)return {ok:false,a:i,b:j,got,want};if(got&&i===j)self.push(i);if(got&&i<j)learned.push([i,j]);reaches+=+got}}
 if(!verifyRotation)return {ok:true,hidden:h,reaches:reaches/2};
 let rot={},bd=[];
 for(let v=0;v<n;v++){let prev=N+(v+n-1)%n,next=N+v,L=oldFans[v].sort((a,b)=>((a[0]-v+n)%n)-((b[0]-v+n)%n)).map(x=>port(x[1],v));rot['o'+v]=['o'+prev,'o'+next,...L];rot['o'+next]=['o'+v,'o'+((v+1)%n)];bd.push('o'+v,'o'+next)}
 for(let v=n;v<N;v++){let L=arms.get(v).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);ck(new Set(L).size===L.length);let i=L.findIndex((w,j)=>s(v,w)===0&&s(v,L[(j+L.length-1)%L.length])===1);ck(i>=0);let B=L.slice(i).concat(L.slice(0,i)),X=B.filter(w=>s(v,w)===0),Y=B.filter(w=>s(v,w)===1);ck(X.length&&Y.length&&B.join()===X.concat(Y).join(),'noncontiguous');
  rot['h'+v+':0']=X.map(w=>port(w,v)).concat('h'+v+':1');rot['h'+v+':1']=Y.map(w=>port(w,v)).concat('h'+v+':0');pairs.push(['h'+v+':0','h'+v+':1'])
 }
 let seen=new Set,F=[],darts=0;for(let v of Object.keys(rot))for(let w of rot[v]){ck(rot[w].includes(v));darts++;let k=v+'>'+w;if(seen.has(k))continue;let a=v,b=w,Z=[];do{let j=a+'>'+b;ck(!seen.has(j));seen.add(j);Z.push(a);let L=rot[b],c=L[(L.indexOf(a)+1)%L.length];a=b;b=c}while(a+'>'+b!==k);F.push(Z)}
 ck(darts===2*(D.length+h+bd.length)&&Object.keys(rot).length-darts/2+F.length===2,'abstract flipped Euler');ck(F.some(Z=>Z.length===bd.length&&Z.every(v=>bd.includes(v))),'fixed outer');
 return {ok:true,hidden:h,reaches:reaches/2,darts,D,rot,learned,self}
}

function bit(x){return 1<<x}
function pc(x){let t=0;for(;x;x&=x-1)t++;return t}
function ds(N){let P=Array.from({length:N},(_,i)=>i);function f(x){return P[x]===x?x:P[x]=f(P[x])}function j(a,b){a=f(a);b=f(b);if(a===b)return false;P[b]=a;return true}return {f,j}}
function port(n,a,s){return a<n?'o'+a:'h'+a+':'+s}
function negate(x){return x[0]==='o'?'z'+x.slice(1):x.slice(0,-1)+(x.endsWith('0')?'1':'0')}
function phyGraph(n,w){
 let E=w.D.map(([a,s,b,t])=>[port(n,a,s),port(n,b,t)]);
 let M=Array.from({length:w.hidden},(_,i)=>['h'+(n+i)+':0','h'+(n+i)+':1']);return {E,M,rot:w.rot}
}
function literalGraph(E){let O=new Map;function push(a,b,i){let A=O.get(a)||[];A.push([b,i]);O.set(a,A)}E.forEach(([a,b],i)=>{push(a,negate(b),i);push(b,negate(a),i)});return O}
function graphReach(O,n,from='o',to='z'){let H=Array(n).fill(0),self=0;for(let a=0;a<n;a++){let Q=[from+a],P=new Set(Q);for(let i=0;i<Q.length;i++)for(let [v]of O.get(Q[i])||[])if(!P.has(v)){P.add(v);Q.push(v)}for(let b=0;b<n;b++)if(P.has(to+b)){H[a]|=bit(b);if(a===b)self++}}return {H,self}}
function coverFamily(H){
 let n=H.length,full=(1<<n)-1,F=[];for(let m=1;m<=full;m++){let indep=true,max=true;for(let a=0;a<n;a++)if(m>>a&1){if(H[a]&m){indep=false;break}}if(!indep)continue;for(let a=0;a<n;a++)if(!(m>>a&1)&&!(H[a]&m)){max=false;break}if(max)F.push(m)}
 // Greedy choose maximal independent sets covering vertex and nonedge witnesses, with exact check.
 let U=[];for(let a=0;a<n;a++)for(let b=a;b<n;b++)if(!(H[a]>>b&1))U.push([a,b]);let R=[];while(U.length){let best=-1,S=[];for(let m of F){let L=U.filter(([a,b])=>(m>>a&1)&&(m>>b&1));if(L.length>S.length){best=m;S=L}}ck(best>=0);R.push(best);let K=new Set(S.map(x=>x.join()));U=U.filter(x=>!K.has(x.join()))}
 ck(R.length<30);return R;
}
function labelNetwork(n,F,H){
 let I=coverFamily(H),K=I.length,all=(1<<K)-1,O=literalGraph(F.E),L=new Map;
 function add(S,x,m){let R=new Set(S),Q=[];function push(v){if(v[0]==='z'){let a=+v.slice(1);return !(m>>a&1)}if(v[0]==='o'){ck(m>>+v.slice(1)&1);if(!R.has(v)){R.add(v);Q.push(v)}return true}if(R.has(negate(v)))return false;if(!R.has(v)){R.add(v);Q.push(v)}return true}
  if(!push(x))return null;for(let i=0;i<Q.length;i++)for(let [v]of O.get(Q[i])||[])if(!push(v))return null;return R
 }
 for(let j=0;j<K;j++){let m=I[j],S=new Set;for(let a=0;a<n;a++)if(m>>a&1){S=add(S,'o'+a,m);ck(S,'independent old closure')};for(let [u,v]of F.M)if(!S.has(u)&&!S.has(v)){let T=add(S,u,m);if(!T)T=add(S,v,m);ck(T,'transversal extension');S=T}
  for(let [u,v]of F.M)ck(S.has(u)!==S.has(v));for(let [u,v]of F.E)ck(!(S.has(u)&&S.has(v)));for(let x of S)L.set(x,(L.get(x)||0)|bit(j));
 }
 for(let [u,v]of F.M){let a=L.get(u)||0,b=L.get(v)||0;ck(a&&b&&(a^b)===all,'productive complementary labels')}
 for(let [u,v]of F.E)ck(!((L.get(u)||0)&(L.get(v)||0)));
 for(let a=0;a<n;a++)for(let b=0;b<n;b++)ck(Boolean(H[a]>>b&1)===!((L.get('o'+a)||0)&(L.get('o'+b)||0)),'test family exact support');
 return {I,K,all,L};
}
function quotient(n,F,C){
 let {K,all,L}=C,mate=C.mate||((x)=>all^x),verts=F.M.flat(),ix=new Map(verts.map((x,i)=>[x,i])),U=ds(verts.length),tree=new Set,treeAdj=new Map;const key=(a,b)=>[a,b].sort().join('|');
 function join(u,v){if(U.j(ix.get(u),ix.get(v))){let k=key(u,v);tree.add(k);let A=treeAdj.get(u)||[];A.push(v);treeAdj.set(u,A);A=treeAdj.get(v)||[];A.push(u);treeAdj.set(v,A)}}
 for(let [u,v]of F.M)join(u,v);for(let [u,v]of F.E)if(ix.has(u)&&ix.has(v)&&(L.get(u)===mate(L.get(v))))join(u,v);
 let groups=new Map,Z=new Map;for(let [v,i]of ix){let q=U.f(i),A=groups.get(q)||[];A.push(v);groups.set(q,A)}
 let zones=[...groups.values()].map((A,i)=>{let id=n+i,m=Math.min(L.get(A[0]),mate(L.get(A[0])));for(let a of A){ck(L.get(a)===m||L.get(a)===mate(m));Z.set(a,id)}return {id,m,A,ports:[]}});
 let W=[],ext=new Map,portId=(x,i)=>x+'|'+i;
 for(let j=0;j<F.E.length;j++){let [u,v]=F.E[j],i=Z.get(u)??+u.slice(1),k=Z.get(v)??+v.slice(1);if(i===k)continue;
  let a=i<n?0:+(L.get(u)!==zones[i-n].m),b=k<n?0:+(L.get(v)!==zones[k-n].m),id=W.length;W.push({a:i,s:a,b:k,t:b,u,v,j});
  for(let [x,y,i2]of [[u,v,i],[v,u,k]]){let A=ext.get(x)||new Map;A.set(y,id);ext.set(x,A)}
 }
 for(let Q of zones){let vis=new Set;function walk(u,parent=null){ck(!vis.has(u));vis.add(u);let R=F.rot[u],k=parent===null?0:R.indexOf(parent)+1;if(parent!==null)ck(k>0);
   for(let j=0;j<R.length;j++){let v=R[(j+k)%R.length];if(v===parent)continue;if(tree.has(key(u,v)))walk(v,u);else if(ext.get(u)?.has(v))Q.ports.push(ext.get(u).get(v))
  }}walk(Q.A[0]);ck(vis.size===Q.A.length);let want=W.filter(w=>w.a===Q.id||w.b===Q.id).length;ck(Q.ports.length===want&&new Set(Q.ports).size===want)
 }
 return {zones,W,Z,treeCount:tree.size,baseLabel:new Map(zones.map(q=>[q.id,q.m]))};
}
function zoneLit(n,W){return literalGraph(W.map(({a,s,b,t})=>[port(n,a,s),port(n,b,t)]))}
function checkStrict(n,Q,C){let mate=C.mate||((x)=>C.all^x),get=x=>{if(x[0]==='o')return C.L.get(x);if(x[0]==='z')return mate(C.L.get('o'+x.slice(1)));let v=+x.slice(1).split(':')[0],b=+x.at(-1),z=Q.baseLabel.get(v);return b?mate(z):z};let O=zoneLit(n,Q.W),strict=0;
 for(let [u,A]of O)for(let [v]of A){let x=get(u),y=get(v);ck(C.inc?C.inc(x,y):(x&y)===x);if(u[0]==='h'&&v[0]==='h'){ck(x!==y);strict++}}return strict
}
function treeDecomp(n,Q){
 let N=n+Q.zones.length,adj=Array.from({length:N},()=>new Set);function add(a,b){if(a===b)return;adj[a].add(b);adj[b].add(a)}
 for(let {a,b}of Q.W)add(a,b);for(let i=0;i<n;i++)add(i,(i+1)%n);let live=new Set(Array.from({length:N},(_,i)=>i)),ord=[],bags=[],ids=new Map;
 while(live.size){let best=-1,score=Infinity,deg=Infinity;for(let a of live){let A=[...adj[a]],f=0;for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)if(!adj[A[i]].has(A[j]))f++;if(f<score||f===score&&A.length<deg){score=f;deg=A.length;best=a}}
  let A=[...adj[best]];ids.set(best,bags.length);ord.push(best);bags.push([best,...A]);for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)add(A[i],A[j]);for(let a of A)adj[a].delete(best);live.delete(best);adj[best].clear();
 }
 let T=Array.from({length:bags.length},()=>[]),P=[];for(let i=0;i<bags.length;i++){let A=bags[i].slice(1).map(a=>ids.get(a)),p=A.length?Math.min(...A):-1;P.push(p);if(p>=0){ck(p>i);T[p].push(i);T[i].push(p)}}
 let root=P.indexOf(-1);ck(P.filter(v=>v<0).length===1);for(let a=0;a<N;a++){let L=bags.map((B,i)=>B.includes(a)?i:-1).filter(i=>i>=0),S=new Set(L),vis=new Set([L[0]]),Q=[L[0]];for(let j=0;j<Q.length;j++)for(let i of T[Q[j]])if(S.has(i)&&!vis.has(i)){vis.add(i);Q.push(i)}ck(vis.size===L.length)}
 let assignments=Q.W.map(({a,b})=>Math.min(ids.get(a),ids.get(b)));for(let i=0;i<Q.W.length;i++){let {a,b}=Q.W[i];ck(bags[assignments[i]].includes(a)&&bags[assignments[i]].includes(b))}
 return {bags,T,ids,assignments,width:Math.max(...bags.map(B=>B.length))-1};
}
function pieces(n,Q,D,C){
 let {bags,T,ids,assignments}=D,marks=new Set(Array.from({length:n},(_,i)=>ids.get(i))),core=new Set(T.map((_,i)=>i)),deg=T.map(A=>A.length),queue=T.map((A,i)=>A.length<=1&&!marks.has(i)?i:-1).filter(a=>a>=0);for(let j=0;j<queue.length;j++){let u=queue[j];if(!core.has(u)||marks.has(u)||deg[u]>1)continue;core.delete(u);for(let v of T[u])if(core.has(v)){deg[v]--;if(deg[v]<=1&&!marks.has(v))queue.push(v)}}
 let imp=new Set([...core].filter(u=>marks.has(u)||deg[u]>=3)),owner=new Int32Array(T.length).fill(-1),P=[];
 function getPiece(Q0,iface){let id=P.length,A=[];function flood(q){ck(owner[q]<0);owner[q]=id;A.push(q);for(let v of T[q])if(owner[v]<0&&!core.has(v))flood(v)}
  for(let q of Q0)flood(q);P.push({bags:A,iface:[...new Set(iface)],edges:[]});
 }
 for(let v of imp)getPiece([v],bags[v]);
 for(let u of core)if(!imp.has(u)&&owner[u]<0){let A=[u],V=new Set(A),ends=new Set;for(let i=0;i<A.length;i++)for(let v of T[A[i]])if(core.has(v)){if(imp.has(v))ends.add(v);else if(!V.has(v)){V.add(v);A.push(v)}}ck(ends.size===2);getPiece(A,[...ends].flatMap(v=>bags[v]))}
 ck([...owner].every(i=>i>=0)&&P.length<=4*n);assignments.forEach((x,i)=>P[owner[x]].edges.push(i));
 // Independently check every vertex present in multiple pieces or old terminal is exposed
 // at every piece that uses it; interface may intentionally contain unused vertices.
 let used=new Map;P.forEach((p,i)=>{for(let e of p.edges)for(let v of [Q.W[e].a,Q.W[e].b]){let A=used.get(v)||new Set;A.add(i);used.set(v,A)}});for(let [v,A]of used)if(v<n||A.size>1)for(let i of A)ck(P[i].iface.includes(v),'piece interface');
 let keep=new Set,maxLen=0,paths=0,interfaces=0;for(let p of P){let states=p.iface.flatMap(a=>a<n?['o'+a,'z'+a]:['h'+a+':0','h'+a+':1']),O=literalGraph(p.edges.map(i=>{let {a,s,b,t}=Q.W[i];return[port(n,a,s),port(n,b,t)]}));ck(states.length<=4*(D.width+1));interfaces+=states.length;
  for(let a of states){let Q0=[a],P0=new Map([[a,null]]);for(let j=0;j<Q0.length;j++)for(let [v,e]of O.get(Q0[j])||[])if(!P0.has(v)){P0.set(v,[Q0[j],p.edges[e]]);Q0.push(v)}for(let b of states)if(a!==b&&P0.has(b)){let z=b,k=0;while(P0.get(z)){let [v,e]=P0.get(z);keep.add(e);z=v;k++}ck(k<=C.K+1,'strict path bound');maxLen=Math.max(maxLen,k);paths++}}
 }
 return {keep,paths,maxLen,interfaces,pieces:P.length,important:imp.size};
}
function expand(n,F,Q,K){
 // Keep original outer boundary ring, relabel each retained hidden zone as
 // a circular alternating matching cycle with one pair per external port.
 let ports=new Map,rot={},M=[],E=[],pIndex=n,keep=K.keep;
 for(let Z of Q.zones){let L=Z.ports.filter(j=>keep.has(j)),r=L.length;if(!r)continue;let pairs=L.map(e=>{let p='h'+pIndex++,w=[p+':0',p+':1'];M.push(w);let z=Q.W[e],s=z.a===Z.id?z.s:z.t;ports.set(Z.id+','+e,w[s]);return w});
  for(let i=0;i<r;i++){let [u,v]=pairs[i],prev=pairs[(i+r-1)%r][0],next=pairs[(i+1)%r][1],e=L[i],w=Q.W[e],other=w.a===Z.id?w.b:w.a,tag='@'+other+','+e,sel=ports.get(Z.id+','+e);
   if(r===1){rot[u]=[v,...(sel===u?[tag]:[])];rot[v]=[u,...(sel===v?[tag]:[])]}else{rot[v]=[prev,...(sel===v?[tag]:[]),u];rot[u]=[v,...(sel===u?[tag]:[]),next];E.push([u,next])}
  }
 }
 let portAt=(v,e)=>v<n?'o'+v:ports.get(v+','+e);
 for(let [u,L]of Object.entries(rot))rot[u]=L.map(x=>{if(!x.startsWith('@'))return x;let [a,j]=x.slice(1).split(',').map(Number);let v=portAt(a,j);ck(v);return v});
 let oldRing=Object.keys(F.rot).filter(x=>x.startsWith('o')&&+x.slice(1)>=n);let newRing=oldRing.map((_,i)=>'o'+(pIndex+i));let R=new Map(oldRing.map((v,i)=>[v,newRing[i]]));
 let mapOld=new Map;for(let j of keep){let w=Q.W[j],u=portAt(w.a,j),v=portAt(w.b,j);ck(u&&v);E.push([u,v]);if(w.a<n)mapOld.set(w.u+'|'+w.v,v);if(w.b<n)mapOld.set(w.v+'|'+w.u,u)}
 for(let a=0;a<n;a++){let u='o'+a;rot[u]=F.rot[u].map(v=>R.get(v)||mapOld.get(u+'|'+v)).filter(Boolean)}for(let x of oldRing)rot[R.get(x)]=F.rot[x].map(v=>R.get(v)||v);
 let edges=new Set(E.concat(M).map(([a,b])=>[a,b].sort().join('|')));ck(edges.size===E.length+M.length);let ringSet=new Set(newRing),d=0,faces=0,seen=new Set,outer=0;
 for(let [u,L]of Object.entries(rot))for(let v of L){ck(rot[v]?.includes(u),'reciprocity');if(!ringSet.has(u)&&!ringSet.has(v))ck(edges.has([u,v].sort().join('|')));d++;let k=u+'>'+v;if(seen.has(k))continue;let a=u,b=v,Z=[];do{let k=a+'>'+b;ck(!seen.has(k));seen.add(k);Z.push(a);let A=rot[b],c=A[(A.indexOf(a)+1)%A.length];a=b;b=c}while(a+'>'+b!==k);faces++;if(Z.length===2*n&&Z.every(x=>x[0]==='o'))outer++}
 ck(d===2*(E.length+M.length+2*n));ck(Object.keys(rot).length-d/2+faces===2&&outer>=1,'expanded Euler');
 return {E,M,rot,darts:d,faces};
}

function profileNetwork(n,F,H){
 let V=[...new Set(H)],m=V.length,typ=H.map(h=>V.indexOf(h)),mask=(1<<m)-1,mate=x=>(x>>m)|( (x&mask)<<m ),inc=(x,y)=>((x&y&mask)===(x&mask))&&(((x>>m)&(y>>m))===(y>>m)),make=(a,b)=>a|(b<<m),O=literalGraph(F.E),A=new Map;
 for(let a=0;a<n;a++){let Q=['o'+a],S=new Set(Q);for(let j=0;j<Q.length;j++)for(let [v]of O.get(Q[j])||[])if(!S.has(v)){S.add(v);Q.push(v)}for(let v of S)if(v.startsWith('h'))A.set(v,(A.get(v)||0)|bit(typ[a]))}
 let base=Array(m).fill(0);for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(H[a]>>b&1)base[typ[a]]|=bit(typ[b]);
 let L=new Map;for(let a=0;a<n;a++)L.set('o'+a,make(bit(typ[a]),base[typ[a]]));for(let [u,v]of F.M){let a=A.get(u)||0,b=A.get(v)||0;ck(a&&b&&!(a&b));for(let i=0;i<m;i++)if(a>>i&1)ck((base[i]&b)===b);L.set(u,make(a,b));L.set(v,make(b,a))}
 for(let a=0;a<n;a++)for(let b=0;b<n;b++)ck(Boolean(H[a]>>b&1)===Boolean(base[typ[a]]>>typ[b]&1));return{K:2*m,m,L,mate,inc};
}
function pipeline(n,F,C,h){let Q=quotient(n,F,C),R=graphReach(zoneLit(n,Q.W),n);ck(!R.self&&R.H.join()===h.H.join());let strict=checkStrict(n,Q,C),D=treeDecomp(n,Q),P=pieces(n,Q,D,C),T=graphReach(zoneLit(n,Q.W.filter((_,i)=>P.keep.has(i))),n);ck(!T.self&&T.H.join()===h.H.join());let X=expand(n,F,Q,P),U=graphReach(literalGraph(X.E),n);ck(!U.self&&U.H.join()===h.H.join());ck(X.M.length<=2*P.keep.size);ck(D.width<=3*(C.K+1)-1);ck(X.M.length<=1152*n*(C.K+1)**3);return{Q,strict,D,P,X}}
let extraAudit={stocks:0,pairs:0,locked:0,carrierDisjoint:0};
function verifyStock(n,w,extraCheck=false){
 let F=phyGraph(n,w),h=graphReach(literalGraph(F.E),n);if(h.self)return null;
 // Trim physical pairs not on any demanded path, to get nonempty labels.
 let O=literalGraph(F.E),prod=new Set;for(let a=0;a<n;a++){let Q=['o'+a],S=new Set(Q);for(let i=0;i<Q.length;i++)for(let [v]of O.get(Q[i])||[])if(!S.has(v)){S.add(v);Q.push(v)}for(let x of S)if(x.startsWith('h'))prod.add(x)}
 let good=F.M.every(([u,v])=>prod.has(u)&&prod.has(v));if(!good)return null; // generated stocks overwhelmingly productive
 let J=highGroups(n,F);extraAudit.stocks++;extraAudit.pairs+=J.pairs.length;extraAudit.locked+=J.locked;extraAudit.carrierDisjoint+=J.disjointChecks;let C=labelNetwork(n,F,h.H),{Q,strict,D,P,X}=pipeline(n,F,C,h),G=profileNetwork(n,F,h.H),Z=pipeline(n,F,G,h);
 return {n,orig:w.hidden,K:C.K,zones:Q.zones.length,origW:F.E.length,quotW:Q.W.length,keptW:P.keep.size,paid:X.M.length,width:D.width,pieces:P.pieces,paths:P.paths,maxLen:P.maxLen,strict,darts:X.darts,oldChecks:n*n,profile:{m:G.m,zones:Z.Q.zones.length,quotW:Z.Q.W.length,keptW:Z.P.keep.size,paid:Z.X.M.length,darts:Z.X.darts,maxLen:Z.P.maxLen,width:Z.D.width,paths:Z.P.paths},
 ...(extraCheck?{H:h.H,independentFamily:C.I,first:{comparisons:F.E,matching:F.M,rotation:F.rot},result:{comparisons:X.E,matching:X.M,rotation:X.rot}}:{})};
}
function chordStock(n,E,M,signMode){
 let C=[],L=E.map(()=>[]),sign=[];for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(cross(...E[i],...E[j])){let k=C.length,p=cp(M,...E[i],...E[j]);C.push([i,j]);L[i].push({k,p});L[j].push({k,p});sign.push(signMode(i,j))}
 L=L.map(A=>A.sort((a,b)=>cmp(a.p.x,b.p.x)).map(x=>x.k));return directedCounterRotation(n,{E,C,L,sign},true,true);
}
function controls(){
 let total=0,stats={stocks:0,orig:0,zones:0,origW:0,quotW:0,keptW:0,paid:0,paths:0,darts:0,oldChecks:0,nonbip:0,reducedZones:0,reducedW:0,maxK:0,maxWidth:0,maxLen:0,rejected:0,profile:{zones:0,quotW:0,keptW:0,paid:0,darts:0,maxLen:0,maxWidth:0,maxM:0,paths:0}};let banks=[],first=null;
 for(let n=4;n<=9;n++){let M=greedyPrepare(n),all=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)all.push([a,b]);
  for(let k=0;k<180;k++){let coherent=k%2===0,R=Array.from({length:n},()=>rnd(2)),E=all.filter(([a,b])=>(!coherent||R[a]!==R[b])&&rnd(5)<2);if(!E.length)continue;
   let w=chordStock(n,E,M,(i,j)=>coherent?(R[E[i][0]]^R[E[j][0]]):rnd(2));let q=verifyStock(n,w,!first);if(!q){stats.rejected++;continue}if(!first)first=q;stats.stocks++;for(let k of ['orig','zones','origW','quotW','keptW','paid','paths','darts','oldChecks'])stats[k]+=q[k];stats.maxK=Math.max(stats.maxK,q.K);stats.maxWidth=Math.max(stats.maxWidth,q.width);stats.maxLen=Math.max(stats.maxLen,q.maxLen);stats.reducedZones+=+(q.zones<q.orig);stats.reducedW+=+(q.keptW<q.quotW);for(let k of ['zones','quotW','keptW','paid','darts','paths'])stats.profile[k]+=q.profile[k];stats.profile.maxLen=Math.max(stats.profile.maxLen,q.profile.maxLen);stats.profile.maxWidth=Math.max(stats.profile.maxWidth,q.profile.width);stats.profile.maxM=Math.max(stats.profile.maxM,q.profile.m);
   let H=graphReach(literalGraph(phyGraph(n,w).E),n).H,col=Array(n).fill(-1),ok=true;for(let a=0;a<n;a++)if(col[a]<0){col[a]=0;let A=[a];for(let i=0;i<A.length;i++)for(let b=0;b<n;b++)if(H[A[i]]>>b&1){if(col[b]<0){col[b]=1-col[A[i]];A.push(b)}else if(col[b]===col[A[i]])ok=false}}stats.nonbip+=+!ok;
  }
 }
 return {stats,first,banks};
}

function reachPairs(E,n){let O=literalGraph(E),out=[],self=0;for(let a=0;a<n;a++){let Q=['o'+a],S=new Set(Q);for(let j=0;j<Q.length;j++)for(let [v]of O.get(Q[j])||[])if(!S.has(v)){S.add(v);Q.push(v)}for(let b=0;b<n;b++)if(S.has('z'+b)){if(a===b)self++;out.push(a+','+b)}}return {out,self}}
function simpleRotationCheck(F,n){let seen=new Set,darts=0,faces=0,outer=0;for(let [v,L]of Object.entries(F.rot))for(let w of L){ck(F.rot[w]?.includes(v));darts++;let k=v+'>'+w;if(seen.has(k))continue;let a=v,b=w,Z=[];do{let t=a+'>'+b;ck(!seen.has(t));seen.add(t);Z.push(a);let A=F.rot[b],c=A[(A.indexOf(a)+1)%A.length];a=b;b=c}while(a+'>'+b!==k);faces++;if(Z.length===2*n&&Z.every(x=>x.startsWith('o')))outer++}ck(darts===2*(F.M.length+F.E.length+2*n));ck(Object.keys(F.rot).length-darts/2+faces===2&&outer>=1,'input Euler');return darts}
function cycleBank(r){
 let n=2*r,N=n+r,F={E:[],M:[],rot:{}};for(let i=0;i<n;i++){let a='o'+i,b='o'+(N+i),prev='o'+(N+(i+n-1)%n),u='h'+(n+Math.floor(i/2))+':'+(i%2);F.E.push([a,u]);F.rot[a]=[prev,b,u];F.rot[b]=[a,'o'+((i+1)%n)]}
 for(let i=0;i<r;i++){let m='h'+(n+i)+':0',p='h'+(n+i)+':1',prev='h'+(n+(i+r-1)%r)+':1',next='h'+(n+(i+1)%r)+':0';F.M.push([m,p]);F.E.push([p,next]);F.rot[m]=[prev,'o'+(2*i),p];F.rot[p]=[m,'o'+(2*i+1),next]}
 let L=new Map;for(let a=0;a<n;a++)L.set('o'+a,a%2?2:1);for(let [m,p]of F.M){L.set(m,2);L.set(p,1)}return{n,F,C:{K:2,all:3,L}};
}
function longChain(r){
 let n=2,N=n+r,F={E:[],M:[],rot:{}},K=r+1,all=(1<<K)-1,L=new Map([['o0',1],['o1',2]]);
 for(let i=0;i<r;i++){let m='h'+(n+i)+':0',p='h'+(n+i)+':1',prev=i?'h'+(n+i-1)+':1':'o0',next=i<r-1?'h'+(n+i+1)+':0':'o1';F.M.push([m,p]);F.E.push([prev,m]);F.rot[m]=[prev,p];F.rot[p]=[m,next];let z=1;for(let j=0;j<i;j++)z|=1<<(j+2);L.set(p,z);L.set(m,all^z)}
 F.E.push(['h'+(n+r-1)+':1','o1']);for(let a=0;a<n;a++){let v='o'+a,q='o'+(N+a),prev='o'+(N+(a+n-1)%n),u=a?'h'+(n+r-1)+':1':'h'+n+':0';F.rot[v]=[prev,q,u];F.rot[q]=[v,'o'+((a+1)%n)]}
 return{n,F,C:{K,all,L}};
}
function custom(d){let {n,F,C}=d,d0=simpleRotationCheck(F,n),h=reachPairs(F.E,n);ck(!h.self);let Q=quotient(n,F,C),strict=checkStrict(n,Q,C),D=treeDecomp(n,Q),P=pieces(n,Q,D,C),X=expand(n,F,Q,P),R=reachPairs(X.E,n);ck(!R.self&&R.out.join()===h.out.join());return{n,K:C.K,orig:F.M.length,origDarts:d0,zones:Q.zones.length,quotW:Q.W.length,keptW:P.keep.size,paid:X.M.length,darts:X.darts,reaches:h.out.length,strict,width:D.width,pieces:P.pieces,maxLen:P.maxLen,paths:P.paths}}
function main(){let R=controls();R.largeBanks=[2,3,5,10,20,40,80].map(r=>custom(cycleBank(r)));R.longChains=[2,3,5,10,20,26].map(r=>custom(longChain(r)));return R}

function twinRules(n,H){let V=[...new Set(H)],m=V.length,typ=H.map(x=>V.indexOf(x)),A=Array.from({length:m},()=>[]),base=Array(m).fill(0);for(let a=0;a<n;a++){A[typ[a]].push(a);for(let b=0;b<n;b++)if(H[a]>>b&1)base[typ[a]]|=1<<typ[b]}
 function runs(U,V){let set=new Set(U.concat(V)),word=Array.from({length:n},(_,i)=>i).filter(i=>set.has(i)).map(i=>U.includes(i)?0:1);if(!U.length||!V.length)return 0;let r=0;for(let j=0;j<word.length;j++)if(word[j]!==word[(j+1)%word.length])r++;return r/2}
 let check={high:0,crossEdges:0,pairs:0,nonadj:0,adj:0,locked:0,classes:[]};
 for(let i=0;i<m;i++){let U=A[i],B=Array.from({length:n},(_,a)=>a).filter(a=>H[U[0]]>>a&1),r=runs(U,B);if(r<3)continue;check.high++;let X=Array.from({length:n},(_,a)=>a).filter(a=>(H[a]&H[U[0]])===H[U[0]]),g=Array(n).fill(-1);for(let j=0;j<U.length;j++){let a=(U[j]+1)%n;while(a!==U[(j+1)%U.length]){g[a]=j;a=(a+1)%n}}let BB=new Set(B),XX=new Set(X);
  for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(g[a]>=0&&g[b]>=0&&g[a]!==g[b]&&(H[a]>>b&1)){ck((BB.has(a)&&XX.has(b))||(BB.has(b)&&XX.has(a)),'cross-gap');check.crossEdges++}
  for(let a of B)for(let b of B)if(a<b&&H[a]>>b&1){ck(g[a]===g[b]);check.locked++}check.classes.push({U,B,X,r,g})
 }
 for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)if(runs(A[i],A[j])>=3){check.pairs++;let u=base[i],v=base[j];if(!(u>>j&1)){ck(u===v||u===0||v===0,'distinct active nonadjacent interlacing');check.nonadj++}else{ck(!(u&v),'triangle interlacing');for(let a=0;a<m;a++)if(u>>a&1)ck((base[a]&v)===v,'complete neighbor join');check.adj++}}
 return check
}
function bankMerge(n,F,bank){
 let O=literalGraph(F.E),h=graphReach(O,n),A=bank.U,B=bank.B;function BFS(a){let Q=[a],P=new Map([[a,null]]);for(let i=0;i<Q.length;i++)for(let [v,e]of O.get(Q[i])||[])if(!P.has(v)){P.set(v,[Q[i],e]);Q.push(v)}return P}
 let PS=A.map(a=>BFS('o'+a)),core=null;for(let [u,v]of F.M)for(let p of [u,v])if(!core&&PS.every(P=>P.has(p))&&B.every(b=>BFS(p).has('z'+b)))core=p;ck(core,'full bank');
 let R=new Set,pre=BFS(core);for(let p of pre.keys())if(p.startsWith('h')&&BFS(p).has(core))R.add(p);
 for(let P of PS){let p=core;while(P.get(p)){if(p.startsWith('h'))R.add(p);p=P.get(p)[0]}}
 for(let p of R)ck(!R.has(negate(p)));
 let L=new Map;for(let [u,v]of F.M){if(R.has(u)||R.has(v)){L.set(u,R.has(u)?0:1);L.set(v,R.has(v)?0:1)}else{let k=2+2*L.size;L.set(u,k);L.set(v,k+1)}}
 let Q=quotient(n,F,{L,all:0,mate:x=>x^1}),bankZone=Q.zones.find(z=>z.A.includes(core));ck(bankZone.A.length===2*R.size,'exact R connected');let z=graphReach(zoneLit(n,Q.W),n);ck(!z.self&&z.H.join()===h.H.join());
 let X=expand(n,F,Q,{keep:new Set(Q.W.map((_,i)=>i))}),w=graphReach(literalGraph(X.E),n);ck(!w.self&&w.H.join()===h.H.join());
 let adjOld=new Set(Q.W.filter(w=>w.a===bankZone.id&&w.b<n||w.b===bankZone.id&&w.a<n).map(w=>w.a<n?w.a:w.b));ck(A.every(a=>adjOld.has(a)));
 return{A,B,X:bank.X,r:bank.r,mergedPairs:R.size,zones:Q.zones.length,bankPorts:bankZone.ports.length,paid:X.M.length,darts:X.darts};
}
function sectorControls(){
 let T={stocks:0,high:0,pairs:0,nonadj:0,adj:0,crossEdges:0,locked:0,mergeDarts:0,mergePairs:0},examples=[];
 for(let n=6;n<=10;n++){let M=greedyPrepare(n);for(let k=0;k<100;k++){let E=[],color=Array.from({length:n},(_,i)=>i%2);for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(color[a]!==color[b]&&rnd(5)<4)E.push([a,b]);if(!E.length)continue;let w=chordStock(n,E,M,(i,j)=>color[E[i][0]]^color[E[j][0]]),F=phyGraph(n,w),H=graphReach(literalGraph(F.E),n);ck(!H.self);let q=twinRules(n,H.H);T.stocks++;for(let key of ['high','pairs','nonadj','adj','crossEdges','locked'])T[key]+=q[key];for(let bank of q.classes){let v=bankMerge(n,F,bank);T.mergePairs+=v.mergedPairs;T.mergeDarts+=v.darts;if(examples.length<4)examples.push({n,H:H.H,...v})}}
 }
 // Add true alternating full biclique with one private demand between consecutive B leaves
 // in a single gap. Type A occurs r times, B has r runs, and B-B residual edge is locked.
 let special=[];for(let r=3;r<=5;r++){
  let n=2*r+1,AA=[0,2,5];AA=Array.from({length:r},(_,i)=>i===0?0:2*i+1);let BB=Array.from({length:n},(_,i)=>i).filter(i=>!AA.includes(i)),E=[];for(let a of AA)for(let b of BB)E.push([Math.min(a,b),Math.max(a,b)]);E.push([1,2]);E.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
  let M=greedyPrepare(n),w=chordStock(n,E,M,(i,j)=>+(AA.includes(E[i][0])!==AA.includes(E[j][0]))),F=phyGraph(n,w),H=graphReach(literalGraph(F.E),n);ck(!H.self,'special self');let q=twinRules(n,H.H);ck(q.high>=1);for(let bank of q.classes){let v=bankMerge(n,F,bank);special.push({n,H:H.H,...v})}
 }
 let I=Array.from({length:7},(_,i)=>i),E=[[0,6],[2,6],[4,6]],w=chordStock(7,E,greedyPrepare(7),()=>0),F=phyGraph(7,w),H=graphReach(literalGraph(F.E),7);ck(!H.self);let isolated=twinRules(7,H.H);ck(isolated.nonadj===1&&isolated.high===0);return{T,examples,special,isolated:{H:H.H,nonadj:isolated.nonadj}};
}


function locateCore(n,F,A,B){
 let O=literalGraph(F.E);function BFS(a){let Q=[a],P=new Map([[a,null]]);for(let i=0;i<Q.length;i++)for(let [v,e]of O.get(Q[i])||[])if(!P.has(v)){P.set(v,[Q[i],e]);Q.push(v)}return P}
 let HA=BFS('o'+A[0]),HB=BFS('o'+B[0]),NA=Array.from({length:n},(_,i)=>i).filter(i=>HA.has('z'+i)),NB=Array.from({length:n},(_,i)=>i).filter(i=>HB.has('z'+i)),PA=A.map(a=>BFS('o'+a)),PB=B.map(b=>BFS('o'+b));let core=null;
 for(let [u,v]of F.M)for(let p of [u,v])if(!core&&PA.every(P=>P.has(p))&&PB.every(P=>P.has(negate(p)))&&NA.every(b=>BFS(p).has('z'+b))&&NB.every(a=>BFS(negate(p)).has('z'+a)))core=p;ck(core,'shared full neighbor bank');return{core,BFS,NA,NB}
}
function insertGap(n,F,a,b,A,B,word,order=null){
 order=order||Array.from({length:n},(_,i)=>i);let at=order.indexOf(a);ck(order[(at+1)%n]===b);let old=reachPairs(F.E,n);ck(!old.self);let {core,BFS,NA,NB}=locateCore(n,F,A,B);
 function first(x,goal){let P=BFS('o'+x);ck(P.has(goal));let v=goal;while(P.get(v)[0]!=='o'+x)v=P.get(v)[0];return negate(v)}
 let u=first(a,core),v=first(b,negate(core));ck(u!==v);let dA='o'+a,dB='o'+b;
 // Remove all other comparisons at the two chosen old endpoints; old reach verified.
 let G={E:F.E.filter(([x,y])=>!(x===dA&&y!==u||y===dA&&x!==u||x===dB&&y!==v||y===dB&&x!==v)),M:F.M.map(w=>w.slice()),rot:{}};
 let keep=new Set(G.E.concat(G.M).map(([x,y])=>[x,y].sort().join('|')));
 let oldSet=new Set(Array.from({length:n},(_,i)=>'o'+i)),ring=Object.keys(F.rot).filter(x=>x.startsWith('o')&&!oldSet.has(x)),ringSet=new Set(ring),rename=new Map(ring.map((x,i)=>[x,'o'+(1000000+i)]));
 for(let [x,L]of Object.entries(F.rot)){let R=L.filter(y=>keep.has([x,y].sort().join('|'))||ringSet.has(x)||ringSet.has(y));G.rot[rename.get(x)||x]=R.map(y=>rename.get(y)||y)}
 let live=new Set(['o0']),queue=['o0'];for(let i=0;i<queue.length;i++)for(let v of G.rot[queue[i]])if(!live.has(v)){live.add(v);queue.push(v)}for(let x of Object.keys(G.rot))if(!live.has(x))delete G.rot[x];G.M=G.M.filter(([a,b])=>live.has(a)&&live.has(b));G.E=G.E.filter(([a,b])=>live.has(a)&&live.has(b));
 ck(reachPairs(G.E,n).out.join()===old.out.join(),'prune only endpoint fans');
 let N=n+word.length,newRing=Array.from({length:word.length+1},(_,i)=>'o'+(2000000+i)),mid=G.rot[dA].find(x=>x.startsWith('o')&&G.rot[dB].includes(x));ck(mid,'adjacent old ring');
 let aR=G.rot[dA],bR=G.rot[dB];ck(aR.length===3&&bR.length===3);aR[aR.indexOf(mid)]=newRing[0];bR[bR.indexOf(mid)]=newRing.at(-1);delete G.rot[mid];
 let maxH=Math.max(...G.M.flat().map(x=>+x.slice(1).split(':')[0])),L=word.length+2,ports=[u,...word.map((_,i)=>'o'+(n+i)),v],sel=[0,...word.map(t=>t===0?1:0),1],pairs=ports.map((_,i)=>['h'+(maxH+i+1)+':0','h'+(maxH+i+1)+':1']);
 for(let i=0;i<L;i++){let [p,m]=pairs[i],prev=pairs[(i+L-1)%L][0],next=pairs[(i+1)%L][1],ext=ports[i],j=sel[i];G.M.push([p,m]);G.E.push([p,next],[pairs[i][j],ext]);G.rot[m]=[prev,...(j===1?[ext]:[]),p];G.rot[p]=[m,...(j===0?[ext]:[]),next]}
 // Port on interior face of the free boundary gap: after old a at u,
 // before old b at v. Chosen original endpoint degree-one fans guarantee access.
 let R=G.rot[u],j=R.indexOf(dA);ck(j>=0);R.splice(j+1,0,pairs[0][0]);R=G.rot[v];j=R.indexOf(dB);ck(j>=0);R.splice(j,0,pairs.at(-1)[1]);
 for(let i=0;i<word.length;i++){let x='o'+(n+i);G.rot[x]=[newRing[i],newRing[i+1],pairs[i+1][sel[i+1]]]}
 for(let i=0;i<newRing.length;i++)G.rot[newRing[i]]=[i===0?dA:'o'+(n+i-1),i===word.length?dB:'o'+(n+i)];
 let newOrder=order.slice(0,at+1).concat(Array.from({length:word.length},(_,i)=>n+i),order.slice(at+1));let darts=simpleRotationCheck(G,N),now=reachPairs(G.E,N);ck(!now.self,'pumped self');let S=new Set(old.out),next=new Set(now.out),demand=(i,j)=>{if(i<n&&j<n)return S.has(i+','+j);if(i>=n&&j>=n)return word[i-n]!==word[j-n];if(i>=n)return S.has((word[i-n]===0?a:b)+','+j);return S.has(i+','+(word[j-n]===0?a:b))};
 for(let i=0;i<N;i++)for(let j=0;j<N;j++)ck(next.has(i+','+j)===demand(i,j),'pumped pair '+i+','+j);
 return{G,N,order:newOrder,stats:{n,N,inserted:word.length,oldPaid:F.M.length,newPaid:G.M.length,darts,orderedChecks:N*N,reaches:now.out.length,core,ports:[u,v],pruned:F.E.length-(G.E.length-2*L)}} 
}
function findHighAdjacent(n,F,order=null){order=order||Array.from({length:n},(_,i)=>i);let H=graphReach(literalGraph(F.E),n).H,types=[...new Set(H)],C=types.map(x=>Array.from({length:n},(_,i)=>i).filter(i=>H[i]===x));for(let i=0;i<C.length;i++)for(let j=0;j<C.length;j++)if(i!==j&&H[C[i][0]]>>C[j][0]&1){let U=new Set(C[i]),V=new Set(C[j]),W=order.filter(a=>U.has(a)||V.has(a)).map(a=>+U.has(a)),r=W.filter((x,i)=>x!==W[(i+1)%W.length]).length/2;if(r<3)continue;for(let k=0;k<order.length;k++){let a=order[k],b=order[(k+1)%order.length];if(U.has(a)&&V.has(b))return{a,b,A:C[i],B:C[j],r,H}}}return null}
function pumpingControls(){
 let P=[],tot={stocks:0,newOld:0,checks:0,darts:0,addedPairs:0,pruned:0},example=null;
 for(let r=3;r<=8;r++){let {n,F}=cycleBank(r),ord=Array.from({length:n},(_,i)=>i);for(let q of [1,2,3,5]){let C=findHighAdjacent(n,F,ord);ck(C);let z=insertGap(n,F,C.a,C.b,C.A,C.B,Array.from({length:q},(_,i)=>i%2),ord);P.push(z.stats);if(!example)example={input:F,output:z.G,order:z.order,stats:z.stats};tot.stocks++;tot.newOld+=q;tot.checks+=z.stats.orderedChecks;tot.darts+=z.stats.darts;tot.addedPairs+=z.stats.newPaid-z.stats.oldPaid;tot.pruned+=z.stats.pruned;n=z.N;F=z.G;ord=z.order}}
 for(let n=6;n<=10;n++){let M=greedyPrepare(n);for(let k=0;k<80;k++){let color=Array.from({length:n},(_,i)=>i%2),E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(color[a]!==color[b]&&rnd(5)<4)E.push([a,b]);if(!E.length)continue;let w=chordStock(n,E,M,(i,j)=>color[E[i][0]]^color[E[j][0]]),F=phyGraph(n,w),C=findHighAdjacent(n,F);if(!C)continue;let q=1+rnd(7),z=insertGap(n,F,C.a,C.b,C.A,C.B,Array.from({length:q},(_,i)=>rnd(2)));P.push(z.stats);tot.stocks++;tot.newOld+=q;tot.checks+=z.stats.orderedChecks;tot.darts+=z.stats.darts;tot.addedPairs+=z.stats.newPaid-z.stats.oldPaid;tot.pruned+=z.stats.pruned}}
 let specials=[];for(let r=4;r<=6;r++){let n=2*r+1,AA=Array.from({length:r},(_,i)=>i===0?0:2*i+1),BB=Array.from({length:n},(_,i)=>i).filter(i=>!AA.includes(i)),E=[];for(let a of AA)for(let b of BB)E.push([Math.min(a,b),Math.max(a,b)]);E.push([1,2]);E.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let M=greedyPrepare(n),w=chordStock(n,E,M,(i,j)=>+(AA.includes(E[i][0])!==AA.includes(E[j][0]))),F=phyGraph(n,w),C=findHighAdjacent(n,F);ck(C);let q=6,z=insertGap(n,F,C.a,C.b,C.A,C.B,[0,1,0,1,0,1]);specials.push(z.stats);tot.stocks++;tot.newOld+=q;tot.checks+=z.stats.orderedChecks;tot.darts+=z.stats.darts;tot.addedPairs+=z.stats.newPaid-z.stats.oldPaid;tot.pruned+=z.stats.pruned}
 return{tot,P,specials,example}
}

function typeVector(n,F){let R=reachPairs(F.E,n),S=new Set(R.out),types=[],key=[];for(let a=0;a<n;a++){let k=Array.from({length:n},(_,b)=>S.has(a+','+b)?'1':'0').join('');if(!key.includes(k))key.push(k);types.push(key.indexOf(k))}return{types,m:key.length,S}}
function shorter(n,F,keep){
 let ids=new Map(keep.map((a,i)=>[a,i])),N=keep.length,oldSet=new Set(Array.from({length:n},(_,i)=>'o'+i)),map=x=>x[0]==='o'?'o'+ids.get(+x.slice(1)):x,good=x=>!oldSet.has(x)||ids.has(+x.slice(1)),G={E:F.E.filter(([a,b])=>good(a)&&good(b)).map(([a,b])=>[map(a),map(b)]),M:F.M.map(w=>w.slice()),rot:{}};
 for(let [x,L]of Object.entries(F.rot))if(x.startsWith('h'))G.rot[x]=L.filter(good).map(map);
 for(let i=0;i<N;i++){let a=keep[i],L=F.rot['o'+a],inner=L.filter(x=>x.startsWith('h'));G.rot['o'+i]=['o'+(3000000+(i+N-1)%N),'o'+(3000000+i),...inner];G.rot['o'+(3000000+i)]=['o'+i,'o'+((i+1)%N)]}
 let live=new Set(['o0']),Q=['o0'];for(let i=0;i<Q.length;i++)for(let v of G.rot[Q[i]])if(!live.has(v)){live.add(v);Q.push(v)}for(let x of Object.keys(G.rot))if(!live.has(x))delete G.rot[x];G.M=G.M.filter(([a,b])=>live.has(a)&&live.has(b));G.E=G.E.filter(([a,b])=>live.has(a)&&live.has(b));
 simpleRotationCheck(G,N);return{G,N,ids}
}
function roundtrip(n,F,order){
 let v=typeVector(n,F),word=order.map(a=>v.types[a]);ck(word.every((a,i)=>a!==word[(i+1)%word.length]));let blocks=[],L=[],S=new Set;for(let a of order){let t=v.types[a];if(!S.has(t)&&S.size===2){blocks.push(L);L=[];S=new Set}S.add(t);L.push(a)}if(L.length)blocks.push(L);
 ck(blocks.length<=8*v.m*(v.m-1)/2+1);let keep=[],gaps=[];for(let W of blocks){if(W.length<=7){keep.push(...W);continue}let p=W.length%2?6:5;keep.push(...W.slice(0,p),W.at(-1));gaps.push({a:W[p-1],b:W.at(-1),X:W.slice(p,-1).map(a=>v.types[a])})}
 let {G,N,ids}=shorter(n,F,keep),ord=Array.from({length:N},(_,i)=>i),ty=keep.map(a=>v.types[a]),initial=G.M.length,darts=0,total=0;
 for(let g of gaps){let a=ids.get(g.a),b=ids.get(g.b),A=Array.from({length:N},(_,i)=>i).filter(i=>ty[i]===ty[a]),B=Array.from({length:N},(_,i)=>i).filter(i=>ty[i]===ty[b]),z=insertGap(N,G,a,b,A,B,g.X.map(x=>+(x===ty[b])),ord);ty.push(...g.X);G=z.G;N=z.N;ord=z.order;total+=z.stats.inserted;darts+=z.stats.darts}
 ck(N===n&&ord.map(i=>ty[i]).join()===word.join(),'word restored');let R=reachPairs(G.E,N),SS=new Set(R.out),base=Array.from({length:v.m},()=>Array(v.m).fill(false));for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(v.S.has(a+','+b))base[v.types[a]][v.types[b]]=true;for(let a=0;a<N;a++)for(let b=0;b<N;b++)ck(SS.has(a+','+b)===base[ty[a]][ty[b]]);ck(G.M.length<=initial+2*total);
 return{n,m:v.m,blocks:blocks.map(W=>W.length),kept:keep.length,gaps:gaps.length,initialPaid:initial,finalPaid:G.M.length,inserted:total,darts,checks:n*n}
}
function roundtripControls(){
 let R=[];
 for(let r=3;r<=6;r++){let {n,F}=cycleBank(r),ord=Array.from({length:n},(_,i)=>i),C=findHighAdjacent(n,F,ord),z=insertGap(n,F,C.a,C.b,C.A,C.B,Array.from({length:12},(_,i)=>1-i%2),ord);R.push(roundtrip(z.N,z.G,z.order))}
 for(let r=4;r<=5;r++){let n=2*r+1,AA=Array.from({length:r},(_,i)=>i===0?0:2*i+1),BB=Array.from({length:n},(_,i)=>i).filter(i=>!AA.includes(i)),E=[];for(let a of AA)for(let b of BB)E.push([Math.min(a,b),Math.max(a,b)]);E.push([1,2]);E.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let M=greedyPrepare(n),w=chordStock(n,E,M,(i,j)=>+(AA.includes(E[i][0])!==AA.includes(E[j][0]))),F=phyGraph(n,w),C=findHighAdjacent(n,F),z=insertGap(n,F,C.a,C.b,C.A,C.B,Array.from({length:10},(_,i)=>1-i%2));R.push(roundtrip(z.N,z.G,z.order))}
 return R
}

function highGroups(n,F,order){
 order=order||Array.from({length:n},(_,i)=>i);let v=typeVector(n,F),ty=v.types,m=v.m,C=Array.from({length:m},()=>[]),N=C.map(()=>new Set);for(let a=0;a<n;a++){C[ty[a]].push(a);for(let b=0;b<n;b++)if(v.S.has(a+','+b))N[ty[a]].add(ty[b])}
 let active=C.map((_,i)=>i).filter(i=>N[i].size),mate=Array(m).fill(-1),pairs=[],checks=0,locked=0;
 function r(a,b){let W=order.filter(x=>ty[x]===a||ty[x]===b).map(x=>ty[x]);return W.filter((x,i)=>x!==W[(i+1)%W.length]).length/2}
 for(let i of active)for(let j of active)if(i<j&&r(i,j)>=2){ck(N[i].has(j)&&mate[i]<0&&mate[j]<0,'interlacing graph matching');ck([...N[i]].every(x=>!N[j].has(x)));for(let x of N[i])for(let y of N[j])ck(N[x].has(y),'interlacing complete bank');mate[i]=j;mate[j]=i;pairs.push([i,j])}
 let O=literalGraph(F.E),cache=new Map,disjointChecks=0;function trace(a,b){let key=a+','+b;if(cache.has(key))return cache.get(key);let S='o'+a,D='z'+b,Q=[S],P=new Map([[S,null]]);for(let i=0;i<Q.length&&!P.has(D);i++)for(let [v]of O.get(Q[i])||[])if(!P.has(v)){P.set(v,Q[i]);Q.push(v)}ck(P.has(D));let R=new Set;for(let x=D;x!==null;x=P.get(x))if(x.startsWith('h')){let p=x.split(':')[0];ck(!R.has(p));R.add(p)}cache.set(key,R);return R}
 let merges=[];for(let [i,j]of pairs){let A=C[i],B=C[j],S=N[j],T=N[i],P=new Set(A.concat(B)),g=Array(n).fill(-1),last=-1,carrier=new Set;for(let a of A)for(let b of B)for(let x of trace(a,b))carrier.add(x);let anchor=order.findIndex(x=>P.has(x));for(let k=0;k<n;k++){let a=order[(anchor+k)%n];if(P.has(a))last=a;else g[a]=last}
  for(let x of C.flat())if(!P.has(x))for(let y of C.flat())if(x<y&&!P.has(y)&&g[x]!==g[y]&&v.S.has(x+','+y)){ck(S.has(ty[x])&&T.has(ty[y])||S.has(ty[y])&&T.has(ty[x]),'P gap cross');checks++}
  for(let k of active)if(k!==i&&k!==j){let L=C[k],d=null;if(!S.has(k)&&!T.has(k))d=[...N[k]][0];else if(S.has(k))d=[...N[k]].find(x=>!T.has(x));else d=[...N[k]].find(x=>!S.has(x));ck(d!==undefined&&d!==i&&d!==j,'outside extra neighbor');let z=g[L[0]];ck(L.concat(C[d]).every(x=>g[x]===z),'all clones one P gap');for(let a of L)for(let b of C[d])for(let p of trace(a,b)){ck(!carrier.has(p),'nonbank carrier paths intersect');disjointChecks++}locked++}
  for(let [k,l]of pairs)if(k!==i){ck(C[k].concat(C[l]).every(x=>g[x]===g[C[k][0]]),'other high group one P gap')}
  merges.push({A,B,NA:[...T],NB:[...S],g,r:r(i,j)})
 }
 let group=ty.map((x)=>mate[x]<0?x:Math.min(x,mate[x])),word=order.filter(a=>N[ty[a]].size).map(a=>group[a]),runs=word.filter((x,i)=>x!==word[(i+word.length-1)%word.length]);if(word.length&&!runs.length)runs=[word[0]];let D=[...new Set(runs)];for(let i=0;i<D.length;i++)for(let j=i+1;j<D.length;j++){let W=runs.filter(x=>x===D[i]||x===D[j]),nrun=W.filter((x,k)=>x!==W[(k+W.length-1)%W.length]).length/2;ck(nrun===1,'all group pairs noninterlacing')}
 return{...v,group,groups:D.length,pairs,word,runs,checks,locked,merges,disjointChecks};
}
function mergeDoubleBank(n,F,{A,B}){
 let {core,BFS}=locateCore(n,F,A,B),R=new Set;for(let p of BFS(core).keys())if(p.startsWith('h')&&BFS(p).has(core))R.add(p);
 for(let [L,s,flip]of [[A,core,false],[B,negate(core),true]])for(let a of L){let P=BFS('o'+a),p=s;ck(P.has(p));while(P.get(p)){if(p.startsWith('h'))R.add(flip?negate(p):p);p=P.get(p)[0]}}
 for(let p of R)ck(!R.has(negate(p)));let L=new Map;for(let [u,v]of F.M){if(R.has(u)||R.has(v)){L.set(u,R.has(u)?0:1);L.set(v,R.has(v)?0:1)}else{let k=2+2*L.size;L.set(u,k);L.set(v,k+1)}}
 let Q=quotient(n,F,{L,all:0,mate:x=>x^1}),bankZone=Q.zones.find(z=>z.A.includes(core));ck(bankZone.A.length===2*R.size);let old=reachPairs(F.E,n),X=expand(n,F,Q,{keep:new Set(Q.W.map((_,i)=>i))}),w=reachPairs(X.E,n);ck(!w.self&&w.out.join()===old.out.join());
 let adj=new Set(Q.W.filter(w=>w.a===bankZone.id&&w.b<n||w.b===bankZone.id&&w.a<n).map(w=>w.a<n?w.a:w.b));ck(A.concat(B).every(x=>adj.has(x)));return{pairs:R.size,zonePorts:bankZone.ports.length,darts:X.darts}
}
function groupRoundtrip(n,F,order){
 let v=highGroups(n,F,order),word=order.map(a=>v.types[a]);ck(word.every((a,i)=>a!==word[(i+1)%word.length]));let at=order.findIndex((a,i)=>v.group[a]!==v.group[order[(i+order.length-1)%order.length]]);if(at>0){order=order.slice(at).concat(order.slice(0,at));word=order.map(a=>v.types[a])}
 let blocks=[],L=[];for(let a of order){if(L.length&&v.group[a]!==v.group[L[0]]){blocks.push(L);L=[]}L.push(a)}if(L.length)blocks.push(L);ck(blocks.length===v.runs.length);
 let keep=[],gaps=[];for(let W of blocks){if(W.length<=7){keep.push(...W);continue}let p=W.length%2?6:5;keep.push(...W.slice(0,p),W.at(-1));gaps.push({a:W[p-1],b:W.at(-1),X:W.slice(p,-1).map(a=>v.types[a])})}
 let {G,N,ids}=shorter(n,F,keep),ord=Array.from({length:N},(_,i)=>i),ty=keep.map(a=>v.types[a]),initial=G.M.length,darts=0,total=0;
 for(let g of gaps){let a=ids.get(g.a),b=ids.get(g.b),A=Array.from({length:N},(_,i)=>i).filter(i=>ty[i]===ty[a]),B=Array.from({length:N},(_,i)=>i).filter(i=>ty[i]===ty[b]),z=insertGap(N,G,a,b,A,B,g.X.map(x=>+(x===ty[b])),ord);ty.push(...g.X);G=z.G;N=z.N;ord=z.order;total+=z.stats.inserted;darts+=z.stats.darts}
 ck(N===n&&ord.map(i=>ty[i]).join()===word.join());let R=reachPairs(G.E,N),S=new Set(R.out),base=Array.from({length:v.m},()=>Array(v.m).fill(false));for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(v.S.has(a+','+b))base[v.types[a]][v.types[b]]=true;for(let a=0;a<N;a++)for(let b=0;b<N;b++)ck(S.has(a+','+b)===base[ty[a]][ty[b]]);ck(G.M.length<=initial+2*total);
 return{n,m:v.m,groups:v.groups,high:v.pairs.length,groupRuns:blocks.map(W=>W.length),kept:keep.length,initialPaid:initial,finalPaid:G.M.length,inserted:total,darts,checks:n*n}
}
function groupControls(){
 let T={stocks:0,types:0,pairs:0,locked:0,crossEdges:0,merges:0,mergePairs:0,mergeDarts:0,maxGroups:0,multiHigh:0,lowPairs:0,carrierDisjoint:0},R=[],examples=[];
 for(let n=6;n<=10;n++){let M=greedyPrepare(n);for(let k=0;k<100;k++){let color=Array.from({length:n},(_,i)=>i%2),E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(color[a]!==color[b]&&rnd(5)<4)E.push([a,b]);if(!E.length)continue;let w=chordStock(n,E,M,(i,j)=>color[E[i][0]]^color[E[j][0]]),F=phyGraph(n,w),G=highGroups(n,F);T.stocks++;T.types+=G.m;T.pairs+=G.pairs.length;T.locked+=G.locked;T.crossEdges+=G.checks;T.carrierDisjoint+=G.disjointChecks;T.maxGroups=Math.max(T.maxGroups,G.groups);T.multiHigh+=+(G.pairs.length>1);for(let m of G.merges){if(m.r<3){T.lowPairs++;continue}let q=mergeDoubleBank(n,F,m);T.merges++;T.mergePairs+=q.pairs;T.mergeDarts+=q.darts}}}
 for(let r=2;r<=5;r++){let n=4*r,ty=Array.from({length:n},(_,i)=>i<2*r?i%2:2+(i%2)),E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(Math.abs(ty[a]-ty[b])===1)E.push([a,b]);let M=greedyPrepare(n),w=chordStock(n,E,M,(i,j)=>(ty[E[i][0]]%2)^(ty[E[j][0]]%2)),F=phyGraph(n,w),H=reachPairs(F.E,n);ck(!H.self);let S=new Set(H.out);for(let a=0;a<n;a++)for(let b=0;b<n;b++)ck(S.has(a+','+b)===(Math.abs(ty[a]-ty[b])===1),'two high path stock');let G=highGroups(n,F);ck(G.pairs.length===2);let merges=G.merges.filter(m=>m.r>=3).map(m=>mergeDoubleBank(n,F,m));examples.push({n,groups:G.groups,pairs:G.pairs,locked:G.locked,groupRuns:G.runs,merges});
  if(r>=3&&r<=4){let ord=Array.from({length:n},(_,i)=>i);for(let a of [0,2*r]){let b=a+1,A=Array.from({length:n},(_,i)=>i).filter(i=>ty[i]===ty[a]),B=Array.from({length:n},(_,i)=>i).filter(i=>ty[i]===ty[b]);let z=insertGap(n,F,a,b,A,B,[1,0,1,0,1,0,1,0],ord);for(let i=0;i<8;i++)ty.push(i%2?ty[a]:ty[b]);n=z.N;F=z.G;ord=z.order}R.push(groupRoundtrip(n,F,ord))}
 }
 for(let r=3;r<=5;r++){let{n,F}=cycleBank(r),C=findHighAdjacent(n,F),z=insertGap(n,F,C.a,C.b,C.A,C.B,[1,0,1,0,1,0,1,0]);R.push(groupRoundtrip(z.N,z.G,z.order))}
 let n=4,F=phyGraph(n,chordStock(n,[[0,1],[0,3],[1,2],[2,3]],greedyPrepare(n),()=>0)),G=highGroups(n,F);ck(G.pairs.length===1&&G.merges[0].r===2);let O=literalGraph(F.E),count=0;for(let p of F.M.flat()){let Q=[p],S=new Set(Q);for(let i=0;i<Q.length;i++)for(let [v]of O.get(Q[i])||[])if(!S.has(v)){S.add(v);Q.push(v)}if(S.has('z1')&&S.has('z3'))count++}ck(count===0,'no common low bank example');rng=0x849f135e;let A=controls().stats;return{T,examples,roundtrip:R,allRandom:{stocks:A.stocks,nonbip:A.nonbip,groupChecks:extraAudit},lowNoBank:{n,paid:F.M.length,groupRuns:G.runs,commonToBothB:count}};
}

if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(groupControls()));
