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
function verify(raw){
  const {m,C,N,triples,keep}=raw,A=Array.from({length:C},()=>[]),U=Array.from({length:C},()=>[]);
  for(let e=0;e<keep;e++){const [l,r,c]=triples[e];A[l].push(e);U[c].push(e);}
  let reference=[];
  // Warm-started actual perfect matching feasibility for forced/forbidden edge patterns.
  function find(F,ban){
    const fL=new Uint8Array(C),fR=new Uint8Array(C),mL=new Int32Array(C).fill(-1),mR=new Int32Array(C).fill(-1);
    for(let e of F){if(ban.has(e))return null;const [l,r]=triples[e];if(fL[l]||fR[r])return null;fL[l]=fR[r]=1;mL[l]=e;mR[r]=e;}
    for(let e of reference){const [l,r]=triples[e];if(!fL[l]&&!fR[r]&&!ban.has(e)){mL[l]=e;mR[r]=e;}}
    function aug(l,mark){
      for(let e of A[l]){if(ban.has(e))continue;const r=triples[e][1];if(fR[r]||mark[r])continue;mark[r]=1;
        const old=mR[r];if(old<0||aug(triples[old][0],mark)){mL[l]=e;mR[r]=e;return true;}}
      return false;
    }
    for(let l=0;l<C;l++)if(mL[l]<0&&!aug(l,new Uint8Array(C)))return null;
    const ans=[...mL];if(ans.some(e=>e<0||ban.has(e))||new Set(ans.map(e=>triples[e][1])).size!==C||F.some(e=>!ans.includes(e)))throw Error('PM witness');
    return ans;
  }
  reference=find([],new Set());if(!reference)throw Error('no PM');const refcnt=new Uint8Array(C);for(let e of reference)refcnt[triples[e][2]]++;const refOdd=Array.from(refcnt).filter(x=>x&1).length;
  // Exact rational arithmetic for affine per-color fit.
  const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t;}return a;},
    rat=(a,b=1n)=>{if(!b)throw Error('zero denominator');if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];},
    add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>rat(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),
    mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]),zero=a=>a[0]===0n;
  function fit(rows,d){
    let B=rows.map(x=>x.map(a=>rat(BigInt(a)))),p=[],r=0;
    for(let j=0;j<d;j++){
      let i=r;while(i<B.length&&zero(B[i][j]))i++;if(i===B.length)continue;
      [B[i],B[r]]=[B[r],B[i]];const v=B[r][j];B[r]=B[r].map(a=>div(a,v));
      for(let k=0;k<B.length;k++)if(k!==r&&!zero(B[k][j])){let v=B[k][j];B[k]=B[k].map((a,i)=>sub(a,mul(v,B[r][i])));}
      p.push(j);r++;
    }
    for(let row of B)if(row.slice(0,d).every(zero)&&!zero(row[d]))return null;
    const x=Array.from({length:d},()=>rat(0n));for(let i=0;i<p.length;i++)x[p[i]]=B[i][d];
    for(let row of rows){let v=rat(0n);for(let i=0;i<d;i++)v=add(v,mul(rat(BigInt(row[i])),x[i]));if(v[0]!==BigInt(row[d])*v[1])throw Error('affine fit verification');}
    return x;
  }
  let constTerm=rat(0n),coeff=Array.from({length:keep},()=>rat(0n)),calls=0,feasiblePatterns=0,failed=[],fits=new Map(),menus=new Map();
  function table(es,cut=es.length){
    const rows=[];for(let mask=0;mask<(1<<es.length);mask++){
      calls++;let F=[],ban=new Set(),xs=[],n0=0,n1=0;
      for(let j=0;j<es.length;j++){let v=(mask>>j)&1;xs.push(v);if(v){F.push(es[j]);if(j<cut)n0++;else n1++;}else ban.add(es[j]);}
      const M=find(F,ban);if(M){feasiblePatterns++;rows.push([1,...xs,(n0%2)+(n1%2)]);}
    }return rows;
  }
  for(let c=0;c<C;c++){
    const es=U[c],T=table(es);menus.set(c,T);
    const ft=fit(T,es.length+1);
    if(!ft){
      failed.push(c);
      // Exact midpoint certificate of zero singleton uniform affine minorant.
      const odd=T.filter(r=>r.at(-1)===1),even=T.filter(r=>r.at(-1)===0);let ok=false;
      for(let a of odd)for(let b of odd)for(let x of even)for(let y of even)if(a.slice(1,-1).every((v,i)=>v+b[i+1]===x[i+1]+y[i+1]))ok=true;
      if(!ok)throw Error('no t=0 midpoint');continue;
    }fits.set(c,{es,ft});
  }
  if(failed.length!==2*raw.q)throw Error('failed count');
  const pairEdges=[];
  for(let i=0;i<failed.length;i++)for(let j=i+1;j<failed.length;j++){
    let c=failed[i],d=failed[j],es=[...U[c],...U[d]],T=table(es,U[c].length),ft=fit(T,es.length+1);
    if(ft){
      if(!T.some(r=>r.at(-1)===2))throw Error('preferred pair no both odd');
      pairEdges.push({c,d,es,ft,T});
    }
  }
  // Actual discovered pair-fit graph should be q disjoint edges. This certifies gain optimum C without blossom.
  if(pairEdges.length!==raw.q||new Set(pairEdges.flatMap(e=>[e.c,e.d])).size!==failed.length)throw Error('preferred pair graph');
  for(let {es,ft} of [...fits.values(),...pairEdges]){constTerm=add(constTerm,ft[0]);for(let i=0;i<es.length;i++)coeff[es[i]]=ft[i+1];}
  if(fits.size+2*pairEdges.length!==C)throw Error('cover');
  let scale=constTerm[1];for(let x of coeff)scale=scale/gcd(scale,x[1])*x[1];
  const w=coeff.map(x=>Number(x[0]*(scale/x[1]))),scaledConst=Number(constTerm[0]*(scale/constTerm[1]));
  if(!w.every(Number.isSafeInteger)||!Number.isSafeInteger(scaledConst))throw Error('unsafe scale');
  const mx=Math.max(...w),mn=Math.min(...w),big=(C+1)*(mx-mn+1)+1,mat=Array.from({length:C},()=>new Float64Array(C).fill(big)),eid=Array.from({length:C},()=>new Int32Array(C).fill(-1));
  for(let e=0;e<keep;e++){let [l,r]=triples[e];if(eid[l][r]>=0)throw Error('parallel');mat[l][r]=mx-w[e];eid[l][r]=e;}
  const u=new Float64Array(C+1),v=new Float64Array(C+1),p=new Int32Array(C+1),way=new Int32Array(C+1);
  for(let i=1;i<=C;i++){
    p[0]=i;let j0=0,minv=new Float64Array(C+1).fill(Infinity),used=new Uint8Array(C+1);
    do{used[j0]=1;let i0=p[j0],delta=Infinity,j1=0;for(let j=1;j<=C;j++)if(!used[j]){let cur=mat[i0-1][j-1]-u[i0]-v[j];if(cur<minv[j]){minv[j]=cur;way[j]=j0;}if(minv[j]<delta){delta=minv[j];j1=j;}}
      for(let j=0;j<=C;j++)if(used[j]){u[p[j]]+=delta;v[j]-=delta;}else minv[j]-=delta;j0=j1;}while(p[j0]!==0);
    do{let j1=way[j0];p[j0]=p[j1];j0=j1;}while(j0);
  }
  let M=[],cost=0;for(let j=1;j<=C;j++){let i=p[j],e=eid[i-1][j-1];if(e<0||u[i]+v[j]!==mat[i-1][j-1])throw Error('weighted PM');M.push(e);cost+=mat[i-1][j-1];}
  for(let i=1;i<=C;i++)for(let j=1;j<=C;j++)if(u[i]+v[j]>mat[i-1][j-1])throw Error('dual');
  if(cost!==[...u.slice(1),...v.slice(1)].reduce((a,b)=>a+b,0))throw Error('duality');
  const cnt=new Uint8Array(N);for(let e of M)for(let c=0;c<3;c++)cnt[c*C+triples[e][c]]++;
  const score=scaledConst+M.reduce((a,e)=>a+w[e],0),odd=[...cnt.slice(2*C)].filter(x=>x&1).length,D=Array.from(cnt).filter(x=>(x&1)===0).length;
  if(score!==Number(scale)*odd||odd!==C||D||cnt.some(x=>x!==1))throw Error('actual optimized rainbow');
  // Actual graph-mode parser: trace main/local odd chains; degree-one forced components remain.
  const H=Array.from({length:2*C},()=>[]);for(let e=0;e<keep;e++){let [l,r]=triples[e];H[l].push(e);H[C+r].push(e);}
  const other=(v,e)=>v<C?C+triples[e][1]:triples[e][0],L=Array.from({length:C},(_,i)=>i).filter(i=>H[i].length===3),R=Array.from({length:C},(_,i)=>C+i).filter(i=>H[i].length===3);
  if(L.length!==m||R.length!==m)throw Error('hub count');
  const chains=[],groups=[],seen=new Set();
  for(let l of L){let ps=[];for(let e0 of H[l]){let e=e0,v=l,es=[];while(true){if(seen.has(e))throw Error('path repeat');seen.add(e);es.push(e);let w=other(v,e);if(H[w].length===3){if(!R.includes(w))throw Error('terminal');ps.push({u:l,v:w,es});break;}if(H[w].length!==2)throw Error('path');e=H[w].find(f=>f!==e);v=w;}}
    ps.sort((a,b)=>a.es.length-b.es.length);if(ps.map(p=>p.es.length).join(',')!=='1,5,17'||ps[0].v!==ps[2].v)throw Error('path types');
    groups.push({u:l,short:ps[0],main:ps[1],long:ps[2]});chains.push(...ps);}
  const fixed=Array.from({length:keep},(_,i)=>i).filter(e=>!seen.has(e));
  if(fixed.length!==2*raw.q||fixed.some(e=>H[triples[e][0]].length!==1||H[C+triples[e][1]].length!==1))throw Error('forced components');
  const loc=new Map(groups.map(g=>[g.short.v,g.u])),mmap=new Map(groups.map(g=>[g.u,g.main.v]));let a=L[0],ss=new Set();while(!ss.has(a)){ss.add(a);a=loc.get(mmap.get(a));}
  if(a!==L[0]||ss.size!==m||loc.size!==m||new Set(mmap.values()).size!==m)throw Error('main cycle');
  const parity=es=>es.reduce((a,e)=>a^(1n<<BigInt(triples[e][2])),0n),wt=x=>{let n=0;for(;x;x&=x-1n)n++;return n;};
  for(let i=0;i<chains.length;i++){let p=chains[i];p.id=i;p.yes=p.es.filter((_,j)=>!(j&1));p.no=p.es.filter((_,j)=>j&1);p.delta=parity(p.yes)^parity(p.no);}
  const base=chains.reduce((p,c)=>p^parity(c.no),parity(fixed)),r0=groups.reduce((p,g)=>p^g.short.delta,base),gm=groups.reduce((p,g)=>p^g.main.delta,base);
  if(wt(r0)!==C-2*raw.q||wt(gm)!==C)throw Error('reference/main parity');
  const B=new Map();for(let d of [...groups.map(g=>g.short.delta^g.long.delta),gm^r0]){
    while(d){let i=d.toString(2).length-1;if(B.has(i))d^=B.get(i);else{B.set(i,d);break;}}
  }if(B.size!==m+1)throw Error('support rank');
  const costOf=es=>es.reduce((a,e)=>a+w[e],0);
  let localBest=scaledConst+costOf(fixed),mainBest=localBest;
  for(let g of groups){const a=[...g.short.yes,...g.long.no,...g.main.no],b=[...g.short.no,...g.long.yes,...g.main.no],c=[...g.short.no,...g.long.no,...g.main.yes];localBest+=Math.max(costOf(a),costOf(b));mainBest+=costOf(c);}
  if(localBest!==Number(scale)*(C-2*raw.q)||mainBest!==Number(scale)*C)throw Error('mode objective');
  return {m,q:raw.q,C,N,keep,swaps:raw.swaps,calls,feasiblePatterns,failed:failed.length,pairFits:pairEdges.length,unitLowerBefore:C-2*raw.q,unitLowerAfter:C,support:(2n**BigInt(m)+1n).toString(),rank:B.size,localBest:localBest/Number(scale),mainBest:mainBest/Number(scale),maxOdd:odd,dualChecked:true,physicalW:M.length,D,allRowsOne:cnt.every(x=>x===1)};
}
for(let m of [8,16,32])text(verify(build(m)));