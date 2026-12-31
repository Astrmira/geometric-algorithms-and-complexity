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

function bit(x){return 1<<x}
function pc(x){let t=0;for(;x;x&=x-1)t++;return t}
function ds(N){let P=Array.from({length:N},(_,i)=>i);function f(x){return P[x]===x?x:P[x]=f(P[x])}function j(a,b){a=f(a);b=f(b);if(a===b)return false;P[b]=a;return true}return {f,j}}
function port(n,a,s){return a<n?'o'+a:'h'+a+':'+s}
function negate(x){return x[0]==='o'?'z'+x.slice(1):x.slice(0,-1)+(x.endsWith('0')?'1':'0')}
function phyGraph(n,w){
 let E=w.D.map(([a,s,b,t])=>[port(n,a,s),port(n,b,t)]);
 let M=Array.from({length:w.hidden},(_,i)=>['h'+(n+i)+':0','h'+(n+i)+':1']);return {E,M,rot:w.rot}
}
function literalGraph(E){let O=new Map;function push(a,b,i){let A=O.get(a)||[];A.push([b,i]);O.set(a,A)}E.forEach(([a,b],i)=>{push(a,negate(b),i);push(b,negate(a),i)});return O}
function graphReach(O,n,from='o',to='z'){let H=Array(n).fill(0),self=0;for(let a=0;a<n;a++){let Q=[from+a],P=new Set(Q);for(let i=0;i<Q.length;i++)for(let [v]of O.get(Q[i])||[])if(!P.has(v)){P.add(v);Q.push(v)}for(let b=0;b<n;b++)if(P.has(to+b)){H[a]|=bit(b);if(a===b)self++}}return {H,self}}
function chordStock(n,E,M,signMode){
 let C=[],L=E.map(()=>[]),sign=[];for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(cross(...E[i],...E[j])){let k=C.length,p=cp(M,...E[i],...E[j]);C.push([i,j]);L[i].push({k,p});L[j].push({k,p});sign.push(signMode(i,j))}
 L=L.map(A=>A.sort((a,b)=>cmp(a.p.x,b.p.x)).map(x=>x.k));return directedCounterRotation(n,{E,C,L,sign},true,true);
}
function reachPairs(E,n){let O=literalGraph(E),out=[],self=0;for(let a=0;a<n;a++){let Q=['o'+a],S=new Set(Q);for(let j=0;j<Q.length;j++)for(let [v]of O.get(Q[j])||[])if(!S.has(v)){S.add(v);Q.push(v)}for(let b=0;b<n;b++)if(S.has('z'+b)){if(a===b)self++;out.push(a+','+b)}}return {out,self}}
function simpleRotationCheck(F,n){let seen=new Set,darts=0,faces=0,outer=0;for(let [v,L]of Object.entries(F.rot))for(let w of L){ck(F.rot[w]?.includes(v));darts++;let k=v+'>'+w;if(seen.has(k))continue;let a=v,b=w,Z=[];do{let t=a+'>'+b;ck(!seen.has(t));seen.add(t);Z.push(a);let A=F.rot[b],c=A[(A.indexOf(a)+1)%A.length];a=b;b=c}while(a+'>'+b!==k);faces++;if(Z.length===2*n&&Z.every(x=>x.startsWith('o')))outer++}ck(darts===2*(F.M.length+F.E.length+2*n));ck(Object.keys(F.rot).length-darts/2+faces===2&&outer>=1,'input Euler');return darts}
function cycleBank(r){
 let n=2*r,N=n+r,F={E:[],M:[],rot:{}};for(let i=0;i<n;i++){let a='o'+i,b='o'+(N+i),prev='o'+(N+(i+n-1)%n),u='h'+(n+Math.floor(i/2))+':'+(i%2);F.E.push([a,u]);F.rot[a]=[prev,b,u];F.rot[b]=[a,'o'+((i+1)%n)]}
 for(let i=0;i<r;i++){let m='h'+(n+i)+':0',p='h'+(n+i)+':1',prev='h'+(n+(i+r-1)%r)+':1',next='h'+(n+(i+1)%r)+':0';F.M.push([m,p]);F.E.push([p,next]);F.rot[m]=[prev,'o'+(2*i),p];F.rot[p]=[m,'o'+(2*i+1),next]}
 let L=new Map;for(let a=0;a<n;a++)L.set('o'+a,a%2?2:1);for(let [m,p]of F.M){L.set(m,2);L.set(p,1)}return{n,F,C:{K:2,all:3,L}};
}
function locateCore(n,F,A,B){
 let O=literalGraph(F.E);function BFS(a){let Q=[a],P=new Map([[a,null]]);for(let i=0;i<Q.length;i++)for(let [v,e]of O.get(Q[i])||[])if(!P.has(v)){P.set(v,[Q[i],e]);Q.push(v)}return P}
 let HA=BFS('o'+A[0]),HB=BFS('o'+B[0]),NA=Array.from({length:n},(_,i)=>i).filter(i=>HA.has('z'+i)),NB=Array.from({length:n},(_,i)=>i).filter(i=>HB.has('z'+i)),PA=A.map(a=>BFS('o'+a)),PB=B.map(b=>BFS('o'+b));let core=null;
 for(let [u,v]of F.M)for(let p of [u,v])if(!core&&PA.every(P=>P.has(p))&&PB.every(P=>P.has(negate(p)))&&NA.every(b=>BFS(p).has('z'+b))&&NB.every(a=>BFS(negate(p)).has('z'+a)))core=p;ck(core,'shared full neighbor bank');return{core,BFS,NA,NB}
}
function insertGap(n,F,a,b,A,B,word,order=null){
 order=order||Array.from({length:n},(_,i)=>i);let at=order.indexOf(a);ck(order[(at+1)%n]===b);let old=reachPairs(F.E,n);ck(!old.self);let {core,BFS,NA,NB}=locateCore(n,F,A,B);
 function first(x,goal){let P=BFS('o'+x);ck(P.has(goal));let v=goal;while(P.get(v)[0]!=='o'+x)v=P.get(v)[0];return negate(v)}
 let u=first(a,core),v=first(b,negate(core));ck(u!==v);let dA='o'+a,dB='o'+b;
 // Remove all other comparisons at the two chosen old endpoints; old reach verified.
 let G={E:F.E.filter(([x,y])=>!(x===dA&&y!==u||y===dA&&x!==u||x===dB&&y!==v||y===dB&&x!==v)),M:F.M.map(w=>w.slice()),rot:{}};
 let keep=new Set(G.E.concat(G.M).map(([x,y])=>[x,y].sort().join('|')));
 let oldSet=new Set(Array.from({length:n},(_,i)=>'o'+i)),ring=Object.keys(F.rot).filter(x=>x.startsWith('o')&&!oldSet.has(x)),ringSet=new Set(ring),rename=new Map(ring.map((x,i)=>[x,'o'+(1000000+i)]));
 for(let [x,L]of Object.entries(F.rot)){let R=L.filter(y=>keep.has([x,y].sort().join('|'))||ringSet.has(x)||ringSet.has(y));G.rot[rename.get(x)||x]=R.map(y=>rename.get(y)||y)}
 let live=new Set(['o0']),queue=['o0'];for(let i=0;i<queue.length;i++)for(let v of G.rot[queue[i]])if(!live.has(v)){live.add(v);queue.push(v)}for(let x of Object.keys(G.rot))if(!live.has(x))delete G.rot[x];G.M=G.M.filter(([a,b])=>live.has(a)&&live.has(b));G.E=G.E.filter(([a,b])=>live.has(a)&&live.has(b));
 ck(reachPairs(G.E,n).out.join()===old.out.join(),'prune only endpoint fans');
 let N=n+word.length,newRing=Array.from({length:word.length+1},(_,i)=>'o'+(2000000+i)),mid=G.rot[dA].find(x=>x.startsWith('o')&&G.rot[dB].includes(x));ck(mid,'adjacent old ring');
 let aR=G.rot[dA],bR=G.rot[dB];ck(aR.length===3&&bR.length===3);aR[aR.indexOf(mid)]=newRing[0];bR[bR.indexOf(mid)]=newRing.at(-1);delete G.rot[mid];
 let maxH=Math.max(...G.M.flat().map(x=>+x.slice(1).split(':')[0])),L=word.length+2,ports=[u,...word.map((_,i)=>'o'+(n+i)),v],sel=[0,...word.map(t=>t===0?1:0),1],pairs=ports.map((_,i)=>['h'+(maxH+i+1)+':0','h'+(maxH+i+1)+':1']);
 for(let i=0;i<L;i++){let [p,m]=pairs[i],prev=pairs[(i+L-1)%L][0],next=pairs[(i+1)%L][1],ext=ports[i],j=sel[i];G.M.push([p,m]);G.E.push([p,next],[pairs[i][j],ext]);G.rot[m]=[prev,...(j===1?[ext]:[]),p];G.rot[p]=[m,...(j===0?[ext]:[]),next]}
 // Port on interior face of the free boundary gap: after old a at u,
 // before old b at v. Chosen original endpoint degree-one fans guarantee access.
 let R=G.rot[u],j=R.indexOf(dA);ck(j>=0);R.splice(j+1,0,pairs[0][0]);R=G.rot[v];j=R.indexOf(dB);ck(j>=0);R.splice(j,0,pairs.at(-1)[1]);
 for(let i=0;i<word.length;i++){let x='o'+(n+i);G.rot[x]=[newRing[i],newRing[i+1],pairs[i+1][sel[i+1]]]}
 for(let i=0;i<newRing.length;i++)G.rot[newRing[i]]=[i===0?dA:'o'+(n+i-1),i===word.length?dB:'o'+(n+i)];
 let newOrder=order.slice(0,at+1).concat(Array.from({length:word.length},(_,i)=>n+i),order.slice(at+1));let darts=simpleRotationCheck(G,N),now=reachPairs(G.E,N);ck(!now.self,'pumped self');let S=new Set(old.out),next=new Set(now.out),demand=(i,j)=>{if(i<n&&j<n)return S.has(i+','+j);if(i>=n&&j>=n)return word[i-n]!==word[j-n];if(i>=n)return S.has((word[i-n]===0?a:b)+','+j);return S.has(i+','+(word[j-n]===0?a:b))};
 for(let i=0;i<N;i++)for(let j=0;j<N;j++)ck(next.has(i+','+j)===demand(i,j),'pumped pair '+i+','+j);
 return{G,N,order:newOrder,stats:{n,N,inserted:word.length,oldPaid:F.M.length,newPaid:G.M.length,darts,orderedChecks:N*N,reaches:now.out.length,core,ports:[u,v],pruned:F.E.length-(G.E.length-2*L)}} 
}
function findHighAdjacent(n,F,order=null){order=order||Array.from({length:n},(_,i)=>i);let H=graphReach(literalGraph(F.E),n).H,types=[...new Set(H)],C=types.map(x=>Array.from({length:n},(_,i)=>i).filter(i=>H[i]===x));for(let i=0;i<C.length;i++)for(let j=0;j<C.length;j++)if(i!==j&&H[C[i][0]]>>C[j][0]&1){let U=new Set(C[i]),V=new Set(C[j]),W=order.filter(a=>U.has(a)||V.has(a)).map(a=>+U.has(a)),r=W.filter((x,i)=>x!==W[(i+1)%W.length]).length/2;if(r<3)continue;for(let k=0;k<order.length;k++){let a=order[k],b=order[(k+1)%order.length];if(U.has(a)&&V.has(b))return{a,b,A:C[i],B:C[j],r,H}}}return null}
function shorter(n,F,keep){
 let ids=new Map(keep.map((a,i)=>[a,i])),N=keep.length,oldSet=new Set(Array.from({length:n},(_,i)=>'o'+i)),map=x=>x[0]==='o'?'o'+ids.get(+x.slice(1)):x,good=x=>!oldSet.has(x)||ids.has(+x.slice(1)),G={E:F.E.filter(([a,b])=>good(a)&&good(b)).map(([a,b])=>[map(a),map(b)]),M:F.M.map(w=>w.slice()),rot:{}};
 for(let [x,L]of Object.entries(F.rot))if(x.startsWith('h'))G.rot[x]=L.filter(good).map(map);
 for(let i=0;i<N;i++){let a=keep[i],L=F.rot['o'+a],inner=L.filter(x=>x.startsWith('h'));G.rot['o'+i]=['o'+(3000000+(i+N-1)%N),'o'+(3000000+i),...inner];G.rot['o'+(3000000+i)]=['o'+i,'o'+((i+1)%N)]}
 let live=new Set(['o0']),Q=['o0'];for(let i=0;i<Q.length;i++)for(let v of G.rot[Q[i]])if(!live.has(v)){live.add(v);Q.push(v)}for(let x of Object.keys(G.rot))if(!live.has(x))delete G.rot[x];G.M=G.M.filter(([a,b])=>live.has(a)&&live.has(b));G.E=G.E.filter(([a,b])=>live.has(a)&&live.has(b));
 simpleRotationCheck(G,N);return{G,N,ids}
}
function kernel(H,order=null){
 let n=H.length;if(!order)order=Array.from({length:n},(_,i)=>i);let rows=H.map(x=>x.toString()),key=[...new Set(rows)],ty=rows.map(x=>key.indexOf(x)),m=key.length,active=Array.from({length:m},(_,i)=>i).filter(i=>BigInt(key[i])!==0n),mm=active.length,bits=new Map(active.map((i,j)=>[i,j])),B=new Map(active.map(i=>[i,new Set]));let bad=(why)=>({ok:false,why,m:mm});
 for(let a=0;a<n;a++)if(B.has(ty[a]))for(let b=0;b<n;b++)if(H[a]>>BigInt(b)&1n)B.get(ty[a]).add(ty[b]); 
 let W=order.filter(a=>B.has(ty[a]));if(!W.length)return{ok:true,m:0,keep:[],gaps:[],runs:[],groupRuns:0,high:0,paired:0,clones:0};
 // First form maximal contiguous runs of identical active old types, cyclically.
 let at=W.findIndex((a,i)=>ty[a]!==ty[W[(i+W.length-1)%W.length]]);if(at<0)at=0;W=W.slice(at).concat(W.slice(0,at));let runs=[];
 for(let a of W){if(!runs.length||ty[a]!==ty[runs.at(-1)[0]])runs.push([a]);else runs.at(-1).push(a)}
 let R=runs.map(A=>A[0]),inter=(a,b)=>{let L=R.filter(i=>ty[i]===a||ty[i]===b).map(i=>ty[i]);return L.filter((x,j)=>x!==L[(j+L.length-1)%L.length]).length/2};
 let mate=new Map(),high=[];
 for(let i=0;i<active.length;i++)for(let j=i+1;j<active.length;j++){let a=active[i],b=active[j],r=inter(a,b);if(r<2)continue;if(!B.get(a).has(b))return bad('nonadj interlace');if([...B.get(a)].some(x=>B.get(b).has(x)))return bad('common neighbor interlace');for(let x of B.get(a))for(let y of B.get(b))if(!B.get(x).has(y))return bad('incomplete cross-neighborhood');if(mate.has(a)||mate.has(b))return bad('interlace not matching');mate.set(a,b);mate.set(b,a);if(r>=3)high.push(Math.min(a,b))}
 let grp=a=>mate.has(a)?Math.min(a,mate.get(a)):a,G=R.map(a=>grp(ty[a]));at=G.findIndex((x,i)=>x!==G[(i+G.length-1)%G.length]);if(at<0)at=0;R=R.slice(at).concat(R.slice(0,at));G=R.map(a=>grp(ty[a]));let blocks=[];
 for(let i=0;i<R.length;i++){if(!blocks.length||G[i]!==blocks.at(-1).id)blocks.push({id:G[i],W:[R[i]]});else blocks.at(-1).W.push(R[i])}
 let gg=[...new Set(G)];for(let i=0;i<gg.length;i++)for(let j=i+1;j<gg.length;j++){let L=blocks.map(z=>z.id).filter(x=>x===gg[i]||x===gg[j]),r=L.filter((x,k)=>x!==L[(k+L.length-1)%L.length]).length/2;if(r>=2)return bad('group interlace')}
 ck(blocks.length<=2*gg.length-1);
 // Refined ≤6m−3 core: singleton and 2-run pair blocks unchanged; high pair
 // blocks initially keep alternating length 1/2/3, then ensure six total cyclic transitions.
 let HS=new Set(high);for(let p of blocks)p.k=HS.has(p.id)?(p.W.length===1?1:p.W.length%2?3:2):p.W.length;
 function subseq(p){return p.k===p.W.length?p.W:p.W.slice(0,p.k-1).concat(p.W.at(-1))}
 for(let id of high){let P=blocks.filter(z=>z.id===id),F=P.flatMap(subseq).map(a=>ty[a]),r=F.filter((x,i)=>x!==F[(i+F.length-1)%F.length]).length;ck(r>=2&&r%2===0);while(r<6){let p=P.find(z=>z.k+2<=z.W.length);ck(p);p.k+=2;r+=2}}
 let keep=[],gaps=[];for(let p of blocks){let L=subseq(p);keep.push(...L);if(p.k<p.W.length){ck(HS.has(p.id)&&p.k>=2&&(p.W.length-p.k)%2===0);gaps.push({a:p.W[p.k-2],b:p.W.at(-1),X:p.W.slice(p.k-1,-1).map(a=>ty[a])})}}
 let coreBound=3*blocks.length+4*(mate.size/2);ck(keep.length<=coreBound&&keep.length<=6*mm-3);return{ok:true,m:mm,ty,keep,gaps,runs,groupRuns:blocks.length,high:high.length,paired:mate.size/2,clones:W.length-R.length}
}
function patterns(n){
 let E=[],idx=Array.from({length:n},()=>Array(n).fill(-1));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){idx[a][b]=idx[b][a]=E.length;E.push([a,b])}let bit=(a,b)=>1<<idx[a][b],mask=A=>A.reduce((s,[a,b])=>s|bit(a,b),0),Q=[],P=[];
 function comb(k){let R=[];function go(L,i){if(L.length===k){R.push(L);return}for(let j=i;j<=n-k+L.length;j++)go(L.concat(j),j+1)}go([],0);return R}
 for(let [a,b,c,d]of comb(4))Q.push([bit(a,c)|bit(b,d),bit(a,b)|bit(c,d),bit(a,d)|bit(b,c)]);
 for(let V of comb(5))for(let o=0;o<5;o++)for(let d of [1,-1]){let f=i=>V[(o+d*i+5)%5];P.push([mask([[0,1],[0,2],[0,4],[1,2],[1,3],[1,4],[2,3]].map(([a,b])=>[f(a),f(b)])),mask([[0,3],[2,4]].map(([a,b])=>[f(a),f(b)]))])}
 for(let V of comb(6))for(let t of [0,1]){let A=[V[t],V[t+2],V[t+4]],B=[V[1-t],V[3-t],V[5-t]],M=mask(A.flatMap(a=>B.map(b=>[a,b]))),F=mask(A.flatMap((a,i)=>A.slice(i+1).map(b=>[a,b])));for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)P.push([M|bit(B[i],B[j]),F])}
 function prior(s){for(let [a,b,c]of Q)if((s&a)===a&&(s&b)!==b&&(s&c)!==c)return false;for(let [a,b]of P)if((s&a)===a&&!(s&b))return false;return true}
 return{E,idx,prior}
}
function induced(H,keep){let m=0,k=0;for(let i=0;i<keep.length;i++)for(let j=i+1;j<keep.length;j++,k++)if(H[keep[i]]>>BigInt(keep[j])&1n)m+=2**k;return m}
function kernelCensus(){
 let P=Array.from({length:8},(_,n)=>patterns(n)),R=[];
 for(let n=2;n<=7;n++){let g=P[n],step=n===7?17:1,T={n,step,checked:0,feasible:0,rejected:0,passed:0,smaller:0,yesCore:0,noCore:0,maxCore:0,empty:0};
  for(let s=0;s<1<<g.E.length;s+=step){let h=Array(n).fill(0n);for(let i=0;i<g.E.length;i++)if(s>>i&1){let[a,b]=g.E[i];h[a]|=1n<<BigInt(b);h[b]|=1n<<BigInt(a)}let f=g.prior(s),K=kernel(h);T.checked++;T.feasible+=+f;if(!K.ok){ck(!f,'kernel rejection');T.rejected++;continue}T.passed++;let q=K.keep.length,t=P[q].prior(induced(h,K.keep));ck(t===f,'kernel equivalence finite exact prior');T.smaller+=+(q<n);T.yesCore+=+t;T.noCore+=+!t;T.maxCore=Math.max(T.maxCore,q);T.empty+=+(q===0)
  }R.push(T)
 }return R
}
function kernelRoundtrip(n,F,order){
 let H=Array(n).fill(0n),S=reachPairs(F.E,n);ck(!S.self);for(let z of S.out){let[a,b]=z.split(',').map(Number);H[a]|=1n<<BigInt(b)}let K=kernel(H,order);ck(K.ok&&K.clones===0);let {G,N,ids}=shorter(n,F,K.keep),ord=Array.from({length:N},(_,i)=>i),ty=K.keep.map(a=>K.ty[a]),initial=G.M.length,darts=0,total=0;
 for(let g of K.gaps){let a=ids.get(g.a),b=ids.get(g.b),A=Array.from({length:N},(_,i)=>i).filter(i=>ty[i]===ty[a]),B=Array.from({length:N},(_,i)=>i).filter(i=>ty[i]===ty[b]),z=insertGap(N,G,a,b,A,B,g.X.map(x=>+(x===ty[b])),ord);ty.push(...g.X);G=z.G;N=z.N;ord=z.order;total+=z.stats.inserted;darts+=z.stats.darts}
 ck(N===n&&ord.map(i=>ty[i]).join()===order.map(i=>K.ty[i]).slice(order.indexOf(K.keep[0])).concat(order.map(i=>K.ty[i]).slice(0,order.indexOf(K.keep[0]))).join()); // same cyclic start
 let R=reachPairs(G.E,N),SS=new Set(R.out),base=new Set(S.out.map(z=>{let[a,b]=z.split(',').map(Number);return K.ty[a]+','+K.ty[b]}));for(let a=0;a<N;a++)for(let b=0;b<N;b++)ck(SS.has(a+','+b)===base.has(ty[a]+','+ty[b]));ck(G.M.length<=initial+2*total);
 return{n,m:K.m,paired:K.paired,high:K.high,groupRuns:K.groupRuns,kept:K.keep.length,gaps:K.gaps.length,initialPaid:initial,finalPaid:G.M.length,inserted:total,darts,checks:n*n}
}
function kernelControls(){let R=[];
 for(let r=3;r<=6;r++){let {n,F}=cycleBank(r),C=findHighAdjacent(n,F),z=insertGap(n,F,C.a,C.b,C.A,C.B,Array.from({length:12},(_,i)=>1-i%2));R.push(kernelRoundtrip(z.N,z.G,z.order))}
 for(let r=4;r<=5;r++){let n=2*r+1,AA=Array.from({length:r},(_,i)=>i===0?0:2*i+1),BB=Array.from({length:n},(_,i)=>i).filter(i=>!AA.includes(i)),E=[];for(let a of AA)for(let b of BB)E.push([Math.min(a,b),Math.max(a,b)]);E.push([1,2]);E.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let M=greedyPrepare(n),w=chordStock(n,E,M,(i,j)=>+(AA.includes(E[i][0])!==AA.includes(E[j][0]))),F=phyGraph(n,w),C=findHighAdjacent(n,F),z=insertGap(n,F,C.a,C.b,C.A,C.B,Array.from({length:10},(_,i)=>1-i%2));R.push(kernelRoundtrip(z.N,z.G,z.order))}
 return{roundtrip:R,census:kernelCensus()}
}

if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(kernelControls()));
