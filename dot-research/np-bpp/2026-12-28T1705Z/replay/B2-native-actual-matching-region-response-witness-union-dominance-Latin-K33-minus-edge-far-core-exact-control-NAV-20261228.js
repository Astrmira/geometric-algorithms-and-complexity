// Fixed analytic native main/local-cycle carrier for far-support core acquisition.
// No external stock, no high-girth lift. Independent relabelled odd-chain parser.
function build(m){
  if(m%16)throw Error('m multiple16'); const k=m/16,q=m/8, main=[],f=[],g=[],h=[],macro=[];let n=3*m;
  for(let i=0;i<m;i++){const e={u:i,v:(i+1)%m};main.push(e);macro.push(e);}
  for(let i=0;i<m;i++){
    let a=m+2*i,b=a+1;
    f.push({u:i,v:a});g.push({u:a,v:b});h.push({u:b,v:i});macro.push(f[i],g[i],h[i]);
  }
  for(let e of macro){e.a=n++;e.b=n++;}
  const C0=n,C=C0+3*q;if(C0!==11*m)throw Error('vertex count');
  const triples=[];
  for(let i=0;i<C0;i++)if(i<k||i>=k+q)triples.push([i,i,i]);
  for(let e of macro){
    let col=e.v;
    if(main.includes(e))col=f[e.v].a;
    else if(f.indexOf(e)>=0&&f.indexOf(e)<k)col=g[f.indexOf(e)].b;
    triples.push([e.u,e.a,e.b],[e.a,e.b,col],[e.b,e.v,e.a]);
  }
  // Replace neutral-root diagonals by local K33-minus-edge Latin regions with two boundary edges.
  for(let j=0;j<q;j++){
    const i=k+j,off=C0+3*j;
    for(let a=0;a<3;a++)for(let b=0;b<3;b++)if(a||b)triples.push([off+a,off+b,off+(a+b)%3]);
    triples.push([i,off,i],[off,i,off]);
  }
  const keep=triples.length,old=keep;
  if(keep!==23*m+9*q)throw Error('retained count');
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
  return {m,k,q,C,N,keep,swaps,triples:[...shuffle(perm.slice(0,keep)),...shuffle(perm.slice(keep))]};
}
function replay(z){
  const {m,k,q,C,N,keep,triples}=z,A=Array.from({length:2*C},()=>[]),U=Array.from({length:C},()=>[]);
  for(let e=0;e<keep;e++){let [l,r,c]=triples[e];A[l].push(e);A[C+r].push(e);U[c].push(e);}
  const other=(v,e)=>v<C?C+triples[e][1]:triples[e][0],parity=es=>es.reduce((a,e)=>a^(1n<<BigInt(triples[e][2])),0n);
  const weight=x=>{let n=0;for(;x;x&=x-1n)n++;return n;},bits=x=>{let a=[];for(let i=0;i<C;i++)if((x>>BigInt(i))&1n)a.push(i);return a;};
  // Actual region recognition: two distinct degree-three L vertices with identical three R neighbors.
  const groups=new Map();
  for(let l=0;l<C;l++)if(A[l].length===3){let R=A[l].map(e=>other(l,e)).sort((a,b)=>a-b),key=R.join(',');if(!groups.has(key))groups.set(key,{R,L:[]});groups.get(key).L.push(l);}
  const regions=[],interiorAll=new Set(),regionAll=new Set(),forbid=new Set(),diags=[];
  function localPM(vertices,edges,ban=new Set()){
    let L=[...vertices].filter(v=>v<C).sort((a,b)=>a-b),R=[...vertices].filter(v=>v>=C);
    if(L.length!==R.length)return [];
    const used=new Set(),sel=[],out=[];
    function rec(i){
      if(i===L.length){out.push([...sel]);return;}
      for(let e of A[L[i]])if(edges.has(e)&&!ban.has(e)){
        const v=other(L[i],e);if(vertices.has(v)&&!used.has(v)){used.add(v);sel.push(e);rec(i+1);sel.pop();used.delete(v);}
      }
    }
    rec(0);return out;
  }
  function outsideFeasible(region,localV){
    const mat=new Map();
    function aug(u,seen){
      for(let e of A[u])if(!region.has(e)){let v=other(u,e);if(localV.has(v)||seen.has(v))continue;seen.add(v);if(!mat.has(v)||aug(mat.get(v),seen)){mat.set(v,u);return true;}}
      return false;
    }
    let nL=0,nR=0;for(let i=0;i<C;i++){if(!localV.has(i))nL++;if(!localV.has(C+i))nR++;}
    if(nL!==nR)return false;
    for(let i=0;i<C;i++)if(!localV.has(i)&&!aug(i,new Set()))return false;
    return true;
  }
  for(let {R,L} of groups.values())if(L.length===2){
    const third=R.map(r=>A[r].map(e=>other(r,e)).filter(l=>!L.includes(l)));
    if(third.some(xs=>xs.length!==1))continue;
    const t=third.map(xs=>xs[0]),l0=t.find(x=>t.filter(y=>y===x).length===2);
    if(l0===undefined||A[l0].length!==3)continue;
    const r0=R[t.findIndex(x=>x!==l0)],u=t.find(x=>x!==l0);
    const out=A[l0].map(e=>other(l0,e)).filter(r=>!R.includes(r));
    if(out.length!==1)continue;
    const v=out[0],I=new Set([...L,l0,...R]),V=new Set([...I,u,v]),E=new Set();
    for(let l of [...V].filter(v=>v<C))for(let e of A[l])if(V.has(other(l,e)))E.add(e);
    const boundary=[...V].filter(x=>A[x].some(e=>!E.has(e)));
    if(E.size!==10||boundary.length!==2||!boundary.includes(u)||!boundary.includes(v)||I.size!==6)continue;
    if([...E].filter(e=>I.has(triples[e][0])&&I.has(C+triples[e][1])).length!==8)continue;
    if([...I].some(x=>interiorAll.has(x))||[...E].some(e=>regionAll.has(e)))throw Error('overlap region');
    const colors=[...new Set([...E].map(e=>triples[e][2]))],privateC=colors.filter(c=>U[c].every(e=>E.has(e))),externalC=colors.filter(c=>!privateC.includes(c));
    if(privateC.length!==3||externalC.length!==1)throw Error('regional private/external count');
    const pm=privateC.reduce((a,c)=>a|(1n<<BigInt(c)),0n),em=externalC.reduce((a,c)=>a|(1n<<BigInt(c)),0n);
    const opts=[],witness=[],records=[];
    for(let mask=0;mask<4;mask++){
      let req=new Set(I);if(mask&1)req.add(u);if(mask&2)req.add(v);
      let xs=localPM(req,E);
      if(mask===1||mask===2){if(xs.length)throw Error('one boundary local possible');continue;}
      if(xs.length!==(mask===0?4:2)||!outsideFeasible(E,req))throw Error('local/outside factor');
      const S=new Set(xs.map(parity)),ex=new Set(xs.map(x=>parity(x)&em));
      if(ex.size!==1||weight([...ex][0])!==(mask===3?1:0)||S.size!==(mask===0?3:2))throw Error('local response table');
      const best=xs.reduce((a,b)=>weight(parity(a)&pm)>=weight(parity(b)&pm)?a:b);
      if(weight(parity(best)&pm)!==3)throw Error('private good missing');
      opts[mask]=xs;witness[mask]=[best];records.push({mask,PM:xs.length,support:S.size,privateMax:3});
    }
    const retained=new Set([...witness[0][0],...witness[3][0]]),ban=new Set([...E].filter(e=>!retained.has(e)));
    if(retained.size!==7||ban.size!==3)throw Error('region union count');
    for(let mask of [0,3]){
      let req=new Set(I);if(mask===3){req.add(u);req.add(v);}
      const xs=localPM(req,E,ban);if(xs.length!==1||parity(xs[0])!==parity(witness[mask][0]))throw Error('pruned status not unique');
    }
    // Verify retained region itself is a single actual odd chain length7 between old hubs.
    let w=u,es=[],seen=new Set();
    while(w!==v){let e=A[w].find(e=>retained.has(e)&&!seen.has(e));if(e===undefined)throw Error('union not chain');seen.add(e);es.push(e);w=other(w,e);if(es.length>7)throw Error('union loop');}
    if(es.length!==7||seen.size!==retained.size)throw Error('union length7');
    for(let x of I)interiorAll.add(x);for(let e of E)regionAll.add(e);for(let e of ban)forbid.add(e);
    regions.push({u,v,I,E,records});
    diags.push({u,v,tag:'diag',yes:[opts[3],witness[3]],no:[opts[0],witness[0]]});
  }
  if(regions.length!==q||forbid.size!==3*q)throw Error('region count');
  // Compress the verified local status PM families, then trace remaining actual degree-two chains.
  const LH=Array.from({length:C},(_,i)=>i).filter(i=>A[i].length===3&&!interiorAll.has(i)),
        RH=Array.from({length:C},(_,i)=>C+i).filter(i=>A[i].length===3&&!interiorAll.has(i));
  if(LH.length!==m||RH.length!==m)throw Error('old hubs');
  const seen=new Set(regionAll),logical=[...diags];
  for(let u of LH)for(let e0 of A[u])if(!regionAll.has(e0)){
    let v=u,e=e0,es=[];
    while(true){
      if(seen.has(e))throw Error('reused outside chain');seen.add(e);es.push(e);
      let w=other(v,e);
      if(A[w].length===3){
        if(!RH.includes(w)||es.length%2!==1)throw Error('outside terminal');
        const tag=es.length===1?'diag':es.length===17?'local':es.length===5?'main':null;if(!tag)throw Error('chain length');
        let yes=[es.filter((_,i)=>!(i&1))],no=[es.filter((_,i)=>i&1)];
        logical.push({u,v:w,tag,yes:[yes,yes],no:[no,no]});break;
      }
      if(A[w].length!==2||interiorAll.has(w))throw Error('outside chain interior');
      e=A[w].find(f=>f!==e);v=w;
    }
  }
  if(seen.size!==keep)throw Error('lost materials');
  const gs=[];
  for(let u of LH){const ps=logical.filter(p=>p.u===u),d=ps.find(p=>p.tag==='diag'),l=ps.find(p=>p.tag==='local'),r=ps.find(p=>p.tag==='main');
    if(ps.length!==3||!d||!l||!r||d.v!==l.v||d.v===r.v)throw Error('macro status graph');
    gs.push({u,diag:d,local:l,main:r});
  }
  const loc=new Map(gs.map(g=>[g.diag.v,g.u])),mn=new Map(gs.map(g=>[g.u,g.main.v]));let u=LH[0],ss=new Set();
  while(!ss.has(u)){ss.add(u);u=loc.get(mn.get(u));}
  if(u!==LH[0]||ss.size!==m||loc.size!==m||new Set(mn.values()).size!==m)throw Error('main cycle');
  function combine(a,b,c){let out=[];for(let x of a)for(let y of b)for(let z of c)out.push([...x,...y,...z]);return out;}
  function solve(st){
    let local=new Map([[0n,[]]]),main=new Map([[0n,[]]]),lc=1n,gc=1n;
    function fold(M,opts){let next=new Map();for(let [p,x] of M)for(let es of opts){let y=p^parity(es);if(!next.has(y))next.set(y,[...x,...es]);}return next;}
    for(let g of gs){
      const opts=[...combine(g.diag.yes[st],g.local.no[st],g.main.no[st]),...combine(g.diag.no[st],g.local.yes[st],g.main.no[st])],mo=combine(g.diag.no[st],g.local.no[st],g.main.yes[st]);
      lc*=BigInt(opts.length);gc*=BigInt(mo.length);local=fold(local,opts);main=fold(main,mo);
    }
    const S=new Map(local);for(let [p,x] of main){if(S.has(p))throw Error('main local overlap');S.set(p,x);}
    for(let [p,es] of S){
      const dg=new Uint8Array(2*C);
      for(let e of es){if(st&&forbid.has(e))throw Error('forbidden used');dg[triples[e][0]]++;dg[C+triples[e][1]]++;}
      if(es.length!==C||dg.some(x=>x!==1)||parity(es)!==p)throw Error('PM evidence');
    }
    return {local,main,S,lc,gc};
  }
  const before=solve(0),after=solve(1),target=(1n<<BigInt(C))-1n,b=Math.floor(C/22);
  function stats(s){
    const V=new Set(),K=Array.from({length:C},()=>new Set()),basis=new Map();
    for(let p of s.S.keys()){
      let d=p^target,dx=d;while(dx){let i=dx.toString(2).length-1;if(!basis.has(i)){basis.set(i,dx);break;}dx^=basis.get(i);}
      const xs=bits(d);for(let c of xs){V.add(c);for(let j of xs)if(j!==c)K[c].add(j);}
    }
    let core=new Set(V),peeled=0;
    while(true){let ds=[...core].filter(c=>[...K[c]].filter(d=>core.has(d)).length<b);if(!ds.length)break;for(let c of ds){core.delete(c);peeled++;}}
    const mainCommon=[...s.main.keys()].reduce((a,p)=>a&(p^target),(1n<<BigInt(C))-1n),pm=new Set(),pg=new Set(),F=[];
    for(let p of s.S.keys())if(weight(p^target)>b)F.push(p^target);
    for(let c of core){let n=[...s.S.keys()].filter(p=>!((p>>BigInt(c))&1n)).length;if((mainCommon>>BigInt(c))&1n)pm.add(n);else pg.add(n);}
    return {S:s.S.size,PM:(s.lc+s.gc).toString(),localSupport:s.local.size,mainSupport:s.main.size,rank:basis.size,active:V.size,peeled,core:core.size,
      mainPin:[...pm],regionalPin:[...pg],far:F.length,maxLocal:Math.max(...[...s.local.keys()].map(p=>weight(p^target))),maxOdd:Math.max(...[...s.S.keys()].map(weight)),maxMainOdd:Math.max(...[...s.main.keys()].map(weight)),coreSet:core,farList:F};
  }
  const pre=stats(before),post=stats(after);
  if(pre.S!==2**k*4**q+3**q||pre.rank!==k+2*q+1||pre.core!==2*m+3*q||pre.mainPin.join(',')!==String(3**q)||pre.far!==3**q||
      post.S!==2**k+1||post.rank!==k+1||post.core!==2*m||post.mainPin.join(',')!=='1'||post.far!==1||pre.maxOdd!==post.maxOdd||pre.maxMainOdd!==post.maxMainOdd)throw Error('support strict counts');
  const FL=new Set();let pinCalls=0;
  for(let c of post.coreSet){pinCalls++;const xs=[...after.S.keys()].filter(p=>!((p>>BigInt(c))&1n));if(xs.length!==1)throw Error('core pin singleton');
    for(let j=0;j<C;j++){pinCalls++;if(xs.some(p=>((p^xs[0])>>BigInt(j))&1n))throw Error('purity');}
    if(weight(xs[0]^target)>b)FL.add(xs[0]^target);
  }
  if(FL.size!==1||post.farList.some(x=>!FL.has(x)))throw Error('far list');
  let rem=[...FL],rows=[];
  while(rem.length){let row=0n;function ex(row,i){let a=0;for(let d of rem){if(d>>BigInt(i+1))a++;else if(!(weight(d&row)&1))a+=2;}return a;}
    for(let i=0;i<C;i++){let y=row|(1n<<BigInt(i));if(ex(y,i)<ex(row,i))row=y;}
    let rest=rem.filter(d=>!(weight(d&row)&1));if(rest.length>Math.floor(rem.length/2))throw Error('CE');rows.push(row);rem=rest;}
  const surv=[...after.S].filter(([p])=>rows.every(r=>!(weight(r&(p^target))&1)));
  if(!surv.length||surv.some(([p])=>weight(p^target)>b))throw Error('near survivor');
  const [p,es]=surv.reduce((a,b)=>weight(a[0]^target)>=weight(b[0]^target)?a:b);
  const used=new Set(),pack=[];for(let e of es){let c=triples[e][2];if((p>>BigInt(c))&1n&&!used.has(c)){used.add(c);pack.push(e);}}
  const cnt=new Uint8Array(N);for(let e of pack)for(let j=0;j<3;j++)cnt[j*C+triples[e][j]]++;
  let D=Array.from(cnt).filter(x=>(x&1)===0).length;
  if(D!==6*k||D>3*b||D!==N-3*pack.length||cnt.some(x=>x>1))throw Error('actual near');
  delete pre.coreSet;delete pre.farList;delete post.coreSet;delete post.farList;
  return {m,k,q,C,N,keep,swaps:z.swaps,b,regions:regions.length,forbidden:forbid.size,firstRegion:regions[0].records,pre,post,pinCalls,hashRows:rows.length,survivors:surv.length,W:pack.length,D,allRows01:cnt.every(x=>x<=1)};
}
for(let m of [16,32])text(replay(build(m)));