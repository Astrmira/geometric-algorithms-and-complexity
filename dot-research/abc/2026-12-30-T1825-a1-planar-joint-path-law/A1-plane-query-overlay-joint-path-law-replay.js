/* Exact bounded 2D true-query overlay: candidate annotations, dynamic path laws, rational area. */
const assert=(x,m)=>{if(!x)throw Error(m||"assert")},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a},R=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sgn=a=>a[0]<0n?-1:a[0]>0n?1:0,cmp=(a,b)=>sgn(sub(a,b)),zero=R(0),one=R(1),two=R(2),V=(x,y)=>[R(x),R(y)],va=(a,b)=>a.map((x,i)=>add(x,b[i])),vs=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,s)=>a.map(x=>mul(x,s)),dot=(a,b)=>add(mul(a[0],b[0]),mul(a[1],b[1])),norm=a=>dot(a,a),d2=(p,q)=>norm(vs(p,q)),cr=(a,b)=>sub(mul(a[0],b[1]),mul(a[1],b[0])),ori=(a,b,c)=>sgn(cr(vs(b,a),vs(c,a))),ser=a=>a.map(String),coord=p=>p.map(a=>a.map(String)),keyP=p=>p.map(a=>a.join("/")).join(",");
function lineKey(v,b){let A=[v[0],v[1],b].map((x,i)=>x[0]*[v[0],v[1],b].reduce((s,y,j)=>s*(j===i?1n:y[1]),1n)),g=A.reduce(gcd,0n);A=A.map(x=>x/g);if(A[0]<0n||(A[0]===0n&&A[1]<0n))A=A.map(x=>-x);return A.join(",")}
function fromKey(k){let a=k.split(",").map(x=>R(x));return {v:a.slice(0,2),b:a[2],ann:new Map(),points:new Set()}}
function hull(A){A=A.slice().sort((a,b)=>cmp(a.p[0],b.p[0])||cmp(a.p[1],b.p[1]));A=A.filter((a,i)=>!i||keyP(a.p)!==keyP(A[i-1].p));
function half(A){let H=[];for(let a of A){while(H.length>=2&&ori(H[H.length-2].p,H[H.length-1].p,a.p)<=0)H.pop();H.push(a)}return H.slice(0,-1)}
return half(A).concat(half(A.slice().reverse()))}
function supports(P,N,box){let map=new Map(),B=R(box+20),facets=0;for(let p of P)for(let x of p){let a=add(sgn(x)<0?neg(x):x,one);if(cmp(a,B)>0)B=a}for(let s=0;s<P.length;s++){let C=[s,...N[s]];for(let a of C){let A=[];for(let b of C)if(b!==a){let v=vs(P[b],P[a]),p=scale(v,div(two,norm(v))),V=scale(v,two),B=sub(norm(P[b]),norm(P[a]));A.push({p,b,line:lineKey(V,B)})}
for(let k=0;k<2;k++)for(let sign of [-1,1]){let r=div(R(sign),sub(B,mul(R(sign),P[a][k]))),p=k===0?[r,zero]:[zero,r];A.push({p,b:null})}
for(let x of hull(A))if(x.b!==null){let L=map.get(x.line);if(!L){L=fromKey(x.line);map.set(x.line,L)}let T=L.ann.get(s)??new Set();T.add(a);T.add(x.b);L.ann.set(s,T)}}}
return map}
function arrangement(map,B){let box=R(B),inside=q=>q.every(x=>cmp(x,neg(box))>=0&&cmp(x,box)<=0);
for(let [v,b] of [[V(1,0),box],[V(1,0),neg(box)],[V(0,1),box],[V(0,1),neg(box)]]){let k=lineKey(v,b);if(!map.has(k))map.set(k,fromKey(k))}
let L=[...map.values()],vv=[],pointMap=new Map();
function addp(q,i,j){let k=keyP(q),id=pointMap.get(k);if(id===undefined){id=vv.length;pointMap.set(k,id);vv.push({q,lines:new Set(),adj:[],type:"vertex"})}for(let a of [i,j]){vv[id].lines.add(a);L[a].points.add(id)}}
for(let i=0;i<L.length;i++)for(let j=0;j<i;j++){let a=L[i],b=L[j],d=cr(a.v,b.v);if(!sgn(d))continue;let q=[div(sub(mul(a.b,b.v[1]),mul(a.v[1],b.b)),d),div(sub(mul(a.v[0],b.b),mul(a.b,b.v[0])),d)];if(inside(q))addp(q,i,j)}
let edges=[],adj=vv.map(()=>[]);for(let i=0;i<L.length;i++){let A=[...L[i].points].sort((a,b)=>cmp(vv[a].q[0],vv[b].q[0])||cmp(vv[a].q[1],vv[b].q[1]));for(let k=1;k<A.length;k++){let a=A[k-1],b=A[k],e=edges.length,q=scale(va(vv[a].q,vv[b].q),R(1,2));edges.push({a,b,q,line:i,type:"edge",adj:[a,b]});adj[a].push({u:b,e,h:2*e});adj[b].push({u:a,e,h:2*e+1})}}
function half(v){let y=sgn(v[1]),x=sgn(v[0]);return y>0||y===0&&x>=0?0:1}
for(let i=0;i<vv.length;i++)adj[i].sort((a,b)=>{let u=vs(vv[a.u].q,vv[i].q),v=vs(vv[b.u].q,vv[i].q);return half(u)-half(v)||-sgn(cr(u,v))});
let next=new Array(2*edges.length);for(let i=0;i<adj.length;i++){let A=adj[i];for(let j=0;j<A.length;j++){let incoming=A[j].h^1;next[incoming]=A[(j+A.length-1)%A.length].h}}
let seen=new Set(),faces=[];for(let h=0;h<next.length;h++)if(!seen.has(h)){let W=[],e=h;do{assert(!seen.has(e));seen.add(e);W.push(e);e=next[e]}while(e!==h);let P=W.map(h=>vv[(h%2)?edges[h>>1].b:edges[h>>1].a].q),area=P.reduce((s,p,i)=>add(s,cr(p,P[(i+1)%P.length])),zero);if(sgn(area)>0){let q=scale(P.reduce(va,V(0,0)),R(1,P.length)),id=faces.length;faces.push({q,area:div(area,two),type:"face",edgeIds:W.map(x=>x>>1),adj:[]})}}
assert(vv.length-edges.length+faces.length===1,"Euler");let sum=faces.reduce((s,f)=>add(s,f.area),zero);assert(cmp(sum,mul(R(4),mul(box,box)))===0,"area partition");
let nodes=[...vv,...edges,...faces];for(let e=0;e<edges.length;e++){let id=vv.length+e;vv[edges[e].a].adj.push(id);vv[edges[e].b].adj.push(id)}
for(let f=0;f<faces.length;f++){let id=vv.length+edges.length+f;for(let e of faces[f].edgeIds){faces[f].adj.push(vv.length+e);edges[e].adj.push(id)}}
return {L,nodes,V:vv.length,E:edges.length,F:faces.length}}
function directMap(P,N,q,rank){return P.map((_,s)=>[s,...N[s]].reduce((a,b)=>choose(P,s,a,b,q,rank)))}
function choose(P,s,a,b,q,rank){let c=cmp(d2(P[a],q),d2(P[b],q)),priority=x=>x===s?-1:rank[x];return c<0||c===0&&priority(a)<priority(b)?a:b}
function path(F,s){let a=[s];while(F[s]!==s){s=F[s];assert(!a.includes(s));a.push(s)}return a}
function summary(P0,F,start){let p=path(F,start),idx=new Map(P0.map((s,i)=>[s,i])),d=0;while(d<Math.min(P0.length,p.length)&&P0[d]===p[d])d++;let first=d===P0.length&&d===p.length?null:d-1,reunion=null;if(first!==null){let i=p.slice(first+1).findIndex(x=>idx.has(x));if(i>=0)reunion=[p[first+1+i],idx.get(p[first+1+i]),first+1+i]}
let k=0;while(k<Math.min(P0.length,p.length)&&P0[P0.length-1-k]===p[p.length-1-k])k++;return JSON.stringify([p.at(-1),p.length-1,first,reunion,p.filter(x=>idx.has(x)).length,k])}
function pathTree(n,key){let fa=Array(n).fill(-1),ch=Array.from({length:n},()=>[-1,-1]),sz=Array(n).fill(1),marks=key.map(k=>k>=0?1:0),mx=key.slice(),T={links:0,cuts:0,accesses:0,rotations:0,descents:0};
let size=x=>x<0?0:sz[x],marked=x=>x<0?0:marks[x],maxkey=x=>x<0?-2:mx[x];
function pull(x){let [a,b]=ch[x];sz[x]=1+size(a)+size(b);marks[x]=(key[x]>=0?1:0)+marked(a)+marked(b);mx[x]=Math.max(key[x],maxkey(a),maxkey(b))}
function isRoot(x){let y=fa[x];return y<0||(ch[y][0]!==x&&ch[y][1]!==x)}
function rotate(x){T.rotations++;let y=fa[x],z=fa[y],k=ch[y][1]===x?1:0,b=ch[x][1-k];assert(ch[y][k]===x);if(!isRoot(y))ch[z][ch[z][1]===y?1:0]=x;fa[x]=z;ch[x][1-k]=y;fa[y]=x;ch[y][k]=b;if(b>=0)fa[b]=y;pull(y);pull(x)}
function splay(x){while(!isRoot(x)){let y=fa[x];if(!isRoot(y)){let z=fa[y];if((ch[y][1]===x)===(ch[z][1]===y))rotate(y);else rotate(x)}rotate(x)}}
function access(x){T.accesses++;let last=-1;for(let y=x;y>=0;){splay(y);let p=fa[y];ch[y][1]=last;if(last>=0)fa[last]=y;pull(y);last=y;y=p}splay(x)}
function cut(x){access(x);let a=ch[x][0];assert(a>=0);ch[x][0]=-1;fa[a]=-1;pull(x);T.cuts++}
function link(x,y){access(x);assert(ch[x][0]<0);access(y);fa[x]=y;T.links++}
function query(s){access(s);let steps=sz[s]-1,overlap=marks[s],r=s;while(ch[r][0]>=0){r=ch[r][0];T.descents++}splay(r);return {root:r,steps,overlap}}
function first(s,k){access(s);if(mx[s]<=k)return null;let x=s,steps=0;while(true){let [a,b]=ch[x];T.descents++;if(maxkey(b)>k){x=b;continue}if(key[x]>k){steps+=size(b);let A={label:x,index:key[x],steps};splay(x);return A}steps+=size(b)+1;assert(maxkey(a)>k);x=a}}
return {link,cut,query,first,T}}
function run(raw,N,rank,start,name,B=6){let P=raw.map(p=>V(...p)),n=P.length,nom=path(directMap(P,N,V(0,0),rank),start),map=supports(P,N,B),M=[...map.values()].reduce((s,r)=>s+[...r.ann.values()].reduce((t,A)=>t+A.size,0),0),oldL=map.size,A=arrangement(map,B),{L,nodes}=A;
let visited=new Set(),hist=new Map(),cellCount={},signature=new Map(),anno=0,checks=0,transChanges=0,visits=0,old=directMap(P,N,nodes[0].q,rank);
let idx=new Map(nom.map((s,i)=>[s,i])),tree=pathTree(n,P.map((_,i)=>idx.get(i)??-2)),nomF=directMap(P,N,V(0,0),rank),sz=1;while(sz<nom.length)sz*=2;let low=Array(2*sz).fill(Infinity),high=Array(2*sz).fill(-1);
function flag(i,on){let x=i+sz;low[x]=on?i:Infinity;high[x]=on?i:-1;for(x>>=1;x;x>>=1){low[x]=Math.min(low[2*x],low[2*x+1]);high[x]=Math.max(high[2*x],high[2*x+1])}}
for(let s=0;s<n;s++){if(old[s]!==s)tree.link(s,old[s]);if(idx.has(s))flag(idx.get(s),old[s]!==nomF[s])}
function dynamicSummary(){let a=tree.query(start),k=low[1]===Infinity?null:low[1],r=k===null?null:tree.first(start,k),p=tree.first(start,high[1]);return JSON.stringify([a.root,a.steps,k,r?[r.label,r.index,r.steps]:null,a.overlap,p?nom.length-p.index:0])}
function move(from,to){let a=nodes[from],b=nodes[to],low=a.type==="vertex"||b.type==="vertex"?(a.type==="vertex"?a:b):(a.type==="edge"?a:b),lines=low.type==="vertex"?[...low.lines]:[low.line],C=new Map();for(let l of lines)for(let [s,U] of L[l].ann){let A=C.get(s)??new Set();for(let u of U){A.add(u);anno++}C.set(s,A)}
let next=old.slice();for(let [s,U] of C){next[s]=[old[s],...U].reduce((a,b)=>choose(P,s,a,b,nodes[to].q,rank));checks+=U.size+1;if(next[s]!==old[s])transChanges++}
assert(next.every((x,i)=>x===directMap(P,N,nodes[to].q,rank)[i]),"annotation update missed");for(let [s,U] of C)if(next[s]!==old[s]&&old[s]!==s)tree.cut(s);for(let [s,U] of C)if(next[s]!==old[s]){if(next[s]!==s)tree.link(s,next[s]);if(idx.has(s))flag(idx.get(s),next[s]!==nomF[s])}old=next;visits++}
function sig(q){return L.map(l=>sgn(sub(dot(l.v,q),l.b))).join(",")}
function dfs(id){visited.add(id);let cell=nodes[id],s=dynamicSummary(),k=sig(cell.q);assert(s===summary(nom,old,start));assert(!signature.has(k),"duplicate cell sign");signature.set(k,s);cellCount[cell.type]=(cellCount[cell.type]??0)+1;if(cell.type==="face"){hist.set(s,add(hist.get(s)??zero,cell.area))}
for(let j of cell.adj)if(!visited.has(j)){move(id,j);dfs(j);move(j,id)}}
dfs(0);assert(visited.size===nodes.length);let area=[...hist.values()].reduce(add,zero);assert(cmp(area,R(4*B*B))===0);
let sampleChecks=0;for(let x=-B*2;x<=B*2;x++)for(let y=-B*2;y<=B*2;y++){if((x+y)%3!==0)continue;let q=[R(x,2),R(y,2)],k=sig(q);assert(signature.has(k));assert(signature.get(k)===summary(nom,directMap(P,N,q,rank),start));sampleChecks++}
let h=[...hist].sort((a,b)=>a[0].localeCompare(b[0])).map(([k,v])=>[JSON.parse(k),ser(v)]);
return {raw,N,rank,start,name,B,localLines:oldL,labelAnnotations:M,arrLines:L.length,V:A.V,E:A.E,F:A.F,cellCount,anno,checks,transChanges,visits,sampleChecks,hist:h,tree:tree.T}}
let seed=9234;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let banks=[];for(let b=0;b<18;b++){let n=4+rnd(4),P=[];while(P.length<n){let p=[rnd(13)-6,rnd(11)-5];if(!P.some(q=>q[0]===p[0]&&q[1]===p[1]))P.push(p)}
let N=P.map((_,i)=>P.map((_,j)=>j).filter(j=>j!==i&&rnd(3)!==0)),rank=P.map((_,i)=>i);for(let i=n-1;i>0;i--){let j=rnd(i+1);[rank[i],rank[j]]=[rank[j],rank[i]]}
banks.push(run(P,N,rank,rnd(n),"random"))}
let C=[[5,0],[3,4],[-3,4],[-5,0],[-3,-4],[3,-4],[0,5],[0,-5]];let all=C.map((_,i)=>C.map((_,j)=>j).filter(j=>i!==j));banks.push(run(C,all,C.map((_,i)=>i),0,"cocircular complete high concurrency"));
let Q=[[-3,0],[-1,0],[1,0],[3,0],[0,2],[0,-2]],N=Q.map((_,i)=>Q.map((_,j)=>j).filter(j=>i!==j&&(i+j)%3!==0));banks.push(run(Q,N,Q.map((_,i)=>Q.length-i),0,"coincident bisectors and collinear"));
let C2=[[65,0],[63,16],[56,33],[39,52],[25,60],[0,65],[-33,56],[-60,25],[-65,0],[-39,-52],[0,-65],[56,-33]],N2=C2.map((_,i)=>C2.map((_,j)=>j).filter(j=>j!==i&&(i*j+i+j)%4!==0));banks.push(run(C2,N2,C2.map((_,i)=>i),0,"many concurrent distinct support lines across subsets"));
let result={banks};if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(result,null,2));else{store("A1PlaneOverlayData",result);let sum=k=>banks.reduce((s,r)=>s+r[k],0);text({banks:banks.length,V:sum("V"),E:sum("E"),F:sum("F"),visits:sum("visits"),annotations:sum("anno"),candidateChecks:sum("checks"),changes:sum("transChanges"),sampleChecks:sum("sampleChecks"),len:JSON.stringify(result).length})}