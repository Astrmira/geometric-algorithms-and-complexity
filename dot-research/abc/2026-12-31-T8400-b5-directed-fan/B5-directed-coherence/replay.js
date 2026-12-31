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


function coherentOrient(n,E,F,M,physical=true,learn=false){
 // F[i]=1 iff directed from second endpoint of sorted E[i] to first.
 let dir=E.map(([a,b],i)=>F[i]?[b,a]:[a,b]),H=new Set(dir.map(e=>e.join(','))),C=[],L=E.map(()=>[]),sign=[];
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(cross(...E[i],...E[j])){
  let [a,b]=dir[i],[c,d]=dir[j];if(!H.has(a+','+d)||!H.has(c+','+b))return {ok:false,reason:'switch'};
  let k=C.length,p=cp(M,...E[i],...E[j]);C.push([i,j]);L[i].push({k,p});L[j].push({k,p});sign.push(F[i]^F[j])
 }
 // Test fan inversion independently via radial angular order as well as physical crossed-chord order.
 let fan=null,fanControl=0;
 for(let a=0;a<n;a++)for(let i=0;i<E.length;i++){let [s,t]=dir[i];if(a===s||a===t)continue;let rel=v=>(v-a+n)%n,U=rel(s),V=rel(t),delta=U<V?1:-1,have=false,bad=null;
  for(let q=U+delta;q!==V;q+=delta){let x=(q+a)%n;if(H.has(a+','+x))have=true;if(have&&H.has(x+','+a)){bad=x;break}}
  let Z=[];for(let x=0;x<n;x++)if(H.has(a+','+x)||H.has(x+','+a)){if(cross(...E[i],a,x)){let p=cp(M,...E[i],a,x);Z.push({x,p,o:H.has(a+','+x)})}}
  Z.sort((p,q)=>cmp(p.p.x,q.p.x)*(F[i]?-1:1));let found=false,candidate=null;for(let x of Z){if(x.o)found=x.x;else if(found!==false){candidate=[a,found,x.x,s,t];break}}
  ck((bad!==null)===(candidate!==null),'fan radial/physical inequality');fanControl++;if(candidate&&!fan)fan=candidate
 }
 L=L.map(Z=>Z.sort((a,b)=>cmp(a.p.x,b.p.x)).map(z=>z.k));
 // Independently check active sheet old-source to old-negative sink (not merely undirected reach).
 let O=Array.from({length:2*n+C.length},()=>[]);for(let i=0;i<E.length;i++){let [s,t]=dir[i],Z=F[i]?[...L[i]].reverse():L[i],P=[s,...Z.map(k=>2*n+k),t+n];for(let j=1;j<P.length;j++)O[P[j-1]].push(P[j])}
 let old=0,missing=[],extra=[],self=[],extraReverse=0;
 for(let a=0;a<n;a++){let S=new Uint8Array(O.length),Q=[a];S[a]=1;for(let j=0;j<Q.length;j++)for(let v of O[Q[j]])if(!S[v]){S[v]=1;Q.push(v)}for(let b=0;b<n;b++){let got=!!S[b+n],want=H.has(a+','+b);if(got)old++;if(got!==want){if(want)missing.push([a,b]);else {extra.push([a,b]);if(a===b)self.push(a);else if(H.has(b+','+a))extraReverse++}}}}
 ck(!missing.length);ck((!!fan)===(!!extra.length),'coherent criterion vs active reach');if(fan)ck(self.length>0,'fan inversion self');
 let w=null;if(physical){w=directedCounterRotation(n,{E,C,L,sign},true,true);ck(w.ok);ck((!!fan)===(!!w.self.length),'fan literal self agree');if(!fan)ck(w.learned.length===E.length&&w.learned.every((e,i)=>e.join(',')===E[i].join(',')));}
 return {ok:!fan,reason:fan?'fan':'pass',fan,fanControl,old,extra,self,extraReverse,hidden:w?.hidden??C.length+L.filter(x=>!x.length).length,darts:w?.darts??0,physical:!!w,C:C.length,...(learn?{E,F,dir,L,sign,D:w?.D,rot:w?.rot}: {})}
}
function coherentCensus(n){
 let M=greedyPrepare(n),E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);let R=E.length,idx=new Map(E.map((e,i)=>[e.join(','),i])),bit=(a,b)=>1<<idx.get([Math.min(a,b),Math.max(a,b)].join(',')),O=[];
 for(let i=0;i<R;i++)for(let j=i+1;j<R;j++)if(cross(...E[i],...E[j])){let Y=[];for(let f=0;f<2;f++)for(let g=0;g<2;g++){let [a,b]=f?[...E[i]].reverse():E[i],[c,d]=g?[...E[j]].reverse():E[j],p=0,q=0;for(let [s,t]of [[a,d],[c,b]]){if(s<t)p|=bit(s,t);else q|=bit(s,t)}Y.push([p,q])}O.push({i,j,need:(1<<i)|(1<<j),Y})}
 let st={n,all:0,switchReject:0,closed:0,fan:0,pass:0,passActual:0,fanActual:0,fanCrossControl:0,darts:0,paid:0,activeReaches:0,activeExtra:0,extraReverse:0,maxSelf:0,fanExample:null};
 for(let m=0;m<(1<<R);m++)for(let q=m;;q=(q-1)&m){let p=m^q;st.all++;let ok=O.every(({i,j,need,Y})=>{if((m&need)!==need)return true;let [u,v]=Y[((q>>i&1)<<1)|(q>>j&1)];return (p&u)===u&&(q&v)===v});if(!ok)st.switchReject++;else {
   st.closed++;let F=E.filter((_,i)=>m>>i&1),S=E.map((_,i)=>q>>i&1).filter((_,i)=>m>>i&1),physical=n<=5||st.closed%97===0,r=coherentOrient(n,F,S,M,physical);ck(r.reason!=='switch');
   if(r.ok){st.pass++;if(physical)st.passActual++}else {st.fan++;if(physical)st.fanActual++;if(st.fanExample===null)st.fanExample=coherentOrient(n,F,S,M,true,true)}
   st.fanCrossControl+=r.fanControl;st.darts+=r.darts;st.paid+=r.hidden;st.activeReaches+=r.old;st.activeExtra+=r.extra.length;st.extraReverse+=r.extraReverse;st.maxSelf=Math.max(st.maxSelf,r.self.length)
  }if(!q)break;
 }
 return st
}

