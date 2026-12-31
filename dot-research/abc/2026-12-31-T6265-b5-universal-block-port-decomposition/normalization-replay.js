'use strict';const assert=require('assert/strict'),H=require('crypto').createHash('sha256');
function alt(a,b,c,d){if(new Set([a,b,c,d]).size<4)return false;if(a>b)[a,b]=[b,a];return (a<c&&c<b)!==(a<d&&d<b);}
function cycles(R){let seen=new Set,F=[];for(let a=0;a<R.length;a++)for(let b of R[a])if(!seen.has(a+','+b)){let u=a,v=b,L=[];do{let key=u+','+v;assert(!seen.has(key));seen.add(key);L.push(u);let j=R[v].indexOf(u);assert(j>=0);[u,v]=[v,R[v][(j+R[v].length-1)%R[v].length]];}while(u!==a||v!==b);F.push(L);}assert.equal(R.length-R.reduce((s,x)=>s+x.length,0)/2+F.length,2);return F;}
function outer(F,n){return F.length===2*n&&F.every((a,j)=>a<2*n&&F[(j+1)%F.length]===(a<n?n+(a+n-1)%n:a-n));}
function addOp(R,op,n){let Fs=cycles(R),out=[];for(let F of Fs){if(outer(F,n))continue;for(let i=0;i<F.length;i++)if(F[i]===op.a){let js=op.b===null?[-1]:F.flatMap((v,j)=>v===op.b?[j]:[]);for(let j of js){let Q=R.map(r=>r.slice()),path=[op.a,...op.mid,...(op.b===null?[]:[op.b])];while(Q.length<=Math.max(...path))Q.push([]);let insert=(k,v)=>{let root=F[k],u=F[(k+F.length-1)%F.length],z=Q[root].indexOf(u);assert(z>=0);if(Q[root].includes(v))return false;Q[root].splice(z,0,v);return true;};if(!insert(i,path[1]))continue;if(j>=0&&!insert(j,path.at(-2)))continue;for(let l=1;l<path.length-(j>=0?1:0);l++){let v=path[l];assert(!Q[v].length);Q[v]=[path[l-1],...(l+1<path.length?[path[l+1]]:[])];}let F2=cycles(Q);assert(F2.some(f=>outer(f,n)));out.push(Q);}}}return out;}

