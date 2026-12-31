const fs=require('fs'),notify=v=>console.error(JSON.stringify(v));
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

function physical(n,mask,M,sol){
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

function setup(n,M){
 let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);let idx=new Map(E.map((e,i)=>[e.join(','),i])),ii=(a,b)=>idx.get([Math.min(a,b),Math.max(a,b)].join(',')),bit=(a,b)=>1<<ii(a,b),mask=Q=>Q.reduce((s,[a,b])=>s|bit(a,b),0),has=(m,r)=>((m&r)===r);
 function sub(k){let R=[];function run(L,j){if(L.length===k){R.push(L);return}for(let i=j;i<=n-k+L.length;i++)run([...L,i],i+1)}run([],0);return R}
 const edgeList=V=>V.flatMap((a,i)=>V.slice(i+1).map(b=>[a,b]));
 let tr=sub(3).map(v=>mask(edgeList(v))),K=sub(4).map(v=>mask(edgeList(v))),oct=[];
 for(let V of sub(6)){let full=mask(edgeList(V));function pair(L,m){if(!L.length){oct.push(full^m);return}for(let j=1;j<L.length;j++)pair(L.filter((_,i)=>i!==0&&i!==j),m|bit(L[0],L[j]))}pair(V,0)}
 let four=sub(4).map(([a,b,c,d])=>[bit(a,c)|bit(b,d),bit(a,b)|bit(c,d),bit(a,d)|bit(b,c)]);
 let bad=[],seen=new Set;
 function forbid(P,Q){let p=mask(P),q=mask(Q),k=p+':'+q;if(!seen.has(k)){seen.add(k);bad.push([p,q])}}
 for(let V of sub(5))for(let o=0;o<5;o++)for(let s of [1,-1]){let a=i=>V[(o+s*i+5)%5];forbid([[0,1],[0,2],[0,4],[1,2],[1,3],[1,4],[2,3]].map(([u,v])=>[a(u),a(v)]),[[0,3],[2,4]].map(([u,v])=>[a(u),a(v)]))}
 for(let V of sub(6))for(let p of [0,1]){let A=[V[p],V[p+2],V[p+4]],B=[V[1-p],V[3-p],V[5-p]],base=A.flatMap(a=>B.map(b=>[a,b])),Q=edgeList(A);for(let [x,y]of edgeList(B))forbid([...base,[x,y]],Q)}
 function prior(m){for(let [x,y,z]of four)if(has(m,x)&&!has(m,y)&&!has(m,z))return false;for(let [x,y]of bad)if(has(m,x)&&!(m&y))return false;return true}
 let C=[],L=E.map(()=>[]),cm=new Map;
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){let [a,b]=E[i],[c,d]=E[j];if(!cross(a,b,c,d))continue;let v=C.length,p=cp(M,a,b,c,d);C.push({i,j,need:(1<<i)|(1<<j),same:bit(a,d)|bit(c,b),opp:bit(a,c)|bit(b,d),p});cm.set(i+':'+j,v);L[i].push({v,d:0,p});L[j].push({v,d:1,p})}
 for(let Z of L)Z.sort((a,b)=>cmp(a.p.x,b.p.x));
 let triples=sub(6).map(V=>{let es=[ii(V[0],V[3]),ii(V[1],V[4]),ii(V[2],V[5])].sort((a,b)=>a-b),v=(i,j)=>cm.get(es[i]+':'+es[j]);return {need:es.reduce((s,i)=>s|(1<<i),0),c:[v(0,1),v(0,2),v(1,2)]}});
 function test(m,checkOdd=true){let sign=new Int8Array(C.length).fill(-1),res=[];
  for(let c=0;c<C.length;c++){let z=C[c];if(!has(m,z.need))continue;let same=has(m,z.same),opp=has(m,z.opp);if(!same&&!opp)return {reason:'local'};ck(!(same&&opp),'K4');sign[c]=opp?1:0;res.push(sign[c]+1)}
  let odd=triples.filter(z=>has(m,z.need)&&(sign[z.c[0]]^sign[z.c[1]]^sign[z.c[2]])===1).length;if(checkOdd&&odd)return {reason:'odd',odd};
  let O=Array.from({length:2*n+2*C.length},()=>[]);let v=(q,d)=>2*n+2*q.v+(d^(q.d?sign[q.v]:0));
  for(let i=0;i<E.length;i++)if(m>>i&1){let [a,b]=E[i],Z=L[i].filter(q=>sign[q.v]>=0),P=[a,...Z.map(q=>v(q,0)),b+n],Q=[b,...[...Z].reverse().map(q=>v(q,1)),a+n];for(let W of [P,Q])for(let j=1;j<W.length;j++)O[W[j-1]].push(W[j])}
  for(let a=0;a<n;a++){let Q=[a],S=new Uint8Array(O.length);S[a]=1;for(let j=0;j<Q.length;j++)for(let b of O[Q[j]])if(!S[b]){S[b]=1;Q.push(b)}for(let b=0;b<n;b++)if(Boolean(S[b+n])!==(a!==b&&has(m,bit(a,b))))return {reason:'reach',odd}}
  return {reason:'pass',odd,sol:res};
 }
 return {E,K,tr,oct,prior,test};
}

