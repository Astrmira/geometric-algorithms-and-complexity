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


function arrangementT(t){let r=t.length/2,E=Array.from({length:r},(_,i)=>[i,i+r]),C=[],L=E.map(()=>[]),seen=new Set;for(let i=0;i<r;i++)for(let j=i+1;j<r;j++){let a=i,b=i+r,c=j,d=j+r,x=frac(t[a]*t[b]-t[c]*t[d],t[a]+t[b]-t[c]-t[d]),y=sub(mul(frac(t[a]+t[b]),x),frac(t[a]*t[b])),key=fmt(x)+':'+fmt(y);if(seen.has(key))return null;seen.add(key);let k=C.length;C.push([i,j]);L[i].push({k,x});L[j].push({k,x})}return {E,C,L:L.map(A=>A.sort((a,b)=>cmp(a.x,b.x)).map(z=>z.k))}}

function rectSigns(masses){let [a,b,c,d=0]=masses,r=a+b+c+d,s=[];for(let i=0;i<r;i++)for(let j=i+1;j<r;j++)s.push(+(i<a+b&&j>=a+b&&!(i>=a&&j<a+b+c)));return s}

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



function physicalAudit(comp,match,rot,old,ring,expected=null){
 const mate=new Map;for(let [a,b] of match){ck(!mate.has(a)&&!mate.has(b));mate.set(a,b);mate.set(b,a)}for(let x of old){ck(!mate.has(x));mate.set(x,'z:'+x);mate.set('z:'+x,x)}
 let O=new Map;function arc(a,b){let z=O.get(a)||[];z.push(b);O.set(a,z)}
 for(let[a,b]of comp){ck(mate.has(a)&&mate.has(b),'endpoint mate');arc(a,mate.get(b));arc(b,mate.get(a))}
 let H=[],self=[];for(let i=0;i<old.length;i++){let Q=[old[i]],S=new Set(Q);for(let j=0;j<Q.length;j++)for(let v of O.get(Q[j])||[])if(!S.has(v)){S.add(v);Q.push(v)}if(S.has(mate.get(old[i])))self.push(i);for(let j=i+1;j<old.length;j++)if(S.has(mate.get(old[j])))H.push([i,j]);}
 if(expected){ck(!self.length,'graft self');ck(JSON.stringify(H)===JSON.stringify(expected),'graft support')}
 let seen=new Set,darts=0,F=[];for(let v of Object.keys(rot))for(let w of rot[v]){ck(rot[w]?.includes(v),'twin dart');darts++;let k=v+'>'+w;if(seen.has(k))continue;let a=v,b=w,Z=[];do{let j=a+'>'+b;ck(!seen.has(j),'face walk');seen.add(j);Z.push(a);let L=rot[b],c=L[(L.indexOf(a)+1)%L.length];a=b;b=c}while(a+'>'+b!==k);F.push(Z)}
 ck(darts===2*(comp.length+match.length+ring.length),'edge count');let components=0,seenV=new Set;for(let v of Object.keys(rot))if(!seenV.has(v)){components++;let Q=[v];seenV.add(v);for(let k=0;k<Q.length;k++)for(let w of rot[Q[k]])if(!seenV.has(w)){seenV.add(w);Q.push(w)}}ck(Object.keys(rot).length-darts/2+F.length===2*components,'plane Euler components');ck(F.some(Z=>Z.length===ring.length&&Z.every(v=>ring.includes(v))),'fixed outer ring');
 return {H,self,darts,faces:F.length,paid:match.length,vertices:Object.keys(rot).length}
}

