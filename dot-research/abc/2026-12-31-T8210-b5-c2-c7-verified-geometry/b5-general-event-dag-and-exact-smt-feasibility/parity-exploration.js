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

function cmpOrder(n,e,f,g){
 let [a,b]=e,inside=p=>a<p&&p<b,fi=f.find(inside),gi=g.find(inside);ck(fi!==undefined&&gi!==undefined);
 if(fi!==gi)return fi<gi?0:1;
 let fo=f.find(x=>!inside(x)),go=g.find(x=>!inside(x));ck(fo!==go);
 return (a-fo+n)%n<(a-go+n)%n?0:1;
}

function eventSystem(P){
 let D=P.length,N=2*D;ck(new Set(P.flat()).size===N&&P.flat().every(a=>Number.isInteger(a)&&a>=0&&a<N)&&P.every(e=>e[0]<e[1]));
 let C=[],L=P.map(()=>[]),cm=new Map,owner=Array(N),fixed=[],tri=[];
 const id=(a,b)=>cm.get([Math.min(a,b),Math.max(a,b)].join(','));
 for(let i=0;i<D;i++){owner[P[i][0]]={wire:i,start:true};owner[P[i][1]]={wire:i,start:false};for(let j=i+1;j<D;j++)if(cross(...P[i],...P[j])){let k=C.length;C.push([i,j]);L[i].push({k,j});L[j].push({k,j:i});cm.set(i+','+j,k)}}
 const add=(u,v)=>{ck(u!==v);fixed.push([u,v])};
 for(let a=1;a<N;a++)add(a-1,a);
 for(let i=0;i<D;i++){let [a,b]=P[i];add(a,b);let Z=L[i];for(let q of Z){add(a,N+q.k);add(N+q.k,b)}
  for(let x=0;x<Z.length;x++)for(let y=x+1;y<Z.length;y++){let u=Z[x],v=Z[y];if(cross(...P[u.j],...P[v.j]))continue;let d=cmpOrder(N,P[i],P[u.j],P[v.j]);add(N+(d?v.k:u.k),N+(d?u.k:v.k))}
 }
 for(let i=0;i<D;i++)for(let j=i+1;j<D;j++)if(id(i,j)!==undefined)for(let k=j+1;k<D;k++)if(id(i,k)!==undefined&&id(j,k)!==undefined){
   let A=[i,j,k].sort((a,b)=>P[a][0]-P[b][0]),[a,b,c]=A,x=id(a,b),y=id(a,c),z=id(b,c);
   let T=A.flatMap(i=>P[i]).sort((a,b)=>a-b);ck(A.every((v,j)=>P[v][0]===T[j]&&P[v][1]===T[j+3]));
   tri.push({wires:A,events:[x,y,z]});
 }
 return {P,N,C,L,owner,fixed,tri};
}
function eventPlan(S,bits){
 let {P,N,C,L,owner,fixed,tri}=S;ck(bits.length===tri.length&&bits.every(x=>x===0||x===1));let V=N+C.length,A=Array.from({length:V},()=>new Set),ind=Array(V).fill(0);
 function arc(a,b){if(!A[a].has(b)){A[a].add(b);ind[b]++}}
 for(let [a,b]of fixed)arc(a,b);for(let j=0;j<tri.length;j++){let X=tri[j].events.map(k=>N+k);if(bits[j])X.reverse();arc(X[0],X[1]);arc(X[1],X[2])}
 let Q=[];for(let i=0;i<V;i++)if(!ind[i])Q.push(i);for(let j=0;j<Q.length;j++)for(let w of A[Q[j]])if(--ind[w]===0)Q.push(w);
 if(Q.length<V){
  let D=Array(V).fill(0),stk=[],cycle=null;function dfs(u){D[u]=1;stk.push(u);for(let v of A[u]){if(D[v]===1){cycle=stk.slice(stk.indexOf(v));return true}if(D[v]===0&&dfs(v))return true}stk.pop();D[u]=2;return false}for(let i=0;i<V&&!cycle;i++)if(!D[i])dfs(i);ck(cycle&&cycle.every((v,i)=>A[v].has(cycle[(i+1)%cycle.length])));return {ok:false,cycle}
 }
 let active=[],sweep=[],paths=P.map(()=>[]);
 for(let v of Q){if(v<N){let q=owner[v];if(q.start){active.unshift(q.wire);sweep.push({start:q.wire,port:v})}else {ck(active[0]===q.wire,'event plan end blocked');active.shift();sweep.push({end:q.wire,port:v})}}
 else{let k=v-N,[i,j]=C[k],a=active.indexOf(i),b=active.indexOf(j);ck(a>=0&&b>=0&&Math.abs(a-b)===1,'event plan cross blocked');[active[a],active[b]]=[active[b],active[a]];paths[i].push(k);paths[j].push(k);sweep.push({crossing:k,wires:[i,j]})}}
 ck(!active.length);return {ok:true,order:Q,sweep,paths};
}
function initialChirality(S,M){
 let {P,C,tri}=S,paths=P.map(()=>[]);
 for(let i=0;i<C.length;i++){let [a,b]=C[i],p=cp(M,...P[a],...P[b]);paths[a].push({i,p});paths[b].push({i,p})}
 paths=paths.map(L=>L.sort((a,b)=>cmp(a.p.x,b.p.x)).map(x=>x.i));let bits=tri.map(t=>+(paths[t.wires[0]].indexOf(t.events[0])>paths[t.wires[0]].indexOf(t.events[1])));return {bits,paths};
}
function flipCatalog(S,M){
 let {tri}=S,start=initialChirality(S,M),k=start.bits.join(''),Q=[start],seen=new Map([[k,start.paths]]);
 for(let i=0;i<Q.length;i++){let {bits,paths}=Q[i];for(let j=0;j<tri.length;j++){let {wires:[a,b,c],events:[x,y,z]}=tri[j],A=[[a,x,y],[b,x,z],[c,y,z]].map(([v,x,y])=>[v,paths[v].indexOf(x),paths[v].indexOf(y)]);if(A.some(([v,p,q])=>Math.abs(p-q)!==1))continue;let T=paths.map(a=>a.slice());for(let [v,p,q]of A)[T[v][p],T[v][q]]=[T[v][q],T[v][p]];let B=bits.slice();B[j]^=1;let k=B.join('');if(seen.has(k))ck(JSON.stringify(seen.get(k))===JSON.stringify(T),'inconsistent chirality orders');else {seen.set(k,T);Q.push({bits:B,paths:T})}}}
 return seen;
}
function layoutAudit(D){
 let mat=[];function pair(L,P){if(!L.length){mat.push(P);return}for(let j=1;j<L.length;j++)pair(L.filter((_,i)=>i!==0&&i!==j),[...P,[L[0],L[j]]])}pair(Array.from({length:2*D},(_,i)=>i),[]);let M=greedyPrepare(2*D),st={D,matchings:mat.length,assignments:0,feasible:0,cycles:0,flipStates:0,maxTriangles:0,maxFlipStates:0,examples:[]};
 for(let P of mat){let S=eventSystem(P),F=flipCatalog(S,M);st.flipStates+=F.size;st.maxTriangles=Math.max(st.maxTriangles,S.tri.length);st.maxFlipStates=Math.max(st.maxFlipStates,F.size);
  for(let m=0;m<1<<S.tri.length;m++){let bits=S.tri.map((_,i)=>m>>i&1),q=eventPlan(S,bits),r=F.get(bits.join(''));st.assignments++;ck(q.ok===!!r,'event vs flip catalog mismatch');if(q.ok){st.feasible++;ck(JSON.stringify(q.paths)===JSON.stringify(r),'path order mismatch')}else{st.cycles++;if(st.examples.length<2)st.examples.push({P,bits,cycle:q.cycle})}}
 }
 return st;
}
function splitOldPorts(n,edges){
 let F=Array.from({length:n},()=>[]),P=edges.map(()=>[]),portOld=[],portWire=[];edges.forEach(([a,b],i)=>{F[a].push([b,i]);F[b].push([a,i])});
 for(let a=0;a<n;a++){let L=F[a].sort((u,v)=>((v[0]-a+n)%n)-((u[0]-a+n)%n));for(let [b,i]of L){P[i].push(portOld.length);portOld.push(a);portWire.push(i)}}
 return {P,portOld,portWire}
}

