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

  function mulPoly(A,B){
    const out=termMap();
    for(let [ka,a] of A)for(let [kb,b] of B){
      const ta=ka?ka.split(',').map(Number):[],tb=kb?kb.split(',').map(Number):[];
      addTerm([...new Set([...ta,...tb])],a*b,out);
    }
    return out;
  }
  function product(S){
    let out=termMap();addTerm([],1n,out);
    for(let v of S){let next=new Map(f);addTerm([],-BigInt(v),next);out=mulPoly(out,next);}
    return out;
  }
  const LR=Array.from({length:C},(_,i)=>i),X=Array.from({length:keep},(_,i)=>BigInt((i*7+4)%11+1));
  function extract(F,target=null,shifts=null){
    let L=[...LR],R=[...LR],M=[],D=target;
    while(L.length){
      let u=L[0],chosen=null,nextF=null;
      for(let e of A[u])if(allowedE.has(e)&&R.includes(triples[e][1])){
        let G=restrict(F,e),v=triples[e][1],LL=L.slice(1),RR=R.filter(z=>z!==v);
        let ev=target===null?evalPoly(G,LL,RR,X):coefficient(G,LL,RR,D-shifts[e],shifts);
        if(ev){chosen=e;nextF=G;break;}
      }
      if(chosen===null)throw Error('nonzero no witness');
      M.push(chosen);if(target!==null)D-=shifts[chosen];
      L=L.slice(1);R=R.filter(z=>z!==triples[chosen][1]);F=nextF;
    }
    if(!actualPM(M)||target!==null&&D!==0)throw Error('matching invalid');
    return M;
  }
  // Acquire the true residual support by actual nonzero product witnesses.
  let S=[score(ref)-predicted(ref)],acq=[];
  for(;;){
    let F=product(S),ev=evalPoly(F,LR,LR,X);
    if(!ev){acq.push({S:[...S],terms:F.size,value:'0'});break;}
    let M=extract(F),v=score(M)-predicted(M);
    if(S.includes(v))throw Error('duplicate residual');
    acq.push({S:[...S],terms:F.size,value:ev.toString(),M,Q:score(M),G:predicted(M),v});
    S.push(v);if(S.length>15)throw Error('support cap');
  }
  S.sort((a,b)=>a-b);
  const minw=Math.min(...[...allowedE].map(e=>w[e])),shifts=[...w].map(a=>a-minw),maxShift=Math.max(...[...allowedE].map(e=>shifts[e]));
  // Newton finite-difference interpolation at 0..D, scaled by D! exactly.
  function coefficient(F,L,R,t,shifts){
    const deg=L.length*maxShift;
    if(t<0||t>deg||!F.size)return 0n;
    let values=[];
    for(let z=0;z<=deg;z++){
      let Y=X.map((a,e)=>a*BigInt(z)**BigInt(shifts[e]));
      values.push(evalPoly(F,L,R,Y));
    }
    let fact=[1n];for(let k=1;k<=deg;k++)fact.push(fact.at(-1)*BigInt(k));
    let falling=[1n],sum=0n;
    for(let k=0;k<=deg;k++){
      if(k>=t)sum+=values[0]*(fact[deg]/fact[k])*falling[t];
      values=values.slice(1).map((a,i)=>a-values[i]);
      let next=Array(falling.length+1).fill(0n);
      for(let j=0;j<falling.length;j++){next[j]-=BigInt(k)*falling[j];next[j+1]+=falling[j];}
      falling=next;
    }
    if(sum%fact[deg])throw Error('nonintegral coefficient');
    return sum/fact[deg];
  }
  // Exhaustive finite matching census independent of weighted determinant.
  let PMs=[];function all(u,R,M){if(u===C){PMs.push(M);return;}for(let e of A[u])if(allowedE.has(e)&&!R.has(triples[e][1])){let R1=new Set(R);R1.add(triples[e][1]);all(u+1,R1,[...M,e]);}}all(0,new Set(),[]);
  const realS=[...new Set(PMs.map(M=>score(M)-predicted(M)))].sort((a,b)=>a-b);if(realS.join(',')!==S.join(','))throw Error('fixed residue range');
  let coeffChecks=0,queries=[],found=null;
  // Compare EVERY residual-cost coefficient to independent exact monomial sum.
  function sign(M){return invsign(M.map(e=>triples[e][1]));}
  let gmax=Math.max(...PMs.map(predicted)),gmaxQ=PMs.filter(M=>predicted(M)===gmax).map(score);
  for(let s of S){
    const F=product(S.filter(j=>j!==s));let scalar=S.filter(j=>j!==s).reduce((a,b)=>a*BigInt(s-b),1n);
    for(let t=0;t<=C*maxShift;t++){
      const ev=coefficient(F,LR,LR,t,shifts);
      const want=PMs.filter(M=>score(M)-predicted(M)===s&&M.reduce((a,e)=>a+shifts[e],0)===t).reduce((a,M)=>a+sign(M)*scalar*M.reduce((z,e)=>z*X[e],1n),0n);
      if(ev!==want)throw Error('cost coefficient mismatch');coeffChecks++;
    }
    const t=C-s-Q0-C*minw,ev=coefficient(F,LR,LR,t,shifts);let row={s,t,value:ev.toString()};
    if(ev){let M=extract(F,t,shifts);if(predicted(M)+s!==C||score(M)!==C)throw Error('not target');let cnt=new Uint8Array(N);for(let e of M)for(let j=0;j<3;j++)cnt[j*C+triples[e][j]]++;if(cnt.some(x=>x!==1))throw Error('raw check');row.M=M;row.Q=C;row.D=0;found=row;}
    queries.push(row);
  }
  if(!found||Math.max(...PMs.map(score))!==C)throw Error('missing exact target');
  return {name,C,N,ref,Q0,weights:[...w],maxShift,S,rangeAcquisition:acq,realS,PMcount:PMs.length,gmax,gmaxQ,coeffChecks,queries,found,detCalls,evaluations};
}
const C=5,colors=[[[0,0],[1,1],[2,3]],[[0,1],[2,2],[3,3]],[[0,4],[3,2],[4,0]],[[1,0],[3,4],[4,3]],[[1,2],[2,1],[4,4]]];
const E=[];for(let i=0;i<C;i++)for(let j=0;j<C;j++)if([0,1,C-1].includes((j-i+C)%C)){let c=colors.findIndex(es=>es.some(([a,b])=>a===i&&b===j));if(c<0)throw Error('color');E.push([i,j,c]);}
for(let j=0;j<3;j++){const counts=new Uint8Array(C);for(let e of E)counts[e[j]]++;if(counts.some(x=>x!==3))throw Error('degree');}
for(let j=0;j<3;j++)for(let k=j+1;k<3;k++){if(new Set(E.map(e=>e[j]+','+e[k])).size!==E.length)throw Error('proper');}
text(affineControl({C,N:3*C,keep:3*C,triples:E},'C5 bounded residual nonaffine exact YES'));