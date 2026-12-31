const notify=v=>console.error(JSON.stringify(v));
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

function analyze(n,mask,M,limit=200000){
 let E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);const idx=new Map(E.map((e,i)=>[e.join(','),i])),lo=mask&((1<<18)-1),hi=(mask/2**18)|0,on=k=>Boolean((k<18?lo>>k:hi>>(k-18))&1),H=(a,b)=>a!==b&&on(idx.get([Math.min(a,b),Math.max(a,b)].join(',')));
 let P=E.filter((e,i)=>on(i)),C=[],lists=P.map(()=>[]);for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){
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
function makeChord(n,mask,M,sol){
 const E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);const ind=new Map(E.map((e,i)=>[e.join(','),i])),lo=mask&((1<<18)-1),hi=(mask/2**18)|0,on=k=>Boolean((k<18?lo>>k:hi>>(k-18))&1),H=(a,b)=>a!==b&&on(ind.get([Math.min(a,b),Math.max(a,b)].join(',')));
 const P=E.filter((e,i)=>on(i)),C=[],lists=P.map(()=>[]),coords=new Map;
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
 for(let [v,N]of neigh)N.sort((a,b)=>angle(vec(v,a),vec(v,b)));return {old:Array.from({length:n},(_,i)=>i),E:D,R:Object.fromEntries(neigh),B:bd.map((x,i)=>[x,bd[(i+1)%bd.length]])};}
function orderedRot(faces){let R={};for(let f of faces)for(let i=0;i<f.length;i++){let p=f[(i+f.length-1)%f.length],v=f[i],q=f[(i+1)%f.length];(R[v]??=new Map);ck(!R[v].has(p));R[v].set(p,q)}
 let S={};for(let v of Object.keys(R)){let m=R[v],p=m.keys().next().value,q=p,L=[];do{ck(m.has(q)&&!L.includes(q));L.push(q);q=m.get(q)}while(q!==p);ck(L.length===m.size);S[v]=L}return S}