function coherentDSU(n,E,findFan=true){
 let m=E.length,id=new Map(E.map((e,i)=>[e.join(','),i])),P=Array.from({length:m},(_,i)=>i),X=Array(m).fill(0);function root(a){if(P[a]===a)return[a,0];let [r,x]=root(P[a]);X[a]^=x;P[a]=r;return[r,X[a]]}function join(a,b,c){let [p,x]=root(a),[q,y]=root(b);if(p===q)return (x^y)===c;P[q]=p;X[q]=x^y^c;return true}
 let has=(s,t)=>id.get([Math.min(s,t),Math.max(s,t)].join(',')),choose=(s,t)=>[has(s,t),+(s>t)],C=0;
 for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)if(cross(...E[i],...E[j])){C++;let[a,b]=E[i],[c,d]=E[j],U=[];
  for(let g=0;g<2;g++){let u=g?d:c,v=g?c:d,w=choose(a,v),z=choose(u,b);if(w[0]!==undefined&&z[0]!==undefined)U.push([g,w,z])}
  if(!U.length)return{ok:false,reason:'switch'};if(U.length===2)return{ok:false,reason:'K4'};
  let[g,[u,fu],[v,fv]]=U[0];if(!join(i,j,g)||!join(i,u,fu)||!join(i,v,fv))return{ok:false,reason:'parity'}
 }
 let F=E.map((_,i)=>root(i)[1]),dir=E.map(([a,b],i)=>F[i]?[b,a]:[a,b]),H=new Set(dir.map(e=>e.join(','))),fan;
 if(findFan)for(let a=0;a<n;a++)for(let[s,t]of dir){if(a===s||a===t)continue;let rel=v=>(v-a+n)%n,U=rel(s),V=rel(t),d=U<V?1:-1,seen=false;for(let q=U+d;q!==V;q+=d){let x=(q+a)%n;if(H.has(a+','+x))seen=true;if(seen&&H.has(x+','+a))return {ok:false,reason:'fan',F,dir,C}}}
 return{ok:true,reason:'pass',F,dir,C}
}
function coherentK4Census(n){
 let M=greedyPrepare(n),T=setup(n,M),all=1<<T.E.length,st={n,all,k4Free:0,prior:0,coherent:0,parity:0,fan:0,noncoherentActual:0,noncoherentNo:0,examples:[]};
 for(let m=0;m<all;m++){if(T.K.some(q=>(m&q)===q))continue;st.k4Free++;if(!T.prior(m))continue;st.prior++;let E=T.E.filter((_,i)=>m>>i&1),r=coherentDSU(n,E);
  ck(r.reason!=='K4'&&r.reason!=='switch');if(r.ok){st.coherent++;continue}
  st[r.reason]++;let old=T.test(m,false);if(old.reason==='pass'){st.noncoherentActual++;if(st.examples.length<10)st.examples.push({m,E,r,old})}else st.noncoherentNo++;
 }return st
}

