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
function affineControl(raw,name){
  const {C,N,keep,triples}=raw;
  const A=Array.from({length:C},()=>[]);
  for(let e=0;e<keep;e++)A[triples[e][0]].push(e);
  const mR=new Int32Array(C).fill(-1),mL=new Int32Array(C).fill(-1);
  function aug(u,seen){for(let e of A[u]){let v=triples[e][1];if(seen[v])continue;seen[v]=1;let old=mR[v];if(old<0||aug(triples[old][0],seen)){mL[u]=e;mR[v]=e;return true;}}return false;}
  for(let u=0;u<C;u++)if(!aug(u,new Uint8Array(C)))throw Error('no PM');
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
  // Build exact residual Boolean multilinear polynomial Q-g on allowed edge bits.
  const U=Array.from({length:C},()=>[]);for(let e of allowedE)U[triples[e][2]].push(e);
  function termMap(){return new Map();}
  function addTerm(T,a,map){if(a===0n)return;let key=[...T].sort((a,b)=>a-b).join(',');let z=(map.get(key)||0n)+a;if(z)map.set(key,z);else map.delete(key);}
  let f=termMap();addTerm([],-BigInt(Q0),f);
  for(let e of allowedE)addTerm([e],-BigInt(w[e]),f);
  for(let es of U)for(let mask=1;mask<(1<<es.length);mask++){let T=es.filter((_,i)=>(mask>>i)&1);addTerm(T,(-2n)**BigInt(T.length-1),f);}
  // Exact integer Bareiss determinant.
  function det(M){
    const n=M.length;if(!n)return 1n;if(n===1)return M[0][0];let s=1n,prev=1n;
    for(let k=0;k<n-1;k++){
      let i=k;while(i<n&&M[i][k]===0n)i++;if(i===n)return 0n;
      if(i!==k){[M[i],M[k]]=[M[k],M[i]];s=-s;}
      const pivot=M[k][k];for(let i=k+1;i<n;i++){for(let j=k+1;j<n;j++){let q=M[i][j]*pivot-M[i][k]*M[k][j];if(q%prev)throw Error('Bareiss division');M[i][j]=q/prev;}M[i][k]=0n;}prev=pivot;
    }return s*M[n-1][n-1];
  }
  const invsign=a=>{let s=1n;for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)if(a[i]>a[j])s=-s;return s;};
  let evaluations=0,detCalls=0;
  function evalPoly(F,L,R,X){
    evaluations++;
    const li=new Map(L.map((x,i)=>[x,i])),ri=new Map(R.map((x,i)=>[x,i]));
    const mat=Array.from({length:L.length},()=>Array(R.length).fill(0n));
    for(let e of allowedE){let [l,r]=triples[e];if(li.has(l)&&ri.has(r))mat[li.get(l)][ri.get(r)]+=X[e];}
    let sum=0n;
    for(let [key,a] of F){
      const T=key?key.split(',').map(Number):[];
      if(T.some(e=>!li.has(triples[e][0])||!ri.has(triples[e][1])))throw Error('stale monomial variable');
      let pairs=T.map(e=>[li.get(triples[e][0]),ri.get(triples[e][1]),e]).sort((a,b)=>a[0]-b[0]);
      let l=pairs.map(x=>x[0]),r=pairs.map(x=>x[1]),sl=new Set(l),sr=new Set(r);
      if(sl.size!==T.length||sr.size!==T.length)continue;
      let ll=Array.from({length:L.length},(_,i)=>i).filter(i=>!sl.has(i)),rr=Array.from({length:R.length},(_,i)=>i).filter(i=>!sr.has(i));
      const sign=invsign([...l,...ll])*invsign([...r,...rr]),prod=T.reduce((z,e)=>z*X[e],1n);
      const m=ll.map(i=>rr.map(j=>mat[i][j]));detCalls++;sum+=a*sign*prod*det(m);
    }return sum;
  }
  function restrict(F,e){
    const [u,v]=triples[e],out=termMap();
    for(let [key,a] of F){
      let T=key?key.split(',').map(Number):[];
      if(T.some(f=>f!==e&&(triples[f][0]===u||triples[f][1]===v)))continue;
      addTerm(T.filter(f=>f!==e),a,out);
    }return out;
  }
  const LR=Array.from({length:C},(_,i)=>i);
  // Fixed finite exact identity arithmetic; not a stochastic claim about arbitrary instances.
  let sd=0x72c312f1;const rand=()=>{sd^=sd<<13;sd^=sd>>>17;sd^=sd<<5;return sd>>>0;};
  let X=Array.from({length:keep},()=>BigInt(1+rand()%(2*C+1))),value=evalPoly(f,LR,LR,X),viol=null,cert=null;
  if(value){
    let L=[...LR],R=[...LR],F=f,M=[];
    while(L.length){
      const u=L[0];let chosen=null,nextF=null;
      for(let e of A[u])if(allowedE.has(e)&&R.includes(triples[e][1])){
        const G=restrict(F,e),v=triples[e][1],ev=evalPoly(G,L.slice(1),R.filter(x=>x!==v),X);
        if(ev){chosen=e;nextF=G;break;}
      }
      if(chosen===null)throw Error('nonzero residue no cofactor');
      M.push(chosen);L.shift();R=R.filter(x=>x!==triples[chosen][1]);F=nextF;
    }
    if(!actualPM(M)||score(M)===predicted(M))throw Error('false violation');
    const lam=new Map();for(let e of M)if(coef.has(e))for(let [j,k] of coef.get(e))lam.set(j,(lam.get(j)||0)+k);
    const sum=new Int32Array(keep);let qs=0;
    for(let [j,k] of lam){const c=cycles[j];for(let e of c.M)sum[e]+=k;for(let e of ref)sum[e]-=k;qs+=k*c.delta;}
    for(let e=0;e<keep;e++)if(sum[e]!==Number(M.includes(e))-Number(refSet.has(e)))throw Error('affine dependency');
    if(qs!==predicted(M)-Q0||qs===score(M)-Q0)throw Error('affine certificate');
    viol={M,actual:score(M),predicted:predicted(M),refQ:Q0};
    cert={nonzeroCycleWeights:[...lam].filter(([j,k])=>k!==0).length,actualScoreDifference:score(M)-Q0,affineRequiredDifference:qs};
  }
  let optimum=null;
  if(!viol){
    const ww=[...allowedE].map(e=>w[e]),mx=Math.max(...ww),mn=Math.min(...ww),big=(C+1)*(mx-mn+1)+1,mat=Array.from({length:C},()=>new Float64Array(C).fill(big)),eid=Array.from({length:C},()=>new Int32Array(C).fill(-1));
    for(let e of allowedE){let [l,r]=triples[e];if(eid[l][r]>=0)throw Error('parallel');mat[l][r]=mx-w[e];eid[l][r]=e;}
    const u=new Float64Array(C+1),v=new Float64Array(C+1),p=new Int32Array(C+1),way=new Int32Array(C+1);
    for(let i=1;i<=C;i++){p[0]=i;let j0=0,minv=new Float64Array(C+1).fill(Infinity),used=new Uint8Array(C+1);
      do{used[j0]=1;let i0=p[j0],delta=Infinity,j1=0;for(let j=1;j<=C;j++)if(!used[j]){let cur=mat[i0-1][j-1]-u[i0]-v[j];if(cur<minv[j]){minv[j]=cur;way[j]=j0;}if(minv[j]<delta){delta=minv[j];j1=j;}}
        for(let j=0;j<=C;j++)if(used[j]){u[p[j]]+=delta;v[j]-=delta;}else minv[j]-=delta;j0=j1;}while(p[j0]);
      do{let j1=way[j0];p[j0]=p[j1];j0=j1;}while(j0);
    }
    let M=[],cost=0;for(let j=1;j<=C;j++){let i=p[j],e=eid[i-1][j-1];if(e<0||u[i]+v[j]!==mat[i-1][j-1])throw Error('matching dual');M.push(e);cost+=mat[i-1][j-1];}
    for(let i=1;i<=C;i++)for(let j=1;j<=C;j++)if(u[i]+v[j]>mat[i-1][j-1])throw Error('dual infeasible');
    if(cost!==[...u.slice(1),...v.slice(1)].reduce((a,b)=>a+b,0)||score(M)!==predicted(M))throw Error('objective');
    let cc=new Uint8Array(C);for(let e of M)cc[triples[e][2]]^=1;
    let pack=[],used=new Set();for(let e of M){let c=triples[e][2];if(cc[c]&&!used.has(c)){used.add(c);pack.push(e);}}
    let cnt=new Uint8Array(N);for(let e of pack)for(let j=0;j<3;j++)cnt[j*C+triples[e][j]]++;
    let D=Array.from(cnt).filter(x=>(x&1)===0).length;if(cnt.some(x=>x>1)||D!==N-3*pack.length)throw Error('physical packing');
    optimum={odd:score(M),W:pack.length,D,dualChecked:true,allRows01:cnt.every(x=>x<=1)};
  }
  return {name,C,N,allowed:allowedE.size,cycles:cycles.length,maxWeight,Q0,identityEval:value.toString(),detCalls,evaluations,viol,cert,optimum,ref,weights:[...w],candidatePredicted:predicted};
}

