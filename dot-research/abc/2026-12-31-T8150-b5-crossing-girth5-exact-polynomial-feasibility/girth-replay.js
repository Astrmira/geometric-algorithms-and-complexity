const fs=require('fs'),crypto=require('crypto'),notify=v=>console.error(JSON.stringify(v));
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
function localTriangle(){
 let pairs=[[0,1],[0,2],[1,2]],P=[[0,3],[1,4],[2,5]],L=[[1,2],[0,2],[0,1]],R=L.map(a=>[...a].reverse()),output=[];
 function reach(ord,S){
  let Out=Array.from({length:18},()=>[]);const id=(e,j,d)=>{let h=pairs.findIndex(z=>z.includes(e)&&z.includes(j));return 12+2*h+(d^(pairs[h][1]===e?S[h]:0))};
  for(let e=0;e<3;e++){let [a,b]=P[e],L=ord[e];for(let d of [0,1]){let Z=d?[b,...[...L].reverse().map(j=>id(e,j,1)),a+6]:[a,...L.map(j=>id(e,j,0)),b+6];for(let i=1;i<Z.length;i++)Out[Z[i-1]].push(Z[i])}}
  let H=[];for(let a=0;a<6;a++){let Q=[a],seen=new Set(Q);for(let i=0;i<Q.length;i++)for(let v of Out[Q[i]])if(!seen.has(v)){seen.add(v);Q.push(v)}for(let b=a;b<6;b++)if(seen.has(b+6))H.push([a,b])}
  let self=H.filter(([a,b])=>a===b),missing=[];for(let a=0;a<6;a++)for(let b=a+1;b<6;b++)if(!H.some(([u,v])=>u===a&&v===b))missing.push([a,b]);
  return {H,self,missing}
 }
 for(let s=0;s<8;s++){let S=[s&1,s>>1&1,s>>2&1],a=reach(L,S),b=reach(R,S),par=S[0]^S[1]^S[2];if(!par){ck(JSON.stringify(a.H)===JSON.stringify(b.H)&&a.H.length===9&&!a.self.length,'balanced')}else if(s===2){for(let t of [a,b])ck(t.H.length===12&&!t.self.length&&t.missing.length===3&&new Set(t.missing.flat()).size===6,'octa');ck(JSON.stringify(a.missing)!==JSON.stringify(b.missing))}else ck(a.self.length>0&&b.self.length>0,'odd self');output.push({S,par,a,b})}
 return output;
}
function exhaustive(n){
 let M=prepare(n),T=setup(n,M),N=1<<T.E.length,st={n,all:N,K4Free:0,triangleFree:0,noOcta:0,priorPass:0,local:0,odd:0,reach:0,pass:0,actual:0,darts:0,demands:0,hidden:0,excludedOcta:0,octaPriorYes:0,octaFixedYes:0,octaFixedNo:0,octaFixedNoExamples:[]},examples=[];
 for(let m=0;m<N;m++){
  if(T.K.some(x=>(m&x)===x))continue;st.K4Free++;let tri=!T.tr.some(x=>(m&x)===x);st.triangleFree+=+tri;
  if(T.oct.some(x=>(m&x)===x)){st.excludedOcta++;if(T.prior(m)){st.octaPriorYes++;let r=T.test(m,false);if(r.reason==='pass')st.octaFixedYes++;else{st.octaFixedNo++;if(st.octaFixedNoExamples.length<10)st.octaFixedNoExamples.push(m)}}continue}
  st.noOcta++;let prior=T.prior(m);st.priorPass+=+prior;let r=T.test(m);st[r.reason]++;ck(prior===(r.reason==='pass'),'prior exact n≤7 mismatch');
  if(r.reason==='pass'&&(n<=6||st.pass%79===0)){let real=physical(n,m,M,r.sol);ck(real.ok);st.actual++;st.darts+=real.darts;st.demands+=real.reaches;st.hidden+=real.hidden;}
 }
 return st;
}

