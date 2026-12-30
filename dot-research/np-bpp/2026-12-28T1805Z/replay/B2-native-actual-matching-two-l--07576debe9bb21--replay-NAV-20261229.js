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

function make(m,determined){
 const n=m+(determined?2:0),C=2*n,N=3*C,tr=[],modes=[];
 for(let j=0;j<2;j++){
  let a=j*n,first=Array.from({length:m},(_,i)=>2*i+j),second=Array.from({length:m},(_,i)=>2*i+(1-j));
  if(determined){let p=2*m+2*j,q=p+1;first=[p,q,...first];second=[...second.slice(0,2),p,p,...second.slice(2)];}
  let mm=[[],[]];for(let i=0;i<n;i++){mm[0].push(tr.length);tr.push([a+i,a+i,first[i]]);mm[1].push(tr.length);tr.push([a+(i+1)%n,a+i,second[i]]);}modes.push(mm);
 }
 let raw=complete(C,tr);nativeCheck(raw);let sd=(0x58ac2f91^m^(determined?0x513:0))>>>0;function rand(){sd^=sd<<13;sd^=sd>>>17;sd^=sd<<5;return sd>>>0;}
 function shuffle(a){for(let i=a.length-1;i>0;i--){let j=rand()%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
 let p=Array.from({length:3},()=>shuffle(Array.from({length:C},(_,i)=>i))),order=[...shuffle(Array.from({length:raw.keep},(_,e)=>e)),...shuffle(Array.from({length:N-raw.keep},(_,i)=>raw.keep+i))],inv=new Int32Array(N);order.forEach((v,i)=>inv[v]=i);raw.triples=order.map(e=>tr[e].map((v,j)=>p[j][v]));nativeCheck(raw);return{raw,modes:modes.map(m=>m.map(M=>M.map(e=>inv[e])))};
}
function run(m,determined,switched=false){
 let {raw,modes}=make(m,determined),{C,N,keep,triples}=raw,bank0=affineControl(raw,'bipartite'),bank=switched?affineControl(raw,'actual single-cycle reroot',bank0.cycles[0].M):bank0;
 if(bank.cycles.length!==2||new Set(bank.cycles[0].es.map(e=>bank.arcs[e].u)).size!==bank.cycles[0].es.length)throw Error('bank');
 let S=new Set(bank.cycles[0].es.map(e=>bank.arcs[e].u));if(bank.cycles[1].es.some(e=>S.has(bank.arcs[e].u)))throw Error('not compatible');
 const score=M=>{let o=new Uint8Array(C);for(let e of M)o[triples[e][2]]^=1;return{Q:o.reduce((a,b)=>a+b,0),p:Array.from(o).join('')};};
 let both=[...bank.ref];for(let c of bank.cycles)for(let a of c.es){let e=bank.arcs[a];both[e.u]=e.e;}
 let d=score(both).Q-bank.Q0-bank.cycles[0].delta-bank.cycles[1].delta,b=R(d),delta0=R(bank.cycles[0].delta),da=R(bank.cycles[1].delta),aCoef=add(da,div(b,R(2))),rhs=add(mul(delta0,b),div(mul(b,b),R(2)));
 if(!d)throw Error('zero mixed');
 let a=[R(1),R(0)],bb=[R(0),b],wA=fitCycle(bank,a),wB=fitCycle(bank,bb);if(!wA||!wB)throw Error('dependency');
 let A=Array.from({length:keep},()=>R(0)),B=Array.from({length:keep},()=>R(0));bank.arcs.forEach((v,i)=>{A[v.e]=wA[i];B[v.e]=wB[i];});
 const hA=M=>M.reduce((z,e)=>add(z,A[e]),R(0)),hB=M=>M.reduce((z,e)=>add(z,B[e]),R(0)),X=Array.from({length:keep},(_,e)=>BigInt((e*17+5)%19+1));
 let all=[];for(let i=0;i<2;i++)for(let j=0;j<2;j++){let M=[...modes[0][i],...modes[1][j]];all.push({M,...score(M),i,j});}
 function addT(F,S,c){if(zero(c))return;let k=[...new Set(S)].sort((a,b)=>a-b).join(','),v=add(F.get(k)||R(0),c);if(zero(v))F.delete(k);else F.set(k,v);}
 function terms(T,c=R(1)){let F=new Map();addT(F,T,c);return F;}
 function lin(w){let F=new Map();w.forEach((a,e)=>addT(F,[e],a));return F;}
 function addP(F,G,c=R(1)){for(let[k,a] of G)addT(F,k?k.split(',').map(Number):[],mul(a,c));return F;}
 function mulP(F,G){let H=new Map();for(let[k,a] of F)for(let[l,b] of G)addT(H,[...(k?k.split(',').map(Number):[]),...(l?l.split(',').map(Number):[])],mul(a,b));return H;}
 let Ap=lin(A),Bp=lin(B),Qp=new Map(),U=Array.from({length:C},()=>[]);
 for(let e=0;e<keep;e++)U[triples[e][2]].push(e);
 for(let es of U)for(let mask=1;mask<(1<<es.length);mask++)addT(Qp,es.filter((_,i)=>(mask>>i)&1),rat((-2n)**BigInt(es.filter((_,i)=>(mask>>i)&1).length-1)));
 function scaled(F){let D=1n;for(let x of F.values())D=D/gcd(D,x[1])*x[1];return {D,F:new Map([...F].map(([k,a])=>[k,a[0]*(D/a[1])]))};}
 let c2=addP(addP(new Map(),mulP(Ap,Ap),rat(1n,2n)),Ap,rat(-1n,2n)),c0=addP(addP(new Map(),Bp,delta0),mulP(Bp,Bp),rat(1n,2n)),c1=addP(addP(addP(addP(terms([],R(bank.Q0)),Qp,R(-1)),Ap,delta0),mulP(Ap,Bp)),Bp,rat(-1n,2n));
 let pols=[c0,c1,c2],vals=[],kappa;
 for(let i=0;i<3;i++){let P=scaled(pols[i]),v=evalDet(raw,P.F,X),want=all.reduce((z,r)=>{let a=hA(r.M),b=hB(r.M),c=[add(mul(delta0,b),div(mul(b,b),R(2))),sub(add(add(sub(R(bank.Q0),R(r.Q)),mul(delta0,a)),mul(a,b)),div(b,R(2))),div(sub(mul(a,a),a),R(2))][i],d=mul(R(P.D),c);if(d[1]!==1n)throw Error('scale');let M=[...r.M].sort((a,b)=>triples[a][0]-triples[b][0]);return z+d[0]*sign(M.map(e=>triples[e][1]))*M.reduce((z,e)=>z*X[e],1n);},0n);if(v!==want)throw Error('common PIT');vals.push({terms:P.F.size,value:v.toString()});}
 if(zero(aCoef)){if(!zero(rhs))throw Error('inconsistent scale');kappa=R(1);if(vals.some(x=>x.value!=='0'))throw Error('not free');}
 else{kappa=div(rhs,aCoef);if(zero(kappa))throw Error('zero scale');}
 if(!!determined===zero(aCoef))throw Error('control type');
 let alpha=sub(delta0,div(kappa,R(2))),beta=div(kappa,R(2)),w=A.map((a,e)=>add(a,div(B[e],kappa))),hh=M=>M.reduce((z,e)=>add(z,w[e]),R(0)),pred=M=>{let h=hh(M);return add(add(R(bank.Q0),mul(alpha,h)),mul(beta,mul(h,h)));};
 if(all.some(z=>!eq(pred(z.M),R(z.Q))))throw Error('identity');
 let HP=lin(w),F=addP(addP(addP(terms([],R(-bank.Q0)),Qp),HP,neg(alpha)),mulP(HP,HP),neg(beta)),F0=scaled(F),ev=evalDet(raw,F0.F,X);if(ev)throw Error('whole identity');
 let D=1n;for(let a of w)D=D/gcd(D,a[1])*a[1];let W=w.map(a=>a[0]*(D/a[1])),aa=div(alpha,R(D)),bb2=div(beta,R(D*D)),zint=M=>M.reduce((z,e)=>z+W[e],0n);
 let T=[];for(let q=0;q<=C;q++)T.push(...iroots([R(bank.Q0-q),aa,bb2]));T=[...new Set(T)];if(all.some(r=>!T.includes(zint(r.M))))throw Error('cost support');
 function mod(a,p){return Number((a%BigInt(p)+BigInt(p))%BigInt(p));}function prime(p){if(p<2)return false;for(let i=2;i*i<=p;i++)if(p%i===0)return false;return true;}
 let p=2;while(!prime(p)||new Set(T.map(x=>mod(x,p))).size!==T.length)p++;
 let LG=modes.flatMap(m=>m[0].map(e=>triples[e][0]).sort((a,b)=>a-b)),RG=modes.flatMap(m=>m[0].map(e=>triples[e][1]).sort((a,b)=>a-b)),li=new Map(LG.map((v,i)=>[v,i])),ri=new Map(RG.map((v,i)=>[v,i]));
 function mweight(M){return sign([...M].sort((a,b)=>li.get(triples[a][0])-li.get(triples[b][0])).map(e=>ri.get(triples[e][1])))*M.reduce((a,e)=>a*X[e],1n);}
 let mw=modes.map(m=>m.map(M=>mweight(M))),mc=modes.map(m=>m.map(M=>zint(M))),targets=[],checks=0;
 function coeff(t,i=-1,j=-1){let z=0n;for(let a=0;a<2;a++)for(let b=0;b<2;b++)if((i<0||a===i)&&(j<0||b===j)&&mod(mc[0][a]+mc[1][b],p)===t)z+=mw[0][a]*mw[1][b];return z;}
 for(let x of T){let k=mod(x,p),v=coeff(k),want=all.filter(r=>zint(r.M)===x).reduce((z,r)=>z+mweight(r.M),0n);if(v!==want)throw Error('cost');checks++;
   let q=add(add(R(bank.Q0),mul(aa,R(x))),mul(bb2,R(x*x)));if(v&&eq(q,R(C))){let i=coeff(k,0)?0:1,j=coeff(k,i,0)?0:1,M=[...modes[0][i],...modes[1][j]],ct=new Uint8Array(N);if(zint(M)!==x||score(M).Q!==C)throw Error('target');for(let e of M)for(let c=0;c<3;c++)ct[c*C+triples[e][c]]++;if(ct.some(q=>q!==1))throw Error('raw');targets.push(x.toString());}
 }
 text({m,determined,switched,N,C,keep,repair:raw.swaps,Q0:bank.Q0,PMs:all.length,parity:new Set(all.map(r=>r.p)).size,actualQs:all.map(r=>r.Q),bank:2,mixed:d,singleA:bank.cycles[0].delta,singleB:bank.cycles[1].delta,scaleEquation:[aCoef.join('/'),rhs.join('/')],kappa:kappa.join('/'),coefficientPIT:vals,globalTerms:F0.F.size,globalEval:ev.toString(),Tsize:T.length,p,checks,targets,allD0:true});
}
run(19,false);run(20,true);run(19,false,true);run(20,true,true);