function treeBase(n,k){
 let match=[],comp=[],rot={},oldNames=[];function edge(a,b,M){M.push([a,b]);(rot[a]??=[]).push(b);(rot[b]??=[]).push(a)}
 for(let i=0;i<k;i++){edge('b:'+i+':0','b:'+i+':1',match);if(i)edge('b:'+(i-1)+':'+rnd(31)%2,'b:'+i+':'+rnd(31)%2,comp)}
 for(let i=0;i<n;i++){let o='old'+i;oldNames.push(o);edge(o,'b:'+rnd(k)+':'+rnd(31)%2,comp)}
 for(let A of Object.values(rot))for(let i=A.length-1;i>0;i--){let j=rnd(i+1);[A[i],A[j]]=[A[j],A[i]]}
 // Face of a tree visits the old leaves in cyclic order. Fix orientation by the actual boundary-ring replay.
 let start=oldNames[0],a=start,b=rot[a][0],leaf=[],count=0;do{if(oldNames.includes(a))leaf.push(a);let L=rot[b],c=L[(L.indexOf(a)+1)%L.length];a=b;b=c;count++;}while(a!==start||b!==rot[start][0]);ck(leaf.length===n&&count===2*(comp.length+match.length));
 function finish(old){let RR=Object.fromEntries(Object.entries(rot).map(([v,A])=>[v,A.slice()])),ring=[];for(let i=0;i<n;i++){let x=old[i],y=old[(i+1)%n],v='tb:'+i,p='tb:'+((i+n-1)%n);RR[x]=[p,v,...RR[x]];RR[v]=[x,y];ring.push(x,v)}return physicalAudit(comp,match,RR,old,ring)}
 let H;try{H=finish(leaf)}catch(e){leaf.reverse();H=finish(leaf)}ck(!H.self.length);return {old:leaf,match,comp,rot,H:H.H}
}


function chordBase(n,m,kind=0){
 let M=prepare(n),E=[],S=new Set,colors=Array.from({length:n},(_,i)=>kind?i%2:+(i>=Math.floor(n/2)));
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(colors[a]!==colors[b])E.push([a,b]);for(let i=E.length-1;i>0;i--){let j=rnd(i+1);[E[i],E[j]]=[E[j],E[i]]}E=E.slice(0,m);
 E.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let C=[],L=E.map(()=>[]);for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(cross(...E[i],...E[j])){let k=C.length,p=cp(M,...E[i],...E[j]);C.push([i,j]);L[i].push({k,p});L[j].push({k,p})}
 L=L.map(A=>A.sort((a,b)=>cmp(a.p.x,b.p.x)).map(x=>x.k));let sign=C.map(([i,j])=>colors[E[i][0]]^colors[E[j][0]]),w=directedCounterRotation(n,{E,C,L,sign},true,true);ck(!w.self.length);let comp=w.D.map(([a,p,b,q])=>[a<n?'o'+a:'h'+a+':'+p,b<n?'o'+b:'h'+b+':'+q]),match=[],rot={},old=Array.from({length:n},(_,i)=>'o'+i);for(let i=0;i<n;i++)rot['o'+i]=w.rot['o'+i].slice(2);for(let i=n;i<n+w.hidden;i++){let a='h'+i+':0',b='h'+i+':1';match.push([a,b]);rot[a]=w.rot[a];rot[b]=w.rot[b]}return{old,comp,match,rot,H:w.learned}
}

function portCoreGraph(base){
 let n=base.old.length,rot=Object.fromEntries(Object.entries(base.rot).map(([v,A])=>[v,A.slice()])),ring=[];
 for(let i=0;i<n;i++){let a=base.old[i],b=base.old[(i+1)%n],p='bd:'+((i+n-1)%n),v='bd:'+i;rot[a]=[p,v,...rot[a]];rot[v]=[a,b];ring.push(a,v)}return{rot,ring}
}

