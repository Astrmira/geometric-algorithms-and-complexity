// Fixed analytic native main/local-cycle carrier for far-support core acquisition.
// No external stock, no high-girth lift. Independent relabelled odd-chain parser.
function build(m){
  const k=m, main=[],f=[],g=[],h=[],macro=[];let n=3*m;
  for(let i=0;i<m;i++){const e={u:i,v:(i+1)%m};main.push(e);macro.push(e);}
  for(let i=0;i<m;i++){
    let a=m+2*i,b=a+1;
    f.push({u:i,v:a});g.push({u:a,v:b});h.push({u:b,v:i});macro.push(f[i],g[i],h[i]);
  }
  for(let e of macro){e.a=n++;e.b=n++;}
  const C0=n,C=C0+2,i0=0,j0=1,d=m+2*i0,p=C0,q=C0+1;if(C0!==11*m)throw Error('vertex count');
  const triples=[];
  for(let i=0;i<C0;i++)if(i!==j0)triples.push([i,i,i]);
  for(let e of macro){
    let col=e.v;
    if(main.includes(e))col=f[e.v].a;
    else if(f.indexOf(e)>=0&&f.indexOf(e)<k)col=g[f.indexOf(e)].b;
    triples.push([e.u,e.a,e.b],[e.a,e.b,col],[e.b,e.v,e.a]);
  }
  // Outside length-five path replacing hub j0 diagonal. Shared d on unselected position4.
  triples.push([j0,p,p],[p,p,q],[p,q,j0],[q,q,d],[q,j0,q]);
  const keep=triples.length,old=keep;
  if(keep!==23*m+4)throw Error('retained count');
  const pair=(u,v,a,b)=>u+','+v+':'+a+','+b;
  function stats(){
    const deg=Array.from({length:3},()=>new Int32Array(C)),pairs=new Map();
    for(let e of triples){for(let u=0;u<3;u++)deg[u][e[u]]++;for(let u=0;u<3;u++)for(let v=u+1;v<3;v++){let z=pair(u,v,e[u],e[v]);pairs.set(z,(pairs.get(z)||0)+1);}}
    return {deg,pairs};
  }
  let st=stats();
  if(st.deg.flatMap(a=>Array.from(a)).some(x=>x>3)||[...st.pairs.values()].some(x=>x!==1))throw Error('improper partial');
  const slots=st.deg.map(a=>Array.from(a).flatMap((v,i)=>Array(3-v).fill(i))),M=slots[0].length;
  if(M!==10*m+2||M<=36||slots.some(a=>a.length!==M))throw Error('deficit');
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
function replay(raw){
  const {m,C,N,keep,triples}=raw,A=Array.from({length:2*C},()=>[]),U=Array.from({length:C},()=>[]);
  for(let e=0;e<keep;e++){let [l,r,c]=triples[e];A[l].push(e);A[C+r].push(e);U[c].push(e);}
  const other=(v,e)=>v<C?C+triples[e][1]:triples[e][0],parity=es=>es.reduce((a,e)=>a^(1n<<BigInt(triples[e][2])),0n);
  const wt=x=>{let n=0;for(;x;x&=x-1n)n++;return n;};
  const L=Array.from({length:C},(_,i)=>i).filter(i=>A[i].length===3),R=Array.from({length:C},(_,i)=>C+i).filter(i=>A[i].length===3),groups=[],paths=[],seen=new Set();
  for(let u of L){let ps=[];for(let e0 of A[u]){
    let e=e0,v=u,es=[];
    while(true){if(seen.has(e))throw Error('chain repeat');seen.add(e);es.push(e);let w=other(v,e);
      if(A[w].length===3){if(!R.includes(w))throw Error('wrong terminal');ps.push({u,v:w,es});break;}
      if(A[w].length!==2)throw Error('path interior');e=A[w].find(f=>f!==e);v=w;}
    }
    const lng=ps.find(p=>p.es.length===17),short=ps.find(p=>p!==lng&&p.v===lng.v),main=ps.find(p=>p!==lng&&p!==short);
    if(!lng||!short||!main||main.es.length!==5||![1,5].includes(short.es.length)||main.v===lng.v)throw Error('macro path type');
    for(let p of ps){p.yes=p.es.filter((_,i)=>!(i&1));p.no=p.es.filter((_,i)=>i&1);paths.push(p);}
    groups.push({u,local:lng,short,main});
  }
  if(seen.size!==keep||L.length!==m||R.length!==m)throw Error('parser count');
  const special=groups.filter(g=>g.short.es.length===5);if(special.length!==1)throw Error('outside chain');
  const j=special[0],outside=new Set(j.short.es),inside=new Set(Array.from({length:keep},(_,i)=>i).filter(e=>!outside.has(e)));
  const ext=Array.from({length:C},(_,c)=>c).filter(c=>U[c].some(e=>inside.has(e))&&U[c].some(e=>outside.has(e)));
  if(ext.length!==2)throw Error('external colors');
  const extC=ext.find(c=>(parity(j.short.yes)>>BigInt(c))&1n),extD=ext.find(c=>(parity(j.short.no)>>BigInt(c))&1n);
  if(extC===undefined||extD===undefined||extC===extD)throw Error('outside responses');
  const priv=Array.from({length:C},(_,c)=>c).filter(c=>U[c].some(e=>inside.has(e))&&!ext.includes(c)),privMask=priv.reduce((x,c)=>x|(1n<<BigInt(c)),0n);
  if(priv.length!==11*m-2)throw Error('private labels');
  const label=p=>Number((p>>BigInt(extC))&1n)+2*Number((p>>BigInt(extD))&1n);
  const loc=new Map(groups.map(g=>[g.short.v,g.u])),mn=new Map(groups.map(g=>[g.u,g.main.v]));let u=L[0],ss=new Set();while(!ss.has(u)){ss.add(u);u=loc.get(mn.get(u));}
  if(u!==L[0]||ss.size!==m||loc.size!==m||new Set(mn.values()).size!==m)throw Error('main permutation');
  for(let g of groups){
    g.full=[
      [...g.short.yes,...g.local.no,...g.main.no],
      [...g.short.no,...g.local.yes,...g.main.no],
      [...g.short.no,...g.local.no,...g.main.yes]];
    g.ins=g.full.map(es=>es.filter(e=>inside.has(e)));
    g.labels=g.ins.map(es=>label(parity(es)));
  }
  const owner=new Map();for(let k=0;k<groups.length;k++)for(let p of [groups[k].short,groups[k].local,groups[k].main])for(let e of p.es)if(inside.has(e))owner.set(e,k);
  if(owner.size!==inside.size)throw Error('region edge owner');
  // Exact rational Gaussian fit; all displayed controls use integer coefficients.
  const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t;}return a;},rat=(a,b=1n)=>{if(!b)throw Error('denom');if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];},
    add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>rat(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]),zero=a=>!a[0];
  function fit(rows,d){let B=rows.map(x=>x.map(v=>rat(BigInt(v)))),p=[],r=0;
    for(let j=0;j<d;j++){let i=r;while(i<B.length&&zero(B[i][j]))i++;if(i===B.length)continue;[B[r],B[i]]=[B[i],B[r]];let v=B[r][j];B[r]=B[r].map(a=>div(a,v));for(let k=0;k<B.length;k++)if(k!==r&&!zero(B[k][j])){let v=B[k][j];B[k]=B[k].map((a,i)=>sub(a,mul(v,B[r][i])));}p.push(j);r++;}
    for(let x of B)if(x.slice(0,d).every(zero)&&!zero(x[d]))return null;
    let y=Array.from({length:d},()=>rat(0n));for(let k=0;k<p.length;k++)y[p[k]]=B[k][d];
    for(let x of rows){let a=rat(0n);for(let i=0;i<d;i++)a=add(a,mul(rat(BigInt(x[i])),y[i]));if(a[0]!==BigInt(x[d])*a[1])throw Error('fit');}return y;
  }
  // Literal macro local-mode product. st=0 means boundary neither locally occupied, st=1 both.
  const opts=(g,st)=>g===j?[st]:[0,1];
  const mainLabels=groups.reduce((a,g)=>a^g.labels[2],0);
  function possible(st,profile,F=new Set(),ban=new Set()){
    let dp=[1n,0n,0n,0n];
    for(let k=0;k<groups.length;k++){
      let g=groups[k],next=[0n,0n,0n,0n];
      for(let a of opts(g,st)){
        let es=g.ins[a];if(es.some(e=>ban.has(e))||[...F].some(e=>owner.get(e)===k&&!es.includes(e)))continue;
        for(let p=0;p<4;p++)next[p^g.labels[a]]+=dp[p];
      }dp=next;
    }
    let count=dp[profile];
    if(st&&profile===mainLabels){
      const M=groups.flatMap(g=>g.ins[2]);if(!M.some(e=>ban.has(e))&&[...F].every(e=>M.includes(e)))count++;
    }return count;
  }
  const rows=[],kept=new Set(),allFullWitnesses=[];let calls=0,nonaffine=0;
  const C0=11*m;
  for(let st=0;st<=1;st++){
    // Verify independent local parity differences, hence counts below are distinct parity supports too.
    let B=new Map();
    for(let g of groups)if(g!==j){let x=parity(g.ins[0])^parity(g.ins[1]);while(x){let k=x.toString(2).length-1;if(!B.has(k)){B.set(k,x);break;}x^=B.get(k);}}
    if(B.size!==m-1)throw Error('local response independence');
    const counts=Array.from({length:4},(_,p)=>possible(st,p));
    let f=counts.map((n,i)=>n>0n?i:-1).filter(i=>i>=0),rank=0;
    const ds=new Set(f.map(x=>x^f[0]));rank=ds.size===4?2:ds.size===2?1:ds.size===3?2:0;
    if(rank!==(st?2:1))throw Error('external rank');
    for(let p of f){
      let constants=rat(0n),coef=new Map();
      for(let c of priv){
        const es=U[c].filter(e=>inside.has(e)),table=[];
        for(let mask=0;mask<(1<<es.length);mask++){
          calls++;let F=new Set(),ban=new Set(),xs=[];for(let i=0;i<es.length;i++){let x=(mask>>i)&1;xs.push(x);(x?F:ban).add(es[i]);}
          if(possible(st,p,F,ban)>0n)table.push([1,...xs,F.size%2]);
        }
        const fitc=fit(table,es.length+1);if(!fitc){nonaffine++;throw Error('conditional private nonaffine');}
        constants=add(constants,fitc[0]);for(let i=0;i<es.length;i++)coef.set(es[i],fitc[i+1]);
      }
      let scale=constants[1];for(let x of coef.values())scale=scale/gcd(scale,x[1])*x[1];
      const W=new Map([...coef].map(([e,x])=>[e,Number(x[0]*(scale/x[1]))])),A0=Number(constants[0]*(scale/constants[1])),cost=es=>es.reduce((a,e)=>a+(W.get(e)||0),0);
      // Independent exact max weighted local response via profile DP (not generic determinant replay).
      let dp=[{v:0,es:[]},null,null,null];
      for(let g of groups){let next=[null,null,null,null];for(let a of opts(g,st))for(let t=0;t<4;t++)if(dp[t]){
        let es=g.ins[a],k=t^g.labels[a],v=dp[t].v+cost(es);
        if(!next[k]||next[k].v<v)next[k]={v,es:[...dp[t].es,...es]};}
        dp=next;
      }
      let ans=dp[p];if(st&&p===mainLabels){let es=groups.flatMap(g=>g.ins[2]),v=cost(es);if(!ans||ans.v<v)ans={v,es};}
      if(!ans||label(parity(ans.es))!==p)throw Error('profile weighted optimizer');
      const privateScore=wt(parity(ans.es)&privMask);
      if(A0+ans.v!==privateScore*Number(scale))throw Error('fit objective');
      const expected=st?(p===2?C0-2*m-1:p===1?C0-5:C0-4):(p===2?C0-2:C0-3);
      if(privateScore!==expected)throw Error('profile optimum '+JSON.stringify({st,p,privateScore,expected}));
      let full=[...ans.es,...(st?j.short.no:j.short.yes)],dg=new Uint8Array(2*C);
      for(let e of full){dg[triples[e][0]]++;dg[C+triples[e][1]]++;}
      if(dg.some(x=>x!==1)||full.length!==C)throw Error('actual representative PM');
      for(let e of ans.es)kept.add(e);allFullWitnesses.push(full);
      rows.push({st,profile:p,rank,count:counts[p].toString(),privateScore});
    }
  }
  if(rows.length!==5)throw Error('five profiles');
  // Verify global d actual two-edge pattern menu full, no direct affine fit.
  const D=U[extD];if(D.length!==2)throw Error('shared color d occurrence');
  let ds=new Set([0]);for(let g of groups){let next=new Set();for(let s of ds)for(let a of [0,1]){let mask=D.reduce((x,e,i)=>x|((g.full[a].includes(e)?1:0)<<i),0);next.add(s|mask);}ds=next;}
  if([...ds].sort().join(',')!=='0,1,2,3')throw Error('global shared color pattern');
  // Keep actual region witness union, outside path edges unchanged. Derive exact post face modes.
  function allowed(g,a){return g.ins[a].every(e=>kept.has(e));}
  let local=[[]];
  for(let g of groups){let next=[];for(let x of local)for(let a of [0,1])if(allowed(g,a))next.push([...x,...g.full[a]]);local=next;}
  const mainAllowed=groups.every(g=>allowed(g,2));if(mainAllowed)local.push(groups.flatMap(g=>g.full[2]));
  if(local.length!==5)throw Error('post face count');
  let best=null,S=new Set();
  for(let M of local){let dg=new Uint8Array(2*C);for(let e of M){dg[triples[e][0]]++;dg[C+triples[e][1]]++;if(inside.has(e)&&!kept.has(e))throw Error('deleted edge');}
    if(M.length!==C||dg.some(x=>x!==1))throw Error('post PM evidence');S.add(parity(M));if(!best||wt(parity(M))>wt(parity(best)))best=M;}
  if(S.size!==5||wt(parity(best))!==C)throw Error('post exact target');
  const cnt=new Uint8Array(N);for(let e of best)for(let j=0;j<3;j++)cnt[j*C+triples[e][j]]++;
  const Df=Array.from(cnt).filter(x=>(x&1)===0).length;if(Df||cnt.some(x=>x!==1))throw Error('physical target');
  return {m,C,N,keep,swaps:raw.swaps,inside:inside.size,external:ext.length,private:priv.length,profiles:rows,calls,nonaffine,globalDMenu:[...ds].sort(),prePM:(2n**BigInt(m)+1n).toString(),preSupport:(2n**BigInt(m)+1n).toString(),
    retainedInside:kept.size,deletedInside:inside.size-kept.size,postPM:local.length,postSupport:S.size,W:best.length,D:Df,allRowsOne:cnt.every(x=>x===1)};
}
for(let m of [8,16,32])text(replay(build(m)));
// Tiny exact weighted parity fingerprint control on the actual proper N=9 Latin K33.
// Independent edge evaluations, odd-field Fourier, polynomial interpolation and same-evaluation self-reduction.
(function weightedFingerprintControl(){
 const p=1009,mod=x=>((x%p)+p)%p,pow=(a,n)=>{let v=1;while(n){if(n&1)v=mod(v*a);a=mod(a*a);n>>=1;}return v;},inv=x=>{if(!mod(x))throw Error('inverse');return pow(mod(x),p-2);};
 const E=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++){let color=(i+j)%3;E.push({i,j,color,label:color===0?1:color===1?2:0,cost:(i*7+j*5+i*j*3+1)%7,X:2+3*i+j});}
 const dot=(x,y)=>{let z=x&y,a=0;while(z){a^=1;z&=z-1;}return a;};
 function det(M){
   let n=M.length,d=1;
   for(let i=0;i<n;i++){
     let r=i;while(r<n&&!M[r][i])r++;if(r===n)return 0;
     if(r!==i){[M[r],M[i]]=[M[i],M[r]];d=mod(-d);}
     const v=M[i][i];d=mod(d*v);const z=inv(v);
     for(let r=i+1;r<n;r++)if(M[r][i]){let c=mod(M[r][i]*z);for(let j=i;j<n;j++)M[r][j]=mod(M[r][j]-c*M[i][j]);}
   }return d;
 }
 function interpolate(ys){
   const D=ys.length-1,poly=new Array(D+1).fill(0);let diff=[...ys],basis=[1];
   for(let k=0;k<=D;k++){
     for(let i=0;i<basis.length;i++)poly[i]=mod(poly[i]+diff[0]*basis[i]);
     if(k===D)break;
     diff=diff.slice(1).map((x,i)=>mod(x-diff[i]));
     const next=new Array(basis.length+1).fill(0),iv=inv(k+1);
     for(let i=0;i<basis.length;i++){next[i]=mod(next[i]-k*basis[i]*iv);next[i+1]=mod(next[i+1]+basis[i]*iv);}basis=next;
   }return poly;
 }
 let determinantCalls=0;
 function coeff(L,R,b){
   const D=6*L.length,ys=[];
   for(let t=0;t<=D;t++){
     let a=0;
     for(let chi=0;chi<4;chi++){
       const M=L.map(i=>R.map(j=>{let e=E.find(e=>e.i===i&&e.j===j),v=mod(e.X*pow(t,e.cost));return dot(chi,e.label)?mod(-v):v;}));
       const d=det(M);determinantCalls++;a=mod(a+(dot(chi,b)?-d:d));
     }
     ys.push(mod(a*inv(4)));
   }
   return interpolate(ys);
 }
 const perm=a=>a.length<2?[a]:a.flatMap((x,i)=>perm(a.filter((_,j)=>i!==j)).map(p=>[x,...p]));
 const ref=perm([0,1,2]).map(P=>{
   let es=P.map((j,i)=>E.find(e=>e.i===i&&e.j===j)),b=es.reduce((a,e)=>a^e.label,0),cost=es.reduce((a,e)=>a+e.cost,0),sign=1;
   for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)if(P[i]>P[j])sign=-sign;
   return {es,b,cost,value:mod(es.reduce((a,e)=>mod(a*e.X),sign))};
 });
 let rows=[];
 for(let b=0;b<4;b++){
   const exact=new Array(19).fill(0),rs=ref.filter(x=>x.b===b);
   for(let r of rs)exact[r.cost]=mod(exact[r.cost]+r.value);
   let poly=coeff([0,1,2],[0,1,2],b);
   if(poly.some((x,i)=>x!==exact[i]))throw Error('Fourier/interpolation coefficient mismatch');
   let K=poly.findLastIndex(x=>x!==0),trueBest=rs.length?Math.max(...rs.map(r=>r.cost)):-1;
   if(K!==trueBest)throw Error('fixed trial max cost miss');
   if(K<0){rows.push({b,best:null});continue;}
   let L=[0,1,2],R=[0,1,2],bb=b,k=K,wit=[];
   while(L.length){
     let u=L[0],e=null;
     for(let v of R){let f=E.find(e=>e.i===u&&e.j===v),d=k-f.cost;if(d<0)continue;let next=coeff(L.slice(1),R.filter(x=>x!==v),bb^f.label);if(d<next.length&&next[d]){e=f;break;}}
     if(!e)throw Error('nonzero cofactor self-reduction');
     wit.push(e);bb^=e.label;k-=e.cost;L.shift();R=R.filter(x=>x!==e.j);
   }
   if(bb||k||wit.reduce((a,e)=>a^e.label,0)!==b||wit.reduce((a,e)=>a+e.cost,0)!==K)throw Error('weighted parity witness');
   rows.push({b,best:K,actual:K,witness:wit.map(e=>[e.i,e.j])});
 }
 text({weightedFingerprint:{field:p,degreeBound:18,determinantCalls,allCoefficientsMatch:true,profiles:rows}});
})();
