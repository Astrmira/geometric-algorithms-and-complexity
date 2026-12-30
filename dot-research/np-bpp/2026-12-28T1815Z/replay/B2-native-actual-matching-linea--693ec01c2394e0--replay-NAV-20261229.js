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

function getPM(raw,ban=-1){
 let {C,keep,triples}=raw,A=Array.from({length:C},()=>[]);for(let e=0;e<keep;e++)if(e!==ban)A[triples[e][0]].push(e);
 let L=new Int32Array(C).fill(-1),R=new Int32Array(C).fill(-1);
 function aug(u,S){for(let e of A[u]){let v=triples[e][1];if(S[v])continue;S[v]=1;let old=R[v];if(old<0||aug(triples[old][0],S)){L[u]=R[v]=e;return true;}}return false;}
 for(let u=0;u<C;u++)if(!aug(u,new Uint8Array(C)))return null;return [...L];
}
function fitCycle(bank,u){
 let n=bank.arcs.length,A=bank.cycles.map((cy,i)=>[...Array.from({length:n},(_,e)=>R(cy.es.includes(e)?1:0)),u[i]]),piv=[],k=0;
 for(let col=0;col<n;col++){let i=k;while(i<A.length&&zero(A[i][col]))i++;if(i===A.length)continue;[A[i],A[k]]=[A[k],A[i]];let a=A[k][col];A[k]=A[k].map(x=>div(x,a));for(let j=0;j<A.length;j++)if(j!==k&&!zero(A[j][col])){let z=A[j][col];A[j]=A[j].map((x,b)=>sub(x,mul(z,A[k][b])));}piv.push(col);k++;}
 for(let r of A)if(r.slice(0,n).every(zero)&&!zero(r[n]))return null;
 let w=Array.from({length:n},()=>R(0));for(let i=0;i<k;i++)w[piv[i]]=A[i][n];return w;
}
function isqrt(x){if(x<0n)return null;let lo=0n,hi=1n;while(hi*hi<x)hi*=2n;while(lo+1n<hi){let m=(lo+hi)/2n;if(m*m<=x)lo=m;else hi=m;}if(lo*lo===x)return lo;if(hi*hi===x)return hi;return null;}
function qroots(a,b,c){
 let D=1n;for(let x of [a,b,c])D=D/gcd(D,x[1])*x[1];let [A,B,C]=[a,b,c].map(x=>x[0]*(D/x[1]));if(!A){if(!B)return[];return[rat(-C,B)];}
 let s=isqrt(B*B-4n*A*C);if(s===null)return[];let r=[rat(-B+s,2n*A),rat(-B-s,2n*A)];return eq(r[0],r[1])?[r[0]]:r;
}
function matrix(n,f){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>f(i,j)));}
function mm(A,B){let n=A.length;return matrix(n,(i,j)=>A[i].reduce((z,a,k)=>add(z,mul(a,B[k][j])),R(0)));}
function inertia(A){
 let pos=0,negc=0,M=A.map(r=>[...r]);
 while(M.length){
  let n=M.length,i=M.findIndex((r,j)=>!zero(r[j]));
  if(i>=0){let order=[i,...Array.from({length:n},(_,j)=>j).filter(j=>j!==i)];M=order.map(i=>order.map(j=>M[i][j]));let d=M[0][0];if(d[0]>0n)pos++;else negc++;M=matrix(n-1,(i,j)=>sub(M[i+1][j+1],div(mul(M[i+1][0],M[0][j+1]),d)));continue;}
  let pair=null;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(!zero(M[a][b])&&!pair)pair=[a,b];if(!pair)break;
  let order=[...pair,...Array.from({length:n},(_,j)=>j).filter(j=>!pair.includes(j))];M=order.map(i=>order.map(j=>M[i][j]));let d=M[0][1];pos++;negc++;M=matrix(n-2,(i,j)=>sub(M[i+2][j+2],div(add(mul(M[i+2][0],M[1][j+2]),mul(M[i+2][1],M[0][j+2])),d)));
 }
 return pos-negc;
}
function iroots(P){
 while(P.length>1&&zero(P.at(-1)))P=P.slice(0,-1);
 const d=P.length-1;if(d===0){if(zero(P[0]))throw Error('zero poly');return[];}
 let A=matrix(d,(i,j)=>j===d-1?neg(div(P[i],P[d])):i===j+1?R(1):R(0)),pow=[matrix(d,(i,j)=>R(i===j?1:0))];
 for(let i=1;i<=2*d;i++)pow.push(mm(pow.at(-1),A));
 let trace=pow.map(A=>A.reduce((z,r,i)=>add(z,r[i]),R(0)));
 function sig(q){return inertia(matrix(d,(i,j)=>q.reduce((z,a,k)=>add(z,mul(a,trace[i+j+k])),R(0))));}
 function evalP(x){return [...P].reverse().reduce((z,a)=>add(mul(z,x),a),R(0));}
 const total=sig([R(1)]);let M=1n;
 for(let i=0;i<d;i++){let a=div(P[i],P[d]),c=(abs(a[0])+a[1]-1n)/a[1]+1n;if(c>M)M=c;}
 let out=[];
 function rec(u,v){
  if(u>v)return;
  let l=rat(2n*u-1n,2n),r=rat(2n*v+1n,2n),end=Number(zero(evalP(l)))+Number(zero(evalP(r))),sig2=sig([neg(mul(l,r)),add(l,r),R(-1)]),inside=(sig2+total-end)/2;
  if(!Number.isInteger(inside)||inside<0)throw Error('root count');
  if(!inside)return;if(u===v){if(zero(evalP(R(u))))out.push(u);return;}
  let mid=u+(v-u)/2n;rec(u,mid);rec(mid+1n,v);
 }
 rec(-M,M);return out;
}
function det(M){let n=M.length;if(!n)return 1n;let sg=1n,prev=1n;for(let k=0;k<n-1;k++){let i=k;while(i<n&&!M[i][k])i++;if(i===n)return 0n;if(i!==k){[M[k],M[i]]=[M[i],M[k]];sg=-sg;}let p=M[k][k];for(let a=k+1;a<n;a++){for(let b=k+1;b<n;b++){let z=M[a][b]*p-M[a][k]*M[k][b];if(z%prev)throw Error('det');M[a][b]=z/prev;}M[a][k]=0n;}prev=p;}return sg*M[n-1][n-1];}
const sign=a=>{let z=1n;for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)if(a[i]>a[j])z=-z;return z;};
function evalDet(raw,F,X){
 let {C,keep,triples}=raw,mat=Array.from({length:C},()=>Array(C).fill(0n)),I=Array.from({length:C},(_,i)=>i);for(let e=0;e<keep;e++)mat[triples[e][0]][triples[e][1]]+=X[e];
 let z=0n;
 for(let[k,a] of F){let T=k?k.split(',').map(Number):[],P=T.map(e=>[triples[e][0],triples[e][1],e]).sort((a,b)=>a[0]-b[0]),l=P.map(x=>x[0]),r=P.map(x=>x[1]);if(new Set(l).size!==T.length||new Set(r).size!==T.length)continue;let ll=I.filter(i=>!l.includes(i)),rr=I.filter(i=>!r.includes(i));z+=a*sign([...l,...ll])*sign([...r,...rr])*T.reduce((z,e)=>z*X[e],1n)*det(ll.map(i=>rr.map(j=>mat[i][j])));}
 return z;
}


