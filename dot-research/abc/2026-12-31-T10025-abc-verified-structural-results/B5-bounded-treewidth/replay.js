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


function portCoreGraph(base){
 let n=base.old.length,rot=Object.fromEntries(Object.entries(base.rot).map(([v,A])=>[v,A.slice()])),ring=[];
 for(let i=0;i<n;i++){let a=base.old[i],b=base.old[(i+1)%n],p='bd:'+((i+n-1)%n),v='bd:'+i;rot[a]=[p,v,...rot[a]];rot[v]=[a,b];ring.push(a,v)}return{rot,ring}
}


function auditBase(base){let {rot,ring}=portCoreGraph(base);return physicalAudit(base.comp,base.match,rot,base.old,ring)}


function adjacentChordBase(n,E){
 let C=[],L=E.map(()=>[]);for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)ck(!cross(...E[i],...E[j]),'outerplanar base');
 let w=directedCounterRotation(n,{E,C,L,sign:[]},true,true);ck(!w.self.length);let comp=w.D.map(([a,p,b,q])=>[a<n?'o'+a:'h'+a+':'+p,b<n?'o'+b:'h'+b+':'+q]),match=[],rot={},old=Array.from({length:n},(_,i)=>'o'+i);for(let i=0;i<n;i++)rot['o'+i]=w.rot['o'+i].slice(2);for(let i=n;i<n+w.hidden;i++){let a='h'+i+':0',b='h'+i+':1';match.push([a,b]);rot[a]=w.rot[a];rot[b]=w.rot[b]}return{old,comp,match,rot,H:w.learned}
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


function convertBase(n,G){let w=directedCounterRotation(n,G,true,true);ck(!w.self.length);let comp=w.D.map(([a,p,b,q])=>[a<n?'o'+a:'h'+a+':'+p,b<n?'o'+b:'h'+b+':'+q]),match=[],rot={},old=Array.from({length:n},(_,i)=>'o'+i);for(let i=0;i<n;i++)rot['o'+i]=w.rot['o'+i].slice(2);for(let i=n;i<n+w.hidden;i++){let a='h'+i+':0',b='h'+i+':1';match.push([a,b]);rot[a]=w.rot[a];rot[b]=w.rot[b]}return{old,comp,match,rot,H:w.learned}}


function nonbipBase(r,mass){let t=[],C=100*r*r;for(let z of[0,1])for(let i=1;i<=r;i++){let x=(i+(z?1:-1)*Math.sqrt(4*C-3*i*i))/2;t.push(BigInt(Math.round(x*1e9)))}let g=arrangementT(t);ck(g);return convertBase(2*r,{...g,sign:rectSigns(mass)})}





