'use strict';const assert=require('node:assert/strict'),K=(a,b)=>a<b?a+','+b:b+','+a;
let THREE={stocks:0,orderLists:0,tripleChecks:0,yes:0,insert:0,cuts:0,subdivisions:0,dualVisits:0,faceChecks:0,darts:0,maxFaces:0};
const cross3test=(a,b,c,d)=>new Set([a,b,c,d]).size===4&&((a<c&&c<b)!==(a<d&&d<b));
const ori=(a,b,n)=>(b-a+n)%n;
function threeStock(n,E){
 const m=E.length,C=Array.from({length:m},()=>[]),X=new Map,roots=2*n;let last=roots;
 for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)if(cross3test(...E[i],...E[j])){C[i].push(j);C[j].push(i);X.set(K(i,j),last++);}
 function start(i,j){
  const [a,b]=E[i],[c,d]=E[j],x=a===c||a===d?b:a;
  assert(x!==c&&x!==d);return c<x&&x<d?1:0;
 }
 function triple(L){
  let pos=L.map(v=>new Map(v.map((a,b)=>[a,b]))),checks=0;
  for(let i=0;i<m;i++)for(let j of C[i])if(i<j)for(let k=0;k<m;k++)if(k!==i&&k!==j){
   let a=start(i,k)^Number(pos[i].has(k)&&pos[i].get(k)<pos[i].get(j)),b=start(j,k)^Number(pos[j].has(k)&&pos[j].get(k)<pos[j].get(i));checks++;
   if(a!==b)return [false,checks];
  }
  return [true,checks];
 }
 function euler(L) {
  let R=Array.from({length:last},()=>[]),ports=Array.from({length:last},()=>[]),fan=Array.from({length:n},()=>[]);
  function route(i){return[E[i][0],...L[i].map(j=>X.get(K(i,j))),E[i][1]]}
  const S=L.map((_,i)=>route(i));let edges=2*n+S.reduce((s,a)=>s+a.length-1,0);
  for(let i=0;i<m;i++){let [a,b]=E[i],Q=S[i];fan[a].push([b,Q[1]]);fan[b].push([a,Q.at(-2)]);
   for(let k=1;k<Q.length-1;k++)ports[Q[k]].push([a,Q[k-1]],[b,Q[k+1]]);
  }
  for(let v=0;v<n;v++){R[n+v]=[(v+1)%n,v];R[v]=[n+v,...fan[v].sort((x,y)=>ori(v,x[0],n)-ori(v,y[0],n)).map(x=>x[1]),n+(v+n-1)%n];}
  for(let v=roots;v<last;v++){assert.equal(ports[v].length,4);R[v]=ports[v].sort((x,y)=>x[0]-y[0]).map(x=>x[1]);assert.equal(new Set(R[v]).size,4);}
  let seen=new Set,F=0;for(let a=0;a<last;a++)for(let b of R[a]){let u=a,v=b,key=u*last+v;if(seen.has(key))continue;F++;do{assert(!seen.has(u*last+v));seen.add(u*last+v);let A=R[v],p=A.indexOf(u);assert(p>=0);[u,v]=[v,A[(p+1)%A.length]];}while(u!==a||v!==b);}
  assert.equal(seen.size,2*edges);return last-edges+F===2;
 }
 function insert(L,T) {
  const Q=E.map((_,i)=>[]),frame=Array.from({length:n},(_,v)=>[v,n+v]).flat();let F=[frame],routeOwner=new Map;
  const facesAtEdge=(a,b)=>{let out=[];for(let f of F){let k=f.indexOf(a);if(k>=0&&(f[(k+1)%f.length]===b||f[(k+f.length-1)%f.length]===b))out.push(f);}return out;};
  function sideVector(h){
   let U=F.map(()=>0n),DS=new Map;
   for(let i=0;i<F.length;i++)for(let p=0;p<F[i].length;p++){let key=K(F[i][p],F[i][(p+1)%F[i].length]);if(!DS.has(key))DS.set(key,[]);DS.get(key).push(i);}
   let adj=F.map(()=>[]);for(let [key,A]of DS){assert(A.length===1||A.length===2);if(A.length===2){assert(routeOwner.has(key));let[a,b]=A,j=routeOwner.get(key);adj[a].push([b,j]);adj[b].push([a,j]);}}
   for(let j=0;j<h;j++){let a=E[j][0],bank=DS.get(K(a,n+a));assert.equal(bank.length,1);let s=bank.slice(),seen=new Set(s);
    for(let k=0;k<s.length;k++)for(let [v,jj]of adj[s[k]])if(jj!==j&&!seen.has(v)){seen.add(v);s.push(v);}
    for(let i of s)U[i]|=1n<<BigInt(j);assert(seen.size>0&&seen.size<F.length);T.dualVisits+=s.length;
   }
   let M=new Map(U.map((u,j)=>[u,F[j]]));assert.equal(M.size,F.length);T.faceChecks+=F.length;return M;
  }
  for(let h=0;h<m;h++){
    let M=sideVector(h),order=L[h].filter(j=>j<h),vertices=[E[h][0],...order.map(j=>X.get(K(h,j))),E[h][1]];
    let mask=0n;for(let j=0;j<h;j++)if(start(h,j))mask|=1n<<BigInt(j);
    let demandFaces=[M.get(mask)];for(let j of order){mask^=1n<<BigInt(j);demandFaces.push(M.get(mask));}assert(demandFaces.every(Boolean));assert.equal(new Set(demandFaces).size,demandFaces.length);
    for(let j of order){let x=X.get(K(h,j)),A=Q[j],t=L[j].filter(k=>k<h||k===h).indexOf(h),a=A[t],b=A[t+1];assert.equal(routeOwner.get(K(a,b)),j);
      let ff=facesAtEdge(a,b);assert.equal(ff.length,2);for(let f of ff){let i=f.indexOf(a),p=(i+1)%f.length;let k=f[p]===b?p:i;f.splice(k,0,x);assert.equal(new Set(f).size,f.length);}A.splice(t+1,0,x);routeOwner.delete(K(a,b));routeOwner.set(K(a,x),j);routeOwner.set(K(x,b),j);T.subdivisions++;
    }
    for(let p=0;p+1<vertices.length;p++){let a=vertices[p],b=vertices[p+1],f=demandFaces[p],i=f.indexOf(a),j=f.indexOf(b);assert(i>=0&&j>=0&&i!==j);let f1=[],f2=[];for(let k=i;;k=(k+1)%f.length){f1.push(f[k]);if(k===j)break;}for(let k=j;;k=(k+1)%f.length){f2.push(f[k]);if(k===i)break;}assert(f1.length>=3&&f2.length>=3);let at=F.indexOf(f);assert(at>=0);F.splice(at,1,f1,f2);let key=K(a,b);assert(!routeOwner.has(key));routeOwner.set(key,h);T.cuts++;}
    Q[h]=vertices;
  }
  let M=sideVector(m);assert.equal(M.size,1+m+X.size);assert.equal(F.length,M.size);for(let i=0;i<m;i++)assert.deepEqual(Q[i],[E[i][0],...L[i].map(j=>X.get(K(i,j))),E[i][1]]);
  const rot=Array.from({length:last},()=>[]),next=new Map;
  for(let f of F.concat([frame.slice().reverse()]))for(let i=0;i<f.length;i++){let a=f[(i+f.length-1)%f.length],b=f[i],c=f[(i+1)%f.length];assert(!next.has(a+','+b));next.set(a+','+b,c);}
  for(let [key,c]of next){let[a,b]=key.split(',').map(Number);rot[b].push(a);assert(next.has(c+','+b));}
  for(let b=0;b<last;b++){let A=rot[b],s=A[0],u=s,seen=new Set;do{assert(!seen.has(u));seen.add(u);u=next.get(u+','+b);}while(u!==s);assert.equal(seen.size,A.length);}
  // Every old rotation and every crossing rotation agrees with the marked-rim orientation.
  for(let b=0;b<n;b++){let A=rot[b],actual=[],a=n+b;do{actual.push(a);a=next.get(a+','+b);}while(a!==n+b);
   let expected=[n+b,...E.map((e,i)=>[e[0]===b?e[1]:e[1]===b?e[0]:-1,i]).filter(e=>e[0]>=0).sort((x,y)=>ori(b,x[0],n)-ori(b,y[0],n)).map(([a,i])=>E[i][0]===b?Q[i][1]:Q[i].at(-2)),n+(b+n-1)%n];assert.deepEqual([actual[0],...actual.slice(1).reverse()],expected);}
  for(let [key,v]of X){let [i,j]=key.split(',').map(Number),A=[i,j].flatMap(k=>{let a=Q[k].indexOf(v);return[[E[k][0],Q[k][a-1]],[E[k][1],Q[k][a+1]]];}).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);let actual=[],a=A[0];do{actual.push(a);a=next.get(a+','+v);}while(a!==A[0]);assert.deepEqual([actual[0],...actual.slice(1).reverse()],A);}
  T.insert++;T.darts+=next.size;T.maxFaces=Math.max(T.maxFaces,F.length);
 }
 return{C,X,triple,euler,insert};
}