function forestSetup(n,M){
 let E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);let idx=new Map(E.map((e,i)=>[e.join(','),i])),bit=(a,b)=>1<<idx.get([Math.min(a,b),Math.max(a,b)].join(',')),C=[],L=E.map(()=>[]);
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){let [a,b]=E[i],[c,d]=E[j];if(!cross(a,b,c,d))continue;let v=C.length,p=cp(M,a,b,c,d);C.push({i,j,need:(1<<i)|(1<<j),p});L[i].push({v,d:0,p});L[j].push({v,d:1,p})}
 for(let Z of L)Z.sort((a,b)=>cmp(a.p.x,b.p.x));return {E,C,L,bit,n};
}

function cmpOrder(n,e,f,g){
 let [a,b]=e,inside=p=>a<p&&p<b,fi=f.find(inside),gi=g.find(inside);ck(fi!==undefined&&gi!==undefined);
 if(fi!==gi)return fi<gi?0:1;
 let fo=f.find(x=>!inside(x)),go=g.find(x=>!inside(x));ck(fo!==go);
 return (a-fo+n)%n<(a-go+n)%n?0:1;
}
function shortestCycle(A,max=5){
 let best=null;for(let root=0;root<A.length;root++){let D=Array(A.length).fill(-1),P=Array(A.length).fill(-1),Q=[root];D[root]=0;
  for(let i=0;i<Q.length;i++){let u=Q[i];for(let v of A[u])if(D[v]<0){D[v]=D[u]+1;P[v]=u;Q.push(v)}else if(P[u]!==v&&P[v]!==u){let U=[u],V=[v];while(P[U.at(-1)]>=0)U.push(P[U.at(-1)]);while(P[V.at(-1)]>=0)V.push(P[V.at(-1)]);let i=U.length-1,j=V.length-1;while(i>=0&&j>=0&&U[i]===V[j]){i--;j--}let C=U.slice(0,i+2).concat(V.slice(0,j+1).reverse());if(C.length>=3&&C.length<=max&&(!best||best.length>C.length))best=C;}}
 }
 return best
}
function localClauses(n,E){
 let D=E.length,cr=(e,f)=>cross(...e,...f),set=new Set(E.map(e=>e.join(','))),H=(a,b)=>a!==b&&set.has([Math.min(a,b),Math.max(a,b)].join(',')),A=E.map(()=>[]),C=[],clauses=[];
 for(let i=0;i<D;i++)for(let j=i+1;j<D;j++)if(cr(E[i],E[j])){let v=C.length;C.push([i,j]);A[i].push([j,v]);A[j].push([i,v]);
  for(let a of [0,1])for(let b of [0,1])if(!H(E[i][a],E[j][b]))clauses.push([[v,a^b^1]]);
 }
 for(let f=0;f<D;f++)for(let i=0;i<A[f].length;i++)for(let j=i+1;j<A[f].length;j++){
   let [e,p]=A[f][i],[g,q]=A[f][j];ck(!cr(E[e],E[g]),'triangle');let d=cmpOrder(n,E[f],E[e],E[g]);
   for(let a of [0,1])for(let b of [0,1])if(!H(E[e][a],E[g][b]))clauses.push([[p,a^d],[q,d^b^1]]);
 }
 return {E,C,A:A.map(L=>L.map(z=>z[0])),clauses};
}
function solve2(v,C){
 let O=Array.from({length:2*v},()=>[]);for(let c of C){let l=2*c[0][0]+(c[0][1]^1);if(c.length===1)O[l^1].push(l);else{let r=2*c[1][0]+(c[1][1]^1);O[l^1].push(r);O[r^1].push(l)}}
 let idx=0,I=Array(2*v).fill(-1),low=Array(2*v),stk=[],on=Array(2*v).fill(false),co=Array(2*v),ct=0;
 function dfs(a){I[a]=low[a]=idx++;stk.push(a);on[a]=true;for(let b of O[a])if(I[b]<0){dfs(b);low[a]=Math.min(low[a],low[b])}else if(on[b])low[a]=Math.min(low[a],I[b]);if(low[a]===I[a]){let b;do{b=stk.pop();on[b]=false;co[b]=ct}while(b!==a);ct++}}
 for(let i=0;i<2*v;i++)if(I[i]<0)dfs(i);let s=[];for(let i=0;i<v;i++){if(co[2*i]===co[2*i+1])return null;s.push(+(co[2*i+1]<co[2*i]))}ck(C.every(L=>L.some(([i,x])=>s[i]!==x)),'2SAT answer');return s;
}
function arbitraryReach(n,E,C,sig,M){
 let L=E.map(()=>[]),O=Array.from({length:2*n+2*C.length},()=>[]),want=new Set(E.map(e=>e.join(',')));
 for(let i=0;i<C.length;i++){let [a,b]=C[i],p=cp(M,...E[a],...E[b]);L[a].push({i,p,d:0});L[b].push({i,p,d:1})}
 for(let Z of L)Z.sort((a,b)=>cmp(a.p.x,b.p.x));const id=(z,d)=>2*n+2*z.i+(d^(z.d?sig[z.i]:0));
 for(let i=0;i<E.length;i++){let [a,b]=E[i],Z=L[i],P=[a,...Z.map(z=>id(z,0)),b+n],Q=[b,...[...Z].reverse().map(z=>id(z,1)),a+n];for(let W of [P,Q])for(let i=1;i<W.length;i++)O[W[i-1]].push(W[i])}
 for(let a=0;a<n;a++){let Q=[a],S=new Uint8Array(O.length);S[a]=1;for(let j=0;j<Q.length;j++)for(let b of O[Q[j]])if(!S[b]){S[b]=1;Q.push(b)}for(let b=0;b<n;b++)if(Boolean(S[b+n])!==(a!==b&&want.has([Math.min(a,b),Math.max(a,b)].join(','))))return false}
 return true
}