function parityFreeCube6(){
 let D=6,P=Array.from({length:D},(_,i)=>[i,i+D]),S=eventSystem(P),M=greedyPrepare(2*D),F=flipCatalog(S,M),X=[...F.keys()].map(z=>parseInt(z,2)),id=new Map(X.map((m,i)=>[m,i])),B=X.map(m=>Array.from({length:S.tri.length},(_,i)=>id.get(m^(1<<i))).filter(i=>i!==undefined)),st={D,states:X.length,tri:S.tri.length,checkedSources:0,pairs:0,distanceBad:0,fiberBad:0,examples:[]};
 function pop(x){let c=0;while(x){x&=x-1;c++}return c}
 for(let root=0;root<X.length;root++){let Q=[root],dist=new Int16Array(X.length).fill(-1);dist[root]=0;for(let i=0;i<Q.length;i++)for(let v of B[Q[i]])if(dist[v]<0){dist[v]=dist[Q[i]]+1;Q.push(v)}ck(Q.length===X.length);st.checkedSources++;
  for(let t=root+1;t<X.length;t++){st.pairs++;let d=pop(X[root]^X[t]);if(dist[t]===d)continue;st.distanceBad++;let allowed=X[root]^X[t],R=[root],seen=new Set(R);for(let i=0;i<R.length;i++)for(let v of B[R[i]])if(!seen.has(v)&&!((X[v]^X[root])&~allowed)){seen.add(v);R.push(v)}if(!seen.has(t)){st.fiberBad++;if(st.examples.length<3)st.examples.push({a:X[root].toString(2).padStart(S.tri.length,'0'),b:X[t].toString(2).padStart(S.tri.length,'0'),distance:dist[t],hamming:d,fiber:R.length})}}
 }return st
}
function parityAll6(){let D=6,mat=[];function pair(L,P){if(!L.length){mat.push(P);return}for(let j=1;j<L.length;j++)pair(L.filter((_,i)=>i!==0&&i!==j),[...P,[L[0],L[j]]])}pair(Array.from({length:2*D},(_,i)=>i),[]);
 let M=greedyPrepare(2*D),st={D,matchings:mat.length,checked:0,layouts:0,parities:0,fibers:0,disconnected:0,examples:[]};
 for(let P of mat){let S=eventSystem(P),T=S.tri.length,F=flipCatalog(S,M),X=[...F.keys()].map(z=>z?parseInt(z,2):0),id=new Map(X.map((m,i)=>[m,i])),B=X.map(m=>Array.from({length:T},(_,i)=>{let v=id.get(m^(1<<i));return v===undefined?null:[v,1<<i]}).filter(Boolean));st.checked++;st.layouts+=X.length;
  let vec=Array(S.C.length).fill(0);for(let i=0;i<T;i++)for(let e of S.tri[i].events)vec[e]|=1<<(T-1-i);let basis=Array(T).fill(null);
  for(let i=0;i<vec.length;i++){let v=vec[i],s=1<<i;for(let b=T-1;b>=0;b--)if(v>>b&1){if(basis[b]){v^=basis[b][0];s^=basis[b][1]}else{basis[b]=[v,s];break}}}
  let par=[[0,0]];for(let q of basis)if(q)par.push(...par.map(([m,s])=>[m^q[0],s^q[1]]));
  for(let [p,sign]of par){st.parities++;let seen=new Uint8Array(X.length),groups=new Map;for(let i=0;i<X.length;i++)if(!seen[i]){let Q=[i],k=X[i]&p;seen[i]=1;for(let j=0;j<Q.length;j++)for(let [w,bit]of B[Q[j]])if(!seen[w]&&!(p&bit)){seen[w]=1;Q.push(w)}if(groups.has(k)){st.disconnected++;if(st.examples.length<5)st.examples.push({P,tri:S.tri,sign,odd:p.toString(2).padStart(T,'0'),a:X[groups.get(k)].toString(2).padStart(T,'0'),b:X[i].toString(2).padStart(T,'0'),fiber:Q.length})}else groups.set(k,i)}st.fibers+=groups.size}
 }return st
}
function paritySample7(){
 let D=7,P=Array.from({length:D},(_,i)=>[i,i+D]),S=eventSystem(P),M=greedyPrepare(2*D),F=flipCatalog(S,M),X=[...F.keys()].map(z=>BigInt("0b"+z)),id=new Map(X.map((m,i)=>[m,i])),B=X.map(m=>Array.from({length:S.tri.length},(_,i)=>{let bit=1n<<BigInt(i),v=id.get(m^bit);return v===undefined?null:[v,bit]}).filter(Boolean)),edge=[];for(let i=1;i<D;i++)for(let j=i+1;j<D;j++)edge.push([i,j]);let eidx=new Map(edge.map((e,i)=>[e.join(','),i])),st={D,states:X.length,tri:S.tri.length,parities:0,fibers:0,disconnected:0,examples:[]};
 let sample=new Set([0,(1<<edge.length)-1]);for(let i=0;i<edge.length;i++){sample.add(1<<i);for(let j=i+1;j<edge.length;j++)sample.add((1<<i)|(1<<j))}
 let seed=0x1234567;while(sample.size<384){seed=(Math.imul(seed,1664525)+1013904223)>>>0;sample.add(seed&((1<<edge.length)-1))}
 for(let m of sample){let p=0n;const get=(a,b)=>a===0||b===0?0:m>>eidx.get([Math.min(a,b),Math.max(a,b)].join(','))&1;for(let i=0;i<S.tri.length;i++){let [a,b,c]=S.tri[i].wires,odd=get(a,b)^get(a,c)^get(b,c);if(odd)p|=1n<<BigInt(S.tri.length-1-i)}st.parities++;
  let seen=new Uint8Array(X.length),groups=new Map;for(let i=0;i<X.length;i++)if(!seen[i]){let Q=[i],k=X[i]&p;seen[i]=1;for(let j=0;j<Q.length;j++)for(let [w,bit]of B[Q[j]])if(!seen[w]&&!(p&bit)){seen[w]=1;Q.push(w)}if(groups.has(k)){st.disconnected++;if(st.examples.length<5)st.examples.push({m,odd:p.toString(2).padStart(S.tri.length,'0'),a:X[groups.get(k)].toString(2).padStart(S.tri.length,'0'),b:X[i].toString(2).padStart(S.tri.length,'0')})}else groups.set(k,i)}
  st.fibers+=groups.size;
 }return st
}

let mode=process.argv[2]??'free6',r;if(mode==='free6')r=parityFreeCube6();else if(mode==='parity6')r=parityAll6();else if(mode==='sample7')r=paritySample7();else throw Error('mode');console.log(JSON.stringify(r));