function K(a,b){return a<b?a+','+b:b+','+a}
function relCross(V,a,b,c,d){return cross(V.indexOf(a),V.indexOf(b),V.indexOf(c),V.indexOf(d))}
function local(V,E){let n=V.length,pos=new Map(V.map((x,i)=>[x,i])),neighbor=(a,b)=>{let d=Math.abs(pos.get(a)-pos.get(b));return d===1||d===n-1};for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){let[a,b]=E[i],[c,d]=E[j];if(relCross(V,a,b,c,d))ck(neighbor(a,c)||neighbor(a,d)||neighbor(b,c)||neighbor(b,d),'local crossing connector')}}
function comps(V,E,S){let A=new Map(V.map(v=>[v,[]]));for(let[a,b]of E)if(!S.has(a)&&!S.has(b)){A.get(a).push(b);A.get(b).push(a)}let unseen=new Set(V.filter(x=>!S.has(x))),out=[];while(unseen.size){let x=unseen.values().next().value,Q=[x];unseen.delete(x);for(let i=0;i<Q.length;i++)for(let v of A.get(Q[i]))if(unseen.has(v)){Q.push(v);unseen.delete(v)}out.push(Q)}return out;}
const sum=(A,W)=>A.reduce((s,x)=>s+(W.get(x)||0),0);
function separator(V,E,W){
 let n=V.length,tot=sum(V,W),S=new Set,mode='none',coverChecks=0,bufferChecks=0,overlap=0,pivot=null;
 if(!tot)return {S,mode,coverChecks,bufferChecks,overlap,pivot,parts:comps(V,E,S)};
 if(n<=2)return {S:new Set(V),mode:'tiny',coverChecks,bufferChecks,overlap,pivot,parts:[]};
 let pos=new Map(V.map((x,i)=>[x,i]));
 function del(a,b){for(let x of [a,b]){let i=pos.get(x);for(let d of [-1,0,1])S.add(V[(i+n+d)%n]);}}
 function arc(a,b){let i=pos.get(a),j=pos.get(b),Q=[a],g=[];while(i!==j){g.push(i);i=(i+1)%n;Q.push(V[i])}return{a,b,Q,g}}
 let light=[];
 for(let [a,b]of E){let P=arc(a,b),Q=arc(b,a),w=sum(P.Q.slice(1,-1),W),v=sum(Q.Q.slice(1,-1),W);
 if(2*w<=tot&&2*v<=tot){del(a,b);mode='balanced';break}
 ck((2*w>tot)!==(2*v>tot));let T=2*w>tot?Q:P;ck(2*sum(T.Q,W)<tot);light.push(T)
 }
 if(mode==='none'){
 mode='light';let g=n-1,h=-1,t=0;
 for(let i=0;i<n;i++){let z=t+(W.get(V[i])||0);if(2*z>=tot){if(2*z===tot){h=i;}else{pivot=V[i];S.add(pivot);h=(i+n-1)%n;}break;}t=z}
 ck(h>=0);let side=arc(V[(g+1)%n],V[h]).Q,ss=new Set(side);if(h===g&&pivot===V[0])ss=new Set(); // first point absorbs over half; no actual second sector needed
 ck(2*sum(V.filter(v=>ss.has(v)&&v!==pivot),W)<=tot);ck(2*sum(V.filter(v=>!ss.has(v)&&v!==pivot),W)<=tot);
 let B=[];
 for(let gap of [g,h]){let R=light.filter(T=>T.g.includes(gap));if(!R.length)continue;R.sort((a,b)=>b.g.length-a.g.length);let T=R[0];B.push(T);del(T.a,T.b);
 for(let F of R){let same=F.g.every(x=>T.g.includes(x));if(same)continue;ck(relCross(V,T.a,T.b,F.a,F.b),'partial overlap maximal light arcs');let U=new Set([...T.Q,...F.Q]);ck(sum([...U],W)<tot,'light union not whole');coverChecks++}
 }
 if(B.length===2&&B[0].Q.some(x=>B[1].Q.includes(x)))overlap++;
 let open=B.map(T=>new Set(T.Q.slice(1,-1)));
 for(let [a,b]of E)if(!S.has(a)&&!S.has(b)){for(let T of open){ck(T.has(a)===T.has(b),'buffer interior isolated');bufferChecks++}
 if(ss.has(a)!==ss.has(b))ck(open.some(T=>T.has(a)&&T.has(b)),'half edge lies in buffer');}
 }
 let parts=comps(V,E,S);ck(S.size<=13);for(let Q of parts)ck(2*sum(Q,W)<=tot,'half weight separator');
 return{S,mode,coverChecks,bufferChecks,overlap,pivot,parts}
}
function decomposition(V,E){
 let B=[],T=[],calls=0,depth=0,padChecks=0;
 function rec(V,E,bd,level){
 calls++;depth=Math.max(depth,level);let j=B.length;T[j]=[];let s=new Set(bd);ck(s.size<=26&&bd.every(x=>V.includes(x)));
 if(V.length<=27){B.push(V.slice());return j}
 for(let v of V){if(s.size===27)break;s.add(v)}ck(s.size===27);let W=new Map([...s].map(x=>[x,1])),R=separator(V,E,W),bag=new Set([...s,...R.S]);B.push([...bag]);ck(bag.size<=40);
 for(let C of R.parts){let U=new Set([...C,...R.S]),Q=V.filter(x=>U.has(x)),F=E.filter(e=>e.every(x=>U.has(x))),bd0=[...new Set(C.filter(v=>s.has(v)).concat([...R.S]))];ck(Q.length<V.length&&bd0.length<=26);padChecks++;let k=rec(Q,F,bd0,level+1);T[j].push(k);T[k].push(j)}
 return j
 }
 if(V.length)rec(V,E,[],1);let max=Math.max(0,...B.map(x=>x.length));ck(max<=40);ck(!B.length||T.reduce((s,Q)=>s+Q.length,0)/2===B.length-1);
 for(let[a,b]of E)ck(B.some(Q=>Q.includes(a)&&Q.includes(b)),'edge bag');
 for(let v of V){let nodes=B.map((Q,i)=>Q.includes(v)?i:-1).filter(i=>i>=0);ck(nodes.length);let S=new Set(nodes),todo=[nodes[0]],seen=new Set(todo);for(let i=0;i<todo.length;i++)for(let j of T[todo[i]])if(S.has(j)&&!seen.has(j)){seen.add(j);todo.push(j)}ck(seen.size===nodes.length,'running intersection')}
 return{width:Math.max(0,max-1),bags:B.length,calls,depth,padChecks}
}
function getCells(H,A,closed){
 let n=H.length,E=new Set;
 for(let i=0;i<n;i++){let N=A.filter(x=>H[i].has(x)||(closed&&i===x));if(N.length===2)E.add(K(...N));}
 let D=[...E].map(x=>x.split(',').map(Number)),G=[];for(let a of A)for(let b of A)if(a<b&&H[a].has(b))G.push([a,b]);
 let cells=[A.slice()];for(let [a,b]of G){let i=cells.findIndex(Q=>Q.includes(a)&&Q.includes(b)&&Math.abs(Q.indexOf(a)-Q.indexOf(b))>1&&Math.abs(Q.indexOf(a)-Q.indexOf(b))<Q.length-1);if(i<0)continue;let Q=cells[i],p=Q.indexOf(a),q=Q.indexOf(b);if(p>q)[p,q]=[q,p];cells.splice(i,1,Q.slice(p,q+1),Q.slice(q).concat(Q.slice(0,p+1)));}
 for(let e of D)ck(cells.some(Q=>e.every(x=>Q.includes(x))));
 return cells.map(Q=>{let I=new Set(D.filter(e=>e.every(x=>Q.includes(x))).map(e=>K(...e)));if(Q.length>1)for(let j=0;j<Q.length;j++)I.add(K(Q[j],Q[(j+1)%Q.length]));let F=[...I].map(x=>x.split(',').map(Number));local(Q,F);return{Q,F}})
}
function abstractLocal(n,kind){
 let V=Array.from({length:n},(_,i)=>i),E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);let adj=(a,b)=>Math.abs(a-b)===1||Math.abs(a-b)===n-1;for(let i=E.length-1;i>0;i--){let j=rnd(i+1);[E[i],E[j]]=[E[j],E[i]]}
 if(kind===1)E.sort((a,b)=>Math.min(a[1]-a[0],n-a[1]+a[0])-Math.min(b[1]-b[0],n-b[1]+b[0]));
 let F=[];for(let [a,b]of E)if(F.every(([c,d])=>!cross(a,b,c,d)||adj(a,c)||adj(a,d)||adj(b,c)||adj(b,d)))F.push([a,b]);return {V,F}
}
function controls(){
 let st={actualStocks:0,actualGround:0,actualCells:0,abstractStocks:0,sepTests:0,modes:{},maxS:0,coverChecks:0,bufferChecks:0,overlap:0,pivot:0,treeTests:0,padChecks:0,maxTreewidthCertificate:0,maxDepth:0,maxBags:0,largeTreeExample:null};
 function graph(V,F,kind){if(!V.length)return;local(V,F);for(let mode=0;mode<8;mode++){let W=new Map(V.map((v,i)=>[v,mode===0?1:mode===1?0:mode===2?+(i===0):mode===3?+(i%2===0):rnd(21)]));let R=separator(V,F,W);st.sepTests++;st.modes[R.mode]=(st.modes[R.mode]||0)+1;st.maxS=Math.max(st.maxS,R.S.size);st.coverChecks+=R.coverChecks;st.bufferChecks+=R.bufferChecks;st.overlap+=R.overlap;st.pivot+=+(R.pivot!==null)}
 let q=decomposition(V,F);st.treeTests++;st.padChecks+=q.padChecks;st.maxTreewidthCertificate=Math.max(st.maxTreewidthCertificate,q.width);st.maxDepth=Math.max(st.maxDepth,q.depth);st.maxBags=Math.max(st.maxBags,q.bags);if(!st.largeTreeExample&&q.depth>=3)st.largeTreeExample={kind,n:V.length,e:F.length,q};
 }
 function actual(kind,B){let w=auditBase(B);ck(!w.self.length);let n=B.old.length,H=Array.from({length:n},()=>new Set);for(let[a,b]of w.H){H[a].add(b);H[b].add(a)}st.actualStocks++;
 let all=Array.from({length:n},(_,i)=>i);for(let i=0;i<5;i++){let A=i===0?all:all.filter(v=>rnd(37)<25);if(!A.length)continue;st.actualGround++;for(let closed of [false,true])for(let{Q,F}of getCells(H,A,closed)){st.actualCells++;graph(Q,F,'actual-'+kind)}}}
 for(let n of [5,8,12,20,35,60,100]){for(let j=0;j<2;j++)actual('tree',treeBase(n,1+rnd(n)));let E=Array.from({length:n-1},(_,i)=>[i,i+1]);actual('path',adjacentChordBase(n,E));actual('cycle',adjacentChordBase(n,E.concat([[0,n-1]])))}
 for(let n=5;n<=18;n+=3)actual('chord',chordBase(n,Math.min(20,Math.floor(n*n/4)),n%2));
 for(let r of [3,5,7,9])actual('nonbip',nonbipBase(r,[1,r-2,1]));
 for(let n of [7,12,25,40,60,100,140])for(let kind=0;kind<2;kind++){let {V,F}=abstractLocal(n,kind);st.abstractStocks++;graph(V,F,'abstract-local')}
 return st
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(controls(),null,2));