function normalizer(base,mode=0){
 let V=Object.keys(base.rot),old=new Set(base.old),mate=new Map;for(let [a,b]of base.match){mate.set(a,b);mate.set(b,a)}
 let macro=v=>mate.has(v)?(v<mate.get(v)?v:mate.get(v)):v,Adj=new Map;function push(x,z){let A=Adj.get(x)||[];A.push(z);Adj.set(x,A)}
 for(let k=0;k<base.comp.length;k++){let[a,b]=base.comp[k],u=macro(a),v=macro(b);push(u,{v,k});push(v,{v:u,k})}
 let Q=base.old.slice(),S=new Set(Q),F=new Set;for(let j=0;j<Q.length;j++)for(let {v,k}of Adj.get(Q[j])||[])if(!S.has(v)){S.add(v);Q.push(v);F.add(k)}
 ck(V.every(v=>S.has(macro(v))),'productive roots');ck(F.size===base.match.length,'forest comparison count');
 let {rot,ring}=portCoreGraph(base),key=(a,b)=>a<b?a+'|'+b:b+'|'+a,E=new Map(base.comp.map((e,k)=>[key(...e),k])),skel=new Set;
 for(let[a,b]of base.match)skel.add(key(a,b));for(let k of F)skel.add(key(...base.comp[k]));for(let i=0;i<ring.length;i++)skel.add(key(ring[i],ring[(i+1)%ring.length]));
 let restricted={};for(let[v,A]of Object.entries(rot))restricted[v]=A.filter(w=>skel.has(key(v,w)));
 // The inner face starts opposite the outer increasing ring face.
 let start=base.old[0],incoming='bd:0',a=incoming,b=start,corners=[],count=0;do{let L=restricted[b],w=L[(L.indexOf(a)+1)%L.length];ck(L.includes(a));corners.push({v:b,from:a,to:w});a=b;b=w;count++}while(a!==incoming||b!==start);
 ck(count===2*(skel.size)-ring.length,'forest contour face length');
 let chosen=new Map;for(let i=0;i<corners.length;i++){let c=corners[i];if(c.v.startsWith('bd:'))continue;if(old.has(c.v)){let k=base.old.indexOf(c.v);if(c.from==='bd:'+k)chosen.set(c.v,i)}else if(!chosen.has(c.v))chosen.set(c.v,i)}
 ck(chosen.size===V.length,'touch all vertices');
 // Outside pair endpoints: each incidence has an anchor near original vertex.
 const near=(k,v)=>'a:'+k+':'+v,cut=(k,v)=>'c:'+k+':'+v;
 let boundary=[],C=[],M=base.match.map(e=>e.slice());
 for(let j=0;j<base.comp.length;j++){let[u,v]=base.comp[j],a=near(j,u),b=near(j,v);C.push([u,a],[v,b]);if(F.has(j))M.push([a,b]);else{let x=cut(j,u),y=cut(j,v);M.push([a,x],[b,y]);C.push([x,y])}}
 for(let i=0;i<corners.length;i++){let {v,from,to}=corners[i];if(v.startsWith('bd:'))continue;let A=rot[v],p=A.indexOf(from),j=(p+1)%A.length;
  if(chosen.get(v)===i){
   let block=[],list=A.slice(p+1).concat(A.slice(0,p+1));if(mode&1)list.reverse();
   for(let w of list){if(w.startsWith('bd:'))continue;if(mate.get(v)===w)block.push(v);else{let k=E.get(key(v,w));ck(k!==undefined,'comparison fan');block.push(near(k,v))}}
   if(old.has(v)){if(mode&2)block.push(v);else block.unshift(v)}ck(block.filter(x=>x===v).length===1,'original vertex once');boundary.push(...block);
  }
  while(A[j]!==to){let w=A[j],k=E.get(key(v,w));ck(k!==undefined&&!F.has(k),'nonforest contour slot');boundary.push(cut(k,v));j=(j+1)%A.length}
 }
 // Reverse inner face traversal so old roots retain the prescribed CCW order.
 boundary.reverse();let pos=new Map(boundary.map((v,i)=>[v,i]));ck(pos.size===boundary.length&&boundary.length===V.length+2*base.comp.length+2*(base.comp.length-F.size),'all curve vertices');
 let O=boundary.filter(v=>old.has(v)),shift=O.indexOf(base.old[0]);ck(JSON.stringify(O.slice(shift).concat(O.slice(0,shift)))===JSON.stringify(base.old),'old cyclic order');
 const crossEdge=(e,f)=>cross(...e.map(v=>pos.get(v)),...f.map(v=>pos.get(v)));
 let noncrossC=true,noncrossM=true;for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++)if(crossEdge(C[i],C[j]))noncrossC=false;for(let i=0;i<M.length;i++)for(let j=i+1;j<M.length;j++)if(crossEdge(M[i],M[j]))noncrossM=false;
 let cutStart=boundary.indexOf(base.old[0]),B=boundary.slice(cutStart).concat(boundary.slice(0,cutStart)),gap=new Map,root=-1;for(let v of B){if(old.has(v))root++;else gap.set(v,root)}let gapok=M.every(([u,v])=>gap.get(u)===gap.get(v)&&gap.has(u)&&gap.has(v));
 return{mode,ok:noncrossC&&noncrossM&&gapok,noncrossC,noncrossM,gapok,boundary:B,C,M,F:[...F],old:base.old}
}


