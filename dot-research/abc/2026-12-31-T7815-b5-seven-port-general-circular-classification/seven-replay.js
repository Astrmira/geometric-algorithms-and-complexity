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

let n=7,E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);const idx=new Map(E.map((e,i)=>[e.join(','),i])),bit=(a,b)=>1<<idx.get([Math.min(a,b),Math.max(a,b)].join(','));
 function subsets(k){let S=[];function f(a,i){if(a.length===k){S.push(a);return}for(let j=i;j<=n-(k-a.length);j++)f([...a,j],j+1)}f([],0);return S}
 const loc=[];for(let [a,b,c,d]of subsets(4))loc.push({e:bit(a,c)|bit(b,d),p:bit(a,d)|bit(b,c),q:bit(a,b)|bit(c,d)});
 let bad5=new Set,bad6=new Set;for(let L of subsets(5))for(let o=0;o<5;o++)for(let v of [1,-1]){
   const a=i=>L[(o+v*i+5)%5];let P=0,Q=0;for(let [i,j]of [[0,1],[0,2],[0,4],[1,2],[1,3],[1,4],[2,3]])P|=bit(a(i),a(j));for(let [i,j]of [[0,3],[2,4]])Q|=bit(a(i),a(j));bad5.add(P+','+Q)}
 for(let L of subsets(6))for(let z of [0,1]){let A=[z,z+2,z+4].map(i=>L[i]),B=[1-z,3-z,5-z].map(i=>L[i]),base=0,Q=0;for(let a of A)for(let b of B)base|=bit(a,b);for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)Q|=bit(A[i],A[j]);for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)bad6.add((base|bit(B[i],B[j]))+','+Q)}
 let B5=[...bad5].map(s=>s.split(',').map(Number)),B6=[...bad6].map(s=>s.split(',').map(Number));
 let perms=[];for(let s of [1,-1])for(let off=0;off<n;off++)perms.push(E.map(([a,b])=>bit((a*s+off+n)%n,(b*s+off+n)%n)));
 function can(mask){let c=mask;for(let M of perms){let x=0,y=mask;while(y){let b=y&-y,i=31-Math.clz32(b);y^=b;x|=M[i]}if(x<c)return false}return true}
 let inventory={all:1<<E.length,local:0,after5:0,after6:0,canonical:0,C:[]};
 for(let mask=0;mask<1<<E.length;mask++){
  if(loc.some(x=>(mask&x.e)===x.e&&(mask&x.p)!==x.p&&(mask&x.q)!==x.q))continue;inventory.local++;
  if(B5.some(([p,q])=>(mask&p)===p&&!(mask&q)))continue;inventory.after5++;
  if(B6.some(([p,q])=>(mask&p)===p&&!(mask&q)))continue;inventory.after6++;
  if(can(mask)){inventory.canonical++;inventory.C.push(mask)}
 }