function make(m){
 const C=4*m,N=3*C,t=[],modes=[];
 let global=[[],[]];
 for(let i=0;i<m;i++){
  global[0].push(t.length);t.push([i,i,4*i]);
  global[1].push(t.length);t.push([(i+1)%m,i,4*i+1]);
 }
 modes.push(global);
 for(let i=0;i<m;i++){
  let a=m+3*i,c=4*i,d=c+1,p=c+2,q=c+3;
  const es=[[a,a,d],[a+1,a,p],[a+1,a+1,q],[a+2,a+1,c],[a+2,a+2,p],[a,a+2,q]];
  let mm=[[],[]];for(let j=0;j<6;j++){mm[j%2].push(t.length);t.push(es[j]);}modes.push(mm);
 }
 let raw=complete(C,t);nativeCheck(raw);
 // Fixed independent relabeling and actual material order shuffle.
 let seed=(0xf2a76891^m)>>>0;function rand(){seed^=seed<<13;seed=seed>>>17;seed^=seed<<5;return seed>>>0;}
 function shuffle(a){for(let i=a.length-1;i>0;i--){let j=rand()%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
 const p=Array.from({length:3},()=>shuffle(Array.from({length:C},(_,i)=>i))),order=[...shuffle(Array.from({length:raw.keep},(_,i)=>i)),...shuffle(Array.from({length:N-raw.keep},(_,i)=>raw.keep+i))],inv=new Int32Array(N);
 order.forEach((v,i)=>inv[v]=i);
 raw.triples=order.map(i=>t[i].map((v,j)=>p[j][v]));nativeCheck(raw);
 return{raw,modes:modes.map(z=>z.map(es=>es.map(e=>inv[e])))};
}
function pinFace(raw,e,bit){
 const {C,N,keep,triples:t}=raw,[u,v]=t[e];
 let good=[],bad=[];
 for(let j=0;j<N;j++){
  let ok=j<keep&&(bit?(j===e||(t[j][0]!==u&&t[j][1]!==v)):j!==e);
  (ok?good:bad).push(j);
 }
 let order=[...good,...bad],inv=new Int32Array(N);order.forEach((j,i)=>inv[j]=i);
 return{raw:{C,N,keep:good.length,triples:order.map(i=>t[i])},inv,order};
}
function score(raw,M){let o=new Uint8Array(raw.C);for(let e of M)o[raw.triples[e][2]]^=1;return{Q:o.reduce((a,b)=>a+b,0),parity:Array.from(o).join('')};}
function run(m){
 const {raw,modes}=make(m);
 let tryLog=[],picked=null;
 // No mode descriptions supplied to candidate tests; enumerate actual edge IDs.
 for(let e=0;e<raw.keep;e++){
  let child=[],faces=[];
  for(let b=0;b<2;b++){
   let F=pinFace(raw,e,b);faces.push(F);
   let ans=affineControl(F.raw,'pin '+e+'='+b);child.push(ans);
  }
  let okay=child.every(ans=>!ans.viol);
  tryLog.push({e,nonaffine:child.map(a=>!!a.viol),evals:child.map(a=>a.identityEval==='0'?'0':'nonzero'),trueQ:child.map(a=>a.optimum?.odd??null)});
  if(okay){picked={e,child,faces};break;}
 }
 if(!picked)throw Error('no pin');
 const {e,child,faces}=picked;
 if(!modes[0].flat().includes(e))throw Error('not global');
 const root=affineControl(raw,'root');
 let residual=new Set(),support=new Set(),counts=[0,0],target=[0,0],rootMax=-Infinity,rootMaxQ=new Set(),nc=0;
 for(let g=0;g<2;g++)for(let mask=0;mask<2**m;mask++){
  let M=[...modes[0][g]],mismatch=0;
  for(let i=0;i<m;i++){let l=(mask>>i)&1;M.push(...modes[i+1][l]);mismatch+=g^l;}
  let {Q,parity}=score(raw,M);
  if(Q!==raw.C-2*mismatch)throw Error('XOR formula');
  if(M.length!==raw.C||new Set(M.map(e=>raw.triples[e][0])).size!==raw.C||new Set(M.map(e=>raw.triples[e][1])).size!==raw.C)throw Error('PM');
  let G=root.candidatePredicted(M);
  residual.add(Q-G);support.add(parity);if(G>rootMax){rootMax=G;rootMaxQ=new Set([Q]);}else if(G===rootMax)rootMaxQ.add(Q);
  let b=+M.includes(e),M1=M.map(j=>faces[b].inv[j]);
  if(M1.some(j=>j>=faces[b].raw.keep)||child[b].candidatePredicted(M1)!==Q)throw Error('child not affine');
  counts[b]++;
  if(Q===raw.C){target[b]++;let ct=new Uint8Array(raw.N);for(let j of M)for(let k=0;k<3;k++)ct[k*raw.C+raw.triples[j][k]]++;if(ct.some(x=>x!==1))throw Error('raw word');}
  nc++;
 }
 if(residual.size!==m+1||support.size!==2**m||counts.some(x=>x!==2**m)||target.some(x=>x!==1)||child.some(a=>a.optimum?.D!==0)||!root.viol)throw Error('strict failure');
 text({m,N:raw.N,keep:raw.keep,repair:raw.swaps,PM:nc,parity:support.size,rootResidual:[...residual].sort((a,b)=>a-b),rootMax,rootMaxQ:[...rootMaxQ].sort((a,b)=>a-b),rootNonAffine:true,tried:tryLog,chosen:e,childCounts:counts,childTarget:target,childMaxAbs:child.map(a=>a.maxWeight),physicalD:child.map(a=>a.optimum.D)});
}
run(10);run(12);