function graphLiteral(comp,match,old){
 const mate=new Map;for(let [a,b]of match){mate.set(a,b);mate.set(b,a)}for(let x of old){mate.set(x,'z:'+x);mate.set('z:'+x,x)}
 let O=new Map;for(let k=0;k<comp.length;k++){let[a,b]=comp[k];for(let[u,v]of [[a,mate.get(b)],[b,mate.get(a)]]){ck(v!==undefined);let A=O.get(u)||[];A.push({v,k});O.set(u,A)}}
 let H=[],self=[],used=new Set,accessible=new Set;for(let i=0;i<old.length;i++){let root=old[i],Q=[root],P=new Map([[root,null]]);for(let j=0;j<Q.length;j++)for(let {v,k}of O.get(Q[j])||[])if(!P.has(v)){P.set(v,{u:Q[j],k});Q.push(v)}for(let v of P.keys())accessible.add(v);if(P.has(mate.get(root)))self.push(i);
  for(let j=i+1;j<old.length;j++)if(P.has(mate.get(old[j]))){H.push([i,j]);let v=mate.get(old[j]);while(P.get(v)){let z=P.get(v);used.add(z.k);v=z.u}}
 }
 return{H,self,used,accessible}
}

function auditBase(base){let {rot,ring}=portCoreGraph(base);return physicalAudit(base.comp,base.match,rot,base.old,ring)}

function productive(base){
 let q=graphLiteral(base.comp,base.match,base.old);ck(!q.self.length&&JSON.stringify(q.H)===JSON.stringify(base.H));let comp=base.comp.filter((e,k)=>q.used.has(k)),V=new Set(base.old);for(let e of comp)for(let v of e)V.add(v);
 let match=base.match.filter(([a,b])=>V.has(a)||V.has(b));for(let e of match)for(let v of e)V.add(v);
 let edgeKey=(a,b)=>a<b?a+'|'+b:b+'|'+a,S=new Set(comp.concat(match).map(e=>edgeKey(...e))),rot={};for(let v of V)rot[v]=base.rot[v].filter(w=>S.has(edgeKey(v,w)));
 let out={old:base.old.slice(),H:base.H,comp,match,rot},w=auditBase(out),p=graphLiteral(comp,match,out.old);ck(!w.self.length&&JSON.stringify(w.H)===JSON.stringify(base.H));ck(match.every(e=>e.every(v=>p.accessible.has(v))),'pruned productive literals');return out
}

function normalizedPhysical(z,subdivide=false){
 let B=z.boundary,pos=new Map(B.map((v,i)=>[v,i])),comp=z.C.map(e=>e.slice()),match=z.M.map(e=>e.slice()),rot=Object.fromEntries(B.map(v=>[v,[]]));for(let[a,b]of comp){rot[a].push(b);rot[b].push(a)}for(let[v,A]of Object.entries(rot))A.sort((a,b)=>((pos.get(a)-pos.get(v)+B.length)%B.length)-((pos.get(b)-pos.get(v)+B.length)%B.length));
 for(let[a,b]of match){rot[a].push(b);rot[b].push(a)}
 if(subdivide){let out=[];for(let i=0;i<comp.length;i++){let[u,v]=comp[i],a='baseS:'+i+':0',b='baseS:'+i+':1';rot[u][rot[u].indexOf(v)]=a;rot[v][rot[v].indexOf(u)]=b;rot[a]=[u,b];rot[b]=[a,v];out.push([u,a],[b,v]);match.push([a,b])}comp=out}
 let base={old:z.old.slice(),comp,match,rot};let audit=auditBase(base);let p=graphLiteral(comp,match,base.old);ck(match.every(e=>e.every(v=>p.accessible.has(v))),'normalized productive');return {audit,base}
}

