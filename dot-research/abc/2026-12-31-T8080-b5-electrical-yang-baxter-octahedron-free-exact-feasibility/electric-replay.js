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
function greedyExhaustive(n){
 let M=greedyPrepare(n),T=setup(n,M),N=1<<T.E.length,st={n,all:N,K4Free:0,triangleFree:0,noOcta:0,priorPass:0,local:0,odd:0,reach:0,pass:0,actual:0,darts:0,demands:0,hidden:0,excludedOcta:0,octaPriorYes:0,octaFixedYes:0,octaFixedNo:0,octaFixedNoExamples:[]},examples=[];
 for(let m=0;m<N;m++){
  if(T.K.some(x=>(m&x)===x))continue;st.K4Free++;let tri=!T.tr.some(x=>(m&x)===x);st.triangleFree+=+tri;
  if(T.oct.some(x=>(m&x)===x)){st.excludedOcta++;if(T.prior(m)){st.octaPriorYes++;let r=T.test(m,false);if(r.reason==='pass')st.octaFixedYes++;else{st.octaFixedNo++;if(st.octaFixedNoExamples.length<10)st.octaFixedNoExamples.push(m)}}continue}
  st.noOcta++;let prior=T.prior(m);st.priorPass+=+prior;let r=T.test(m);st[r.reason]++;ck(prior===(r.reason==='pass'),'prior exact n≤7 mismatch');
  if(r.reason==='pass'&&(n<=6||st.pass%79===0)){let real=physical(n,m,M,r.sol);ck(real.ok);st.actual++;st.darts+=real.darts;st.demands+=real.reaches;st.hidden+=real.hidden;}
 }
 return st;
}

function octaCounter(){let n=6,m=28623,M=greedyPrepare(6),T=setup(6,M),a=T.test(m,false),t=[2n,167n,172n,249n,346n,491n],tt=[2n,75n,167n,170n,172n,237n,249n,280n,346n,415n,491n,558n,564n],C=new Map,byid=new Map,seen=new Set;
for(let a=0;a<n;a++)for(let c=a+1;c<n;c++)for(let b=c+1;b<n;b++)for(let d=b+1;d<n;d++){let x=frac(t[a]*t[b]-t[c]*t[d],t[a]+t[b]-t[c]-t[d]),y=sub(mul(frac(t[a]+t[b]),x),frac(t[a]*t[b])),k=fmt(x)+':'+fmt(y);ck(!seen.has(k));seen.add(k);let p={x,y,id:n+byid.size};byid.set(p.id,p);C.set([a,c,b,d].join(','),p)}
let r={t,tt,C,byid},b=setup(6,r).test(m,false);ck(a.reason==="reach"&&a.odd===1&&b.reason==="pass");return {mask:m,fixed:{t:M.t.map(String),tt:M.tt.map(String),reason:a.reason,odd:a.odd},hit:{tr:13,t:r.t.map(String),tt:r.tt.map(String),result:physical(6,m,r,b.sol),sol:b.sol}}}
let local=localTriangle(),seeded={a:exhaustive(6),b:exhaustive(7)},deterministic={a:greedyExhaustive(6),b:greedyExhaustive(7)},counter=octaCounter();console.log(JSON.stringify({local,seeded,deterministic,counter}));
