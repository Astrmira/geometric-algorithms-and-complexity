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


function brFaces(rot){
 let seen=new Set,F=[],darts=0;
 for(let [v,L] of rot)for(let w of L){ck(rot.has(w)&&rot.get(w).includes(v));darts++;let key=v+','+w;if(seen.has(key))continue;
  let a=v,b=w,Z=[];do{let k=a+','+b;ck(!seen.has(k));seen.add(k);Z.push(a);let M=rot.get(b),c=M[(M.indexOf(a)+1)%M.length];a=b;b=c}while(a+','+b!==key);F.push(Z)
 }
 ck(seen.size===darts&&rot.size-darts/2+F.length===2,'Euler');return {F,darts}
}
function brRing(s){
 let rot=new Map,W=[],M=Array.from({length:s},(_,i)=>[2*i+1,2*i]);
 if(s===1){rot.set(0,[1]);rot.set(1,[0]);return {s,W,M,rot,outer:[1,0]}}
 let V=Array.from({length:2*s},(_,i)=>i^1);
 for(let i=0;i<2*s;i++)rot.set(V[i],[V[(i+1)%(2*s)],V[(i+2*s-1)%(2*s)]]);
 for(let i=0;i<s;i++)W.push([2*i,2*((i+1)%s)+1]);
 let face=brFaces(rot).F.find(F=>F.join(',')===V.join(',')||F.length===V.length&&V.every((v,i)=>F[(F.indexOf(V[0])+i)%V.length]===v));
 ck(face);return {s,W,M,rot,outer:V}
}
function brTheta(k){
 ck(k>=2);let s=k+1,rot=new Map,W=[],M=Array.from({length:s},(_,i)=>[2*i+1,2*i]),I=Array.from({length:k},(_,j)=>2*(j+1)+1);
 rot.set(0,[I[0],1,...I.slice(1)]);rot.set(1,[...I.slice(1).reverse().map(x=>x^1),0,I[0]^1]);
 for(let x of I){rot.set(x,[0,x^1]);rot.set(x^1,[x,1]);W.push([0,x],[x^1,1])}
 let F=brFaces(rot).F,outer=F.find(L=>L.length===6&&L.includes(I[0])&&L.includes(I.at(-1)));ck(outer,'theta outer');return {s,W,M,rot,outer}
}
function brFlow(N,edges,A,B,cap){
 let Q=Array.from({length:N+2},()=>Array(N+2).fill(0)),S=N,T=N+1;
 for(let [a,b,c]of edges)Q[a][b]+=c;
 for(let a of A)Q[S][a]=cap;for(let b of B)Q[b][T]=cap;let val=0;
 while(true){let L=[S],P=Array(N+2).fill(-1);P[S]=S;for(let j=0;j<L.length&&P[T]<0;j++)for(let b=0;b<N+2;b++)if(P[b]<0&&Q[L[j]][b]>0){P[b]=L[j];L.push(b)}
  if(P[T]<0)break;let w=Infinity;for(let v=T;v!==S;v=P[v])w=Math.min(w,Q[P[v]][v]);for(let v=T;v!==S;v=P[v]){Q[P[v]][v]-=w;Q[v][P[v]]+=w}val+=w
 }return val
}
function brAttach(core,counts,doFlow=true){
 let {s,W,M,outer}=core,rot=new Map([...core.rot].map(([v,L])=>[v,[...L]])),V=[],A=[],B=[],N0=2*s,oldW=[];
 ck(counts.length===outer.length);
 for(let j=0;j<outer.length;j++){let v=outer[j],prev=outer[(j+outer.length-1)%outer.length],next=outer[(j+1)%outer.length],L=rot.get(v),idx=L.indexOf(prev);ck(L[(idx+1)%L.length]===next);
  let Q=[];for(let i=0;i<counts[j];i++){let a=N0+V.length;V.push({a,pole:v,color:v&1?'A':'B'});Q.push(a);if(v&1){A.push(a);oldW.push([a,v])}else{B.push(a);oldW.push([v,a])}}
  rot.set(v,[...L.slice(0,idx+1),...Q,...L.slice(idx+1)])
 }
 ck(A.length&&B.length);let n=V.length,N=N0+n,bd=[];
 for(let j=0;j<n;j++){let {a,pole}=V[j],prev=N+(j+n-1)%n,next=N+j;rot.set(a,[prev,next,pole]);rot.set(next,[a,V[(j+1)%n].a]);bd.push(a,next)}
 let {F,darts}=brFaces(rot);ck(F.some(L=>L.length===2*n&&L.every(v=>bd.includes(v))));ck(darts===2*(M.length+W.length+oldW.length+2*n));
 let O=Array.from({length:N},()=>[]),all=[...W,...M,...oldW];for(let [a,b]of all)O[a].push(b);
 let reached=0;
 for(let a of A){let L=[a],S=new Set(L);for(let i=0;i<L.length;i++)for(let b of O[L[i]])if(!S.has(b)){S.add(b);L.push(b)}for(let b of B){ck(S.has(b));reached++}}
 let r=V.reduce((tot,v,j)=>tot+(v.color==='A'&&V[(j+n-1)%n].color==='B'?1:0),0),representA=[],representB=[],run=[];
 let start=V.findIndex((v,j)=>v.color==='A'&&V[(j+n-1)%n].color==='B');
 for(let i=0;i<n;i++){let v=V[(start+i)%n];if(!run.length||v.color!==run.at(-1).color){run.push({color:v.color,count:1});(v.color==='A'?representA:representB).push(v.a)}else run.at(-1).count++}
 ck(run.length===2*r&&representA.length===r&&representB.length===r&&r<=s);
 let flow=doFlow?brFlow(N,[...W.map(e=>[...e,N+1]),...M.map(e=>[...e,1]),...oldW.map(e=>[...e,N+1])],representA,representB,1):0;
 if(doFlow)ck(flow===r);
 // The stronger directed cut of all sources/all sinks also has capacity >= r.
 let allFlow=doFlow?brFlow(N,[...W.map(e=>[...e,N+1]),...M.map(e=>[...e,1]),...oldW.map(e=>[...e,N+1])],A,B,N+1):0;
 if(doFlow)ck(allFlow>=r&&allFlow<=s);
 return {s,n,A:A.length,B:B.length,r,reached,darts,flow,allFlow,run,outer,counts};
}
function brBankFamilies(){
 let out=[],seed=5174289;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>16)%n}
 for(let s=1;s<=12;s++)for(let j=0;j<12;j++){let G=brRing(s),count=G.outer.map((v,i)=>j===0?1:j===1?(i===0||i===1?2:0):rnd(4));if(!G.outer.some((v,i)=>(v&1)&&count[i]))count[G.outer.findIndex(v=>v&1)]=1;if(!G.outer.some((v,i)=>!(v&1)&&count[i]))count[G.outer.findIndex(v=>!(v&1))]=1;
  let t=brAttach(G,count),U=brAttach(brRing(t.r),t.run.map(z=>z.count));ck(U.n===t.n&&U.A===t.A&&U.B===t.B&&U.reached===t.reached&&U.s===t.r&&U.flow===t.r);out.push({kind:'ring',actual:t,compressed:U})
 }
 for(let k=2;k<=16;k++)for(let j=0;j<6;j++){let G=brTheta(k),count=G.outer.map((v,i)=>j===0?1:rnd(4));if(!G.outer.some((v,i)=>(v&1)&&count[i]))count[G.outer.findIndex(v=>v&1)]=1;if(!G.outer.some((v,i)=>!(v&1)&&count[i]))count[G.outer.findIndex(v=>!(v&1))]=1;
  let t=brAttach(G,count),U=brAttach(brRing(t.r),t.run.map(z=>z.count));ck(U.n===t.n&&U.A===t.A&&U.B===t.B&&U.reached===t.reached&&U.s===t.r&&U.flow===t.r);out.push({kind:'theta',actual:t,compressed:U})
 }
 let summary={banks:out.length,rings:out.filter(z=>z.kind==='ring').length,thetas:out.filter(z=>z.kind==='theta').length,old:0,actualPaid:0,compressedPaid:0,darts:0,reaches:0,disjointPaths:0,maxS:0,maxOld:0,strict:0};
 for(let z of out){let {actual:t,compressed:U}=z;summary.old+=t.n;summary.actualPaid+=t.s;summary.compressedPaid+=U.s;summary.darts+=t.darts+U.darts;summary.reaches+=t.reached+U.reached;summary.disjointPaths+=t.flow+U.flow;summary.maxS=Math.max(summary.maxS,t.s);summary.maxOld=Math.max(summary.maxOld,t.n);summary.strict+=+(U.s<t.s)}
 return {summary,out}
}

