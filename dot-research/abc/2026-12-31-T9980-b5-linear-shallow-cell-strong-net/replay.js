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




function key(a,b){return a<b?a+','+b:b+','+a}
function graph(B){let n=B.old.length,H=Array.from({length:n},()=>new Set);for(let[a,b]of B.H){H[a].add(b);H[b].add(a)}return H}
const mass=(A,W)=>A.reduce((s,x)=>s+W[x],0);
function directNet(H,W,num,den){
 // epsilon=num/den, exact integers. Initial atoms > epsilon W/5.
 let n=H.length,all=Array.from({length:n},(_,i)=>i),tot=mass(all,W),V=W.slice(),S=new Set,initial=[];
 for(let v of all)if(5*den*W[v]>num*tot){S.add(v);initial.push(v);V[v]=0}
 let blocks=[all],splits=[],centerAlready=0,zeroCenter=0,checks=0;
 const hit=v=>[...H[v]].some(u=>S.has(u));
 for(;;){
 let x=all.find(v=>!hit(v)&&mass([...H[v]],W)*den>=num*tot);
 if(x===undefined)break;
 let i=blocks.findIndex(Q=>Q.includes(x));ck(i>=0,'unhit selected chord endpoint');
 let B=blocks[i],p=B.indexOf(x),L=B.slice(p+1).concat(B.slice(0,p));
 ck([...H[x]].every(u=>B.includes(u)),'unhit crossing partition');
 ck(mass([...H[x]],V)===mass([...H[x]],W));
 let j=L.findIndex((u,j)=>H[x].has(u)&&10*den*mass(L.slice(0,j),V)>=3*num*tot&&10*den*mass(L.slice(j+1),V)>=3*num*tot);
 ck(j>=0,'balanced demand split exists');
 let u=L[j],A=L.slice(0,j),C=L.slice(j+1);
 centerAlready+=+S.has(x);zeroCenter+=+(V[x]===0);S.add(x);S.add(u);blocks.splice(i,1,A,C);
 splits.push({x,u,L:mass(A,V),R:mass(C,V)});
 for(let Q of blocks)for(let v of Q)if(!hit(v))for(let t of H[v]){checks++;ck(Q.includes(t),'partition reach invariant');}
 }
 ck(initial.length*num<=5*den);
 ck(splits.length<=Math.floor(10*den/(3*num))-1);
 ck(S.size<=Math.floor(5*den/num)+2*Math.floor(10*den/(3*num))-2);
 const heavy=all.filter(v=>mass([...H[v]],W)*den>=num*tot);for(let v of heavy)ck(hit(v),'net missed');
 return {S:[...S],initial,splits,centerAlready,zeroCenter,checks,heavy:heavy.length,leafMass:blocks.map(Q=>mass(Q,V))};
}
function external2(H,A){
 const n=H.length,aS=new Set(A),E=new Map,inside=new Set;
 for(let b=0;b<n;b++){
 let T=A.filter(x=>H[b].has(x));if(T.length!==2)continue;
 let k=key(...T);if(aS.has(b))inside.add(k);else if(!E.has(k))E.set(k,b);}
 return {E,inside};
}
function dGraph(H,A,st){
 let {E,inside}=external2(H,A),M=A.length,EE=[...E.keys()].map(k=>k.split(',').map(Number)),G=[];
 for(let a of A)for(let b of A)if(a<b&&H[a].has(b))G.push([a,b]);
 let D=new Set([...E.keys(),...inside]),internal=G.length,diag=0,connect=0;
 // Independent chord tests on ACTUAL learned H, not imposed synthetic edges.
 for(let g of G)for(let e of EE){st.disjointChordTests++;ck(!cross(...g,...e),'ground demand crosses external two trace');}
 for(let i=0;i<EE.length;i++)for(let j=i+1;j<EE.length;j++)if(cross(...EE[i],...EE[j])){
 let [a,b]=EE[i],[c,d]=EE[j],x=E.get(key(a,b)),y=E.get(key(c,d));
 let C=[[a,c],[a,d],[b,c],[b,d]].filter(([u,v])=>H[u].has(v));ck(C.length>0&&H[x].has(y),'crossing external two trace connector');
 let sp=[[a,c],[a,d],[b,c],[b,d]].filter(([u,v])=>cross(u,x,v,y));ck(sp.length&&sp.every(([u,v])=>H[u].has(v)),'star spoke crossing control');
 connect++;st.spokeCrosses+=sp.length;
 if(!st.crossingExample)st.crossingExample={A,H:H.flatMap((N,i)=>[...N].filter(j=>j>i).map(j=>[i,j])),a,b,c,d,x,y,connector:C,sp};
 }
 // Maximal demand chord subdivision; every cell remains in inherited order.
 let cells=[A.slice()],chosen=[];
 for(let[a,b]of G){
 let i=cells.findIndex(Q=>Q.includes(a)&&Q.includes(b)&&Math.abs(Q.indexOf(a)-Q.indexOf(b))>1&&Math.abs(Q.indexOf(a)-Q.indexOf(b))<Q.length-1);
 if(i<0)continue;let Q=cells[i],p=Q.indexOf(a),q=Q.indexOf(b);if(p>q)[p,q]=[q,p];
 cells.splice(i,1,Q.slice(p,q+1),Q.slice(q).concat(Q.slice(0,p+1)));chosen.push([a,b]);
 }
 for(let e of EE)ck(cells.some(Q=>e.every(v=>Q.includes(v))),'trace crosses subdivision');
 let cellSum=0,cellEdges=0,indMasks=0,expectedChecks=0;
 for(let Q of cells){
 let m=Q.length;cellSum+=m;if(m<=2)continue;
 let qs=new Set(Q),gd=G.filter(e=>e.every(v=>qs.has(v))),ed=EE.filter(e=>e.every(v=>qs.has(v))),boundary=(a,b)=>{let d=Math.abs(Q.indexOf(a)-Q.indexOf(b));return d===1||d===m-1};
 ck(gd.every(e=>boundary(...e)),'maximal subdivision ground edges boundary');
 ck(ed.length<=17*m,'local 17m bound');cellEdges+=ed.length;
 // Exhaustively average the local independent Bernoulli thinning on small cells.
 if(m<=9){let totalSize=0,totalEdges=0,inc=ed.map(()=>0);
 for(let mask=0;mask<1<<m;mask++){let S=new Set;for(let i=0;i<m;i++)if((mask>>i&1)&&!(mask>>((i+1)%m)&1)&&!(mask>>((i+m-1)%m)&1))S.add(Q[i]);
 let T=ed.filter(e=>e.every(v=>S.has(v)));for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++)ck(!cross(...T[i],...T[j]),'independent cell Delaunay noncrossing');
 ck(T.length<=2*S.size);totalSize+=S.size;totalEdges+=T.length;ed.forEach((e,i)=>{if(e.every(v=>S.has(v)))inc[i]++});indMasks++}
 ck(totalSize*8===m*(1<<m));ck(totalEdges<=2*totalSize);
 ed.forEach((e,i)=>{if(!boundary(...e)){ck(inc[i]*64>=(1<<m));expectedChecks++}})
 }
 }
 ck(M<3||cellSum<=3*M-6);ck(D.size<=52*M,'total linear bound');
 st.crossingPairs+=connect;st.cells+=cells.length;st.cellVertices+=cellSum;st.extEdges+=EE.length;st.totalEdges+=D.size;st.indMasks+=indMasks;st.expectedChecks+=expectedChecks;st.chosen+=chosen.length;
 if(!st.crossingBase&&connect)st.crossingBase=st.current;
 return D;
}
function depth(H,A,k){
 let P=new Set,T=new Set;for(let g of H){let F=A.filter(v=>g.has(v));if(F.length>k)continue;T.add(F.join(','));for(let i=0;i<F.length;i++)for(let j=i+1;j<F.length;j++)P.add(key(F[i],F[j]));}
 let adj=new Map(A.map(v=>[v,new Set]));for(let p of P){let[a,b]=p.split(',').map(Number);adj.get(a).add(b);adj.get(b).add(a)}
 let left=new Set(A),deg=0;while(left.size){let x=[...left].sort((a,b)=>adj.get(a).size-adj.get(b).size)[0];deg=Math.max(deg,adj.get(x).size);left.delete(x);for(let b of adj.get(x))adj.get(b).delete(x)}
 ck(P.size<=208*A.length*k);ck(deg<=416*k);
 let u=416*k+1,cap=1+A.length*(1+u+u*(u-1)/2+u*(u-1)*(u-2)/6);ck(T.size<=cap);
 return{pairs:P.size,traces:T.size,deg};
}

