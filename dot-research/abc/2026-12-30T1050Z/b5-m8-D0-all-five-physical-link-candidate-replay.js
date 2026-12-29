"use strict";
const result=((report)=>{"use strict";
const ck=(x,m)=>{if(!x)throw Error(m);},pop=x=>{let n=0;while(x){x&=x-1;n++;}return n};
function adj(n,E){let A=Array.from({length:n},()=>[]);for(let[a,b]of E){A[a].push(b);A[b].push(a);}return A;}
let rooted=[[],["()"]];for(let n=2;n<=9;n++){
 let pool=[];for(let k=1;k<n;k++)for(let r of rooted[k])pool.push([r,k]);pool.sort((a,b)=>a[0].localeCompare(b[0]));
 let O=[];function rec(rem,min,V){if(rem===0){O.push("("+V.join("")+")");return;}if(V.length>=8)return;for(let i=min;i<pool.length;i++)if(pool[i][1]<=rem){V.push(pool[i][0]);rec(rem-pool[i][1],i,V);V.pop();}}
 rec(n-1,0,[]);rooted[n]=[...new Set(O)];
}
function decode(s){let E=[],stack=[],n=0;for(let c of s)if(c==="("){let v=n++;if(stack.length)E.push([stack[stack.length-1],v]);stack.push(v);}else stack.pop();return {n,E};}
function treeKey(G){let A=adj(G.n,G.E);if(A.some(x=>x.length>8))return null;function enc(v,p){return "("+A[v].filter(x=>x!==p).map(x=>enc(x,v)).sort().join("")+")";}return A.map((_,i)=>enc(i,-1)).sort()[0];}
let T=[];for(let n=2;n<=9;n++){let seen=new Set(),G=[];for(let s of rooted[n]){let g=decode(s),k=treeKey(g);if(k&&!seen.has(k)){seen.add(k);G.push(g);}}T[n]=G;}
function canonical(n,E){
 let A=adj(n,E),N=A.map(a=>new Set(a));
 function ref(C){while(true){let K=C.map((x,i)=>x+"|"+A[i].map(j=>C[j]).sort((a,b)=>a-b).join(",")),U=[...new Set(K)].sort(),D=K.map(k=>U.indexOf(k));if(new Set(D).size===new Set(C).size)return D;C=D;}}
 function rec(C){C=ref(C);let G=new Map();for(let i=0;i<n;i++){if(!G.has(C[i]))G.set(C[i],[]);G.get(C[i]).push(i);}if(G.size===n){let P=[...Array(n).keys()].sort((a,b)=>C[a]-C[b]),s="";for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)s+=N[P[i]].has(P[j])?"1":"0";return s;}
  let L=[...G.entries()].filter(([k,a])=>a.length>1).sort((a,b)=>a[1].length-b[1].length||a[0]-b[0])[0][1],best=null;for(let v of L){let D=C.slice();D[v]=n;let s=rec(D);if(best===null||s<best)best=s;}return best;
 }return rec(A.map(a=>a.length));
}
function valid(n,E){let A=adj(n,E),N=A.map(a=>new Set(a));for(let a=0;a<n;a++)for(let b of A[a])if(b>a&&A[a].some(c=>N[b].has(c)))return false;return true;}
let all=[];
for(let n=2;n<=9;n++){
 let G=T[n].map(g=>({...g,e:g.E.length})),by={};by[n-1]=G;
 for(let e=n;e<=8;e++){let prev=by[e-1]??[],seen=new Set(),O=[];for(let g of prev){let A=adj(n,g.E),N=A.map(a=>new Set(a));for(let a=0;a<n;a++)if(A[a].length<8)for(let b=a+1;b<n;b++)if(A[b].length<8&&!N[a].has(b)){let E=g.E.concat([[a,b]]);if(!valid(n,E))continue;let k=canonical(n,E);if(!seen.has(k)){seen.add(k);O.push({n,E,e});}}}by[e]=O;}
 all.push(...Object.values(by).flat());
}
function match(A){let memo=new Map([[0,0]]);function f(mask){if(memo.has(mask))return memo.get(mask);let p=31-Math.clz32(mask&-mask),M=mask^(1<<p),best=f(M);for(let q of A[p])if(M>>q&1)best=Math.max(best,1+f(M^(1<<q)));memo.set(mask,best);return best;}return f((1<<A.length)-1);}
for(let g of all)g.mu=match(adj(g.n,g.E));
let banks=[];function rec(target,rem,start,L,v,mu){if(!rem){banks.push({m:target,v,mu,L});return;}for(let i=start;i<all.length;i++){let g=all[i];if(g.e<=rem&&v+g.n<=16&&mu+g.mu<=8)rec(target,rem-g.e,i,L.concat(i),v+g.n,mu+g.mu);}}
for(let m=8;m<=8;m++)rec(m,m,0,[],0,0);
function packingBound(B){let E=[],v=0;for(let i of B.L){let G=all[i];E.push(...G.E.map(a=>a.map(x=>x+v)));v+=G.n;}let A=adj(v,E),F=A.map((a,i)=>{let N=new Set(a);for(let j of a)for(let k of A[j])if(k!==i)N.add(k);return [...N].reduce((m,x)=>m|(1<<x),0);});
 let c=0,p=Math.max(0,v-8),f=Math.max(0,8-v);function gen(i,Y,N){if(i===v){if(pop(Y)>=p)c++;return;}gen(i+1,Y,N);if(!(N>>i&1))gen(i+1,Y|1<<i,N|F[i]);}gen(0,0,0);return c*2**f;
}


let packs=[],packingExcluded={};for(let B of banks){B.up=packingBound(B);if(B.up>=17-B.m)packs.push(B);else packingExcluded[B.m]=(packingExcluded[B.m]||0)+1;}

function solve(B,all,limitPairs=20000,limitClauses=20000){
 const pop=x=>{let n=0;while(x){x&=x-1;n++;}return n},bp=x=>{let n=0;while(x){x&=x-1n;n++;}return n};
 let E=[],v=0;for(let i of B.L){let G=all[i];E.push(...G.E.map(a=>a.map(x=>x+v)));v+=G.n;}let A=Array.from({length:v},()=>[]);for(let [a,b]of E){A[a].push(b);A[b].push(a);}let dist=A.map((_,i)=>{let d=Array(v).fill(99),Q=[i];d[i]=0;for(let j=0;j<Q.length;j++)for(let x of A[Q[j]])if(d[x]===99){d[x]=d[Q[j]]+1;Q.push(x);}return d;});
 // Every outside component of an S square lies on the side opposite
// the matching darts of the parity to which it attaches.
let forbid=A.map((_,a)=>dist[a].map(x=>x<4));
let F2=[];for(let a=0;a<v;a++)for(let b=a+1;b<v;b++)if(dist[a][b]===2)F2.push((1<<a)|(1<<b));
 let conflict=dist.map(d=>d.reduce((m,x,j)=>m|(x===1||x===2?1<<j:0),0)),packs=[];function genP(i,mask,forbid){if(i===v){packs.push(mask);return;}genP(i+1,mask,forbid);if(!(forbid>>i&1))genP(i+1,mask|1<<i,forbid|conflict[i]);}genP(0,0,0);
 let Se=new Set(E.map(([a,b])=>(1<<a)|(1<<b))),groups=[];
 let r=17-B.m,PN=0,PL=0,CN=0,limited=false;
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){let A=E[i],B0=E[j];if(A.some(a=>B0.some(b=>a!==b&&dist[a][b]===2)))continue;let opt=[];for(let a of A)for(let b of B0)if(a!==b&&dist[a][b]!==1)opt.push((1<<a)|(1<<b));opt=[...new Set(opt)];if(!opt.length)return {kind:"excluded",pairNodes:PN,pairLeaves:PL,clauseNodes:CN};groups.push(opt);}
 function test(P,singles,needed,free){
  PL++;
  let pairMask=P.map(([a,b])=>(1<<a)|(1<<b)),bits=singles.map(a=>[0,1<<a]).concat(P.map(([a,b])=>[1<<a,1<<b]));let full=[];
  function gen(i,Y){if(i===bits.length){if(F2.some(z=>(Y&z)===z))return;full.push(Y);return;}for(let z of bits[i])gen(i+1,Y|z);}gen(0,0);
  if(!full.length)return null;
  let proj=full.slice(),extra=[];full=[];for(let y of proj)for(let k=0;k<2**free;k++){full.push(y);extra.push(k);}needed=17-B.m;
  let WM=[...Se].map(z=>{let M=0n;for(let i=0;i<full.length;i++)if((full[i]&z)===z)M|=1n<<BigInt(i);return M;});if(WM.some(x=>!x))return null;
  let R=(1n<<BigInt(full.length))-1n;for(let x of WM)R&=~x;
  if(bp(R)<needed)return null;
  
 let M=Array(v).fill(-1),coord=Array(v).fill(-1),V=v,t=0;
 for(let[a,b]of P){M[a]=b;M[b]=a;coord[a]=coord[b]=t++;}
 for(let a of singles){M[a]=V;M[V]=a;coord[a]=coord[V]=t++;V++;}
 let untouched=[];while(t<8){let a=V++,b=V++;M[a]=b;M[b]=a;coord[a]=coord[b]=t++;untouched.push([a,b]);}
 if(t!==8||V!==16||untouched.length!==free)throw Error("pair completion invariant");
 let physicalMasks=[],ALL=(1n<<BigInt(full.length))-1n;
 for(let a=0;a<v;a++){let L=0n;for(let i=0;i<full.length;i++)if(full[i]>>a&1)L|=1n<<BigInt(i);physicalMasks[a]=L;physicalMasks[M[a]]=ALL^L;}
 for(let h=0;h<untouched.length;h++){let[a,b]=untouched[h],L=0n;for(let i=0;i<full.length;i++)if(extra[i]>>h&1)L|=1n<<BigInt(i);physicalMasks[a]=L;physicalMasks[b]=ALL^L;}
 let CE=E.map(([a,b])=>[coord[a],coord[b]]),sd=A.map(a=>a.length),ME=Array(8);
 for(let a=0;a<16;a++)if(a<M[a])ME[coord[a]]=[a,M[a]];
 let HE=E.concat(ME),H=Array.from({length:16},()=>[]);
 for(let i=0;i<HE.length;i++){let[a,b]=HE[i];H[a].push([b,i]);H[b].push([a,i]);}
 const key=(a,b)=>a<b?a*16+b:b*16+a,dec=k=>[k>>4,k&15];
 let reqCache=new Map();for(let a=0;a<16;a++)for(let b=a+1;b<16;b++)reqCache.set(key(a,b),physicalMasks[a]&physicalMasks[b]&R);

// exact q=15/16 type-one multiset from unicyclic matching-contracted S graph
 let CBank=[],CBSeen=new Set(),C=[],dem=Array(8).fill(2),sd0=A.map(a=>a.length);
 let Gc=adj(8,CE),left=new Set([...Array(8).keys()]);
 while(left.size){let Q=[left.values().next().value];left.delete(Q[0]);for(let i=0;i<Q.length;i++)for(let z of Gc[Q[i]])if(left.delete(z))Q.push(z);if(Q.reduce((z,a)=>z+Gc[a].length,0)!==2*Q.length)return null;}
 let orient=[];
 function genCorner(e){
  if(e===E.length){if(dem.some(a=>a))return;
   // all genuine corners, or one artificial restored long S--M side
   let opts=[null];for(let i=0;i<E.length;i++)for(let h=0;h<2;h++)if(orient[i][h])opts.push([i,h]);
   for(let omit of opts){
    let K=[],occ=[],ok=true,omPair=null,omitId=null;
    for(let i=0;i<E.length;i++){let[a,b]=E[i],ks=[key(b,M[a]),key(a,M[b])],deg=[sd0[a],sd0[b]];
     for(let h=0;h<2;h++){let cnt=orient[i][h]-(omit&&omit[0]===i&&omit[1]===h?1:0);if(cnt===2&&deg[h]!==1||cnt&&!reqCache.get(ks[h])){ok=false;break;}for(let k=0;k<cnt;k++)occ.push([ks[h],i,h]);if(omit&&omit[0]===i&&omit[1]===h){omPair=ks[h];omitId=[i,h];}}
     if(!ok)break;
    }
    if(!ok)continue;occ.sort((a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2]);K=occ.map(z=>z[0]);let sig=occ.map(z=>z.join(":")).join(",")+"|"+omitId;if(CBSeen.has(sig))continue;CBSeen.add(sig);
    let masks=K.map(k=>reqCache.get(k));for(let i=0;i<K.length;i++){let n=K.filter(x=>x===K[i]).length;if(bp(masks[i])<n){ok=false;break;}}
    if(ok)CBank.push({K,masks,q:K.length,omPair,occ,omitId});
   }return;
  }
  let[a,b]=E[e],u=coord[a],w=coord[b];for(let x=0;x<=2;x++){let y=2-x;if(x>dem[u]||y>dem[w])continue;dem[u]-=x;dem[w]-=y;orient.push([x,y]);genCorner(e+1);orient.pop();dem[u]+=x;dem[w]+=y;}
 }
 genCorner(0);if(!CBank.length)return null;
 function quick(C,Q){let L=C.masks.map(z=>z&Q);if(L.some(z=>!z))return false;for(let i=0;i<L.length;i++){let n=C.K.filter(k=>k===C.K[i]).length;if(bp(L[i])<n)return false;}return true;}
 function possibleCorners(Q){return CBank.some(C=>quick(C,Q));}
 function possibleBlocks(W){
 let Q=W&R;
 let triples=[],byPair=new Map();
 for(let a=0;a<16;a++)for(let b=a+1;b<16;b++)if(M[a]!==b)for(let c=b+1;c<16;c++)if(M[a]!==c&&M[b]!==c){
  let mask=physicalMasks[a]&physicalMasks[b]&physicalMasks[c],B0=mask&R;if(!(B0&Q))continue;if(!([a,b,c].every(x=>{let Y=W&~physicalMasks[x];for(let y of [a,b,c])if(y!==x)Y&=physicalMasks[y];return !!Y;})))continue;
  let pp=[key(a,b),key(b,c),key(a,c)],third=[c,a,b],id=(1<<a)|(1<<b)|(1<<c),T={id,B:B0,mask,pp,third};triples.push(T);
  for(let h=0;h<3;h++){let p=pp[h];if(!byPair.has(p))byPair.set(p,[]);byPair.get(p).push({T,h});}
 }
 if(!triples.length)return false;let nodes=0;
 for(let C of CBank){
  if(!quick(C,Q))continue;
  let K=C.K,q=K.length,ALLK=(1<<q)-1,byKey=new Map();for(let j=0;j<q;j++){let k=K[j];if(!byKey.has(k))byKey.set(k,[]);byKey.get(k).push(j);}
  let cache=Array(q);
  // Generate all subsets of available corner occurrences, identifying exactly the left-over corner pairs.
  function subsets(T,skip=-1,required=-1,minimum=1){
   let J=T.pp.map((k,i)=>i===skip?[]:byKey.get(k)??[]),out=[];
   function rec(i,z,L){if(i===3){if(pop(z)>=minimum&&(required<0||(z>>required&1)))out.push({z,L});return;}
    if(i===skip){rec(i+1,z,L);return;}
    rec(i+1,z,L.concat(T.pp[i]));for(let a of J[i])rec(i+1,z|(1<<a),L);
   }rec(0,0,[]);return out;
  }
  function blocks(j){
   if(cache[j])return cache[j];
   let out=[],seen=new Set(),ks=K[j];
   for(let {T,h}of byPair.get(ks)??[]){
    for(let a of subsets(T,-1,j,1)){let code=T.id+"|"+a.z+"|"+a.L.join(",");if(!seen.has(code)){seen.add(code);out.push({z:a.z,L:[T],corner:a.L.map(p=>({p,T,unpaired:true})),bn:ALL,s:1,assign:[[T,a.z]]});}}
    for(let pure=0;pure<3;pure++)if(pure!==h){let k=T.pp[pure];
     for(let {T:U,h:hp}of byPair.get(k)??[]){
      if(U.id===T.id)continue;let bn=ALL&~(physicalMasks[T.third[pure]]&physicalMasks[U.third[hp]]),U0=W&bn;
      if(!(U0&R&T.B&~U.B)||!(U0&R&U.B&~T.B)||bp(U0&R)<9||WM.some(z=>!(z&U0)))continue;
      for(let a of subsets(T,pure,j,1))for(let b of subsets(U,hp,-1,1))if(!(a.z&b.z)){
       let zz=a.z|b.z,cc=a.L.map(p=>({p,T,unpaired:false})).concat(b.L.map(p=>({p,T:U,unpaired:false})));
       let code=[T.id,U.id].sort((a,b)=>a-b).join(",")+"|"+zz+"|"+[`${T.id}:${a.z}`,`${U.id}:${b.z}`].sort().join(",")+"|"+cc.map(c=>c.p+":"+c.T.id).sort().join(",")+"|"+bn;
       if(!seen.has(code)){seen.add(code);out.push({z:zz,L:[T,U],corner:cc,bn,s:0,assign:[[T,a.z],[U,b.z]],pure:k});}
      }
     }
    }
   }
   out.sort((a,b)=>pop(b.z)-pop(a.z));cache[j]=out;return out;
  }
  function priv(L,U){for(let i=0;i<L.length;i++){let z=U&R&L[i].B;for(let j=0;j<L.length;j++)if(i!==j)z&=~L[j].B;if(!z)return false;}return true;}
  
 function irred(L,U){
   for(let [a,b]of E)if(!(U&physicalMasks[a]&~physicalMasks[b])||!(U&physicalMasks[b]&~physicalMasks[a]))return false;
   if(physicalMasks.some(M=>!(U&M)))return false;
   for(let T of L){let P=[];for(let x=0;x<16;x++)if(T.id>>x&1)P.push(x);for(let x of P){let Y=U&~physicalMasks[x];for(let y of P)if(y!==x)Y&=physicalMasks[y];if(!Y)return false;}}
   return true;
 }
 function refineSelected(L,U){
  let reqs=L.map(T=>({id:T.id,mask:T.mask})),low=E.map(([a,b])=>({id:(1<<a)|(1<<b),mask:physicalMasks[a]&physicalMasks[b]}));
  while(true){
   if(!priv(L,U)||!irred(L,U)||bp(U&R)<9||WM.some(z=>!(z&U)))return null;
   let forcing=null;
   for(let i=0;i<reqs.length&&!forcing;i++)for(let j=0;j<low.length+i&&!forcing;j++){
    let a=reqs[i],b=j<low.length?low[j]:reqs[j-low.length];if(!(a.mask&b.mask&U))continue;
    let opts=[];
    for(let p=0;p<16;p++)if(a.id>>p&1)for(let q=0;q<16;q++)if(b.id>>q&1&&p!==q){
      let V=U&~(physicalMasks[p]&physicalMasks[q]);if(V===U||bp(V&R)<9||WM.some(z=>!(z&V))||!priv(L,V)||!irred(L,V))continue;
      if(!opts.includes(V))opts.push(V);
    }
    if(!opts.length)return null;
    if(opts.length===1)forcing=opts[0];
   }
   if(forcing)U=forcing;else return U;
  }
 }
const dec=p=>[p>>4,p&15];

// Each facial corner inserts one undirected adjacency in the physical incident-dart link.
// Known M and S darts, plus all selected C darts, are retained even when unset.
function rotation(L,blocks,states=null,corners=null){
 let G=Array.from({length:16},()=>new Map());
 function vertex(p,e){if(!G[p].has(e))G[p].set(e,[]);}
 function add(p,e,f){vertex(p,e);vertex(p,f);G[p].get(e).push(f);G[p].get(f).push(e);}
 function MId(p){return 8+coord[p];}function CId(T){return 16+T.id;}
 for(let p=0;p<16;p++){vertex(p,MId(p));for(let i=0;i<E.length;i++)if(E[i].includes(p))vertex(p,i);}
 for(let T of L)for(let p=0;p<16;p++)if(T.id>>p&1)vertex(p,CId(T));
 for(let [_,i,h]of C.occ){let a=E[i][h];add(a,i,MId(a));}
 if(C.omitId){let [i,h]=C.omitId,a=E[i][h];add(a,i,MId(a));}
 for(let B of blocks){
   for(let [T,z]of B.assign)for(let j=0;j<q;j++)if(z>>j&1){
    let [_,i,h]=C.occ[j],a=E[i][h],b=E[i][1-h];add(b,i,CId(T));add(M[a],MId(a),CId(T));
   }
   if(!B.s)for(let p of dec(B.pure))add(p,CId(B.L[0]),CId(B.L[1]));
 }
 if(states)for(let st of states){
   let ids=st.idx.map(j=>CId(corners[j].T)),P=st.points;
   if(st.kind==="cycle"){for(let h=0;h<P.length;h++)add(P[h],ids[(h+ids.length-1)%ids.length],ids[h]);}
   else{
     for(let h=1;h+1<P.length;h++)add(P[h],ids[h-1],ids[h]);
     let [i,h]=C.omitId,a=E[i][h],b=E[i][1-h],p=M[a];
     for(let [l,id]of [[P[0],ids[0]],[P.at(-1),ids.at(-1)]]){if(l===p)add(l,MId(l),id);else if(l===b)add(l,i,id);else throw Error("wrong long endpoint");}
   }
 }
 for(let g of G){
  if([...g.values()].some(N=>N.length>2||states&&N.length!==2))return false;
  let left=new Set(g.keys());while(left.size){let Q=[left.values().next().value];left.delete(Q[0]);for(let i=0;i<Q.length;i++)for(let f of g.get(Q[i]))if(left.delete(f))Q.push(f);
   if(Q.length<g.size&&Q.every(e=>g.get(e).length===2))return false;
  }
 }return true;
}
  function partitions(corners,profile,U,L,blocks){
   // Each no-M long face on the list is a simple 3/4/5-cycle; each MS long face is a simple path from the omitted pair.
   let types=profile===41?[["path",2,true],["cycle",4,false]]:profile===43?[["path",3,false],["cycle",3,true]]:profile===47?[["path",4,false]]:profile===44?[["cycle",3,true],["cycle",4,false]]:[["cycle",5,false]];
   function verifyAll(states){if(!rotation(L,blocks,states,corners))return false;
    let V=U;
    // Long face H actual comparison-saturated: three boundary comparisons forbid each pair of positives.
    for(let st of states)if(st.kind==="cycle"&&st.idx.length===3){let P=st.points;
      for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)V&=~((ALL^physicalMasks[P[i]])&(ALL^physicalMasks[P[j]]));
      for(let h=0;h<3;h++){let T=corners[st.idx[h]].T,edge=dec(corners[st.idx[h]].p),miss=P.find(p=>!edge.includes(p));if(miss===undefined||!(V&R&T.B&physicalMasks[miss]))return false;}
    }
    return bp(V&R)>=9&&WM.every(z=>z&V)&&priv(L,V)&&irred(L,V);
   }
   function rec(t,used,states){
    if(t===types.length)return used===(1<<corners.length)-1&&verifyAll(states);
    let[kind,n,unpaired]=types[t],startList=kind==="path"?dec(C.omPair):[...Array(16).keys()];
    for(let st of kind==="path"?[startList[0]]:startList){
     let term=kind==="path"?startList[1]:st,P=[st],ids=[],owners=new Set();
     function go(v,mask){
      if(ids.length===n){if(v!==term)return false;let T=ids.slice(),pts=kind==="cycle"?P.slice(0,-1):P.slice();
       if(kind==="path"&&n===2){let [u,w]=T.map(i=>corners[i].T);if(!(U&R&u.B&physicalMasks[term])||!(U&R&w.B&physicalMasks[st]))return false;}
       return rec(t+1,mask,states.concat({kind,idx:T,points:pts}));
      }
      for(let i=0;i<corners.length;i++)if(!(mask>>i&1)&&(!unpaired||corners[i].unpaired)&&!owners.has(corners[i].T.id)){
       let[a,b]=dec(corners[i].p),other=a===v?b:b===v?a:-1;if(other<0)continue;
       if(ids.length===n-1?other!==term:P.includes(other)||other===term)continue;
       ids.push(i);P.push(other);owners.add(corners[i].T.id);if(go(other,mask|1<<i))return true;owners.delete(corners[i].T.id);P.pop();ids.pop();
      }return false;
     }if(go(st,used))return true;
    }return false;
   }return rec(0,0,[]);
  }
  for(let profile of q===16?[44,48]:[41,43,47]){let a=profile===44?2:profile===47?4:3,singles=9-2*a,sole=profile===47||profile===48;
   function rec(used,L,U,np,ns,missing,selected){
    if(++nodes>1000000){limited=true;return false;}
    if(!rotation(L,selected))return false;
    if(np>a||ns>singles||pop(ALLK^used)>4*(a-np)+3*(singles-ns))return false;
    if(!priv(L,U)||bp(U&R)<9||WM.some(z=>!(z&U)))return false;
    if(L.length){let V=refineSelected(L,U);if(V===null)return false;U=V;}
    let deg=Array(16).fill(0);for(let z of missing){let[a,b]=dec(z.p);deg[a]++;deg[b]++;}if(deg.some((d,i)=>d>(sole?2:4)))return false;if(q===15){let[a,b]=dec(C.omPair);if(deg[a]>(sole?1:3)||deg[b]>(sole?1:3))return false;}
    if(used===ALLK)return np===a&&ns===singles&&partitions(missing,profile,U,L,selected);
    let avail=null,best=Infinity;
    for(let i=0;i<q;i++)if(!(used>>i&1)){
     let opts=blocks(i).filter(b=>!(b.z&used)&&(b.s?ns<singles:np<a)&&!b.L.some(T=>L.some(U=>T.id===U.id))&&(!sole||b.corner.every(z=>b.corner.filter(y=>y.T.id===z.T.id).length<=1)));
     if(!opts.length)return false;if(opts.length<best){best=opts.length;avail=opts;if(best===1)break;}
    }
    for(let b of avail){if(rec(used|b.z,L.concat(b.L),U&b.bn,np+1-b.s,ns+b.s,missing.concat(b.corner),selected.concat(b)))return true;if(limited)return false;}
    return false;
   }
   if(rec(0,[],W,0,0,[],[]))return true;if(limited)return false;
  }
 }
 return false;
 }
 let GG=[];for(let O of groups){if(O.some(z=>pairMask.includes(z)))continue;
   let M=[];for(let z of O){let b=0n;for(let i=0;i<full.length;i++)if((full[i]&z)!==z)b|=1n<<BigInt(i);if(!M.includes(b))M.push(b);}GG.push(M);
  }
  let seen=new Set(),W=(1n<<BigInt(full.length))-1n;
  const lits=[];for(let a=0;a<16;a++)lits.push(physicalMasks[a]);
  function noFour(U,Q){
   let masks=lits.map(L=>L&U),N=masks.length,F=Array(N).fill(0);
   if(masks.some(M=>!M))return false;
   let lower=[];for(let i=0;i<N;i++){let Z=masks[M[i]],k=0;for(let a=0;a<16;a++)if(a<M[a]&&(!(Z&masks[a])||!(Z&masks[M[a]])))k++;lower[i]=Math.min(16,2*k+1);if(WM.filter(z=>z&masks[i]).length+bp(Q&masks[i])<lower[i])return false;}
   for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(!(masks[i]&masks[j])){F[i]|=1<<j;F[j]|=1<<i;}
   function clique(mask,k,w){if(w>17)return true;while(mask){let a=31-Math.clz32(mask&-mask);mask^=1<<a;if(clique(mask&F[a],k+1,w+lower[a]))return true;}return false;}if(clique((1<<N)-1,0,0))return false;
   return true;
  }
  function clauses(W){
   if(++CN>limitClauses){limited=true;return null;}
   let Q=W&R;if(bp(Q)<needed||WM.some(x=>!(W&x))||!noFour(W,Q)||!possibleCorners(Q))return null;
   let key=W.toString();if(seen.has(key))return null;seen.add(key);
   let best=null,score=Infinity;
   for(let O of GG){if(O.some(b=>(W&b)===W))continue;let A=[...new Set(O.map(b=>W&b))].filter(X=>bp(X&R)>=needed&&WM.every(z=>X&z));
    if(!A.length)return null;A=A.filter((x,i)=>!A.some((y,j)=>j!==i&&(x&y)===x));let sc=A.reduce((a,x)=>a+bp(x&R),0);
    if(!best||A.length<best.length||A.length===best.length&&sc<score){best=A;score=sc;}
   }
   if(!best)return possibleBlocks(W)?W:null;
   for(let M of best.sort((a,b)=>bp(b&R)-bp(a&R))){let z=clauses(M);if(z!==null)return z;if(limited)return null;}return null;
  }
  let W2=clauses(W);if(W2!==null){let allowed=full.filter((_,i)=>W2>>BigInt(i)&1n),res=full.filter((_,i)=>(W2&R)>>BigInt(i)&1n);return {P,singles,allowed,res};}return null;
 }
 function canon(P,singles){
  let G=A.map(z=>z.map(x=>[x,1]));for(let [a,b]of P){G[a].push([b,2]);G[b].push([a,2]);}
  let color=Array(v).fill(0);for(let a of singles)color[a]=1;for(let [a,b]of P){color[a]=color[b]=2;}
  let left=new Set([...Array(v).keys()]),keys=[];
  while(left.size){let U=[left.values().next().value];left.delete(U[0]);for(let i=0;i<U.length;i++)for(let [x]of G[U[i]])if(left.delete(x))U.push(x);
   let n=U.length,idx=new Map(U.map((x,i)=>[x,i])),N=U.map(x=>G[x].map(([y,e])=>[idx.get(y),e])),C0=U.map(x=>color[x]),M=N.map(a=>new Map(a));
   function ref(C){while(true){let sig=C.map((x,i)=>x+"|"+N[i].map(([j,e])=>e+":"+C[j]).sort().join(",")),K=[...new Set(sig)].sort(),D=sig.map(x=>K.indexOf(x));if(new Set(D).size===new Set(C).size)return D;C=D;}}
   function rec(C){C=ref(C);let B=new Map();for(let i=0;i<n;i++){if(!B.has(C[i]))B.set(C[i],[]);B.get(C[i]).push(i);}if(B.size===n){let W=[...Array(n).keys()].sort((a,b)=>C[a]-C[b]),s=W.map(i=>C0[i]).join("")+"|";for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)s+=M[W[i]].get(W[j])??0;return s;}
    let L=[...B.entries()].filter(([k,a])=>a.length>1).sort((a,b)=>a[1].length-b[1].length||a[0]-b[0])[0][1],best=null;for(let x of L){let D=C.slice();D[x]=n;let s=rec(D);if(best===null||s<best)best=s;}return best;}
   keys.push(rec(C0));
  }return keys.sort().join("/");
 }
 let matchMemo=new Map([[0,0]]);
 function maxMatch(rem){if(matchMemo.has(rem))return matchMemo.get(rem);let a=31-Math.clz32(rem&-rem),M=rem^(1<<a),ans=maxMatch(M);for(let b=0;b<v;b++)if(M>>b&1&&!forbid[a][b])ans=Math.max(ans,1+maxMatch(M^(1<<b)));matchMemo.set(rem,ans);return ans;}
 for(let pairs=Math.max(0,v-8);pairs<=Math.floor(v/2);pairs++){
  let t0=v-pairs,free=8-t0,needed=Math.ceil(r/2**free);if(free!==0||packs.length<needed)continue;
  let P=[],singles=[],memo=new Set();
  function rec(rem,p,K){
   if(++PN>limitPairs){limited=true;return null;}
   if(K.length<needed||pop(rem)<2*p||maxMatch(rem)<p)return null;let key=canon(P,singles);if(memo.has(key))return null;memo.add(key);
   if(!p){let L=singles.concat([...Array(v).keys()].filter(i=>rem>>i&1));return test(P.slice(),L,needed,8-(v-pairs));}
   let avail=[...Array(v).keys()].filter(i=>rem>>i&1),a=avail[0],A=avail.filter(j=>!forbid[a][j]),rem2=rem^(1<<a);
   let choices=[];for(let b of A){let z=(1<<a)|(1<<b),L=K.filter(Y=>{let x=Y&z;return x===1<<a||x===1<<b;});if(L.length>=needed)choices.push({b,L});}
   choices.sort((a,b)=>b.L.length-a.L.length);
   for(let {b,L}of choices){P.push([a,b]);let q=rec(rem2^(1<<b),p-1,L);P.pop();if(q)return q;if(limited)return null;}
   if(pop(rem2)>=2*p){singles.push(a);let q=rec(rem2,p,K);singles.pop();if(q)return q;}return null;
  }
  let z=rec((1<<v)-1,pairs,packs);if(z){z.free=free;return {kind:"surv",pairNodes:PN,pairLeaves:PL,clauseNodes:CN,witness:z};}if(limited)return {kind:"inconclusive",pairNodes:PN,pairLeaves:PL,clauseNodes:CN};
 }
 return {kind:"excluded",pairNodes:PN,pairLeaves:PL,clauseNodes:CN};
}

