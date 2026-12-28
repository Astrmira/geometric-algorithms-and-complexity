// Fixed analytic native main/local-cycle carrier for far-support core acquisition.
// No external stock, no high-girth lift. Independent relabelled odd-chain parser.
function build(m){
  const k=Math.floor(m/4), main=[],f=[],g=[],h=[],macro=[];let n=3*m;
  for(let i=0;i<m;i++){const e={u:i,v:(i+1)%m};main.push(e);macro.push(e);}
  for(let i=0;i<m;i++){
    let a=m+2*i,b=a+1;
    f.push({u:i,v:a});g.push({u:a,v:b});h.push({u:b,v:i});macro.push(f[i],g[i],h[i]);
  }
  for(let e of macro){e.a=n++;e.b=n++;}
  const C=n;if(C!==11*m)throw Error('vertex count');
  const triples=[];
  for(let i=0;i<C;i++)triples.push([i,i,i]);
  for(let e of macro){
    let col=e.v;
    if(main.includes(e))col=f[e.v].a;
    else if(f.indexOf(e)>=0&&f.indexOf(e)<k)col=g[f.indexOf(e)].b;
    triples.push([e.u,e.a,e.b],[e.a,e.b,col],[e.b,e.v,e.a]);
  }
  const keep=triples.length,old=keep;
  if(keep!==23*m)throw Error('retained count');
  const pair=(u,v,a,b)=>u+','+v+':'+a+','+b;
  function stats(){
    const deg=Array.from({length:3},()=>new Int32Array(C)),pairs=new Map();
    for(let e of triples){for(let u=0;u<3;u++)deg[u][e[u]]++;for(let u=0;u<3;u++)for(let v=u+1;v<3;v++){let z=pair(u,v,e[u],e[v]);pairs.set(z,(pairs.get(z)||0)+1);}}
    return {deg,pairs};
  }
  let st=stats();
  if(st.deg.flatMap(a=>Array.from(a)).some(x=>x>3)||[...st.pairs.values()].some(x=>x!==1))throw Error('improper partial');
  const slots=st.deg.map(a=>Array.from(a).flatMap((v,i)=>Array(3-v).fill(i))),M=slots[0].length;
  if(M!==10*m||M<=36||slots.some(a=>a.length!==M))throw Error('deficit');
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
  return {m,k,C,N,keep,swaps,triples:[...shuffle(perm.slice(0,keep)),...shuffle(perm.slice(keep))]};
}
function check(z){
  const {C,N,triples,keep}=z;
  const A=Array.from({length:2*C},()=>[]);
  for(let e=0;e<keep;e++){let [l,r,c]=triples[e];A[l].push(e);A[C+r].push(e);}
  const other=(v,e)=>v<C?C+triples[e][1]:triples[e][0];
  const L=Array.from({length:C},(_,i)=>i).filter(i=>A[i].length===3),R=Array.from({length:C},(_,i)=>C+i).filter(i=>A[i].length===3);
  if(L.length!==R.length||!L.length)throw Error('hub count');
  const chains=[],groups=[],seen=new Set();
  for(let u of L){
    let ps=[];
    for(let e0 of A[u]){
      let e=e0,v=u,es=[];
      for(;;){
        if(seen.has(e))throw Error('reused chain');es.push(e);seen.add(e);
        let w=other(v,e);
        if(A[w].length===3){if(!R.includes(w))throw Error('bad terminal');ps.push({u,v:w,es});break;}
        if(A[w].length!==2)throw Error('bad degree');
        e=A[w].find(f=>f!==e);v=w;
      }
    }
    ps.sort((a,b)=>a.es.length-b.es.length);
    if(ps.map(p=>p.es.length).join(',')!=='1,5,17'||ps[0].v!==ps[2].v||ps[1].v===ps[0].v)throw Error('macro chain types');
    groups.push({u,local:[ps[0],ps[2]],main:ps[1]});chains.push(...ps);
  }
  if(seen.size!==keep)throw Error('lost retained edges');
  const loc=new Map(groups.map(g=>[g.local[0].v,g.u])),mainmap=new Map(groups.map(g=>[g.u,g.main.v]));
  if(loc.size!==groups.length||new Set(mainmap.values()).size!==groups.length)throw Error('macro bijections');
  let s=new Set(),u=L[0];
  while(!s.has(u)){s.add(u);u=loc.get(mainmap.get(u));}
  if(u!==L[0]||s.size!==L.length)throw Error('main not single cycle');
  const parity=es=>es.reduce((a,e)=>a^(1n<<BigInt(triples[e][2])),0n),weight=x=>{let n=0;for(;x;x&=x-1n)n++;return n;};
  const bits=x=>{let a=[];for(let i=0;i<C;i++)if((x>>BigInt(i))&1n)a.push(i);return a;};
  for(let i=0;i<chains.length;i++){let c=chains[i];c.id=i;c.yes=c.es.filter((e,j)=>!(j&1));c.no=c.es.filter((e,j)=>j&1);c.delta=parity(c.yes)^parity(c.no);}
  const base=chains.reduce((z,c)=>z^parity(c.no),0n);
  // Actual path-selected modes: local two parallel chain choices at each hub, or all main chains.
  let support=new Map([[base,[]]]);
  for(let g of groups){
    let next=new Map();
    for(let [z,sel] of support)for(let c of g.local)if(!next.has(z^c.delta))next.set(z^c.delta,[...sel,c.id]);
    support=next;
  }
  const localSupport=support.size,mainZ=groups.reduce((z,g)=>z^g.main.delta,base),mainSel=groups.map(g=>g.main.id);
  if(support.has(mainZ))throw Error('global collided with local');
  support.set(mainZ,mainSel);
  const match=sel=>{
    const S=new Set(sel),es=chains.flatMap(c=>S.has(c.id)?c.yes:c.no),deg=new Int32Array(2*C);
    for(let e of es){deg[triples[e][0]]++;deg[C+triples[e][1]]++;}
    if(es.length!==C||deg.some(x=>x!==1))throw Error('actual PM');
    return es;
  };
  for(let [p,sel] of support)if(parity(match(sel))!==p)throw Error('status parity backfill');
  const target=(1n<<BigInt(C))-1n,b=Math.floor(C/22),V=new Set(),K=Array.from({length:C},()=>new Set());
  let rankBasis=new Map(),maxLocal=0;
  for(let p of support.keys()){
    const x=bits(p^target);for(let i of x){V.add(i);for(let j of x)if(j!==i)K[i].add(j);}
    if(p!==mainZ)maxLocal=Math.max(maxLocal,x.length);
    let v=p^target;while(v){let i=v.toString(2).length-1;if(!rankBasis.has(i)){rankBasis.set(i,v);break;}v^=rankBasis.get(i);}
  }
  let core=new Set(V),peeled=0;
  while(true){const bad=[...core].filter(i=>[...K[i]].filter(j=>core.has(j)).length<b);if(!bad.length)break;for(let i of bad){core.delete(i);peeled++;}}
  // Exact-core-pin support and q=0 bucket purity logic replay using independently acquired support.
  const far=new Set();let calls=0,largestFiber=0;
  for(let c of core){
    const xs=[...support.keys()].filter(p=>!((p>>BigInt(c))&1n));calls++;
    if(xs.length){
      largestFiber=Math.max(largestFiber,xs.length);
      for(let i=0;i<C;i++){calls++;if(xs.some(p=>((p^xs[0])>>BigInt(i))&1n))throw Error('q0 core-pin impurity');}
    }
    for(let p of xs)if(weight(p^target)>b)far.add(p^target);
  }
  const trueFar=[...support.keys()].filter(p=>weight(p^target)>b).map(p=>p^target);
  if(far.size!==trueFar.length||trueFar.some(d=>!far.has(d)))throw Error('far list incomplete');
  // Deterministic conditional-expectation linear rows killing all acquired far differences.
  let rem=[...far],rows=[];
  while(rem.length){
    let row=0n;
    function twiceExpected(row,i){
      let val=0;for(let d of rem){if(d>>BigInt(i+1))val++;else if(!(weight(d&row)&1))val+=2;}
      return val;
    }
    for(let i=0;i<C;i++){let flip=row|(1n<<BigInt(i));if(twiceExpected(flip,i)<twiceExpected(row,i))row=flip;}
    const rest=rem.filter(d=>!(weight(row&d)&1));if(rest.length>Math.floor(rem.length/2))throw Error('CE did not half');
    rows.push(row);rem=rest;
  }
  const survivors=[...support.entries()].filter(([p])=>rows.every(row=>!(weight(row&(p^target))&1)));
  if(!survivors.length||survivors.some(([p])=>weight(p^target)>b))throw Error('far hash fail');
  // Choose a WORST (largest bad-count) surviving actual parity to test physical guarantee,
  // not the known rainbow/reference.
  const [ansP,ansSel]=survivors.reduce((a,b)=>weight(a[0]^target)>=weight(b[0]^target)?a:b);
  const es=match(ansSel),used=new Set(),pack=[];
  for(let e of es){let c=triples[e][2];if((ansP>>BigInt(c))&1n&&!used.has(c)){used.add(c);pack.push(e);}}
  const cnt=new Int32Array(N);for(let e of pack)for(let c=0;c<3;c++)cnt[c*C+triples[e][c]]++;
  const D=Array.from(cnt).filter(x=>(x&1)===0).length;
  if(D>3*b||D!==N-3*pack.length||cnt.some(x=>x>1))throw Error('actual near packing');
  return {m:z.m,k:z.k,C,N,keep,swaps:z.swaps,hubs:L.length,chains:chains.length,ordinaryPM:(2n**BigInt(L.length)+1n).toString(),
    localSupport,paritySupport:support.size,rank:rankBasis.size,b,maxLocal,globalBad:weight(mainZ^target),activeColors:V.size,peeled,core:core.size,largestFiber,calls,
    farCount:far.size,hashRows:rows.length,survivors:survivors.length,worstBad:weight(ansP^target),W:pack.length,D,allRowCounts01:cnt.every(x=>x<=1)};
}
for(let m of [8,16,32])text(check(build(m)));