function requiredClosure(P,d,maxShort){
 let X=P.map((e,i)=>e[d[i]]),Y=P.map((e,i)=>e[d[i]^1]),H=[],S=new Set,self=[];
 for(let i=0;i<P.length;i++)for(let j=0;j<P.length;j++)if(i===j||Math.abs(i-j)===1||j-i>=2&&j-i<=maxShort){
  if(X[i]===Y[j]){self.push([i,j,X[i]]);continue}
  let e=[X[i],Y[j]].sort((a,b)=>a-b),k=e.join(',');if(!S.has(k)){S.add(k);H.push(e)}
 }
 return {X,Y,H,S,self}
}

function routeCanon(n,P,d){let X=P.map((e,i)=>[e[d[i]],e[d[i]^1]]),a=X[0][0],R=[1,-1].map(s=>X.map(e=>e.map(v=>(s*(v-a)+n)%n))),k=R.map(A=>JSON.stringify(A)),i=+(k[1]<k[0]),T=R[i];return {n,P:T.map(e=>[...e].sort((a,b)=>a-b)),d:T.map(e=>+(e[0]>e[1])),key:n+':'+k[i]}}
function routeExtend(states,r,priv=true){let S=new Map,stats={r,input:states.length,raw:0,orientation:0,shortSelf:0,tri:0,survive:0,nonselfMissing:0,self:0,maxN:0,examples:[]};
 for(let z of states){let {n,P,d}=z;if(priv&&P.slice(1).some(e=>e.includes(P[0][d[0]])))continue;
  function check(layout,newIds){let rem=Array(n);layout.forEach((x,i)=>{if(x>=0)rem[x]=i});let Q=P.map(e=>e.map(v=>rem[v])),N=layout.length,ends=[];
   if(newIds.length===0){for(let a=0;a<N;a++)for(let b=a+1;b<N;b++)ends.push([a,b])}else if(newIds.length===1){for(let a=0;a<N;a++)if(a!==newIds[0])ends.push([a,newIds[0]].sort((x,y)=>x-y))}else ends.push([...newIds].sort((a,b)=>a-b));
   for(let e of ends){if(!cross(...Q.at(-1),...e)||e.join(',')===Q.at(-2).join(','))continue;if(cross(...Q.at(-2),...e))continue;if(cmpOrder(N,Q.at(-1),Q.at(-2),e)!==d.at(-1))continue;let A=[...Q,e],tri=false;for(let i=0;i<A.length-2;i++)for(let j=i+1;j<A.length-1;j++)if(cross(...A[i],...A[j])&&cross(...A[i],...e)&&cross(...A[j],...e))tri=true;if(tri)continue;stats.raw++;
   for(let b of [0,1]){let D=[...d,b],q=requiredClosure(A,D,r-1);stats.orientation++;if(q.self.length){stats.shortSelf++;continue}let B=q.H.map(e=>q.H.map((f,j)=>cross(...e,...f)?j:-1).filter(j=>j>=0));if(shortestCycle(B,3)){stats.tri++;continue}let x=q.X[0],y=q.Y.at(-1),k=[x,y].sort((a,b)=>a-b).join(',');if(x===y||!q.S.has(k)){stats[x===y?'self':'nonselfMissing']++;if(stats.examples.length<5)stats.examples.push({P:A,d:D,H:q.H,target:[x,y]});continue}
    let v=routeCanon(N,A,D);if(!priv||!A.slice(1).some(e=>e.includes(x)))S.set(v.key,v);stats.maxN=Math.max(stats.maxN,N);
   }
  }}
  let base=Array.from({length:n},(_,i)=>i);check(base,[]);for(let a=1;a<=n;a++){let L=base.slice();L.splice(a,0,-1);check(L,[a])}for(let a=1;a<=n;a++)for(let b=a;b<=n;b++){let L=base.slice();L.splice(a,0,-1);L.splice(b+1,0,-2);check(L,[a,b+1])}
 }
 stats.survive=S.size;return {stats,states:[...S.values()]}
}