function analyze(n,mask,M,limit=200000){
 let E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);const idx=new Map(E.map((e,i)=>[e.join(','),i])),H=(a,b)=>a!==b&&Boolean(mask>>idx.get([Math.min(a,b),Math.max(a,b)].join(','))&1);
 let P=E.filter((e,i)=>mask>>i&1),C=[],lists=P.map(()=>[]);for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){
  let [a,b]=P[i],[c,d]=P[j];if(!cross(a,b,c,d))continue;let same=H(a,d)&&H(c,b),op=H(a,c)&&H(b,d);ck(same||op);let p=cp(M,a,b,c,d),h=C.length;C.push({i,j,p,domain:(same?1:0)|(op?2:0)});lists[i].push({h,other:j,p,which:0});lists[j].push({h,other:i,p,which:1});
 }
 for(let L of lists)L.sort((x,y)=>cmp(x.p.x,y.p.x));
 let adj=C.map(()=>new Map);const crossAll=(A,B)=>A.every(a=>B.every(b=>H(a,b)));
 function bank(e,z,s){let p=P[e],q=P[z.other];return s?[ [p[0],q[1]],[p[1],q[0]] ]:[[p[0],q[0]],[p[1],q[1]]]}
 function okOrd(e,q,r,s,t){let [A,B]=bank(e,q,s),[D,F]=bank(e,r,t);return crossAll(A,F)&&(!cross(A[0],A[1],F[0],F[1])||crossAll(D,B))}
 for(let e=0;e<lists.length;e++)for(let i=0;i<lists[e].length;i++)for(let j=i+1;j<lists[e].length;j++){
   let q=lists[e][i],r=lists[e][j],p=q.h,h=r.h;
   let allowed=adj[p].get(h)??[3,3];for(let s=0;s<2;s++)for(let t=0;t<2;t++)if(!okOrd(e,q,r,s,t))allowed[s]&=~(1<<t);
   adj[p].set(h,allowed);let rev=[0,0];for(let s=0;s<2;s++)for(let t=0;t<2;t++)if(allowed[s]>>t&1)rev[t]|=1<<s;adj[h].set(p,rev);
 }
 let tries=0,nodes=0,aborted=false,solution=null;
 function evaluate(D){tries++;let Out=Array.from({length:2*n+2*C.length},()=>[]);
 const id=(z,s)=>2*n+2*z.h+(z.which?(s^+(D[z.h]===2)):s);
 for(let i=0;i<P.length;i++){let [a,b]=P[i],Q=[a,...lists[i].map(z=>id(z,0)),b+n],R=[b,...[...lists[i]].reverse().map(z=>id(z,1)),a+n];for(let V of [Q,R])for(let j=1;j<V.length;j++)Out[V[j-1]].push(V[j])}
 for(let a=0;a<n;a++){let S=new Set([a]),Q=[a];for(let j=0;j<Q.length;j++)for(let b of Out[Q[j]])if(!S.has(b)){S.add(b);Q.push(b)}for(let b=0;b<n;b++)if(S.has(b+n)!==H(a,b))return false}
 solution=D.slice();return true;
 }
 function dfs(D){nodes++;if(nodes>limit){aborted=true;return false}
    let changed=true;while(changed){changed=false;for(let i=0;i<D.length;i++)if(D[i]===0)return false;else if(D[i]!==3)for(let [j,A]of adj[i]){let d=D[j]&A[D[i]===1?0:1];if(!d)return false;if(d!==D[j]){D[j]=d;changed=true}}}
    let z=-1,best=-1;for(let i=0;i<D.length;i++)if(D[i]===3&&adj[i].size>best){z=i;best=adj[i].size}
    if(z<0)return evaluate(D);
    for(let s of [1,2]){let v=D.slice();v[z]=s;if(dfs(v))return true;if(aborted)return false}return false;
 }
 let ok=dfs(C.map(x=>x.domain));return {ok,aborted,tries,nodes,mask,solution};
}
function physical(n,mask,M,sol){
 const E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);const ind=new Map(E.map((e,i)=>[e.join(','),i])),H=(a,b)=>a!==b&&Boolean(mask>>ind.get([Math.min(a,b),Math.max(a,b)].join(','))&1);
 const P=E.filter((e,i)=>mask>>i&1),C=[],lists=P.map(()=>[]),coords=new Map;
 for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){let [a,b]=P[i],[c,d]=P[j];if(!cross(a,b,c,d))continue;
  let same=H(a,d)&&H(c,b),op=H(a,c)&&H(b,d);if(!same&&!op)return {local:false};
  let p=cp(M,a,b,c,d);ck(!coords.has(p.id));coords.set(p.id,p);let h=C.length;C.push({i,j,p,allowed:[...(same?[0]:[]),...(op?[1]:[])]});lists[i].push({p,h,which:0});lists[j].push({p,h,which:1})}
 // genuine hidden pair on a representative edge if no crossing
 for(let i=0;i<P.length;i++){let L=lists[i];if(!L.length){let [a,b]=P[i],p={id:n+M.byid.size+i,x:frac(M.t[a]+M.t[b],2n),y:frac(M.t[a]*M.t[a]+M.t[b]*M.t[b],2n)};coords.set(p.id,p);L.push({p,h:-1,which:0})}L.sort((a,b)=>cmp(a.p.x,b.p.x))}
 let forbidden=false;const require=[[0,1],[0,2],[0,4],[1,2],[1,3],[1,4],[2,3]],missing=[[0,3],[2,4]];
 function blocker(K){for(let off=0;off<5;off++)for(let s of [1,-1]){
    let a=i=>K[(off+s*i+5)%5];if(require.every(([u,v])=>H(a(u),a(v)))&&missing.every(([u,v])=>!H(a(u),a(v))))return true}return false}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)for(let l=k+1;l<n;l++)for(let r=l+1;r<n;r++)if(blocker([i,j,k,l,r]))forbidden=true;
 let alternating=false;if(n===6)for(let parity of [0,1]){let A=[parity,parity+2,parity+4],B=[1-parity,3-parity,5-parity];
 if(A.every((a,i)=>A.every((b,j)=>i===j||!H(a,b)))&&A.every(a=>B.every(b=>H(a,b)))&&B.some((a,i)=>B.some((b,j)=>i<j&&H(a,b))))alternating=true;}

 let ass=Array(C.length).fill(0),tries=0,solution=null;
 function makeEdges(){let D=[];
  const fwd=(c)=>c.h>=0&&c.which?ass[c.h]:0;
  for(let i=0;i<P.length;i++){let [a,b]=P[i],Q=[{v:a,f:0},...lists[i].map(c=>({v:c.p.id,f:fwd(c)})),{v:b,f:1}];
   for(let j=1;j<Q.length;j++)D.push([Q[j-1].v,Q[j-1].f,Q[j].v,1-Q[j].f]);
  }return D}
 function evalNet(){
   tries++;let D=makeEdges(),Out=new Map,key=(v,s)=>v+':'+s;function arc(a,b){let L=Out.get(a)||[];L.push(b);Out.set(a,L)}
   for(let [a,p,b,q]of D){arc(key(a,p),key(b,1-q));arc(key(b,q),key(a,1-p))}
   let reaches=0;for(let a=0;a<n;a++){let Q=[key(a,0)],S=new Set(Q);for(let k=0;k<Q.length;k++)for(let b of Out.get(Q[k])||[])if(!S.has(b)){S.add(b);Q.push(b)}for(let b=0;b<n;b++){if(S.has(key(b,1))!==H(a,b))return null;reaches+=+H(a,b)}}
   return {D,reaches:reaches/2};
 }
 function rec(i){if(i===C.length){let s=evalNet();if(s)solution=s;return !!s}for(let q of C[i].allowed){ass[i]=q;if(rec(i+1))return true}return false}
 ck(sol.length===C.length);ass=sol.map(x=>+(x===2));for(let i=0;i<C.length;i++)ck(C[i].allowed.includes(ass[i]));solution=evalNet();ck(solution&&!forbidden&&!alternating);
 const {D,reaches}=solution;let bd=[],next=2*n+M.byid.size+P.length+10;
 for(let i=0;i<n;i++)coords.set(i,{x:frac(M.t[i]),y:frac(M.t[i]*M.t[i])});
 for(let i=0;i<M.tt.length;i++){if((i&1)===0&&i<2*n){bd.push(i/2);continue}let t=M.tt[i],v=next++;coords.set(v,{x:frac(t),y:frac(t*t)});bd.push(v)}
 let HE=new Set([...coords.keys()].filter(v=>!bd.includes(v))),neigh=new Map,Ephys=new Map;
 function key(a,b){return a<b?a+','+b:b+','+a}
 function add(a,p,b,q){ck(!Ephys.has(key(a,b)));Ephys.set(key(a,b),[a,p,b,q]);if(!neigh.has(a))neigh.set(a,[]);if(!neigh.has(b))neigh.set(b,[]);neigh.get(a).push(b);neigh.get(b).push(a)}
 for(let [a,p,b,q]of D)add(a,p,b,q);for(let i=0;i<bd.length;i++)add(bd[i],0,bd[(i+1)%bd.length],0);
 function side(v,w){let e=Ephys.get(key(v,w));return e[0]===v?e[1]:e[3]}
 function pole(v,w){return HE.has(v)?'h'+v+':'+side(v,w):'v'+v}
 function vec(v,w){let a=coords.get(v),b=coords.get(w);return [sub(b.x,a.x),sub(b.y,a.y)]}
 const half=p=>cmp(p[1],frac(0n))>0||cmp(p[1],frac(0n))===0&&cmp(p[0],frac(0n))>=0?0:1;
 function angle(p,q){if(half(p)!==half(q))return half(p)-half(q);let z=cmp(mul(p[0],q[1]),mul(p[1],q[0]));ck(z!==0,'collinear');return -z}
 let rot={};
 for(let [v,N]of neigh){N.sort((a,b)=>angle(vec(v,a),vec(v,b)));
  if(!HE.has(v)){rot['v'+v]=N.map(w=>pole(w,v));continue}
  let start=N.findIndex((w,i)=>side(v,w)===0&&side(v,N[(i+N.length-1)%N.length])===1);ck(start>=0);
  let L=N.slice(start).concat(N.slice(0,start)),a=L.filter(w=>side(v,w)===0),b=L.filter(w=>side(v,w)===1);ck(a.length&&b.length&&L.join()===a.concat(b).join());
  rot['h'+v+':0']=a.map(w=>pole(w,v)).concat('h'+v+':1');rot['h'+v+':1']=b.map(w=>pole(w,v)).concat('h'+v+':0')
 }
 let seen=new Set,F=[],darts=0;for(let v of Object.keys(rot))for(let w of rot[v]){
   ck(rot[w].includes(v));darts++;let s=v+'>'+w;if(seen.has(s))continue;let a=v,b=w,f=[];do{let z=a+'>'+b;ck(!seen.has(z));seen.add(z);f.push(a);let L=rot[b],q=L[(L.indexOf(a)+1)%L.length];a=b;b=q}while(a+'>'+b!==s);F.push(f)}
 ck(Object.keys(rot).length-darts/2+F.length===2);ck(F.some(f=>f.length===bd.length&&f.every(v=>bd.includes(+v.slice(1)))));
 return {local:true,forbidden:false,alternating:false,ok:true,tries,darts,reaches,hidden:HE.size};
}