function bicliqueBlocks(k,a,b){
 const old=[],match=[],comp=[],rot={},P=new Map;
 function edge(u,v,A){A.push([u,v]);(rot[u]??=[]).push(v);(rot[v]??=[]).push(u)}
 for(let j=0;j<k;j++){let off=200*(a+b+1)*j,p='p:'+j,m='m:'+j;P.set(p,[off+100*(a-1),0]);P.set(m,[off+200*a+100*(b-1),0]);edge(p,m,match);
 for(let i=0;i<a+b;i++){let v='v:'+j+':'+i;old.push(v);P.set(v,[off+200*i,-100]);edge(v,i<a?p:m,comp)}}
 for(let [v,R]of Object.entries(rot))R.sort((a,b)=>Math.atan2(P.get(a)[1]-P.get(v)[1],P.get(a)[0]-P.get(v)[0])-Math.atan2(P.get(b)[1]-P.get(v)[1],P.get(b)[0]-P.get(v)[0]));
 let B={old,match,comp,rot},w=auditBase(B);ck(!w.self.length&&w.H.length===k*a*b);return {...B,H:w.H};
}
function targetedNets(){
 let results=[],splits=0,initialCenter=0,zeroCenter=0,checks=0;
 for(let k of [1,2,3,5,8])for(let a of [16,32]){let B=bicliqueBlocks(k,a,a+4),H=graph(B),n=H.length;
 for(let mode of [0,1,2]){let W=Array(n).fill(1),q=3*k;
 if(mode===1)W[0]=Math.floor(n/2);
 if(mode===2){for(let i=0;i<n;i++)if(i%4===0)W[i]=0;W[0]=0;}
 let R=directNet(H,W,1,q);ck(R.splits.length>0);splits+=R.splits.length;initialCenter+=R.centerAlready;zeroCenter+=R.zeroCenter;checks+=R.checks;results.push({k,a,b:a+4,n,q,mode,R});}
 }
 ck(initialCenter>0&&zeroCenter>0);
 return {results,splits,initialCenter,zeroCenter,checks}
}
function arbitraryControls(){
 const st={stocks:0,groundStocks:0,extEdges:0,totalEdges:0,disjointChordTests:0,crossingPairs:0,spokeCrosses:0,cells:0,cellVertices:0,chosen:0,indMasks:0,expectedChecks:0,depthTests:0,depthPairs:0,shallowTraces:0,largestDegeneracy:0,netTests:0,netPoints:0,heavy:0,balancedSplits:0,initialHeavyCenters:0,alreadySelectedCenters:0,zeroCenters:0,netCheck:0,crossingExample:null,crossingBase:null,netExample:null,current:null,kind:{}};
 function one(kind,B){let Q=auditBase(B);ck(!Q.self.length);ck(JSON.stringify(Q.H)===JSON.stringify(B.H));let H=graph(B),n=H.length;st.stocks++;st.kind[kind]=(st.kind[kind]||0)+1;st.current={kind,n,index:st.stocks};
 let all=Array.from({length:n},(_,i)=>i);
 for(let nu=0;nu<8;nu++){let A=nu===0?all:all.filter(v=>rnd(29)<(nu%3===0?12:nu%3===1?18:23));if(!A.length)continue;st.groundStocks++;
 dGraph(H,A,st);if(st.crossingBase&&!st.crossingPhysical)st.crossingPhysical=B;for(let k of [2,3,4,5]){let R=depth(H,A,k);st.depthTests++;st.depthPairs+=R.pairs;st.shallowTraces+=R.traces;st.largestDegeneracy=Math.max(st.largestDegeneracy,R.deg)}}
 for(let q of [2,3,5,7,11,17]){let W=all.map(v=>rnd(41));if(W.every(x=>!x))W[0]=1;let R=directNet(H,W,1,q);st.netTests++;st.netPoints+=R.S.length;st.heavy+=R.heavy;st.balancedSplits+=R.splits.length;st.initialHeavyCenters+=R.initial.length;st.alreadySelectedCenters+=R.centerAlready;st.zeroCenters+=R.zeroCenter;st.netCheck+=R.checks;
 if(!st.netExample&&R.splits.length>=2)st.netExample={kind,n,q,W,R,H:B.H}}
 }
 for(let n=4;n<=20;n++)for(let i=0;i<3;i++){one('tree',treeBase(n,1+rnd(n)));one('chord',chordBase(n,Math.min(24,Math.floor(n*n/4)),i%2))}
 for(let r=3;r<=12;r++)one('nonbip',nonbipBase(r,[1,r-2,1]));
 for(let j=2;j<=16;j++){let E=Array.from({length:j},(_,i)=>[2*i,2*i+1]);one('matching',adjacentChordBase(2*j,E))}
 delete st.current;st.targeted=targetedNets();return st;
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(arbitraryControls(),null,2));