const SAFE5=["00000","11000","11110","00011","01111"].map(x=>Array.from(x,Number));
function k5Scopes(n,E,C){let H=new Set(E.map(e=>e.join(','))),K=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++)for(let e=d+1;e<n;e++){let V=[a,b,c,d,e];if(V.every((x,i)=>V.slice(i+1).every(y=>H.has(x+','+y)))){let S=new Set(V),Q=C.map(([i,j],z)=>[...E[i],...E[j]].every(v=>S.has(v))?z:-1).filter(z=>z>=0);ck(Q.length===5);K.push({V,vars:Q})}}
 return K
}
function safeSat(n,L,st){
 let K=k5Scopes(n,L.E,L.C);st.cliqueConstraints+=K.length;
 function dfs(j,C){st.safeSATCalls++;let s=solve2(L.C.length,C);if(!s)return null;if(j===K.length)return s;let Q=K[j].vars;
  for(let P of SAFE5){let R=dfs(j+1,[...C,...Q.map((v,i)=>[[v,P[i]^1]])]);if(R)return R;}
  return null
 }
 return dfs(0,L.clauses)
}
function threeSwitchLemma(n){
 let E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);let id=new Map(E.map((e,i)=>[e.join(','),i])),edgeBit=(a,b)=>1<<id.get([Math.min(a,b),Math.max(a,b)].join(','));const cr=(e,f)=>cross(...e,...f);let st={n,types:0,orient:0,baseMissing:0,baseSelf:0,extensions:0,triangleFree:0,local2PossibleMissing:0,local2PossibleSelf:0,cliqueConstraints:0,safeSATCalls:0,safeSATSurvivors:0},records=[];
 for(let a=0;a<E.length;a++)for(let b=a+1;b<E.length;b++)for(let c=b+1;c<E.length;c++)for(let d=c+1;d<E.length;d++){let P0=[E[a],E[b],E[c],E[d]];if(new Set(P0.flat()).size!==n)continue;let A=P0.map(e=>P0.map((f,j)=>cr(e,f)?j:-1).filter(j=>j>=0)),deg=A.map(x=>x.length).sort().join();if(deg!=="1,1,2,2"&&deg!=="2,2,2,2")continue;let type=deg==="1,1,2,2"?"P4":"C4",Q=[type==="P4"?A.findIndex(x=>x.length===1):0];while(Q.length<4){let j=A[Q.at(-1)].find(x=>!Q.includes(x));if(j===undefined)break;Q.push(j)}if(Q.length!==4)continue;st.types++;
 let Qs=type==="P4"?[Q]:Q.map((_,i)=>Q.slice(i).concat(Q.slice(0,i)));
 for(let W of Qs){let P=W.map(i=>P0[i]);for(let a of [0,1])for(let b of [0,1]){let d=[a,cmpOrder(n,P[1],P[0],P[2]),cmpOrder(n,P[2],P[1],P[3]),b],q=requiredClosure(P,d,2);st.orient++;if(q.self.length)continue;let A=q.H.map(e=>q.H.map((f,j)=>cr(e,f)?j:-1).filter(j=>j>=0));if(shortestCycle(A,3))continue;let x=q.X[0],y=q.Y[3],key=[x,y].sort((a,b)=>a-b).join(',');if(x!==y&&q.S.has(key))continue;
  let self=x===y;st[self?'baseSelf':'baseMissing']++;let base=q.H.reduce((s,[a,b])=>s|edgeBit(a,b),0),free=E.map((e,i)=>i).filter(i=>!(base>>i&1)&&(self||i!==id.get(key)));
  for(let w=0;w<1<<free.length;w++){let m=base;for(let i=0;i<free.length;i++)if(w>>i&1)m|=1<<free[i];st.extensions++;let H=E.filter((e,i)=>m>>i&1),A=H.map(e=>H.map((f,j)=>cr(e,f)?j:-1).filter(j=>j>=0));if(shortestCycle(A,3))continue;st.triangleFree++;
   let L=localClauses(n,H),idH=new Map(H.map((e,i)=>[e.join(','),i])),ci=new Map(L.C.map(([i,j],v)=>[i+','+j,v]));for(let i=0;i<3;i++){let a=idH.get(P[i].join(',')),b=idH.get(P[i+1].join(',')),v=ci.get([Math.min(a,b),Math.max(a,b)].join(','));ck(v!==undefined);L.clauses.push([[v,d[i]^d[i+1]^1]])}
   let t=solve2(L.C.length,L.clauses);if(!t)continue;st[self?'local2PossibleSelf':'local2PossibleMissing']++;let z=safeSat(n,L,st);if(z)st.safeSATSurvivors++;ck(!z,'unsafe 3-switch survives K5 relations');records.push({P,d,H,target:[x,y],local2:t,K:k5Scopes(n,H,L.C)});
  }
 }}
 }return {st,records}
}