function threeAudit(n,paths,ev){let E=paths.map(p=>[p.a,p.b]),L=paths.map((p,i)=>p.events.map(z=>{let e=ev[z.eid];assert(e.i===i||e.j===i);return e.i===i?e.j:e.i;}));let S=threeStock(n,E),[ok,c]=S.triple(L);assert(ok&&S.euler(L));S.insert(L,THREE);THREE.stocks++;THREE.orderLists++;THREE.tripleChecks+=c;THREE.yes++;}
let SP={stocks:0,routes:0,pathPairs:0,intersecting:0,reverseAlign:0,commonPathLength:0,branchCount:0,endpointBound:0,alternatingPairs:0,commonWitnesses:0,multiWitness:0,ambiguous:0,ambigMulti:0,ties:0};
function shortestAudit(n,V,E,S,has){
 let nn=V.length,P=Array.from({length:2*nn},(_,p)=>p).filter(p=>V[p>>1]&&V[p>>1]!=='frame'),I=Array.from({length:2*nn},(_,p)=>S.B[p].length),Q=P.filter(p=>!I[p]);for(let j=0;j<Q.length;j++)for(let e of S.A[Q[j]])if(!--I[e.v])Q.push(e.v);assert.equal(Q.length,P.length);
 let cache=[];for(let a=0;a<n;a++){let dist=Array(2*nn).fill(null),pred=Array(2*nn).fill(null),src=2*a+1;dist[src]=0n;for(let p of Q)if(dist[p]!==null)for(let e of S.A[p]){let v=e.v,k=dist[p]+(1n<<BigInt(e.i));if(dist[v]===null||k<dist[v]){dist[v]=k;pred[v]=[p,e.i];}else if(k===dist[v]){SP.ties++;assert.deepEqual(pred[v],[p,e.i]);}}cache.push({dist,pred});}
 let route=(a,b)=>{let p=2*b,src=2*a+1,{dist,pred}=cache[a];assert(dist[p]!==null);let L=[p],G=[];while(p!==src){let[u,i]=pred[p];G.push(i);L.push(u);p=u;}L.reverse();G.reverse();assert.equal(new Set(L.map(v=>v>>1)).size,L.length);return {a,b,L:L.slice(1,-1),G,full:L};},R=[];
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(has(a,b)){let X=route(a,b),Y=route(b,a);assert.deepEqual(X.full,Y.full.slice().reverse().map(p=>p^1));assert.deepEqual(X.G,Y.G.slice().reverse());R.push(X);}
 SP.stocks++;SP.routes+=R.length;let ends=new Set,used=new Set(R.flatMap(r=>r.G)),cross=(a,b,c,d)=>new Set([a,b,c,d]).size===4&&((a<c&&c<b)!==(a<d&&d<b));
 for(let i=0;i<R.length;i++)for(let j=0;j<i;j++){let X=R[i],Y=R[j],A=X.L,B=Y.L,common=A.filter(p=>B.includes(p)||B.includes(p^1));SP.pathPairs++;
  if(common.length){SP.intersecting++;SP.commonPathLength+=common.length;let reverse=!B.includes(common[0]);SP.reverseAlign+=+reverse;let BB=reverse?B.slice().reverse().map(p=>p^1):B;assert(common.every(p=>BB.includes(p)&&!BB.includes(p^1)));let h=A.indexOf(common[0]),k=BB.indexOf(common[0]);assert.deepEqual(A.slice(h,h+common.length),common);assert.deepEqual(BB.slice(k,k+common.length),common);ends.add(common[0]>>1);ends.add(common.at(-1)>>1);}
  if(cross(X.a,X.b,Y.a,Y.b)){SP.alternatingPairs++;let aligns=[],amb=(has(X.a,Y.a)&&has(X.b,Y.b)&&has(X.a,Y.b)&&has(X.b,Y.a));SP.ambiguous+=+amb;for(let p=0;p<nn;p++)if(V[p]==='hid'){let u=2*p,U=S.R[2*X.a+1],V0=S.R[2*X.b+1],W=S.R[2*Y.a+1],Z=S.R[2*Y.b+1],a=U.has(u)?0:U.has(u+1)?1:-1,b=V0.has(u)?0:V0.has(u+1)?1:-1,c=W.has(u)?0:W.has(u+1)?1:-1,d=Z.has(u)?0:Z.has(u+1)?1:-1;if(a>=0&&b>=0&&c>=0&&d>=0&&a!==b&&c!==d)aligns.push(a^c);}assert(aligns.length&&aligns.every(x=>x===aligns[0]));SP.commonWitnesses+=aligns.length;SP.multiWitness+=+(aligns.length>1);SP.ambigMulti+=+(amb&&aligns.length>1);}
 }
 let deg=Array(nn).fill(0);for(let i of used){deg[E[i].a]++;deg[E[i].b]++;}let c=0;for(let v=0;v<nn;v++)if(V[v]==='hid'&&deg[v]>=3){assert(ends.has(v));c++;}assert(c<=R.length*(R.length-1));SP.branchCount+=c;SP.endpointBound+=ends.size;return R;
}
let HG={stocks:0,layouts:0,retries:0,seamDegenerate:0,tieDegenerate:0,macroPolygons:0,routeCount:0,polyVisits:0,glueAlignChecks:0,commonRoutePairs:0,allRoutePairs:0,crossings:0,containmentChecks:0,integerBitsMax:0,paid:0,rotationDarts:0,pairProjection:0,maxAttempts:0};
let hgseed=730249;function hrand(n){hgseed=(Math.imul(hgseed,1664525)+1013904223)>>>0;return(hgseed>>>5)%n;}
function hyperbolicAudit(n,V,E,RR,S,has,R){
 const base=2*n,abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c;}return a;},norm=L=>{let d=L.reduce(gcd,0n);assert(d);L=L.map(v=>v/d);if(L.find(v=>v!==0n)<0n)L=L.map(v=>-v);return L;},mul=(A,B)=>norm([A[0]*B[0]+A[1]*B[2],A[0]*B[1]+A[1]*B[3],A[2]*B[0]+A[3]*B[2],A[2]*B[1]+A[3]*B[3]]),inv=A=>norm([A[3],-A[1],-A[2],A[0]]),Id=[1n,0n,0n,1n],detA=A=>A[0]*A[3]-A[1]*A[2],pt=L=>{let d=gcd(L[0],L[1]);assert(d);L=L.map(v=>v/d);if(L[1]<0n||L[1]===0n&&L[0]<0n)L=L.map(v=>-v);return L;},apply=(A,x)=>pt([A[0]*x[0]+A[1]*x[1],A[2]*x[0]+A[3]*x[1]]),Nrm=(a,b)=>{let A=[-a[1],a[0],b[1],-b[0]];if(detA(A)<0n){A[0]=-A[0];A[1]=-A[1];}assert(detA(A)>0n);return norm(A);},
 cmp=(a,b)=>a[1]===0n?(b[1]===0n?0:1):b[1]===0n?-1:Math.sign(Number((a[0]*b[1]-a[1]*b[0])>0n)-Number((a[0]*b[1]-a[1]*b[0])<0n)),
 side=(a,b,c)=>cmp(a,b)<0?cmp(a,c)<0&&cmp(c,b)<0:cmp(a,c)<0||cmp(c,b)<0,link=(a,b,c,d)=>{if([cmp(a,c),cmp(a,d),cmp(b,c),cmp(b,d)].includes(0))return false;return side(a,b,c)!==side(a,b,d);},
 klein=a=>[2n*a[0]*a[1],a[0]*a[0]-a[1]*a[1],a[0]*a[0]+a[1]*a[1]],cross3=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a.reduce((v,x,j)=>v+x*b[j],0n),sg=x=>x<0n?-1:x>0n?1:0,inter=(a,b,c,d)=>{let X=norm(cross3(cross3(klein(a),klein(b)),cross3(klein(c),klein(d))));if(X[2]<0n)X=X.map(v=>-v);assert(X[2]>0n&&X[0]*X[0]+X[1]*X[1]<X[2]*X[2]);return X;},
 eqMat=(A,B)=>A.every((x,j)=>x===B[j]),oth=(e,a)=>e.a===a?e.b:e.a;
 let polys=new Map,glue=new Map;
 for(let v=0;v<V.length;v++)if(V[v]==='old'||V[v]==='hid'){let L=RR[v];if(V[v]==='old'){let j=L.findIndex(i=>E[i].t==='F'&&oth(E[i],v)===n+v);assert(j>=0);L=L.slice(j+1).concat(L.slice(0,j)).filter(i=>E[i].t==='C');}else L=L.filter(i=>E[i].t==='C');if(!L.length)continue;let d=L.length,A=Array.from({length:2*d},(_,k)=>[BigInt(k),1n]),sides=new Map(L.map((e,j)=>[e,[A[2*j],A[2*j+1]]]));assert(V[v]==='old'||d>=2);polys.set(v,{A,sides,L});}
 for(let [i,e]of E.entries())if(e.on&&e.t==='C'){let [a,b]=polys.get(e.a).sides.get(i),[c,d]=polys.get(e.b).sides.get(i),M=mul(inv(Nrm(b,a)),Nrm(c,d));assert(detA(M)>0n&&cmp(apply(M,c),b)===0&&cmp(apply(M,d),a)===0);glue.set(i+','+e.a,M);glue.set(i+','+e.b,inv(M));}
 function layout(){HG.layouts++;let oldC=[];for(let a=0;a<n;a++)if(polys.has(a)){let d=polys.get(a).L.length;oldC[a]=pt([BigInt(2*d)*1000000n+BigInt(hrand(999999)+1),1000000n]);}
 let paths=R.map(r=>{let P=r.full.map(p=>p>>1),trans=new Map([[P[0],Id]]),T=Id;for(let j=0;j<r.G.length;j++){T=mul(T,glue.get(r.G[j]+','+P[j]));trans.set(P[j+1],T);}assert.equal(trans.size,P.length);let a=oldC[r.a],b=apply(T,oldC[r.b]);assert(cmp(a,b)!==0);return {...r,P,trans,a0:a,b0:b,events:[]};});let ev=[];
 for(let i=0;i<paths.length;i++)for(let j=0;j<i;j++){let P=paths[i],Q=paths[j],common=P.P.filter(v=>Q.trans.has(v)),alt=new Set([P.a,P.b,Q.a,Q.b]).size===4&&((P.a<Q.a&&Q.a<P.b)!==(P.a<Q.b&&Q.b<P.b));HG.allRoutePairs++;if(!common.length){assert(!alt);continue;}HG.commonRoutePairs++;let v=common[0],M=mul(P.trans.get(v),inv(Q.trans.get(v)));for(let w of common){assert(eqMat(M,mul(P.trans.get(w),inv(Q.trans.get(w)))));HG.glueAlignChecks++;}let c=apply(M,Q.a0),d=apply(M,Q.b0),hit=link(P.a0,P.b0,c,d);assert.equal(hit,alt);if(!hit)continue;let X=inter(P.a0,P.b0,c,d),Y=inter(Q.a0,Q.b0,apply(inv(M),P.a0),apply(inv(M),P.b0)),found=[];
  for(let v of common){let A=polys.get(v).A.slice();if(V[v]==='old')A.push(oldC[v]);A=A.map(a=>klein(apply(P.trans.get(v),a)));let inside=true,on=false;for(let k=0;k<A.length;k++){let l=cross3(A[k],A[(k+1)%A.length]),s=sg(dot(l,A[(k+2)%A.length])),u=sg(dot(l,X));assert(s);if(u===0)on=true;else if(u!==s){inside=false;break;}}HG.containmentChecks++;if(inside)found.push({v,on});}
  assert(found.length>=1);if(found.length!==1||found[0].on){HG.seamDegenerate++;return null;}v=found[0].v;assert(V[v]==='hid');let p=P.full.find(x=>x>>1===v),q=Q.full.find(x=>x>>1===v);assert(p!==undefined&&q!==undefined);let av=klein(P.a0),bv=klein(P.b0),cv=klein(c),dv=klein(d),vec=(a,b)=>[b[0]*a[2]-a[0]*b[2],b[1]*a[2]-a[1]*b[2]],U=vec(av,bv),W=vec(cv,dv);let eid=ev.length;ev.push({i,j,v,s:p&1,t:q&1,U,W,flags:[]});P.events.push({eid,X,s:p&1});Q.events.push({eid,X:Y,s:q&1});HG.integerBitsMax=Math.max(HG.integerBitsMax,...X.map(x=>abs(x).toString(2).length));
 }
 for(let P of paths){let a=klein(P.a0),b=klein(P.b0),coord=a[0]*b[2]!==b[0]*a[2]?0:1,dir=sg(b[coord]*a[2]-a[coord]*b[2]);assert(dir);P.events.sort((u,v)=>dir*sg(u.X[coord]*v.X[2]-v.X[coord]*u.X[2]));for(let j=1;j<P.events.length;j++)if(P.events[j].X[coord]*P.events[j-1].X[2]===P.events[j-1].X[coord]*P.events[j].X[2]){HG.tieDegenerate++;return null;}}
 threeAudit(n,paths,ev);
 // Real plane signed crossing splits and old rim rotations.
 let N=base+2*ev.length,E1=[],Rot=Array.from({length:base},()=>[]),oldPorts=Array.from({length:n},()=>[]),add=(a,b,t)=>E1.push([a,b,t]),mat=p=>base+((p-base)^1);
 for(let a=0;a<n;a++){add(a,n+a,'F');add(n+a,(a+1)%n,'F');Rot[n+a]=[(a+1)%n,a];}for(let k=0;k<ev.length;k++)add(base+2*k,base+2*k+1,'M');
 for(let [k,P]of paths.entries()){
  let L=P.events;if(!L.length){let p=N++,q=N++;add(p,q,'M');add(P.a,p,'C');add(q,P.b,'C');Rot[p]=[P.a,q];Rot[q]=[p,P.b];oldPorts[P.a].push({p,z:P.b0});oldPorts[P.b].push({p:q,z:apply(inv(P.trans.get(P.b)),P.a0)});continue;}
  for(let j=0;j<L.length;j++){let z=L[j],e=ev[z.eid],p=base+2*z.eid+z.s,q=mat(p),prev=j?mat(base+2*L[j-1].eid+L[j-1].s):P.a,next=j+1<L.length?base+2*L[j+1].eid+L[j+1].s:P.b;add(prev,p,'C');if(j+1===L.length)add(q,next,'C');let v=k===e.i?e.U:e.W;e.flags.push({p,neighbor:prev,v:v.map(x=>-x)},{p:q,neighbor:next,v});if(j===0)oldPorts[P.a].push({p,z:P.b0});if(j===L.length-1)oldPorts[P.b].push({p:q,z:apply(inv(P.trans.get(P.b)),P.a0)});}
 }
 for(let a=0;a<n;a++){let L=oldPorts[a],z=oldC[a];L.sort((x,y)=>{let i=cmp(x.z,z)>0?0:1,j=cmp(y.z,z)>0?0:1;return i-j||cmp(x.z,y.z);});Rot[a]=[n+a,...L.map(x=>x.p),n+(a+n-1)%n];}
 let half=v=>v[1]>0n||v[1]===0n&&v[0]>=0n?0:1,angle=(a,b)=>half(a.v)-half(b.v)||-sg(a.v[0]*b.v[1]-a.v[1]*b.v[0]);
 for(let [i,e]of ev.entries()){let p=base+2*i,q=p+1,L=e.flags.slice().sort(angle);assert.equal(L.length,4);let j=L.findIndex((x,k)=>x.p===p&&L[(k+3)%4].p===q);assert(j>=0);L=L.slice(j).concat(L.slice(0,j));assert.deepEqual(L.map(x=>x.p),[p,p,q,q]);Rot[p]=[q,L[0].neighbor,L[1].neighbor];Rot[q]=[p,L[2].neighbor,L[3].neighbor];}
 let D=new Map(E1.map(e=>[K(e[0],e[1]),e[2]]));assert.equal(D.size,E1.length);let seen=new Set,F=0;for(let a=0;a<N;a++)for(let b of Rot[a]){assert(Rot[b].includes(a)&&D.has(K(a,b)));let st=a+','+b;if(seen.has(st))continue;let u=a,v=b;F++;do{let z=u+','+v;assert(!seen.has(z));seen.add(z);let L=Rot[v],k=L.indexOf(u);[u,v]=[v,L[(k+1)%L.length]];}while(u+','+v!==st);}assert.equal(seen.size,2*E1.length);assert.equal(N-E1.length+F,2);
 let A=Array.from({length:N},()=>[]);for(let[a,b,t]of E1)if(t==='C'){A[a].push(b);A[b].push(a);}let U=[];for(let a=0;a<n;a++){let L=A[a].slice(),Z=new Set(L);for(let j=0;j<L.length;j++)for(let p of A[mat(L[j])])if(p>=base&&!Z.has(p)){Z.add(p);L.push(p);}assert(!L.some(p=>Z.has(mat(p))));U.push(Z);}for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){assert.equal([...U[a]].some(p=>U[b].has(mat(p))),has(a,b));HG.pairProjection++;}
 HG.crossings+=ev.length;HG.paid+=(N-base)/2;HG.rotationDarts+=seen.size;HG.macroPolygons+=polys.size;HG.routeCount+=R.length;HG.polyVisits+=paths.reduce((s,p)=>s+p.P.length,0);return true;
 }
 let ok=false;for(let i=1;i<=20;i++)if(layout()){HG.maxAttempts=Math.max(HG.maxAttempts,i);ok=true;break;}assert(ok);HG.stocks++;
}
let KER={stocks:0,initPairs:0,finalPairs:0,initialMacro:0,sccMerges:0,duplicates:0,redundant:0,equalMerge:0,degreeMerge:0,oldMerge:0,checks:0,dags:0,projection:0,components:0,outerDebt:0,breakIdentity:0,strictArcs:0,pathChecks:0,maxOld:0,maxPaid:0,finalDarts:0,grid:0,example:null};
function signedKernel(n,E0,Rot,N0,has){
 const base=2*n,nn=base+(N0-base)/2,V=Array.from({length:nn},(_,i)=>i<n?'old':i<base?'frame':'hid'),RR=Array.from({length:nn},()=>[]),E=[],oldId=new Map,mm=a=>a<base?a:base+Math.floor((a-base)/2),flag=a=>a<base?0:(a-base)%2;
 for(let[a,b,t]of E0)if(t!=='M'){let id=E.length;oldId.set(K(a,b),id);E.push({a:mm(a),b:mm(b),sa:flag(a),sb:flag(b),t,on:true});}
 for(let a=0;a<base;a++)RR[a]=Rot[a].map(b=>oldId.get(K(a,b)));
 for(let a=base;a<N0;a+=2){let p=Rot[a],q=Rot[a+1],i=p.indexOf(a+1),j=q.indexOf(a);RR[mm(a)]=p.slice(i+1).concat(p.slice(0,i)).map(b=>oldId.get(K(a,b))).concat(q.slice(j+1).concat(q.slice(0,j)).map(b=>oldId.get(K(a+1,b))));}
 const oth=(e,a)=>{assert(e.a===a||e.b===a);return e.a===a?e.b:e.a;},fl=(e,a)=>{assert(e.a===a||e.b===a);return e.a===a?e.sa:e.sb;},live=()=>V.flatMap((v,i)=>v?[i]:[]),del=(i)=>{let e=E[i];assert(e.on);e.on=false;RR[e.a]=RR[e.a].filter(j=>j!==i);RR[e.b]=RR[e.b].filter(j=>j!==i);};
 function darts(Filt=null,vertices=live()){let X=new Set(vertices),D=Array.from({length:nn},(_,a)=>RR[a].filter(i=>!Filt||Filt(E[i]))),seen=new Set,F=[];for(let a of X)for(let i of D[a]){let e=E[i],b=oth(e,a);assert(e.on&&X.has(b)&&D[b].includes(i));let start=a+','+i;if(seen.has(start))continue;let u=a,j=i,L=[],ids=[],br=0;do{let k=u+','+j;assert(!seen.has(k));seen.add(k);L.push(u);ids.push(j);let v=oth(E[j],u),C=D[v],q=C[(C.indexOf(j)+1)%C.length];if(fl(E[j],v)===fl(E[q],v))br++;[u,j]=[v,q];}while(u+','+j!==start);F.push({L,ids,br});}return{F,darts:seen.size};}
 function arc(){let A=Array.from({length:2*nn},()=>[]),B=Array.from({length:2*nn},()=>[]);for(let i=0;i<E.length;i++)if(E[i].on&&E[i].t==='C'){let e=E[i],u=2*e.a+e.sa,v=2*e.b+e.sb;assert(e.a!==e.b&&V[e.a]!=='frame'&&V[e.b]!=='frame');for(let [a,b]of [[u^1,v],[v^1,u]]){A[a].push({v:b,i});B[b].push({v:a,i});}}return{A,B};}
 function reach(A,p,omit=-1){let L=[p],S=new Set(L);for(let i=0;i<L.length;i++)for(let e of A[L[i]])if(e.i!==omit&&!S.has(e.v)){S.add(e.v);L.push(e.v);}return S;}
 function state(expectDAG=false){let F=darts();assert.equal(F.darts,2*E.filter(e=>e.on).length);assert.equal(live().length-F.darts/2+F.F.length,2);assert(F.F.some(f=>f.ids.length===2*n&&f.ids.every(i=>E[i].t==='F')));let{A,B}=arc(),R=Array.from({length:2*nn},(_,p)=>V[p>>1]&&V[p>>1]!=='frame'?reach(A,p):new Set),aa=new Int32Array(2*nn),bb=new Int32Array(2*nn);
  for(let a=0;a<n;a++){assert.equal(A[2*a].length,0);assert.equal(B[2*a+1].length,0);let U=R[2*a+1];assert(!U.has(2*a));for(let v of live())if(V[v]==='hid')assert(!(U.has(2*v)&&U.has(2*v+1)));for(let b=a+1;b<n;b++){assert.equal(U.has(2*b),has(a,b));assert.equal(R[2*b+1].has(2*a),has(a,b));KER.projection++;}for(let p of U)aa[p]|=1<<a;}
  for(let p=0;p<2*nn;p++)if(V[p>>1]&&V[p>>1]!=='frame'){for(let a=0;a<n;a++)if(R[p].has(2*a))bb[p]|=1<<a;if(V[p>>1]==='hid')assert(aa[p]&&bb[p]);if(expectDAG)for(let q of R[p])if(q!==p)assert(!R[q].has(p));}
  KER.checks++;KER.dags+=+expectDAG;return{A,B,R,aa,bb};}
 function contract(id,u,v){let e=E[id],a=u>>1,b=v>>1;assert(e.on&&e.t==='C'&&(e.a===a&&e.b===b||e.a===b&&e.b===a));assert(a!==b&&(V[a]==='hid'||V[b]==='hid'));let keep=V[a]==='old'?a:V[b]==='old'?b:a,drop=keep===a?b:a,delta=(u&1)^(v&1);assert(V[drop]==='hid');if(V[keep]==='old')KER.oldMerge++;
  let sp=(L,i)=>{let k=L.indexOf(i);assert(k>=0);return L.slice(k+1).concat(L.slice(0,k));},L=sp(RR[keep],id),M=sp(RR[drop],id);E[id].on=false;RR[keep]=L.concat(M);RR[drop]=[];V[drop]=null;
  for(let j of M){let z=E[j];if(z.a===drop){z.a=keep;z.sa^=delta;}else{assert(z.b===drop);z.b=keep;z.sb^=delta;}}
  for(let j of [...new Set(RR[keep])]){let z=E[j];if(z.on&&z.a===z.b){assert(z.t==='C'&&z.sa!==z.sb);z.on=false;RR[keep]=RR[keep].filter(i=>i!==j);}}
 }
 function dedup(strict){let M=new Map;for(let i=0;i<E.length;i++){let e=E[i];if(!e.on)continue;let a=e.a,b=e.b,k=K(a,b),s=a<b?e.sa*2+e.sb:e.sb*2+e.sa,old=M.get(k);if(!old){old=new Map;M.set(k,old);}if(old.has(s)){assert(e.t==='C'&&E[old.get(s)].t==='C');del(i);KER.duplicates++;}else{if(strict)assert(!old.size);old.set(s,i);}}}
 KER.stocks++;KER.initPairs+=(N0-base)/2;let S=state(false);for(;;){let found=null;for(let u=0;u<S.A.length&&!found;u++)for(let {v,i}of S.A[u])if(S.R[v].has(u)){found=[i,u,v];break;}if(!found)break;contract(...found);dedup(false);KER.sccMerges++;S=state(false);}dedup(true);S=state(true);KER.initialMacro+=live().filter(v=>V[v]==='hid').length;hyperbolicAudit(n,V,E,RR,S,has,shortestAudit(n,V,E,S,has));
 for(;;){let red=null,eq=null,deg=null;
  for(let u=0;u<S.A.length&&red===null;u++)for(let{v,i}of S.A[u])if(reach(S.A,u,i).has(v)){red=i;break;}if(red!==null){del(red);KER.redundant++;S=state(true);continue;}
  for(let u=0;u<S.A.length&&!eq;u++)if(V[u>>1]==='hid')for(let{v,i}of S.A[u])if(V[v>>1]==='hid'&&(S.aa[u]===S.aa[v]||S.bb[u]===S.bb[v])){eq=[i,u,v];break;}
  if(eq){contract(...eq);dedup(true);KER.equalMerge++;S=state(true);continue;}
  for(let u=0;u<S.A.length&&!deg;u++)if(V[u>>1]==='hid'){assert(S.A[u].length&&S.B[u].length);if(S.A[u].length===1){let {v,i}=S.A[u][0];deg=[i,u,v];}else if(S.B[u].length===1){let {v,i}=S.B[u][0];deg=[i,v,u];}}
  if(deg){contract(...deg);dedup(true);KER.degreeMerge++;S=state(true);continue;}break;
 }
 let pop=x=>{let r=0;for(;x;x&=x-1)r++;return r;};let seen=new Set;for(let a of live())if(V[a]!=='frame'&&!seen.has(a)){let Q=[a];seen.add(a);for(let j=0;j<Q.length;j++)for(let i of RR[Q[j]])if(E[i].t==='C'){let b=oth(E[i],Q[j]);if(!seen.has(b)){seen.add(b);Q.push(b);}}let L=Q.filter(v=>V[v]==='old'),H=Q.filter(v=>V[v]==='hid'),l=L.length,h=H.length;if(Q.length===1){assert.equal(l,1);assert.equal(h,0);continue;}KER.components++;KER.maxOld=Math.max(KER.maxOld,l);let R0=darts(e=>e.t==='C',Q),F=R0.F;assert.equal(Q.length-R0.darts/2+F.length,2);assert(F.every(f=>f.br>=2));assert(F.filter(f=>f.L.length===3).every(f=>f.br===3));let out=F.find(f=>L.every(a=>f.L.includes(a)));assert(out);let TI=F.filter(f=>f!==out&&f.L.length===3).length,D=E.filter(e=>e.on&&e.t==='C'&&Q.includes(e.a)&&V[e.a]==='old'&&V[e.b]==='old').length,extra=0,P=0,degreeSum=0;for(let v of H){let Z=RR[v],trans=Z.reduce((n,i,j)=>n+(fl(E[i],v)!==fl(E[Z[(j+1)%Z.length]],v)),0);assert(trans>=2);extra+=trans-2;let aa=fl(E[Z[0]],v);let d0=S.A[2*v].length,d1=S.B[2*v].length;assert(d0>=2&&d1>=2);P+=Math.abs(d0-d1);degreeSum+=Z.length-4;for(let p of [2*v,2*v+1]){assert(pop(S.aa[p])>=2&&pop(S.aa[p])<=l-2);assert(pop(S.bb[p])>=2);for(let {v:q}of S.A[p])if(V[q>>1]==='hid'){assert(pop(S.aa[q])>pop(S.aa[p])&&pop(S.bb[q])<pop(S.bb[p]));KER.strictArcs++;}}}
 for(let a of L){let d=S.A[2*a+1].length;P+=d;degreeSum+=d;}assert.equal(F.reduce((s,f)=>s+f.br-2,0)+extra,2*l-4);assert(TI+extra<=l-2);assert(out.br>=l&&out.L.length>=l&&out.L.length>=2*l-2*D);assert(degreeSum<=4*l-4-out.L.length+TI);assert(P<=degreeSum&&P-2*D<=2*l-4+TI);KER.breakIdentity++;KER.outerDebt++;
 if(l>=4){assert(4*h<=(P-2*D)*(l-3));KER.pathChecks++;}else assert.equal(h,0);let t=h+extra/2+D;if(l>=5)assert(t<=(3*l*l-13*l+18)/4+1e-9);}
 // Expand physical signed macro rotations into exact actual matching rings. No old wires remain: each direct edge becomes a new 1-pair path.
 let N=base,mp=new Map,rings=[],R=Array.from({length:base},()=>[]),E1=[],ends=new Map,add=(a,b,t)=>E1.push([a,b,t]),M=(v,i)=>v<base?v:mp.get(v+','+i);
 for(let v of live())if(V[v]==='hid'){let L=RR[v],j=L.findIndex((i,k)=>fl(E[i],v)===0&&fl(E[L[(k+L.length-1)%L.length]],v)===1);assert(j>=0);L=L.slice(j).concat(L.slice(0,j));let runs=[];for(let i of L){if(!runs.length||fl(E[runs.at(-1)[0]],v)!==fl(E[i],v))runs.push([i]);else runs.at(-1).push(i);}assert(runs.length%2===0);let st=N,Nr=runs.length;N+=Nr;rings.push({v,st,runs});for(let j=0;j<Nr;j++){for(let i of runs[j])mp.set(v+','+i,st+j);if(j%2===0)add(st+j,st+j+1,'M');else if(Nr>2)add(st+j,st+(j+1)%Nr,'C');}}
 for(let i=0;i<E.length;i++){let e=E[i];if(!e.on)continue;let a=M(e.a,i),b=M(e.b,i);assert(a!==undefined&&b!==undefined);if(e.t==='C'&&V[e.a]==='old'&&V[e.b]==='old'){let p=N++,q=N++;add(a,p,'C');add(p,q,'M');add(q,b,'C');ends.set(e.a+','+i,p);ends.set(e.b+','+i,q);R[p]=[a,q];R[q]=[p,b];}else{add(a,b,e.t);ends.set(e.a+','+i,b);ends.set(e.b+','+i,a);}}
 for(let a=0;a<base;a++)R[a]=RR[a].map(i=>ends.get(a+','+i));for(let {v,st,runs}of rings)for(let j=0;j<runs.length;j++){let k=runs.length,p=st+j,prev=st+(j+k-1)%k,next=st+(j+1)%k;R[p]=[prev,...runs[j].map(i=>ends.get(v+','+i)),...(prev===next?[]:[next])];}
 let M0=new Map(E1.map(e=>[K(e[0],e[1]),e[2]]));assert.equal(M0.size,E1.length);let DD=new Set,F1=0;for(let a=0;a<N;a++)for(let b of R[a]){assert(R[b].includes(a)&&M0.has(K(a,b)));let start=a+','+b;if(DD.has(start))continue;let u=a,v=b;F1++;do{let k=u+','+v;assert(!DD.has(k));DD.add(k);let L=R[v],j=L.indexOf(u);[u,v]=[v,L[(j+1)%L.length]];}while(u+','+v!==start);}assert.equal(DD.size,2*E1.length);assert.equal(N-E1.length+F1,2);
 let A=Array.from({length:N},()=>[]),mate=p=>base+((p-base)^1);for(let[a,b,t]of E1)if(t==='C'){A[a].push(b);A[b].push(a);}let U=[];for(let a=0;a<n;a++){let L=A[a].slice(),Z=new Set(L);for(let j=0;j<L.length;j++)for(let p of A[mate(L[j])])if(p>=base&&!Z.has(p)){Z.add(p);L.push(p);}assert(!L.some(p=>Z.has(mate(p))));U.push(Z);}for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)assert.equal([...U[a]].some(p=>U[b].has(mate(p))),has(a,b));
 let t=(N-base)/2;KER.finalPairs+=t;KER.maxPaid=Math.max(KER.maxPaid,t);KER.finalDarts+=DD.size;if(!KER.example&&(N0-base)/2>t+5)KER.example={n,before:(N0-base)/2,after:t,edges:Array.from({length:n},(_,a)=>Array.from({length:n},(_,b)=>a<b&&has(a,b)?[a,b]:null)).flat().filter(Boolean)};
}

