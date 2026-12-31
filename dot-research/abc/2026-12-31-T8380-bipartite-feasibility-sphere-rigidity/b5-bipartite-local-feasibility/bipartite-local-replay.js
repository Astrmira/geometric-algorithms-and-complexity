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


function kpK23(n,E){
 let A=Array.from({length:n},()=>new Set);for(let [a,b]of E){A[a].add(b);A[b].add(a)}for(let a=0;a<n;a++)for(let b=0;b<a;b++)if([...A[a]].filter(v=>A[b].has(v)).length>=3)return false;return true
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



function bipClosurePlan(n,E,color,M,physical=true){
 let H=new Set(E.map(e=>e.join(','))),has=(a,b)=>a!==b&&H.has([Math.min(a,b),Math.max(a,b)].join(',')),C=[],L=E.map(()=>[]),sign=[];
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(cross(...E[i],...E[j])){
  let [a,b]=E[i],[c,d]=E[j],s=color[a]===0?a:b,t=s===a?b:a,u=color[c]===0?c:d,v=u===c?d:c;
  if(!has(s,v)||!has(u,t))return {ok:false,reason:'missing-switch'};
  let k=C.length,p=cp(M,...E[i],...E[j]);C.push([i,j]);L[i].push({k,p});L[j].push({k,p});sign.push(color[a]^color[c])
 }
 L=L.map(Z=>Z.sort((a,b)=>cmp(a.p.x,b.p.x)).map(z=>z.k));
 let w=brRotationWitness(n,{E,C,L,sign},physical);ck(w.ok,'local closure sufficient');return {ok:true,hidden:w.hidden,reaches:w.reaches,darts:w.darts??0,crossings:C.length}
}
function bipLocalCensus(n){
 let T=setup(n,greedyPrepare(n)),M=greedyPrepare(n),N=1<<T.E.length,st={n,all:N,bip:0,localYes:0,localNo:0,prior:0,actual:0,darts:0,paid:0,reaches:0,maxCross:0,physicalK23:0};
 let id=new Map(T.E.map((e,i)=>[e.join(','),i])),bit=(a,b)=>1<<id.get([Math.min(a,b),Math.max(a,b)].join(',')),X=[];
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++)X.push([bit(a,c)|bit(b,d),bit(a,b)|bit(c,d),bit(a,d)|bit(b,c)]);
 for(let m=0;m<N;m++){
  // Fast mask bipartition.
  let adj=Array(n).fill(0);for(let i=0;i<T.E.length;i++)if(m>>i&1){let [a,b]=T.E[i];adj[a]|=1<<b;adj[b]|=1<<a}
  let color=Array(n).fill(-1),bip=true;for(let a=0;a<n&&bip;a++)if(color[a]<0){color[a]=0;let Q=[a];for(let j=0;j<Q.length&&bip;j++){let u=Q[j];for(let v=0;v<n;v++)if(adj[u]>>v&1){if(color[v]<0){color[v]=1-color[u];Q.push(v)}else if(color[v]===color[u]){bip=false;break}}}}if(!bip)continue;
  st.bip++;let local=X.every(([need,x,y])=>(m&need)!==need||(m&x)===x||(m&y)===y),prior=T.prior(m);ck(local===prior,'bip local vs exact prior');st.prior+=+prior;if(!local){st.localNo++;continue}st.localYes++;
  if(n<=6||st.localYes%19===0){let E=T.E.filter((_,i)=>m>>i&1),r=bipClosurePlan(n,E,color,M,true);st.actual++;st.darts+=r.darts;st.paid+=r.hidden;st.reaches+=r.reaches;st.maxCross=Math.max(st.maxCross,r.crossings);st.physicalK23+=+!kpK23(n,E)}
 }
 return st
}
function bipOrbits(n){
 let seen=new Set,out=[];
 for(let m=1;m<(1<<(n-1));m++){let bits=Array.from({length:n},(_,i)=>+(m>>i&1)),ones=bits.reduce((z,v)=>z+v,0);if(ones>n/2)continue;let canon=Infinity;
  for(let k=0;k<n;k++)for(let s of [1,-1])for(let t of [0,1]){let z=0;for(let i=0;i<n;i++)z|=(bits[(k+s*i+n)%n]^t)<<i;canon=Math.min(canon,z)}if(seen.has(canon))continue;seen.add(canon);out.push(bits)
 }return out
}
function bipColorCensus(n){
 let M=greedyPrepare(n),orbits=bipOrbits(n),out=[];
 for(let color of orbits){let A=[],B=[];for(let i=0;i<n;i++)(color[i]?B:A).push(i);let E=A.flatMap(a=>B.map(b=>[Math.min(a,b),Math.max(a,b)])).sort((a,b)=>a[0]-b[0]||a[1]-b[1]),id=new Map(E.map((e,i)=>[e.join(','),i])),bit=(a,b)=>1<<id.get([Math.min(a,b),Math.max(a,b)].join(',')),C=[];
  for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(cross(...E[i],...E[j])){let [a,b]=E[i],[c,d]=E[j],s=color[a]===0?a:b,t=s===a?b:a,u=color[c]===0?c:d,v=u===c?d:c;C.push([(1<<i)|(1<<j),bit(s,v)|bit(u,t)])}
  let N=1<<E.length,st={n,color:color.join(''),all:N,crossConstraints:C.length,localYes:0,actual:0,bfs:0,darts:0,paid:0,reaches:0,maxCross:0};
  for(let m=0;m<N;m++)if(C.every(([q,w])=>(m&q)!==q||(m&w)===w)){st.localYes++;let F=E.filter((_,i)=>m>>i&1),physical=n<=8||st.localYes%97===0,r=bipClosurePlan(n,F,color,M,physical);st.bfs++;if(physical){st.actual++;st.darts+=r.darts}st.paid+=r.hidden;st.reaches+=r.reaches;st.maxCross=Math.max(st.maxCross,r.crossings)}
  out.push(st)
 }
 return out
}
function bipGenerated(){
 let seed=739567;function rnd(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0}
 let st={stocks:0,old:0,edges:0,closureAdds:0,paid:0,darts:0,reaches:0,maxCross:0,maxN:0,K23:0,alreadyClosed:0,notComplete:0,examples:[]};
 for(let n=8;n<=22;n+=2){let M=greedyPrepare(n);
  for(let z=0;z<100;z++){let color=Array.from({length:n},()=>rnd()&1);if(color.every(v=>v===color[0]))color[0]^=1;let A=[],B=[];for(let i=0;i<n;i++)(color[i]?B:A).push(i);
   let all=A.flatMap(a=>B.map(b=>[Math.min(a,b),Math.max(a,b)])).sort((a,b)=>a[0]-b[0]||a[1]-b[1]),id=new Map(all.map((e,i)=>[e.join(','),i])),ask=(a,b)=>id.get([Math.min(a,b),Math.max(a,b)].join(',')),C=[];
   for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++)if(cross(...all[i],...all[j])){let [a,b]=all[i],[c,d]=all[j],s=color[a]===0?a:b,t=s===a?b:a,u=color[c]===0?c:d,v=u===c?d:c;C.push([i,j,ask(s,v),ask(u,t)])}
   let Eset=new Set;for(let i=0;i<all.length;i++)if(rnd()%100<5+z%70)Eset.add(i);let old=Eset.size,changed=true;
   while(changed){changed=false;for(let [i,j,u,v]of C)if(Eset.has(i)&&Eset.has(j)){if(!Eset.has(u)){Eset.add(u);changed=true}if(!Eset.has(v)){Eset.add(v);changed=true}}}
   let E=all.filter((_,i)=>Eset.has(i)),r=bipClosurePlan(n,E,color,M,true);st.stocks++;st.old+=n;st.edges+=E.length;st.closureAdds+=E.length-old;st.paid+=r.hidden;st.darts+=r.darts;st.reaches+=r.reaches;st.maxCross=Math.max(st.maxCross,r.crossings);st.maxN=n;st.K23+=+!kpK23(n,E);st.alreadyClosed+=+(old===E.length);st.notComplete+=+(E.length<all.length);if(z===0||z===47||z===99)st.examples.push({n,color:color.join(''),initial:old,edges:E.length,...r})
  }
 }
 return st
}
function directedCounterRotation(n,G,verifyRotation=true,learn=false){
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
 let H=new Set(E.map(e=>e.join(','))),reaches=0,learned=[],self=[];for(let i=0;i<n;i++){let Q=['o'+i],S=new Set(Q);for(let j=0;j<Q.length;j++)for(let v of O.get(Q[j])||[])if(!S.has(v)){S.add(v);Q.push(v)}for(let j=0;j<n;j++){let got=S.has('z'+j),want=i!==j&&H.has(key(i,j));if(!learn&&got!==want)return {ok:false,a:i,b:j,got,want};if(got&&i===j)self.push(i);if(got&&i<j)learned.push([i,j]);reaches+=+got}}
 if(!verifyRotation)return {ok:true,hidden:h,reaches:reaches/2};
 let rot={},bd=[];
 for(let v=0;v<n;v++){let prev=N+(v+n-1)%n,next=N+v,L=oldFans[v].sort((a,b)=>((a[0]-v+n)%n)-((b[0]-v+n)%n)).map(x=>port(x[1],v));rot['o'+v]=['o'+prev,'o'+next,...L];rot['o'+next]=['o'+v,'o'+((v+1)%n)];bd.push('o'+v,'o'+next)}
 for(let v=n;v<N;v++){let L=arms.get(v).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);ck(new Set(L).size===L.length);let i=L.findIndex((w,j)=>s(v,w)===0&&s(v,L[(j+L.length-1)%L.length])===1);ck(i>=0);let B=L.slice(i).concat(L.slice(0,i)),X=B.filter(w=>s(v,w)===0),Y=B.filter(w=>s(v,w)===1);ck(X.length&&Y.length&&B.join()===X.concat(Y).join(),'noncontiguous');
  rot['h'+v+':0']=X.map(w=>port(w,v)).concat('h'+v+':1');rot['h'+v+':1']=Y.map(w=>port(w,v)).concat('h'+v+':0');pairs.push(['h'+v+':0','h'+v+':1'])
 }
 let seen=new Set,F=[],darts=0;for(let v of Object.keys(rot))for(let w of rot[v]){ck(rot[w].includes(v));darts++;let k=v+'>'+w;if(seen.has(k))continue;let a=v,b=w,Z=[];do{let j=a+'>'+b;ck(!seen.has(j));seen.add(j);Z.push(a);let L=rot[b],c=L[(L.indexOf(a)+1)%L.length];a=b;b=c}while(a+'>'+b!==k);F.push(Z)}
 ck(darts===2*(D.length+h+bd.length)&&Object.keys(rot).length-darts/2+F.length===2,'abstract flipped Euler');ck(F.some(Z=>Z.length===bd.length&&Z.every(v=>bd.includes(v))),'fixed outer');
 return {ok:true,hidden:h,reaches:reaches/2,darts,D,rot,learned,self}
}


