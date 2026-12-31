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
function proxyPriceWitness(n,E,G,price,details=false){
 let {C,L,sign}=G,R=price.R,chosen=new Set(price.cover),map=new Map,h=C.length,oldFans=Array.from({length:n},()=>[]),arms=new Map,D=[];
 const push=(v,a,w)=>{let z=arms.get(v)||[];z.push([a,w]);arms.set(v,z)};
 for(let i=0;i<E.length;i++)if(L[i].length){let [a,b]=E[i],Z=[{v:a,s:0},...L[i].map(k=>({v:n+k,s:C[k][0]===i?0:sign[k]})),{v:b,s:1}];
  oldFans[a].push([b,Z[1].v]);oldFans[b].push([a,Z[Z.length-2].v]);
  for(let j=1;j<Z.length-1;j++){let v=Z[j].v;push(v,a,Z[j-1].v);push(v,b,Z[j+1].v)}
  for(let j=1;j<Z.length;j++)D.push([Z[j-1].v,Z[j-1].s,Z[j].v,1-Z[j].s])
 }
 for(let [a,b]of R){ck(chosen.has(a)||chosen.has(b));D.push([a,0,b,0]);oldFans[a].push([b,b]);oldFans[b].push([a,a])}
 let base=new Map;for(let a=0;a<n;a++)base.set(a,oldFans[a].sort((u,v)=>((u[0]-a+n)%n)-((v[0]-a+n)%n)).map(z=>z[1]));
 for(let v=n;v<n+C.length;v++)base.set(v,arms.get(v).sort((a,b)=>a[0]-b[0]).map(z=>z[1]));
 for(let a of chosen)map.set(a,n+h++);let f=v=>map.get(v)??v;
 for(let e of D){e[0]=f(e[0]);e[2]=f(e[2]);ck(e[0]!==e[2]&&(e[0]>=n||e[2]>=n))}
 let rot0=new Map;for(let [v,Z]of base){if(chosen.has(v)){let w=map.get(v);rot0.set(v,[w]);rot0.set(w,[v,...Z.map(f)]);D.push([v,0,w,1])}else rot0.set(v,Z.map(f))}
 const N=n+h,key=(a,b)=>a<b?a+','+b:b+','+a,lookup=new Map;
 for(let e of D){let k=key(e[0],e[2]);ck(!lookup.has(k));lookup.set(k,e)}
 const s=(a,b)=>{let e=lookup.get(key(a,b));ck(e);return e[0]===a?e[1]:e[3]},port=(a,b)=>a<n||a>=N?'o'+a:'h'+a+':'+s(a,b),neg=x=>x.startsWith('o')?'z'+x.slice(1):x.slice(0,-1)+(x.endsWith('0')?'1':'0');
 let O=new Map;function arc(a,b){let z=O.get(a)||[];z.push(b);O.set(a,z)}for(let [a,p,b,q]of D){let u=port(a,b),v=port(b,a);arc(u,neg(v));arc(v,neg(u))}
 let H=new Set(E.map(e=>e.join(','))),reach=0;for(let a=0;a<n;a++){let Q=['o'+a],S=new Set(Q);for(let j=0;j<Q.length;j++)for(let v of O.get(Q[j])||[])if(!S.has(v)){S.add(v);Q.push(v)}for(let b=0;b<n;b++){let got=S.has('z'+b),want=a!==b&&H.has(key(a,b));ck(got===want,'proxy reach');reach+=+got}}
 let rot={},bd=[];
 for(let a=0;a<n;a++){let prev=N+(a+n-1)%n,next=N+a,F=rot0.get(a).map(w=>port(w,a));rot['o'+a]=['o'+prev,'o'+next,...F];rot['o'+next]=['o'+a,'o'+((a+1)%n)];bd.push('o'+a,'o'+next)}
 for(let v=n;v<N;v++){let L=rot0.get(v);ck(new Set(L).size===L.length);let i=L.findIndex((w,j)=>s(v,w)===0&&s(v,L[(j+L.length-1)%L.length])===1);ck(i>=0);let B=L.slice(i).concat(L.slice(0,i)),X=B.filter(w=>s(v,w)===0),Y=B.filter(w=>s(v,w)===1);ck(X.length&&Y.length&&B.join()===X.concat(Y).join());
  rot['h'+v+':0']=X.map(w=>port(w,v)).concat('h'+v+':1');rot['h'+v+':1']=Y.map(w=>port(w,v)).concat('h'+v+':0')
 }
 let seen=new Set,F=[],darts=0;for(let v of Object.keys(rot))for(let w of rot[v]){ck(rot[w].includes(v));darts++;let k=v+'>'+w;if(seen.has(k))continue;let a=v,b=w,Z=[];do{let j=a+'>'+b;ck(!seen.has(j));seen.add(j);Z.push(a);let L=rot[b],c=L[(L.indexOf(a)+1)%L.length];a=b;b=c}while(a+'>'+b!==k);F.push(Z)}
 ck(darts===2*(D.length+h+bd.length)&&Object.keys(rot).length-darts/2+F.length===2,'proxy Euler');ck(F.some(Z=>Z.length===bd.length&&Z.every(v=>bd.includes(v))));ck(h===C.length+chosen.size);
 return {paid:h,darts,reaches:reach/2,proxies:chosen.size,forced:C.length,wires:D.length,...(details?{comparisonRecords:D,matching:Array.from({length:h},(_,i)=>['h'+(n+i)+':0','h'+(n+i)+':1']),rotation:rot}: {})}
}


