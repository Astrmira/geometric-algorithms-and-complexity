// Abstract finite arithmetic controls of the actual colored completion and restricted matching face.
// No external stock, no high-girth lift. Reads no files.
function build(t,m=t) {
  let n=2*t-1, root=0, leaf=i=>t-1+i;
  const inv=new Int32Array(2*t-1); inv[0]=0;
  for(let i=1;i<t-1;i++)inv[i]=n++;
  for(let i=t-1;i<2*t-1;i++)inv[i]=i;
  const macro=[], leafIn=[],leafOut=[];
  for(let i=0;i<t-1;i++)for(let j of [2*i+1,2*i+2]){
    let e={u:i,v:j};if(j>=t-1)leafIn[j-(t-1)]=e;macro.push(e);
  }
  for(let i=0;i<t-1;i++)for(let j of [2*i+1,2*i+2]){
    let e={u:inv[j],v:inv[i]};if(j>=t-1)leafOut[j-(t-1)]=e;macro.push(e);
  }
  if(n!==3*t-3||macro.length!==4*t-4)throw Error('macro count');
  for(let e of macro){e.a=n++;e.b=n++;}
  const h=n++, jstar=Math.floor(t/3), vstar=leaf(jstar);
  const neutral=Array.from({length:m},()=>[n++,n++,n++]);
  const C=n, triples=[];
  // Actual triple (left row, right row, color row), local IDs 0..C-1 per class.
  for(let i=0;i<C;i++)triples.push([i,i,i===h?vstar:i]);
  for(let e of macro){
    let col=e.v;
    if(leafIn.includes(e)){
      const i=leafIn.indexOf(e);
      col=i===jstar?h:leafOut[i].a;
    }
    triples.push([e.u,e.a,e.b],[e.a,e.b,col],[e.b,e.v,e.a]);
  }
  for(let [a,b,c] of neutral)triples.push([a,b,c],[b,c,a],[c,a,b]);
  const keep=triples.length;
  if(m){
    const e=macro[0];
    triples.push([e.a,neutral[0][1],e.b]);
    for(let i=0;i<m-1;i++)triples.push([neutral[i][0],neutral[i+1][1],neutral[i][1]]);
  }
  const old=triples.length, pair=(u,v,a,b)=>u+','+v+':'+a+','+b;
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
  const M=slots[0].length;
  if(M!==10*t-8+2*m||slots.some(a=>a.length!==M))throw Error('deficit count');
  for(let i=0;i<M;i++)triples.push(slots.map(a=>a[i]));
  let swaps=0;
  function has(u,v,a,b,pairs){
    return u<v?pairs.has(pair(u,v,a,b)):pairs.has(pair(v,u,b,a));
  }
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
      for(let u=0;u<3;u++)if(u!==v){
        if(has(u,v,e[u],f[v],s.pairs)||has(u,v,f[u],e[v],s.pairs))continue outer;
      }
      j=k;break;
    }
    if(j<0)throw Error('swap candidate absent');
    [triples[i][v],triples[j][v]]=[triples[j][v],triples[i][v]];
    if(++swaps>10*M)throw Error('swap cap');
  }
  st=stats();
  if(triples.length!==3*C||st.deg.flatMap(a=>Array.from(a)).some(x=>x!==3)||[...st.pairs.values()].some(x=>x!==1))throw Error('final cubic/proper failure');
  // Actual incidence connectivity (all 3C row IDs and all 3C material edge IDs).
  const N=3*C,adj=Array.from({length:2*N},()=>[]);
  for(let i=0;i<N;i++)for(let c=0;c<3;c++){const r=c*C+triples[i][c];adj[r].push(N+i);adj[N+i].push(r);}
  const Q=[0],seen=new Set(Q);for(let j=0;j<Q.length;j++)for(let x of adj[Q[j]])if(!seen.has(x)){seen.add(x);Q.push(x);}
  if(seen.size!==2*N)throw Error('native disconnected');
  return {t,m,C,N,triples,keep,old,swaps};
}
// Independent literal retained-edge graph parser. No intended leaf, template or colors are used for choosing matching.
function face(z) {
  const {C,triples,keep}=z, L=Array.from({length:C},()=>[]),adj=Array.from({length:2*C},()=>[]);
  for(let e=0;e<keep;e++){
    let [u,v,c]=triples[e];L[u].push(e);adj[u].push(C+v);adj[C+v].push(u);
  }
  const comps=[],seen=new Set();
  for(let i=0;i<2*C;i++)if(!seen.has(i)){
    const Q=[i];seen.add(i);for(let j=0;j<Q.length;j++)for(let x of adj[Q[j]])if(!seen.has(x)){seen.add(x);Q.push(x);}
    comps.push(Q.filter(x=>x<C).sort((a,b)=>a-b));
  }
  const p=(es)=>es.reduce((a,e)=>a^(1n<<BigInt(triples[e][2])),0n);
  const menus=[];
  for(let left of comps){
    const used=new Uint8Array(C),sel=[],out=new Map();let count=0,first=null;
    // At each actual prefix verify existence of a perfect extension by augmenting matching.
    function feasible(k) {
      const mat=new Int32Array(C).fill(-1);
      function aug(u,mark){
        for(let ei of L[u]){
          let v=triples[ei][1];if(used[v]||mark[v])continue;mark[v]=1;
          if(mat[v]<0||aug(mat[v],mark)){mat[v]=u;return true;}
        }
        return false;
      }
      for(let j=k;j<left.length;j++)if(!aug(left[j],new Uint8Array(C)))return false;
      return true;
    }
    function rec(k){
      if(k===left.length){count++;let q=p(sel);if(!first)first=[...sel];if(!out.has(q))out.set(q,[...sel]);return;}
      for(let ei of L[left[k]]){
        let v=triples[ei][1];if(used[v])continue;used[v]=1;sel.push(ei);
        if(feasible(k+1))rec(k+1);
        sel.pop();used[v]=0;
      }
    }
    rec(0);if(!count)throw Error('no PM component');
    menus.push({count,out,first});
  }
  let total=1n, support=new Map([[0n,[]]]),center=0n,centerEdges=[];
  for(let m of menus){
    total*=BigInt(m.count);center^=p(m.first);centerEdges.push(...m.first);
    const next=new Map();
    for(let [a,x] of support)for(let [b,y] of m.out)if(!next.has(a^b))next.set(a^b,[...x,...y]);
    support=next;
  }
  const target=(1n<<BigInt(C))-1n,bits=x=>Array.from({length:C},(_,i)=>i).filter(i=>(x>>BigInt(i))&1n);
  const w=x=>bits(x).length, basis=[];
  for(let v of support.keys()){
    let h=v^center;for(let b of basis)if((h>>BigInt(b.p))&1n)h^=b.v;
    if(h){let k=bits(h).at(-1);basis.push({p:k,v:h});basis.sort((a,b)=>b.p-a.p);}
  }
  const poss=new Set(),K=Array.from({length:C},()=>new Set());let radius=0,diam=0;
  for(let v of support.keys()){
    let d=bits(v^center);radius=Math.max(radius,d.length);
    for(let i of d)poss.add(i);
    for(let i of d)for(let j of d)if(i!==j)K[i].add(j);
    for(let v2 of support.keys())diam=Math.max(diam,w(v^v2));
  }
  let rest=new Set(poss),degeneracy=0;
  while(rest.size){
    let j=-1,a=Infinity;
    for(let i of rest){let d=[...K[i]].filter(x=>rest.has(x)).length;if(d<a){a=d;j=i;}}
    degeneracy=Math.max(degeneracy,a);rest.delete(j);
  }
  // Fixed finite hash replay from the acquired support-size certificate (not a stochastic proof).
  const cap=1+C*2**degeneracy,q=Math.ceil(Math.log2(20*cap)),mask=(1<<q)-1;
  let seed=0x972eb479;const rnd=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0;};
  const hashcol=Array.from({length:C},()=>rnd()&mask),hash=v=>bits(v).reduce((a,i)=>a^hashcol[i],0);
  const survivors=[...support.keys()].filter(v=>hash(v)===hash(target));
  if(survivors.length!==1||survivors[0]!==target)throw Error('fixed hash collision/target missing');
  const ans=support.get(survivors[0]),rowcounts=new Int32Array(3*C);
  for(let e of ans)for(let c=0;c<3;c++)rowcounts[c*C+triples[e][c]]++;
  const D=Array.from(rowcounts).filter(v=>(v&1)===0).length;
  if(ans.length!==C||D||rowcounts.some(x=>x!==1))throw Error('actual exact verification');
  return {t:z.t,m:z.m,C,N:z.N,keep,old:z.old,swaps:z.swaps,
   comps:comps.length,localPMcounts:menus.map(m=>m.count),PMcount:total.toString(),paritySupport:support.size,
   affineRank:basis.length,centerToTarget:w(center^target),radius,diam,degeneracy,cap,q,hashSurvivors:survivors.length,
   weight:ans.length,D,allActualRowsOne:rowcounts.every(x=>x===1)};
}
for(let t of [8,16,32])text(face(build(t)));