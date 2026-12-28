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
  const C0=n,C=C0+5*q;if(C0!==11*m)throw Error('vertex count');
  const triples=[];
  for(let i=0;i<C0;i++)if(i<k||i>=k+q)triples.push([i,i,i]);
  for(let e of macro){
    let col=e.v;
    if(main.includes(e))col=f[e.v].a;
    else if(f.indexOf(e)>=0&&f.indexOf(e)<k)col=g[f.indexOf(e)].b;
    let first=e.b;const j=g.indexOf(e)-(k+q);if(g.includes(e)&&j>=0&&j<q)first=C0+5*j+4;
    triples.push([e.u,e.a,first],[e.a,e.b,col],[e.b,e.v,e.a]);
  }
  // Replace q neutral-root diagonal edges with a nonsymmetric parallel odd-path bundle.
  for(let j=0;j<q;j++){
    const i=k+j,p=C0+5*j,a=p+1,b=p+2,c=p+3,d=p+4;
    triples.push([i,p,i],[p,i,p]); // outer edges, original color c_orig=i, private p
    triples.push([p,a,b],[a,a,a],[a,b,p],[b,b,b],[b,p,a]); // good [b,a,p,b,a]
    triples.push([p,c,a],[c,c,c],[c,d,p],[d,d,d],[d,p,c]); // bad [a,c,p,d,c]
  }
  const keep=triples.length,old=keep;
  if(keep!==23*m+11*q)throw Error('retained count');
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
function replay(z){
  const {m,k,q,C,N,keep,triples}=z;
  const A=Array.from({length:2*C},()=>[]),U=Array.from({length:C},()=>[]);
  for(let e=0;e<keep;e++){let [l,r,c]=triples[e];A[l].push(e);A[C+r].push(e);U[c].push(e);}
  const other=(v,e)=>v<C?C+triples[e][1]:triples[e][0],parity=es=>es.reduce((a,e)=>a^(1n<<BigInt(triples[e][2])),0n);
  const weight=x=>{let n=0;for(;x;x&=x-1n)n++;return n;},bits=x=>{let a=[];for(let i=0;i<C;i++)if((x>>BigInt(i))&1n)a.push(i);return a;};
  const LH=Array.from({length:C},(_,i)=>i).filter(i=>A[i].length===3),RH=Array.from({length:C},(_,i)=>C+i).filter(i=>A[i].length===3);
  if(LH.length!==m+q||RH.length!==m+q)throw Error('hub count');
  const paths=[],seen=new Set(),byPair=new Map();
  for(let u of LH)for(let e0 of A[u]){
    let e=e0,v=u,es=[];
    while(true){
      if(seen.has(e))throw Error('reused chain');es.push(e);seen.add(e);
      let w=other(v,e);
      if(A[w].length===3){
        if(!RH.includes(w)||es.length%2!==1)throw Error('bad terminal');
        let x={id:paths.length,u,v:w,es,yes:es.filter((_,i)=>!(i&1)),no:es.filter((_,i)=>i&1)};
        paths.push(x);let key=u+','+w;if(!byPair.has(key))byPair.set(key,[]);byPair.get(key).push(x);break;
      }
      if(A[w].length!==2)throw Error('bad chain degree');
      e=A[w].find(f=>f!==e);v=w;
    }
  }
  if(seen.size!==keep)throw Error('lost edges');
  // Discover parallel length-five bundles from actual chains, not constructor IDs.
  const bundles=[],forbidden=new Set(),gadgetPaths=new Set(),newL=new Set(),newR=new Set(),diags=[],diffs=[];
  function cat(a,b){return [...a,...b];}
  for(let ps of byPair.values())if(ps.length===2&&ps.every(p=>p.es.length===5)){
    const edges=new Set(ps.flatMap(p=>p.es)),colors=[...new Set([...edges].map(e=>triples[e][2]))];
    const priv=colors.filter(c=>U[c].every(e=>edges.has(e))),ext=colors.filter(c=>U[c].some(e=>!edges.has(e)));
    const pm=priv.reduce((x,c)=>x|(1n<<BigInt(c)),0n),em=ext.reduce((x,c)=>x|(1n<<BigInt(c)),0n);
    const opts=ps.map(p=>{const other=ps.find(x=>x!==p),es=cat(p.yes,other.no),z=parity(es);return {p,es,z,privOdd:weight(z&pm),extZ:z&em};});
    if(priv.length!==3||ext.length!==2||opts[0].extZ===opts[1].extZ)throw Error('literal private comparator should fail');
    const P=bits(opts[0].z^opts[1].z);if(P.length!==2)throw Error('changed colors');
    const outside=P.map(c=>U[c].filter(e=>!edges.has(e)));
    const free=P[outside.findIndex(x=>x.length===0)],variable=P[outside.findIndex(x=>x.length===1)];
    if(free===undefined||variable===undefined)throw Error('expected rank1 changed coordinates');
    const ev=U[variable].find(e=>!edges.has(e)),gone=new Set();
    for(let e of edges){gone.add(triples[e][0]);gone.add(C+triples[e][1]);}
    if(gone.has(triples[ev][0])||gone.has(C+triples[ev][1]))throw Error('outside occurrence touched bundle');
    // Actual outside PM feasibility after both hubs and all private interior vertices removed.
    function outsidePM(force,ban){
      let occL=-1,occR=-1;
      if(force>=0){occL=triples[force][0];occR=C+triples[force][1];if(gone.has(occL)||gone.has(occR))return false;}
      const matching=new Map();
      function aug(u,seen){
        for(let e of A[u]){
          if(e===ban)continue;let v=C+triples[e][1];
          if(gone.has(v)||v===occR||seen.has(v))continue;
          seen.add(v);if(!matching.has(v)||aug(matching.get(v),seen)){matching.set(v,u);return true;}
        }return false;
      }
      for(let u=0;u<C;u++)if(!gone.has(u)&&u!==occL&&!aug(u,new Set()))return false;
      return true;
    }
    if(!outsidePM(ev,-1)||!outsidePM(-1,ev))throw Error('outside d not genuinely varying');
    // Since a absent and d sole outside occurrence, its exact affine projection is {(0,0),(0,1)}.
    const changed=opts[0].z^opts[1].z,ws=[0n,1n<<BigInt(variable)],
          delta=(a,b,w)=>weight((b.z^w)&changed)-weight((a.z^w)&changed);
    const D0=ws.map(w=>delta(opts[0],opts[1],w)),D1=ws.map(w=>delta(opts[1],opts[0],w));
    const good=D0.every(d=>d>=0)?opts[1]:D1.every(d=>d>=0)?opts[0]:null;
    if(!good)throw Error('no affine dominance');
    const bad=opts.find(x=>x!==good),ds=ws.map(w=>delta(bad,good,w));
    if(ds.join(',')!=='2,0'||good.privOdd!==3||bad.privOdd!==2)throw Error('rank1 inequality');
    // Different equality patterns rule out boundary-fixed color automorphism.
    if(new Set(good.p.es.map(e=>triples[e][2])).size!==3||new Set(bad.p.es.map(e=>triples[e][2])).size!==4)throw Error('no asymmetry');
    forbidden.add(bad.p.es[0]);newL.add(ps[0].u);newR.add(ps[0].v);
    ps.forEach(p=>gadgetPaths.add(p.id));
    bundles.push({ps,good,bad});
  }
  if(bundles.length!==q)throw Error('bundle count');
  // Independent exact status parser: two bundle hubs each have one external single chain in addition to the bundle.
  for(let {ps,good,bad} of bundles){
    const l=ps[0].u,r=ps[0].v;
    const Louter=paths.filter(p=>p.v===r&&!gadgetPaths.has(p.id)),Router=paths.filter(p=>p.u===l&&!gadgetPaths.has(p.id));
    if(Louter.length!==1||Router.length!==1||Louter[0].es.length!==1||Router[0].es.length!==1)throw Error('outer path count');
    const x=Louter[0],y=Router[0];if(newL.has(x.u)||newR.has(y.v))throw Error('nested hubs');
    gadgetPaths.add(x.id);gadgetPaths.add(y.id);
    const yes=cat(cat(x.yes,y.yes),cat(ps[0].no,ps[1].no));
    const no=[good.es,bad.es];
    if(yes.length!==6||no.some(x=>x.length!==5))throw Error('status cardinality');
    // Verify the full two-mode original-color contribution and private odd counts from actual edge labels.
    const colors=[...new Set([...x.es,...y.es,...ps.flatMap(p=>p.es)].map(e=>triples[e][2]))],
       privateC=colors.filter(c=>U[c].every(e=>[...x.es,...y.es,...ps.flatMap(p=>p.es)].includes(e))),
       extC=colors.filter(c=>!privateC.includes(c));
    // An original color can be private to the whole gadget if its other retained occurrence is absent; here it is not.
    if(privateC.length!==4||extC.length!==2)throw Error('whole gadget color scope');
    const pm=privateC.reduce((a,c)=>a|(1n<<BigInt(c)),0n),em=extC.reduce((a,c)=>a|(1n<<BigInt(c)),0n);
    if(weight(parity(yes)&pm)!==4||weight(parity(no[0])&pm)!==4||weight(parity(no[1])&pm)!==3||weight(parity(yes)&em)!==2||weight(parity(no[0])&em)!==1||weight(parity(no[1])&em)!==0)throw Error('full gadget parity modes');
    diags.push({u:x.u,v:y.v,tag:'diag',yes:[yes],no:[no,[no[0]]]});
  }
  const logical=[...diags];
  for(let p of paths)if(!gadgetPaths.has(p.id)){
    const tag=p.es.length===1?'diag':p.es.length===17?'local':p.es.length===5?'main':null;
    if(!tag||newL.has(p.u)||newR.has(p.v))throw Error('unexpected remaining chain');
    logical.push({u:p.u,v:p.v,tag,yes:[p.yes],no:[[p.no],[p.no]]});
  }
  const roots=LH.filter(u=>!newL.has(u)),groups=[];
  for(let u of roots){
    const ps=logical.filter(p=>p.u===u),d=ps.find(p=>p.tag==='diag'),l=ps.find(p=>p.tag==='local'),r=ps.find(p=>p.tag==='main');
    if(ps.length!==3||!d||!l||!r||d.v!==l.v||d.v===r.v)throw Error('compressed macro');
    groups.push({u,diag:d,local:l,main:r});
  }
  if(roots.length!==m)throw Error('compressed root count');
  const loc=new Map(groups.map(g=>[g.diag.v,g.u])),mainmap=new Map(groups.map(g=>[g.u,g.main.v]));
  let u=roots[0],ss=new Set();while(!ss.has(u)){ss.add(u);u=loc.get(mainmap.get(u));}
  if(u!==roots[0]||ss.size!==m||loc.size!==m||new Set(mainmap.values()).size!==m)throw Error('main macro permutation');
  function combine3(a,b,c){let out=[];for(let x of a)for(let y of b)for(let z of c)out.push([...x,...y,...z]);return out;}
  function solve(stage){
    let local=new Map([[0n,[]]]),global=new Map([[0n,[]]]),lc=1n,gc=1n;
    function fold(S,opts){const next=new Map();for(let [p,x] of S)for(let e of opts){let y=p^parity(e);if(!next.has(y))next.set(y,[...x,...e]);}return next;}
    for(let g of groups){
      let opts=[...combine3(g.diag.yes,g.local.no[stage],g.main.no[stage]),...combine3(g.diag.no[stage],g.local.yes,g.main.no[stage])];
      let gopts=combine3(g.diag.no[stage],g.local.no[stage],g.main.yes);
      lc*=BigInt(opts.length);gc*=BigInt(gopts.length);local=fold(local,opts);global=fold(global,gopts);
    }
    const supp=new Map(local);for(let [p,x] of global){if(supp.has(p))throw Error('global/local support overlap');supp.set(p,x);}
    for(let [p,es] of supp){
      let D=new Uint8Array(2*C);
      for(let e of es){if(stage&&forbidden.has(e))throw Error('forbidden selected');D[triples[e][0]]++;D[C+triples[e][1]]++;}
      if(es.length!==C||D.some(x=>x!==1)||parity(es)!==p)throw Error('actual PM reconstruction');
    }
    return {local,global,supp,lc,gc};
  }
  const before=solve(0),after=solve(1),target=(1n<<BigInt(C))-1n,b=Math.floor(C/22);
  function stats(S){
    const V=new Set(),K=Array.from({length:C},()=>new Set()),basis=new Map();
    for(let p of S.supp.keys()){
      let d=p^target,dx=d;while(dx){let i=dx.toString(2).length-1;if(!basis.has(i)){basis.set(i,dx);break;}dx^=basis.get(i);}
      const xs=bits(d);for(let c of xs){V.add(c);for(let j of xs)if(j!==c)K[c].add(j);}
    }
    let core=new Set(V),peeled=0;
    while(true){let bad=[...core].filter(c=>[...K[c]].filter(d=>core.has(d)).length<b);if(!bad.length)break;for(let c of bad){core.delete(c);peeled++;}}
    const commonMain=[...S.global.keys()].reduce((a,p)=>a&(p^target),(1n<<BigInt(C))-1n);
    let pm=new Set(),pg=new Set(),far=0;const farList=[];
    for(let [p,x] of S.supp){if(weight(p^target)>b){far++;farList.push(p^target);}}
    for(let c of core){let n=[...S.supp.keys()].filter(p=>!((p>>BigInt(c))&1n)).length;if((commonMain>>BigInt(c))&1n)pm.add(n);else pg.add(n);}
    return {S:S.supp.size,ordinaryPM:(S.lc+S.gc).toString(),localPM:S.lc.toString(),mainPM:S.gc.toString(),localSupport:S.local.size,mainSupport:S.global.size,rank:basis.size,
      active:V.size,peeled,core:core.size,mainPin:[...pm],privatePin:[...pg],far,maxLocal:Math.max(...[...S.local.keys()].map(p=>weight(p^target))),
      maxOdd:Math.max(...[...S.supp.keys()].map(weight)),maxMainOdd:Math.max(...[...S.global.keys()].map(weight)),coreSet:core,farList};
  }
  const pre=stats(before),post=stats(after);
  if(pre.S!==(2**(k+q)+1)*2**q||pre.mainSupport!==2**q||pre.rank!==k+2*q+1||pre.core!==2*m+2*q||pre.far!==2**q||pre.mainPin.join(',')!==String(2**q)||
     post.S!==2**(k+q)+1||post.rank!==k+q+1||post.core!==2*m||post.far!==1||post.mainPin.join(',')!=='1'||pre.maxOdd!==post.maxOdd||pre.maxMainOdd!==post.maxMainOdd)throw Error('strict support counts');
  // Actual support purity under each post-acquisition bad pin; independent support serves as finite exact oracle.
  const FL=new Set();let pinCalls=0;
  for(let c of post.coreSet){pinCalls++;const xs=[...after.supp.keys()].filter(p=>!((p>>BigInt(c))&1n));if(xs.length!==1)throw Error('post pin not singleton');
    for(let i=0;i<C;i++){pinCalls++;if(xs.some(p=>((p^xs[0])>>BigInt(i))&1n))throw Error('q0 impurity');}if(weight(xs[0]^target)>b)FL.add(xs[0]^target);}
  if(FL.size!==post.far||post.farList.some(d=>!FL.has(d)))throw Error('far list');
  let rem=[...FL],rows=[];
  while(rem.length){let row=0n;function ex(row,i){let a=0;for(let d of rem){if(d>>BigInt(i+1))a++;else if(!(weight(d&row)&1))a+=2;}return a;}
    for(let i=0;i<C;i++){let f=row|(1n<<BigInt(i));if(ex(f,i)<ex(row,i))row=f;}
    let left=rem.filter(d=>!(weight(d&row)&1));if(left.length>Math.floor(rem.length/2))throw Error('CE hash');rows.push(row);rem=left;}
  const surv=[...after.supp].filter(([p])=>rows.every(row=>!(weight(row&(p^target))&1)));
  if(!surv.length||surv.some(([p])=>weight(p^target)>b))throw Error('far survivor');
  const [p,es]=surv.reduce((a,b)=>weight(a[0]^target)>=weight(b[0]^target)?a:b);
  const used=new Set(),pack=[];for(let e of es){let c=triples[e][2];if((p>>BigInt(c))&1n&&!used.has(c)){used.add(c);pack.push(e);}}
  const cnt=new Int32Array(N);for(let e of pack)for(let j=0;j<3;j++)cnt[j*C+triples[e][j]]++;
  let D=Array.from(cnt).filter(x=>(x&1)===0).length;
  if(D!==6*(k+q)||D>3*b||D!==N-3*pack.length||cnt.some(x=>x>1))throw Error('actual packing');
  delete pre.coreSet;delete pre.farList;delete post.coreSet;delete post.farList;
  return {m,k,q,C,N,keep,swaps:z.swaps,b,bundles:bundles.length,forbidden:forbidden.size,pre,post,pinCalls,hashRows:rows.length,survivors:surv.length,W:pack.length,D,allRows01:cnt.every(x=>x<=1)};
}
for(let m of [16,32])text(replay(build(m)));