const fs=require('fs');const notify=v=>console.error(JSON.stringify(v));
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

function cmpOrder(n,e,f,g){
 let [a,b]=e,inside=p=>a<p&&p<b,fi=f.find(inside),gi=g.find(inside);ck(fi!==undefined&&gi!==undefined);
 if(fi!==gi)return fi<gi?0:1;
 let fo=f.find(x=>!inside(x)),go=g.find(x=>!inside(x));ck(fo!==go);
 return (a-fo+n)%n<(a-go+n)%n?0:1;
}

function localSweepAudit(){
 let mat=[];function matching(L,P){if(!L.length){mat.push(P);return}for(let j=1;j<L.length;j++)matching(L.filter((_,i)=>i!==0&&i!==j),[...P,[L[0],L[j]]])}matching([0,1,2,3,4,5],[]);
 let st={matchings:mat.length,layouts:0,linearExtensions:0,events:0,failures:0,byCross:{}},records=[];
 for(let P of mat){let C=[],L=P.map(()=>[]);for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)if(cross(...P[i],...P[j])){let v=C.length;C.push([i,j]);L[i].push({v,other:j});L[j].push({v,other:i})}
  let variants=[];
  if(C.length===3){let Q=[[0,1],[0,2],[1,2]],idx=(a,b)=>C.findIndex(e=>e[0]===Math.min(a,b)&&e[1]===Math.max(a,b));let A=[[idx(0,1),idx(0,2)],[idx(0,1),idx(1,2)],[idx(0,2),idx(1,2)]];variants.push(A,A.map(a=>[...a].reverse()))}
  else {let A=L.map((Z,i)=>{if(Z.length<2)return Z.map(x=>x.v);ck(Z.length===2);let a=Z[0],b=Z[1];return cmpOrder(6,P[i],P[a.other],P[b.other])===0?[a.v,b.v]:[b.v,a.v]});variants.push(A)}
  for(let A of variants){st.layouts++;let N=6+C.length,dep=Array(N).fill(0),kind=Array(6);for(let i=0;i<3;i++){kind[P[i][0]]={i,start:true};kind[P[i][1]]={i,start:false}}
   function precede(a,b){dep[b]|=1<<a}
   for(let j=1;j<6;j++)precede(j-1,j);for(let i=0;i<3;i++){let Q=[P[i][0],...A[i].map(x=>6+x),P[i][1]];for(let j=1;j<Q.length;j++)precede(Q[j-1],Q[j])}
   let count=0;
   function dfs(mask,active,path){
    if(path.length===N){ck(!active.length);count++;st.linearExtensions++;return}
    for(let v=0;v<N;v++)if(!(mask>>v&1)&&(mask&dep[v])===dep[v]){
      let B=[...active];if(v<6){let q=kind[v];if(q.start)B.unshift(q.i);else {ck(B[0]===q.i,'local end blocked');B.shift()}}
      else{let [i,j]=C[v-6],a=B.indexOf(i),b=B.indexOf(j);ck(a>=0&&b>=0&&Math.abs(a-b)===1,'local crossing blocked');[B[a],B[b]]=[B[b],B[a]]}
      st.events++;dfs(mask|(1<<v),B,[...path,v]);
    }
   }
   dfs(0,[],[]);ck(count>0);st.byCross[C.length]=(st.byCross[C.length]||0)+count;records.push({P,C,A,count})
  }
 }
 return {st,records}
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