function peel(z){
 let B=z.boundary.slice(),A=new Map(B.map(v=>[v,new Set])),M=new Map,S=new Set;for(let [a,b]of z.C){A.get(a).add(b);A.get(b).add(a)}for(let [a,b]of z.M){M.set(a,b);M.set(b,a)}let trace=[],added=0,maxEdges=z.C.length;
 while(M.size){let i=B.findIndex((v,j)=>M.has(v)&&M.get(v)===B[(j+1)%B.length]);ck(i>=0,'adjacent innermost pair');let a=B[i],b=B[(i+1)%B.length],X=[...A.get(a)].filter(v=>v!==b),Y=[...A.get(b)].filter(v=>v!==a);ck(X.every(v=>!Y.includes(v)),'safe fusion from productivity');
  let newE=0;for(let x of X)for(let y of Y)if(!A.get(x).has(y)){A.get(x).add(y);A.get(y).add(x);newE++}
  for(let v of A.get(a))A.get(v).delete(a);for(let v of A.get(b))A.get(v).delete(b);A.delete(a);A.delete(b);M.delete(a);M.delete(b);B=B.filter(v=>v!==a&&v!==b);added+=newE;trace.push({a,b,left:X.length,right:Y.length,added:newE});
  // A single comparison relation at every intermediate step is the exact safe-fusion recurrence.
 }
 let H=[];for(let i=0;i<z.old.length;i++)for(let j=i+1;j<z.old.length;j++)if(A.get(z.old[i]).has(z.old[j]))H.push([i,j]);return{H,trace,added}
}

function feedbackComplete(B,i,j,fuse=false){
 let n=B.old.length;ck((i+1)%n===j);let a=B.old[i],b=B.old[j],H0=B.H.map(e=>e.slice()),X=[],Y=[];for(let [u,v] of H0){if(u===i)X.push(v);if(v===i)X.push(u);if(u===j)Y.push(v);if(v===j)Y.push(u)}
 let old=B.old.slice(),rot=Object.fromEntries(Object.entries(B.rot).map(([v,A])=>[v,A.slice()])),comp=B.comp.map(e=>e.slice()),match=B.match.map(e=>e.slice()),want=[],self=[],H=new Set(H0.map(e=>e.join()));
 if(fuse){rot[a].push(b);rot[b].push(a);match.push([a,b]);old=old.filter(v=>v!==a&&v!==b);X=X.filter(v=>v!==j);Y=Y.filter(v=>v!==i);let R=B.old.map((v,k)=>old.indexOf(v));for(let u of X)for(let v of Y)H.add([Math.min(u,v),Math.max(u,v)].join());for(let u=0;u<n;u++)if(R[u]>=0){if(H.has(u+','+u))self.push(R[u]);for(let v=u+1;v<n;v++)if(R[v]>=0&&H.has(u+','+v))want.push([R[u],R[v]])}
 }else{
  let rename=v=>v===a?'portA:0':v===b?'portB:0':v;rot=Object.fromEntries(Object.entries(rot).map(([v,A])=>[rename(v),A.map(rename)]));comp=comp.map(e=>e.map(rename));rot['portA:0'].push('portA:1');rot['portB:0'].push('portB:1');rot['portA:1']=['portA:0',a,'portB:1'];rot['portB:1']=['portB:0','portA:1',b];rot[a]=['portA:1'];rot[b]=['portB:1'];match.push(['portA:0','portA:1'],['portB:0','portB:1']);comp.push([a,'portA:1'],[b,'portB:1'],['portA:1','portB:1']);
  for(let u of X)for(let v of Y)H.add([Math.min(u,v),Math.max(u,v)].join());for(let u=0;u<n;u++){if(H.has(u+','+u))self.push(u);for(let v=u+1;v<n;v++)if(H.has(u+','+v))want.push([u,v])}
 }
 let w=auditBase({old,rot,comp,match});ck(JSON.stringify(w.H)===JSON.stringify(want)&&JSON.stringify(w.self)===JSON.stringify(self),'feedback / fusion exact physical');return {fuse,i,j,intersection:self.length,edges:w.H.length,paid:w.paid,darts:w.darts,added:fuse?null:w.H.length-H0.length}
}



function adjacentChordBase(n,E){
 let C=[],L=E.map(()=>[]);for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)ck(!cross(...E[i],...E[j]),'outerplanar base');
 let w=directedCounterRotation(n,{E,C,L,sign:[]},true,true);ck(!w.self.length);let comp=w.D.map(([a,p,b,q])=>[a<n?'o'+a:'h'+a+':'+p,b<n?'o'+b:'h'+b+':'+q]),match=[],rot={},old=Array.from({length:n},(_,i)=>'o'+i);for(let i=0;i<n;i++)rot['o'+i]=w.rot['o'+i].slice(2);for(let i=n;i<n+w.hidden;i++){let a='h'+i+':0',b='h'+i+':1';match.push([a,b]);rot[a]=w.rot[a];rot[b]=w.rot[b]}return{old,comp,match,rot,H:w.learned}
}