function fanBase(h,counts){
 let E=[],old=[],outside=[];for(let i=0;i<h;i++){let j=(i+1)%h;E.push([i,0,j,0])}for(let j=2;j<h-1;j++)E.push([0,0,j,0]);
 let F=[];for(let i=1;i<h-1;i++)F.push([0,i,i+1]);let N=h;for(let i=h-1;i>=0;i--){outside.push(i);for(let k=0;k<counts[i];k++){let j=N++;E.push([i,1,j,0]);outside.push(j,i);old.push(j)}}F.push(outside);
 return {h,N,E,R:orderedRot(F),old}
}
let seed=0x1234567;function rnd2(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function treeBase(h,rep){
 let E=[],R=Array.from({length:h},()=>[[],[]]);let N=h;
 function edge(a,s,b,t){E.push([a,s,b,t]);R[a][s].push(b);R[b][t].push(a)}
 for(let i=1;i<h;i++){let p=rnd2(i);edge(p,rnd2(2),i,rnd2(2))}
 for(let i=0;i<h;i++)for(let j=0,k=1+rnd2(3);j<k;j++){let v=N++;R.push([[],[]]);edge(i,rnd2(2),v,0)}
 let rot={};for(let i=0;i<N;i++){let S=[];for(let Z of R[i]){for(let j=Z.length-1;j>0;j--){let k=rnd2(j+1),x=Z[k];Z[k]=Z[j];Z[j]=x}S.push(...Z)}if(rep%2)for(let j=S.length-1;j>0;j--){let k=rnd2(j+1),x=S[k];S[k]=S[j];S[j]=x}rot[i]=S}
 let a=h,b=rot[a][0],p=a,q=b,old=[],seen=new Set;do{if(p>=h)old.push(p);let L=rot[q],r=L[(L.indexOf(p)+1)%L.length];let z=p+','+q;ck(!seen.has(z));seen.add(z);p=q;q=r}while(p!==a||q!==b);
 ck(old.length===N-h&&new Set(old).size===old.length&&seen.size===2*E.length);return {h,N,E,R:rot,old}
}

function addBoundary(G){
 let R=Object.fromEntries(Object.entries(G.R).map(([v,a])=>[v,[...a]])),B=[],N=G.N;
 for(let i=0;i<G.old.length;i++){let a=G.old[i],b=G.old[(i+1)%G.old.length],p=N+i,q=N+(i+G.old.length-1)%G.old.length;R[a]=[q,p,...R[a]];R[p]=[a,b];B.push([a,p],[p,b]);}
 return {old:G.old,E:G.E,R,B}
}
function compress(G){
 let E=new Map,R=new Map(Object.keys(G.R).map(k=>[+k,[]])),pairIdx=new Map,old=new Set(G.old),boundary=new Set(G.B.flat()),next=0;
 const key=(a,b)=>a<b?a+','+b:b+','+a, other=(e,v)=>e.a===v?e.b:e.a,sgn=(e,v)=>e.a===v?e.s:e.t;
 function add(a,s,b,t,kind){let i=next++;E.set(i,{a,s,b,t,kind});ck(!pairIdx.has(key(a,b)));pairIdx.set(key(a,b),i)}
 for(let [a,s,b,t]of G.E)add(a,s,b,t,0);for(let [a,b]of G.B)add(a,0,b,0,1);
 for(let [v,L]of Object.entries(G.R))R.set(+v,L.map(w=>{let e=pairIdx.get(key(+v,w));ck(e!==undefined);return e}));
 let st={scc:0,prune:0,redundant:0,eqA:0,eqB:0,degreeOld:0,degreeHidden:0,duplicates:0,steps:0,darts:0,oldPairs:0,hidden:0,ring:0,actualPairs:0,asserts:0};
 let W=()=>[...E.entries()].filter(([i,e])=>!e.kind),N=Math.max(...R.keys())+1;
 function matrix(skip=-1){
  let O=Array.from({length:2*N},()=>[]),I=Array.from({length:2*N},()=>[]);
  const arc=(a,b,j)=>{O[a].push([b,j]);I[b].push([a,j])};
  for(let [j,e]of W())if(j!==skip){let {a,b,s,t}=e;arc(2*a+s,2*b+1-t,j);arc(2*b+t,2*a+1-s,j)}
  const S=(a,Q)=>{let q=[a],seen=new Set(q);for(let j=0;j<q.length;j++)for(let [v]of Q[q[j]])if(!seen.has(v)){seen.add(v);q.push(v)}return seen};
  let A=Array(2*N).fill(0n),B=Array(2*N).fill(0n),H=[];
  for(let i=0;i<G.old.length;i++){let a=2*G.old[i],f=S(a,O),b=S(a^1,I),v=1n<<BigInt(i);
   ck(!f.has(a^1),'self');for(let w of f)A[w]|=v;for(let w of b)B[w]|=v;
   for(let j=i+1;j<G.old.length;j++)if(f.has(2*G.old[j]+1))H.push(i+','+j);
  }
  return {O,I,A,B,H,S}
 }
 const initial=matrix().H.join('|');
 function validate(){
  let q=matrix();ck(q.H.join('|')===initial,'old reach changed');let F=[],seen=new Set;
  for(let [v,L]of R)for(let id of L){let e=E.get(id);ck(e&&(e.a===v||e.b===v));let w=other(e,v),j=v+':'+id;ck(R.get(w).includes(id));st.darts++;if(seen.has(j))continue;let p=v,i=id,Z=[];do{let z=p+':'+i;ck(!seen.has(z));seen.add(z);Z.push([p,i]);let a=other(E.get(i),p),L=R.get(a);i=L[(L.indexOf(i)+1)%L.length];p=a;}while(p+':'+i!==j);F.push(Z)}
  ck(seen.size===2*E.size);let nonempty=[...R].filter(([v,L])=>L.length).length;ck(nonempty-E.size+F.length===2,'Euler');
  let found=F.filter(L=>L.length===G.B.length&&L.every(([v,i])=>E.get(i).kind));ck(found.length>=1,'outer');
  const f=found[0].map(z=>z[0]).filter(v=>old.has(v));let k=f.indexOf(G.old[0]);ck(k>=0&&f.length===G.old.length);const seq=f.slice(k).concat(f.slice(0,k));ck(seq.every((v,i)=>v===G.old[i])||seq.every((v,i)=>v===G.old[(G.old.length-i)%G.old.length]),'order');
  st.steps++;return q
 }
 function del(i){let e=E.get(i);ck(e&&!e.kind);for(let v of new Set([e.a,e.b]))R.set(v,R.get(v).filter(j=>j!==i));E.delete(i)}
 function reduceDuplicates(){
  let J=new Map;
  for(let [i,e]of W()){let {a,b,s,t}=e;if(a===b){ck(s!==t,'same sign loop');del(i);st.duplicates++;continue}
   let k=key(a,b),q=a<b?s*2+t:t*2+s;if(J.has(k)){let D=J.get(k);if(D.has(q)){del(i);st.duplicates++}else {ck([...D].every(x=>(x^q)===3),'one-sided parallel');D.add(q)}}else J.set(k,new Set([q]));}
 }
 function merge(i,reason){
  let e=E.get(i),{a,b,s,t}=e;ck(!(old.has(a)&&old.has(b))&&!boundary.has(a)||old.has(a));if(old.has(b)){ck(!old.has(a));[a,b,s,t]=[b,a,t,s]}
  ck(!boundary.has(b),'contract boundary dummy');let L=R.get(a),P=R.get(b),j=L.indexOf(i),k=P.indexOf(i),flip=s^t^1;ck(j>=0&&k>=0);
  R.set(a,L.slice(j+1).concat(L.slice(0,j),P.slice(k+1),P.slice(0,k)));R.delete(b);E.delete(i);
  for(let [id,z]of E){if(z.a===b){ck(!z.kind);z.a=a;z.s^=flip}if(z.b===b){ck(!z.kind);z.b=a;z.t^=flip}}
  st[reason]++;reduceDuplicates();
  if(old.has(a))ck(W().every(([j,z])=>z.a!==a||z.s===0)&&W().every(([j,z])=>z.b!==a||z.t===0),'old purity');
 }
 // Initial graph may have disconnected unproductive hidden components only after a deletion; prune them in a batch before Euler.
 for(let iter=0;iter<100000;iter++){
  let q=matrix(),changed=false;
  for(let [i,e]of W()){let p=2*e.a+e.s,r=2*e.b+1-e.t,live=!!(q.A[p]&&q.B[r]);ck(live===!!(q.A[r^1]&&q.B[p^1]));if(!live){del(i);st.prune++;changed=true}}
  for(let [v,L]of R)if(!L.length&&!boundary.has(v))R.delete(v);
  q=validate();if(changed)continue;
  // Productive complementary strong components must be physically contracted before irredundant DAG compression.
  let index=0,ix=Array(2*N).fill(-1),low=Array(2*N),stk=[],on=Array(2*N).fill(false),cid=Array(2*N),ct=0;
  function tar(u){ix[u]=low[u]=index++;stk.push(u);on[u]=true;for(let [v]of q.O[u])if(ix[v]<0){tar(v);low[u]=Math.min(low[u],low[v])}else if(on[v])low[u]=Math.min(low[u],ix[v]);if(low[u]===ix[u]){let v;do{v=stk.pop();on[v]=false;cid[v]=ct}while(v!==u);ct++}}
  for(let u=0;u<2*N;u++)if(ix[u]<0)tar(u);for(let u=0;u<2*N;u++)ck(cid[u]!==cid[u^1]);
  for(let [i,e]of W()){let p=2*e.a+e.s,r=2*e.b+1-e.t;if(cid[p]===cid[r]){ck(!old.has(e.a)&&!old.has(e.b));merge(i,'scc');changed=true;break}}
  if(changed)continue;
  for(let [i,e]of W()){let p=2*e.a+e.s,r=2*e.b+1-e.t;if(q.S(p,q.O.map(L=>L.filter(x=>x[1]!==i))).has(r)){del(i);st.redundant++;changed=true;break}}
  if(changed)continue;
  // degree-one source/sink and equal-bank internal contractions
  for(let [i,e]of W()){let p=2*e.a+e.s,r=2*e.b+1-e.t,ph=!old.has(e.a),rh=!old.has(e.b);
   let deg=(ph&&q.O[p].length===1)||(rh&&q.I[r].length===1)||(rh&&q.O[r^1].length===1)||(ph&&q.I[p^1].length===1);
   if(deg){merge(i,ph&&rh?'degreeHidden':'degreeOld');changed=true;break}
   if(ph&&rh&&(q.A[p]===q.A[r]||q.B[p]===q.B[r])){merge(i,q.A[p]===q.A[r]?'eqA':'eqB');changed=true;break}
  }
  if(changed)continue;break;
 }
 let q=validate();
 // Verify acyclicity and all irreducible degrees / strict predecessor growth.
 let marks=Array(2*N).fill(0);function dfs(u){ck(marks[u]!==1,'cycle');if(marks[u]===2)return;marks[u]=1;for(let [v]of q.O[u])dfs(v);marks[u]=2}
 for(let i=0;i<2*N;i++)dfs(i);
 for(let [v,L]of R)if(!boundary.has(v)){ck(q.I[2*v].length>=2&&q.O[2*v].length>=2&&q.I[2*v+1].length>=2&&q.O[2*v+1].length>=2,'degree')}
 for(let [i,e]of W())if(!old.has(e.a)&&!old.has(e.b)){let p=2*e.a+e.s,r=2*e.b+1-e.t;ck(q.A[p]!==q.A[r]&&q.B[p]!==q.B[r],'strict banks')}
 let live=new Set([...R].filter(([v,L])=>!boundary.has(v)||old.has(v)).map(z=>z[0])),comps=[];
 while(live.size){let a=live.values().next().value,Q=[a];live.delete(a);for(let i=0;i<Q.length;i++)for(let id of R.get(Q[i])){let e=E.get(id);if(e.kind)continue;let b=other(e,Q[i]);if(live.has(b)){live.delete(b);Q.push(b)}}comps.push(Q)}
 for(let C of comps){let l=C.filter(v=>old.has(v)).length,h=C.length-l,es=W().filter(([i,e])=>C.includes(e.a)),e0=es.filter(([i,e])=>old.has(e.a)&&old.has(e.b)).length,S=0;
  if(!es.length){ck(l===1&&h===0);continue}
  for(let v of C)if(!old.has(v)){let L=R.get(v).map(i=>sgn(E.get(i),v));let a=L.filter((x,i)=>x!==L[(i+L.length-1)%L.length]).length;ck(a>=2&&a%2===0);S+=a-2;}
  let X=2*es.length-4*h;ck(l>=2);if(l===2){ck(h===0&&e0===1);}else {ck(X<=4*l-6-S,'outer Euler');ck(4*h<=(X-2*e0)*(l-1),'path bound');ck(h+S/2+e0<=Math.floor((4*l-6)*(l-1)/4),'pair bound')}
  st.oldPairs+=e0;st.hidden+=h;st.ring+=S/2;st.actualPairs+=h+S/2+e0;
 }
 // Actual ring expansion and direct old edge replacement. Preserve scaffold incidences exactly; no boundary vertex moved.
 let pRot=new Map,port=new Map,wires=[],matches=[],bd=[],neg=new Map,oldPhys=new Map;let pid=0;
 const pp=()=>pid++,ik=(v,i)=>v+':'+i;
 for(let [v,L]of R)if(boundary.has(v)){let p=pp();oldPhys.set(v,p);for(let i of L)port.set(ik(v,i),p);if(old.has(v)){let m=pp();neg.set(p,m);neg.set(m,p)}}
 let infos=[];
 for(let [v,L]of R)if(!boundary.has(v)){
  let j=L.findIndex((id,i)=>sgn(E.get(id),v)===0&&sgn(E.get(L[(i+L.length-1)%L.length]),v)===1);ck(j>=0);
  let Z=L.slice(j).concat(L.slice(0,j)),runs=[];for(let id of Z){let s=sgn(E.get(id),v);if(!runs.length||runs.at(-1).s!==s)runs.push({s,L:[]});runs.at(-1).L.push(id)}
  let P=runs.map(()=>pp());ck(P.length%2===0);for(let i=0;i<P.length;i++){for(let id of runs[i].L)port.set(ik(v,id),P[i]);if(i%2===0){matches.push([P[i],P[i+1]]);neg.set(P[i],P[i+1]);neg.set(P[i+1],P[i])}else if(P.length>2)wires.push([P[i],P[(i+1)%P.length]])}
  infos.push({v,runs,P});
 }
 let direct=new Map;
 for(let [i,e]of E){let a=port.get(ik(e.a,i)),b=port.get(ik(e.b,i));ck(a!==undefined&&b!==undefined);
  if(!e.kind&&old.has(e.a)&&old.has(e.b)){let p=pp(),m=pp();matches.push([p,m]);neg.set(p,m);neg.set(m,p);wires.push([a,p],[m,b]);direct.set(i,{a:p,b:m});pRot.set(p,[a,m]);pRot.set(m,[b,p]);}
  else (e.kind?bd:wires).push([a,b]);
 }
 const to=(v,i)=>{let e=E.get(i),d=direct.get(i);if(d)return e.a===v?d.a:d.b;return port.get(ik(other(e,v),i))};
 for(let [v,L]of R)if(boundary.has(v))pRot.set(oldPhys.get(v),L.map(i=>to(v,i)));
 for(let {v,runs,P}of infos)for(let i=0;i<P.length;i++){let L=runs[i].L.map(id=>to(v,id));pRot.set(P[i],P.length===2?[...L,P[i^1]]:[P[(i+1)%P.length],P[(i+P.length-1)%P.length],...L])}
 let seen=new Set,faces=[],all=[...wires,...matches,...bd],edgeS=new Set(all.map(([a,b])=>key(a,b)));ck(edgeS.size===all.length);
 for(let [v,L]of pRot)for(let w of L){ck(edgeS.has(key(v,w))&&pRot.get(w).includes(v));let k=v+':'+w;if(seen.has(k))continue;let a=v,b=w,F=[];do{let z=a+':'+b;ck(!seen.has(z));seen.add(z);F.push([a,b]);let L=pRot.get(b),c=L[(L.indexOf(a)+1)%L.length];a=b;b=c;}while(a+':'+b!==k);faces.push(F)}
 ck(seen.size===2*all.length&&pRot.size-all.length+faces.length===2,'actual Euler');let bs=new Set(bd.map(([a,b])=>key(a,b)));ck(faces.some(f=>f.length===bd.length&&f.every(([a,b])=>bs.has(key(a,b)))),'actual old circle');
 let Out=Array.from({length:pid},()=>[]);for(let [a,b]of wires){ck(neg.has(a)&&neg.has(b));Out[a].push(neg.get(b));Out[b].push(neg.get(a))}
 let H=[];for(let i=0;i<G.old.length;i++){let a=oldPhys.get(G.old[i]),Q=[a],S=new Set(Q);for(let i=0;i<Q.length;i++)for(let b of Out[Q[i]])if(!S.has(b)){S.add(b);Q.push(b)}ck(!S.has(neg.get(a)));for(let j=i+1;j<G.old.length;j++)if(S.has(neg.get(oldPhys.get(G.old[j]))))H.push(i+','+j)}
 ck(H.join('|')===initial,'actual reach');ck(matches.length===st.actualPairs);
 st.expandedDarts=seen.size;st.reaches=H.length;st.metric=metricAudit(E,R,G,initial,st);return st;
}

function brRotationWitness(n,G,verifyRotation=true,learn=false){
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
 let H=new Set(E.map(e=>e.join(','))),reaches=0,learned=[];for(let i=0;i<n;i++){let Q=['o'+i],S=new Set(Q);for(let j=0;j<Q.length;j++)for(let v of O.get(Q[j])||[])if(!S.has(v)){S.add(v);Q.push(v)}for(let j=0;j<n;j++){let got=S.has('z'+j),want=i!==j&&H.has(key(i,j));if(learn?got&&i===j:got!==want)return {ok:false,a:i,b:j,got,want};if(got&&i<j)learned.push([i,j]);reaches+=+got}}
 if(!verifyRotation)return {ok:true,hidden:h,reaches:reaches/2};
 let rot={},bd=[];
 for(let v=0;v<n;v++){let prev=N+(v+n-1)%n,next=N+v,L=oldFans[v].sort((a,b)=>((a[0]-v+n)%n)-((b[0]-v+n)%n)).map(x=>port(x[1],v));rot['o'+v]=['o'+prev,'o'+next,...L];rot['o'+next]=['o'+v,'o'+((v+1)%n)];bd.push('o'+v,'o'+next)}
 for(let v=n;v<N;v++){let L=arms.get(v).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);ck(new Set(L).size===L.length);let i=L.findIndex((w,j)=>s(v,w)===0&&s(v,L[(j+L.length-1)%L.length])===1);ck(i>=0);let B=L.slice(i).concat(L.slice(0,i)),X=B.filter(w=>s(v,w)===0),Y=B.filter(w=>s(v,w)===1);ck(X.length&&Y.length&&B.join()===X.concat(Y).join(),'noncontiguous');
  rot['h'+v+':0']=X.map(w=>port(w,v)).concat('h'+v+':1');rot['h'+v+':1']=Y.map(w=>port(w,v)).concat('h'+v+':0');pairs.push(['h'+v+':0','h'+v+':1'])
 }
 let seen=new Set,F=[],darts=0;for(let v of Object.keys(rot))for(let w of rot[v]){ck(rot[w].includes(v));darts++;let k=v+'>'+w;if(seen.has(k))continue;let a=v,b=w,Z=[];do{let j=a+'>'+b;ck(!seen.has(j));seen.add(j);Z.push(a);let L=rot[b],c=L[(L.indexOf(a)+1)%L.length];a=b;b=c}while(a+'>'+b!==k);F.push(Z)}
 ck(darts===2*(D.length+h+bd.length)&&Object.keys(rot).length-darts/2+F.length===2,'abstract flipped Euler');ck(F.some(Z=>Z.length===bd.length&&Z.every(v=>bd.includes(v))),'fixed outer');
 return {ok:true,hidden:h,reaches:reaches/2,darts,D,rot,learned}
}