function fourSwitchLemma(n){let E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);const cr=(e,f)=>cross(...e,...f),EC=E.map(e=>E.map(f=>+cr(e,f)));let st={n,sets:0,cases:0,selfShort:0,tri:0,targetPresent:0,privateRaw:0,privateTypes:0},seeds=new Map;
 function check(P){
  for(let x of [0,1])for(let y of [0,1]){let d=[x];for(let i=1;i<4;i++)d.push(cmpOrder(n,P[i],P[i-1],P[i+1]));d.push(y);let q=requiredClosure(P,d,3);st.cases++;if(q.self.length){st.selfShort++;continue}let A=q.H.map(e=>q.H.map((f,j)=>cr(e,f)?j:-1).filter(j=>j>=0));if(shortestCycle(A,3)){st.tri++;continue}let a=q.X[0],b=q.Y[4],k=[a,b].sort((u,v)=>u-v).join(',');ck(a!==b&&q.S.has(k),'four-switch target absent');st.targetPresent++;
  if(!P.slice(1).some(e=>e.includes(a))){st.privateRaw++;let v=routeCanon(n,P,d);seeds.set(v.key,v)}
 }}
 function stock(ids){let P=ids.map(i=>E[i]);if(new Set(P.flat()).size!==n)return;let A=ids.map((i,p)=>ids.map((j,q)=>EC[i][j]?q:-1).filter(q=>q>=0));if(A.some((L,i)=>L.some(j=>A[j].some(k=>k!==i&&L.includes(k)))))return;
 if(ids.length===4){if(A.some(L=>L.length!==2))return;let Q=[0];while(Q.length<4){let j=A[Q.at(-1)].find(x=>!Q.includes(x));if(j===undefined)break;Q.push(j)}if(Q.length!==4)return;st.sets++;for(let i=0;i<4;i++)for(let s of [1,-1])check(Array.from({length:5},(_,j)=>P[Q[(i+s*j+8)%4]]));return;}
 let ok=false;function dfs(L){if(L.length===5){ok=true;check(L.map(i=>P[i]));return}for(let j of A[L.at(-1)])if(!L.includes(j))dfs([...L,j])}for(let i=0;i<5;i++)dfs([i]);st.sets+=+ok;
 }
 function choose(L,i,k){if(L.length===k){stock(L);return}for(let j=i;j<=E.length-k+L.length;j++)choose([...L,j],j+1,k)}choose([],0,4);choose([],0,5);st.privateTypes=seeds.size;return {st,seeds:[...seeds.values()]}
}
function tailKey(z){
 let P=z.P.slice(-4),d=z.d.slice(-4),vals=[...new Set(P.flat())].sort((a,b)=>a-b),M=new Map(vals.map((v,i)=>[v,i]));return routeCanon(vals.length,P.map(e=>e.map(v=>M.get(v))),d).key
}
function tailInduction(){
 let T={n:6,P:[[0,3],[1,4],[3,5],[2,4]],d:[0,0,1,0]},next=routeExtend([T],4,false);ck(next.states.length===1&&next.stats.orientation===6&&next.stats.shortSelf===1&&next.stats.tri===4&&next.stats.self===0&&next.stats.nonselfMissing===0);
 let v=next.states[0];ck(v.key==="7:[[0,3],[1,4],[6,3],[2,4],[5,3]]"&&tailKey(v)==="6:[[0,3],[1,4],[5,3],[2,4]]");return {T:{P:T.P,d:T.d},stats:next.stats,survivor:v.key,tail:tailKey(v)}
}

