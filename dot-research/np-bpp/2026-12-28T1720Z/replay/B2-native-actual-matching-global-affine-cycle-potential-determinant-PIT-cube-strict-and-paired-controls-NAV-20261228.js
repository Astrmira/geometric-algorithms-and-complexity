// Fixed analytic native main/local-cycle carrier for far-support core acquisition.
// No external stock, no high-girth lift. Independent relabelled odd-chain parser.
function build(m){
  if(m%4)throw Error('m multiple4');const k=m,q=m/4, main=[],f=[],g=[],h=[],macro=[];let n=3*m;
  for(let i=0;i<m;i++){const e={u:i,v:(i+1)%m};main.push(e);macro.push(e);}
  for(let i=0;i<m;i++){
    let a=m+2*i,b=a+1;
    f.push({u:i,v:a});g.push({u:a,v:b});h.push({u:b,v:i});macro.push(f[i],g[i],h[i]);
  }
  for(let e of macro){e.a=n++;e.b=n++;}
  const C0=n,C=C0+2*q;if(C0!==11*m)throw Error('vertex count');
  const triples=[];
  for(let i=0;i<C0;i++)triples.push([i,i,i]);for(let j=0;j<q;j++){let c=C0+2*j,d=c+1,e=2*q+j;triples.push([c,c,c],[d,d,e]);}
  for(let e of macro){
    let col=e.v,left=e.b,right=e.a;
    if(main.includes(e)&&e.v>=2*q&&e.v<3*q)col=C0+2*(e.v-2*q)+1;
    else if(f.includes(e)){
      let i=f.indexOf(e);
      if(i<2*q){left=C0+2*Math.floor(i/2);right=left+1;}
      else col=g[i].b;
    }
    triples.push([e.u,e.a,left],[e.a,e.b,col],[e.b,e.v,right]);
  }
  const keep=triples.length,old=keep;
  if(keep!==23*m+2*q)throw Error('retained count');
  const pair=(u,v,a,b)=>u+','+v+':'+a+','+b;
  function stats(){
    const deg=Array.from({length:3},()=>new Int32Array(C)),pairs=new Map();
    for(let e of triples){for(let u=0;u<3;u++)deg[u][e[u]]++;for(let u=0;u<3;u++)for(let v=u+1;v<3;v++){let z=pair(u,v,e[u],e[v]);pairs.set(z,(pairs.get(z)||0)+1);}}
    return {deg,pairs};
  }
  let st=stats();
  if(st.deg.flatMap(a=>Array.from(a)).some(x=>x>3)||[...st.pairs.values()].some(x=>x!==1))throw Error('improper partial');
  const slots=st.deg.map(a=>Array.from(a).flatMap((v,i)=>Array(3-v).fill(i))),M=slots[0].length;
  if(M!==10*m+4*q||M<=36||slots.some(a=>a.length!==M))throw Error('deficit');
  for(let i=0;i<M;i++)triples.push(slots.map(a=>a[i]));
  let swaps=0;
  function has(u,v,a,b,pairs){return u<v?pairs.has(pair(u,v,a,b)):pairs.has(pair(v,u,b,a));}
  for(;;){
    const s=stats();let clash=null;
    outer:for(let i=old;i<triples.length;i++){
      let e=triples[i];for(let u=0;u<3;u++)for(let v=u+1;v<3;v++)if(s.pairs.get(pair(u,v,e[u],e[v]))>1){clash=[i,v];break outer;}
    }
    if(!clash)break;
    const [i,v]=clash,e=triples[i];let j=-1;
    outer:for(let k=old;k<triples.length;k++){
      let f=triples[k];if(i===k)continue;
      for(let u=0;u<3;u++)if(u!==v&&(has(u,v,e[u],f[v],s.pairs)||has(u,v,f[u],e[v],s.pairs)))continue outer;
      j=k;break;
    }
    if(j<0)throw Error('completion donor');
    [triples[i][v],triples[j][v]]=[triples[j][v],triples[i][v]];if(++swaps>10*M)throw Error('swap cap');
  }
  const N=3*C;
  st=stats();if(triples.length!==N||st.deg.flatMap(a=>Array.from(a)).some(x=>x!==3)||[...st.pairs.values()].some(x=>x!==1))throw Error('cubic/proper');
  const adj=Array.from({length:2*N},()=>[]);
  for(let e=0;e<N;e++)for(let c=0;c<3;c++){let u=c*C+triples[e][c];adj[u].push(N+e);adj[N+e].push(u);}
  const Q=[0],seen=new Set(Q);for(let i=0;i<Q.length;i++)for(let v of adj[Q[i]])if(!seen.has(v)){seen.add(v);Q.push(v);}
  if(seen.size!==2*N)throw Error('native disconnected');
  // Fixed independent class relabelings and within-face / forbidden material order scrambling.
  let sd=0x73daa263;const rand=()=>{sd^=sd<<13;sd^=sd>>>17;sd^=sd<<5;return sd>>>0;};
  function shuffle(a){for(let i=a.length-1;i>0;i--){let j=rand()%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
  const perms=Array.from({length:3},()=>shuffle(Array.from({length:C},(_,i)=>i)));
  const perm=triples.map(e=>e.map((x,i)=>perms[i][x]));
  return {m,k,q,C,N,keep,swaps,triples:[...shuffle(perm.slice(0,keep)),...shuffle(perm.slice(keep))]};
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
function cube(colors){
 const E=[];for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i!==j)E.push([i,j,colors.findIndex(C=>C.some(([a,b])=>a===i&&b===j))]);
 return {C:4,N:12,keep:12,triples:E};
}
const strict=cube([[[0,1],[1,2],[2,0]],[[0,2],[1,3],[3,0]],[[0,3],[2,1],[3,2]],[[1,0],[2,3],[3,1]]]);
const yesNon=cube([[[0,1],[1,0],[2,3]],[[0,2],[1,3],[3,0]],[[0,3],[2,1],[3,2]],[[1,2],[2,0],[3,1]]]);
for(let [raw,name] of [[strict,'cube-global-affine-no-pair-no-rainbow'],[yesNon,'cube-YES-nonaffine'],[build(4),'paired-cancellation-analytic-m4'],[build(8),'paired-cancellation-analytic-m8']]){
 let r=affineControl(raw,name);delete r.candidatePredicted;if(r.N>12){delete r.ref;delete r.weights;}text(r);
}

(function fixedCubeColorPartitionEnumeration(){
// Fixed finite abstract/actual simple cubic K4,4-minus-diagonal color partitions, exhaustive up to color permutation.
const C=4,E=[];for(let i=0;i<C;i++)for(let j=0;j<C;j++)if(i!==j)E.push([i,j]);
const perm=a=>a.length<=1?[a]:a.flatMap((x,i)=>perm(a.filter((_,j)=>i!==j)).map(p=>[x,...p]));
const P=perm([0,1,2,3]).filter(p=>p.every((j,i)=>j!==i)),M=P.map(p=>p.map((j,i)=>E.findIndex(([a,b])=>a===i&&b===j)));
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t;}return a;},
rat=(a,b=1n)=>{if(!b)throw Error('zero');if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];},
add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>rat(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]),zero=a=>!a[0];
function fit(es,values){
  const d=1+es.length,rows=M.map((m,i)=>[1,...es.map(e=>m.includes(e)?1:0),values[i]]),B=rows.map(r=>r.map(x=>rat(BigInt(x)))),p=[];let k=0;
  for(let j=0;j<d;j++){let i=k;while(i<B.length&&zero(B[i][j]))i++;if(i===B.length)continue;[B[i],B[k]]=[B[k],B[i]];const v=B[k][j];B[k]=B[k].map(a=>div(a,v));for(let t=0;t<B.length;t++)if(t!==k&&!zero(B[t][j])){let v=B[t][j];B[t]=B[t].map((a,i)=>sub(a,mul(v,B[k][i])));}p.push(j);k++;}
  for(let row of B)if(row.slice(0,d).every(zero)&&!zero(row[d]))return null;
  const x=Array.from({length:d},()=>rat(0n));for(let i=0;i<p.length;i++)x[p[i]]=B[i][d];
  return x.map(a=>a.join('/'));
}
let count=0,yes=0,aff=0,strict=0,first=null,yesNoAff=null,globalNoPairNoTarget=0,strictNoTarget=null;
function examine(colors){
  count++;
  const val=colors.map(es=>M.map(m=>es.filter(e=>m.includes(e)).length%2)),q=M.map((_,i)=>val.reduce((a,b)=>a+b[i],0)),target=q.includes(C),g=fit(E.map((_,i)=>i),q);
  if(target)yes++;
  if(!g){if(target&&!yesNoAff)yesNoAff={colors:colors.map(es=>es.map(e=>E[e])),q};return;}
  aff++;
  const single=colors.map((es,i)=>fit(es,val[i])!==null),pair=Array.from({length:C},()=>Array(C).fill(false));
  for(let i=0;i<C;i++)for(let j=i+1;j<C;j++)pair[i][j]=pair[j][i]=fit([...colors[i],...colors[j]],val[i].map((x,k)=>x+val[j][k]))!==null;
  const cover=ids=>!ids.length||(single[ids[0]]&&cover(ids.slice(1)))||ids.slice(1).some(j=>pair[ids[0]][j]&&cover(ids.filter((x,i)=>i&&x!==j)));
  if(!cover([0,1,2,3])){
    if(!target){globalNoPairNoTarget++;if(!strictNoTarget)strictNoTarget={colors:colors.map(es=>es.map(e=>E[e])),colorIDs:colors,val,q,single,pair,global:g,permutations:P};return;}
    strict++;if(!first)first={colors:colors.map(es=>es.map(e=>E[e])),colorIDs:colors,val,q,single,pair,global:g,permutations:P};
  }
}
function rec(left,blocks){
  if(!left.length){examine(blocks);return;}
  let e=left[0];for(let i=1;i<left.length;i++)for(let j=i+1;j<left.length;j++){
    let a=[e,left[i],left[j]],x=a.map(e=>E[e]);if(new Set(x.map(e=>e[0])).size!==3||new Set(x.map(e=>e[1])).size!==3)continue;
    rec(left.filter(e=>!a.includes(e)),[...blocks,a]);
  }
}
rec(E.map((_,i)=>i),[]);
function rankRows(rows){let B=rows.map(r=>r.map(x=>rat(BigInt(x)))),n=B.length,d=B[0].length,k=0;for(let j=0;j<d;j++){let i=k;while(i<n&&zero(B[i][j]))i++;if(i===n)continue;[B[i],B[k]]=[B[k],B[i]];let v=B[k][j];B[k]=B[k].map(a=>div(a,v));for(let t=k+1;t<n;t++)if(!zero(B[t][j])){let v=B[t][j];B[t]=B[t].map((a,i)=>sub(a,mul(v,B[k][i])));}k++;}return k;}
const strictRanks=[];
if(strictNoTarget){
  const Cx=strictNoTarget.colorIDs,V=strictNoTarget.val;
  for(let i=0;i<4;i++)for(let j=i;j<4;j++){
    const es=i===j?Cx[i]:[...Cx[i],...Cx[j]],ys=i===j?V[i]:V[i].map((x,k)=>x+V[j][k]),B=M.map(m=>[1,...es.map(e=>m.includes(e)?1:0)]);
    strictRanks.push({i,j,rank:rankRows(B),aug:rankRows(B.map((r,k)=>[...r,ys[k]]))});
  }
}
text({strictRanks});
text({graph:'K4,4 minus diagonal',PM:M.length,count,yes,aff,strict,globalNoPairNoTarget,first,strictNoTarget,yesNoAff});

})();