let T={stocks:0,maxM:0,paid:0,rotDarts:0,faces:0,projection:0,nonincidentChecks:0,rowColumn:0};
function grid(m,reduce){let n=4*m,base=2*n,N=base+2*m*m,P=Array(N),E=[],Rot=Array.from({length:N},()=>[]),idx=(i,j)=>base+2*(i*m+j),Tj=j=>j,Ri=i=>m+i,Bj=j=>2*m+(m-1-j),Li=i=>3*m+(m-1-i),add=(a,b,t)=>{E.push([a,b,t]);Rot[a].push(b);Rot[b].push(a);};
 for(let j=0;j<m;j++){P[Tj(j)]=[2*(10*(j+1)-1),0];P[Bj(j)]=[2*(10*(j+1)+1),-20*(m+1)];}
 for(let i=0;i<m;i++){P[Li(i)]=[0,2*(-10*(i+1)+1)];P[Ri(i)]=[20*(m+1),2*(-10*(i+1)-1)];}
 for(let a=0;a<n;a++){let b=(a+1)%n;P[n+a]=P[a].map((v,k)=>(v+P[b][k])/2);add(a,n+a,'F');add(n+a,b,'F');}
 for(let i=0;i<m;i++)for(let j=0;j<m;j++){let p=idx(i,j),q=p+1;P[p]=[2*(10*(j+1)-1),2*(-10*(i+1)+1)];P[q]=[2*(10*(j+1)+1),2*(-10*(i+1)-1)];add(p,q,'M');if(i+1<m)add(q,idx(i+1,j),'C');else add(q,Bj(j),'C');if(j+1<m)add(q,idx(i,j+1),'C');else add(q,Ri(i),'C');if(i===0)add(Tj(j),p,'C');if(j===0)add(Li(i),p,'C');}
 const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],det=(a,b)=>a[0]*b[1]-a[1]*b[0],half=a=>a[1]>0||a[1]===0&&a[0]>=0?0:1,orient=(a,b,c)=>Math.sign(det(sub(P[b],P[a]),sub(P[c],P[a]))),on=(a,b,c)=>orient(a,b,c)===0&&P[c].every((v,j)=>Math.min(P[a][j],P[b][j])<=v&&v<=Math.max(P[a][j],P[b][j]));
 for(let a=0;a<N;a++)Rot[a].sort((b,c)=>{let u=sub(P[b],P[a]),v=sub(P[c],P[a]);return half(u)-half(v)||-Math.sign(det(u,v));});
 for(let i=0;i<E.length;i++)for(let j=0;j<i;j++){let[a,b]=E[i],[c,d]=E[j];if(new Set([a,b,c,d]).size<4)continue;let z=orient(a,b,c)*orient(a,b,d),w=orient(c,d,a)*orient(c,d,b);assert(!(z<0&&w<0)&&!on(a,b,c)&&!on(a,b,d)&&!on(c,d,a)&&!on(c,d,b));T.nonincidentChecks++;}
 let D=new Set(E.map(e=>K(e[0],e[1]))),seen=new Set,F=0;for(let a=0;a<N;a++)for(let b of Rot[a]){assert(Rot[b].includes(a)&&D.has(K(a,b)));let start=a+','+b;if(seen.has(start))continue;let u=a,v=b;F++;do{let k=u+','+v;assert(!seen.has(k));seen.add(k);let L=Rot[v],j=L.indexOf(u);[u,v]=[v,L[(j+1)%L.length]];}while(u+','+v!==start);}assert.equal(seen.size,2*E.length);assert.equal(N-E.length+F,2);T.rotDarts+=seen.size;T.faces+=F;
 let A=Array.from({length:N},()=>[]),mat=p=>base+((p-base)^1);for(let[a,b,t]of E)if(t==='C'){A[a].push(b);A[b].push(a);}let U=[];for(let a=0;a<n;a++){let L=A[a].slice(),Z=new Set(L);for(let j=0;j<L.length;j++)for(let p of A[mat(L[j])])if(p>=base&&!Z.has(p)){Z.add(p);L.push(p);}assert(!L.some(p=>Z.has(mat(p))));U.push(Z);}
 let wanted=new Set;for(let i=0;i<m;i++)for(let j=0;j<m;j++){wanted.add(K(Li(i),Bj(j)));wanted.add(K(Tj(i),Ri(j)));if(j>=i){wanted.add(K(Li(i),Ri(j)));wanted.add(K(Tj(i),Bj(j)));}}let has=(a,b)=>a!==b&&wanted.has(K(a,b));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){assert.equal([...U[a]].some(p=>U[b].has(mat(p))),has(a,b));T.projection++;}
 for(let i=0;i<m;i++)for(let j=0;j<m;j++){let p=idx(i,j);assert(U[Li(i)].has(p)&&U[Ri(i)].has(mat(p))&&U[Tj(j)].has(p)&&U[Bj(j)].has(mat(p)));T.rowColumn++;}
 T.stocks++;T.maxM=Math.max(T.maxM,m);T.paid+=m*m;if(reduce){let q=KER.finalPairs;signedKernel(n,E,Rot.map(L=>L.slice().reverse()),N,has);assert(KER.finalPairs-q>=m*m);KER.grid++;}
}
for(let m=1;m<=5;m++)grid(m,true);
console.log(JSON.stringify({T,KER,SP,HG,THREE}));