let records=[];let count={components:all.length,initialBanks:banks.length,packingExcluded,packingSurvivors:packs.length,byM:{},pairNodes:0,pairLeaves:0,clauseNodes:0},survivors=[],inconclusive=[];
let progress=0;for(let B of packs.sort((a,b)=>a.v-b.v||a.m-b.m||a.up-b.up)){
 let q;if(B.L.length===2&&B.L.every(i=>all[i].n===4&&all[i].e===4&&adj(all[i].n,all[i].E).every(N=>N.length===2)))q={kind:'excluded',pairNodes:0,pairLeaves:0,clauseNodes:0,rule:'two-disjoint-S-squares-cap-annulus'};else q=solve(B,all,1000000,1000000);let Z=count.byM[B.m]??{surv:0,excluded:0,inconclusive:0};Z[q.kind]++;count.byM[B.m]=Z;for(let k of ["pairNodes","pairLeaves","clauseNodes"])count[k]+=q[k];
 if(q.kind==="surv"){let E=[],v=0;for(let i of B.L){let G=all[i];E.push(...G.E.map(a=>a.map(x=>x+v)));v+=G.n;}survivors.push({m:B.m,v:B.v,mu:B.mu,components:B.L.map(i=>[all[i].n,all[i].e]),E,witness:q.witness});}
 if(q.kind==="inconclusive")inconclusive.push(B);records.push({L:B.L,v:B.v,up:B.up,kind:q.kind,pairNodes:q.pairNodes,pairLeaves:q.pairLeaves,clauseNodes:q.clauseNodes,rule:q.rule??"explicit"});if(++progress%8===0||q.kind!=="excluded")report({i:progress,B,kind:q.kind,count,remaining:inconclusive.length});
}



return {count,records,survivors,inconclusive};
})(x=>console.error(JSON.stringify(x)));
console.log(JSON.stringify(result,null,2));
