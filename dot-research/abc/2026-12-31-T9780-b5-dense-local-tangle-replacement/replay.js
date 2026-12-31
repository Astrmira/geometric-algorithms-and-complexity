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


function learned(r,G,s){let n=2*r,O=Array.from({length:2*n+2*G.C.length},()=>[]),{E,C,L}=G;let id=(i,k,d)=>2*n+2*k+(d^(C[k][1]===i?s[k]:0));
 for(let i=0;i<r;i++){let[a,b]=E[i],P=[a,...L[i].map(k=>id(i,k,0)),b+n],Q=[b,...L[i].slice().reverse().map(k=>id(i,k,1)),a+n];for(let X of [P,Q])for(let j=1;j<X.length;j++)O[X[j-1]].push(X[j])}
 let self=[],H=[];for(let a=0;a<n;a++){let Q=[a],S=new Set(Q);for(let j=0;j<Q.length;j++)for(let v of O[Q[j]])if(!S.has(v)){S.add(v);Q.push(v)}if(S.has(a+n))self.push(a);for(let b=a+1;b<n;b++)if(S.has(b+n))H.push([a,b])}return {self,H}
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

function arrangementsGeneral(E,t){
 let r=E.length,C=[],L=E.map(()=>[]),ix=Array.from({length:r},()=>Array(r).fill(-1));for(let i=0;i<r;i++)for(let j=i+1;j<r;j++)if(cross(...E[i],...E[j])){let[a,b]=E[i],[c,d]=E[j],x=frac(t[a]*t[b]-t[c]*t[d],t[a]+t[b]-t[c]-t[d]);let k=C.length;C.push([i,j]);ix[i][j]=ix[j][i]=k;L[i].push({k,x});L[j].push({k,x})}
 L=L.map(A=>A.sort((x,y)=>cmp(x.x,y.x)).map(x=>x.k));let key=L=>L.map(a=>a.join(',')).join('|'),Q=[L],S=new Map([[key(L),0]]),links=[],tri=[];for(let i=0;i<r;i++)for(let j=i+1;j<r;j++)for(let k=j+1;k<r;k++)if(ix[i][j]>=0&&ix[i][k]>=0&&ix[j][k]>=0)tri.push([[i,ix[i][j],ix[i][k]],[j,ix[i][j],ix[j][k]],[k,ix[i][k],ix[j][k]]]);
 for(let i=0;i<Q.length;i++){let L=Q[i],A=[];for(let T of tri){let p=T.map(([i,j,k])=>[i,L[i].indexOf(j),L[i].indexOf(k)]);if(p.some(([i,j,k])=>Math.abs(j-k)!==1))continue;let W=L.slice();for(let [i,j,k] of p){W[i]=W[i].slice();[W[i][j],W[i][k]]=[W[i][k],W[i][j]]}let z=key(W);if(!S.has(z)){S.set(z,Q.length);Q.push(W)}A.push({to:S.get(z),triangle:T.map(v=>v[0]),edges:[T[0][1],T[0][2],T[1][2]]})}links.push(A)}
 return {G:Q.map(L=>({E,C,L})),links,tri};
}

function matchings(n,cb){function go(A,E){if(!A.length){cb(E);return}let a=A[0];for(let j=1;j<A.length;j++){let b=A[j];go(A.filter(x=>x!==a&&x!==b),E.concat([[a,b]]))}}go(Array.from({length:n},(_,i)=>i),[])}

function rimCounter(order=0,mask=63){
 let labels=[],raw=[];for(let i=0;i<6;i++){labels.push('o'+i);let L=[];if(mask>>((i+1)%6)&1)L.push('s'+((i+1)%6));if(mask>>((i+5)%6)&1)L.push('e'+((i+5)%6));if(order>>i&1)L.reverse();labels.push(...L)}
 let index=new Map(labels.map((x,i)=>[x,i])),Eraw=[];for(let i=0;i<3;i++)Eraw.push({e:[index.get('o'+i),index.get('o'+(i+3))],core:i});for(let i=0;i<6;i++)if(mask>>i&1){let start=index.get('s'+i),end=index.get('e'+i);Eraw.push({e:[start,end].sort((a,b)=>a-b),connector:i,start,end})}Eraw.sort((a,b)=>a.e[0]-b.e[0]);let E=Eraw.map(q=>q.e),r=E.length,t=prepare(2*r).t,gset=arrangementsGeneral(E,t),g=gset.G[0],T=Eraw.map((q,i)=>q.core===undefined?-1:i).filter(i=>i>=0);
 let cIndex=gset.links[0].find(x=>x.triangle.every(i=>T.includes(i)));if(!cIndex)return {order,mask,r,noEmpty:true};
 let h=gset.G[cIndex.to],fix=g.C.map(([i,j],k)=>{
  let a=Eraw[i],b=Eraw[j];if(a.core!==undefined&&b.core!==undefined)return +(a.core===0&&b.core===2);
  if(a.core===undefined&&b.core===undefined)return null;
  let u=a.core!==undefined?a:b,v=a.core!==undefined?b:a,arm=[v.connector,(v.connector+1)%6].find(x=>x%3===u.core);ck(arm!==undefined,'radial arm');
  let dc=+(arm>=3),dv=+(v.start!==v.e[0]);return dc^dv^(arm===v.connector?0:1)
 }),F=fix.map((v,i)=>v===null?i:-1).filter(i=>i>=0),s=fix.slice(),st={order,mask,r,cross:g.C.length,free:F.length,layouts:gset.G.length,both:0,best:null,equal:null};
 for(let z=0;z<1<<F.length;z++){for(let i=0;i<F.length;i++)s[F[i]]=z>>i&1;let a=learned(r,g,s),b=learned(r,h,s);if(a.self.length||b.self.length)continue;st.both++;let A=new Set(a.H.map(e=>e.join())),B=new Set(b.H.map(e=>e.join())),diff=[...A].filter(e=>!B.has(e)).length+[...B].filter(e=>!A.has(e)).length;
 if(!st.best||diff<st.best.diff)st.best={s:s.slice(),diff,A:a.H.length,B:b.H.length};if(diff===0){st.equal={g,h,s:s.slice(),H:a.H,labels,t:t.map(String)};break}}
 return st
}



function outsideTriangle(r,g,s,T){
 const n=2*r,m=g.C.length,offset=2*n+2*m,N=offset+12,O=Array.from({length:N},()=>[]);
 const neg=v=>v<n?v+n:v<2*n?v-n:v^1,port=(a,b=0)=>offset+2*a+b,id=(i,k,d)=>2*n+2*k+(d^(g.C[k][1]===i?s[k]:0));
 const arc=(a,b)=>{O[a].push(b);O[neg(b)].push(neg(a))};
 const path=Z=>{for(let j=1;j<Z.length;j++)arc(Z[j-1],Z[j])};
 const M=new Map(T.map((i,j)=>[i,j])),localCross=new Set(g.C.map(([a,b],k)=>M.has(a)&&M.has(b)?k:-1).filter(k=>k>=0));
 for(let i=0;i<r;i++){let [a,b]=g.E[i],A=g.L[i];if(!M.has(i)){path([a,...A.map(k=>id(i,k,0)),b+n]);continue}
  let u=A.findIndex(k=>localCross.has(k)),v=A.findLastIndex(k=>localCross.has(k)),j=M.get(i);ck(u>=0&&v===u+1,'empty triangle split');
  path([a,...A.slice(0,u).map(k=>id(i,k,0)),port(j)]);
  path([port(j+3,1),...A.slice(v+1).map(k=>id(i,k,0)),b+n]);
 }
 function bfs(a){let Q=[a],S=new Set(Q);for(let i=0;i<Q.length;i++)for(let w of O[Q[i]])if(!S.has(w)){S.add(w);Q.push(w)}return S}
 let P=[],H=[],self=[],reentry=[];for(let a=0;a<n;a++){let S=bfs(a),A=[];if(S.has(a+n))self.push(a);for(let b=a+1;b<n;b++)if(S.has(b+n))H.push([a,b]);for(let i=0;i<6;i++)if(S.has(port(i)))A.push(i);P.push(A)}
 for(let i=0;i<6;i++){let S=bfs(port(i,1));for(let j=0;j<6;j++)if(S.has(port(j)))reentry.push([i,j]);}
 for(let i=0;i<3;i++){ck(P[g.E[T[i]][0]].includes(i));ck(P[g.E[T[i]][1]].includes(i+3))}
 let K=[...localCross].sort((a,b)=>a-b),mi=new Map(K.map((k,j)=>[k,j])),L=T.map(i=>g.L[i].filter(k=>localCross.has(k)).map(k=>mi.get(k))),C=K.map(k=>g.C[k].map(i=>M.get(i))),sgn=K.map(k=>s[k]),E=[[0,3],[1,4],[2,5]],A=learned(3,{E,C,L},sgn),B=learned(3,{E,C,L:L.map(Z=>Z.slice().reverse())},sgn);
 ck(!A.self.length&&!B.self.length,'local noself pair');
 return {P,H,self,reentry,localA:A.H,localB:B.H};
}

function applyExterior(ex,H){let K=new Set(H.map(e=>e.join())),S=new Set(ex.H.map(e=>e.join())),self=new Set(ex.self),n=ex.P.length,R=[];
 function pair(i,j){for(let a of ex.P[i])for(let b of ex.P[j])if(a!==b&&K.has([Math.min(a,b),Math.max(a,b)].join()))return true;return false}
 for(let i=0;i<n;i++){if(pair(i,i))self.add(i);for(let j=i+1;j<n;j++)if(S.has([i,j].join())||pair(i,j))R.push([i,j]);}
 return{H:R,self:[...self].sort((a,b)=>a-b)}
}

function checkLocalFlip(r,g,h,s,T){
 let ex=outsideTriangle(r,g,s,T),A=learned(r,g,s),B=learned(r,h,s),same=JSON.stringify(A.H)===JSON.stringify(B.H),both=!A.self.length&&!B.self.length,neutral=null;
 if(ex.reentry.length)ck(A.self.length&&B.self.length,'reentrant forces self in both');
 else{let a=applyExterior(ex,ex.localA),b=applyExterior(ex,ex.localB);ck(JSON.stringify(a)===JSON.stringify({H:A.H,self:A.self})&&JSON.stringify(b)===JSON.stringify({H:B.H,self:B.self}),'external composition exact');
  let single=ex.P.every(Z=>Z.length<=1);ck(both===(!ex.self.length&&single),'both iff independent union');
  if(both){let D=new Set(ex.localA.map(e=>e.join()));for(let e of ex.localB){let z=e.join();if(D.has(z))D.delete(z);else D.add(z)}ck(D.size===6,'local differing cycle');let H=new Set(ex.H.map(e=>e.join()));neutral=true;
    for(let i=0;i<ex.P.length;i++)for(let j=i+1;j<ex.P.length;j++)if(ex.P[i].length&&ex.P[j].length&&D.has([Math.min(ex.P[i][0],ex.P[j][0]),Math.max(ex.P[i][0],ex.P[j][0])].join())&&!H.has([i,j].join()))neutral=false;ck(neutral===same,'neutral iff exterior masks');
  }
 }
 return{reentry:ex.reentry.length>0,both,neutral,externals:ex,A,B}
}

function exteriorControls(r,sample=0){let t=prepare(2*r).t,st={r,stocks:0,signs:0,flips:0,reentrant:0,reentrantFree:0,both:0,neutral:0,exact:0,firstNeutral:null,firstReentry:null},cur=0;
 matchings(2*r,E=>{cur++;if(sample&&cur%sample)return;st.stocks++;let {G,links,tri}=arrangementsGeneral(E,t),m=G[0].C.length;if(!tri.length)return;
 for(let j=0;j<1<<m;j++){let s=Array.from({length:m},(_,i)=>j>>i&1);if(tri.some(T=>{let [a,b,c]=[T[0][1],T[0][2],T[1][2]].map(i=>s[i]);return(a^b^c)&&!(a===0&&b===1&&c===0)}))continue;st.signs++;
  for(let i=0;i<G.length;i++)for(let {to,triangle,edges} of links[i])if(i<to&&(s[edges[0]]^s[edges[1]]^s[edges[2]])){st.flips++;let q=checkLocalFlip(r,G[i],G[to],s,triangle);if(q.reentry){st.reentrant++;if(!st.firstReentry)st.firstReentry={g:G[i],h:G[to],s,triangle,ex:q.externals,reentry:q.externals.reentry,self:[q.A.self,q.B.self]}}else{st.reentrantFree++;st.exact+=2}if(q.both)st.both++;if(q.neutral){st.neutral++;if(!st.firstNeutral)st.firstNeutral={g:G[i],h:G[to],s,triangle,ex:q.externals}}}
 }
 });return st
}

function rimExteriorControl(){let B=rimCounter(63).equal,T=B.g.E.map((e,i)=>e.every(v=>B.labels[v][0]==='o')?i:-1).filter(i=>i>=0),q=checkLocalFlip(B.g.E.length,B.g,B.h,B.s,T);ck(q.both&&q.neutral&&!q.reentry);return {T,g:B.g,h:B.h,s:B.s,ex:q.externals,H:q.A.H,labels:B.labels,t:B.t}}



function coreSixSaturated(){
 let E=[[0,9],[1,4],[2,7],[3,10],[5,8],[6,11]],s=[0,1,0,1,0,0,1,0,0],L=[[1,0],[2,3],[2,4,6,5],[3,4,7,0],[8,5],[8,6,7,1]],T=[2,3,5],t=prepare(12).t,A=arrangementsGeneral(E,t),i=A.G.findIndex(g=>JSON.stringify(g.L)===JSON.stringify(L));ck(i>=0);let f=A.links[i].find(x=>x.triangle.join()===T.join());ck(f);let g=A.G[i],h=A.G[f.to],q=checkLocalFlip(6,g,h,s,T);ck(q.both&&!q.neutral&&!q.reentry);
 let w=directedCounterRotation(12,{...g,sign:s},true,true),v=directedCounterRotation(12,{...h,sign:s},true,true);ck(!w.self.length&&!v.self.length&&JSON.stringify(w.learned)===JSON.stringify(q.A.H)&&JSON.stringify(v.learned)===JSON.stringify(q.B.H));
 let Z=T.flatMap(i=>E[i]).sort((a,b)=>a-b),H=new Set(q.A.H.map(e=>e.join()));for(let a=0;a<Z.length;a++)for(let b=a+1;b<Z.length;b++)ck(H.has([Z[a],Z[b]].join()),'six original ports saturated');
 return{E,s,T,g,h,t:t.map(String),ex:q.externals,H1:q.A.H,H2:q.B.H,rotation:[{paid:w.hidden,darts:w.darts},{paid:v.hidden,darts:v.darts}]}
}

function abstractCN(){
 let st={stocks:0,withReentry:0,noReentry:0,self:0,noself:0,exact:0};
 for(let mode=0;mode<2;mode++)for(let t=0;t<300;t++){
  let p=3+rnd(7),n=p+3+rnd(9),b=2*n,h=b+2*p,N=h+6,neg=x=>x<n?x+n:x<2*n?x-n:x^1,O=Array.from({length:N},()=>[]),inner=[];
  const add=(u,v)=>{O[u].push(v);O[neg(v)].push(neg(u))},pin=i=>b+2*i;
  for(let i=0;i<p;i++)add(i,pin(i));for(let i=p;i<n;i++){for(let j=0;j<p;j++)if(rnd(7)===0)add(i,pin(j))}
  for(let j=0;j<n*n/6;j++){let x=rnd(n),y=rnd(n);if(x!==y)add(x,y+n)}
  if(mode){for(let j=0;j<6;j++){let x=rnd(N),y=rnd(N);if(x!==y)add(x,y)}}
  let colors=Array.from({length:p},(_,i)=>i%3);for(let i=0;i<p;i++)for(let j=i+1;j<p;j++)if(colors[i]!==colors[j])inner.push([i,j]);
  const bfs=(a,adj=O)=>{let Q=[a],S=new Set(Q);for(let i=0;i<Q.length;i++)for(let w of adj[Q[i]])if(!S.has(w)){S.add(w);Q.push(w)}return S};
  let P=[],H=[],self=[],reentry=[];for(let i=0;i<n;i++){let S=bfs(i);P.push(Array.from({length:p},(_,j)=>j).filter(j=>S.has(pin(j))));if(S.has(i+n))self.push(i);for(let j=i+1;j<n;j++)if(S.has(j+n))H.push([i,j])}for(let i=0;i<p;i++){let S=bfs(pin(i)^1);for(let j=0;j<p;j++)if(S.has(pin(j)))reentry.push([i,j])}
  let A=O.map(Z=>Z.slice());for(let [i,j] of inner){A[pin(i)].push(pin(j)^1);A[pin(j)].push(pin(i)^1)}let fullH=[],fullSelf=[];for(let i=0;i<n;i++){let S=bfs(i,A);if(S.has(i+n))fullSelf.push(i);for(let j=i+1;j<n;j++)if(S.has(j+n))fullH.push([i,j])}
  st.stocks++;if(fullSelf.length)st.self++;else st.noself++;if(reentry.length){st.withReentry++;ck(fullSelf.length,'abstract CN forces self')}else{st.noReentry++;let ex=applyExterior({P,H,self},inner);ck(JSON.stringify(ex)===JSON.stringify({H:fullH,self:fullSelf}),'abstract exact composition');st.exact++}
 }return st
}

function mainExt(){let rim=rimExteriorControl(),six=coreSixSaturated(),small=exteriorControls(5),sample=exteriorControls(6,7),abstract=abstractCN();return {rim,six,small,sample,abstract}}

if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(mainExt()));