function directedCounter(){
 let n=5,order=[4,1,3,2,0],rank=Array(n);order.forEach((a,i)=>rank[a]=i);
 let E=[[0,1],[0,3],[0,4],[1,2],[1,3],[2,3],[2,4],[3,4]],M=greedyPrepare(n),C=[],L=E.map(()=>[]),sign=[],dir=E.map(([a,b])=>rank[a]<rank[b]?[a,b]:[b,a]),H=new Set(dir.map(e=>e.join(',')));
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(cross(...E[i],...E[j])){let k=C.length,p=cp(M,...E[i],...E[j]),[a,b]=dir[i],[u,v]=dir[j];ck(H.has([a,v].join(','))&&H.has([u,b].join(',')));C.push([i,j]);L[i].push({k,p});L[j].push({k,p});sign.push(+(a!==E[i][0])^+(u!==E[j][0]))}
 L=L.map(Z=>Z.sort((a,b)=>cmp(a.p.x,b.p.x)).map(z=>z.k));let w=directedCounterRotation(n,{E,C,L,sign},true,true);ck(w.ok&&w.self.includes(3));
 let O=new Map,p=(v,s)=>v<n?'o'+v:'h'+v+':'+s,neg=x=>x.startsWith('o')?'z'+x.slice(1):x.slice(0,-1)+(x.endsWith('0')?'1':'0');function arc(u,v){let L=O.get(u)||[];L.push(v);O.set(u,L)}
 for(let [a,s,b,t]of w.D){arc(p(a,s),neg(p(b,t)));arc(p(b,t),neg(p(a,s)))}
 let P=new Map([['o3',null]]),Q=['o3'];for(let i=0;i<Q.length;i++)for(let v of O.get(Q[i])||[])if(!P.has(v)){P.set(v,Q[i]);Q.push(v)}ck(P.has('z3'));let path=[];for(let v='z3';v!==null;v=P.get(v))path.push(v);path.reverse();
 return {n,order,E,dir,C,L,sign,self:w.self,path,actualOld:w.learned,D:w.D,rot:w.rot,darts:w.darts}
}
function intervalCheck(){
 let st={masks:0,yes:0,profiles:0,maxN:0};
 for(let a=1;a<=4;a++)for(let b=1;b<=4;b++){let N=1<<(a*b);st.profiles++;st.maxN=Math.max(st.maxN,a+b);
  for(let m=0;m<N;m++){let has=(i,j)=>!!(m>>(i*b+j)&1),local=true;
   for(let i=0;i<a;i++)for(let k=i+1;k<a;k++)for(let j=0;j<b;j++)for(let l=0;l<j;l++)if(has(i,j)&&has(k,l)&&(!has(i,l)||!has(k,j)))local=false;
   let cols=Array.from({length:b},(_,j)=>j).filter(j=>Array.from({length:a},(_,i)=>i).some(i=>has(i,j))),rows=[];
   for(let i=0;i<a;i++){let ids=cols.map((j,k)=>has(i,j)?k:-1).filter(k=>k>=0);if(ids.length)rows.push(ids)}
   let monotone=rows.every((L,i)=>L.length===L.at(-1)-L[0]+1&&(!i||(rows[i-1][0]<=L[0]&&rows[i-1].at(-1)<=L.at(-1))));
   ck(monotone===local);st.masks++;st.yes+=+local
  }
 }return st
}


const mode=typeof process==='undefined'?'all':(process.argv[2]||'all');
const jobs={census6:()=>bipLocalCensus(6),census7:()=>bipLocalCensus(7),colors8:()=>bipColorCensus(8),closure:()=>bipGenerated(),interval:()=>intervalCheck(),counter:()=>directedCounter()};
if(mode==='all'){for(const [k,f]of Object.entries(jobs))console.log(k,JSON.stringify(f()));}
else {ck(jobs[mode],'unknown replay mode');console.log(JSON.stringify(jobs[mode]()));}