function make(m,r){
 const t=3,C=4*m+6*r,N=3*C,inc=Array.from({length:t},()=>[]),tr=[],disting=Array.from({length:m},(_,i)=>i<3?(i+1)%3:0);
 // Slot records [mode0 color, mode1 color, designated].
 for(let e=0;e<m;e++)for(let i=0;i<t;i++){let c=4*e,pr=c+1+i;inc[i].push([i===disting[e]?c:pr,i===disting[e]?pr:c,e===i]);}
 let ncol=4*m;for(let i=0;i<t;i++)for(let j=i+1;j<t;j++)for(let a=0;a<r;a++){let c=ncol++,d=ncol++;inc[i].push([c,d,false]);inc[j].push([d,c,false]);}
 if(ncol!==C)throw Error('color count');
 let pos=0,modes=[],chosen=[],fixed=[];
 for(let i=0;i<t;i++){let a=pos,d=inc[i].length;pos+=d;let mm=[[],[]];
  for(let j=0;j<d;j++){let[u,v,chosenSlot]=inc[i][j];mm[0].push(tr.length);tr.push([a+j,a+j,u]);mm[1].push(tr.length);tr.push([a+(j+1)%d,a+j,v]);if(chosenSlot)chosen[i]={vertex:a+j,color:u,diag:mm[0].at(-1)};}
  modes.push(mm);
 }
 for(let e=0;e<m;e++){fixed.push(tr.length);tr.push([pos+e,pos+e,4*e+1+disting[e]]);}
 if(pos+m!==C)throw Error('vertices');
 let ring=[];for(let i=0;i<t;i++){ring.push(tr.length);tr.push([chosen[i].vertex,chosen[(i+1)%t].vertex,chosen[(i+2)%t].color]);}
 ring.push(...modes.flatMap(m=>m[0]).filter(e=>!chosen.some(x=>x.diag===e)),...fixed);
 let raw=complete(C,tr);nativeCheck(raw);let sd=(0x75aa182c^m^(r<<9))>>>0;function rand(){sd^=sd<<13;sd^=sd>>>17;sd^=sd<<5;return sd>>>0;}
 function shuffle(a){for(let i=a.length-1;i>0;i--){let j=rand()%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
 let p=Array.from({length:3},()=>shuffle(Array.from({length:C},(_,i)=>i))),order=[...shuffle(Array.from({length:raw.keep},(_,e)=>e)),...shuffle(Array.from({length:N-raw.keep},(_,i)=>raw.keep+i))],inv=new Int32Array(N);order.forEach((j,i)=>inv[j]=i);raw.triples=order.map(e=>tr[e].map((v,j)=>p[j][v]));nativeCheck(raw);
 return{raw,modes:modes.map(m=>m.map(M=>M.map(e=>inv[e]))),fixed:fixed.map(e=>inv[e]),ring:ring.map(e=>inv[e])};
}
function solve(A,b,mod2=false){
 let d=A[0].length,k=0,piv=[],M=A.map((r,i)=>[...r,b[i]]);
 if(mod2){for(let col=0;col<d;col++){let i=k;while(i<M.length&&!M[i][col])i++;if(i===M.length)continue;[M[k],M[i]]=[M[i],M[k]];for(let j=0;j<M.length;j++)if(j!==k&&M[j][col])M[j]=M[j].map((v,a)=>v^M[k][a]);piv.push(col);k++;}for(let r of M)if(r.slice(0,d).every(x=>!x)&&r[d])return null;let x=Array(d).fill(0);for(let i=0;i<k;i++)x[piv[i]]=M[i][d];return{rank:k,x};}
 M=M.map(r=>r.map(R));for(let col=0;col<d;col++){let i=k;while(i<M.length&&zero(M[i][col]))i++;if(i===M.length)continue;[M[k],M[i]]=[M[i],M[k]];let a=M[k][col];M[k]=M[k].map(v=>div(v,a));for(let j=0;j<M.length;j++)if(j!==k&&!zero(M[j][col])){let a=M[j][col];M[j]=M[j].map((v,b)=>sub(v,mul(a,M[k][b])));}piv.push(col);k++;}for(let r of M)if(r.slice(0,d).every(zero)&&!zero(r[d]))return null;let x=Array.from({length:d},()=>R(0));for(let i=0;i<k;i++)x[piv[i]]=M[i][d];return{rank:k,x};
}
function fac(n){n=Math.abs(n);let a=new Map();for(let p=2;p*p<=n;p++)while(n%p===0){a.set(p,(a.get(p)||0)+1);n/=p;}if(n>1)a.set(n,1);return a;}

function solveRat(A,b){
 let d=A[0].length,k=0,piv=[],M=A.map((r,i)=>[...r,b[i]]);
 for(let col=0;col<d;col++){let i=k;while(i<M.length&&zero(M[i][col]))i++;if(i===M.length)continue;[M[k],M[i]]=[M[i],M[k]];let a=M[k][col];M[k]=M[k].map(v=>div(v,a));for(let j=0;j<M.length;j++)if(j!==k&&!zero(M[j][col])){let a=M[j][col];M[j]=M[j].map((v,b)=>sub(v,mul(a,M[k][b])));}piv.push(col);k++;}
 for(let r of M)if(r.slice(0,d).every(zero)&&!zero(r[d]))return null;let x=Array.from({length:d},()=>R(0));for(let i=0;i<k;i++)x[piv[i]]=M[i][d];return{rank:k,x};
}
function calibrate(raw,bank){
 let {C,triples}=raw,{cycles,arcs,ref,Q0}=bank,n=cycles.length,sets=cycles.map(c=>new Set(c.es.map(i=>arcs[i].u))),D=Array.from({length:n},()=>Array(n).fill(null)),T=new Map(),active=new Set(),key=(...a)=>a.sort((x,y)=>x-y).join(',');
 const Q=M=>{let o=new Uint8Array(C);for(let e of M)o[triples[e][2]]^=1;return o.reduce((a,b)=>a+b,0);};
 function switched(S){let M=[...ref];for(let j of S)for(let e of cycles[j].es)M[arcs[e].u]=arcs[e].e;if(new Set(M.map(e=>triples[e][1])).size!==C)throw Error('compatibility');return Q(M);}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(![...sets[i]].some(v=>sets[j].has(v)))D[i][j]=D[j][i]=switched([i,j])-Q0-cycles[i].delta-cycles[j].delta;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(D[i][j]!==null&&D[i][k]!==null&&D[j][k]!==null){
  let z=switched([i,j,k])-Q0-cycles[i].delta-cycles[j].delta-cycles[k].delta-D[i][j]-D[i][k]-D[j][k];T.set(key(i,j,k),z);if(z)for(let v of [i,j,k])active.add(v);
 }
 let ids=[...active].sort((a,b)=>a-b);if(ids.length<3)return null;
 let root=ids[0],rest=ids.slice(1),rows=[],rhs=[],nonzero=[],exponent=[],nondegenerate=0;
 for(let[k,z] of T)if(z){
  let S=k.split(',').map(Number),r=S.map(i=>{let [a,b]=S.filter(v=>v!==i);return rat(2n*BigInt(D[a][b]),BigInt(z));});
  let nonzeroPlus=r.filter(a=>!zero(add(a,R(1)))).length;if(nonzeroPlus===3)nondegenerate++;else if(nonzeroPlus)throw Error('mixed degeneracy');
  for(let v=0;v<3;v++){let coef=i=>i===S[v]?r[v]:S.includes(i)?R(-1):R(0);rows.push([...rest.map(coef),R(-1)]);rhs.push(neg(coef(root)));}
  exponent.push([1,...rest.map(i=>+S.includes(i))]);nonzero.push(S);
 }
 let rr=solveRat(rows,rhs),er=solve(exponent,exponent.map(()=>0));if(!rr||rr.rank!==ids.length)return null;
 let u=Array(n).fill(null);u[root]=R(1);rest.forEach((v,i)=>u[v]=rr.x[i]);if(ids.some(i=>zero(u[i])))return null;
 let c=rr.x.at(-1),S=nonzero[0],kap=div(R(T.get(key(...S))),S.reduce((a,i)=>mul(a,u[i]),R(1))),delta=div(kap,R(6)),beta=div(mul(c,kap),R(4)),alpha=sub(sub(R(cycles[root].delta),beta),delta),zeros=0,uncovered=[];
 for(let i=0;i<n;i++)if(u[i]===null){let hit=false;for(let j of ids)for(let k of ids)if(j<k&&T.has(key(i,j,k))){if(T.get(key(i,j,k)))throw Error('active');hit=true;}if(hit){u[i]=R(0);zeros++;}else uncovered.push(i);}
 return{kap,alpha,beta,delta,c,u,D,T,calibrated:ids.length,uncovered,zeros,rank:rr.rank,exponentRank:er.rank,nondegenerate,triples:nonzero.length};
}
function rootsRat(P){
 let D=1n;for(let a of P)D=D/gcd(D,a[1])*a[1];let a=P.map(x=>x[0]*(D/x[1])),A=a.at(-1),d=a.length-1;
 if(!A)throw Error('degree');
 let B=a.map((x,i)=>i===d?R(1):R(x*A**BigInt(d-1-i)));
 return iroots(B).map(z=>rat(z,A));
}
function fPoly(raw,Q0,alpha,beta,delta,w){
 let F=new Map();
 function addT(T,c){if(zero(c))return;let key=[...new Set(T)].sort((a,b)=>a-b).join(','),z=add(F.get(key)||R(0),c);if(zero(z))F.delete(key);else F.set(key,z);}
 addT([],R(-Q0));let U=Array.from({length:raw.C},()=>[]);for(let e=0;e<raw.keep;e++)U[raw.triples[e][2]].push(e);
 for(let es of U)for(let mask=1;mask<(1<<es.length);mask++){let T=es.filter((_,i)=>(mask>>i)&1);addT(T,rat((-2n)**BigInt(T.length-1)));}
 let es=w.map((a,e)=>[e,a]).filter(([e,a])=>!zero(a));
 for(let[e,a] of es)addT([e],neg(mul(alpha,a)));
 for(let[e,a] of es)for(let[f,b] of es)addT([e,f],neg(mul(beta,mul(a,b))));
 for(let[e,a] of es)for(let[f,b] of es)for(let[g,c] of es)addT([e,f,g],neg(mul(delta,mul(mul(a,b),c))));
 let d=1n;for(let a of F.values())d=d/gcd(d,a[1])*a[1];return{D:d,F:new Map([...F].map(([k,a])=>[k,a[0]*(d/a[1])]))};
}
function run(m,r){
 const t=3;let {raw,modes,fixed,ring}=make(m,r),{C,N,keep,triples}=raw,first=getPM(raw),refs=[first],tryLog=[],winner=null;
 for(let i=0;i<first.length;i++){let M=getPM(raw,first[i]);if(M)refs.push(M);}
 const score=M=>{let o=new Uint8Array(C);for(let e of M)o[triples[e][2]]^=1;return{Q:o.reduce((a,b)=>a+b,0),p:Array.from(o).join('')};};
 let all=[];for(let mask=0;mask<2**t;mask++){let M=[...fixed,...modes.flatMap((m,i)=>m[(mask>>i)&1])],s=score(M);all.push({M,...s});}all.push({M:ring,...score(ring)});
 let X=Array.from({length:keep},(_,e)=>BigInt((e*37+7)%17+1));
 for(let q=0;q<refs.length&&!winner;q++){
  let bank=affineControl(raw,'ref',refs[q]),cal=calibrate(raw,bank);tryLog.push({bank:bank.cycles.length,cal:cal?cal.calibrated:null,uncovered:cal?cal.uncovered.length:null});
  if(!cal)continue;
  function rec(k,u){
   if(winner)return;
   if(k<cal.uncovered.length){let i=cal.uncovered[k];for(let z of rootsRat([R(-bank.cycles[i].delta),cal.alpha,cal.beta,cal.delta])){let a=[...u];a[i]=z;rec(k+1,a);}return;}
   for(let i=0;i<u.length;i++){
    let a=u[i],q=add(add(mul(cal.alpha,a),mul(cal.beta,mul(a,a))),mul(cal.delta,mul(mul(a,a),a)));if(!eq(q,R(bank.cycles[i].delta)))return;
    for(let j=i+1;j<u.length;j++)if(cal.D[i][j]!==null){let ab=mul(a,u[j]),z=add(mul(mul(R(2),cal.beta),ab),mul(mul(R(3),cal.delta),mul(ab,add(a,u[j]))));if(!eq(z,R(cal.D[i][j])))return;}}
   for(let[k,v] of cal.T){let S=k.split(',').map(Number),z=S.reduce((a,i)=>mul(a,u[i]),cal.kap);if(!eq(z,R(v)))return;}
   let arcW=fitCycle(bank,u);if(!arcW)return;let w=Array.from({length:keep},()=>R(0));bank.arcs.forEach((a,i)=>w[a.e]=arcW[i]);let h=M=>M.reduce((a,e)=>add(a,w[e]),R(0)),pred=M=>{let x=h(M);return add(add(add(R(bank.Q0),mul(cal.alpha,x)),mul(cal.beta,mul(x,x))),mul(cal.delta,mul(mul(x,x),x)));};
   let F=fPoly(raw,bank.Q0,cal.alpha,cal.beta,cal.delta,w),value=evalDet(raw,F.F,X),wanted=all.reduce((a,z)=>{let f=mul(R(F.D),sub(R(z.Q),pred(z.M)));if(f[1]!==1n)throw Error('scaled');let M=[...z.M].sort((a,b)=>triples[a][0]-triples[b][0]);return a+f[0]*sign(M.map(e=>triples[e][1]))*M.reduce((z,e)=>z*X[e],1n);},0n);
   if(value!==wanted)throw Error('whole determinant');if(value)return;if(all.some(z=>!eq(pred(z.M),R(z.Q))))throw Error('false zero');
   winner={q,bank,cal,w,u,Fterms:F.F.size,h};
  }
  rec(0,cal.u);
 }
 if(!winner)throw Error('no acquisition');
 let {bank,cal,w,h}=winner;let D=1n;for(let a of w)D=D/gcd(D,a[1])*a[1];let W=w.map(a=>a[0]*(D/a[1])),alpha=div(cal.alpha,R(D)),beta=div(cal.beta,R(D*D)),delta=div(cal.delta,R(D**3n)),T=[];
 for(let q=0;q<=C;q++)T.push(...iroots([R(bank.Q0-q),alpha,beta,delta]));T=[...new Set(T)];
 let hInt=M=>M.reduce((a,e)=>a+W[e],0n);if(all.some(z=>!T.includes(hInt(z.M))))throw Error('cost list');
 function mod(a,p){return Number((a%BigInt(p)+BigInt(p))%BigInt(p));}function prime(a){if(a<2)return false;for(let i=2;i*i<=a;i++)if(a%i===0)return false;return true;}
 let p=2;while(!prime(p)||new Set(T.map(z=>mod(z,p))).size!==T.length)p++;
 let LG=[...modes.flatMap(m=>m[0].map(e=>triples[e][0]).sort((a,b)=>a-b)),...fixed.map(e=>triples[e][0]).sort((a,b)=>a-b)],RG=[...modes.flatMap(m=>m[0].map(e=>triples[e][1]).sort((a,b)=>a-b)),...fixed.map(e=>triples[e][1]).sort((a,b)=>a-b)],li=new Map(LG.map((v,i)=>[v,i])),ri=new Map(RG.map((v,i)=>[v,i]));
 function mweight(M){return sign([...M].sort((a,b)=>li.get(triples[a][0])-li.get(triples[b][0])).map(e=>ri.get(triples[e][1])))*M.reduce((a,e)=>a*X[e],1n);}
 let mw=modes.map(m=>m.map(M=>mweight(M))),mc=modes.map(m=>m.map(M=>hInt(M))),wr=mweight(ring),cr=hInt(ring),wf=mweight(fixed),cf=hInt(fixed);
 function coeff(target,f,includeRing){let a=Array(p).fill(0n);a[mod(cf,p)]=wf;for(let i=0;i<t;i++){let b=Array(p).fill(0n);for(let k=0;k<p;k++)for(let z=0;z<2;z++)if(f[i]<0||f[i]===z)b[(k+mod(mc[i][z],p))%p]+=a[k]*mw[i][z];a=b;}return a[target]+(includeRing&&mod(cr,p)===target?wr:0n);}
 let checks=0,targets=[];
 for(let z of T){let k=mod(z,p),got=coeff(k,Array(t).fill(-1),true),want=all.filter(a=>hInt(a.M)===z).reduce((a,x)=>a+mweight(x.M),0n);if(got!==want)throw Error('cost');checks++;
  let q=add(add(add(R(bank.Q0),mul(alpha,R(z))),mul(beta,R(z*z))),mul(delta,R(z*z*z)));
  if(got&&eq(q,R(C))){let M;if(cr===z)M=ring;else{let f=Array(t).fill(-1);for(let i=0;i<t;i++){f[i]=0;if(!coeff(k,f,false))f[i]=1;if(!coeff(k,f,false))throw Error('extract');}M=[...fixed,...modes.flatMap((m,i)=>m[f[i]])];}if(hInt(M)!==z||score(M).Q!==C)throw Error('target');let ct=new Uint8Array(N);for(let e of M)for(let j=0;j<3;j++)ct[j*C+triples[e][j]]++;if(ct.some(x=>x!==1))throw Error('physical');targets.push(z.toString());}
 }
 text({m,r,t,N,C,keep,repair:raw.swaps,fixed:fixed.length,initialRing:first.every(e=>ring.includes(e)),initialQ:score(first).Q,PMs:all.length,parity:new Set(all.map(x=>x.p)).size,rainbow:all.filter(x=>x.Q===C).length,referencesTried:tryLog,bank:bank.cycles.length,calibrated:cal.calibrated,uncovered:cal.uncovered.length,nonzeroTriples:cal.triples,linearRank:cal.rank,exponentRank:cal.exponentRank,nondegenerate:cal.nondegenerate,c:cal.c.join('/'),kap:cal.kap.join('/'),alpha:cal.alpha.join('/'),beta:cal.beta.join('/'),delta:cal.delta.join('/'),uncoveredValues:cal.uncovered.map(i=>winner.u[i].join('/')),globalIdentityTerms:winner.Fterms,Tsize:T.length,p,checks,targets,allD0:true});
}
run(8,2);run(9,3);