function forcedOddPlan(n,E,M){
 let D=E.length,H=new Set(E.map(e=>e.join(','))),has=(a,b)=>a!==b&&H.has([Math.min(a,b),Math.max(a,b)].join(',')),C=[],L=E.map(()=>[]),cm=new Map,sign=[];
 for(let i=0;i<D;i++)for(let j=i+1;j<D;j++){let [a,b]=E[i],[c,d]=E[j];if(!cross(a,b,c,d))continue;let same=has(a,d)&&has(c,b),opp=has(a,c)&&has(b,d);if(!same&&!opp)return {reason:"no-local"};ck(!(same&&opp),'K4 input');let k=C.length,p=cp(M,a,b,c,d);C.push([i,j]);sign.push(+opp);L[i].push({k,p});L[j].push({k,p});cm.set(i+','+j,k)}
 let count=Array(C.length).fill(0),tri=[];
 for(let i=0;i<D;i++)for(let j=i+1;j<D;j++){let x=cm.get(i+','+j);if(x===undefined)continue;for(let k=j+1;k<D;k++){let y=cm.get(i+','+k),z=cm.get(j+','+k);if(y===undefined||z===undefined)continue;let c=[x,y,z],odd=sign[x]^sign[y]^sign[z];for(let h of c)count[h]++;tri.push({i,j,k,c,odd})}}
 let odd=tri.filter(t=>t.odd),shared=odd.filter(t=>t.c.some(c=>count[c]>1));if(shared.length)return {reason:"outside",odd:odd.length,tris:tri.length,shared:shared.length};
 for(let Z of L)Z.sort((a,b)=>cmp(a.p.x,b.p.x));L=L.map(Z=>Z.map(z=>z.k));let flips=0;
 for(let q of odd){
  let {i,j,k,c:[x,y,z]}=q,V=[...E[i],...E[j],...E[k]].sort((a,b)=>a-b);ck(new Set(V).size===6&&E[i].join(',')===[V[0],V[3]].join(',')&&E[j].join(',')===[V[1],V[4]].join(',')&&E[k].join(',')===[V[2],V[5]].join(','));
  if(sign[x]!==0||sign[y]!==1||sign[z]!==0)return {reason:"no-odd-self",odd:odd.length,tris:tri.length};
  function oct(p){let miss=new Set((p?[[0,5],[1,2],[3,4]]:[[0,1],[2,3],[4,5]]).map(e=>e.join(',')));return V.every((a,i)=>V.slice(i+1).every((b,j)=>has(a,b)!==miss.has(i+','+(i+j+1))))}
  let l=oct(0),r=oct(1);if(!l&&!r)return {reason:"no-octa",odd:odd.length,tris:tri.length};ck(l!==r);
  let cur=+(L[i].indexOf(x)>L[i].indexOf(y)),m=+(L[j].indexOf(x)>L[j].indexOf(z)),n=+(L[k].indexOf(y)>L[k].indexOf(z));ck(cur===m&&m===n,'triangle local layout');
  if(cur!==+r){for(let [v,a,b]of [[i,x,y],[j,x,z],[k,y,z]]){let p=L[v].indexOf(a),q=L[v].indexOf(b);ck(Math.abs(p-q)===1,'odd nonempty');[L[v][p],L[v][q]]=[L[v][q],L[v][p]]}flips++}
 }
 return {reason:"candidate",E,C,L,sign,odd:odd.length,tris:tri.length,flips};
}
function rotationWitness(n,G,verifyRotation=true,details=false){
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
 let H=new Set(E.map(e=>e.join(','))),reaches=0;for(let i=0;i<n;i++){let Q=['o'+i],S=new Set(Q);for(let j=0;j<Q.length;j++)for(let v of O.get(Q[j])||[])if(!S.has(v)){S.add(v);Q.push(v)}for(let j=0;j<n;j++){let got=S.has('z'+j),want=i!==j&&H.has(key(i,j));if(got!==want)return {ok:false,a:i,b:j,got,want};reaches+=+got}}
 if(!verifyRotation)return {ok:true,hidden:h,reaches:reaches/2};
 let rot={},bd=[];
 for(let v=0;v<n;v++){let prev=N+(v+n-1)%n,next=N+v,L=oldFans[v].sort((a,b)=>((a[0]-v+n)%n)-((b[0]-v+n)%n)).map(x=>port(x[1],v));rot['o'+v]=['o'+prev,'o'+next,...L];rot['o'+next]=['o'+v,'o'+((v+1)%n)];bd.push('o'+v,'o'+next)}
 for(let v=n;v<N;v++){let L=arms.get(v).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);ck(new Set(L).size===L.length);let i=L.findIndex((w,j)=>s(v,w)===0&&s(v,L[(j+L.length-1)%L.length])===1);ck(i>=0);let B=L.slice(i).concat(L.slice(0,i)),X=B.filter(w=>s(v,w)===0),Y=B.filter(w=>s(v,w)===1);ck(X.length&&Y.length&&B.join()===X.concat(Y).join(),'noncontiguous');
  rot['h'+v+':0']=X.map(w=>port(w,v)).concat('h'+v+':1');rot['h'+v+':1']=Y.map(w=>port(w,v)).concat('h'+v+':0');pairs.push(['h'+v+':0','h'+v+':1'])
 }
 let seen=new Set,F=[],darts=0;for(let v of Object.keys(rot))for(let w of rot[v]){ck(rot[w].includes(v));darts++;let k=v+'>'+w;if(seen.has(k))continue;let a=v,b=w,Z=[];do{let j=a+'>'+b;ck(!seen.has(j));seen.add(j);Z.push(a);let L=rot[b],c=L[(L.indexOf(a)+1)%L.length];a=b;b=c}while(a+'>'+b!==k);F.push(Z)}
 ck(darts===2*(D.length+h+bd.length)&&Object.keys(rot).length-darts/2+F.length===2,'abstract flipped Euler');ck(F.some(Z=>Z.length===bd.length&&Z.every(v=>bd.includes(v))),'fixed outer');
 return {ok:true,hidden:h,reaches:reaches/2,darts,...(details?{comparisons:D,matching:pairs,rotation:rot}:{})}
}