function metricAudit(E0,R0,G,initial,st){
 let n=G.old.length;if(n<4)return {n,skip:true};let old=new Set(G.old),boundary=new Set(G.B.flat()),V=[...R0.keys()].filter(v=>old.has(v)||!boundary.has(v)),h=V.length-n,edges=new Map,rot=new Map,boundMap=new Map,coords=new Map,e0=0;
 for(let [id,e]of E0)if(!e.kind){if(old.has(e.a)&&old.has(e.b)){e0++;continue}edges.set('c'+id,{a:e.a,b:e.b,s:e.s,t:e.t,bound:false})}
 for(let i=0;i<n;i++){let a=G.old[i],b=G.old[(i+1)%n],d=G.B[2*i][1];ck(G.B[2*i][0]===a&&G.B[2*i+1][0]===d&&G.B[2*i+1][1]===b);boundMap.set(a+','+d,'b'+i);boundMap.set(b+','+d,'b'+i);edges.set('b'+i,{a,b,s:0,t:0,bound:true})}
 let sign=(v,k)=>{let e=edges.get(k);return e.a===v?e.s:e.t},other=(v,k)=>{let e=edges.get(k);return e.a===v?e.b:e.a};
 for(let v of V){let L=[];for(let id of R0.get(v)){let e=E0.get(id);if(e.kind){let w=e.a===v?e.b:e.a,k=boundMap.get(v+','+w);ck(k);L.push(k)}else if(edges.has('c'+id))L.push('c'+id)}ck(old.has(v)||L.length>=4);rot.set(v,L)}
 // Explicit 2-connectivity control for this padded disk carrier, after deleting old-old comparisons.
 for(let removed of V){let S=new Set([removed]),Q=[V.find(v=>v!==removed)];S.add(Q[0]);for(let i=0;i<Q.length;i++)for(let k of rot.get(Q[i])){let v=other(Q[i],k);if(!S.has(v)){S.add(v);Q.push(v)}}ck(S.size===V.length,'metric cut vertex')}
 let F=[],D=new Set;
 for(let [v,L]of rot)for(let e of L){let q=v+','+e;if(D.has(q))continue;let a=v,k=e,Z=[];do{let p=a+','+k;ck(!D.has(p));D.add(p);let b=other(a,k),W=rot.get(b),j=W[(W.indexOf(k)+1)%W.length];Z.push({v:b,prev:k,next:j,same:sign(b,k)===sign(b,j)});a=b;k=j}while(a+','+k!==q);F.push(Z)}
 ck(D.size===2*edges.size&&V.length-edges.size+F.length===2);let out=F.filter(Z=>Z.length===n&&Z.every(z=>z.prev==='b'+((G.old.indexOf(z.v)+n-1)%n)&&z.next==='b'+G.old.indexOf(z.v)));ck(out.length===1,'metric outer');
 let inside=F.filter(Z=>Z!==out[0]),S=0;for(let v of V)if(!old.has(v)){let L=rot.get(v),r=L.reduce((s,k,i)=>s+(sign(v,k)!==sign(v,L[(i+L.length-1)%L.length])),0)/2;ck(r>=1);S+=r-1}
 ck(S===st.ring&&h===st.hidden&&e0===st.oldPairs);
 let pi=Math.PI,u=Math.sqrt(3),c0=u/4,fac={triangle:0,specialTri:0,quad:0,specialQuad:0,pent:0,specialPent:0,large:0},L=0,A=0,angles=new Map(V.map(v=>[v,0])),boundaryLengths=new Map,geometryDarts=0;
 const reg=k=>Array.from({length:k},(_,j)=>[Math.cos(2*pi*j/k)/(2*Math.sin(pi/k)),Math.sin(2*pi*j/k)/(2*Math.sin(pi/k))]),shift=(Q,i)=>Q.map((_,j)=>Q[(j+Q.length-i)%Q.length]);
 function inspect(Z,Q,thetaSame,thetaSwitch,metricAngles,metricLengths){
  let k=Z.length,area=0,per=0;
  for(let i=0;i<k;i++){let p=Q[i],a=Q[(i+k-1)%k],b=Q[(i+1)%k],x=[a[0]-p[0],a[1]-p[1]],y=[b[0]-p[0],b[1]-p[1]],nx=Math.hypot(...x),ny=Math.hypot(...y),th=Math.acos(Math.max(-1,Math.min(1,(x[0]*y[0]+x[1]*y[1])/(nx*ny))));
   let z=Z[i];geometryDarts++;if(!old.has(z.v))ck(th+1e-6>=(z.same?thetaSame:thetaSwitch),'metric corner lower');
   metricAngles.set(z.v,metricAngles.get(z.v)+th);let e=edges.get(z.next);if(e.bound){ck(!metricLengths.has(z.next),'virtual edge incident multiple bounded faces');metricLengths.set(z.next,ny);ck(ny>=1-1e-8&&ny<=2+1e-8)}else ck(Math.abs(ny-1)<1e-7,'real comparison metric unit');
   area+=p[0]*b[1]-p[1]*b[0]
  }return Math.abs(area)/2
 }
 let slack=0,faceSides=0;
 for(let Z of inside){let k=Z.length,same=Z.map((z,i)=>z.same?i:-1).filter(i=>i>=0);ck(k>=3&&same.length>=2&&new Set(Z.map(z=>z.v)).size===k,'metric face');slack+=same.length-2;faceSides+=k;
  let pair=null;if(k===4||k===5){for(let i of same)if(same.includes((i+2)%k)){pair=i;break}}
  let special=same.length===2&&pair===null&&k<=5&&k>=4;
  if(k===3)special=same.length===2;
  let Q;
  if(special){let i=Z.findIndex(z=>edges.get(z.next).bound);ck(i>=0&&same.length===2&&Z[i].same&&Z[(i+1)%k].same,'special must boundary-adjacent');ck(old.has(Z[i].v)&&old.has(Z[(i+1)%k].v));
   if(k===3){Q=[[0,0],[u,0],[u/2,.5]];fac.specialTri++}
   else if(k===4){Q=[[0,0],[2,0],[1.5,u/2],[.5,u/2]];fac.specialQuad++}
   else{let H=reg(6);Q=[H[0],H[4],H[3],H[2],H[1]];fac.specialPent++}
   Q=shift(Q,i)
  }else if(k===3){ck(same.length===3);Q=reg(3);fac.triangle++}
  else if(k===4){ck(pair!==null);Q=shift([[0,0],[1,0],[1.5,u/2],[.5,u/2]],pair);fac.quad++}
  else if(k===5){ck(pair!==null);Q=shift([[0,0],[1,0],[2,0],[1.5,u/2],[.5,u/2]],pair);fac.pent++}
  else{Q=reg(k);fac.large++}
  let area=inspect(Z,Q,pi/3,2*pi/3,angles,boundaryLengths);ck(area+1e-7>=c0*(k-2),'polygon area lower');A+=area
 }
 ck(2*S+slack===n-2&&boundaryLengths.size===n&&faceSides-2*inside.length===n+2*h-2);L=[...boundaryLengths.values()].reduce((z,x)=>z+x,0);
 let minAngle=Math.min(2*pi,...V.filter(v=>!old.has(v)).map(v=>angles.get(v)));ck(minAngle>=2*pi-1e-6&&A+1e-6>=c0*(n+2*h-2)&&A<=L*L/(4*pi)+1e-6,'Weil metric');
 ck(st.actualPairs<=L*L/(2*u*pi)+2*n-3+1e-6,'general bound');
 let H=initial?initial.split('|').map(e=>e.split(',').map(Number)):[],adj=Array.from({length:n},()=>[]),co=Array(n).fill(-1),bip=true;
 for(let [a,b]of H){adj[a].push(b);adj[b].push(a)}for(let a=0;a<n;a++)if(co[a]<0){co[a]=0;let Q=[a];for(let j=0;j<Q.length;j++)for(let b of adj[Q[j]])if(co[b]<0){co[b]=1-co[Q[j]];Q.push(b)}else if(co[b]===co[Q[j]])bip=false}
 let bipMetric=null;if(bip){
  let ba=0,bl=new Map,ang=new Map(V.map(v=>[v,0])),T=0;
  for(let Z of inside){let k=Z.length,Q;if(k===3){let i=Z.findIndex(z=>edges.get(z.next).bound);ck(i>=0,'bip triangle real imposs');Q=shift([[0,0],[Math.sqrt(2),0],[Math.SQRT1_2,Math.SQRT1_2]],i);T++}else Q=reg(k);
   let a=inspect(Z,Q,pi/2,pi/2,ang,bl);ck(a>= (k===3?.5:1)-1e-7);ba+=a
  }
  let l=[...bl.values()].reduce((z,x)=>z+x,0),min=Math.min(2*pi,...V.filter(v=>!old.has(v)).map(v=>ang.get(v)));ck(min>=2*pi-1e-6&&ba>=h+1-T/2-1e-6&&ba<=l*l/(4*pi)+1e-6);
  bipMetric={T,L:l,A:ba,hBound:l*l/(4*pi)+T/2-1}
 }
 let discrete=metricDiscrete(inside,n,h,G.old,bip);return {n,h,e0,S,t:st.actualPairs,bip,fac,L,A,minAngle,slack,geometryDarts,metricBound:L*L/(2*u*pi)+2*n-3,bipMetric,discrete}
}
function discreteComplex(cells,boundary,degree,arity){
 let edges=new Map,V=new Map,side=[];const key=(a,b)=>a<b?a+','+b:b+','+a;
 for(let Q of cells){ck(Q.length===arity&&new Set(Q).size===arity);let L=[];for(let i=0;i<arity;i++){let a=Q[i],b=Q[(i+1)%arity],k=key(a,b);edges.set(k,(edges.get(k)||0)+1);L.push(k);for(let v of [a,b])if(!V.has(v))V.set(v,new Set);V.get(a).add(b);V.get(b).add(a)}side.push(L)}
 let B=new Set(boundary),BE=new Set(boundary.map((a,i)=>key(a,boundary[(i+1)%boundary.length])));
 ck(boundary.length===B.size&&BE.size===B.size);for(let [k,m]of edges)ck(m===(BE.has(k)?1:2),'complex edge incidence');ck([...BE].every(k=>edges.has(k))&&V.size-edges.size+cells.length===1,'complex Euler');let inner=V.size-B.size,min=Math.min(degree,...[...V].filter(([v])=>!B.has(v)).map(([v,L])=>L.size));ck(min>=degree,'internal degree');
 return {V,edges,side,BE,inner,min}
}
function metricDiscrete(inside,n,h,oldOrder,bip){
 const id=v=>'v'+v,cyc=(Q,i)=>Q.slice(i).concat(Q.slice(0,i)),tri=[],triD=new Map;let centers=0;
 for(let f=0;f<inside.length;f++){let Z=inside[f],k=Z.length,Q=Z.map(z=>id(z.v)),same=Z.map((z,i)=>z.same?i:-1).filter(i=>i>=0),pair=null;
  if(k===4||k===5)for(let i of same)if(same.includes((i+2)%k)){pair=i;break}
  let special=(k===3&&same.length===2)||((k===4||k===5)&&same.length===2&&pair===null);
  if(special){let i=Z.findIndex(z=>z.next.startsWith('b'));ck(i>=0);let e=Z[i].next,d='td'+f;triD.set(e,d);Q=cyc(Q,i);Q.splice(1,0,d);k++;if(k<6)pair=0}
  if(k===3)tri.push(Q);
  else if(k===4){ck(pair!==null);Q=cyc(Q,pair);tri.push([Q[0],Q[1],Q[3]],[Q[1],Q[2],Q[3]])}
  else if(k===5){ck(pair!==null);Q=cyc(Q,pair);tri.push([Q[0],Q[1],Q[4]],[Q[1],Q[2],Q[3]],[Q[1],Q[3],Q[4]])}
  else{let c='tc'+f;centers++;for(let i=0;i<k;i++)tri.push([Q[i],Q[(i+1)%k],c])}
 }
 let triBoundary=oldOrder.flatMap((v,i)=>triD.has('b'+i)?[id(v),triD.get('b'+i)]:[id(v)]),N=triBoundary.length,tc=discreteComplex(tri,triBoundary,6,3);
 ck(tc.inner===h+centers&&tc.V.size<=Math.floor(N*N/12+N/2+1+1e-6),'ABH volume');
 let out={tri:{boundary:N,special:triD.size,vertices:tc.V.size,inner:tc.inner,centers,faces:tri.length,minDegree:tc.min,hBound:Math.floor(N*N/12-N/2+1+1e-6)-centers}};
 if(bip){
  let P=[],D=new Map;
  for(let f=0;f<inside.length;f++){let Z=inside[f],Q=Z.map(z=>id(z.v));if(Q.length===3){let i=Z.findIndex(z=>z.next.startsWith('b'));ck(i>=0);Q=cyc(Q,i);let v='qd'+f;Q.splice(1,0,v);D.set(Z[i].next,v)}ck(Q.length>=4);P.push(Q)}
  const key=(a,b)=>a<b?a+','+b:b+','+a,m=(a,b)=>'mid:'+key(a,b).replace(',','/');
  let B=oldOrder.flatMap((v,i)=>D.has('b'+i)?[id(v),D.get('b'+i)]:[id(v)]),N=B.length,squareB=B.flatMap((v,i)=>[v,m(v,B[(i+1)%N])]),S=[];
  for(let f=0;f<P.length;f++){let Q=P[f],c='qc'+f,k=Q.length;for(let i=0;i<k;i++)S.push([Q[i],m(Q[i],Q[(i+1)%k]),c,m(Q[(i+k-1)%k],Q[i])])}
  let sc=discreteComplex(S,squareB,4,4),track=new Map([...sc.edges.keys()].map(e=>[e,[]]));
  for(let Z of sc.side)for(let i=0;i<2;i++){track.get(Z[i]).push(Z[i+2]);track.get(Z[i+2]).push(Z[i])}
  let C=new Map,parts=0;
  for(let [e,L]of track)if(!C.has(e)){let Q=[e],ends=0;C.set(e,parts);for(let j=0;j<Q.length;j++){let x=Q[j],A=track.get(x);ck(A.length===(sc.BE.has(x)?1:2),'dual degree');ends+=+sc.BE.has(x);for(let y of A)if(!C.has(y)){C.set(y,parts);Q.push(y)}}ck(ends===2,'closed or bad track');parts++}
  ck(parts===N);
  let adj=Array.from({length:parts},()=>new Set);
  for(let Z of sc.side){let a=C.get(Z[0]),b=C.get(Z[1]);ck(a!==b&&a===C.get(Z[2])&&b===C.get(Z[3])&&!adj[a].has(b),'track self/repeated cross');adj[a].add(b);adj[b].add(a)}
  for(let a=0;a<parts;a++)for(let b of adj[a])if(b>a)for(let c of adj[a])if(c>b)ck(!adj[b].has(c),'track triangle');
  ck(S.length<=Math.floor(N*N/4)&&S.length>=4*h+N);
  out.square={boundary:N,special:D.size,radialBoundary:2*N,faces:S.length,tracks:parts,minDegree:sc.min,hBound:Math.floor((Math.floor(N*N/4)-N)/4)}
 }
 return out
}
function metricFromPhysical(n,w){
 let parse=x=>Number(x.slice(1).split(':')[0]),R={},N=n+w.hidden;
 for(let i=0;i<n;i++)R[i]=w.rot['o'+i].filter(x=>!x.startsWith('o')||parse(x)<n).map(parse);
 for(let v=n;v<N;v++){let P=[];for(let s of [0,1]){let L=w.rot['h'+v+':'+s],i=L.indexOf('h'+v+':'+(1-s));ck(i>=0);P.push(...L.slice(i+1).concat(L.slice(0,i)).map(parse))}R[v]=P}
 return addBoundary({N,old:Array.from({length:n},(_,i)=>i),E:w.D,R});
}
function metricGrid(a,b){
 let n=2*(a+b),h=a*b,N=n+h,T=Array.from({length:b},(_,j)=>j),R=Array.from({length:a},(_,i)=>b+i),B=Array.from({length:b},(_,j)=>b+a+(b-1-j)),L=Array.from({length:a},(_,i)=>2*b+a+(a-1-i)),id=(i,j)=>n+i*b+j,E=[],rot={};
 function wire(u,s,v,t){E.push([u,s,v,t]);if(u<n)rot[u]=[v];if(v<n)rot[v]=[u]}
 for(let i=0;i<a;i++)for(let j=0;j<b;j++){let v=id(i,j),w=j?id(i,j-1):L[i],u=i?id(i-1,j):T[j],e=j+1<b?id(i,j+1):R[i],d=i+1<a?id(i+1,j):B[j];
  if(!j)wire(w,0,v,1);if(!i)wire(u,0,v,1);wire(v,0,e,e<n?0:1);wire(v,0,d,d<n?0:1);rot[v]=[w,u,e,d]
 }return addBoundary({N,old:Array.from({length:n},(_,i)=>i),E,R:rot})
}
function metricControls(){
 let stats={all:0,skip:0,random:0,tree:0,fan:0,grid:0,bip:0,general:0,h:0,e0:0,S:0,t:0,geometryDarts:0,maxH:0,maxN:0,metricFaces:{},triVertices:0,triFaces:0,triSpecial:0,sqFaces:0,sqTracks:0,sqSpecial:0,minAngle:2*Math.PI,maxRatio:0,bipMaxRatio:0},examples=[],seed=9876312;function rr(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0}
 function test(G,kind,extra={}){let st=compress(G),m=st.metric;stats.all++;stats[kind]++;if(m.skip){stats.skip++;return}
  stats[m.bip?'bip':'general']++;for(let k of ['h','e0','S','t','geometryDarts'])stats[k]+=m[k];stats.maxH=Math.max(stats.maxH,m.h);stats.maxN=Math.max(stats.maxN,m.n);stats.minAngle=Math.min(stats.minAngle,m.minAngle);stats.maxRatio=Math.max(stats.maxRatio,m.A/(m.L*m.L));if(m.bipMetric)stats.bipMaxRatio=Math.max(stats.bipMaxRatio,m.bipMetric.A/(m.bipMetric.L*m.bipMetric.L));
  stats.triVertices+=m.discrete.tri.vertices;stats.triFaces+=m.discrete.tri.faces;stats.triSpecial+=m.discrete.tri.special;if(m.discrete.square){stats.sqFaces+=m.discrete.square.faces;stats.sqTracks+=m.discrete.square.tracks;stats.sqSpecial+=m.discrete.square.special}for(let [k,v]of Object.entries(m.fac))stats.metricFaces[k]=(stats.metricFaces[k]||0)+v;
  if(kind==='grid'||((m.fac.specialTri||m.fac.specialQuad||m.fac.specialPent)&&examples.length<12))examples.push({kind,...extra,m});
 }
 for(let n=4;n<=10;n++){let M=prepare(n),all=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)all.push([a,b]);for(let z=0;z<180;z++){let E=all.filter(()=>rr()%100<12+z%40),C=[],L=E.map(()=>[]),sign=[];
  for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(cross(...E[i],...E[j])){let k=C.length,p=cp(M,...E[i],...E[j]);C.push([i,j]);L[i].push({k,p});L[j].push({k,p});sign.push(rr()&1)}
  L=L.map(Z=>Z.sort((a,b)=>cmp(a.p.x,b.p.x)).map(z=>z.k));let w=brRotationWitness(n,{E,C,L,sign},true,true);if(!w.ok)continue;test(metricFromPhysical(n,w),'random')
 }}
 for(let i=0;i<240;i++)test(addBoundary(treeBase(3+i%14,i)),'tree');
 for(let i=0;i<140;i++)test(addBoundary(fanBase(3+i%12,Array.from({length:3+i%12},()=>1+rnd2(5)))),'fan');
 for(let a=1;a<=8;a++)for(let b=1;b<=8;b++)test(metricGrid(a,b),'grid',{a,b});
 return {stats,examples}
}
const out=metricControls();console.log(JSON.stringify(out,null,2));