function outerFallback(mask){
 ck(mask===342959);const n=7,groups=[[5,0],[1,2],[3,4]],A=Array.from({length:n},(_,i)=>'o'+i),edges=new Set,Out=new Map;
 const E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);const H=(a,b)=>a!==b&&Boolean(mask>>E.findIndex(e=>e[0]===Math.min(a,b)&&e[1]===Math.max(a,b))&1);
 const key=(a,b)=>a<b?a+'|'+b:b+'|'+a,cmp=a=>a.startsWith('o')?'neg'+a:a[0]==='x'?'X'+a.slice(1):'x'+a.slice(1);
 function edge(a,b){let k=key(a,b);ck(!edges.has(k));edges.add(k)}
 function arc(a,b){let L=Out.get(a)||[];L.push(b);Out.set(a,L)}
 function wire(a,b){edge(a,b);arc(a,cmp(b));arc(b,cmp(a))}
 let outer=[],inner=[];for(let i=0;i<3;i++){
  let x='x'+i,X='X'+i,y='x'+((i+1)%3);wire(x,y);edge(x,X);outer.push(x,X);inner.unshift(x);
  for(let a of groups[i]){let o='o'+a;wire(o,X);outer.push(o);if(a===0)outer.push('X3','x3','o6','x3','X3','o0');outer.push(X)}
  outer.push(x)
 }
 // The 4th matching pair creates only 0--6, and occupies the open boundary wedge at old 0 immediately before the next mark of 0.
 edge('x3','X3');wire('o0','X3');wire('o6','x3');
 let reaches=0;for(let a of A){let S=new Set([a]),Q=[a];for(let i=0;i<Q.length;i++)for(let b of Out.get(Q[i])||[])if(!S.has(b)){S.add(b);Q.push(b)}for(let b of A){ck(S.has(cmp(b))===H(+a.slice(1),+b.slice(1)));reaches+=+H(+a.slice(1),+b.slice(1))}}
 let O=[5,6,0,1,2,3,4].map(i=>'o'+i),ix=O.map(o=>o==='o0'?outer.lastIndexOf(o):outer.indexOf(o));ck(ix.every((v,i)=>!i||v>ix[i-1]));
 let F=[inner],bd=[];for(let i=0;i<O.length;i++){let j=(i+1)%O.length,g='sp'+i,L=[];for(let k=ix[i];;k=(k+1)%outer.length){L.push(outer[k]);if(k===ix[j])break}F.push([...L,g]);bd.push(O[i],g);edge(O[i],g);edge(g,O[j])}F.push(bd);
 let T={},darts=0;for(let f of F)for(let i=0;i<f.length;i++){let p=f[(i+f.length-1)%f.length],v=f[i],q=f[(i+1)%f.length];ck(edges.has(key(v,q)));(T[v]??=new Map);ck(!T[v].has(p));T[v].set(p,q);darts++}
 for(let v of Object.keys(T)){let L=T[v],p=L.keys().next().value,q=p,S=new Set;do{ck(L.has(q)&&!S.has(q));S.add(q);q=L.get(q)}while(q!==p);ck(S.size===L.size)}
 ck(darts===2*edges.size&&Object.keys(T).length-edges.size+F.length===2);return {darts,reaches:reaches/2,hidden:4};
}

