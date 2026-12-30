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
 let E=[];for(let i=0;i<t;i++)for(let j=i+1;j<t;j++)E.push([i,j]);let C=2*E.length,N=3*C,inc=Array.from({length:t},()=>[]),tr=[],modes=[],chosen=[];
 E.forEach((e,k)=>{inc[e[0]].push([k,0]);inc[e[1]].push([k,1]);});
 let pos=0;
 for(let i=0;i<t;i++){let a=pos,d=inc[i].length;pos+=d;let m=[[],[]];
  for(let j=0;j<d;j++){let[e,b]=inc[i][j],diag=[a+j,a+j,2*e+b];m[0].push(tr.length);tr.push(diag);m[1].push(tr.length);tr.push([a+(j+1)%d,a+j,2*e+1-b]);
   if(E[e].includes((i+1)%t))chosen[i]={vertex:a+j,color:diag[2],diag:m[0].at(-1)};
  }modes.push(m);
 }
 if(chosen.some(x=>!x)||new Set(chosen.map(x=>x.color)).size!==t)throw Error('designated');
 let ring=[];for(let i=0;i<t;i++){ring.push(tr.length);tr.push([chosen[i].vertex,chosen[(i+1)%t].vertex,chosen[(i+2)%t].color ^ 1]);}
 ring.push(...modes.flatMap(m=>m[0]).filter(e=>!chosen.some(x=>x.diag===e)));
 let raw=complete(C,tr);nativeCheck(raw);
 let sd=(0x5da1c8f2^t)>>>0;function rand(){sd^=sd<<13;sd^=sd>>>17;sd^=sd<<5;return sd>>>0;}
 function shuffle(a){for(let i=a.length-1;i>0;i--){let j=rand()%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
 let p=Array.from({length:3},()=>shuffle(Array.from({length:C},(_,i)=>i))),order=[...shuffle(Array.from({length:raw.keep},(_,e)=>e)),...shuffle(Array.from({length:N-raw.keep},(_,i)=>raw.keep+i))],inv=new Int32Array(N);order.forEach((j,i)=>inv[j]=i);
 raw.triples=order.map(e=>tr[e].map((v,j)=>p[j][v]));nativeCheck(raw);return{raw,modes:modes.map(m=>m.map(M=>M.map(e=>inv[e]))),ring:ring.map(e=>inv[e])};
}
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
function calibrate(raw,bank){
 let {C,triples}=raw,{cycles,arcs,ref,Q0}=bank,n=cycles.length,sets=cycles.map(c=>new Set(c.es.map(i=>arcs[i].u))),D=Array.from({length:n},()=>Array(n).fill(null)),adj=Array.from({length:n},()=>[]);
 const score=M=>{let o=new Uint8Array(C);for(let e of M)o[triples[e][2]]^=1;return o.reduce((a,b)=>a+b,0);};
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(![...sets[i]].some(v=>sets[j].has(v))){
  let M=[...ref];for(let e of [...cycles[i].es,...cycles[j].es])M[arcs[e].u]=arcs[e].e;
  if(new Set(M.map(e=>triples[e][1])).size!==C)throw Error('not disjoint');
  let d=score(M)-Q0-cycles[i].delta-cycles[j].delta;D[i][j]=D[j][i]=d;if(d){adj[i].push(j);adj[j].push(i);}
 }
 let col=new Int32Array(n).fill(-1),parent=new Int32Array(n).fill(-1),odd=null;
 for(let u=0;u<n&&!odd;u++)if(col[u]<0){let Q=[u];col[u]=0;for(let i=0;i<Q.length&&!odd;i++)for(let v of adj[Q[i]]){if(col[v]<0){col[v]=1-col[Q[i]];parent[v]=Q[i];Q.push(v);}else if(col[v]===col[Q[i]]){
   let a=[],b=[],x=Q[i],y=v;while(x>=0){a.push(x);x=parent[x];}while(y>=0){b.push(y);y=parent[y];}
   let j=a.findIndex(z=>b.includes(z)),k=b.indexOf(a[j]);odd=[...a.slice(0,j+1),...b.slice(0,k).reverse()];if(odd.length%2!==1)throw Error('even');break;
  }}}
 if(!odd)return null;
 let kap=R(1);for(let i=0;i<odd.length;i++){let d=R(D[odd[i]][odd[(i+1)%odd.length]]);kap=i%2?div(kap,d):mul(kap,d);}
 let root=odd[0],u=Array(n).fill(null),Q=[root];u[root]=R(1);for(let i=0;i<Q.length;i++)for(let v of adj[Q[i]]){let z=div(R(D[Q[i]][v]),mul(kap,u[Q[i]]));if(u[v]===null){u[v]=z;Q.push(v);}else if(!eq(u[v],z))return null;}
 let calibrated=Q.length,zeros=0,uncovered=[];
 for(let i=0;i<n;i++)if(u[i]===null){if(Q.some(j=>D[i][j]!==null)){u[i]=R(0);zeros++;}else uncovered.push(i);}
 let beta=div(kap,R(2)),alpha=sub(R(cycles[root].delta),beta);
 for(let i=0;i<n;i++)if(u[i]&&!eq(add(mul(alpha,u[i]),mul(beta,mul(u[i],u[i]))),R(cycles[i].delta)))return null;
 return{kap,beta,alpha,u,D,odd,calibrated,zeros,uncovered};
}
function det(M){let n=M.length;if(!n)return 1n;let sg=1n,prev=1n;for(let k=0;k<n-1;k++){let i=k;while(i<n&&!M[i][k])i++;if(i===n)return 0n;if(i!==k){[M[k],M[i]]=[M[i],M[k]];sg=-sg;}let p=M[k][k];for(let a=k+1;a<n;a++){for(let b=k+1;b<n;b++){let z=M[a][b]*p-M[a][k]*M[k][b];if(z%prev)throw Error('det');M[a][b]=z/prev;}M[a][k]=0n;}prev=p;}return sg*M[n-1][n-1];}
const sign=a=>{let z=1n;for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)if(a[i]>a[j])z=-z;return z;};
function evalDet(raw,F,X){
 let {C,keep,triples}=raw,mat=Array.from({length:C},()=>Array(C).fill(0n)),I=Array.from({length:C},(_,i)=>i);for(let e=0;e<keep;e++)mat[triples[e][0]][triples[e][1]]+=X[e];
 let z=0n;
 for(let[k,a] of F){let T=k?k.split(',').map(Number):[],P=T.map(e=>[triples[e][0],triples[e][1],e]).sort((a,b)=>a[0]-b[0]),l=P.map(x=>x[0]),r=P.map(x=>x[1]);if(new Set(l).size!==T.length||new Set(r).size!==T.length)continue;let ll=I.filter(i=>!l.includes(i)),rr=I.filter(i=>!r.includes(i));z+=a*sign([...l,...ll])*sign([...r,...rr])*T.reduce((z,e)=>z*X[e],1n)*det(ll.map(i=>rr.map(j=>mat[i][j])));}
 return z;
}

