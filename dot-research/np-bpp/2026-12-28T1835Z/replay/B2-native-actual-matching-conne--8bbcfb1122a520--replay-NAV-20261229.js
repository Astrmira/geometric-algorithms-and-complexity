function fitCycle(bank,u){
 let n=bank.arcs.length,A=bank.cycles.map((cy,i)=>[...Array.from({length:n},(_,e)=>R(cy.es.includes(e)?1:0)),u[i]]),piv=[],k=0;
 for(let col=0;col<n;col++){let i=k;while(i<A.length&&zero(A[i][col]))i++;if(i===A.length)continue;[A[i],A[k]]=[A[k],A[i]];let a=A[k][col];A[k]=A[k].map(x=>div(x,a));for(let j=0;j<A.length;j++)if(j!==k&&!zero(A[j][col])){let z=A[j][col];A[j]=A[j].map((x,b)=>sub(x,mul(z,A[k][b])));}piv.push(col);k++;}
 for(let r of A)if(r.slice(0,n).every(zero)&&!zero(r[n]))return null;
 let w=Array.from({length:n},()=>R(0));for(let i=0;i<k;i++)w[piv[i]]=A[i][n];return w;
}
function complete(C,t){
 const keep=t.length;
 function stats(){let d=Array.from({length:3},()=>new Int32Array(C)),p=new Map();for(let e of t)for(let a=0;a<3;a++){d[a][e[a]]++;for(let b=a+1;b<3;b++){let k=a+','+b+':'+e[a]+','+e[b];p.set(k,(p.get(k)||0)+1);}}return{d,p};}
 let st=stats();if(st.d.some(a=>Array.from(a).some(x=>x>3))||[...st.p.values()].some(x=>x!==1))throw Error('partial');
 const slots=st.d.map(a=>Array.from(a).flatMap((x,i)=>Array(3-x).fill(i))),M=slots[0].length;
 if(M<=36||slots.some(a=>a.length!==M))throw Error('slots');
 for(let i=0;i<M;i++)t.push(slots.map(a=>a[i]));
 const pair=(a,b,x,y)=>a<b?a+','+b+':'+x+','+y:b+','+a+':'+y+','+x;
 let swaps=0;
 for(;;){
  st=stats();let clash=null;
  outer:for(let i=keep;i<t.length;i++)for(let a=0;a<3;a++)for(let b=a+1;b<3;b++)if(st.p.get(pair(a,b,t[i][a],t[i][b]))>1){clash=[i,b];break outer;}
  if(!clash)break;const [i,b]=clash,e=t[i];let donor=-1;
  outer:for(let j=keep;j<t.length;j++){if(i===j)continue;let f=t[j];for(let a=0;a<3;a++)if(a!==b&&(st.p.has(pair(a,b,e[a],f[b]))||st.p.has(pair(a,b,f[a],e[b]))))continue outer;donor=j;break;}
  if(donor<0)throw Error('no donor');[t[i][b],t[donor][b]]=[t[donor][b],t[i][b]];if(++swaps>10*M)throw Error('cap');
 }
 const N=3*C;st=stats();if(t.length!==N||st.d.some(a=>Array.from(a).some(x=>x!==3))||[...st.p.values()].some(x=>x!==1))throw Error('completion');
 return{C,N,keep,triples:t,swaps};
}
function nativeCheck(raw){
 const {C,N,triples:t}=raw;
 let d=Array.from({length:3},()=>new Int32Array(C)),pairs=new Set(),adj=Array.from({length:2*N},()=>[]);
 t.forEach((e,id)=>{for(let a=0;a<3;a++){
  d[a][e[a]]++;adj[a*C+e[a]].push(N+id);adj[N+id].push(a*C+e[a]);for(let b=a+1;b<3;b++){let k=a+','+b+':'+e[a]+','+e[b];if(pairs.has(k))throw Error('improper');pairs.add(k);}
 }});
 if(t.length!==N||d.some(a=>Array.from(a).some(x=>x!==3)))throw Error('degree');
 let seen=new Set([0]),q=[0];for(let i=0;i<q.length;i++)for(let v of adj[q[i]])if(!seen.has(v)){seen.add(v);q.push(v);}if(q.length!==2*N)throw Error('disconn');
}
function affineControl(raw,name,supplied=null){
  const {C,N,keep,triples}=raw;
  const A=Array.from({length:C},()=>[]);
  for(let e=0;e<keep;e++)A[triples[e][0]].push(e);
  const mR=new Int32Array(C).fill(-1),mL=new Int32Array(C).fill(-1);
  function aug(u,seen){for(let e of A[u]){let v=triples[e][1];if(seen[v])continue;seen[v]=1;let old=mR[v];if(old<0||aug(triples[old][0],seen)){mL[u]=e;mR[v]=e;return true;}}return false;}
  if(supplied){for(let e of supplied){let[u,v]=triples[e];if(mL[u]>=0||mR[v]>=0)throw Error('bad supplied');mL[u]=mR[v]=e;}}else for(let u=0;u<C;u++)if(!aug(u,new Uint8Array(C)))throw Error('no PM');
  const ref=[...mL],refSet=new Set(ref),refRight=new Int32Array(C);
  for(let u=0;u<C;u++)refRight[triples[ref[u]][1]]=u;
  const score=es=>{let q=new Uint8Array(C);for(let e of es)q[triples[e][2]]^=1;return Array.from(q).reduce((a,b)=>a+b,0);},Q0=score(ref);
  function actualPM(es){let L=new Set(),R=new Set();for(let e of es){if(e<0||e>=keep)return false;L.add(triples[e][0]);R.add(triples[e][1]);}return es.length===C&&L.size===C&&R.size===C;}
  if(!actualPM(ref))throw Error('bad ref');
  const arcs=[];for(let e=0;e<keep;e++)if(!refSet.has(e))arcs.push({e,u:triples[e][0],v:refRight[triples[e][1]]});
  const DA=Array.from({length:C},()=>[]);for(let i=0;i<arcs.length;i++)DA[arcs[i].u].push(i);
  function path(u,v,allowed=null){
    const Q=[u],prev=new Int32Array(C).fill(-2);prev[u]=-1;
    for(let i=0;i<Q.length;i++){if(Q[i]===v)break;for(let e of DA[Q[i]])if(!allowed||allowed.has(e)){let w=arcs[e].v;if(prev[w]===-2){prev[w]=e;Q.push(w);}}}
    if(prev[v]===-2)return null;const out=[];for(let w=v;w!==u;){let e=prev[w];out.push(e);w=arcs[e].u;}return out.reverse();
  }
  const allowedA=new Set();for(let i=0;i<arcs.length;i++)if(path(arcs[i].v,arcs[i].u)!==null)allowedA.add(i);
  const allowedE=new Set(ref);for(let i of allowedA)allowedE.add(arcs[i].e);
  const comp=new Int32Array(C).fill(-1),roots=[];
  for(let i=0;i<C;i++)if(comp[i]<0){
    let k=roots.length;roots.push(i);
    for(let j=0;j<C;j++)if(path(i,j,allowedA)!==null&&path(j,i,allowedA)!==null)comp[j]=k;
  }
  const fw=Array.from({length:C},(_,v)=>path(roots[comp[v]],v,allowedA)),bw=Array.from({length:C},(_,v)=>path(v,roots[comp[v]],allowedA));
  const cache=new Map(),cycles=[],coef=new Map(),w=new Int32Array(keep);
  function decompose(W){
    if(!W.length)return [];
    let vs=[arcs[W[0]].u],es=[],out=[];
    for(let e of W){
      const a=arcs[e];if(vs.at(-1)!==a.u)throw Error('walk');
      let j=vs.indexOf(a.v);
      if(j<0){es.push(e);vs.push(a.v);}else{out.push([...es.slice(j),e]);es=es.slice(0,j);vs=vs.slice(0,j+1);}
    }
    if(es.length)throw Error('walk not closed');
    return out;
  }
  function cycleID(es){
    const key=[...es].sort((a,b)=>a-b).join(',');if(cache.has(key))return cache.get(key);
    let M=[...ref];for(let i of es){let a=arcs[i];M[a.u]=a.e;}
    if(!actualPM(M))throw Error('actual cycle switch');
    const id=cycles.length;cycles.push({M,delta:score(M)-Q0,es});cache.set(key,id);return id;
  }
  let maxWeight=0;
  for(let i of allowedA){
    const a=arcs[i],W1=[...fw[a.u],i,...bw[a.v]],W2=[...fw[a.v],...bw[a.v]],map=new Map();
    for(let C of decompose(W1)){let j=cycleID(C);map.set(j,(map.get(j)||0)+1);}
    for(let C of decompose(W2)){let j=cycleID(C);map.set(j,(map.get(j)||0)-1);}
    let z=0;for(let [j,m] of map)z+=m*cycles[j].delta;
    w[a.e]=z;coef.set(a.e,map);maxWeight=Math.max(maxWeight,Math.abs(z));
  }
  if(maxWeight>4*C*C)throw Error('bounded integer potential');
  const predicted=M=>Q0+M.reduce((a,e)=>a+w[e],0);
 return {Q0,w:[...w],ref,cycles,coef,predicted,arcs};
}const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t;}return a;},
rat=(a,b=1n)=>{if(!b)throw Error('div');if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];},
add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>rat(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]),zero=a=>!a[0],eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],R=a=>rat(BigInt(a));