let M=prepare(7),stats={all:inventory.all,local:inventory.local,after5:inventory.after5,after6:inventory.after6,canonical:inventory.canonical,weighted:0,straight:0,straightWeighted:0,fallback:0,fallbackWeighted:0,nodes:0,tries:0,maxNodes:0,darts:0,reaches:0,hidden:0,exception:[]};
for(let mask of inventory.C){
 let orbit=new Set;for(let M of perms){let x=0,y=mask;while(y){let b=y&-y,i=31-Math.clz32(b);y^=b;x|=M[i]}orbit.add(x)}
 stats.weighted+=orbit.size;
 let a=analyze(n,mask,M);ck(!a.aborted);stats.nodes+=a.nodes;stats.tries+=a.tries;stats.maxNodes=Math.max(stats.maxNodes,a.nodes);
 let q;if(a.ok){q=physical(n,mask,M,a.solution);ck(q.ok);stats.straight++;stats.straightWeighted+=orbit.size}else{ck(mask===342959);q=outerFallback(mask);stats.fallback++;stats.fallbackWeighted+=orbit.size;stats.exception.push(mask)}
 stats.darts+=q.darts;stats.reaches+=q.reaches;stats.hidden+=q.hidden;
}
ck(stats.weighted===stats.after6&&stats.straight+stats.fallback===stats.canonical);
console.log(JSON.stringify(stats));