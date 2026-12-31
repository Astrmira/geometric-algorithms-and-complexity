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

function oddAudit(n,onlyOcta=false,prime=null){
 let M=greedyPrepare(n),T=n<=7?setup(n,M):null,EE=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)EE.push([a,b]);let K=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++)K.push([a,b,c,d]);
 let st={n,onlyOcta,prime:!!prime,stocks:0,K4Free:0,octa:0,checked:0,outside:0,noLocal:0,noOddSelf:0,noOcta:0,noReach:0,yes:0,withOdd:0,actual:0,flips:0,maxFlips:0,maxOdd:0,darts:0,reaches:0,hidden:0,examples:[]};
 let arr=prime??Array.from({length:1<<EE.length},(_,i)=>i);
 for(let mask of arr){st.stocks++;if(T){if(T.K.some(x=>(mask&x)===x))continue}else{let hs=new Set(EE.filter((_,i)=>Math.floor(mask/2**i)%2).map(e=>e.join(',')));if(K.some(V=>V.every((a,i)=>V.slice(i+1).every(b=>hs.has(a+','+b)))))continue}
  st.K4Free++;let oct=T?T.oct.some(x=>(mask&x)===x):false;if(onlyOcta&&!oct)continue;st.octa+=+oct;let E=EE.filter((_,i)=>Math.floor(mask/2**i)%2),G=forcedOddPlan(n,E,M);if(G.reason==="outside"){st.outside++;continue}st.checked++;
  let yes=false;if(G.reason==="no-local")st.noLocal++;else if(G.reason==="no-odd-self")st.noOddSelf++;else if(G.reason==="no-octa")st.noOcta++;else{ck(G.reason==="candidate");let R=rotationWitness(n,G);if(R.ok){yes=true;st.yes++;st.actual++;st.withOdd+=+!!G.odd;st.flips+=G.flips;st.maxFlips=Math.max(st.maxFlips,G.flips);st.maxOdd=Math.max(st.maxOdd,G.odd);st.darts+=R.darts;st.reaches+=R.reaches;st.hidden+=R.hidden;if(G.odd>1&&st.examples.length<5)st.examples.push({mask,odd:G.odd,tris:G.tris,flips:G.flips,paid:R.hidden})}else st.noReach++}
  ck(yes===(prime?true:T.prior(mask)),'odd isolated theorem mismatch');
 }
 return st;
}

function many(k){let n=6*k,M=greedyPrepare(n),E=[];for(let j=0;j<k;j++){let V=Array.from({length:6},(_,i)=>6*j+i),P=[[V[0],V[3]],[V[1],V[4]],[V[2],V[5]]],a=cp(M,...P[0],...P[1]),b=cp(M,...P[0],...P[2]),cur=+(cmp(a.x,b.x)>0),need=cur^1,miss=new Set((need?[[0,5],[1,2],[3,4]]:[[0,1],[2,3],[4,5]]).map(e=>e.join(',')));
for(let a=0;a<6;a++)for(let b=a+1;b<6;b++)if(!miss.has(a+','+b))E.push([V[a],V[b]]);
if(j>0)E.push([6*j-1,6*j]);
}
E.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let G=forcedOddPlan(n,E,M);ck(G.reason==="candidate"&&G.odd===k&&G.flips===k);let r=rotationWitness(n,G);ck(r.ok);return {n,blocks:k,odd:G.odd,flips:G.flips,edges:E.length,...r}}

let mode=process.argv[2]??'many',r;if(mode==='n6')r=oddAudit(6);else if(mode==='n7octa')r=oddAudit(7,true);else if(mode==='prime')r=oddAudit(10,false,JSON.parse(fs.readFileSync(process.argv[3],'utf8')).P);else if(mode==='many')r=[2,3,4].map(many);else throw Error('mode');console.log(JSON.stringify(r));