function forestSetup(n,M){
 let E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);let idx=new Map(E.map((e,i)=>[e.join(','),i])),bit=(a,b)=>1<<idx.get([Math.min(a,b),Math.max(a,b)].join(',')),C=[],L=E.map(()=>[]);
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){let [a,b]=E[i],[c,d]=E[j];if(!cross(a,b,c,d))continue;let v=C.length,p=cp(M,a,b,c,d);C.push({i,j,need:(1<<i)|(1<<j),p});L[i].push({v,d:0,p});L[j].push({v,d:1,p})}
 for(let Z of L)Z.sort((a,b)=>cmp(a.p.x,b.p.x));return {E,C,L,bit,n};
}
function forestClauses(T,m){
 let {E,C,L,bit,n}=T,P=E.map((v,i)=>i).filter(i=>m>>i&1),X=C.map((c,i)=>i).filter(i=>(m&C[i].need)===C[i].need),id=new Map(X.map((c,i)=>[c,i])),A=E.map(()=>[]);
 for(let c of X){let {i,j}=C[c];A[i].push([j,c]);A[j].push([i,c])}
 let seen=new Set,comps=[];for(let i of P)if(!seen.has(i)){let Q=[i],seen2=new Set(Q),deg=0;for(let j=0;j<Q.length;j++){let a=Q[j];seen.add(a);deg+=A[a].length;for(let [b]of A[a])if(!seen2.has(b)){seen2.add(b);Q.push(b)}}if(deg!==2*(Q.length-1))return null;comps.push(Q)}
 let clauses=[],maxLen=0;
 const order=(e,c,d)=>L[e].findIndex(z=>z.v===c)<L[e].findIndex(z=>z.v===d)?0:1;
 for(let Q of comps)for(let s of Q){
  let P=[s],par=new Map([[s,[-1,-1]]]);for(let j=0;j<P.length;j++){let a=P[j];for(let [b,c]of A[a])if(!par.has(b)){par.set(b,[a,c]);P.push(b)}}
  for(let t of P)if(t>s){let path=[],edges=[];for(let u=t;u!==s;){path.push(u);let [a,c]=par.get(u);edges.push(c);u=a}path.push(s);path.reverse();edges.reverse();let k=edges.length;
   for(let a of [0,1])for(let b of [0,1]){let u=E[s][a],v=E[t][b];if(u!==v&&(m&bit(u,v)))continue;let D=[a];for(let i=1;i<k;i++)D.push(order(path[i],edges[i-1],edges[i]));D.push(b^1);let one=0,zero=0,pattern=[];for(let i=0;i<k;i++){let x=D[i]^D[i+1],j=id.get(edges[i]);pattern.push([j,x]);if(x)one|=1<<j;else zero|=1<<j}clauses.push({one,zero,k,pattern});maxLen=Math.max(maxLen,k)}
  }
 }
 return {P,X,id,A,comps,clauses,maxLen};
}
function forestReach(T,m,F,s){
 let {E,C,L,n,bit}=T,{P,X,id}=F,O=Array.from({length:2*n+2*X.length},()=>[]);const v=(q,d)=>2*n+2*id.get(q.v)+(d^(q.d?(s>>id.get(q.v)&1):0));
 for(let i of P){let [a,b]=E[i],Z=L[i].filter(q=>id.has(q.v)),F=[a,...Z.map(q=>v(q,0)),b+n],R=[b,...[...Z].reverse().map(q=>v(q,1)),a+n];for(let W of [F,R])for(let j=1;j<W.length;j++)O[W[j-1]].push(W[j])}
 for(let a=0;a<n;a++){let Q=[a],S=new Uint8Array(O.length);S[a]=1;for(let j=0;j<Q.length;j++)for(let b of O[Q[j]])if(!S[b]){S[b]=1;Q.push(b)}for(let b=0;b<n;b++)if(Boolean(S[b+n])!==(a!==b&&!!(m&bit(a,b))))return false}
 return true;
}
function forestAudit(n){
 let M=greedyPrepare(n),T=forestSetup(n,M),N=1<<T.E.length,st={n,all:N,forest:0,assignments:0,pass:0,positive:0,clauses:0,maxCross:0,maxLen:0,localOnly:0,longCounter:0,examples:[],pathComponents:0,starComponents:0};
 for(let m=0;m<N;m++){let F=forestClauses(T,m);if(!F)continue;st.forest++;st.clauses+=F.clauses.length;st.maxCross=Math.max(st.maxCross,F.X.length);st.maxLen=Math.max(st.maxLen,F.maxLen);let yes=false;
  st.pathComponents+=F.comps.filter(Q=>Q.every(i=>F.A[i].length<=2)).length;st.starComponents+=F.comps.filter(Q=>Q.some(i=>F.A[i].length===Q.length-1)).length;
  for(let s=0;s<1<<F.X.length;s++){st.assignments++;let c=F.clauses.filter(q=>(s&q.one)===q.one&&!(s&q.zero)),ok=!c.length,actual=forestReach(T,m,F,s);ck(ok===actual,'forest route-clause');if(ok){st.pass++;yes=true}if(!c.some(q=>q.k<=2)){st.localOnly++;if(!ok){st.longCounter++;if(st.examples.length<5)st.examples.push({m,s,C:F.X.length,violations:c.map(q=>q.k)})}}
  }
  st.positive+=+yes;
 }
 return st;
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
function finiteP4(n){
 let E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);let M=greedyPrepare(n),cert=[],st={n,choices:0,orient:0,girth:{},orderCrosschecks:0};
 const cr=(e,f)=>cross(...e,...f);
 for(let a=0;a<E.length;a++)for(let b=a+1;b<E.length;b++)for(let c=b+1;c<E.length;c++)for(let d=c+1;d<E.length;d++){
  let P0=[E[a],E[b],E[c],E[d]];if(new Set(P0.flat()).size!==n)continue;let A=P0.map(e=>P0.map((f,j)=>cr(e,f)?j:-1).filter(j=>j>=0));if(A.map(x=>x.length).sort().join()!=="1,1,2,2")continue;
  let Q=[A.findIndex(x=>x.length===1)];while(Q.length<4){let j=A[Q.at(-1)].find(x=>!Q.includes(x));if(j===undefined)break;Q.push(j)}if(Q.length!==4)continue;st.choices++;let P=Q.map(i=>P0[i]);
  for(let x of [0,1])for(let y of [0,1]){
   let d=[x];for(let i=1;i<=2;i++){let k=cmpOrder(n,P[i],P[i-1],P[i+1]),a=cp(M,...P[i-1],...P[i]),b=cp(M,...P[i],...P[i+1]);ck(k===(cmp(a.x,b.x)<0?0:1));st.orderCrosschecks++;d.push(k)}d.push(y);
   let X=P.map((p,i)=>p[d[i]]),Y=P.map((p,i)=>p[d[i]^1]),H=[],S=new Set;
   for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i===j||Math.abs(i-j)===1||j-i===2){ck(X[i]!==Y[j]);let z=[X[i],Y[j]].sort((a,b)=>a-b),k=z.join();if(!S.has(k)){S.add(k);H.push(z)}}
   let A=H.map(e=>H.map((f,j)=>cr(e,f)?j:-1).filter(j=>j>=0)),C=shortestCycle(A,5);ck(C&&C.length>=3&&C.length<=5&&new Set(C).size===C.length);
   ck(C.every((j,i)=>A[j].includes(C[(i+1)%C.length])));
   st.orient++;st.girth[C.length]=(st.girth[C.length]||0)+1;cert.push({P,d,C:C.map(i=>H[i])});
  }
 }
 return {st,cert}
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
function finiteLong(n){
 let E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);const cr=(e,f)=>cross(...e,...f),EC=E.map(e=>E.map(f=>+cr(e,f)));
 let st={n,P5:0,C5:0,fourSwitch:{orient:0,shortSelf:0,shortCycle:0,cycleSurvives:0,pathSurvives:0,targetAllowed:0},selfFive:{orient:0,shortSelf:0,shortCycle:0,survive:0}},survivors=[],rejections=[];
 function assess(P,d,maxShort,mode,type){
  let s=st[mode],q=requiredClosure(P,d,maxShort);s.orient++;
  if(q.self.length){s.shortSelf++;rejections.push({mode,P,d,self:q.self[0]});return}
  let A=q.H.map(e=>q.H.map((f,j)=>cr(e,f)?j:-1).filter(j=>j>=0)),C=shortestCycle(A,4);
  if(C){s.shortCycle++;ck(C.every((j,i)=>A[j].includes(C[(i+1)%C.length])));rejections.push({mode,P,d,cycle:C.map(i=>q.H[i])});return}
  if(mode==='selfFive'){s.survive++;throw Error('self five survivor')}
  if(type==='P5'){s.pathSurvives++;throw Error('path five survivor')}
  s.cycleSurvives++;let a=q.X[0],b=q.Y.at(-1),k=[a,b].sort((x,y)=>x-y).join(',');ck(a!==b&&q.S.has(k),'missing 4 switch');s.targetAllowed++;survivors.push({P,d,target:k});
 }
 function stock(ids){
  let P0=ids.map(i=>E[i]);if(new Set(P0.flat()).size!==n)return;let A=ids.map((i,p)=>ids.map((j,q)=>EC[i][j]?q:-1).filter(q=>q>=0)),deg=A.map(x=>x.length).sort().join();
  if(deg!=="1,1,2,2,2"&&deg!=="2,2,2,2,2")return;let type=deg==="1,1,2,2,2"?"P5":"C5",Q=[type==="P5"?A.findIndex(x=>x.length===1):0];
  while(Q.length<5){let j=A[Q.at(-1)].find(x=>!Q.includes(x));if(j===undefined)break;Q.push(j)}if(Q.length!==5)return;st[type]++;
  let Qs=type==="P5"?[Q,[...Q].reverse()]:Q.flatMap((_,i)=>[Array.from({length:5},(_,j)=>Q[(i+j)%5]),Array.from({length:5},(_,j)=>Q[(i-j+5)%5])]);
  for(let W of Qs){let P=W.map(i=>P0[i]);for(let x of [0,1])for(let y of [0,1]){let d=[x];for(let i=1;i<=3;i++)d.push(cmpOrder(n,P[i],P[i-1],P[i+1]));d.push(y);assess(P,d,3,'fourSwitch',type)}
   if(type==='C5')for(let x of [0,1]){let Z=[...P,P[0]],d=[x];for(let i=1;i<=4;i++)d.push(cmpOrder(n,Z[i],Z[i-1],Z[i+1]));d.push(x^1);assess(Z,d,4,'selfFive',type)}
  }
 }
 function choose(L,i){if(L.length===5){stock(L);return}for(let j=i;j<=E.length-5+L.length;j++)choose([...L,j],j+1)}choose([],0);
 return {st,survivors,rejections};
}
function finiteP4Girth5(){
 let R=Array.from({length:4},(_,i)=>finiteP4(i+5)),st={survive:0,targetAllowed:0,selfK5:0,missing:0,allCycleSharesFour:0};
 for(let r of R)for(let c of r.cert)if(c.C.length===5){st.survive++;let q=requiredClosure(c.P,c.d,2),a=q.X[0],b=q.Y.at(-1);if(a===b){ck(new Set(c.P.flat()).size===5&&q.S.size===10,'self not K5');st.selfK5++;}else{ck(q.S.has([a,b].sort((x,y)=>x-y).join(',')),'3 switch missing');st.targetAllowed++}let P=new Set(c.P.map(e=>e.join(',')));ck(c.C.filter(e=>P.has(e.join(','))).length===4);st.allCycleSharesFour++;}
 return {stocks:R,st};
}
function checkK5Relation(){let n=5,E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);let L=localClauses(n,E),M=greedyPrepare(n),yes=[],no=[];
 for(let m=0;m<1<<L.C.length;m++){let s=L.C.map((z,i)=>m>>i&1);if(!L.clauses.every(C=>C.some(([i,x])=>s[i]!==x)))continue;(arbitraryReach(n,L.E,L.C,s,M)?yes:no).push(s.join(''))}ck(yes.includes("00000")&&yes.includes("11110")&&yes.includes("00011")&&no.includes("00010"));return {crossings:L.C.map(([i,j])=>[E[i],E[j]]),clauses:L.clauses.length,yes,no};
}

