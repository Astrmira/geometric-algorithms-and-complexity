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
  let constTerm=rat(0n),coeff=Array.from({length:keep},()=>rat(0n)),calls=0,feasiblePatterns=0,nonaffine=0,patternSizes={};
  for(let c=0;c<C;c++){
    const es=U[c],d=es.length;
    if(d<1||d>3)throw Error('color arity');
    const rows=[];
    for(let mask=0;mask<(1<<d);mask++){
      calls++;let F=[],ban=new Set(),xs=[];
      for(let j=0;j<d;j++){let v=(mask>>j)&1;xs.push(v);if(v)F.push(es[j]);else ban.add(es[j]);}
      let M=find(F,ban);if(M){feasiblePatterns++;rows.push([1,...xs,F.length%2]);}
    }
    const ft=fit(rows,d+1);if(!ft){nonaffine++;continue;}constTerm=add(constTerm,ft[0]);for(let j=0;j<d;j++)coeff[es[j]]=ft[j+1];
    patternSizes[rows.length]=(patternSizes[rows.length]||0)+1;
  }
  if(nonaffine)throw Error('strict carrier color not affine');
  let scale=constTerm[1];for(let x of coeff)scale=scale/gcd(scale,x[1])*x[1];
  const w=coeff.map(x=>Number(x[0]*(scale/x[1]))),scaledConst=Number(constTerm[0]*(scale/constTerm[1]));
  if(!w.every(Number.isSafeInteger)||!Number.isSafeInteger(scaledConst))throw Error('unsafe exact scale');
  // Exact integer Hungarian minimization on shifted allowed costs, safe forbidden big cost.
  const mx=Math.max(...w),mn=Math.min(...w),big=(C+1)*(mx-mn+1)+1,mat=Array.from({length:C},()=>new Float64Array(C).fill(big)),eid=Array.from({length:C},()=>new Int32Array(C).fill(-1));
  for(let e=0;e<keep;e++){let [l,r]=triples[e];if(eid[l][r]>=0)throw Error('parallel');mat[l][r]=mx-w[e];eid[l][r]=e;}
  const u=new Float64Array(C+1),v=new Float64Array(C+1),p=new Int32Array(C+1),way=new Int32Array(C+1);
  for(let i=1;i<=C;i++){
    p[0]=i;let j0=0,minv=new Float64Array(C+1).fill(Infinity),used=new Uint8Array(C+1);
    do{
      used[j0]=1;let i0=p[j0],delta=Infinity,j1=0;
      for(let j=1;j<=C;j++)if(!used[j]){
        const cur=mat[i0-1][j-1]-u[i0]-v[j];
        if(cur<minv[j]){minv[j]=cur;way[j]=j0;}
        if(minv[j]<delta){delta=minv[j];j1=j;}
      }
      for(let j=0;j<=C;j++)if(used[j]){u[p[j]]+=delta;v[j]-=delta;}else minv[j]-=delta;
      j0=j1;
    }while(p[j0]!==0);
    do{let j1=way[j0];p[j0]=p[j1];j0=j1;}while(j0);
  }
  let M=[],cost=0;
  for(let j=1;j<=C;j++){
    let i=p[j],e=eid[i-1][j-1];if(e<0||u[i]+v[j]!==mat[i-1][j-1])throw Error('weighted PM witness');
    M.push(e);cost+=mat[i-1][j-1];
  }
  for(let i=1;i<=C;i++)for(let j=1;j<=C;j++)if(u[i]+v[j]>mat[i-1][j-1])throw Error('dual infeasible');
  if(cost!==[...u.slice(1),...v.slice(1)].reduce((a,b)=>a+b,0))throw Error('duality');
  const score=scaledConst+M.reduce((a,e)=>a+w[e],0),cnt=new Uint8Array(N);
  for(let e of M)for(let c=0;c<3;c++)cnt[c*C+triples[e][c]]++;
  const odd=[...cnt.slice(2*C)].filter(x=>x&1).length,D=Array.from(cnt).filter(x=>(x&1)===0).length;
  if(score!==Number(scale)*odd||odd!==C||D||cnt.some(x=>x!==1))throw Error('actual optimum');
  // Independently trace actual allowed graph's main/local odd chains, derive support without materializing 2^m vectors.
  const H=Array.from({length:2*C},()=>[]);for(let e=0;e<keep;e++){let [l,r]=triples[e];H[l].push(e);H[C+r].push(e);}
  const other=(v,e)=>v<C?C+triples[e][1]:triples[e][0],L=Array.from({length:C},(_,i)=>i).filter(i=>H[i].length===3),
       R=Array.from({length:C},(_,i)=>C+i).filter(i=>H[i].length===3);
  if(L.length!==m||R.length!==m)throw Error('hub structure');
  let chains=[],groups=[],seen=new Set();
  for(let l of L){let ps=[];for(let e0 of H[l]){
    let e=e0,v=l,es=[];
    while(true){if(seen.has(e))throw Error('path repeat');seen.add(e);es.push(e);let w=other(v,e);
      if(H[w].length===3){if(!R.includes(w))throw Error('wrong terminal');ps.push({u:l,v:w,es});break;}
      if(H[w].length!==2)throw Error('path interior');e=H[w].find(f=>f!==e);v=w;}
  }ps.sort((a,b)=>a.es.length-b.es.length);if(ps.map(p=>p.es.length).join(',')!=='1,5,17'||ps[0].v!==ps[2].v)throw Error('path types');
    groups.push({u:l,short:ps[0],main:ps[1],long:ps[2]});chains.push(...ps);}
  if(seen.size!==keep)throw Error('unparsed edges');
  const loc=new Map(groups.map(g=>[g.short.v,g.u])),mainmap=new Map(groups.map(g=>[g.u,g.main.v]));
  let x=L[0],ss=new Set();while(!ss.has(x)){ss.add(x);x=loc.get(mainmap.get(x));}
  if(x!==L[0]||ss.size!==m||loc.size!==m||new Set(mainmap.values()).size!==m)throw Error('macro cycle');
  const parity=es=>es.reduce((a,e)=>a^(1n<<BigInt(triples[e][2])),0n),wt=x=>{let s=0;for(;x;x&=x-1n)s++;return s;};
  for(let i=0;i<chains.length;i++){let c=chains[i];c.id=i;c.yes=c.es.filter((_,j)=>!(j&1));c.no=c.es.filter((_,j)=>j&1);c.delta=parity(c.yes)^parity(c.no);}
  const base=chains.reduce((p,c)=>p^parity(c.no),0n),refP=groups.reduce((p,g)=>p^g.short.delta,base),target=(1n<<BigInt(C))-1n;
  if(refP!==target)throw Error('actual short-chain reference');
  let all=0n,local=[];
  for(let g of groups){const d=g.short.delta^g.long.delta;if(wt(d)!==2||(all&d))throw Error('local pair disjoint');local.push(d);all|=d;}
  const gm=groups.reduce((p,g)=>p^g.main.delta,base)^refP;
  if(wt(gm)!==2*m||(gm&all))throw Error('main pair set');
  function match(ids){
    const S=new Set(ids),es=chains.flatMap(c=>S.has(c.id)?c.yes:c.no),deg=new Uint8Array(2*C);
    for(let e of es){deg[triples[e][0]]++;deg[C+triples[e][1]]++;}if(deg.some(x=>x!==1))throw Error('mode PM');return parity(es);
  }
  if(match(groups.map(g=>g.main.id))!==(target^gm)||match(groups.map(g=>g.short.id))!==target)throw Error('mode check');
  for(let i=0;i<m;i++)if(match(groups.map((g,j)=>j===i?g.long.id:g.short.id))!==(target^local[i]))throw Error('local mode check');
  // All local pairs can co-occur, all main bad labels co-occur, cross cannot.
  const b=Math.floor(C/22),localPin=2n**BigInt(m-1);let choose=1n,near=0n;
  for(let i=0;i<=Math.floor(b/2);i++){if(i)choose=choose*BigInt(m-i+1)/BigInt(i);near+=choose;}
  const far=2n**BigInt(m)-near+1n;
  return {m,C,N,keep,swaps:raw.swaps,calls,feasiblePatterns,patternSizes,nonaffine,scale:String(scale),distinctCoeffs:[...new Set(w)].sort((a,b)=>a-b),
    PMsupport:(2n**BigInt(m)+1n).toString(),rank:m+1,b,core:4*m,localPin:localPin.toString(),far:far.toString(),
    refOdd,maxOdd:odd,dualChecked:true,score,physicalW:M.length,D,allRowsOne:cnt.every(x=>x===1)};
}
for(let m of [8,16,32])text(verify(build(m)));
// Actual proper native N=9 Latin K33 control for the strict affine minorant (b=1/3).
const graph=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)graph.push([i,j,(i+j)%3]);
const perm=a=>a.length<2?[a]:a.flatMap((x,i)=>perm(a.filter((_,j)=>i!==j)).map(p=>[x,...p]));
const pm=perm([0,1,2]).map(p=>p.map((j,i)=>3*i+j)),colors=Array.from({length:3},(_,i)=>graph.map((e,j)=>e[2]===i?j:-1).filter(x=>x>=0));
const menus=colors.map(es=>[...new Set(pm.map(M=>es.reduce((a,e,i)=>a|((M.includes(e)?1:0)<<i),0)))].sort((a,b)=>a-b));
if(menus.some(x=>x.join(',')!=='0,1,2,4,7'))throw Error('Latin color menu');
const vals=pm.map(M=>[...Array(3)].map((_,i)=>M.filter(e=>graph[e][2]===i).length%2).reduce((s,x)=>s+x,0));
text({minorantControl:{N:9,menus,oddCounts:vals,exactAffine:false,minorant:'f=(x1+x2+x3)/3',uniformOddLower:'1/3',optimumLower:'1/3',sumLower:1,provedWorstPackingD:6}});