function brMacroAudit(n,h,D,rotation){
 const p=(v,s)=>v<n?'o'+v:'h'+v+':'+s,neg=x=>x.startsWith('o')?'z'+x.slice(1):x.startsWith('z')?'o'+x.slice(1):x.slice(0,-1)+(x.endsWith('0')?'1':'0'),key=(a,b)=>a<b?a+','+b:b+','+a;
 let H=Array.from({length:2*h},(_,i)=>p(n+(i>>1),i&1)),O=new Map([...H,...Array.from({length:n},(_,i)=>'o'+i),...Array.from({length:n},(_,i)=>'z'+i)].map(x=>[x,[]])),lookup=new Map;
 for(let i=0;i<D.length;i++){let [a,s,b,t]=D[i],u=p(a,s),v=p(b,t);O.get(u).push(neg(v));O.get(v).push(neg(u));ck(!lookup.has(key(u,v)));lookup.set(key(u,v),i)}
 // Tarjan on hidden literals. All pairs in these native constructions must be productive.
 function reachable(starts,adj){let Q=[...starts],S=new Set(Q);for(let i=0;i<Q.length;i++)for(let v of adj.get(Q[i])||[])if(!S.has(v)){S.add(v);Q.push(v)}return S}
 let rev=new Map([...O.keys()].map(v=>[v,[]]));for(let [v,L]of O)for(let w of L)rev.get(w).push(v);
 let A=reachable(Array.from({length:n},(_,i)=>'o'+i),O),B=reachable(Array.from({length:n},(_,i)=>'z'+i),rev);ck(H.every(v=>A.has(v)&&B.has(v)),'nonproductive');
 let index=new Map,low=new Map,S=[],on=new Set,comp=new Map,cs=[],id=0,HH=new Set(H);
 function dfs(v){index.set(v,id);low.set(v,id++);S.push(v);on.add(v);for(let w of O.get(v))if(HH.has(w)){if(!index.has(w)){dfs(w);low.set(v,Math.min(low.get(v),low.get(w)))}else if(on.has(w))low.set(v,Math.min(low.get(v),index.get(w)))}
  if(low.get(v)===index.get(v)){let C=[];while(true){let w=S.pop();on.delete(w);comp.set(w,cs.length);C.push(w);if(w===v)break}cs.push(C)}
 }
 for(let v of H)if(!index.has(v))dfs(v);
 let orbit=new Map,active=new Set,groups=[],seen=new Set;
 for(let i=0;i<cs.length;i++)if(!seen.has(i)){let j=comp.get(neg(cs[i][0]));ck(i!==j&&cs[i].every(v=>comp.get(neg(v))===j));seen.add(i);seen.add(j);let Q=[...cs[i],...cs[j]],k=groups.length;for(let v of Q)orbit.set(v,k);for(let v of cs[i])active.add(v);groups.push(Q)}
 let mr=new Map,edges=new Map,sign=new Map;let vtx=v=>v.startsWith('o')?v:'m'+orbit.get(v),sg=v=>v.startsWith('o')?0:+active.has(v);
 function insert(e,u,v,s,t){ck(u!==v&&!edges.has(e));edges.set(e,[u,v]);sign.set(u+','+e,s);sign.set(v+','+e,t)}
 for(let i=0;i<D.length;i++){let [a,s,b,t]=D[i],u=p(a,s),v=p(b,t),x=vtx(u),y=vtx(v);if(x!==y)insert('e'+i,x,y,sg(u),sg(v))}
 let extRuns=[],maxCore=0,innerPoles=0,coreFaces=0;
 for(let k=0;k<groups.length;k++){
  let Q=groups[k],V=new Set(Q),R=new Map(Q.map(v=>[v,rotation[v].filter(w=>V.has(w))])),F=brFaces(R).F;maxCore=Math.max(maxCore,Q.length/2);coreFaces+=F.length;
  let ext=0;for(let v of Q)ext+=rotation[v].filter(w=>!V.has(w)).length;
  let faces=F.map(L=>{let E=[],P=[];for(let j=0;j<L.length;j++){let v=L[j],prev=L[(j+L.length-1)%L.length],next=L[(j+1)%L.length],Z=rotation[v],a=Z.indexOf(prev),b=Z.indexOf(next);ck(a>=0&&b>=0);
   let i=(a+1)%Z.length;while(i!==b){let w=Z[i];ck(!V.has(w),'inside wedge core edge');let q=lookup.get(key(v,w));ck(q!==undefined);E.push('e'+q);P.push(+active.has(v));i=(i+1)%Z.length}
  }return {L,E,P}});
  let exterior=faces.filter(z=>z.E.length===ext);ck(exterior.length===1&&ext>=2,'unique external core face');
  let {L,E,P}=exterior[0],sw=P.reduce((s,x,i)=>s+(x!==P[(i+P.length-1)%P.length]),0);ck(sw>=2&&sw%2===0&&sw<=Q.length);ck(new Set(E).size===E.length);
  innerPoles+=Q.length-new Set(L).size;mr.set('m'+k,E);extRuns.push(sw/2)
 }
 for(let a=0;a<n;a++){let u='o'+a,v='o'+((a+1)%n);insert('b'+a,u,v,0,0);let L=rotation[u].map(w=>{let q=lookup.get(key(u,w));if(q!==undefined)return 'e'+q;let idx=Number(w.slice(1));ck(w.startsWith('o')&&idx>=n+h);let j=idx-(n+h);ck(j===a||j===(a+n-1)%n);return 'b'+j});mr.set(u,L)}
 for(let [u,L]of mr)for(let e of L)ck(edges.get(e).includes(u));
 let Hfaces=[],done=new Set,darts=0;
 for(let [u,L]of mr)for(let e of L){darts++;let key=u+','+e;if(done.has(key))continue;let a=u,f=e,sw=0,corners=0,onlyBoundary=true,labels=[];
  do{let k=a+','+f;ck(!done.has(k));done.add(k);let pair=edges.get(f),b=pair[0]===a?pair[1]:pair[0],Z=mr.get(b),g=Z[(Z.indexOf(f)+1)%Z.length];ck(Z.includes(f));sw+=+(sign.get(b+','+f)!==sign.get(b+','+g));corners++;onlyBoundary&&=f.startsWith('b');labels.push([a,f]);a=b;f=g}while(a+','+f!==key);
  Hfaces.push({corners,sw,same:corners-sw,onlyBoundary,labels})
 }
 ck(darts===2*edges.size&&mr.size-edges.size+Hfaces.length===2);let boundary=Hfaces.filter(x=>x.onlyBoundary&&x.labels.every(([v,e])=>e==='b'+v.slice(1)));ck(boundary.length===1&&boundary[0].corners===n&&boundary[0].same===n);
 let inside=Hfaces.filter(x=>x!==boundary[0]);ck(inside.every(x=>x.same>=2),'face same corner lower');let m=groups.length,t=extRuns.reduce((s,x)=>s+x,0),allSwitch=Hfaces.reduce((z,x)=>z+x.sw,0);ck(allSwitch===2*t&&t<=h&&t-m<=Math.floor((n-2)/2),'Euler charge');
 return {n,h,m,t,excess:t-m,bound:Math.floor((n-2)/2),maxCore,innerPoles,coreFaces,macroEdges:edges.size,macroFaces:Hfaces.length,macroDarts:darts,minSame:Math.min(...inside.map(x=>x.same)),same:inside.reduce((z,x)=>z+x.same,0),tight:t-m===Math.floor((n-2)/2)}
}
function cutGrid(a,b,u,l,m,p,details=false){
 ck([a,b,u,l,m,p].every(Number.isInteger)&&a>=3&&b>=3&&[u,l,m,p].every(x=>x>=0));
 ck(u+m<=b-1&&m+l<=a-1&&l+p<=b-1&&p+u<=a-1&&u>=Math.max(m,p)&&l>=Math.max(m,p)&&(u+l>m+p||!m&&!p));
 let n=2*(a+b)-u-l-m-p,L=Array(a),R=Array(a),T=Array(b),B=Array(b),old=[],by=new Map;
 function add(i,j,label){let q=i+','+j;ck(!by.has(q),'old duplicate coord');let v=old.length;by.set(q,{v,old:true,i,j});old.push({v,i,j,label});return v}
 // Clockwise: top, NE cut, right, SE cut, bottom, SW cut, left, NW cut.
 for(let j=u+1;j<=b-m;j++)T[j-1]=add(0,j,'T'+j);
 for(let i=1;i<=m;i++){let j=b-m+i;R[i-1]=T[j-1]=add(i,j,'R'+i+'=T'+j)}
 for(let i=m+1;i<=a-l;i++)R[i-1]=add(i,b+1,'R'+i);
 for(let i=a-l+1;i<=a;i++){let j=a+b-l+1-i;R[i-1]=B[j-1]=add(i,j,'R'+i+'=B'+j)}
 for(let j=b-l;j>=p+1;j--)B[j-1]=add(a+1,j,'B'+j);
 for(let i=a;i>=a-p+1;i--){let j=i-a+p;L[i-1]=B[j-1]=add(i,j,'L'+i+'=B'+j)}
 for(let i=a-p;i>=u+1;i--)L[i-1]=add(i,0,'L'+i);
 for(let i=u;i>=1;i--){let j=u+1-i;L[i-1]=T[j-1]=add(i,j,'L'+i+'=T'+j)}
 ck(old.length===n&&[L,R,T,B].every(Q=>Q.every(v=>v>=0&&v<n)&&new Set(Q).size===Q.length));
 let source=new Set([...L,...T]),sink=new Set([...R,...B]);ck(source.size===a+b-u&&sink.size===a+b-l&&[...source].filter(v=>sink.has(v)).length===m+p);
 const paid=(i,j)=>i>=1&&i<=a&&j>=1&&j<=b&&i+j>u+1&&i+j<a+b-l+1&&j-i<b-m&&j-i>p-a;
 let cells=[],id=(i,j)=>by.get(i+','+j);
 for(let i=1;i<=a;i++)for(let j=1;j<=b;j++)if(paid(i,j)){let v=n+cells.length,z={v,old:false,i,j};ck(!id(i,j));by.set(i+','+j,z);cells.push(z)}
 let h=cells.length,N=n+h;ck(h===a*b-[u,l,m,p].reduce((z,x)=>z+x*(x+1)/2,0));
 const po=(v,s)=>v<n?'o'+v:'h'+v+':'+s;
 let D=[],rot={},fan=Array.from({length:n},()=>[]);
 function wire(v,s,w,t){D.push([v.v,s,w.v,t]);if(v.old)fan[v.v].push(po(w.v,t));if(w.old)fan[w.v].push(po(v.v,s))}
 for(let q of cells){let {i,j,v}=q,w=id(i,j-1),north=id(i-1,j),e=id(i,j+1),south=id(i+1,j);ck(w&&north&&e&&south,'missing grid neighbor');
  if(w.old){ck(source.has(w.v));wire(w,0,q,1)}if(north.old){ck(source.has(north.v));wire(north,0,q,1)}
  if(e.old)ck(sink.has(e.v));if(south.old)ck(sink.has(south.v));wire(q,0,e,e.old?0:1);wire(q,0,south,south.old?0:1);
  rot[po(v,1)]=[po(w.v,0),po(north.v,0),po(v,0)];rot[po(v,0)]=[po(e.v,e.old?0:1),po(south.v,south.old?0:1),po(v,1)]
 }
 for(let {v,i,j,label}of old){
  let fanOrder;
  if(label.startsWith('L')&&label.includes('=T'))fanOrder=[[i,j+1,1],[i+1,j,1]];
  else if(label.startsWith('R')&&label.includes('=B'))fanOrder=[[i,j-1,0],[i-1,j,0]];
  else if(label.startsWith('R')&&label.includes('=T'))fanOrder=[[i+1,j,1],[i,j-1,0]];
  else if(label.startsWith('L')&&label.includes('=B'))fanOrder=[[i-1,j,0],[i,j+1,1]];
  else {ck(fan[v].length===1);fanOrder=null}
  let F=fanOrder?fanOrder.map(([i,j,s])=>{let w=id(i,j);ck(w&&!w.old);return po(w.v,s)}):fan[v];
  ck(F.length===fan[v].length&&F.every(x=>fan[v].includes(x)));
  let prev=N+(v+n-1)%n,next=N+v;rot['o'+v]=['o'+prev,'o'+next,...F];rot['o'+next]=['o'+v,'o'+((v+1)%n)];
 }
 let F=brFaces(new Map(Object.entries(rot)));ck(F.darts===2*(D.length+h+2*n)&&F.F.some(Z=>Z.length===2*n&&Z.every(v=>v.startsWith('o'))));
 const neg=x=>x.startsWith('o')?'z'+x.slice(1):x.slice(0,-1)+(x.endsWith('0')?'1':'0'),O=new Map;
 function arc(a,b){let z=O.get(a)||[];z.push(b);O.set(a,z)}for(let [v,s,w,t]of D){arc(po(v,s),neg(po(w,t)));arc(po(w,t),neg(po(v,s)))}
 const direct=(x,y)=>x!==y&&source.has(x)&&sink.has(y)&&old[x].i<=old[y].i&&old[x].j<=old[y].j,edge=(x,y)=>direct(x,y)||direct(y,x);
 let E=[],reach=0;for(let v=0;v<n;v++){let Q=['o'+v],S=new Set(Q);for(let i=0;i<Q.length;i++)for(let y of O.get(Q[i])||[])if(!S.has(y)){S.add(y);Q.push(y)}
  for(let w=0;w<n;w++){let got=S.has('z'+w),want=edge(v,w);ck(got===want,'cut coordinate mismatch '+JSON.stringify({a,b,u,l,m,p,v,w,got,want,x:old[v],y:old[w]}));reach+=+got;if(v<w&&got)E.push([v,w])}
 }
 let row=Array.from({length:a},(_,i)=>cells.filter(z=>z.i===i+1).map(z=>z.v)),col=Array.from({length:b},(_,j)=>cells.filter(z=>z.j===j+1).map(z=>z.v)),witnesses=new Set;
 for(let i=0;i<a;i++)for(let j=0;j<b;j++){let want=paid(i+1,j+1),x=cross(L[i],R[i],T[j],B[j]);ck(x===want,'cut cross '+JSON.stringify({a,b,u,l,m,p,i,j,x,want,L,R,T,B}));
  if(x){let C=row[i].filter(v=>col[j].includes(v));ck(C.length===1&&!witnesses.has(C[0]));witnesses.add(C[0])}
 }
 ck(witnesses.size===h);
 for(let i=0;i<a;i++){let P=[L[i],...row[i],R[i]];ck(P.length>=3);for(let j=0;j<P.length-1;j++)ck((O.get(po(P[j],0))||[]).includes(P[j+1]<n?'z'+P[j+1]:po(P[j+1],0)));
  for(let k=i+1;k<a;k++){ck(!edge(L[k],R[i]),'row threshold');ck(!(edge(L[i],L[k])&&edge(R[i],R[k])),'row opposite')}
 }
 for(let i=0;i<b;i++){let P=[T[i],...col[i],B[i]];ck(P.length>=3);for(let j=0;j<P.length-1;j++)ck((O.get(po(P[j],0))||[]).includes(P[j+1]<n?'z'+P[j+1]:po(P[j+1],0)));
  for(let k=i+1;k<b;k++){ck(!edge(T[k],B[i]),'col threshold');ck(!(edge(T[i],T[k])&&edge(B[i],B[k])),'col opposite')}
 }
 let mac=brMacroAudit(n,h,D,rot);ck(mac.m===h&&mac.t===h&&mac.excess===0);
 let bip=true,adj=Array.from({length:n},()=>[]),color=Array(n).fill(-1);for(let [x,y]of E){adj[x].push(y);adj[y].push(x)}for(let i=0;i<n;i++)if(color[i]<0){color[i]=0;let Q=[i];for(let j=0;j<Q.length;j++)for(let v of adj[Q[j]])if(color[v]<0){color[v]=1-color[Q[j]];Q.push(v)}else if(color[v]===color[Q[j]])bip=false}
 return {a,b,u,l,m,p,n,price:h,edges:E.length,darts:F.darts,reaches:reach/2,crossWitnesses:witnesses.size,bip,macro:mac,...(details?{old,L,R,T,B,E,D,rotation:rot,row,col,matching:Array.from({length:h},(_,i)=>[po(n+i,0),po(n+i,1)])}:{})}
}
function cutFamilies(){
 let out=[],st={stocks:0,nonbip:0,old:0,price:0,edges:0,darts:0,crossWitnesses:0,maxPrice:0,maxN:0,maxRatio:0};
 for(let a=3;a<=10;a++)for(let b=3;b<=10;b++)for(let u=0;u<=3;u++)for(let l=0;l<=3;l++)for(let m=0;m<=2;m++)for(let p=0;p<=2;p++)if(u+m<=b-1&&m+l<=a-1&&l+p<=b-1&&p+u<=a-1&&u>=Math.max(m,p)&&l>=Math.max(m,p)&&(u+l>m+p||!m&&!p))out.push(cutGrid(a,b,u,l,m,p));
 for(let s of [2,3,4,6,8,12,16,24]){let r=2*s;out.push(cutGrid(r,r,s,s,s-1,s-1))}
 for(let z of out){st.stocks++;st.nonbip+=+!z.bip;st.old+=z.n;for(let k of ['price','edges','darts','crossWitnesses'])st[k]+=z[k];st.maxPrice=Math.max(st.maxPrice,z.price);st.maxN=Math.max(st.maxN,z.n);st.maxRatio=Math.max(st.maxRatio,z.price/(z.n*z.n))}
 return {summary:st,out,explicit:cutGrid(6,6,2,2,1,1,true)}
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
function doubleParams(n){
 ck(Number.isInteger(n)&&n>=12);let M=Math.floor(n/6),r=n%6;
 let table=[[2*M-1,2*M,M-1,M-1],[2*M,2*M,M-1,M],[2*M,2*M,M-1,M-1],[2*M,2*M+1,M-1,M],[2*M+1,2*M+1,M,M],[2*M+1,2*M+1,M-1,M]];
 return table[r]
}
function doubleMetric(x){
 let n=x.n,h=x.price,N=n+h,parse=a=>Number(a.slice(1).split(':')[0]),E=new Map,R=new Map,idx=new Map,next=0;
 let base={},scaffold=[];
 const key=(a,b)=>a<b?a+','+b:b+','+a;
 for(let a=0;a<n;a++){let q=N+(a+n-1)%n,r=N+a;let L=x.rotation['o'+a].map(parse);base[a]=L;scaffold.push([a,r],[r,(a+1)%n]);base[r]=[a,(a+1)%n]}
 for(let v=n;v<N;v++){let U=[];for(let s=0;s<2;s++){let L=x.rotation['h'+v+':'+s],k=L.indexOf('h'+v+':'+(s^1));U.push(...L.slice(k+1).concat(L.slice(0,k)).map(parse))}base[v]=U}
 function edge(a,s,b,t,kind){let k=next++;E.set(k,{a,s,b,t,kind});ck(!idx.has(key(a,b)));idx.set(key(a,b),k)}
 for(let [a,s,b,t]of x.D)edge(a,s,b,t,0);for(let [a,b]of scaffold)edge(a,0,b,0,1);
 for(let [v,L]of Object.entries(base))R.set(+v,L.map(w=>{let id=idx.get(key(+v,w));ck(id!==undefined);return id}));
 let G={old:Array.from({length:n},(_,i)=>i),B:scaffold},m=metricAudit(E,R,G,x.E.map(e=>e.join(',')).join('|'),{ring:0,hidden:h,oldPairs:0,actualPairs:h});
 ck(m.h===h&&m.e0===0&&m.S===0&&m.bip&&m.fac.triangle===x.u+x.l+2&&m.fac.specialTri===2&&m.fac.specialQuad===0&&m.fac.pent===0&&m.fac.specialPent===0&&m.fac.large===0);
 ck(m.discrete.tri.special===2&&m.discrete.tri.centers===0&&m.discrete.square.special===x.u+x.l+4);
 return m
}
function doubleCheckReduced(x){
 let {n,price:h}=x,N=n+h,src=[...new Set([...x.L,...x.T])],sink=[...new Set([...x.R,...x.B])],O=Array.from({length:N},()=>[]),I=Array.from({length:N},()=>[]);
 for(let [u,s,v,t]of x.D){ck(u<n?src.includes(u):s===0);ck(v<n?sink.includes(v):t===1);O[u].push(v);I[v].push(u)}
 let coord=new Map;for(let v of x.old)coord.set(v.v,[v.i,v.j]);for(let i=0;i<x.a;i++)for(let v of x.row[i]){let j=x.col.findIndex(Q=>Q.includes(v));ck(j>=0);coord.set(v,[i+1,j+1])}
 function reach(v,A){let Q=[v],S=new Set(Q);for(let j=0;j<Q.length;j++)for(let w of A[Q[j]])if(!S.has(w)){S.add(w);Q.push(w)}return S}
 let A=src.map(v=>reach(v,O)),B=sink.map(v=>reach(v,I)),checks=0;
 for(let v=n;v<N;v++){ck(O[v].length===2&&I[v].length===2);let [i,j]=coord.get(v);
  for(let k=0;k<src.length;k++){let [a,b]=coord.get(src[k]);ck(A[k].has(v)===(a<=i&&b<=j));checks++}
  for(let k=0;k<sink.length;k++){let [a,b]=coord.get(sink[k]);ck(B[k].has(v)===(a>=i&&b>=j));checks++}
  for(let w of O[v])if(w>=n){let [k,l]=coord.get(w);ck((k===i+1&&l===j)||(k===i&&l===j+1));ck(A.some(S=>S.has(w)&&!S.has(v))&&B.some(S=>S.has(v)&&!S.has(w)));checks++}
 }
 // Every actual arc's coordinate rank rises one. No directed alternative can have two steps.
 for(let u=0;u<N;u++)for(let v of O[u]){let a=coord.get(u),b=coord.get(v);ck(b[0]>=a[0]&&b[1]>=a[1]&&b[0]+b[1]===a[0]+a[1]+1);checks++}
 return checks
}
function doubleFamily(){
 let out=[],st={stocks:0,old:0,t:0,bankChecks:0,triFaces:0,squareFaces:0,geometryDarts:0,maxN:0,maxPrice:0,tight:0};
 for(let n of [...Array.from({length:61},(_,i)=>i+12),78,90,96,108,120]){
  let [a,b,u,l]=doubleParams(n),x=cutGrid(a,b,u,l,0,0,true),M=doubleMetric(x),checks=doubleCheckReduced(x),bound=Math.floor(n*n/12-n/6+1/3+1e-6);ck(x.n===n&&x.price===bound&&M.discrete.tri.hBound===bound);
  let delta=3/16*(u+l-(n-4)/3)**2+((a-b)**2+(u-l)**2)/4;ck(Math.abs(x.price-(n*n/12-n/6+1/3-delta))<1e-8);
  st.stocks++;st.old+=n;st.t+=x.price;st.bankChecks+=checks;st.triFaces+=M.discrete.tri.faces;st.squareFaces+=M.discrete.square.faces;st.geometryDarts+=M.geometryDarts;st.maxN=Math.max(st.maxN,n);st.maxPrice=Math.max(st.maxPrice,x.price);st.tight++;
  out.push({n,a,b,u,l,t:x.price,bound,delta,checks,metric:M})
 }return {summary:st,out}
}
console.log(JSON.stringify(doubleFamily(),null,2));