function explicitFeedback(){let path=adjacentChordBase(4,[[0,1],[1,2],[2,3]]),cyc=adjacentChordBase(4,[[0,1],[1,2],[2,3],[0,3]]),star=adjacentChordBase(20,[...Array.from({length:9},(_,i)=>[i,9]),[9,10],...Array.from({length:9},(_,i)=>[10,11+i])]);
 let p=feedbackComplete(path,1,2),c=feedbackComplete(cyc,1,2),q=feedbackComplete(star,9,10);ck(p.edges===4&&p.intersection===0&&p.added===1);ck(c.edges===4&&!c.intersection&&c.added===0);ck(q.added===81&&!q.intersection);
 return {path:{base:path.H,feedback:p,fusion:feedbackComplete(path,1,2,true)},cycle:{base:cyc.H,feedback:c},star:{baseEdges:star.H.length,feedback:q,fusion:feedbackComplete(star,9,10,true)}}
}


function convertBase(n,G){let w=directedCounterRotation(n,G,true,true);ck(!w.self.length);let comp=w.D.map(([a,p,b,q])=>[a<n?'o'+a:'h'+a+':'+p,b<n?'o'+b:'h'+b+':'+q]),match=[],rot={},old=Array.from({length:n},(_,i)=>'o'+i);for(let i=0;i<n;i++)rot['o'+i]=w.rot['o'+i].slice(2);for(let i=n;i<n+w.hidden;i++){let a='h'+i+':0',b='h'+i+':1';match.push([a,b]);rot[a]=w.rot[a];rot[b]=w.rot[b]}return{old,comp,match,rot,H:w.learned}}

function nonbipBase(r,mass){let t=[],C=100*r*r;for(let z of[0,1])for(let i=1;i<=r;i++){let x=(i+(z?1:-1)*Math.sqrt(4*C-3*i*i))/2;t.push(BigInt(Math.round(x*1e9)))}let g=arrangementT(t);ck(g);return convertBase(2*r,{...g,sign:rectSigns(mass)})}