function triSolveCSP(n,L){
 let K=k5Scopes(n,L.E,L.C),co=Array(L.E.length).fill(-1),ct=0;for(let i=0;i<L.E.length;i++)if(co[i]<0){let Q=[i];co[i]=ct;for(let j=0;j<Q.length;j++)for(let v of L.A[Q[j]])if(co[v]<0){co[v]=ct;Q.push(v)}ct++}
 let vars=Array.from({length:ct},()=>[]),cl=Array.from({length:ct},()=>[]),cliques=Array.from({length:ct},()=>[]),which=L.C.map(([a,b],i)=>{ck(co[a]===co[b]);vars[co[a]].push(i);return co[a]});
 for(let C of L.clauses){let c=which[C[0][0]];ck(C.every(([i,x])=>which[i]===c));cl[c].push(C)}
 for(let Q of K){let c=which[Q.vars[0]];ck(Q.vars.every(i=>which[i]===c));cliques[c].push(Q.vars)}
 let signs=Array(L.C.length).fill(-1),calls=0,maxCliques=0;
 for(let c=0;c<ct;c++){let V=vars[c],idx=new Map(V.map((v,i)=>[v,i])),C=cl[c].map(Z=>Z.map(([v,x])=>[idx.get(v),x])),Q=cliques[c].map(Z=>Z.map(v=>idx.get(v)));maxCliques=Math.max(maxCliques,Q.length);
  function dfs(i,R){calls++;let s=solve2(V.length,R);if(!s)return null;if(i===Q.length)return s;for(let P of SAFE5){let t=dfs(i+1,[...R,...Q[i].map((v,j)=>[[v,P[j]^1]])]);if(t)return t}return null}
  let s=dfs(0,C);if(!s)return {signs:null,calls,maxCliques,cliques:K.length};for(let i=0;i<V.length;i++)signs[V[i]]=s[i];
 }
 ck(signs.every(x=>x>=0)&&L.clauses.every(Z=>Z.some(([i,x])=>signs[i]!==x))&&K.every(Q=>SAFE5.some(P=>Q.vars.every((v,j)=>signs[v]===P[j]))));return {signs,calls,maxCliques,cliques:K.length};
}
function triCensus(n,KOnly=false){
 let M=greedyPrepare(n),T=setup(n,M),F=forestSetup(n,M),N=1<<T.E.length,st={n,KOnly,stocks:0,allTriangleFreeCross:0,K5Stocks:0,yes:0,no:0,priorYes:0,calls:0,maxCliques:0,actual:0,darts:0,reaches:0,hidden:0};
 let Ks=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++)for(let e=d+1;e<n;e++){let V=[a,b,c,d,e],mask=T.E.reduce((s,p,i)=>s|(p.every(x=>V.includes(x))?1<<i:0),0);Ks.push(mask)}
 for(let m=0;m<N;m++){if((m&262143)===262143)notify({m,...st});if(KOnly&&!Ks.some(k=>(m&k)===k))continue;let A=T.E.map(()=>[]);for(let c of F.C)if((m&c.need)===c.need){A[c.i].push(c.j);A[c.j].push(c.i)}
  if(A.some((L,i)=>L.some(j=>A[j].some(k=>k!==i&&L.includes(k)))))continue;st.allTriangleFreeCross++;st.stocks++;
  let P=T.E.filter((e,i)=>m>>i&1),L=localClauses(n,P),r=triSolveCSP(n,L),prior=T.prior(m);st.priorYes+=+prior;st.K5Stocks+=+!!r.cliques;st.calls+=r.calls;st.maxCliques=Math.max(st.maxCliques,r.maxCliques);
  ck(!!r.signs===prior,'exact old truth mismatch');if(!r.signs){st.no++;continue}st.yes++;ck(arbitraryReach(n,L.E,L.C,r.signs,M),'CSP found wrong reach');
  if(n===6||st.yes%47===0||r.cliques){let p=physical(n,m,M,r.signs.map(x=>x+1));ck(p.ok);st.actual++;st.darts+=p.darts;st.reaches+=p.reaches;st.hidden+=p.hidden}
 }return st
}