function eventSMT(n,edges){
 let E=edges.map(e=>{ck(e.length===2&&e.every(v=>Number.isInteger(v)&&v>=0&&v<n)&&e[0]!==e[1]);return [...e].sort((a,b)=>a-b)}).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 ck(Number.isInteger(n)&&n>=0&&new Set(E.map(e=>e.join(','))).size===E.length);
 let split=splitOldPorts(n,E),S=eventSystem(split.P),{N,C,L,tri,fixed}=S,V=N+C.length,litCount=2*n+2*C.length,H=new Set(E.map(e=>e.join(','))),rows=["(set-logic QF_LIA)"],assertions=0,shortcutGuards=0,reachAssertions=0;
 const assert=f=>{rows.push("(assert "+f+")");assertions++},rank=i=>"r"+i,sign=i=>"s"+i,ch=i=>"t"+i,R=(a,l)=>"R_"+a+"_"+l,less=(a,b)=>"(< "+rank(a)+" "+rank(b)+")";
 for(let i=0;i<V;i++){rows.push("(declare-const "+rank(i)+" Int)");assert("(and (<= 0 "+rank(i)+") (< "+rank(i)+" "+V+"))")}
 for(let i=0;i<C.length;i++)rows.push("(declare-const "+sign(i)+" Bool)");
 for(let i=0;i<tri.length;i++)rows.push("(declare-const "+ch(i)+" Bool)");
 for(let [a,b]of fixed)assert(less(a,b));
 for(let i=0;i<tri.length;i++){let [x,y,z]=tri[i].events.map(v=>N+v);assert("(=> (not "+ch(i)+") (and "+less(x,y)+" "+less(y,z)+"))");assert("(=> "+ch(i)+" (and "+less(z,y)+" "+less(y,x)+"))")}
 for(let a=0;a<n;a++)for(let l=0;l<litCount;l++)rows.push("(declare-const "+R(a,l)+" Bool)");
 for(let a=0;a<n;a++){assert(R(a,2*a));for(let b=0;b<n;b++)if(a===b||!H.has([Math.min(a,b),Math.max(a,b)].join(',')))assert("(not "+R(a,2*b+1)+")")}
 function imply(u,v,guards){shortcutGuards++;for(let a=0;a<n;a++){assert("(=> (and "+[...guards,R(a,u)].join(" ")+") "+R(a,v)+")");reachAssertions++}}
 for(let i=0;i<E.length;i++){
  let [a,b]=E[i],[p,q]=S.P[i],W=[{ev:p,opts:[{l:2*a,g:[]}]},{ev:q,opts:[{l:2*b+1,g:[]}]}];
  for(let {k} of L[i]){let base=2*n+2*k;W.push({ev:N+k,opts:C[k][0]===i?[{l:base,g:[]}]:[{l:base,g:["(not "+sign(k)+")"]},{l:base+1,g:[sign(k)]}]})}
  for(let x=0;x<W.length;x++)for(let y=x+1;y<W.length;y++)for(let dir of [0,1]){
   let [u,v]=dir?[W[y],W[x]]:[W[x],W[y]];
   for(let a of u.opts)for(let b of v.opts){let g=[less(u.ev,v.ev),...a.g,...b.g];imply(a.l,b.l,g);imply(b.l^1,a.l^1,g)}
  }
 }
 rows.push("(check-sat)","(get-model)");let text=rows.join("\n")+"\n";return {text,meta:{old:n,demands:E.length,ports:N,crossings:C.length,triangles:tri.length,events:V,literals:litCount,rankVars:V,signVars:C.length,chiralityVars:tri.length,reachVars:n*litCount,assertions,shortcutGuards,reachAssertions,bytes:text.length},E,S,split};
}
function modelWitness(n,E,bits,signs){
 E=E.map(e=>[...e].sort((a,b)=>a-b)).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let split=splitOldPorts(n,E),S=eventSystem(split.P),q=eventPlan(S,bits);
 ck(signs.length===S.C.length&&signs.every(x=>x===0||x===1));if(!q.ok)return {status:"unrealizable-chirality",cycle:q.cycle};
 let actual=rotationWitness(n,{E,C:S.C,L:q.paths,sign:signs},true,true);
 if(!actual.ok)return {status:"wrong-old-reach",...actual};return {status:"feasible",old:n,edges:E,paid:actual.hidden,reaches:actual.reaches,darts:actual.darts,ports:split.portOld,events:{N:S.N,C:S.C,triangles:S.tri},bits,signs,sweep:q.sweep,strandCrossingOrder:q.paths,physical:{comparisons:actual.comparisons,matching:actual.matching,rotation:actual.rotation}}
}