function census(n){
 let M=greedyPrepare(n),T=setup(n,M),F=forestSetup(n,M),N=1<<T.E.length,st={n,all:N,girth6:0,forest:0,nonforest6:0,localYes:0,localNo:0,priorYes:0,actual:0,darts:0,reaches:0,hidden:0,girth5:0,girth5LocalYes:0,girth5ActualNo:0,girth5PriorNo:0,examples:[]};
 for(let m=0;m<N;m++){if((m&262143)===262143)notify({m,...st});let P=T.E.filter((e,i)=>m>>i&1),A=T.E.map(()=>[]),uf=T.E.map((e,i)=>i),cycle=false,root=i=>{while(uf[i]!==i)i=uf[i];return i};for(let c of F.C)if((m&c.need)===c.need){A[c.i].push(c.j);A[c.j].push(c.i);let a=root(c.i),b=root(c.j);if(a===b)cycle=true;else uf[a]=b}
  let girth=6;if(cycle){let C=shortestCycle(A,5);if(C&&C.length<5)continue;if(C)girth=5;}
  if(girth===5){st.girth5++;let L=localClauses(n,P),s=solve2(L.C.length,L.clauses);if(s){st.girth5LocalYes++;if(!arbitraryReach(n,L.E,L.C,s,M)){st.girth5ActualNo++;if(!T.prior(m))st.girth5PriorNo++;if(st.examples.length<6)st.examples.push({m,s,prior:T.prior(m),E:P})}}continue}
  st.girth6++;st.forest+=+!cycle;st.nonforest6+=+cycle;let L=localClauses(n,P),s=solve2(L.C.length,L.clauses),prior=T.prior(m);st.priorYes+=+prior;ck(!!s===prior,'girth6 prior mismatch');if(!s){st.localNo++;continue}st.localYes++;ck(arbitraryReach(n,L.E,L.C,s,M),'girth6 forbidden reach');
  if(n===6||st.localYes%101===0){let r=physical(n,m,M,s.map(x=>x+1));ck(r.ok);st.actual++;st.darts+=r.darts;st.reaches+=r.reaches;st.hidden+=r.hidden}
 }
 return st;
}

