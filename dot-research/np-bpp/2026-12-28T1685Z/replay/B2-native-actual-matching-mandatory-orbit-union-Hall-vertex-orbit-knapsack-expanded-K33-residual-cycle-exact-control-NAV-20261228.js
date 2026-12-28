// Fixed analytic controls of actual symmetry-preserving forced matching faces.
// No external stock, no high-girth lift, no generic GI implementation.
function make(m, defect=false) {
  let triples=[],groups=[],C=0;
  function gadget(k) {
    const off=C, n=k+2*k*k;C+=n;
    for(let i=0;i<k;i++)for(let j=0;j<k;j++){
      const a=off+k+2*(k*i+j),b=a,c=a+1,d=c,p=a,q=c,col=off+(i+j)%k;
      triples.push([off+i,a,p],[b,a,q],[b,c,col],[d,c,p],[d,off+j,q]);
    }
    groups.push({off,k});
  }
  for(let i=0;i<m;i++)gadget(3);if(defect)gadget(2);
  const keep=triples.length;
  for(let i=0;i+1<groups.length;i++){
    const g=groups[i],f=groups[i+1];
    triples.push([g.off+g.k,f.off+f.k,g.off+g.k]);
  }
  const old=triples.length,pair=(u,v,a,b)=>u+','+v+':'+a+','+b;
  function stats(k=triples.length) {
    let deg=Array.from({length:3},()=>new Int32Array(C)),pairs=new Map();
    for(let i=0;i<k;i++){
      let e=triples[i];for(let u=0;u<3;u++)deg[u][e[u]]++;
      for(let u=0;u<3;u++)for(let v=u+1;v<3;v++){
        let k=pair(u,v,e[u],e[v]);pairs.set(k,(pairs.get(k)||0)+1);
      }
    }
    return {deg,pairs};
  }
  let st=stats();
  if(st.deg.flatMap(a=>Array.from(a)).some(x=>x>3)||[...st.pairs.values()].some(x=>x!==1))throw Error('improper partial');
  const slots=st.deg.map(a=>Array.from(a).flatMap((v,i)=>Array(3-v).fill(i)));
  const M=slots[0].length;if(M<=36||slots.some(a=>a.length!==M))throw Error('deficit');
  for(let i=0;i<M;i++)triples.push(slots.map(a=>a[i]));
  let swaps=0;
  function has(u,v,a,b,pairs){return u<v?pairs.has(pair(u,v,a,b)):pairs.has(pair(v,u,b,a));}
  for(;;){
    const s=stats();let clash=null;
    outer:for(let i=old;i<triples.length;i++){
      const e=triples[i];
      for(let u=0;u<3;u++)for(let v=u+1;v<3;v++)if(s.pairs.get(pair(u,v,e[u],e[v]))>1){clash=[i,v];break outer;}
    }
    if(!clash)break;
    const [i,v]=clash,e=triples[i];let j=-1;
    outer:for(let k=old;k<triples.length;k++){
      let f=triples[k];if(k===i)continue;
      for(let u=0;u<3;u++)if(u!==v&&(has(u,v,e[u],f[v],s.pairs)||has(u,v,f[u],e[v],s.pairs)))continue outer;
      j=k;break;
    }
    if(j<0)throw Error('swap donor');
    [triples[i][v],triples[j][v]]=[triples[j][v],triples[i][v]];
    if(++swaps>10*M)throw Error('swap cap');
  }
  st=stats();const N=3*C;
  if(triples.length!==N||st.deg.flatMap(a=>Array.from(a)).some(x=>x!==3)||[...st.pairs.values()].some(x=>x!==1))throw Error('degree/proper');
  const adj=Array.from({length:2*N},()=>[]);
  for(let i=0;i<N;i++)for(let c=0;c<3;c++){const r=c*C+triples[i][c];adj[r].push(N+i);adj[N+i].push(r);}
  const Q=[0],seen=new Set(Q);for(let j=0;j<Q.length;j++)for(let x of adj[Q[j]])if(!seen.has(x)){seen.add(x);Q.push(x);}
  if(seen.size!==2*N)throw Error('native disconnected');
  // Fixed independent permutations of all actual row IDs and separate edge-order scrambling.
  let sd=0x735a8a3b;const rand=()=>{sd^=sd<<13;sd^=sd>>>17;sd^=sd<<5;return sd>>>0;};
  function shuffle(a){for(let i=a.length-1;i>0;i--){let j=rand()%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
  const perms=Array.from({length:3},()=>shuffle(Array.from({length:C},(_,i)=>i)));
  const perm=triples.map(e=>e.map((x,i)=>perms[i][x]));
  return {m,defect,C,N,keep,swaps,M,triples:[...shuffle(perm.slice(0,keep)),...shuffle(perm.slice(keep))]};
}
const perms3=a=>a.length<=1?[a]:a.flatMap((x,i)=>perms3(a.filter((_,j)=>j!==i)).map(p=>[x,...p]));
function replay(raw) {
  const {C,N,keep,triples}=raw;
  const A=Array.from({length:2*C},()=>[]),U=Array.from({length:C},()=>[]);
  for(let e=0;e<keep;e++){let [l,r,c]=triples[e];A[l].push(e);A[C+r].push(e);U[c].push(e);}
  const other=(v,e)=>v<C?C+triples[e][1]:triples[e][0];
  const comps=[],seen=new Set();
  for(let v=0;v<2*C;v++)if(!seen.has(v)){
    const Q=[v];seen.add(v);for(let j=0;j<Q.length;j++)for(let e of A[Q[j]]){let w=other(Q[j],e);if(!seen.has(w)){seen.add(w);Q.push(w);}}
    comps.push(Q);
  }
  const parity=es=>es.reduce((a,e)=>a^(1n<<BigInt(triples[e][2])),0n);
  const weight=x=>{let n=0;for(;x;x&=x-1n)n++;return n;};
  function enumerate(Q,forced=-1,banned=new Set()){
    const L=Q.filter(x=>x<C).sort((a,b)=>a-b),used=new Uint8Array(C),sel=[],ans=[];
    function feasible(k){
      const mat=new Int32Array(C).fill(-1);
      function aug(u,mark){
        for(let ei of A[u]){
          if(banned.has(ei)||(forced>=0&&triples[forced][0]===u&&ei!==forced))continue;
          let v=triples[ei][1];if(used[v]||mark[v])continue;mark[v]=1;
          if(mat[v]<0||aug(mat[v],mark)){mat[v]=u;return true;}
        }return false;
      }
      for(let j=k;j<L.length;j++)if(!aug(L[j],new Uint8Array(C)))return false;return true;
    }
    function rec(k){
      if(k===L.length){ans.push([...sel]);return;}
      for(let ei of A[L[k]]){
        if(banned.has(ei)||(forced>=0&&triples[forced][0]===L[k]&&ei!==forced))continue;
        let v=triples[ei][1];if(used[v])continue;used[v]=1;sel.push(ei);
        if(feasible(k+1))rec(k+1);sel.pop();used[v]=0;
      }
    }
    if(feasible(0))rec(0);return ans;
  }
  const objective=xs=>[...new Set(xs.map(x=>weight(parity(x))))].sort((a,b)=>a-b).join(',');
  let prePM=1n,preS=1n,postPM=1n,postS=1n,exactPM=1n,preRank=0,orbitChecks=0,stabilizerChecks=0,forcedCount=0;
  let exact=[],near=[],componentRecords=[];
  for(let Q of comps){
    const before=enumerate(Q),beS=new Set(before.map(parity));if(!before.length)throw Error('impossible face');
    prePM*=BigInt(before.length);preS*=BigInt(beS.size);
    // Rank of parity differences in this actual component.
    const z0=parity(before[0]),basis=new Map();
    for(let z of beS){
      let x=z^z0;while(x){let i=x.toString(2).length-1;if(!basis.has(i)){basis.set(i,x);break;}x^=basis.get(i);}
    }
    preRank+=basis.size;
    const L=Q.filter(v=>v<C&&A[v].length===3).sort((a,b)=>a-b),R=Q.filter(v=>v>=C&&A[v].length===3).sort((a,b)=>a-b);
    if(!L.length&&!R.length){ // optional degree-two defective component: exact source structure NOT used.
      const best=before.reduce((a,b)=>weight(parity(a))>=weight(parity(b))?a:b);
      near.push(...best);postPM*=BigInt(before.length);postS*=BigInt(beS.size);
      const colors=new Set(Q.filter(v=>v<C).flatMap(v=>A[v].map(e=>triples[e][2])));
      const target=Array.from(colors).reduce((x,c)=>x|(1n<<BigInt(c)),0n);
      const ys=before.filter(x=>parity(x)===target);exactPM*=BigInt(ys.length);if(ys.length)exact.push(...ys[0]);
      componentRecords.push({before:before.length,preS:beS.size,deg2:true,objective:objective(before),exact:ys.length});continue;
    }
    if(L.length!==3||R.length!==3)throw Error('unexpected roots');
    // Trace actual degree-two chains from discovered L roots to R roots, no original gadget labels.
    const paths=new Map(),allEdges=new Set();
    for(let u of L)for(let e0 of A[u]){
      let v=u,e=e0,es=[],vs=[u];
      for(;;){
        if(es.includes(e))throw Error('chain loop');es.push(e);allEdges.add(e);
        let w=other(v,e);vs.push(w);
        if(A[w].length===3){if(!R.includes(w))throw Error('wrong terminal');break;}
        if(A[w].length!==2)throw Error('bad chain degree');
        e=A[w].find(f=>f!==e);v=w;
      }
      if(es.length!==5)throw Error('wrong path');let key=u+','+vs.at(-1);if(paths.has(key))throw Error('parallel macro path');
      paths.set(key,{es,vs});
    }
    if(paths.size!==9||allEdges.size!==45)throw Error('path count');
    // All shore-preserving allowed graph automorphisms arise from these root permutations.
    // Extend uniquely along each path, infer and verify permutation of ACTUAL color IDs.
    const aut=[];
    for(let lp of perms3(L))for(let rp of perms3(R)){
      let edgeMap=new Map(),vMap=new Map(),colMap=new Map(),invCol=new Map(),ok=true;
      for(let i=0;i<3;i++)for(let j=0;j<3;j++){
        let a=paths.get(L[i]+','+R[j]),b=paths.get(lp[i]+','+rp[j]);
        for(let k=0;k<6;k++){if(vMap.has(a.vs[k])&&vMap.get(a.vs[k])!==b.vs[k])ok=false;vMap.set(a.vs[k],b.vs[k]);}
        for(let k=0;k<5;k++){
          let e=a.es[k],f=b.es[k],c=triples[e][2],d=triples[f][2];edgeMap.set(e,f);
          if((colMap.has(c)&&colMap.get(c)!==d)||(invCol.has(d)&&invCol.get(d)!==c))ok=false;
          colMap.set(c,d);invCol.set(d,c);
        }
      }
      if(ok&&edgeMap.size===45&&new Set(edgeMap.values()).size===45&&colMap.size===21&&invCol.size===21)aut.push({edgeMap,vMap,colMap});
    }
    // Choose a degree-three actual color, then any incident actual midpoint material.
    const colors=[...new Set([...allEdges].map(e=>triples[e][2]))],c=colors.filter(c=>U[c].length===3).sort((a,b)=>a-b)[0];
    const e=U[c].sort((a,b)=>a-b)[0],O=new Set(aut.map(g=>g.edgeMap.get(e)));
    if(O.size!==9||enumerate(Q,-1,O).length)throw Error('mandatory orbit failed');
    const Oc=new Set(aut.filter(g=>g.colMap.get(c)===c).map(g=>g.edgeMap.get(e)));
    if(Oc.size!==3||[...Oc].some(f=>triples[f][2]!==c))throw Error('color stabilizer orbit');
    orbitChecks+=O.size;stabilizerChecks+=Oc.size;forcedCount++;
    // Force arbitrary actual representative from orbit (not a target-guided choice).
    const force=[...O].sort((a,b)=>a-b)[0],after=enumerate(Q,force);
    if(after.length!==2||objective(after)!==objective(before))throw Error('objective preservation failed');
    // Mandatory ORBIT BUNDLE after selecting common edges of the two actual completions.
    const common=new Set(after[0].filter(e=>after[1].includes(e))),gone=new Set();
    for(let e of common){gone.add(triples[e][0]);gone.add(C+triples[e][1]);}
    const resL=Q.filter(v=>v<C&&!gone.has(v)),resR=Q.filter(v=>v>=C&&!gone.has(v));
    const resE=[...allEdges].filter(e=>!gone.has(triples[e][0])&&!gone.has(C+triples[e][1]));
    if(resL.length!==10||resR.length!==10||resE.length!==20)throw Error('residual size');
    if([...resL,...resR].some(v=>A[v].filter(e=>resE.includes(e)).length!==2))throw Error('residual degree');
    let seenRes=new Set([resL[0]]),qr=[resL[0]];for(let i=0;i<qr.length;i++)for(let e of A[qr[i]])if(resE.includes(e)){let v=other(qr[i],e);if(!seenRes.has(v)){seenRes.add(v);qr.push(v);}}
    if(qr.length!==20)throw Error('residual not connected');
    const group=aut.filter(g=>[...common].every(e=>common.has(g.edgeMap.get(e))));
    if(!group.length)throw Error('stabilizer empty');
    function orbits(ids,key){
      let left=new Set(ids),ans=[];
      while(left.size){
        let x=left.values().next().value,O=[...new Set(group.map(g=>g[key].get(x)))];
        if(O.some(y=>!left.has(y)))throw Error('invalid orbit');
        for(let y of O)left.delete(y);ans.push(O);
      }
      return ans;
    }
    const LO=orbits(resL,'vMap'),RO=orbits(resR,'vMap'),EO=orbits(resE,'edgeMap');
    const leftid=new Map(LO.flatMap((o,i)=>o.map(x=>[x,i]))),rightid=new Map(RO.flatMap((o,i)=>o.map(x=>[x,i])));
    const endpoints=EO.map(O=>{let a=leftid.get(triples[O[0]][0]),b=rightid.get(C+triples[O[0]][1]);if(O.some(e=>leftid.get(triples[e][0])!==a||rightid.get(C+triples[e][1])!==b))throw Error('edge orbit endpoints');return[a,b];});
    const mode=EO.map(O=>{let a=after[0].includes(O[0])?0:1;if(O.some(e=>!after[a].includes(e)||after[1-a].includes(e)))throw Error('orbit mixes objective modes');return a;});
    function nu(ban){
      const M=new Map();
      function aug(u,seen){
        for(let e of A[u]){
          if(!resE.includes(e)||ban.has(e))continue;let v=C+triples[e][1];
          if(seen.has(v))continue;seen.add(v);if(!M.has(v)||aug(M.get(v),seen)){M.set(v,u);return true;}
        }return false;
      }
      let n=0;for(let u of resL)if(aug(u,new Set()))n++;return n;
    }
    if(nu(new Set())!==10||EO.some(O=>nu(new Set(O))!==10))throw Error('single orbit mandatory contradiction');
    function minBundle(cost){
      let best=null;
      for(let mask=1;mask<(1<<LO.length);mask++){
        let a=LO.reduce((s,o,i)=>s+(((mask>>i)&1)?o.length:0),0),cap=a-1;if(cap<0)continue;
        const w=RO.map((_,j)=>endpoints.reduce((s,[i,jj],k)=>s+((jj===j&&((mask>>i)&1))?cost[k]:0),0)),tot=w.reduce((a,b)=>a+b,0);
        const dp=Array(cap+1).fill(null);dp[0]={v:0,J:0};
        for(let j=0;j<RO.length;j++)for(let c=cap;c>=RO[j].length;c--){
          const p=dp[c-RO[j].length];if(!p)continue;
          if(!dp[c]||dp[c].v<p.v+w[j])dp[c]={v:p.v+w[j],J:p.J|(1<<j)};
        }
        let x=dp.filter(Boolean).reduce((a,b)=>a.v>=b.v?a:b);
        const value=tot-x.v;
        if(!best||value<best.value){const D=endpoints.map(([i,j],k)=>(((mask>>i)&1)&&!((x.J>>j)&1))?k:-1).filter(k=>k>=0);best={value,D};}
      }
      if(!best)throw Error('no bundle');
      let ban=new Set(best.D.flatMap(k=>EO[k]));
      if(nu(ban)>=10||best.D.reduce((s,k)=>s+cost[k],0)!==best.value)throw Error('bundle verification');
      return {...best,nu:nu(ban)};
    }
    const unit=minBundle(EO.map(()=>1)),cost=EO.map(O=>1+Math.min(...O)%11),weighted=minBundle(cost);
    let expect=0;for(let a of [0,1])expect+=Math.min(...cost.filter((x,i)=>mode[i]===a));
    if(unit.value!==2||weighted.value!==expect||unit.nu>=10||weighted.nu>=10)throw Error('minimum bundle mismatch '+JSON.stringify({unit,weighted,expect}));
    const bundle={group:group.length,Lorbits:LO.length,Rorbits:RO.length,Eorbits:EO.length,unit:unit.value,weighted:weighted.value,minModeSum:expect,removedOrbits:weighted.D.length,nu:weighted.nu};

    const afS=new Set(after.map(parity));postPM*=BigInt(after.length);postS*=BigInt(afS.size);
    const best=after.reduce((a,b)=>weight(parity(a))>=weight(parity(b))?a:b);near.push(...best);
    // Exact target-only restriction: the other material edges of the force's actual color are forbidden.
    const fc=triples[force][2],ban=new Set(U[fc].filter(f=>f!==force)),ys=enumerate(Q,force,ban);
    if(ys.length!==1||weight(parity(ys[0]))!==21)throw Error('unique exact component failed');
    exactPM*=BigInt(ys.length);exact.push(...ys[0]);
    componentRecords.push({before:before.length,preS:beS.size,aut:aut.length,orbit:O.size,stabilizer:Oc.size,after:after.length,afterS:afS.size,objective:objective(before),exact:ys.length,bundle});
  }
  function physical(es,pack=false){
    if(pack){const cur=parity(es),seen=new Set();es=es.filter(e=>{let c=triples[e][2];if(!((cur>>BigInt(c))&1n)||seen.has(c))return false;seen.add(c);return true;});}
    const q=new Int32Array(N);for(let e of es)for(let c=0;c<3;c++)q[c*C+triples[e][c]]++;
    return {W:es.length,D:Array.from(q).filter(v=>(v&1)===0).length,counts01:q.every(v=>v<=1),allOne:q.every(v=>v===1)};
  }
  const nearResult=physical(near,true),exactResult=exactPM?physical(exact):null;
  if(!nearResult.counts01||nearResult.D!==(raw.defect?6:0)||(!raw.defect&&(!exactResult?.allOne||exactResult.D)))throw Error('physical output');
  return {m:raw.m,defect:raw.defect,N,C,keep,swaps:raw.swaps,M:raw.M,comps:comps.length,prePM:prePM.toString(),preSupport:preS.toString(),preRank,
     forcedCount,orbitChecks,stabilizerChecks,postPM:postPM.toString(),postSupport:postS.toString(),exactPM:exactPM.toString(),nearResult,exactResult,
     bundleSummary:componentRecords.filter(x=>x.bundle).map(x=>x.bundle),firstComponent:componentRecords.find(x=>!x.deg2),defectComponent:componentRecords.find(x=>x.deg2)};
}
for(let m of [3,6,12])text(replay(make(m)));
text(replay(make(3,true)));
// Fixed abstract unequal-shore and nonperfect-size invariant graph controls.
// No source stock; exhaustive orbit deletions compared with exact Hall/knapsack formula.
function abstract(nL,nR,Lperm,Rperm,base,costSeed) {
  const E=[],EO=[];
  for(const [u,v] of base){
    if(E.some(e=>e[0]===u&&e[1]===v))continue;
    const O=[[u,v]],w=[Lperm[u],Rperm[v]];
    if(w[0]!==u||w[1]!==v)O.push(w);
    if(O.some(e=>E.some(f=>f[0]===e[0]&&f[1]===e[1])))throw Error('orbit clash');
    EO.push(O.map(e=>{E.push(e);return E.length-1;}));
  }
  function vorb(n,p){let seen=new Set(),out=[];for(let i=0;i<n;i++)if(!seen.has(i)){let o=[...new Set([i,p[i]])];for(let v of o)seen.add(v);out.push(o);}return out;}
  const LO=vorb(nL,Lperm),RO=vorb(nR,Rperm),li=new Map(LO.flatMap((o,i)=>o.map(v=>[v,i]))),ri=new Map(RO.flatMap((o,i)=>o.map(v=>[v,i])));
  const ep=EO.map(O=>[li.get(E[O[0]][0]),ri.get(E[O[0]][1])]),cost=EO.map((_,i)=>(i*costSeed+3)%9);
  function nu(mask){
    const ban=new Set(EO.flatMap((O,i)=>((mask>>i)&1)?O:[])),mat=new Map();
    function aug(u,seen){
      for(let e=0;e<E.length;e++)if(!ban.has(e)&&E[e][0]===u){let v=E[e][1];if(seen.has(v))continue;seen.add(v);if(!mat.has(v)||aug(mat.get(v),seen)){mat.set(v,u);return true;}}
      return false;
    }
    let s=0;for(let u=0;u<nL;u++)if(aug(u,new Set()))s++;return s;
  }
  function formula(s,A,B,end,nA){
    if(s===0)return null;
    let ans=Infinity;
    for(let I=0;I<(1<<A.length);I++){
      const cap=Math.min(B.reduce((s,b)=>s+b.length,0),A.reduce((s,a,i)=>s+(((I>>i)&1)?a.length:0),0)-(nA-s)-1);if(cap<0)continue;
      const w=B.map((_,j)=>end.reduce((s,[i,k],e)=>s+(k===j&&((I>>i)&1)?cost[e]:0),0)),total=w.reduce((a,b)=>a+b,0);
      const dp=new Array(cap+1).fill(-Infinity);dp[0]=0;
      for(let j=0;j<B.length;j++)for(let k=cap;k>=B[j].length;k--)dp[k]=Math.max(dp[k],dp[k-B[j].length]+w[j]);
      ans=Math.min(ans,total-Math.max(...dp));
    }
    return Number.isFinite(ans)?ans:null;
  }
  const out=[];
  for(let s=0;s<=Math.min(nL,nR)+1;s++){
    let best=Infinity;
    for(let mask=0;mask<(1<<EO.length);mask++)if(nu(mask)<s){let v=cost.reduce((a,c,i)=>a+(((mask>>i)&1)?c:0),0);best=Math.min(best,v);}
    if(!Number.isFinite(best))best=null;
    let a=formula(s,LO,RO,ep,nL),b=formula(s,RO,LO,ep.map(([i,j])=>[j,i]),nR);
    if(a!==best||b!==best)throw Error('abstract Hall formula disagreement '+JSON.stringify({s,best,a,b}));
    out.push({s,minCost:best});
  }
  text({abstract:{nL,nR,edgeOrbits:EO.length,Lorbits:LO.length,Rorbits:RO.length,nu:nu(0),out}});
}
abstract(4,4,[1,0,3,2],[1,0,3,2],[[0,0],[0,1],[0,2],[2,0],[2,2],[2,3]],5);
abstract(3,4,[1,0,2],[1,0,3,2],[[0,0],[0,2],[2,0],[2,2]],4);