function evaluateSMT(text,vals){let count=0,falseCount=0,first=[];for(let row of text.split("\n")){if(!row.startsWith("(assert "))continue;let L=row.match(/[()]|[^\s()]+/g),p=2;function f(){let x=L[p++];if(x!=="("){if(x==="true")return true;if(x==="false")return false;if(/^\d+$/.test(x))return +x;ck(Object.prototype.hasOwnProperty.call(vals,x),'missing value '+x);return vals[x]}
 let op=L[p++],A=[];while(L[p]!==")")A.push(f());p++;if(op==="and")return A.every(Boolean);if(op==="or")return A.some(Boolean);if(op==="not")return !A[0];if(op==="=>")return !A[0]||A[1];if(op==="<")return A[0]<A[1];if(op==="<=")return A[0]<=A[1];throw Error(op)
 }let good=f();ck(p===L.length-1&&L[p]===")");count++;if(!good){falseCount++;if(first.length<5)first.push(row)}}
 return {count,falseCount,first}
}
function explicitSMTModel(n,E,bits,signs){
 let f=eventSMT(n,E),q=eventPlan(f.S,bits);if(!q.ok)return {status:"no-order",cycle:q.cycle};
 let {S}=f,vals={};for(let i=0;i<q.order.length;i++)vals["r"+q.order[i]]=i;for(let i=0;i<bits.length;i++)vals["t"+i]=!!bits[i];for(let i=0;i<signs.length;i++)vals["s"+i]=!!signs[i];
 let O=Array.from({length:2*n+2*S.C.length},()=>[]);function arc(a,b){O[a].push(b);O[b^1].push(a^1)}
 for(let i=0;i<f.E.length;i++){let [a,b]=f.E[i],P=[2*a,...q.paths[i].map(k=>2*n+2*k+(S.C[k][0]===i?0:signs[k])),2*b+1];for(let j=1;j<P.length;j++)arc(P[j-1],P[j])}
 let H=new Set(f.E.map(e=>e.join(','))),forbidden=[];
 for(let a=0;a<n;a++){let Q=[2*a],R=new Set(Q);for(let j=0;j<Q.length;j++)for(let v of O[Q[j]])if(!R.has(v)){R.add(v);Q.push(v)}for(let v=0;v<O.length;v++)vals["R_"+a+"_"+v]=R.has(v);for(let b=0;b<n;b++)if((a===b||!H.has([Math.min(a,b),Math.max(a,b)].join(',')))&&R.has(2*b+1))forbidden.push("R_"+a+"_"+(2*b+1))}
 let original=evaluateSMT(f.text,vals),forced=null;if(forbidden.length){let w={...vals};for(let a of forbidden)w[a]=false;forced=evaluateSMT(f.text,w);ck(original.falseCount>0&&forced.falseCount>0)}else ck(original.falseCount===0);
 return {status:forbidden.length?'wrong-reach':'valid-model',meta:f.meta,forbidden,original,forced};
}
function smtControls(){
 let n=6,m=28623,M=greedyPrepare(n),E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);E=E.filter((_,i)=>m>>i&1);let G=forcedOddPlan(n,E,M),S=eventSystem(splitOldPorts(n,E).P),bit=S.tri.map(t=>+(G.L[t.wires[0]].indexOf(t.events[0])>G.L[t.wires[0]].indexOf(t.events[1])));
 let good=explicitSMTModel(n,E,bit,G.sign),bad=explicitSMTModel(n,E,bit.map(x=>x^1),G.sign);ck(good.status==='valid-model'&&bad.status==='wrong-reach');
 let K5=[];for(let a=0;a<5;a++)for(let b=a+1;b<5;b++)K5.push([a,b]);let ok5=explicitSMTModel(5,K5,[],[0,0,0,0,0]),bad5=explicitSMTModel(5,K5,[],[0,1,0,1,0]);ck(ok5.status==='valid-model'&&bad5.status==='wrong-reach');return {good,bad,ok5,bad5}
}

