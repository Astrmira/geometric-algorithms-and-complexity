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
function rotationWitness(n,G,verifyRotation=true){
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
 return {ok:true,hidden:h,reaches:reaches/2,darts}
}

function residualPrice(n,E,G){
 let H=new Set(E.map(e=>e.join(','))),key=(a,b)=>[Math.min(a,b),Math.max(a,b)].join(','),Rall=new Set(H),Q=[];
 for(let c=0;c<G.C.length;c++){let [i,j]=G.C[c],[a,b]=E[i],[u,v]=E[j],Z=G.sign[c]?[a,u,b,v]:[a,v,u,b];
  let A=G.sign[c]?[a,v]:[a,u],B=G.sign[c]?[b,u]:[b,v];
  let W=A.flatMap(a=>B.map(b=>key(a,b)));ck(W.every(x=>H.has(x))&&new Set(W).size===4);Q.push(W);for(let x of W)Rall.delete(x)
 }
 let R=[...Rall].map(k=>k.split(',').map(Number)),condition=true,obstruction=null,bicliques=[];
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++)for(let [A,B]of [[[a,b],[c,d]],[[a,c],[b,d]],[[a,d],[b,c]]]){
  let W=A.flatMap(a=>B.map(b=>key(a,b)));if(!W.every(k=>H.has(k)))continue;let Z=W.filter(k=>Rall.has(k)).map(k=>k.split(',').map(Number));bicliques.push(W);
  if(Z.length&&!Z[0].some(a=>Z.every(e=>e.includes(a)))){condition=false;obstruction={A,B,Z}}
 }
 let start=0,cover=null;while(start<=n&&!cover){for(let m=0;m<1<<n;m++){let c=0;for(let v=m;v;v&=v-1)c++;if(c!==start)continue;if(R.every(([a,b])=>(m>>a&1)||(m>>b&1))){cover=Array.from({length:n},(_,i)=>i).filter(i=>m>>i&1);break}}start++}
 ck(cover);return {R,Q,condition,obstruction,cover,bicliques};
}
function residualBicliqueDP(n,R,bicliques){
 let idx=new Map(R.map((e,i)=>[e.join(','),i])),pieces=new Set;for(let a=0;a<n;a++){let m=0;for(let i=0;i<R.length;i++)if(R[i].includes(a))m|=1<<i;if(m)pieces.add(m)}
 for(let B of bicliques){let m=0;for(let e of B)if(idx.has(e))m|=1<<idx.get(e);if(m)pieces.add(m)}
 let N=1<<R.length,memo=new Int16Array(N).fill(-1);memo[0]=0;let P=[...pieces],F=R.map((_,i)=>P.filter(x=>x>>i&1));
 function dp(m){if(memo[m]>=0)return memo[m];let k=31-Math.clz32(m&-m),v=99;for(let p of F[k])v=Math.min(v,1+dp(m&~p));return memo[m]=v}
 return dp(N-1)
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

function residualWeightedDP(n,R,bicliques){
 let idx=new Map(R.map((e,i)=>[e.join(','),i])),pieces=new Map;const add=(m,c)=>{if(m)pieces.set(m,Math.min(pieces.get(m)??99,c))};
 for(let a=0;a<n;a++){let m=0;for(let i=0;i<R.length;i++)if(R[i].includes(a))m|=1<<i;add(m,1)}
 for(let B of bicliques){let m=0;for(let e of B)if(idx.has(e))m|=1<<idx.get(e);add(m,2)}
 let N=1<<R.length,Z=new Int16Array(N).fill(-1);Z[0]=0;let F=R.map((_,i)=>[...pieces].filter(([x,c])=>x>>i&1));
 function dp(m){if(Z[m]>=0)return Z[m];let k=31-Math.clz32(m&-m),v=99;for(let [p,c]of F[k])v=Math.min(v,c+dp(m&~p));return Z[m]=v}
 return dp(N-1)
}

function fullPriceAudit(n){let M=greedyPrepare(n),T=setup(n,M),N=1<<T.E.length,st={n,all:N,K23K4Free:0,feasible:0,condition:0,notCondition:0,actual:0,DP:0,darts:0,reaches:0,paid:0,forced:0,proxies:0,maxPaid:0,withCross:0,withProxy:0,withBoth:0,examples:[],notExamples:[]};
 for(let m=0;m<N;m++){if((m&262143)===262143)notify({m,...st});if(T.K.some(x=>(m&x)===x))continue;let E=T.E.filter((e,i)=>m>>i&1),A=Array.from({length:n},()=>0);for(let [a,b]of E){A[a]|=1<<b;A[b]|=1<<a}let bad=false;for(let a=0;a<n;a++)for(let b=0;b<a;b++){let q=A[a]&A[b];if(q&&(q&(q-1))&&((q&(q-1))&((q&(q-1))-1)))bad=true}if(bad)continue;st.K23K4Free++;let prior=T.prior(m),G=forcedOddPlan(n,E,M);ck(G.reason!=="outside"&&G.odd!==1&&G.odd!==2,'K23 odd');let feas=G.reason==="candidate"&&rotationWitness(n,G,false).ok;ck(feas===prior);if(!feas)continue;st.feasible++;
  let p=residualPrice(n,E,G);if(!p.condition){st.notCondition++;if(st.notExamples.length<3)st.notExamples.push({m,E,R:p.R,ob:p.obstruction})}else st.condition++;st.withCross+=+!!G.C.length;st.withProxy+=+!!p.cover.length;st.withBoth+=+!!(G.C.length&&p.cover.length);let lb=residualWeightedDP(n,p.R,p.bicliques);ck(lb===p.cover.length);st.DP++;
  if(n===6||st.feasible%43===0||!p.condition&&st.notCondition%7===0||G.C.length&&p.cover.length){let r=proxyPriceWitness(n,E,G,p);st.actual++;st.darts+=r.darts;st.reaches+=r.reaches;st.paid+=r.paid;st.forced+=r.forced;st.proxies+=r.proxies;st.maxPaid=Math.max(st.maxPaid,r.paid);if(G.C.length&&p.cover.length&&st.examples.length<5)st.examples.push({m,E,Q:p.Q,R:p.R,cover:p.cover,result:r})}
 }
 return st
}

function ringOrbitControl(k){
 let n=2*k,N=2*n+2*k,old=Array.from({length:n},(_,i)=>2*i),hidden=Array.from({length:2*k},(_,i)=>2*n+i),wires=[],matches=[],bd=[],rot=new Map,neg=x=>x^1;
 for(let i=0;i<k;i++){let p=2*n+2*i,q=p+1;matches.push([p,q]);wires.push([old[2*i],q],[old[2*i+1],p],[p,2*n+2*((i+1)%k)+1])}
 // Physical order of ring is negative then positive per pair around the disk.
 let ring=Array.from({length:2*k},(_,i)=>2*n+(i^1)),dummies=Array.from({length:n},(_,i)=>N+i);
 for(let i=0;i<n;i++){let a=old[i],v=ring[i],prev=dummies[(i+n-1)%n],next=dummies[i];rot.set(a,[prev,next,v]);rot.set(next,[a,old[(i+1)%n]]);bd.push([a,next],[next,old[(i+1)%n]]);rot.set(v,[ring[(i+1)%n],ring[(i+n-1)%n],a])}
 let all=[...wires,...matches,...bd],set=new Set(all.map(([a,b])=>[Math.min(a,b),Math.max(a,b)].join(','))),seen=new Set,F=[];
 for(let [a,L]of rot)for(let b of L){ck(set.has([Math.min(a,b),Math.max(a,b)].join(','))&&rot.get(b).includes(a));let s=a+','+b;if(seen.has(s))continue;let u=a,v=b,Z=[];do{let k=u+','+v;ck(!seen.has(k));seen.add(k);Z.push(u);let L=rot.get(v),q=L[(L.indexOf(u)+1)%L.length];u=v;v=q}while(u+','+v!==s);F.push(Z)}
 ck(seen.size===2*all.length&&rot.size-all.length+F.length===2);ck(F.some(Z=>Z.length===2*n&&Z.every(v=>old.includes(v)||dummies.includes(v))));
 let O=Array.from({length:N},()=>[]);for(let [u,v]of wires){O[u].push(neg(v));O[v].push(neg(u))}
 function path(a,b){let Q=[a],prev=new Map([[a,-1]]);for(let j=0;j<Q.length;j++)for(let v of O[Q[j]])if(!prev.has(v)){prev.set(v,Q[j]);Q.push(v)}if(!prev.has(b))return null;let P=[];for(let v=b;v>=0;v=prev.get(v))P.push(v);return P.reverse()}
 let reach=0;for(let a=0;a<n;a++)for(let b=0;b<n;b++){let r=!!path(old[a],old[b]^1);ck(r===((a%2)!==(b%2)));reach+=+r}
 let checks=0,witness=[];
 for(let p of hidden){
  let A=old.filter(a=>path(a,p)),B=old.filter(b=>path(p,b^1));ck(A.length===k&&B.length===k);
  let a=A[0],c=A[1],b=B[0],d=B[1];ck(cross(a/2,c/2,b/2,d/2));
  let pre=[path(a,p),path(c,p)],post=[path(p,b^1),path(p,d^1)],X=pre.flatMap(P=>P.slice(1,-1)),Y=post.flatMap(P=>P.slice(1,-1));
  let q=X.find(u=>Y.some(v=>u>>1===v>>1));ck(q!==undefined&&q>>1!==p>>1&&Y.includes(q)&&!Y.includes(q^1));ck(path(q,p)&&path(p,q)&&!path(p,p^1));let orbit=hidden.filter(v=>path(p,v)&&path(v,p));ck(orbit.length===k);
  checks++;if(witness.length<2)witness.push({p,q,pre,post,orbit});
 }
 return {k,n,paid:k,reach:reach/2,darts:seen.size,checks,witness}
}

function outerCover(n,R){
 if(n===0||n===1)return {size:0,cover:[],triangles:[]};if(n===2)return {size:R.length?1:0,cover:R.length?[0]:[],triangles:[]};
 const key=(a,b)=>[Math.min(a,b),Math.max(a,b)].join(','),H=new Set(R.map(e=>e.join(','))),edges=[],S=new Set;
 function add(a,b){let k=key(a,b);if(!S.has(k)){S.add(k);edges.push([Math.min(a,b),Math.max(a,b)])}}
 for(let [a,b]of R)add(a,b);for(let i=0;i<n;i++)add(i,(i+1)%n);
 ck(edges.every((e,i)=>edges.slice(i+1).every(f=>!cross(...e,...f))));
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(!S.has(key(a,b))&&edges.every(e=>!cross(a,b,...e)))add(a,b);
 let T=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)if(S.has(key(a,b))&&S.has(key(a,c))&&S.has(key(b,c)))T.push([a,b,c]);ck(T.length===n-2);
 let A=T.map((P,i)=>T.map((Q,j)=>i!==j&&P.filter(v=>Q.includes(v)).length===2?j:-1).filter(j=>j>=0)),order=[0],par=Array(T.length).fill(-1);par[0]=0;for(let i=0;i<order.length;i++){let a=order[i];for(let b of A[a])if(par[b]<0){par[b]=a;order.push(b)}}ck(order.length===T.length&&A.reduce((s,L)=>s+L.length,0)===2*(T.length-1));
 for(let v=0;v<n;v++){let B=T.map((P,i)=>P.includes(v)?i:-1).filter(i=>i>=0),Q=[B[0]],S=new Set(Q);for(let j=0;j<Q.length;j++)for(let w of A[Q[j]])if(T[w].includes(v)&&!S.has(w)){S.add(w);Q.push(w)}ck(S.size===B.length)}
 const good=(i,s)=>{let P=T[i];for(let a=0;a<3;a++)for(let b=a+1;b<3;b++)if(H.has(key(P[a],P[b]))&&!(s>>a&1)&&!(s>>b&1))return false;return true};
 const same=(i,s,j,t)=>T[i].every((v,k)=>!T[j].includes(v)||(s>>k&1)===(t>>T[j].indexOf(v)&1)),cost=(i,s)=>T[i].reduce((r,v,k)=>r+((s>>k&1)&&(i===0||!T[par[i]].includes(v))?1:0),0);
 let D=T.map(()=>Array(8).fill(Infinity)),choose=T.map(()=>Array(8));
 for(let i of [...order].reverse())for(let s=0;s<8;s++){if(!good(i,s))continue;let val=cost(i,s),child=[];for(let j of A[i])if(par[j]===i){let best=Infinity,b=-1;for(let t=0;t<8;t++)if(same(i,s,j,t)&&D[j][t]<best){best=D[j][t];b=t}if(!Number.isFinite(best)){val=Infinity;break}val+=best;child.push([j,b])}D[i][s]=val;choose[i][s]=child}
 let best=Math.min(...D[0]),s=D[0].indexOf(best),C=new Set;function collect(i,s){for(let j=0;j<3;j++)if(s>>j&1)C.add(T[i][j]);for(let [j,t]of choose[i][s])collect(j,t)}collect(0,s);let cover=[...C].sort((a,b)=>a-b);ck(cover.length===best&&R.every(([a,b])=>C.has(a)||C.has(b)));return {size:best,cover,triangles:T};
}
function genericPrice(n,edges){
 ck(Number.isInteger(n)&&n>=0);let E=edges.map(e=>{ck(e.length===2&&e.every(v=>Number.isInteger(v)&&v>=0&&v<n)&&e[0]!==e[1]);return [...e].sort((a,b)=>a-b)}).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);ck(new Set(E.map(e=>e.join(','))).size===E.length);
 let A=Array.from({length:n},()=>new Set);for(let [a,b]of E){A[a].add(b);A[b].add(a)}for(let a=0;a<n;a++)for(let b=0;b<a;b++)if([...A[a]].filter(v=>A[b].has(v)).length>=3)return {status:"outside-class",K23:[a,b]};
 for(let a=0;a<n;a++)for(let b of A[a])if(b>a)for(let c of A[b])if(c>b&&A[a].has(c))for(let d of A[c])if(d>c&&A[a].has(d)&&A[b].has(d))return {status:"outside-class",K4:[a,b,c,d]};
 if(n<2)return {status:"feasible",price:0};
 let X=E.map(e=>E.map((f,j)=>cross(...e,...f)?j:-1).filter(j=>j>=0));if(X.some((L,i)=>L.some(j=>X[j].some(k=>k!==i&&L.includes(k)))))return {status:"infeasible",reason:"crossing triangle forces K23 or self"};
 let M=greedyPrepare(n),G=forcedOddPlan(n,E,M);if(G.reason!=="candidate"||!rotationWitness(n,G,false).ok)return {status:"infeasible",reason:"unique-sign exact layout reject"};
 let H=new Set(E.map(e=>e.join(','))),Rset=new Set(H),Q=[];for(let j=0;j<G.C.length;j++){let [i,k]=G.C[j],[a,b]=E[i],[u,v]=E[k],A=G.sign[j]?[a,v]:[a,u],B=G.sign[j]?[b,u]:[b,v],W=A.flatMap(a=>B.map(b=>[Math.min(a,b),Math.max(a,b)].join(',')));ck(W.every(k=>H.has(k)));Q.push(W);for(let k of W)Rset.delete(k)}
 let R=[...Rset].map(k=>k.split(',').map(Number)),p=outerCover(n,R),r=proxyPriceWitness(n,E,G,{R,cover:p.cover},true);return {status:"feasible",price:r.paid,forced:G.C.length,residualCover:p.cover,residual:R,crossingSquares:Q,triangulation:p.triangles,actual:r}
}