function kpPlan(n,E){
 const key=(a,b)=>[Math.min(a,b),Math.max(a,b)].join(','),H=new Set(E.map(e=>e.join(','))),C=[],L=E.map(()=>[]),options=[];
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(cross(...E[i],...E[j])){
  if(L[i].length||L[j].length)return {ok:false,reason:'degree'};
  let [a,b]=E[i],[c,d]=E[j],s0=H.has(key(a,d))&&H.has(key(b,c)),s1=H.has(key(a,c))&&H.has(key(b,d));
  if(!s0&&!s1)return {ok:false,reason:'no-switch'};
  let parts=[[[a,c],[b,d]],[[a,d],[b,c]]],Q=parts.map(([A,B])=>A.flatMap(a=>B.map(b=>key(a,b))));
  ck((!s0||Q[0].every(k=>H.has(k)))&&(!s1||Q[1].every(k=>H.has(k))));
  let k=C.length;C.push([i,j]);L[i].push(k);L[j].push(k);options.push({signs:[...(s0?[0]:[]),...(s1?[1]:[])],Q,vertices:[a,b,c,d].sort((a,b)=>a-b)});
 }
 let F=new Set,amb=[],all=new Set;
 for(let k=0;k<C.length;k++){let o=options[k];for(let s of o.signs)for(let e of o.Q[s])all.add(e);
  if(o.signs.length===1)for(let e of o.Q[o.signs[0]])F.add(e);else amb.push(k)
 }
 let P=amb.map(k=>{let o=options[k],U=[...new Set(o.Q.flat())];ck(U.length===6);let M=o.Q.map(Q=>U.filter(e=>!Q.includes(e)&&!F.has(e)).map(e=>e.split(',').map(Number)));return {k,V:o.vertices,M}});
 for(let a=0;a<P.length;a++)for(let b=0;b<a;b++)ck(P[a].V.filter(v=>P[b].V.includes(v)).length<=1,'K4 overlap');
 let R=E.filter(e=>!all.has(e.join(','))),uncrossed=E.filter((_,i)=>!L[i].length);
 for(let {V,M}of P){let side=V.map((a,i)=>key(a,V[(i+1)%4]));ck(side.every(e=>uncrossed.some(f=>f.join(',')===e)),'K4 wall');
  ck(M.flat().every(e=>side.includes(e.join(','))),'side residual');
 }
 ck(R.every(e=>uncrossed.some(f=>f.join(',')===e.join(','))),'R crossing '+JSON.stringify({E,R,uncrossed,options}));
 return {ok:true,E,C,L,options,F,R,P,uncrossed};
}
function kpFaces(n,G){
 if(n<3){let size=G.R.length?1:0;return {size,S:size?[0]:[],bags:[]}}
 let {R,P,uncrossed}=G,key=(a,b)=>[Math.min(a,b),Math.max(a,b)].join(','),H=new Set(R.map(e=>e.join(','))),D=new Set,edges=[],Eset=new Set;
 for(let {V}of P){D.add(key(V[0],V[2]));D.add(key(V[1],V[3]))}
 function add(a,b){let k=key(a,b);if(!Eset.has(k)){ck(!D.has(k));Eset.add(k);edges.push([Math.min(a,b),Math.max(a,b)])}}
 for(let [a,b]of uncrossed)add(a,b);for(let i=0;i<n;i++)add(i,(i+1)%n);
 ck(edges.every((e,i)=>edges.slice(i+1).every(f=>!cross(...e,...f))),'walls crossing');
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(!Eset.has(key(a,b))&&!D.has(key(a,b))&&edges.every(e=>!cross(a,b,...e)))add(a,b);
 let T=P.map(({V,M,k})=>({V,M,k}));
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)if(Eset.has(key(a,b))&&Eset.has(key(a,c))&&Eset.has(key(b,c)))T.push({V:[a,b,c],k:-1});
 ck(T.length+P.length===n-2,'face count');
 let A=T.map(({V},i)=>T.map((z,j)=>i!==j&&V.filter(v=>z.V.includes(v)).length===2?j:-1).filter(j=>j>=0)),order=[0],par=Array(T.length).fill(-1);par[0]=0;
 for(let i=0;i<order.length;i++){let a=order[i];for(let b of A[a])if(par[b]<0){par[b]=a;order.push(b)}}
 ck(order.length===T.length&&A.reduce((s,L)=>s+L.length,0)===2*(T.length-1),'dual tree');
 for(let v=0;v<n;v++){let B=T.map((z,i)=>z.V.includes(v)?i:-1).filter(i=>i>=0),Q=[B[0]],S=new Set(Q);for(let j=0;j<Q.length;j++)for(let w of A[Q[j]])if(T[w].V.includes(v)&&!S.has(w)){S.add(w);Q.push(w)}ck(S.size===B.length,'bag connectivity')}
 const good=(i,s)=>{let {V,M,k}=T[i],hit=([a,b])=>(s>>V.indexOf(a)&1)||(s>>V.indexOf(b)&1);
  for(let a=0;a<V.length;a++)for(let b=a+1;b<V.length;b++)if(H.has(key(V[a],V[b]))&&!hit([V[a],V[b]]))return false;
  return k<0||M.some(L=>L.every(hit))
 };
 const same=(i,s,j,t)=>T[i].V.every((v,k)=>!T[j].V.includes(v)||(s>>k&1)===(t>>T[j].V.indexOf(v)&1)),cost=(i,s)=>T[i].V.reduce((r,v,k)=>r+((s>>k&1)&&(i===0||!T[par[i]].V.includes(v))?1:0),0);
 let dp=T.map(z=>Array(1<<z.V.length).fill(Infinity)),ptr=T.map(z=>Array(1<<z.V.length));
 for(let i of [...order].reverse())for(let s=0;s<dp[i].length;s++){if(!good(i,s))continue;let val=cost(i,s),child=[];
  for(let j of A[i])if(par[j]===i){let best=Infinity,b=-1;for(let t=0;t<dp[j].length;t++)if(same(i,s,j,t)&&dp[j][t]<best){best=dp[j][t];b=t}if(!Number.isFinite(best)){val=Infinity;break}val+=best;child.push([j,b])}dp[i][s]=val;ptr[i][s]=child
 }
 let best=Math.min(...dp[0]),s=dp[0].indexOf(best),S=new Set;function collect(i,s){for(let j=0;j<T[i].V.length;j++)if(s>>j&1)S.add(T[i].V[j]);for(let [j,t]of ptr[i][s])collect(j,t)}collect(0,s);let hit=([a,b])=>S.has(a)||S.has(b);
 ck(S.size===best&&R.every(hit)&&P.every(({M})=>M.some(L=>L.every(hit))));return {size:best,S:[...S].sort((a,b)=>a-b),bags:T}
}
function kpSelect(G,S){
 let A=new Set(S),hit=([a,b])=>A.has(a)||A.has(b),sign=G.options.map(o=>o.signs[0]);
 for(let {k,M}of G.P){let s=M.findIndex(L=>L.every(hit));ck(s>=0);sign[k]=s}
 let Q=G.options.map((o,k)=>o.Q[sign[k]]),U=new Set(Q.flat()),R=G.E.filter(e=>!U.has(e.join(',')));
 ck(R.every(hit));return {sign,Q,R,cover:S}
}
function kpBrute(n,G){
 // Independent exact sign enumeration followed by subset VC of actual residual, not face constraints.
 let best=n,signs=0,bests=[];
 for(let m=0;m<1<<G.P.length;m++){let sign=G.options.map(o=>o.signs[0]);G.P.forEach(({k},j)=>sign[k]=m>>j&1);
  let U=new Set(G.options.flatMap((o,k)=>o.Q[sign[k]])),R=G.E.filter(e=>!U.has(e.join(','))),v=n;
  for(let s=0;s<1<<n;s++){if(!R.every(([a,b])=>(s>>a&1)||(s>>b&1)))continue;let c=0;for(let x=s;x;x&=x-1)c++;v=Math.min(v,c)}
  signs++;best=Math.min(best,v);bests.push(v)
 }return {best,signs,bests}
}
function kpK23(n,E){
 let A=Array.from({length:n},()=>new Set);for(let [a,b]of E){A[a].add(b);A[b].add(a)}for(let a=0;a<n;a++)for(let b=0;b<a;b++)if([...A[a]].filter(v=>A[b].has(v)).length>=3)return false;return true
}
function kpCensus(n){
 let T=setup(n,greedyPrepare(n)),N=1<<T.E.length,st={n,all:N,K23:0,feasible:0,K4:0,K4Feasible:0,degReject:0,switchReject:0,brute:0,signs:0,actual:0,actualK4:0,darts:0,reaches:0,paid:0,forced:0,cover:0,maxPrice:0,choiceDiff:0,examples:[]};
 let X=T.E.map(e=>T.E.reduce((m,f,j)=>cross(...e,...f)?m|1<<j:m,0));
 for(let m=0;m<N;m++){if((m&262143)===262143)notify({m,...st});let E=T.E.filter((_,i)=>m>>i&1),A=Array(n).fill(0);
  for(let [a,b]of E){A[a]|=1<<b;A[b]|=1<<a}let bad=false;for(let a=0;a<n;a++)for(let b=0;b<a;b++){let x=A[a]&A[b];x&=x-1;x&=x-1;if(x)bad=true}if(bad)continue;
  st.K23++;let k4=T.K.some(x=>(m&x)===x);st.K4+=+k4;let prior=T.prior(m),deg=true;for(let i=0;i<X.length;i++)if(m>>i&1){let z=X[i]&m;if(z&(z-1)){deg=false;break}}
  if(!deg){st.degReject++;ck(!prior,'degree vs prior');continue}
  let G=kpPlan(n,E);if(!G.ok){ck(G.reason==='no-switch'&&!prior,'switch vs prior');st.switchReject++;continue}
  ck(prior,'degree/local iff prior');st.feasible++;st.K4Feasible+=+k4;ck(k4===!!G.P.length);
  let p=kpFaces(n,G),b=kpBrute(n,G);ck(b.best===p.size,'faces vs brute');st.brute++;st.signs+=b.signs;
  if(new Set(b.bests).size>1){st.choiceDiff++;if(st.examples.length<10)st.examples.push({m,E,signCosts:b.bests,p,sel:kpSelect(G,p.S)})}
  if(n<=6||k4||st.feasible%89===0){let x=kpSelect(G,p.S),r=proxyPriceWitness(n,E,{...G,sign:x.sign},{R:x.R,cover:x.cover});ck(r.paid===G.C.length+p.size);st.actual++;st.actualK4+=+k4;st.darts+=r.darts;st.reaches+=r.reaches;st.paid+=r.paid;st.forced+=G.C.length;st.cover+=p.size;st.maxPrice=Math.max(st.maxPrice,r.paid)}
 }
 return st
}
function kpGeneric(n,E,details=true){
 ck(Number.isInteger(n)&&n>=0);E=E.map(e=>{ck(e.length===2&&e.every(v=>Number.isInteger(v)&&v>=0&&v<n)&&e[0]!==e[1]);return [...e].sort((a,b)=>a-b)}).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);ck(new Set(E.map(e=>e.join(','))).size===E.length);
 if(!kpK23(n,E))return {status:'outside-class'};if(n<2)return {status:'feasible',price:0};
 let G=kpPlan(n,E);if(!G.ok)return {status:'infeasible',reason:G.reason};
 let p=kpFaces(n,G),x=kpSelect(G,p.S),r=proxyPriceWitness(n,E,{...G,sign:x.sign},{R:x.R,cover:x.cover},details);
 return {status:'feasible',price:r.paid,C:G.C.length,S:p.S,sign:x.sign,Q:x.Q,R:x.R,amb:G.P,bags:p.bags,actual:r}
}
function kpAttachments(mask){
 let V=[],n=0,A=[];for(let i=0;i<4;i++){V.push(n++);A.push(mask>>i&1?[n++,n++]:null)}
 let E=V.flatMap((a,i)=>V.slice(i+1).map(b=>[a,b]));
 for(let i=0;i<4;i++)if(A[i]){let a=V[i],b=V[(i+1)%4],[x,y]=A[i];E.push([a,y],[x,b],[x,y])}
 E=E.map(e=>[...e].sort((a,b)=>a-b)).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 ck(kpK23(n,E));let G=kpPlan(n,E);ck(G.ok&&G.P.length===1&&G.C.length===1+A.filter(Boolean).length);
 let b=kpBrute(n,G),r=kpGeneric(n,E,false);ck(r.price===G.C.length+b.best);return {mask,n,E,signCosts:b.bests,price:r.price,C:r.C,S:r.S,sign:r.sign,R:r.R,darts:r.actual.darts}
}
function kpChain(k,share){
 let groups=[],E=[],n=0;
 for(let i=0;i<k;i++){let V=share&&i?[n-1,n++,n++,n++]:[n++,n++,n++,n++];groups.push(V);for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)E.push([V[a],V[b]]);if(!share&&i)E.push([groups[i-1][3],V[0]])}
 E.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);ck(kpK23(n,E));let r=kpGeneric(n,E,false);ck(r.status==='feasible'&&r.amb.length===k&&r.C===k);
 // Independent DP of cost to select >=2 in each K4, bridge edge hits, overlaps charged once.
 let D=[0,Infinity];for(let i=0;i<k;i++){let Q=[Infinity,Infinity];for(let m=0;m<16;m++){let c=0;for(let x=m;x;x&=x-1)c++;if(c<2)continue;for(let s=0;s<2;s++){if(share&&i&&(m&1)!==s)continue;if(!share&&i&&!s&&!(m&1))continue;Q[m>>3&1]=Math.min(Q[m>>3&1],D[s]+c-(share&&i?s:0))}}D=Q}
 ck(r.price===k+Math.min(...D),'chain DP');return {k,share,n,oldEdges:E.length,price:r.price,C:r.C,cover:r.S.length,darts:r.actual.darts,bags:r.bags.length}
}
function kpIncompatibilityTable(){
 let A=1,B=2,C=4,D=8,P=[[A,C|D],[A|B,C]],Q=[[B,A|D],[B|C,D]],out=[];
 for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(let opposite=0;opposite<2;opposite++){let a=P[i][0]|Q[j][opposite],b=P[i][1]|Q[j][1-opposite];ck(a&b);out.push({p:i?'after':'before',q:j?'after':'before',opposite,A:a,B:b,self:a&b})}
 return out
}

let mode=process.argv[2]||'census6',out;
if(mode==='census6'||mode==='census7')out=kpCensus(Number(mode.slice(-1)));
else if(mode==='families')out={attachments:Array.from({length:16},(_,i)=>kpAttachments(i)),chains:[false,true].flatMap(s=>[1,2,3,4,8,16,32].map(k=>kpChain(k,s))),incompatibility:kpIncompatibilityTable()};
else if(mode==='solve-json'){let p=JSON.parse(fs.readFileSync(process.argv[3],'utf8'));out=kpGeneric(p.n,p.edges,true)}
else throw Error('unknown mode '+mode);console.log(JSON.stringify(out,null,2));