function generalAudit(n){let M=greedyPrepare(n),T=setup(n,M),N=1<<T.E.length,st={n,all:N,localNo:0,chiralTests:0,validLayouts:0,signNodes:0,assignments:0,yes:0,no:0,actual:0,darts:0,reaches:0,hidden:0,maxTriangles:0,maxNodes:0,alternate:0};
 for(let m=0;m<N;m++){let E=T.E.filter((e,i)=>m>>i&1),H=new Set(E.map(e=>e.join(','))),has=(a,b)=>a!==b&&H.has([Math.min(a,b),Math.max(a,b)].join(',')),B=splitOldPorts(n,E),S=eventSystem(B.P);st.maxTriangles=Math.max(st.maxTriangles,S.tri.length);
  let domains=S.C.map(([i,j])=>{let [a,b]=E[i],[c,d]=E[j];return +(has(a,d)&&has(c,b))+2*+(has(a,c)&&has(b,d))});
  if(domains.some(x=>x===0)){st.localNo++;ck(!T.prior(m));st.no++;continue}
  let yes=false;
  for(let z=0;z<1<<S.tri.length;z++){let bits=S.tri.map((_,i)=>z>>i&1),q=eventPlan(S,bits);st.chiralTests++;if(!q.ok)continue;st.validLayouts++;
   let clauses=[];for(let f=0;f<E.length;f++){let L=q.paths[f];for(let x=0;x<L.length;x++)for(let y=x+1;y<L.length;y++){let u=L[x],v=L[y],e=S.C[u][0]===f?S.C[u][1]:S.C[u][0],g=S.C[v][0]===f?S.C[v][1]:S.C[v][0];for(let a of [0,1])for(let b of [0,1])if(!has(E[e][a],E[g][b]))clauses.push([[u,a],[v,b^1]])}}
   let nodes=0,ans=null;
   function dfs(D){nodes++;let change=true;while(change){change=false;for(let C of clauses){if(C.some(([i,x])=>D[i]!==3&&D[i]!==1<<x))continue;let U=C.filter(([i,x])=>D[i]===3);if(!U.length)return false;if(U.length===1){let [i,x]=U[0];D[i]=1<<(x^1);change=true}}}
    let i=D.indexOf(3);if(i<0){st.assignments++;let signs=D.map(x=>x===2?1:0),r=rotationWitness(n,{E,C:S.C,L:q.paths,sign:signs});if(r.ok){ans=r;return true}return false}
    for(let d of [1,2]){let V=[...D];V[i]=d;if(dfs(V))return true}return false
   }
   if(dfs(domains.slice())){yes=true;st.actual++;st.darts+=ans.darts;st.reaches+=ans.reaches;st.hidden+=ans.hidden;st.alternate+=+(z>0)}
   st.signNodes+=nodes;st.maxNodes=Math.max(st.maxNodes,nodes);if(yes)break;
  }
  ck(yes===T.prior(m),'event general old classification mismatch');st.yes+=+yes;st.no+=+!yes;
 }return st}