function solveInput(n,edges){
 ck(Number.isInteger(n)&&n>=0);let E=edges.map(e=>{ck(e.length===2&&e.every(v=>Number.isInteger(v)&&v>=0&&v<n)&&e[0]!==e[1]);return [...e].sort((a,b)=>a-b)});E.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);ck(new Set(E.map(e=>e.join(','))).size===E.length);
 let A=E.map(e=>E.map((f,j)=>cross(...e,...f)?j:-1).filter(j=>j>=0)),short=shortestCycle(A,3);
 if(short)return {status:"outside-class",shortCrossingCycle:short.map(i=>E[i])};
 let L=localClauses(n,E),r=triSolveCSP(n,L),s=r.signs;
 if(!s)return {status:"infeasible",reason:"unsatisfiable-local-2SAT-and-SAFE5-CSP",variables:L.C.length,clauses:L.clauses.length};
 if(!n)return {status:"feasible",edges:E,paid:0,witness:{matching:[],comparisons:[]}};
 let M=greedyPrepare(n),q={cliques:r.cliques,calls:r.calls,maxCliques:r.maxCliques};
 ck(arbitraryReach(n,E,L.C,s,M),'final exact reach');
 let W=E.map(()=>[]),hidden=[],matching=[],comparisons=[];
 for(let i=0;i<L.C.length;i++){let [a,b]=L.C[i],p=cp(M,...E[a],...E[b]),h=hidden.length;hidden.push({id:h,kind:"crossing",x:fmt(p.x),y:fmt(p.y),strands:[a,b],relativeSign:s[i]});matching.push(["h"+h+":0","h"+h+":1"]);W[a].push({h,p,d:0});W[b].push({h,p,d:s[i]})}
 for(let i=0;i<E.length;i++){let [a,b]=E[i],Q=W[i];if(!Q.length){let h=hidden.length,p={x:frac(M.t[a]+M.t[b],2n),y:frac(M.t[a]*M.t[a]+M.t[b]*M.t[b],2n)};hidden.push({id:h,kind:"private",x:fmt(p.x),y:fmt(p.y),strand:i});matching.push(["h"+h+":0","h"+h+":1"]);Q.push({h,p,d:0})}
  Q.sort((a,b)=>cmp(a.p.x,b.p.x));let R=[{old:a,d:0},...Q,{old:b,d:1}],name=(v,d)=>v.old!==undefined?"o"+v.old:"h"+v.h+":"+d;
  for(let j=1;j<R.length;j++)comparisons.push([name(R[j-1],R[j-1].d),name(R[j],1-R[j].d)]);
 }
 return {status:"feasible",edges:E,variables:L.C.length,clauses:L.clauses.length,repair:q,relativeSigns:s,paid:hidden.length,witness:{oldParabolaT:M.t.map(String),hidden,matching,comparisons}};
}