function make(t){
 let V=Array.from({length:t},(_,i)=>i<t/2?[1,1]:[1,2]),inc=Array.from({length:t},()=>[]),tr=[],C=0;
 for(let i=0;i<t;i++)for(let j=i+1;j<t;j++){
  let w=V[i][0]*V[j][0]+V[i][1]*V[j][1];
  for(let k=0;k<w;k++){let a=C++,b=C++;inc[i].push([a,b]);inc[j].push([b,a]);}
 }
 let N=3*C,pos=0;for(let i=0;i<t;i++){let a=pos,d=inc[i].length;pos+=d;for(let j=0;j<d;j++){let[u,v]=inc[i][j];tr.push([a+j,a+j,u],[a+(j+1)%d,a+j,v]);}}
 if(pos!==C||tr.length!==2*C)throw Error('count');
 let raw=complete(C,tr);nativeCheck(raw);let sd=(0x5f2e9aa1^t)>>>0;function rand(){sd^=sd<<13;sd^=sd>>>17;sd^=sd<<5;return sd>>>0;}
 function shuffle(a){for(let i=a.length-1;i>0;i--){let j=rand()%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
 let p=Array.from({length:3},()=>shuffle(Array.from({length:C},(_,i)=>i))),order=[...shuffle(Array.from({length:raw.keep},(_,i)=>i)),...shuffle(Array.from({length:N-raw.keep},(_,i)=>raw.keep+i))];raw.triples=order.map(e=>tr[e].map((v,j)=>p[j][v]));nativeCheck(raw);return raw;
}
const dot=(a,b)=>a.reduce((z,x,i)=>add(z,mul(x,b[i])),R(0)),vadd=(a,b)=>a.map((x,i)=>add(x,b[i])),mv=(A,v)=>A.map(r=>dot(r,v)),mm=(A,B)=>A.map(a=>B[0].map((_,j)=>a.reduce((z,x,i)=>add(z,mul(x,B[i][j])),R(0)))),det2=A=>sub(mul(A[0][0],A[1][1]),mul(A[0][1],A[1][0])),inv2=A=>{let d=det2(A);if(zero(d))throw Error('singular');return [[div(A[1][1],d),div(neg(A[0][1]),d)],[div(neg(A[1][0]),d),div(A[0][0],d)]];};
function floorR(a){let[x,y]=a;return x>=0n?x/y:-((-x+y-1n)/y);}function floorSqrt(x){let lo=0n,hi=1n;while(hi*hi<=x)hi*=2n;while(lo+1n<hi){let m=(lo+hi)/2n;if(m*m<=x)lo=m;else hi=m;}return lo;}
function cmp(a,b){let d=a[0]*b[1]-b[0]*a[1];return d<0n?-1:d>0n?1:0;}
function solveRat(A,b){
 let d=A[0].length,k=0,piv=[],M=A.map((r,i)=>[...r,b[i]]);
 for(let col=0;col<d;col++){let i=k;while(i<M.length&&zero(M[i][col]))i++;if(i===M.length)continue;[M[k],M[i]]=[M[i],M[k]];let a=M[k][col];M[k]=M[k].map(v=>div(v,a));for(let j=0;j<M.length;j++)if(j!==k&&!zero(M[j][col])){let a=M[j][col];M[j]=M[j].map((v,b)=>sub(v,mul(a,M[k][b])));}piv.push(col);k++;}
 for(let r of M)if(r.slice(0,d).every(zero)&&!zero(r[d]))return null;let x=Array.from({length:d},()=>R(0));for(let i=0;i<k;i++)x[piv[i]]=M[i][d];return{rank:k,x};
}

function make(t){
 let V=Array.from({length:t},(_,i)=>i<t/2?[1,1]:[1,2]),inc=Array.from({length:t},()=>[]),tr=[],C0=0;
 for(let i=0;i<t;i++)for(let j=i+1;j<t;j++){let w=V[i][0]*V[j][0]+V[i][1]*V[j][1];for(let k=0;k<w;k++){let a=C0++,b=C0++;inc[i].push([a,b,j]);inc[j].push([b,a,i]);}}
 let modes=[],pos=0,design=Array.from({length:t},()=>new Map());
 for(let i=0;i<t;i++){let a=pos,d=inc[i].length;pos+=d;let mm=[[],[]],used=new Set();
  for(let j=0;j<d;j++){let[u,v,k]=inc[i][j];mm[0].push(tr.length);tr.push([a+j,a+j,u]);mm[1].push(tr.length);tr.push([a+(j+1)%d,a+j,v]);}
  for(let neighbor of [i-1,i+1].filter(x=>x>=0&&x<t)){let j=inc[i].findIndex((x,j)=>x[2]!==neighbor&&!used.has(j));if(j<0)throw Error('design');used.add(j);design[i].set(neighbor,{vertex:a+j,color:inc[i][j][0],diag:mm[0][j]});}
  modes.push(mm);
 }
 if(pos!==C0)throw Error('base');
 let connect=[],priv=[];
 for(let i=0;i<t-1;i++){
  let a=C0+2*i,b=a+1,p=a,q=b,u=design[i].get(i+1),v=design[i+1].get(i),add=[],remove=[u.diag,v.diag];
  for(let e of [[a,a,p],[b,b,q]]){remove.push(tr.length);priv.push(tr.length);tr.push(e);}
  for(let e of [[u.vertex,a,v.color],[a,v.vertex,q],[v.vertex,b,u.color],[b,u.vertex,p]]){add.push(tr.length);tr.push(e);}
  connect.push({add,remove});
 }
 let C=C0+2*(t-1),N=3*C,raw=complete(C,tr);nativeCheck(raw);
 // Fixed favorable reference order: one leaf local cycle flipped (non-target), no connectors.
 let desired=[...modes[0][1],...modes.slice(1).flatMap(G=>G[0]),...priv],ds=new Set(desired);
 let sd=(0x13f79a02^t)>>>0;function rand(){sd^=sd<<13;sd^=sd>>>17;sd^=sd<<5;return sd>>>0;}
 function shuffle(a){for(let i=a.length-1;i>0;i--){let j=rand()%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
 let p=Array.from({length:3},()=>shuffle(Array.from({length:C},(_,i)=>i))),order=[...shuffle([...desired]),...shuffle(Array.from({length:raw.keep},(_,e)=>e).filter(e=>!ds.has(e))),...shuffle(Array.from({length:N-raw.keep},(_,i)=>raw.keep+i))],inv=new Int32Array(N);order.forEach((v,i)=>inv[v]=i);
 raw.triples=order.map(e=>tr[e].map((v,j)=>p[j][v]));nativeCheck(raw);
 return{raw,desired:desired.map(e=>inv[e]),priv:priv.map(e=>inv[e]),modes:modes.map(m=>m.map(M=>M.map(e=>inv[e]))),connect:connect.map(k=>({add:k.add.map(e=>inv[e]),remove:k.remove.map(e=>inv[e])}))};
}
function mod(a,p){return Number((a%BigInt(p)+BigInt(p))%BigInt(p));}
function detMod(M,p){
 let n=M.length,sg=1,det=1;
 function inv(a){let x=1,k=p-2;while(k){if(k&1)x=x*a%p;a=a*a%p;k>>=1;}return x;}
 for(let k=0;k<n;k++){let i=k;while(i<n&&!M[i][k])i++;if(i===n)return 0;if(i!==k){[M[i],M[k]]=[M[k],M[i]];sg=p-sg;}let d=M[k][k];det=det*d%p;let id=inv(d);for(let a=k+1;a<n;a++)if(M[a][k]){let m=M[a][k]*id%p;M[a][k]=0;for(let b=k+1;b<n;b++)if(M[k][b])M[a][b]=(M[a][b]-m*M[k][b]%p+p)%p;}}
 return det*sg%p;
}
const sign=a=>{let s=1;for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)if(a[i]>a[j])s=-s;return s;};
function evalDet(raw,F,p,X){
 let {C,keep,triples}=raw,mat=Array.from({length:C},()=>Array(C).fill(0)),I=Array.from({length:C},(_,i)=>i);for(let e=0;e<keep;e++)mat[triples[e][0]][triples[e][1]]=(mat[triples[e][0]][triples[e][1]]+X[e])%p;
 let z=0;
 for(let[k,a] of F){let T=k?k.split(',').map(Number):[],P=T.map(e=>[triples[e][0],triples[e][1],e]).sort((a,b)=>a[0]-b[0]),l=P.map(x=>x[0]),r=P.map(x=>x[1]);if(new Set(l).size!==T.length||new Set(r).size!==T.length)continue;let ll=I.filter(i=>!l.includes(i)),rr=I.filter(i=>!r.includes(i)),v=mod(a,p)*T.reduce((z,e)=>z*X[e]%p,1)%p*detMod(ll.map(i=>rr.map(j=>mat[i][j])),p)%p;z=(z+v*sign([...l,...ll])*sign([...r,...rr])+p)%p;}
 return z;
}
function run(t){
 let {raw,desired,priv,modes,connect}=make(t),{C,N,keep,triples}=raw,bank=affineControl(raw,'reference'),n=bank.cycles.length;
 if(n!==2*t-1||!bank.ref.every(e=>desired.includes(e)))throw Error('favorable ref');
 const score=M=>{let o=new Uint8Array(C);for(let e of M)o[triples[e][2]]^=1;return{Q:o.reduce((a,b)=>a+b,0),p:Array.from(o).join('')};};
 let all=[];
 for(let mask=0;mask<2**t;mask++){let choices=connect.map((_,i)=>i).filter(i=>!(mask>>i&1)&&!(mask>>(i+1)&1));for(let sub=0;sub<2**choices.length;sub++){let M=[...priv,...modes.flatMap((m,i)=>m[(mask>>i)&1])],S=new Set(M);for(let j=0;j<choices.length;j++)if(sub>>j&1){let z=connect[choices[j]];for(let e of z.remove)if(!S.delete(e))throw Error('remove');for(let e of z.add)S.add(e);}M=[...S];if(M.length!==C||new Set(M.map(e=>triples[e][0])).size!==C||new Set(M.map(e=>triples[e][1])).size!==C)throw Error('actual PM');all.push({M,...score(M)});}}
 let sets=bank.cycles.map(c=>new Set(c.es.map(i=>bank.arcs[i].u))),D=Array.from({length:n},()=>Array(n).fill(null)),conf=Array.from({length:n},()=>[]);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  if([...sets[i]].some(v=>sets[j].has(v))){conf[i].push(j);conf[j].push(i);continue;}let M=[...bank.ref];for(let e of [...bank.cycles[i].es,...bank.cycles[j].es])M[bank.arcs[e].u]=bank.arcs[e].e;
  if(new Set(M.map(e=>triples[e][1])).size!==C)throw Error('mixed');D[i][j]=D[j][i]=score(M).Q-bank.Q0-bank.cycles[i].delta-bank.cycles[j].delta;
 }
 let path=[],u=conf.findIndex(a=>a.length===1),last=-1;while(u>=0){path.push(u);let v=conf[u].find(j=>j!==last);last=u;u=v===undefined?-1:v;}
 if(path.length!==n||conf.some(a=>a.length>2))throw Error('actual conflict path');
 // Literal bank rows independent on this strict tree connector.
 let Bmat=bank.cycles.map(c=>Array.from({length:bank.arcs.length},(_,i)=>R(c.es.includes(i)?1:0))),rank=solveRat(Bmat,bank.cycles.map(()=>R(0))).rank;if(rank!==n)throw Error('bank rank');
 const X=(A,B)=>A.map(i=>B.map(j=>D[i][j]===null?null:rat(BigInt(D[i][j]),2n))),pairs=Array.from({length:n},(_,i)=>i).flatMap(i=>Array.from({length:n-i-1},(_,j)=>[i,i+j+1]));
 let winner=null,trials=0;
 outer:for(let A of pairs)for(let B of pairs){let AB=X(A,B);if(AB.some(r=>r.some(x=>x===null))||zero(det2(AB)))continue;
  for(let Z of pairs){let ZA=X(Z,A),ZB=X(Z,B);if(ZA.some(r=>r.some(x=>x===null))||ZB.some(r=>r.some(x=>x===null))||zero(det2(ZA))||zero(det2(ZB)))continue;trials++;
   let G=mm(mm(AB,inv2(ZB)),ZA);if(!eq(G[0][1],G[1][0])||cmp(G[0][0],R(0))<=0||cmp(det2(G),R(0))<=0)continue;
   let known=new Map();A.forEach((k,i)=>known.set(k,[R(i===0?1:0),R(i===1?1:0)]));for(let S of [B,Z])S.forEach(k=>known.set(k,mv(inv2(G),A.map(i=>rat(BigInt(D[i][k]),2n)))));
   let rows=[],rhs=[];
   for(let[k,z] of known)for(let j=0;j<2;j++){rows.push(Array.from({length:2*n},(_,a)=>R(a===2*k+j?1:0)));rhs.push(z[j]);}
   for(let k=0;k<n;k++)for(let[l,z] of known)if(D[k][l]!==null){let v=mv(G,z),row=Array.from({length:2*n},()=>R(0));row[2*k]=v[0];row[2*k+1]=v[1];rows.push(row);rhs.push(rat(BigInt(D[k][l]),2n));}
   let sol=solveRat(rows,rhs);if(!sol||sol.rank!==2*n)continue;
   let z=Array.from({length:n},(_,i)=>sol.x.slice(2*i,2*i+2)),b=A.map((k,j)=>sub(R(bank.cycles[k].delta),G[j][j]));
   if(z.some((a,i)=>!eq(add(dot(b,a),dot(a,mv(G,a))),R(bank.cycles[i].delta))))continue;
   let W=[0,1].map(j=>fitCycle(bank,z.map(a=>a[j])));if(W.some(w=>!w))continue;
   let w=Array.from({length:keep},()=>[R(0),R(0)]);bank.arcs.forEach((a,i)=>w[a.e]=W.map(q=>q[i]));
   let h=M=>M.reduce((a,e)=>vadd(a,w[e]),[R(0),R(0)]),pred=M=>{let a=h(M);return add(add(R(bank.Q0),dot(b,a)),dot(a,mv(G,a)));};
   if(all.some(a=>!eq(pred(a.M),R(a.Q))))continue;
   winner={A,B,Z,G,b,z,w,h,pred,linearRank:sol.rank};break outer;
  }}
 if(!winner)throw Error('no acquisition');
 let {A,B,Z,G,b,z,w,h,pred}=winner;
 // Full actual signed determinant identity at fixed prime; independently direct actual PM sum.
 let F=new Map();function addT(T,c){if(zero(c))return;let key=[...new Set(T)].sort((a,b)=>a-b).join(','),v=add(F.get(key)||R(0),c);if(zero(v))F.delete(key);else F.set(key,v);}
 addT([],R(-bank.Q0));let U=Array.from({length:C},()=>[]);for(let e=0;e<keep;e++)U[triples[e][2]].push(e);
 for(let es of U)for(let mask=1;mask<(1<<es.length);mask++){let T=es.filter((_,i)=>(mask>>i)&1);addT(T,rat((-2n)**BigInt(T.length-1)));}
 let es=w.map((v,e)=>[e,v]).filter(([e,v])=>v.some(a=>!zero(a)));
 for(let[e,v] of es)addT([e],neg(dot(b,v)));
 for(let[e,v] of es)for(let[f,u] of es)addT([e,f],neg(dot(v,mv(G,u))));
 let Den=1n;for(let a of F.values())Den=Den/gcd(Den,a[1])*a[1];let Fint=new Map([...F].map(([k,a])=>[k,a[0]*(Den/a[1])])),prime=1009,XX=Array.from({length:keep},(_,e)=>(37*e+11)%1008+1),v=evalDet(raw,Fint,prime,XX),wanted=0;
 for(let r of all){let c=mul(R(Den),sub(R(r.Q),pred(r.M)));if(c[1]!==1n)throw Error('scale');let M=[...r.M].sort((a,b)=>triples[a][0]-triples[b][0]);let term=mod(c[0],prime)*M.reduce((z,e)=>z*XX[e]%prime,1)%prime*sign(M.map(e=>triples[e][1]));wanted=(wanted+term+prime)%prime;}
 if(v!==wanted||v)throw Error('global determinant');
 let center=mv(inv2(G),b).map(a=>div(a,R(2))),gamma=sub(R(bank.Q0),div(dot(b,mv(inv2(G),b)),R(4))),Ddiag=[G[0][0],sub(G[1][1],div(mul(G[0][1],G[0][1]),G[0][0]))],l=div(G[1][0],G[0][0]),den=2n**16n,eta=rat(1n,32n);
 function isqrt(a){let lo=0n,hi=1n;while(hi*hi<=a)hi*=2n;while(lo+1n<hi){let m=(lo+hi)/2n;if(m*m<=a)lo=m;else hi=m;}return lo;}
 let sd=Ddiag.map(a=>rat(isqrt(a[0]*den*den/a[1]),den));for(let i=0;i<2;i++){let x=mul(sd[i],sd[i]);if(cmp(x,mul(sub(R(1),eta),Ddiag[i]))<0||cmp(x,mul(add(R(1),eta),Ddiag[i]))>0)throw Error('metric');}
 let T=[[sd[0],mul(sd[0],l)],[R(0),sd[1]]],Y=z.map(x=>mv(T,x)),delta=rat(1n,8n),step=rat(1n,32n),rad=rat(9n,8n),Bnd=36,dirs=0,best=null,seen=new Set();
 function linearPM(weights){
  // Verified path conflict graph on complete actual simple-cycle bank: exact weighted independent set DP.
  let dp0={v:R(0),S:[]},dp1=null;
  for(let k of path){let a=dp1&&cmp(dp1.v,dp0.v)>0?dp1:dp0,b={v:add(dp0.v,weights[k]),S:[...dp0.S,k]};dp0=a;dp1=b;}
  let S=(dp1&&cmp(dp1.v,dp0.v)>0?dp1:dp0).S,M=[...bank.ref];for(let j of S)for(let a of bank.cycles[j].es){let e=bank.arcs[a];M[e.u]=e.e;}
  if(new Set(M.map(e=>triples[e][1])).size!==C)throw Error('match');return M;
 }
 for(let i=-Bnd;i<=Bnd;i++)for(let j=-Bnd;j<=Bnd;j++)if(i||j){let d=[mul(R(i),step),mul(R(j),step)];if(cmp(dot(d,d),mul(rad,rad))>0)continue;dirs++;let M=linearPM(Y.map(u=>dot(d,u))),Q=score(M).Q;seen.add(M.join(','));if(!best||Q>best.Q)best={Q,M};}
 if(!best||best.Q!==C)throw Error('target');let ct=new Uint8Array(N);for(let e of best.M)for(let j=0;j<3;j++)ct[j*C+triples[e][j]]++;if(ct.some(x=>x!==1))throw Error('raw');
 text({t,N,C,keep,repair:raw.swaps,refQ:bank.Q0,bank:n,bankRank:rank,PMs:all.length,parity:new Set(all.map(x=>x.p)).size,rainbow:all.filter(x=>x.Q===C).length,anchorTrials:trials,anchors:[A,B,Z],linearRank:winner.linearRank,G:G.map(a=>a.map(x=>x.join('/'))),gamma:gamma.join('/'),identityTerms:Fint.size,detPrime:prime,detEval:v,directions:dirs,chosenPMs:seen.size,bestQ:best.Q,D:0});
}
run(6);run(8);