function normalControls(full=false){let records=[];let st={stocks:0,tree:0,chord:0,nonbip:0,prunedPaid:0,old:0,basePaid:0,comparison:0,forest:0,rawPaid:0,legalPaid:0,initialEdges:0,rawDarts:0,legalDarts:0,fusions:0,rectAdded:0,feedbackTests:0,feedbackSafe:0,feedbackAdded:0,feedbackSelf:0,fusionTests:0,fusionSafe:0,fusionSelf:0,rows:[],first:null};
 function one(kind,B){let b=productive(B),z=normalizer(b,1);ck(z.ok,'actual normalizer noncross/gap');let w=normalizedPhysical(z),v=normalizedPhysical(z,true),p=peel(z);ck(!w.audit.self.length&&!v.audit.self.length&&JSON.stringify(b.H)===JSON.stringify(w.audit.H)&&JSON.stringify(b.H)===JSON.stringify(v.audit.H)&&JSON.stringify(b.H)===JSON.stringify(p.H),'normalization exact reach');let E=b.comp.length,t=b.match.length;ck(z.C.every(e=>!e.every(v=>z.old.includes(v))),'no surviving old comparison');ck(z.F.length===t&&z.M.length===2*E&&z.C.length===3*E-t&&w.audit.paid===2*E&&v.audit.paid===5*E-t,'normalizer counts');st.stocks++;st[kind]++;st.prunedPaid+=B.match.length-t;st.old+=b.old.length;st.basePaid+=t;st.comparison+=E;st.forest+=z.F.length;st.rawPaid+=w.audit.paid;st.legalPaid+=v.audit.paid;st.initialEdges+=z.C.length;st.rawDarts+=w.audit.darts;st.legalDarts+=v.audit.darts;st.fusions+=p.trace.length;st.rectAdded+=p.added;
  let fg=[];for(let i=0;i<b.old.length;i++){let j=(i+1)%b.old.length,f=feedbackComplete(b,i,j),g=feedbackComplete(b,i,j,true);if(full)fg.push([i,j,f.intersection,f.edges,f.paid,f.darts,f.added,g.intersection,g.edges,g.paid,g.darts]);st.feedbackTests++;if(f.intersection)st.feedbackSelf++;else{st.feedbackSafe++;st.feedbackAdded+=f.added}st.fusionTests++;if(g.intersection)st.fusionSelf++;else st.fusionSafe++}
  st.rows.push({kind,n:b.old.length,t,E,H:b.H.length,rawPaid:w.audit.paid,legalPaid:v.audit.paid,rawDarts:w.audit.darts,legalDarts:v.audit.darts,peel:p.trace.length,added:p.added});if(!st.first&&kind==='chord'&&b.old.length===6)st.first={base:b,z,peel:p.trace,H:p.H};if(full){let V=Object.keys(b.rot),ix=new Map(V.map((v,i)=>[v,i])),J=new Map(z.boundary.map((v,i)=>[v,i]));records.push({kind,base:{old:b.old.map(v=>ix.get(v)),comp:b.comp.map(e=>e.map(v=>ix.get(v))),match:b.match.map(e=>e.map(v=>ix.get(v))),rot:V.map(v=>b.rot[v].map(w=>ix.get(w))),H:b.H},normalized:{N:z.boundary.length,C:z.C.map(e=>e.map(v=>J.get(v))),M:z.M.map(e=>e.map(v=>J.get(v))),old:z.old.map(v=>J.get(v)),F:z.F,peel:p.trace.map(x=>[J.get(x.a),J.get(x.b),x.left,x.right,x.added]),H:p.H},feedbackFusion:fg});}
 }
 for(let n=4;n<=12;n++)for(let j=0;j<3;j++)one('tree',treeBase(n,1+rnd(n)));
 for(let n=4;n<=12;n++)for(let j=0;j<4;j++)one('chord',chordBase(n,Math.min(16,Math.floor(n*n/4)),j%2));
 for(let r=3;r<=10;r++){one('nonbip',nonbipBase(r,[1,r-2,1]));if(r>=6)one('nonbip',nonbipBase(r,[2,r-4,2]));}
 let rim=rimCounter(63).equal;one('nonbip',convertBase(18,{...rim.g,sign:rim.s}));
 if(full)st.records=records;return st
}



function algebraCensus(n){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);let st={n,graphs:0,FA:0,CN:0,feedbacks:0,safe:0,unsafe:0,strict:0,nonFA:0,first:null};
 for(let m=0;m<1<<E.length;m++){let A=Array(n).fill(0);for(let k=0;k<E.length;k++)if(m>>k&1){let[i,j]=E[k];A[i]|=1<<j;A[j]|=1<<i}st.graphs++;let fa=true,cn=A.every(x=>x!==0),witness=false;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let disjoint=!(A[i]&A[j]);if(disjoint){cn=false;for(let x=0;x<n;x++)if(A[i]>>x&1&&(A[x]&A[j])!==A[j])fa=false}
   st.feedbacks++;if(disjoint)st.safe++;else st.unsafe++;let strict=false,self=false;
   for(let u=0;u<n;u++){let ins=1<<u,old=-1,out=0;while(old!==ins){old=ins;for(let x=0;x<n;x++)if(ins>>x&1)out|=A[x];if(out>>i&1)ins|=1<<j;if(out>>j&1)ins|=1<<i}
    let want=A[u]|((A[u]>>i&1)?A[j]:0)|((A[u]>>j&1)?A[i]:0);ck(out===want,'single feedback exact symbolic closure');strict||=out!==A[u];self||=!!(out>>u&1);ck(!!(out>>u&1)===!!((A[u]>>i&1)&&(A[u]>>j&1)),'self intersection')
   }ck(self===!disjoint);if(disjoint&&strict){witness=true;st.strict++;if(!st.first)st.first={E:E.filter((_,k)=>m>>k&1),i,j}}
  }ck(fa===!witness,'FA universal algebraic equivalent');st.FA+=+fa;st.CN+=+cn;st.nonFA+=+!fa;
 }return st
}


function mainNorm(full=false){let explicit=explicitFeedback(),norm=normalControls(full),algebra=[2,3,4,5,6].map(algebraCensus);return{explicit,norm,algebra}}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(mainNorm(process.argv.includes('--full'))));