function repairK5(n,E,C,s){
 let H=new Set(E.map(e=>e.join(','))),K=[],marked=new Set;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++)for(let e=d+1;e<n;e++){let Q=[a,b,c,d,e];if(Q.every((u,i)=>Q.slice(i+1).every(v=>H.has(u+','+v))))K.push(new Set(Q));}
 let count=0;for(let i=0;i<C.length;i++){let [a,b]=C[i];if(K.some(S=>[...E[a],...E[b]].every(v=>S.has(v)))){marked.add(a);marked.add(b);count+=s[i];s[i]=0}}
 // Validate isolation for marked components (any other crossing from a marked strand lies among clique diagonals).
 for(let [a,b]of C)ck(marked.has(a)===marked.has(b),'pentagram not isolated');
 return {cliques:K.length,count};
}
function checkGirth5(n){
 let M=greedyPrepare(n),T=setup(n,M),F=forestSetup(n,M),N=1<<T.E.length,st={n,all:N,girth5:0,priorYes:0,localYes:0,wrongBefore:0,repaired:0,cliqueStocks:0,cliques:0,changedSigns:0,actual:0,darts:0,reaches:0,hidden:0};
 for(let m=0;m<N;m++){if((m&262143)===262143)notify({m,...st});let P=T.E.filter((e,i)=>m>>i&1),A=T.E.map(()=>[]),uf=T.E.map((e,i)=>i),cycle=false,root=i=>{while(uf[i]!==i)i=uf[i];return i};for(let c of F.C)if((m&c.need)===c.need){A[c.i].push(c.j);A[c.j].push(c.i);let a=root(c.i),b=root(c.j);if(a===b)cycle=true;else uf[a]=b}if(!cycle)continue;let C=shortestCycle(A,5);if(!C||C.length!==5)continue;st.girth5++;
  let L=localClauses(n,P),s=solve2(L.C.length,L.clauses),prior=T.prior(m);ck(!!s===prior,'girth5 old prior');st.priorYes+=+prior;if(!s)continue;st.localYes++;
  let before=arbitraryReach(n,L.E,L.C,s,M);st.wrongBefore+=+!before;let q=repairK5(n,L.E,L.C,s);st.cliqueStocks+=+(q.cliques>0);st.cliques+=q.cliques;st.changedSigns+=q.count;ck(arbitraryReach(n,L.E,L.C,s,M),'repair failed');st.repaired+=+!before;
  if(n===6||st.localYes%17===0||!before){let r=physical(n,m,M,s.map(x=>x+1));ck(r.ok);st.actual++;st.darts+=r.darts;st.reaches+=r.reaches;st.hidden+=r.hidden}
 }
 return st
}