function coherentScope(n){
 let M=greedyPrepare(n),T=setup(n,M),all=1<<T.E.length,X=[];
 let bit=(a,b)=>1<<T.E.findIndex(e=>e[0]===Math.min(a,b)&&e[1]===Math.max(a,b));
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++)X.push([bit(a,c)|bit(b,d),bit(a,d)|bit(b,c),bit(a,b)|bit(c,d)]);
 let st={n,local:0,prior:0,oct:0,parity:0,fan:0,scope:{},examples:{}};
 for(let m=0;m<all;m++){if(T.K.some(q=>(m&q)===q))continue;if(!X.every(([q,u,v])=>(m&q)!==q||(m&u)===u||(m&v)===v))continue;
  st.local++;let prior=T.prior(m),oct=T.oct.some(q=>(m&q)===q);st.prior+=+prior;st.oct+=+oct;let E=T.E.filter((_,i)=>m>>i&1),r=coherentDSU(n,E);
  let key=r.reason+'-prior'+(+prior)+'-oct'+(+oct);st.scope[key]=(st.scope[key]||0)+1;if(!st.examples[key])st.examples[key]={m,E,r};if(r.reason==='parity')st.parity++;if(r.reason==='fan')st.fan++;
 }return st
}

function coherentOctaCounter(){
 let n=6,E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if((a>>1)!==(b>>1))E.push([a,b]);let M=greedyPrepare(n),H=new Set(E.map(e=>e.join(','))),has=(a,b)=>H.has([Math.min(a,b),Math.max(a,b)].join(',')),C=[],L=E.map(()=>[]),sign=[];
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(cross(...E[i],...E[j])){let[a,b]=E[i],[c,d]=E[j],same=has(a,d)&&has(c,b),opp=has(a,c)&&has(b,d);ck(same!==opp);let k=C.length,p=cp(M,...E[i],...E[j]);C.push([i,j]);L[i].push({k,p});L[j].push({k,p});sign.push(+opp)}
 L=L.map(Z=>Z.sort((a,b)=>cmp(a.p.x,b.p.x)).map(z=>z.k));let w=brRotationWitness(n,{E,C,L,sign},true,false);ck(w.ok);let I=["0,3","1,4","2,5"].map(s=>E.findIndex(e=>e.join(',')===s)),Z=[[I[0],I[1]],[I[0],I[2]],[I[1],I[2]]].map(a=>C.findIndex(e=>e.join(',')===a.join(','))),p=Z.map(x=>sign[x]);ck((p[0]^p[1]^p[2])===1);return {n,E,C,L,sign,oddTriangle:{edges:I,crossings:Z,parity:p},hidden:w.hidden,darts:w.darts,reaches:w.reaches,D:w.D,rot:w.rot,dsu:coherentDSU(n,E)}
}

const mode=typeof process==='undefined'?'oriented5':(process.argv[2]||'oriented5');
const jobs={oriented5:()=>coherentCensus(5),oriented6:()=>coherentCensus(6),k4census4:()=>coherentK4Census(4),k4census5:()=>coherentK4Census(5),k4census6:()=>coherentK4Census(6),k4census7:()=>coherentK4Census(7),scope5:()=>coherentScope(5),scope6:()=>coherentScope(6),scope7:()=>coherentScope(7),octa:()=>coherentOctaCounter()};
if(mode==='all'){for(const [k,f]of Object.entries(jobs))console.log(k,JSON.stringify(f()));}else{ck(jobs[mode]);console.log(JSON.stringify(jobs[mode]()));}
