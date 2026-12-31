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

'use strict';let n=7,E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);const idx=new Map(E.map((e,i)=>[e.join(','),i])),bit=(a,b)=>1<<idx.get([Math.min(a,b),Math.max(a,b)].join(','));
 function subsets(k){let S=[];function f(a,i){if(a.length===k){S.push(a);return}for(let j=i;j<=n-(k-a.length);j++)f([...a,j],j+1)}f([],0);return S}
 const loc=[];for(let [a,b,c,d]of subsets(4))loc.push({e:bit(a,c)|bit(b,d),p:bit(a,d)|bit(b,c),q:bit(a,b)|bit(c,d)});
 let bad5=new Set,bad6=new Set;for(let L of subsets(5))for(let o=0;o<5;o++)for(let v of [1,-1]){
   const a=i=>L[(o+v*i+5)%5];let P=0,Q=0;for(let [i,j]of [[0,1],[0,2],[0,4],[1,2],[1,3],[1,4],[2,3]])P|=bit(a(i),a(j));for(let [i,j]of [[0,3],[2,4]])Q|=bit(a(i),a(j));bad5.add(P+','+Q)}
 for(let L of subsets(6))for(let z of [0,1]){let A=[z,z+2,z+4].map(i=>L[i]),B=[1-z,3-z,5-z].map(i=>L[i]),base=0,Q=0;for(let a of A)for(let b of B)base|=bit(a,b);for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)Q|=bit(A[i],A[j]);for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)bad6.add((base|bit(B[i],B[j]))+','+Q)}
 let B5=[...bad5].map(s=>s.split(',').map(Number)),B6=[...bad6].map(s=>s.split(',').map(Number)),ok7=new Uint8Array(1<<E.length),good7=[];
 for(let mask=0;mask<1<<E.length;mask++){
  if(loc.some(x=>(mask&x.e)===x.e&&(mask&x.p)!==x.p&&(mask&x.q)!==x.q))continue;
  if(B5.some(([p,q])=>(mask&p)===p&&!(mask&q)))continue;
  if(B6.some(([p,q])=>(mask&p)===p&&!(mask&q)))continue;
  ok7[mask]=1;good7.push(mask);
 }
 let F=[];for(let a=0;a<8;a++)for(let b=a+1;b<8;b++)F.push([a,b]);let jdx=new Map(F.map((e,i)=>[e.join(','),i])),bit8=(a,b)=>1<<jdx.get([Math.min(a,b),Math.max(a,b)].join(','));
 function tables(map){let L=new Uint32Array(1<<14),R=new Uint32Array(1<<14);for(let i=1;i<1<<14;i++){let b=i&-i,j=31-Math.clz32(b);L[i]=L[i^b]|map[j];R[i]=R[i^b]|map[j+14]}return [L,R]}
 let dels=[];for(let d=0;d<7;d++)dels.push(tables(F.map(([a,b])=>a===d||b===d?0:bit(a-(a>d),b-(b>d)))));
 let perms=[];for(let s of [1,-1])for(let off=0;off<8;off++)perms.push(tables(F.map(([a,b])=>bit8((a*s+off+8)%8,(b*s+off+8)%8))));
 const rem=(x,T)=>T[0][x&16383]|T[1][x>>>14];
 let added=Array.from({length:128},(_,z)=>Array.from({length:7},(_,i)=>i).filter(i=>z>>i&1).reduce((s,i)=>s|bit8(i,7),0)),mapOld=E.map(([a,b])=>bit8(a,b));
 let inventory={good7:good7.length,extensions:0,after:0,canonical:0,C:[]}; 
 for(let x of good7){let y=0,v=x;while(v){let b=v&-v,i=31-Math.clz32(b);v^=b;y|=mapOld[i]}
  for(let a of added){let m=y|a;inventory.extensions++;let ok=true;for(let T of dels)if(!ok7[rem(m,T)]){ok=false;break}if(!ok)continue;inventory.after++;
    let can=true;for(let T of perms)if(rem(m,T)<m){can=false;break}if(can){inventory.canonical++;inventory.C.push(m)} }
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



const N=8,M=prepare(N),stats={previous:inventory.good7,extensions:inventory.extensions,after:inventory.after,canonical:inventory.canonical,weighted:0,straight:0,straightWeighted:0,isolate:0,leaf:0,nonadjacentLeaf:0,twinFalse:0,twinTrue:0,reducedWeighted:0,nodes:0,tries:0,maxNodes:0,darts:0,reaches:0,hidden:0,exceptions:[]};
function reduced(mask){
 let H=(a,b)=>a!==b&&Boolean(mask&bit8(a,b)),Q=Array.from({length:8},(_,i)=>i);
 function sub(V){ck(V.length<=7);let m=0;for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++)if(H(V[i],V[j]))m|=bit(i,j);ck(ok7[m]);return {V,padded7:m}}
 for(let a of Q){let N=Q.filter(b=>H(a,b));if(!N.length)return {kind:'isolate',a,children:[sub(Q.filter(b=>a!==b))]};
  if(N.length===1){let b=N[0],p=Math.min(a,b),q=Math.max(a,b);if(q-p===1||p===0&&q===7)return {kind:'leaf',a,b,adjacent:true,children:[sub(Q.filter(w=>w!==a))]};
    let L=Q.filter(v=>v>p&&v<q),R=Q.filter(v=>v<p||v>q);ck(L.length&&R.length&&L.every(u=>R.every(v=>!H(u,v))));return {kind:'leaf',a,b,adjacent:false,children:[sub([...L,b].sort((u,v)=>u-v)),sub([...R,b].sort((u,v)=>u-v))]}}
 }
 for(let a of Q){let b=(a+1)%8;if(Q.every(w=>w===a||w===b||H(a,w)===H(b,w)))return {kind:H(a,b)?'twinTrue':'twinFalse',a,b,children:[sub(Q.filter(v=>v!==b))]}}
 throw Error('unresolved '+mask);
}
for(let mask of inventory.C){
 let orbit=new Set;for(let T of perms)orbit.add(rem(mask,T));stats.weighted+=orbit.size;
 let a=analyze(N,mask,M,100000);ck(!a.aborted);stats.nodes+=a.nodes;stats.tries+=a.tries;stats.maxNodes=Math.max(stats.maxNodes,a.nodes);
 if(a.ok){let q=physical(N,mask,M,a.solution);ck(q.ok);stats.straight++;stats.straightWeighted+=orbit.size;stats.darts+=q.darts;stats.reaches+=q.reaches;stats.hidden+=q.hidden}
 else{let r=reduced(mask);stats[r.kind]++;if(r.kind==='leaf'&&!r.adjacent)stats.nonadjacentLeaf++;stats.reducedWeighted+=orbit.size;stats.exceptions.push({mask,orbit:orbit.size,...r})}
}
ck(stats.weighted===stats.after&&stats.straightWeighted+stats.reducedWeighted===stats.after&&stats.straight+stats.exceptions.length===stats.canonical);
console.log(JSON.stringify(stats));