function solveInput(n,edges){
 ck(Number.isInteger(n)&&n>=0);let E=edges.map(e=>{ck(e.length===2&&e.every(v=>Number.isInteger(v)&&v>=0&&v<n)&&e[0]!==e[1]);return [...e].sort((a,b)=>a-b)});E.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);ck(new Set(E.map(e=>e.join(','))).size===E.length);
 let A=E.map(e=>E.map((f,j)=>cross(...e,...f)?j:-1).filter(j=>j>=0)),short=shortestCycle(A,4);
 if(short)return {status:"outside-class",shortCrossingCycle:short.map(i=>E[i])};
 let L=localClauses(n,E),s=solve2(L.C.length,L.clauses);
 if(!s)return {status:"infeasible",reason:"unsatisfiable-necessary-1-and-2-switch-clauses",variables:L.C.length,clauses:L.clauses.length};
 if(!n)return {status:"feasible",edges:E,paid:0,witness:{matching:[],comparisons:[]}};
 let M=greedyPrepare(n),q=repairK5(n,E,L.C,s);
 ck(arbitraryReach(n,E,L.C,s,M),'final exact reach');
 let W=E.map(()=>[]),hidden=[],matching=[],comparisons=[];
 for(let i=0;i<L.C.length;i++){let [a,b]=L.C[i],p=cp(M,...E[a],...E[b]),h=hidden.length;hidden.push({id:h,kind:"crossing",x:fmt(p.x),y:fmt(p.y),strands:[a,b],relativeSign:s[i]});matching.push(["h"+h+":0","h"+h+":1"]);W[a].push({h,p,d:0});W[b].push({h,p,d:s[i]})}
 for(let i=0;i<E.length;i++){let [a,b]=E[i],Q=W[i];if(!Q.length){let h=hidden.length,p={x:frac(M.t[a]+M.t[b],2n),y:frac(M.t[a]*M.t[a]+M.t[b]*M.t[b],2n)};hidden.push({id:h,kind:"private",x:fmt(p.x),y:fmt(p.y),strand:i});matching.push(["h"+h+":0","h"+h+":1"]);Q.push({h,p,d:0})}
  Q.sort((a,b)=>cmp(a.p.x,b.p.x));let R=[{old:a,d:0},...Q,{old:b,d:1}],name=(v,d)=>v.old!==undefined?"o"+v.old:"h"+v.h+":"+d;
  for(let j=1;j<R.length;j++)comparisons.push([name(R[j-1],R[j-1].d),name(R[j],1-R[j].d)]);
 }
 return {status:"feasible",edges:E,variables:L.C.length,clauses:L.clauses.length,repair:q,relativeSigns:s,paid:hidden.length,witness:{oldParabolaT:M.t.map(String),hidden,matching,comparisons}};
}
function forestAudit7(n){
 let M=greedyPrepare(n),T=forestSetup(n,M),N=1<<T.E.length,st={n,all:N,forest:0,assignments:0,pass:0,positive:0,clauses:0,maxCross:0,maxLen:0,localOnly:0,longCounter:0,examples:[],pathComponents:0,starComponents:0};
 for(let m=0;m<N;m++){if((m&262143)===262143)notify({m,...st});let F=forestClauses(T,m);if(!F)continue;st.forest++;st.clauses+=F.clauses.length;st.maxCross=Math.max(st.maxCross,F.X.length);st.maxLen=Math.max(st.maxLen,F.maxLen);let yes=false;
  st.pathComponents+=F.comps.filter(Q=>Q.every(i=>F.A[i].length<=2)).length;st.starComponents+=F.comps.filter(Q=>Q.some(i=>F.A[i].length===Q.length-1)).length;
  for(let s=0;s<1<<F.X.length;s++){st.assignments++;let c=F.clauses.filter(q=>(s&q.one)===q.one&&!(s&q.zero)),ok=!c.length;if(!c.some(q=>q.k<=2)||m%127===0)ck(ok===forestReach(T,m,F,s),'forest route-clause');if(ok){st.pass++;yes=true}if(!c.some(q=>q.k<=2)){st.localOnly++;if(!ok){st.longCounter++;if(st.examples.length<5)st.examples.push({m,s,C:F.X.length,violations:c.map(q=>q.k)})}}
  }
  st.positive+=+yes;
 }
 return st;
}

let mode=process.argv[2]??'cert',result;if(mode==='cert'){let p4=finiteP4Girth5(),local=checkK5Relation(),long=[];for(let n=5;n<=10;n++){let q=finiteLong(n);long.push({st:q.st,survivors:q.survivors,rejected:q.rejections.length,rejectSHA:crypto.createHash('sha256').update(JSON.stringify(q.rejections),'utf8').digest('hex')})}result={p4,long,local}}else if(mode==='census6'||mode==='census7'){let n=+mode.at(-1);result={girth:census(n),repair:checkGirth5(n)}}else if(mode==='forest6')result=forestAudit(6);else if(mode==='forest7')result=forestAudit7(7);else if(mode==='solve-json'){let x=JSON.parse(fs.readFileSync(process.argv[3],'utf8'));result=solveInput(x.n,x.edges)}else throw Error('unknown mode');console.log(JSON.stringify(result));
