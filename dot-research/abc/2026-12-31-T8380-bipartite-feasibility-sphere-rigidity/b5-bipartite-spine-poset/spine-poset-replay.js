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
}function brRotationWitness(n,G,verifyRotation=true,learn=false){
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


function spineAudit(n,E,color){
 let H=new Set(E.map(e=>e.join(','))),has=(a,b)=>a!==b&&H.has([Math.min(a,b),Math.max(a,b)].join(',')),stats={spines:0,crossSpines:0,partners:0,conflicts:0,transTests:0,maxHeight:0,maxPartners:0,chainReaches:0,abstractChains:0,shared:0,crossPartners:0};
 for(let e of E){stats.spines++;let [a,b]=color[e[0]]===0?e:[e[1],e[0]],pos=v=>(v-a+n)%n,inside=v=>pos(v)>0&&pos(v)<pos(b),P=[];
  for(let f of E)if(cross(...e,...f)){let [x,y]=inside(f[0])?f:[f[1],f[0]],s=color[x]===color[a]?x:y,t=s===x?y:x;ck(has(a,t)&&has(s,b));P.push({x,y,s,t})}
  if(!P.length)continue;stats.crossSpines++;P.sort((u,v)=>pos(u.x)-pos(v.x)||pos(u.y)-pos(v.y));let r=P.length;stats.partners+=r;stats.maxPartners=Math.max(stats.maxPartners,r);
  let C=P.map(()=>Array(r).fill(false)),rank=Array(r).fill(1);
  for(let i=0;i<r;i++)for(let j=i+1;j<r;j++){let p=P[i],q=P[j],comp=has(p.s,q.t)&&has(q.s,p.t);
   if(p.x===q.x||p.y===q.y){ck(comp);stats.shared++}
   else if(cross(p.x,p.y,q.x,q.y)){ck(comp);stats.crossPartners++}
   if(!comp){ck(pos(p.x)<pos(q.x)&&pos(p.y)>pos(q.y)&&!cross(p.x,p.y,q.x,q.y));ck(has(p.s,q.t)&&!has(q.s,p.t),'ordered threshold');C[i][j]=true;stats.conflicts++;rank[j]=Math.max(rank[j],rank[i]+1)}
  }
  for(let i=0;i<r;i++)for(let j=i+1;j<r;j++)for(let k=j+1;k<r;k++)if(C[i][j]&&C[j][k]){stats.transTests++;ck(C[i][k],'spine transitivity')}
  let h=Math.max(...rank);stats.maxHeight=Math.max(stats.maxHeight,h);
  if(r<=12){let best=0;for(let m=1;m<1<<r;m++){let Z=P.map((_,i)=>i).filter(i=>m>>i&1);if(Z.length<=best)continue;if(Z.every((i,k)=>Z.slice(k+1).every(j=>C[i][j])))best=Z.length}ck(best===h,'height vs subset')}
  let all=[[a,b]];for(let i=0;i<r;i++){all.push([a,P[i].t],[P[i].s,b],[P[i].s,P[i].t]);for(let j=0;j<r;j++)if(rank[i]<=rank[j])all.push([P[i].s,P[j].t])}
  ck(all.every(([s,t])=>has(s,t)),'chain formula');
  let O=Array.from({length:n+h},()=>[]);O[a].push(n);O[n+h-1].push(b);for(let k=0;k<h-1;k++)O[n+k].push(n+k+1);for(let i=0;i<r;i++){let p=P[i],v=n+rank[i]-1;O[p.s].push(v);O[v].push(p.t)}
  let expect=new Set(all.map(e=>e.join(','))),got=new Set;
  for(let x=0;x<n;x++)if(color[x]===color[a]){let Q=[x],S=new Set(Q);for(let j=0;j<Q.length;j++)for(let y of O[Q[j]])if(!S.has(y)){S.add(y);Q.push(y)}for(let y=0;y<n;y++)if(x!==y&&S.has(y)){ck(color[y]!==color[a]&&has(x,y),'abstract chain reach');got.add(x+','+y)}}
  ck(got.size===expect.size&&[...expect].every(x=>got.has(x)));stats.abstractChains++;stats.chainReaches+=got.size;
 }
 return stats
}
function spineBipColor(n,E){
 let A=Array.from({length:n},()=>[]),C=Array(n).fill(-1);for(let [a,b]of E){A[a].push(b);A[b].push(a)}for(let i=0;i<n;i++)if(C[i]<0){let Q=[i];C[i]=0;for(let j=0;j<Q.length;j++)for(let b of A[Q[j]])if(C[b]<0){C[b]=1-C[Q[j]];Q.push(b)}else if(C[b]===C[Q[j]])return null}
 return C
}
function spineCensus(n){
 let T=setup(n,greedyPrepare(n)),N=1<<T.E.length,st={n,all:N,feasible:0,spines:0,crossSpines:0,partners:0,conflicts:0,transTests:0,maxHeight:0,maxPartners:0,chainReaches:0,abstractChains:0,shared:0,crossPartners:0};
 for(let m=0;m<N;m++){if(!T.prior(m)){continue}let E=T.E.filter((_,i)=>m>>i&1),C=spineBipColor(n,E);if(!C)continue;st.feasible++;let a=spineAudit(n,E,C);for(let [k,v]of Object.entries(a)){if(k.startsWith('max'))st[k]=Math.max(st[k],v);else st[k]+=v}}
 return st
}
function spineChainStock(sizes){
 let r=sizes.reduce((z,x)=>z+x,0),h=sizes.length,n=2*r+2,N=n+h,a=0,b=r+1,L=Array.from({length:r},(_,i)=>i+1),R=Array.from({length:r},(_,i)=>n-1-i),layer=sizes.flatMap((v,i)=>Array(v).fill(i)),E=[[a,b]],D=[],rot={},p=(v,s)=>v<n?'o'+v:'h'+v+':'+s;
 for(let i=0;i<r;i++){E.push([a,R[i]],[L[i],b]);for(let j=0;j<r;j++)if(layer[i]<=layer[j])E.push([L[i],R[j]])}
 E=E.map(e=>[Math.min(...e),Math.max(...e)]).sort((u,v)=>u[0]-v[0]||u[1]-v[1]);let oldFan=Array(n).fill(null);
 function wire(x,s,y,t){D.push([x,s,y,t]);if(x<n){ck(oldFan[x]===null);oldFan[x]=p(y,t)}if(y<n){ck(oldFan[y]===null);oldFan[y]=p(x,s)}}
 wire(a,0,n,1);wire(n+h-1,0,b,0);
 for(let j=0;j<h;j++){let v=n+j,U=L.filter((_,i)=>layer[i]===j),W=R.filter((_,i)=>layer[i]===j),prev=j?n+j-1:a,next=j+1<h?n+j+1:b;
  if(j+1<h)wire(v,0,next,1);for(let x of U)wire(x,0,v,1);for(let y of W)wire(v,0,y,0);
  rot[p(v,1)]=[p(prev,0),...U.map(x=>p(x,0)),p(v,0)];rot[p(v,0)]=[p(next,next<n?0:1),...W.reverse().map(x=>p(x,0)),p(v,1)]
 }
 for(let i=0;i<n;i++){let prev=N+(i+n-1)%n,next=N+i;rot['o'+i]=['o'+prev,'o'+next,oldFan[i]];rot['o'+next]=['o'+i,'o'+((i+1)%n)]}
 let F=brFaces(new Map(Object.entries(rot)));ck(F.darts===2*(D.length+h+2*n)&&F.F.some(Z=>Z.length===2*n&&Z.every(x=>x.startsWith('o'))));
 const neg=x=>x.startsWith('o')?'z'+x.slice(1):x.slice(0,-1)+(x.endsWith('0')?'1':'0'),O=new Map,H=new Set(E.map(e=>e.join(',')));
 const arc=(u,v)=>{let z=O.get(u)||[];z.push(v);O.set(u,z)};
 for(let [u,s,v,t]of D){arc(p(u,s),neg(p(v,t)));arc(p(v,t),neg(p(u,s)))}
 for(let i=0;i<n;i++){let Q=['o'+i],S=new Set(Q);for(let j=0;j<Q.length;j++)for(let w of O.get(Q[j])||[])if(!S.has(w)){S.add(w);Q.push(w)}for(let j=0;j<n;j++)ck(S.has('z'+j)===(i!==j&&H.has([Math.min(i,j),Math.max(i,j)].join(','))))}
 let color=spineBipColor(n,E),st=spineAudit(n,E,color);ck(st.maxHeight===h,'chain height');return {sizes,n,paid:h,edges:E.length,darts:F.darts,st}
}
function spineLarge(){
 let chains=[],grids=[];
 for(let h=1;h<=8;h++)for(let m=1;m<=2;m++){let sizes=Array.from({length:h},(_,i)=>m+(i%2));chains.push(spineChainStock(sizes))}
 for(let a=3;a<=4;a++)for(let b=3;b<=4;b++)for(let u=0;u<=1;u++){let x=cutGrid(a,b,u,u,0,0,true);let c=spineBipColor(x.n,x.E),st=spineAudit(x.n,x.E,c);grids.push({a,b,u,n:x.n,price:x.price,st})}
 let st={chains:chains.length,grids:grids.length,partners:0,spines:0,transTests:0,conflicts:0,chainsChecked:0,maxHeight:0,maxPartners:0,shared:0,crossPartners:0};for(let z of [...chains,...grids]){for(let k of ['partners','spines','transTests','conflicts','shared','crossPartners'])st[k]+=z.st[k];st.chainsChecked+=z.st.abstractChains;st.maxHeight=Math.max(st.maxHeight,z.st.maxHeight);st.maxPartners=Math.max(st.maxPartners,z.st.maxPartners)}return {summary:st,chains,grids}
}
function spineCounter(){
 let n=8,E=[[0,4],[1,7],[2,6],[3,5],[3,7]],M=greedyPrepare(n),C=[],L=E.map(()=>[]);
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(cross(...E[i],...E[j])){let k=C.length,p=cp(M,...E[i],...E[j]);C.push([i,j]);L[i].push({k,p});L[j].push({k,p})}L=L.map(Z=>Z.sort((a,b)=>cmp(a.p.x,b.p.x)).map(z=>z.k));
 let sign=[0,0,0,1,1],w=brRotationWitness(n,{E,C,L,sign},true,true);
 ck(w.ok);let H=w.learned,has=(a,b)=>H.some(e=>e[0]===Math.min(a,b)&&e[1]===Math.max(a,b)),expected=[[0,3],[0,4],[0,5],[0,6],[0,7],[1,3],[1,4],[1,5],[1,6],[1,7],[2,3],[2,4],[2,5],[2,6],[3,4],[3,5],[3,7],[4,7],[5,7],[6,7]];
 ck(H.join('|')===expected.join('|')&&H.length===20);for(let i=1;i<=3;i++){let [s,t]=E[i];ck(has(0,t)&&has(s,4)&&!(has(0,s)&&has(t,4)),'forced forward')}
 let comp=(i,j)=>has(E[i][0],E[j][1])&&has(E[j][0],E[i][1]),compat=[comp(1,2),comp(1,3),comp(2,3)];ck(!compat[0]&&compat[1]&&!compat[2]);
 return {E,C,L,sign,H,compat,forced:true,D:w.D,rot:w.rot,darts:w.darts,paid:w.hidden}
}
function spineC5Search(){
 let r=5,n=2*r+2,L=Array.from({length:r},(_,i)=>i+1),R=Array.from({length:r},(_,i)=>n-1-i),base=[[0,r+1],...L.map((x,i)=>[x,R[i]])],M=greedyPrepare(n),pairs=[];for(let i=0;i<r;i++)for(let j=i+1;j<r;j++)pairs.push([i,j]);
 let seed=1473;function rr(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0}
 let st={tried:0,feas:0,forced:0,patterns:new Set,c5:0},example=null;
 for(let mask=1;mask<1<<pairs.length;mask++){
  let rev=pairs.filter((_,i)=>mask>>i&1),E=[...base,...rev.map(([i,j])=>[L[j],R[i]])],C=[],Z=E.map(()=>[]),fixed=[];
  for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(cross(...E[i],...E[j])){let k=C.length,p=cp(M,...E[i],...E[j]);C.push([i,j]);Z[i].push({k,p});Z[j].push({k,p});fixed.push(i===0?(j>r?1:0):-1)}
  Z=Z.map(L=>L.sort((a,b)=>cmp(a.p.x,b.p.x)).map(z=>z.k));let K=fixed.map((s,i)=>s<0?i:-1).filter(i=>i>=0),count=K.length<=8?1<<K.length:256;
  for(let m=0;m<count;m++){let sign=[...fixed],bits=K.length<=8?m:rr();for(let i=0;i<K.length;i++)sign[K[i]]=bits>>(i%31)&1;st.tried++;let w=brRotationWitness(n,{E,C,L:Z,sign},true,true);if(!w.ok)continue;st.feas++;let H=new Set(w.learned.map(e=>e.join(','))),has=(a,b)=>H.has([Math.min(a,b),Math.max(a,b)].join(',')),F=pairs.filter(([i,j])=>has(L[i],R[j])&&has(L[j],R[i])),key=F.map(e=>e.join(',')).join(';');st.patterns.add(key);
   let forced=L.every((a,i)=>!has(0,a)||!has(r+1,R[i]));if(forced)st.forced++;
   let deg=Array(r).fill(0);for(let [a,b]of F){deg[a]++;deg[b]++}if(deg.every(d=>d===2)){st.c5++;example={rev,E,C,Z,sign,F,H:w.learned,forced,D:w.D,rot:w.rot};return {...st,patterns:st.patterns.size,example}}
  }
 }
 return {...st,patterns:st.patterns.size,example}
}
let mode=process.argv[2]||'census6',out;
if(mode==='census6'||mode==='census7')out=spineCensus(Number(mode.slice(-1)));
else if(mode==='large')out=spineLarge();
else if(mode==='counter')out=spineCounter();
else if(mode==='c5-search')out=spineC5Search();
else throw Error('unknown mode '+mode);console.log(JSON.stringify(out,null,2));