function triPrimeAudit(prime){
let n=10,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);let M=greedyPrepare(n),good=SAFE5,st={stocks:0,triFree:0,K5Stocks:0,assignments:0,valid:0,badAfter:0,maxAssign:0,examples:[]};
for(let mask of prime){st.stocks++;let P=E.filter((_,i)=>Math.floor(mask/2**i)%2),A=P.map(e=>P.map((f,j)=>cross(...e,...f)?j:-1).filter(j=>j>=0));if(A.some((L,i)=>L.some(j=>A[j].some(k=>k!==i&&L.includes(k)))))continue;st.triFree++;let L=localClauses(n,P),K=k5Scopes(n,P,L.C),Z=K.map(q=>q.vars);st.K5Stocks+=+!!K.length;
 let num=0,valid=0,bad=0;
 function dfs(s){let change=true;while(change){change=false;for(let c of L.clauses){if(c.some(([i,x])=>s[i]>=0&&s[i]!==x))continue;let U=c.filter(([i,x])=>s[i]<0);if(!U.length)return;if(U.length===1){let [i,x]=U[0];s[i]=x^1;change=true}}
  for(let Q of Z){let U=good.filter(a=>Q.every((v,i)=>s[v]<0||s[v]===a[i]));if(!U.length)return;for(let i=0;i<5;i++)if(s[Q[i]]<0&&U.every(a=>a[i]===U[0][i])){s[Q[i]]=U[0][i];change=true}}
 }
 let i=s.indexOf(-1);if(i<0){num++;if(arbitraryReach(n,L.E,L.C,s,M))valid++;else {bad++;if(st.examples.length<5)st.examples.push({mask,E:P,C:L.C.map(([a,b])=>[P[a],P[b]]),sign:s,K:K.map(q=>q.V)});}return}
 for(let x of [0,1]){let z=s.slice();z[i]=x;dfs(z)}
 }
 dfs(Array(L.C.length).fill(-1));ck(valid>0,'prior true prime no solution');st.assignments+=num;st.valid+=valid;st.badAfter+=bad;st.maxAssign=Math.max(st.maxAssign,num);ck(!bad,'nonexact CSP sign');
 if((st.triFree&1023)===0)notify(st);
}return st
}

let mode=process.argv[2]??'cert4',result;
if(mode==='cert3')result=threeSwitchLemma(+process.argv[3]);
else if(mode==='cert4'){let out=[];for(let n=5;n<=10;n++)out.push(fourSwitchLemma(n));let tail=tailInduction();ck(out.flatMap(x=>x.seeds).every(z=>tailKey(z)===tail.tail));result={out,tail}}
else if(mode==='census6')result=triCensus(6);
else if(mode==='census7k5')result=triCensus(7,true);
else if(mode==='census7')result=triCensus(7);
else if(mode==='prime')result=triPrimeAudit(JSON.parse(fs.readFileSync(process.argv[3],'utf8')).P);
else if(mode==='solve-json'){let q=JSON.parse(fs.readFileSync(process.argv[3],'utf8'));result=solveInput(q.n,q.edges)}
else throw Error('mode');console.log(JSON.stringify(result));