function coverAudit(n){
 let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);let X=E.map(e=>E.reduce((m,f,j)=>cross(...e,...f)?m|1<<j:m,0));
 let st={n,all:1<<E.length,noncross:0,coverSum:0,maxCover:0};
 for(let m=0;m<(1<<E.length);m++){let bad=false;for(let i=0;i<E.length;i++)if((m>>i&1)&&(m&X[i])){bad=true;break}if(bad)continue;let R=E.filter((_,i)=>m>>i&1),p=outerCover(n,R),b=n;
 for(let s=0;s<1<<n;s++){if(!R.every(([a,b])=>(s>>a&1)||(s>>b&1)))continue;let c=0;for(let x=s;x;x&=x-1)c++;b=Math.min(b,c)}ck(b===p.size);st.noncross++;st.coverSum+=b;st.maxCover=Math.max(st.maxCover,b)}
 return st
}
const mode=process.argv[2]||'census6';
let out;
if(mode==='census6'||mode==='census7')out=fullPriceAudit(Number(mode.slice(-1)));
else if(mode==='rings')out=Array.from({length:9},(_,i)=>ringOrbitControl(i+2));
else if(mode==='covers')out=[5,6,7].map(coverAudit);
else if(mode==='solve-json'){let p=JSON.parse(fs.readFileSync(process.argv[3],'utf8'));out=genericPrice(p.n,p.edges)}
else throw Error('unknown mode: '+mode);
console.log(JSON.stringify(out,null,2));