function floorR(a){let [x,y]=a;return x>=0n?x/y:-((-x+y-1n)/y);}
function ceilR(a){return -floorR(neg(a));}
function cmp(a,b){let x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0;}
function lo(a,b){return cmp(a,b)<=0?a:b;}function hi(a,b){return cmp(a,b)>=0?a:b;}
function absR(a){return a[0]<0n?neg(a):a;}
function floorSqrt(x){if(x<0n)throw Error('sqrt');let lo=0n,hi=1n;while(hi*hi<=x)hi*=2n;while(lo+1n<hi){let m=(lo+hi)/2n;if(m*m<=x)lo=m;else hi=m;}return lo;}
function rootsIntervals(P,bits){
 let D=1n;for(let a of P)D=D/gcd(D,a[1])*a[1];let [c,b,a]=P.map(x=>x[0]*(D/x[1])),disc=b*b-4n*a*c;if(disc<0n)return[];
 let S=1n<<BigInt(bits),s=floorSqrt(disc*S*S),exact=s*s===disc*S*S,l=rat(s,S),r=exact?l:rat(s+1n,S),den=R(2n*a),out=[];
 for(let sign of [-1,1]){let x0=div(add(R(-b),mul(R(sign),l)),den),x1=div(add(R(-b),mul(R(sign),r)),den);out.push({l:lo(x0,x1),r:hi(x0,x1),sign});}
 if(disc===0n)return[out[0]];return out.sort((x,y)=>cmp(x.l,y.l));
}
function makeAlg(p1,p0,rootSign){
 const A=a=>[a,R(0)],Z=[R(0),R(1)],azero=a=>zero(a[0])&&zero(a[1]),aplus=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])],aneg=a=>[neg(a[0]),neg(a[1])],aminus=(a,b)=>aplus(a,aneg(b)),ascale=(a,b)=>[mul(a[0],b),mul(a[1],b)];
 function amul(a,b){let zz=mul(a[1],b[1]);return[sub(mul(a[0],b[0]),mul(zz,p0)),sub(add(mul(a[0],b[1]),mul(a[1],b[0])),mul(zz,p1))];}
 function root(bits){let rs=rootsIntervals([p0,p1,R(1)],bits);return rs.find(x=>x.sign===rootSign);}
 function enclosure(a,bits){let z=root(bits),l=add(a[0],mul(a[1],z.l)),r=add(a[0],mul(a[1],z.r));return{l:lo(l,r),r:hi(l,r)};}
 // Exact chosen real evaluation zero: eigenvalues of multiplication matrix and reciprocal root bound.
 function exactZero(a){
  let M00=a[0],M01=neg(mul(a[1],p0)),M10=a[1],M11=sub(a[0],mul(a[1],p1)),P=[sub(mul(M00,M11),mul(M01,M10)),neg(add(M00,M11)),R(1)];
  while(P.length>1&&zero(P[0]))P=P.slice(1);
  if(P.length===1)return true;
  let M=R(1);for(let x of P.slice(1)){let b=absR(div(x,P[0]));if(cmp(b,M)>0)M=b;}
  let bound=div(R(1),add(R(1),M));
  for(let bits=8;;bits*=2){let I=enclosure(a,bits);if(cmp(I.l,R(0))>0||cmp(I.r,R(0))<0)return false;if(cmp(sub(I.r,I.l),bound)<0)return true;if(bits>16384)throw Error('precision cap');}
 }
 return{A,Z,azero,aplus,aneg,aminus,ascale,amul,root,enclosure,exactZero};
}
let reducible=makeAlg(R(-3),R(2),-1),other=makeAlg(R(-3),R(2),1);
if(!reducible.exactZero([R(-1),R(1)])||other.exactZero([R(-1),R(1)]))throw Error('embedding');
text({reducibleEmbeddingZero:true,otherEmbeddingNonzero:true});
function run(t){
 let {raw,modes,ring}=make(t),{C,N,keep,triples}=raw,first=getPM(raw),refs=[first],tryLog=[],winner=null;
 for(let i=0;i<first.length;i++){let M=getPM(raw,first[i]);if(M)refs.push(M);}
 const score=M=>{let o=new Uint8Array(C);for(let e of M)o[triples[e][2]]^=1;return{Q:o.reduce((a,b)=>a+b,0),p:Array.from(o).join('')};};
 let all=[];for(let mask=0;mask<2**t;mask++){let M=modes.flatMap((m,i)=>m[(mask>>i)&1]),s=score(M);all.push({M,...s});}all.push({M:ring,...score(ring)});
 let X=Array.from({length:keep},(_,e)=>BigInt((e*37+7)%17+1));
 for(let q=0;q<refs.length&&!winner;q++){
  let bank=affineControl(raw,'ref',refs[q]),cal=calibrate(raw,bank);tryLog.push({bank:bank.cycles.length,cal:cal?cal.calibrated:null,uncovered:cal?cal.uncovered.length:null});
  if(!cal||cal.uncovered.length!==1)continue;
  let unresolved=cal.uncovered[0],p1=div(cal.alpha,cal.beta),p0=div(R(-bank.cycles[unresolved].delta),cal.beta),disc=sub(mul(p1,p1),mul(R(4),p0)),sqN=isqrt(disc[0]),sqD=isqrt(disc[1]);if(sqN!==null&&sqD!==null)throw Error('rational connector');
  // Solve constant and algebraic-generator cycle systems separately in this independent bank control.
  let u0=cal.u.map((v,i)=>i===unresolved?R(0):v),u1=cal.u.map((v,i)=>R(i===unresolved?1:0)),aa=fitCycle(bank,u0),bb=fitCycle(bank,u1);
  if(!aa||!bb)continue;
  let alg=makeAlg(p1,p0,-1),{A,Z,azero,aplus,aneg,ascale,amul,exactZero}=alg,w=Array.from({length:keep},()=>A(R(0)));
  bank.arcs.forEach((a,i)=>w[a.e]=[aa[i],bb[i]]);
  let hh=M=>M.reduce((z,e)=>aplus(z,w[e]),A(R(0))),pred=M=>{let h=hh(M);return aplus(aplus(A(R(bank.Q0)),ascale(h,cal.alpha)),ascale(amul(h,h),cal.beta));};
  let F=new Map();
  function addT(T,c){if(azero(c))return;let k=[...new Set(T)].sort((a,b)=>a-b).join(','),v=aplus(F.get(k)||A(R(0)),c);if(azero(v))F.delete(k);else F.set(k,v);}
  addT([],A(R(-bank.Q0)));let U=Array.from({length:C},()=>[]);for(let e=0;e<keep;e++)U[triples[e][2]].push(e);
  for(let es of U)for(let mask=1;mask<(1<<es.length);mask++){let T=es.filter((_,i)=>(mask>>i)&1);addT(T,A(rat((-2n)**BigInt(T.length-1))));}
  let es=w.map((a,e)=>[e,a]).filter(([e,a])=>!azero(a));
  for(let[e,a] of es)addT([e],aneg(ascale(a,cal.alpha)));
  for(let[e,a] of es)for(let[f,b] of es)addT([e,f],aneg(ascale(amul(a,b),cal.beta)));
  let den=1n;for(let a of F.values())for(let x of a)den=den/gcd(den,x[1])*x[1];
  let comps=[0,1].map(i=>new Map([...F].filter(([k,a])=>!zero(a[i])).map(([k,a])=>[k,a[i][0]*(den/a[i][1])])));
  let vals=comps.map(P=>rat(evalDet(raw,P,X),den)),want=all.reduce((z,r)=>{let f=aplus(A(R(r.Q)),aneg(pred(r.M))),M=[...r.M].sort((a,b)=>triples[a][0]-triples[b][0]);return aplus(z,ascale(f,R(sign(M.map(e=>triples[e][1]))*M.reduce((a,e)=>a*X[e],1n))));},A(R(0)));
  if(!azero(aplus(vals,aneg(want))))throw Error('algebra determinant compare');
  if(!exactZero(vals)||all.some(z=>!exactZero(aplus(A(R(z.Q)),aneg(pred(z.M))))))continue;
  // Check nonzero exact algebraic connector increment in chosen embedding.
  if(exactZero(Z))throw Error('zero connector');
  winner={q,bank,cal,alg,w,p1,p0,disc,Fterms:F.size,detValues:vals.map(a=>a.join('/')),hh,nonrational:true};
 }
 if(!winner)throw Error('acquisition');
 let {bank,cal,alg,w,hh}=winner,roots=[];let precision=16,minGap=null;
 for(;;){
  roots=[];for(let q=0;q<=C;q++)for(let z of rootsIntervals([R(bank.Q0-q),cal.alpha,cal.beta],precision))roots.push({...z,q});
  roots.sort((a,b)=>cmp(a.l,b.l));let okay=true;minGap=null;
  for(let i=1;i<roots.length;i++){let gap=sub(roots[i].l,roots[i-1].r);if(cmp(gap,R(0))<=0){okay=false;break;}if(minGap===null||cmp(gap,minGap)<0)minGap=gap;}
  if(okay)break;precision*=2;if(precision>4096)throw Error('root separation');
 }
 let S=1n;while(cmp(mul(R(S),minGap),R(16*(C+1)))<=0)S*=2n;
 // Refine scalar roots and all actual weight embeddings to certified scaled rounding enclosure.
 let bPrec=precision;while((1n<<BigInt(bPrec))<S*4n)bPrec*=2;
 roots=[];for(let q=0;q<=C;q++)for(let z of rootsIntervals([R(bank.Q0-q),cal.alpha,cal.beta],bPrec))roots.push({...z,q});
 roots.sort((a,b)=>cmp(a.l,b.l));
 let W=[],E=R(0);
 for(let a of w){
  let bits=bPrec,I=alg.enclosure(a,bits);while(cmp(mul(R(S),sub(I.r,I.l)),R(1))>0){bits*=2;I=alg.enclosure(a,bits);}
  let mid=div(add(I.l,I.r),R(2)),n=floorR(add(mul(R(S),mid),rat(1n,2n))),err=hi(absR(sub(R(n),mul(R(S),I.l))),absR(sub(R(n),mul(R(S),I.r))));if(cmp(err,R(1))>0)throw Error('round error');W.push(n);E=add(E,err);
 }
 let groups=[],T=[],which=new Map();
 for(let z of roots){let L=floorR(sub(mul(R(S),z.l),E)),U=ceilR(add(mul(R(S),z.r),E)),g={...z,L,U};groups.push(g);for(let k=L;k<=U;k++){if(which.has(k))throw Error('cluster overlap');which.set(k,g.q);T.push(k);}}
 let cost=M=>M.reduce((a,e)=>a+W[e],0n);if(all.some(z=>which.get(cost(z.M))!==z.Q))throw Error('cost label');
 function mod(a,p){return Number((a%BigInt(p)+BigInt(p))%BigInt(p));}function prime(a){if(a<2)return false;for(let d=2;d*d<=a;d++)if(a%d===0)return false;return true;}
 // Exact separating prime search; if the relatively small explicit span is faster, start beyond it.
 let p=2;while(!prime(p)||new Set(T.map(z=>mod(z,p))).size!==T.length)p++;
 let LG=modes.flatMap(m=>m[0].map(e=>triples[e][0]).sort((a,b)=>a-b)),RG=modes.flatMap(m=>m[0].map(e=>triples[e][1]).sort((a,b)=>a-b)),li=new Map(LG.map((v,i)=>[v,i])),ri=new Map(RG.map((v,i)=>[v,i]));
 function mw(M){return sign([...M].sort((a,b)=>li.get(triples[a][0])-li.get(triples[b][0])).map(e=>ri.get(triples[e][1])))*M.reduce((a,e)=>a*X[e],1n);}
 let cm=modes.map(m=>m.map(M=>cost(M))),wm=modes.map(m=>m.map(M=>mw(M))),wr=mw(ring),cr=cost(ring);
 function coefMap(f,ringOn){let a=new Map([[0,1n]]);for(let i=0;i<t;i++){let b=new Map();for(let [k,v] of a)for(let j=0;j<2;j++)if(f[i]<0||f[i]===j){let z=(k+mod(cm[i][j],p))%p;b.set(z,(b.get(z)||0n)+v*wm[i][j]);}a=b;}if(ringOn){let z=mod(cr,p);a.set(z,(a.get(z)||0n)+wr);}return a;}
 let dict=coefMap(Array(t).fill(-1),true),want=new Map();for(let z of all){let k=mod(cost(z.M),p);want.set(k,(want.get(k)||0n)+mw(z.M));}
 for(let k of new Set([...dict.keys(),...want.keys()]))if((dict.get(k)||0n)!==(want.get(k)||0n))throw Error('cost determinant');
 let targets=[];for(let z of T)if(which.get(z)===C&&(dict.get(mod(z,p))||0n)){
  let k=mod(z,p),f=Array(t).fill(-1);if(!(coefMap(f,false).get(k)||0n))throw Error('target ring impossible');
  for(let i=0;i<t;i++){f[i]=0;if(!(coefMap(f,false).get(k)||0n))f[i]=1;if(!(coefMap(f,false).get(k)||0n))throw Error('extract');}
  let M=modes.flatMap((m,i)=>m[f[i]]);if(cost(M)!==z||score(M).Q!==C)throw Error('target');let ct=new Uint8Array(N);for(let e of M)for(let j=0;j<3;j++)ct[j*C+triples[e][j]]++;if(ct.some(x=>x!==1))throw Error('raw');targets.push(z.toString());
 }
 text({t,N,C,keep,repair:raw.swaps,initialRing:first.every(e=>ring.includes(e)),initialQ:score(first).Q,PMs:all.length,parity:new Set(all.map(x=>x.p)).size,rainbow:all.filter(x=>x.Q===C).length,refs:tryLog,calibrated:cal.calibrated,uncovered:cal.uncovered.length,irrationalDisc:winner.disc.join('/'),connectorMonic:[winner.p1.join('/'),winner.p0.join('/')],Fterms:winner.Fterms,detValues:winner.detValues,realRoots:roots.length,S:S.toString(),certError:E.join('/'),clusterCosts:T.length,separatingPrime:p,checkedCoefficientClasses:dict.size,targets,allD0:true});
}
run(8);run(9);
