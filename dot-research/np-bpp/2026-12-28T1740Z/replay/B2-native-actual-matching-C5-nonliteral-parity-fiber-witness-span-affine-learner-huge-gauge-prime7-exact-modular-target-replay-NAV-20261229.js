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
  const DD=2n**80n,KK=2n**128n+7n,highEdge=0,W=[...w].map((a,e)=>DD*BigInt(a)+(e===highEdge?KK:0n)),a0=DD*BigInt(Q0),gBig=M=>a0+M.reduce((a,e)=>a+W[e],0n),fBig=M=>DD*BigInt(score(M))-gBig(M);
  // Build exact scaled residual Boolean multilinear polynomial DD*Q-gBig.
  const U=Array.from({length:C},()=>[]);for(let e of allowedE)U[triples[e][2]].push(e);
  function termMap(){return new Map();}
  function addTerm(T,a,map){if(a===0n)return;let key=[...T].sort((a,b)=>a-b).join(',');let z=(map.get(key)||0n)+a;if(z)map.set(key,z);else map.delete(key);}
  let f=termMap();addTerm([],-a0,f);
  for(let e of allowedE)addTerm([e],-W[e],f);
  for(let es of U)for(let mask=1;mask<(1<<es.length);mask++){let T=es.filter((_,i)=>(mask>>i)&1);addTerm(T,DD*((-2n)**BigInt(T.length-1)),f);}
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



  const LR=Array.from({length:C},(_,i)=>i),X=Array.from({length:keep},(_,i)=>BigInt((i*7+4)%11+1)),pf=triples.map(e=>Number(e[2]===0));
  function parity(M){return M.reduce((a,e)=>a^pf[e],0);}
  function evalFiltered(F,L,R,X,b){
    let a=evalPoly(F,L,R,X),z=evalPoly(F,L,R,X.map((x,e)=>pf[e]?-x:x)),v=a+(b?-z:z);
    if(v%2n)throw Error('character div');return v/2n;
  }
  function extract(F,b){
    let L=[...LR],R=[...LR],M=[],bb=b;
    while(L.length){let u=L[0],chosen=null,G0=null;for(let e of A[u])if(allowedE.has(e)&&R.includes(triples[e][1])){
      let G=restrict(F,e),v=triples[e][1],LL=L.slice(1),RR=R.filter(z=>z!==v);
      if(evalFiltered(G,LL,RR,X,bb^pf[e])){chosen=e;G0=G;break;}}
      if(chosen===null)throw Error('no witness');M.push(chosen);bb^=pf[chosen];L=L.slice(1);R=R.filter(z=>z!==triples[chosen][1]);F=G0;
    }
    if(!actualPM(M)||bb!==0||parity(M)!==b)throw Error('filtered witness');return M;
  }
  const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t;}return a;},
  rat=(a,b=1n)=>{if(!b)throw Error('div');if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];},
  sub=(a,b)=>rat(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]),zero=a=>!a[0];
  function fit(Ms){
    let d=1+keep,B=Ms.map(M=>[1,...Array.from({length:keep},(_,e)=>Number(M.includes(e))),score(M)].map(x=>rat(BigInt(x)))),piv=[],k=0;
    for(let col=0;col<d;col++){let i=k;while(i<B.length&&zero(B[i][col]))i++;if(i===B.length)continue;[B[i],B[k]]=[B[k],B[i]];let a=B[k][col];B[k]=B[k].map(x=>div(x,a));for(let r=0;r<B.length;r++)if(r!==k&&!zero(B[r][col])){let z=B[r][col];B[r]=B[r].map((x,j)=>sub(x,mul(z,B[k][j])));}piv.push(col);k++;}
    for(let r of B)if(r.slice(0,d).every(zero)&&!zero(r[d]))return null;
    let q=Array.from({length:d},()=>rat(0n));for(let i=0;i<k;i++)q[piv[i]]=B[i][d];
    let denom=1n;for(let a of q)denom=denom/gcd(denom,a[1])*a[1];let ci=q.map(a=>a[0]*(denom/a[1]));return{rank:k,D:denom,a:ci[0],w:ci.slice(1)};
  }
  function residual(cand){
    let F=termMap();addTerm([],-cand.a,F);for(let e of allowedE)addTerm([e],-cand.w[e],F);
    for(let es of U)for(let mask=1;mask<(1<<es.length);mask++){let T=es.filter((_,i)=>(mask>>i)&1);addTerm(T,cand.D*((-2n)**BigInt(T.length-1)),F);}return F;
  }
  function g(cand,M){return cand.a+M.reduce((a,e)=>a+cand.w[e],0n);}
  let Ms=[],it=[],cand=null,rank0=-1;for(;;){
    cand=fit(Ms);if(!cand)throw Error('fiber inconsistent');
    if(cand.rank<=rank0)throw Error('rank not increasing');rank0=cand.rank;
    let F=residual(cand),v=evalFiltered(F,LR,LR,X,1);
    if(!v){it.push({rank:cand.rank,D:cand.D.toString(),v:'0'});break;}
    let M=extract(F,1),q=cand.D*BigInt(score(M))-g(cand,M);if(!q)throw Error('false violation');
    it.push({rank:cand.rank,D:cand.D.toString(),v:v.toString(),M,Q:score(M),res:q.toString()});Ms.push(M);if(Ms.length>keep+1)throw Error('cap');
  }
  let PMs=[];function all(u,R,M){if(u===C){PMs.push(M);return;}for(let e of A[u])if(allowedE.has(e)&&!R.has(triples[e][1])){let U=new Set(R);U.add(triples[e][1]);all(u+1,U,[...M,e]);}}all(0,new Set(),[]);
  const MM=PMs.filter(M=>parity(M)===1),fixed=Array.from({length:keep},(_,i)=>i).filter(e=>MM.every(M=>M.includes(e))),unavail=Array.from({length:keep},(_,i)=>i).filter(e=>MM.every(M=>!M.includes(e)));
  if(MM.length!==6||fixed.length||unavail.length||MM.some(M=>g(cand,M)!==cand.D*BigInt(score(M)))||!MM.some(M=>predicted(M)!==score(M)))throw Error('strict fiber');
  // Large exact gauge, not removing any matching and not relying on cycle normalization.
  let gauge=2n**160n+123n,cand2={D:cand.D,a:cand.a+gauge,w:cand.w.map((a,e)=>a-(triples[e][0]===0?gauge:0n))};
  let T=Array.from({length:C+1},(_,q)=>cand2.D*BigInt(q)),mod=(a,p)=>Number((a%BigInt(p)+BigInt(p))%BigInt(p)),p=2;
  function prime(q){if(q<2)return false;for(let d=2;d*d<=q;d++)if(q%d===0)return false;return true;}
  while(!prime(p)||new Set(T.map(t=>mod(t,p))).size!==T.length)p++;
  const shifts=cand2.w.map(a=>mod(a,p)),maxShift=Math.max(...shifts);
  function polyCoeff(L,R,t,b){
    let deg=L.length*maxShift,values=[];
    for(let z=0;z<=deg;z++){let Y=X.map((a,e)=>a*BigInt(z)**BigInt(shifts[e]));values.push(evalFiltered(termMapConst(),L,R,Y,b));}
    let fact=[1n];for(let k=1;k<=deg;k++)fact.push(fact.at(-1)*BigInt(k));let falling=[1n],sum=0n;
    for(let k=0;k<=deg;k++){
      let c=0n;for(let i=t;i<=k;i+=p)c+=falling[i];sum+=values[0]*(fact[deg]/fact[k])*c;
      values=values.slice(1).map((a,i)=>a-values[i]);let next=Array(falling.length+1).fill(0n);
      for(let j=0;j<falling.length;j++){next[j]-=BigInt(k)*falling[j];next[j+1]+=falling[j];}falling=next;
    }
    if(sum%fact[deg])throw Error('interpolation');return sum/fact[deg];
  }
  function termMapConst(){let F=termMap();addTerm([],1n,F);return F;}
  let checks=[],target=null;
  for(let q=0;q<=C;q++){
    let t=mod(cand2.D*BigInt(q)-cand2.a,p),v=polyCoeff(LR,LR,t,1);
    let want=MM.filter(M=>score(M)===q).reduce((a,M)=>a+invsign(M.map(e=>triples[e][1]))*M.reduce((z,e)=>z*X[e],1n),0n);
    if(v!==want)throw Error('cost filtered coefficient');checks.push({q,t,v:v.toString()});
    if(q===C&&v){let L=[...LR],R=[...LR],M=[],b=1,tt=t;
      while(L.length){let u=L[0],chosen=null;for(let e of A[u])if(allowedE.has(e)&&R.includes(triples[e][1]))if(polyCoeff(L.slice(1),R.filter(z=>z!==triples[e][1]),(tt-shifts[e]+p)%p,b^pf[e])){chosen=e;break;}if(chosen===null)throw Error('cofactor');M.push(chosen);tt=(tt-shifts[chosen]+p)%p;b^=pf[chosen];L=L.slice(1);R=R.filter(z=>z!==triples[chosen][1]);}
      if(tt||b||!actualPM(M)||parity(M)!==1||score(M)!==C||g(cand2,M)!==cand2.D*BigInt(C))throw Error('target');let ct=new Uint8Array(N);for(let e of M)for(let j=0;j<3;j++)ct[j*C+triples[e][j]]++;if(ct.some(x=>x!==1))throw Error('raw');target={M,D:0};
    }
  }
  if(!target)throw Error('no target');
  return {PMs:PMs.length,fiberPMs:MM.length,fixed,unavail,Qs:MM.map(score),rootG:MM.map(predicted),it,learned:{D:cand.D.toString(),a:cand.a.toString(),weights:cand.w.map(x=>x.toString())},gauge:gauge.toString(),p,maxShift,checks,target};
}
const C=5,colors=[[[0,0],[1,1],[2,3]],[[0,1],[2,2],[3,3]],[[0,4],[3,2],[4,0]],[[1,0],[3,4],[4,3]],[[1,2],[2,1],[4,4]]];
const E=[];for(let i=0;i<C;i++)for(let j=0;j<C;j++)if([0,1,C-1].includes((j-i+C)%C)){let c=colors.findIndex(es=>es.some(([a,b])=>a===i&&b===j));if(c<0)throw Error('color');E.push([i,j,c]);}
text(affineControl({C,N:3*C,keep:3*C,triples:E},'C5 parity-restricted affine learner'));