function splitAudit(prime){
 let n=10,E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);let M=greedyPrepare(n),st={stocks:0,splitPorts:0,crossings:0,triangles:0,sweepEvents:0,actual:0,darts:0,reaches:0,hidden:0,maxPorts:0,maxCrossings:0};
 for(let j=0;j<prime.length;j+=211){let mask=prime[j],P=E.filter((_,i)=>Math.floor(mask/2**i)%2),B=splitOldPorts(n,P),S=eventSystem(B.P),C=[];for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)if(cross(...P[i],...P[j]))C.push([i,j]);ck(JSON.stringify(C)===JSON.stringify(S.C));
  let paths=P.map(()=>[]);for(let i=0;i<C.length;i++){let [a,b]=C[i],p=cp(M,...P[a],...P[b]);paths[a].push({i,p});paths[b].push({i,p})}paths=paths.map(L=>L.sort((a,b)=>cmp(a.p.x,b.p.x)).map(x=>x.i));let bits=S.tri.map(t=>+(paths[t.wires[0]].indexOf(t.events[0])>paths[t.wires[0]].indexOf(t.events[1]))),q=eventPlan(S,bits);ck(q.ok&&JSON.stringify(q.paths)===JSON.stringify(paths));
  st.stocks++;st.splitPorts+=S.N;st.crossings+=C.length;st.triangles+=bits.length;st.sweepEvents+=q.sweep.length;st.maxPorts=Math.max(st.maxPorts,S.N);st.maxCrossings=Math.max(st.maxCrossings,C.length);
  let g=analyze(n,mask,M);if(g.ok){let r=rotationWitness(n,{E:P,C,L:q.paths,sign:g.solution.map(x=>x-1)});ck(r.ok);st.actual++;st.darts+=r.darts;st.reaches+=r.reaches;st.hidden+=r.hidden}
 }return st
}

let mode=process.argv[2]??'layout',result;if(mode==='local')result=localSweepAudit();else if(mode==='layout')result=[2,3,4,5].map(layoutAudit);else if(mode==='split')result=splitAudit(JSON.parse(fs.readFileSync(process.argv[3],'utf8')).P);else if(mode==='general5')result=generalAudit(5);else if(mode==='general6')result=generalAudit(6);else if(mode==='smt-controls')result=smtControls();else if(mode==='export'){let q=JSON.parse(fs.readFileSync(process.argv[3],'utf8')),x=eventSMT(q.n,q.edges);console.error(JSON.stringify(x.meta));process.stdout.write(x.text)}else if(mode==='geometry'||mode==='order'){let q=JSON.parse(fs.readFileSync(process.argv[3],'utf8')),x=eventSMT(q.n,q.edges),S=x.S;result={edges:x.E,portOld:x.split.portOld,crossings:S.C,fixed:S.fixed,triangles:S.tri,...(mode==='order'?{plan:eventPlan(S,q.bits)}:{})}}else if(mode==='witness'){let q=JSON.parse(fs.readFileSync(process.argv[3],'utf8'));result=modelWitness(q.n,q.edges,q.bits,q.signs)}else throw Error('mode');if(result!==undefined)console.log(JSON.stringify(result));
