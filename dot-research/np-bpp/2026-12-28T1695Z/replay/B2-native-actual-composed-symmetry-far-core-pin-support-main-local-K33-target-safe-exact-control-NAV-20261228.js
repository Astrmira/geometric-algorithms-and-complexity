// Fixed analytic native main/local-cycle carrier for far-support core acquisition.
// No external stock, no high-girth lift. Independent relabelled odd-chain parser.
function build(m){
  if(m%16)throw Error('m multiple16');const k=m/16,q=m/8, main=[],f=[],g=[],h=[],macro=[];let n=3*m;
  for(let i=0;i<m;i++){const e={u:i,v:(i+1)%m};main.push(e);macro.push(e);}
  for(let i=0;i<m;i++){
    let a=m+2*i,b=a+1;
    f.push({u:i,v:a});g.push({u:a,v:b});h.push({u:b,v:i});macro.push(f[i],g[i],h[i]);
  }
  for(let e of macro){e.a=n++;e.b=n++;}
  const mainC=n,C=mainC+21*q;if(mainC!==11*m)throw Error('vertex count');
  const triples=[];
  for(let i=0;i<mainC;i++)triples.push([i,i,i]);
  for(let e of macro){
    let col=e.v;
    if(main.includes(e))col=f[e.v].a;
    else if(f.indexOf(e)>=0&&f.indexOf(e)<k)col=g[f.indexOf(e)].b;
    triples.push([e.u,e.a,e.b],[e.a,e.b,col],[e.b,e.v,e.a]);
  }
  for(let g=0;g<q;g++){
    let off=mainC+21*g;
    for(let i=0;i<3;i++)for(let j=0;j<3;j++){
      let a=off+3+2*(3*i+j),b=a,c=a+1,d=c,p=a,qq=c,col=off+(i+j)%3;
      triples.push([off+i,a,p],[b,a,qq],[b,c,col],[d,c,p],[d,off+j,qq]);
    }
  }
  const keep=triples.length;if(keep!==23*m+45*q)throw Error('retained count');
  // Reserved forbidden connectivity chain from main to first gadget and between gadgets.
  triples.push([main[0].a,mainC+3,main[0].b]);
  for(let i=0;i<q-1;i++)triples.push([mainC+21*i+3,mainC+21*(i+1)+3,mainC+21*i+3]);
  const old=triples.length;
  const pair=(u,v,a,b)=>u+','+v+':'+a+','+b;
  function stats(){
    const deg=Array.from({length:3},()=>new Int32Array(C)),pairs=new Map();
    for(let e of triples){for(let u=0;u<3;u++)deg[u][e[u]]++;for(let u=0;u<3;u++)for(let v=u+1;v<3;v++){let z=pair(u,v,e[u],e[v]);pairs.set(z,(pairs.get(z)||0)+1);}}
    return {deg,pairs};
  }
  let st=stats();
  if(st.deg.flatMap(a=>Array.from(a)).some(x=>x>3)||[...st.pairs.values()].some(x=>x!==1))throw Error('improper partial');
  const slots=st.deg.map(a=>Array.from(a).flatMap((v,i)=>Array(3-v).fill(i))),M=slots[0].length;
  if(M!==10*m+17*q||M<=36||slots.some(a=>a.length!==M))throw Error('deficit');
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
const perms3=a=>a.length<=1?[a]:a.flatMap((x,i)=>perms3(a.filter((_,j)=>j!==i)).map(p=>[x,...p]));
function replay(z){
  const {C,N,triples,keep,m,k,q}=z,A=Array.from({length:2*C},()=>[]),U=Array.from({length:C},()=>[]);
  for(let e=0;e<keep;e++){let [l,r,c]=triples[e];A[l].push(e);A[C+r].push(e);U[c].push(e);}
  const other=(v,e)=>v<C?C+triples[e][1]:triples[e][0],parity=es=>es.reduce((a,e)=>a^(1n<<BigInt(triples[e][2])),0n);
  const weight=x=>{let n=0;for(;x;x&=x-1n)n++;return n;},bits=x=>{const a=[];for(let i=0;i<C;i++)if((x>>BigInt(i))&1n)a.push(i);return a;};
  const comps=[],seen=new Set();
  for(let v=0;v<2*C;v++)if(!seen.has(v)){
    const Q=[v];seen.add(v);for(let i=0;i<Q.length;i++)for(let e of A[Q[i]]){const w=other(Q[i],e);if(!seen.has(w)){seen.add(w);Q.push(w);}}
    comps.push(Q);
  }
  if(comps.length!==q+1)throw Error('component count');
  function enumerate(Q,forced=-1,banned=new Set()){
    const L=Q.filter(v=>v<C).sort((a,b)=>a-b),used=new Uint8Array(C),sel=[],ans=[];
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
  const menu=xs=>{let M=new Map();for(let x of xs){let p=parity(x);if(!M.has(p))M.set(p,x);}return M;};
  const localRecords=[],allColors=new Set();
  for(let Q of comps){
    const ls=Q.filter(v=>v<C&&A[v].length===3).sort((a,b)=>a-b),rs=Q.filter(v=>v>=C&&A[v].length===3).sort((a,b)=>a-b);
    const paths=[],byLeft=new Map(),allE=new Set();
    for(let u of ls){
      let ps=[];
      for(let e0 of A[u]){
        let e=e0,v=u,es=[],vs=[u];
        while(true){
          if(allE.has(e))throw Error('reused chain');allE.add(e);es.push(e);let w=other(v,e);vs.push(w);
          if(A[w].length===3){if(!rs.includes(w))throw Error('bad terminal');ps.push({u,v:w,es,vs});break;}
          if(A[w].length!==2)throw Error('bad degree');
          e=A[w].find(x=>x!==e);v=w;
        }
      }
      ps.sort((a,b)=>a.es.length-b.es.length);byLeft.set(u,ps);paths.push(...ps);
    }
    if(allE.size!==Q.filter(v=>v<C).reduce((s,v)=>s+A[v].length,0))throw Error('lost edges');
    const colorIDs=[...new Set([...allE].map(e=>triples[e][2]))];
    for(let c of colorIDs){if(allColors.has(c))throw Error('nonproduct color overlap');allColors.add(c);}
    const target=colorIDs.reduce((z,c)=>z|(1n<<BigInt(c)),0n);
    if(ls.length===3&&rs.length===3&&paths.every(p=>p.es.length===5)){
      const map=new Map(paths.map(p=>[p.u+','+p.v,p])),aut=[];
      if(map.size!==9||colorIDs.length!==21)throw Error('K33 parser');
      for(let lp of perms3(ls))for(let rp of perms3(rs)){
        let em=new Map(),cm=new Map(),inv=new Map(),ok=true;
        for(let i=0;i<3;i++)for(let j=0;j<3;j++){
          let a=map.get(ls[i]+','+rs[j]),b=map.get(lp[i]+','+rp[j]);if(!a||!b)throw Error('missing macro edge');
          for(let r=0;r<5;r++){let e=a.es[r],f=b.es[r],c=triples[e][2],d=triples[f][2];em.set(e,f);if((cm.has(c)&&cm.get(c)!==d)||(inv.has(d)&&inv.get(d)!==c))ok=false;cm.set(c,d);inv.set(d,c);}
        }
        if(ok&&em.size===45&&new Set(em.values()).size===45&&cm.size===21&&inv.size===21)aut.push({em,cm});
      }
      const before=enumerate(Q),c=colorIDs.filter(c=>U[c].length===3).sort((a,b)=>a-b)[0],e=U[c].sort((a,b)=>a-b)[0];
      const O=new Set(aut.map(g=>g.em.get(e))),Oc=new Set(aut.filter(g=>g.cm.get(c)===c).map(g=>g.em.get(e)));
      if(before.length!==6||aut.length!==18||O.size!==9||Oc.size!==3||enumerate(Q,-1,O).length)throw Error('orbit cert');
      const force=[...O].sort((a,b)=>a-b)[0],mid=enumerate(Q,force),ban=new Set(U[triples[force][2]].filter(e=>e!==force)),end=enumerate(Q,force,ban);
      const objective=xs=>[...new Set(xs.map(y=>weight(parity(y))))].sort((a,b)=>a-b).join(',');
      if(mid.length!==2||objective(before)!==objective(mid)||end.length!==1||parity(end[0])!==target)throw Error('sym target');
      localRecords.push({type:'gadget',target,menus:[menu(before),menu(mid),menu(end)],pms:[6n,2n,1n],orbit:O.size,stab:Oc.size});
    }else{
      if(ls.length!==m||rs.length!==m)throw Error('main parser hub count');
      const groups=[];
      for(let u of ls){let ps=byLeft.get(u);if(ps.map(p=>p.es.length).join(',')!=='1,5,17'||ps[0].v!==ps[2].v||ps[1].v===ps[0].v)throw Error('main macro chains');groups.push({u,local:[ps[0],ps[2]],main:ps[1]});}
      const loc=new Map(groups.map(g=>[g.local[0].v,g.u])),mn=new Map(groups.map(g=>[g.u,g.main.v]));
      if(loc.size!==m||new Set(mn.values()).size!==m)throw Error('main bijections');
      let u=ls[0],ss=new Set();while(!ss.has(u)){ss.add(u);u=loc.get(mn.get(u));}if(u!==ls[0]||ss.size!==m)throw Error('main single cycle');
      paths.forEach((p,i)=>{p.id=i;p.yes=p.es.filter((_,j)=>!(j&1));p.no=p.es.filter((_,j)=>j&1);p.delta=parity(p.yes)^parity(p.no);});
      const base=paths.reduce((p,a)=>p^parity(a.no),0n);
      let supp=new Map([[base,[]]]);
      for(let g of groups){let next=new Map();for(let [p,x] of supp)for(let c of g.local)if(!next.has(p^c.delta))next.set(p^c.delta,[...x,c.id]);supp=next;}
      const globalP=groups.reduce((p,g)=>p^g.main.delta,base);if(supp.has(globalP))throw Error('main collision');supp.set(globalP,groups.map(g=>g.main.id));
      const M=new Map();
      for(let [p,x] of supp){const S=new Set(x),es=paths.flatMap(c=>S.has(c.id)?c.yes:c.no),deg=new Map();for(let e of es){for(let v of [triples[e][0],C+triples[e][1]])deg.set(v,(deg.get(v)||0)+1);}if(Q.some(v=>deg.get(v)!==1)||parity(es)!==p)throw Error('main PM backfill');M.set(p,es);}
      if(M.size!==2**k+1)throw Error('main local support');
      localRecords.push({type:'main',target,globalP,menus:[M,M,M],pms:[2n**BigInt(m)+1n,2n**BigInt(m)+1n,2n**BigInt(m)+1n]});
    }
  }
  if(allColors.size!==C)throw Error('missing color');
  const b=Math.floor(C/22);
  function stats(stage){
    let S=1n,PM=1n,rank=0,hist=[1n],K=Array.from({length:C},()=>new Set()),active=[],records=[];
    for(let r of localRecords){
      const M=r.menus[stage];S*=BigInt(M.size);PM*=r.pms[stage];
      const B=new Map(),V=new Set(),fiber=new Map(),bh=[];
      for(let p of M.keys()){
        let d=p^r.target,dx=d;while(dx){let i=dx.toString(2).length-1;if(!B.has(i)){B.set(i,dx);break;}dx^=B.get(i);}
        const xs=bits(d);bh[xs.length]=(bh[xs.length]||0n)+1n;
        for(let c of xs){V.add(c);fiber.set(c,(fiber.get(c)||0)+1);for(let j of xs)if(j!==c)K[c].add(j);}
      }
      rank+=B.size;
      // Different allowed components use disjoint actual colors and independent matching choices.
      for(let c of V)for(let d of active){K[c].add(d);K[d].add(c);}
      active.push(...V);records.push({type:r.type,menu:M,fiber,V});
      let nh=Array(hist.length+bh.length-1).fill(0n);for(let i=0;i<hist.length;i++)for(let j=0;j<bh.length;j++)if(bh[j])nh[i+j]+=hist[i]*bh[j];hist=nh;
    }
    let core=new Set(active),peeled=0;
    while(true){let bad=[...core].filter(c=>[...K[c]].filter(d=>core.has(d)).length<b);if(!bad.length)break;for(let c of bad){core.delete(c);peeled++;}}
    let far=hist.slice(b+1).reduce((a,b)=>a+b,0n),pinCounts={main:new Set(),gadget:new Set()},pins=0;
    for(let rec of records)for(let c of rec.V)if(core.has(c)){pins++;pinCounts[rec.type].add((BigInt(rec.fiber.get(c))*S/BigInt(rec.menu.size)).toString());}
    return {S:S.toString(),PM:PM.toString(),rank,active:active.length,peeled,core:core.size,pins,far:far.toString(),pinMain:[...pinCounts.main],pinGadget:[...pinCounts.gadget]};
  }
  const before=stats(0),mandatory=stats(1),after=stats(2);
  if(before.S!==(BigInt(2**k+1)*4n**BigInt(q)).toString()||mandatory.S!==(BigInt(2**k+1)*2n**BigInt(q)).toString()||after.S!==String(2**k+1)||
    before.core!==2*m+3*q||mandatory.core!==2*m+2*q||after.core!==2*m||before.far!==(4n**BigInt(q)).toString()||mandatory.far!==(2n**BigInt(q)).toString()||after.far!=='1'||
    before.pinMain.join(',')!==(4n**BigInt(q)).toString()||mandatory.pinMain.join(',')!==(2n**BigInt(q)).toString()||after.pinMain.join(',')!=='1')throw Error('strict composition counts');
  const main=localRecords.find(r=>r.type==='main'),fix=localRecords.filter(r=>r.type==='gadget').flatMap(r=>[...r.menus[2].values()][0]),fp=parity(fix),target=(1n<<BigInt(C))-1n;
  // Reconstruct actual post-restriction bad graph and run the core-pin purity logic,
  // using the independently acquired component support as the finite exact oracle.
  const Z=[...main.menus[2].keys()].map(p=>p^fp),K=Array.from({length:C},()=>new Set()),V=new Set();
  if(!Z.includes(target))throw Error('target not retained');
  for(let z0 of Z){let ds=bits(z0^target);for(let c of ds){V.add(c);for(let d of ds)if(d!==c)K[c].add(d);}}
  let core=new Set(V);
  while(true){let xs=[...core].filter(c=>[...K[c]].filter(d=>core.has(d)).length<b);if(!xs.length)break;for(let c of xs)core.delete(c);}
  let FL=new Set(),pinCalls=0;
  for(let c of core){
    pinCalls++;const xs=Z.filter(p=>!((p>>BigInt(c))&1n));if(xs.length!==1)throw Error('core pin not singleton');
    for(let j=0;j<C;j++){pinCalls++;if(xs.some(y=>((y^xs[0])>>BigInt(j))&1n))throw Error('q0 purity failed');}
    if(weight(xs[0]^target)>b)FL.add(xs[0]^target);
  }
  let F=[...FL];if(F.length!==1||Z.filter(p=>weight(p^target)>b).some(p=>!FL.has(p^target)))throw Error('far list incomplete');
  let rows=[],rem=F;
  while(rem.length){
    let row=0n;function ex(row,i){let a=0;for(let d of rem){if(d>>BigInt(i+1))a++;else if(!(weight(d&row)&1))a+=2;}return a;}
    for(let i=0;i<C;i++){let y=row|(1n<<BigInt(i));if(ex(y,i)<ex(row,i))row=y;}
    let r=rem.filter(d=>!(weight(d&row)&1));if(r.length>Math.floor(rem.length/2))throw Error('CE');rows.push(row);rem=r;
  }
  let surv=[...main.menus[2]].filter(([p])=>rows.every(row=>!(weight(row&(p^fp^target))&1)));
  if(!surv.length||surv.some(([p])=>weight(p^fp^target)>b))throw Error('survivor near');
  const [p,es]=surv.reduce((a,b)=>weight(a[0]^fp^target)>=weight(b[0]^fp^target)?a:b),full=[...es,...fix],zParity=parity(full),deg=new Int32Array(2*C);
  for(let e of full){deg[triples[e][0]]++;deg[C+triples[e][1]]++;}
  if(full.length!==C||deg.some(x=>x!==1)||zParity!==(p^fp))throw Error('global matching');
  const used=new Set(),pack=[];
  for(let e of full){let c=triples[e][2];if((zParity>>BigInt(c))&1n&&!used.has(c)){used.add(c);pack.push(e);}}
  const cnt=new Int32Array(N);for(let e of pack)for(let j=0;j<3;j++)cnt[j*C+triples[e][j]]++;
  let D=Array.from(cnt).filter(x=>(x&1)===0).length;
  if(D!==6*k||D>3*b||D!==N-3*pack.length||cnt.some(x=>x>1))throw Error('actual near');
  return {m,k,q,C,N,keep,swaps:z.swaps,b,before,mandatory,after,pinCalls,hashRows:rows.length,survivors:surv.length,W:pack.length,D,allRows01:cnt.every(x=>x<=1)};
}
for(let m of [16,32,64])text(replay(build(m)));