let T={stocks:0,random:0,designed:0,originalPaid:0,productive:0,pruned:0,shared:0,centers:0,centersMulti:0,maxSharedOne:0,pSideExternal:0,positiveExternalProductive:0,branchEdges:0,normalizedPaid:0,localModules:0,localPrivate:0,relations:0,localRelations:0,rowExtensions:0,allIndependent:0,originalRows:0,normalizedRows:0,noShared:0,nontrivial:0,randRejected:0,maxN:0,maxK:0},hh=require('crypto').createHash('sha256');
function rim(n){let R=Array.from({length:2*n},()=>[]);for(let i=0;i<n;i++){R[i]=[n+i,n+(i+n-1)%n];R[n+i]=[(i+1)%n,i];}return R;}
let seed=679451;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
function banks(R,n){let N=2*n,K=(R.length-N)/2,E=[],W=R.slice(0,n).map(L=>L.filter(x=>x>=N).map(x=>x-N));for(let a=N;a<R.length;a++)for(let b of R[a])if(b>a&&((a-N)>>1)!==((b-N)>>1))E.push([a-N,b-N]);let rows=[],sub=Array.from({length:n},()=>[]),mask=[];
for(let r=0;r<1<<K;r++){let yes=h=>(r>>(h>>1)&1)===(h&1?0:1);if(!E.every(([a,b])=>yes(a)||yes(b)))continue;rows.push(r);let m=0;for(let i=0;i<n;i++)if(W[i].every(yes)){sub[i].push(r);m|=1<<i;}mask.push(m);}
if(!rows.length||sub.some(L=>!L.length))return null;
let H=Array.from({length:n},()=>Array(n).fill(false)),force=sub.map(L=>new Set(Array.from({length:2*K},(_,h)=>h).filter(h=>L.every(r=>(r>>(h>>1)&1)===(h&1?0:1)))));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)H[a][b]=H[b][a]=!sub[a].some(r=>sub[b].includes(r));
let req=force;return{K,W,E,rows,sub,H,force,mask};}
function blocksOf(H){let n=H.length,I=Array.from({length:n},()=>Array(n).fill(-1)),disc=Array(n).fill(-1),low=Array(n),time=0,stack=[],B=[];
function dfs(v,p){disc[v]=low[v]=time++;for(let w=0;w<n;w++)if(H[v][w]&&w!==p){if(disc[w]<0){stack.push([v,w]);dfs(w,v);low[v]=Math.min(low[v],low[w]);if(low[w]>=disc[v]){let C=new Set;for(;;){let [x,y]=stack.pop();I[x][y]=I[y][x]=B.length;C.add(x);C.add(y);if(x===v&&y===w)break;}B.push([...C]);}}else if(disc[w]<disc[v]){stack.push([v,w]);low[v]=Math.min(low[v],disc[w]);}}}
for(let v=0;v<n;v++)if(disc[v]<0)dfs(v,-1);return{I,B};}
function normalize(R,n,BK,info,cls,branch,T){let N=2*n,K=BK.K,ed=[],lookup=new Map,D=Array.from({length:R.length},()=>[]),alive=Array(R.length).fill(true),active=new Set;
for(let a=0;a<R.length;a++)for(let b of R[a])if(a<b){let i=ed.length;ed.push({a,b,orig:[a,b],on:true});lookup.set(a+','+b,2*i);lookup.set(b+','+a,2*i+1);}
for(let a=0;a<R.length;a++)D[a]=R[a].map(b=>lookup.get(a+','+b));
const edge=d=>ed[d>>1],at=d=>d&1?edge(d).b:edge(d).a,to=d=>d&1?edge(d).a:edge(d).b,setat=(d,u)=>{if(d&1)edge(d).b=u;else edge(d).a=u;};
function erase(i){let e=ed[i];if(!e.on)return;let a=e.a,b=e.b;D[a]=D[a].filter(d=>d!==2*i&&d!==2*i+1);if(a!==b)D[b]=D[b].filter(d=>d!==2*i&&d!==2*i+1);e.on=false;}
for(let i=0;i<K;i++)if(cls[i].kind==='none'){let a=N+2*i,b=a+1;for(let d of [...D[a],...D[b]])erase(d>>1);alive[a]=alive[b]=false;T.pruned++;}else active.add(i);
// Contract each genuine connected shared branch with its boundary root fixed in place.
let pos=new Map;for(let [v,L]of branch)for(let j of L){pos.set(N+2*j+(cls[j].pos&1),v);T.shared++;}
let rootOf=new Map;for(let [v,L]of branch){let U=new Set([v,...L.flatMap(j=>[N+2*j,N+2*j+1])]),seen=new Set([v]),q=[v],tree=[];for(let i=0;i<q.length;i++)for(let d of D[q[i]]){let x=to(d);if(U.has(x)&&!seen.has(x)){seen.add(x);q.push(x);tree.push(d>>1);}}assert.equal(seen.size,U.size);T.branchEdges+=tree.length;for(let u of U)rootOf.set(u,v);
for(let i of tree){let e=ed[i],a=e.a,b=e.b;assert(a===v||b===v);let w=a===v?b:a,du=a===v?2*i:2*i+1,dw=du^1,x=D[v].indexOf(du),y=D[w].indexOf(dw);assert(x>=0&&y>=0);let Av=D[v].slice(x+1).concat(D[v].slice(0,x)),Aw=D[w].slice(y+1).concat(D[w].slice(0,y));for(let d of Aw)setat(d,v);D[v]=Av.concat(Aw);D[w]=[];alive[w]=false;e.on=false;}}
for(let i=0;i<ed.length;i++){let e=ed[i];if(!e.on)continue;if(e.a===e.b){erase(i);continue;}let [a,b]=e.orig;if(pos.has(a)||pos.has(b)){// Any positive external comparator had an unproductive endpoint and was pruned; remaining positives can only be internal.
assert.fail('positive external survived productive prune '+JSON.stringify(e));}}
let dup=new Map;for(let i=0;i<ed.length;i++)if(ed[i].on){let e=ed[i],key=Math.min(e.a,e.b)+','+Math.max(e.a,e.b);if(dup.has(key))erase(i);else dup.set(key,i);}
function makeEdge(a,b){let i=ed.length;ed.push({a,b,orig:null,on:true});return 2*i;}
let newgate=new Map;for(let [v,L]of branch){let ar=D[v],a=ar.find(d=>to(d)===n+v),b=ar.find(d=>to(d)===n+(v+n-1)%n);assert(a!==undefined&&b!==undefined);let i=ar.indexOf(a),B=ar.slice(i+1).concat(ar.slice(0,i)),j=B.indexOf(b);assert.equal(j,B.length-1);let fan=B.slice(0,-1),p=D.length,q=p+1;D.push([],[]);alive.push(true,true);let c=makeEdge(v,p),m=makeEdge(p,q);for(let d of fan)setat(d,q);D[v]=[a,c,b];D[p]=[m,c^1];D[q]=[m^1,...fan];newgate.set(v,[p,q]);}
let map=new Map(Array.from({length:N},(_,i)=>[i,i])),outPairs=[],oldToNew=new Map;for(let i=0;i<K;i++)if(cls[i].kind==='one'){let p=N+2*i,j=N+2*outPairs.length;assert(alive[p]&&alive[p+1]);map.set(p,j);map.set(p+1,j+1);oldToNew.set(i,outPairs.length);outPairs.push({old:i,block:cls[i].block});}
let gateIndex=new Map;for(let[v,[p,q]]of newgate){let j=N+2*outPairs.length;map.set(p,j);map.set(q,j+1);gateIndex.set(v,outPairs.length);outPairs.push({gate:v});}
assert.equal(map.size,alive.filter(Boolean).length);let Q=Array.from({length:map.size},()=>[]);for(let [u,v]of map){Q[v]=D[u].map(d=>{assert(ed[d>>1].on);assert.equal(at(d),u);assert(map.has(to(d)));return map.get(to(d));});assert.equal(new Set(Q[v]).size,Q[v].length);}
assert(cycles(Q).some(f=>outer(f,n)));return{Q,oldToNew,gateIndex,outPairs};}
function test(R,n,tag){let BK=banks(R,n);assert(BK);let K=BK.K,N=2*n,{I,B}=blocksOf(BK.H),cls=[],branch=new Map,FS=Array.from({length:2*K},(_,h)=>Array.from({length:n},(_,v)=>v).filter(v=>BK.force[v].has(h)));
for(let i=0;i<K;i++){let A=FS[2*i],B0=FS[2*i+1],Z=new Set;for(let a of A)for(let b of B0){assert(BK.H[a][b]);assert(I[a][b]>=0);Z.add(I[a][b]);}if(Z.size===0)cls.push({kind:'none'});else if(Z.size===1)cls.push({kind:'one',block:[...Z][0]});else{assert(A.length===1||B0.length===1);let pos=A.length===1?2*i:2*i+1,v=FS[pos][0];assert(FS[pos].length===1);assert([...Z].every(j=>B[j].includes(v)));cls.push({kind:'shared',v,pos});if(!branch.has(v))branch.set(v,[]);branch.get(v).push(i);}}
for(let [v,L]of branch){T.centers++;if(L.length>1)T.centersMulti++;T.maxSharedOne=Math.max(T.maxSharedOne,L.length);for(let i of L){let p=N+cls[i].pos;for(let h of R[p])if(h>=N&&((h-N)>>1)!==i){let j=(h-N)>>1;if(cls[j].kind==='shared'&&cls[j].v===v)continue;T.pSideExternal++;assert.equal(cls[j].kind,'none');}}}
let Z=normalize(R,n,BK,{I,B},cls,branch,T),{Q,oldToNew,gateIndex,outPairs}=Z,NB=banks(Q,n);assert(NB);assert.deepEqual(NB.H,BK.H);
for(let v=0;v<n;v++)for(let w=v+1;w<n;w++)T.relations++;
T.originalRows+=BK.rows.length;T.normalizedRows+=NB.rows.length;T.originalPaid+=K;T.productive+=cls.filter(c=>c.kind!=='none').length;T.normalizedPaid+=NB.K;T.stocks++;T.maxN=Math.max(T.maxN,n);T.maxK=Math.max(T.maxK,K);if(!branch.size)T.noShared++;else T.nontrivial++;
if(tag==='random')T.random++;else T.designed++;
// Construct a normalized row from a chosen original witness, retaining exactly its original exclusive values.
let U=(1<<n)-1;for(let mask=0;mask<=U;mask++){if(n>8&&pop(mask)>2)continue;let independent=true;for(let a=0;a<n;a++)if(mask>>a&1)for(let b=a+1;b<n;b++)if((mask>>b&1)&&BK.H[a][b])independent=false;if(!independent)continue;let j=BK.mask.findIndex(m=>(m&mask)===mask);assert(j>=0);let old=BK.rows[j],neu=0;for(let[i,p]of oldToNew)if(old>>i&1)neu|=1<<p;for(let[v,p]of gateIndex)if(mask>>v&1)neu|=1<<p;let k=NB.rows.indexOf(neu);assert(k>=0&&(NB.mask[k]&mask)===mask);T.rowExtensions++;if(n<=8)T.allIndependent++;}
for(let i=0;i<B.length;i++){let V=B[i],keep=new Set(outPairs.flatMap((x,j)=>x.old!==undefined&&x.block===i||x.gate!==undefined&&V.includes(x.gate)?[j]:[])),GP=Array.from(keep),L=new Map(GP.map((j,k)=>[j,k])),W=V.map(v=>NB.W[v].filter(h=>keep.has(h>>1)).map(h=>2*L.get(h>>1)+(h&1))),E=NB.E.filter(([a,b])=>keep.has(a>>1)&&keep.has(b>>1)).map(P=>P.map(h=>2*L.get(h>>1)+(h&1))),row=W.map(()=>[]);
for(let m=0;m<1<<GP.length;m++){let yes=h=>(m>>(h>>1)&1)===(h&1?0:1);if(!E.every(([a,b])=>yes(a)||yes(b)))continue;for(let k=0;k<V.length;k++)if(W[k].every(yes))row[k].push(m);}
for(let k=0;k<V.length;k++){assert(row[k].length);for(let j=k+1;j<V.length;j++){assert.equal(!row[k].some(m=>row[j].includes(m)),BK.H[V[k]][V[j]]);T.localRelations++;}let v=V[k];if(gateIndex.has(v)){let h=2*L.get(gateIndex.get(v));assert.deepEqual(W[k],[h]);assert(E.every(e=>!e.includes(h)));for(let j=0;j<V.length;j++)if(j!==k)assert(!W[j].includes(h));}}
T.localModules++;T.localPrivate+=GP.filter(j=>outPairs[j].old!==undefined).length;}
hh.update(JSON.stringify({tag,R,cls,Q,blocks:B}));}
function pop(x){let k=0;while(x){k++;x&=x-1;}return k;}
function insert(R,n,op){let L=addOp(R,op,n);assert(L.length);return L[rnd(L.length)];}
// Construct physical star-chain stocks: one old contact forces a whole shared positive chain,
// two leaves at every chain gate. Add an external unproductive positive-side comparator.
for(let k=2;k<=6;k++)for(let mode=0;mode<5;mode++){let n=2*k+1,N=2*n,ops=[],next=N,prev=0;for(let i=0;i<k;i++){let p=next,q=p+1;next+=2;ops.push({a:prev,b:null,mid:[p,q]});prev=q;ops.push({a:2*i+1,b:q,mid:[]},{a:2*i+2,b:q,mid:[]});}ops.push({a:N,b:null,mid:[next,next+1]});let R=rim(n);
// Deterministic face search to preserve all designated leaf contacts.
function dfs(A,i){if(i===ops.length)return A;let L=addOp(A,ops[i],n);if(mode%2)L.reverse();if(L.length&&mode>1){let h=mode%L.length;L=L.slice(h).concat(L.slice(0,h));}for(let B of L){let z=dfs(B,i+1);if(z)return z;}return null;}
R=dfs(R,0);assert(R);let bk=banks(R,n);assert(bk);for(let a=1;a<n;a++)for(let b=a+1;b<n;b++)assert(!bk.H[a][b]);assert(bk.H[0].slice(1).every(Boolean));test(R,n,'chain');}
// Several distinct shared centers, linked by one exclusive comparison or direct old contact route.
for(let k=2;k<=4;k++)for(let mode=0;mode<8;mode++){let n=4*k,N=2*n,next=N,ops=[],g=[];for(let i=0;i<k;i++){let v=4*i,p=next,q=p+1;next+=2;g.push(q);ops.push({a:v,b:null,mid:[p,q]});for(let j=1;j<=3;j++)ops.push({a:v+j,b:q,mid:[]});}
for(let i=0;i<k-1;i++)ops.push({a:g[i],b:g[i+1],mid:[]});let R=rim(n);function dfs(A,i){if(i===ops.length)return A;let L=addOp(A,ops[i],n);if(mode%2)L.reverse();for(let B of L){let z=dfs(B,i+1);if(z)return z;}return null;}R=dfs(R,0);assert(R);test(R,n,'multicenters');}
// Random actual rotations, arbitrary comparators/contacts, individually feasible full Boolean check.
for(let z=0;z<650;z++){let n=4+rnd(7),k=2+rnd(7),R=rim(n),N=2*n;for(let i=0;i<k;i++){let A=Array.from({length:R.length},(_,j)=>j).filter(j=>j<n||j>=N),a=A[rnd(A.length)],p=R.length;R=insert(R,n,{a,b:null,mid:[p,p+1]});assert(banks(R,n));}
for(let j=0;j<5+3*k;j++){let F=cycles(R).filter(f=>!outer(f,n));if(!F.length)break;let L=[...new Set(F[rnd(F.length)].filter(v=>v<n||v>=N))];if(L.length<2)continue;let a=L[rnd(L.length)],b=L[rnd(L.length)];if(a===b||a<n&&b<n||R[a].includes(b))continue;let X=addOp(R,{a,b,mid:[]},n);if(!X.length)continue;let Q=X[rnd(X.length)];if(banks(Q,n))R=Q;else T.randRejected++;}
test(R,n,'random');}
console.log(JSON.stringify({...T,sha:hh.digest('hex')}));