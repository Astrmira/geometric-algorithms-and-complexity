 const allow=(u,v)=>pairProduct(u.A,v.B)&&(!crosses(u.A,v.B,C.n)||pairProduct(v.A,u.B));
 const banks=D.by.map((L,e)=>L.map(({k})=>{const x=D.X[k],f=x.i===e?x.j:x.i,[a,b]=C.E[e],[c,d]=C.E[f];return{k,choices:[{A:[a,c],B:[b,d]},{A:[a,d],B:[b,c]}]};}));
 for(const L of banks)for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++)for(let a=0;a<2;a++)for(let b=0;b<2;b++){
  const u=L[i].choices[a],v=L[j].choices[b];if(!allow(u,v)&&!allow(v,u)){const p=2*L[i].k+a,q=2*L[j].k+b;add(p,q^1);add(q,p^1);clauses.push([L[i].k,a,L[j].k,b]);}
 }
 return{g,rg,k,banks,allow,units,clauses};
}

function WsignWide(C,H,D,sign,withRotation=false){
 const{n,E,G}=C,{X,by}=D,t=X.length,W=[],rays=Array.from({length:n+t},()=>[]),coords=G.P.concat(X.map(x=>x.p));
 for(let i=0;i<E.length;i++)if(H[i]){
  const[a,b]=E[i],L=by[i],path=[{v:a,l:2*a},...L.map(x=>({v:n+x.k,l:2*(n+x.k)+(x.sec?sign[x.k]:0)})),{v:b,l:2*b}];
  for(let j=1;j<path.length;j++){const u=path[j-1],v=path[j],U=u.l,V=v.v<n?v.l:v.l^1;W.push([U,V]);if(withRotation){rays[u.v].push({to:phys(n,V),vec:ray(coords[u.v],G.P[b]),pole:U&1,target:b});rays[v.v].push({to:phys(n,U),vec:ray(coords[v.v],G.P[a]),pole:V&1,target:a});}}
 }
 if(!withRotation)return W;
 const rot=Array.from({length:n+2*t},()=>[]);
 for(let a=0;a<n;a++)rot[a]=rays[a].sort((x,y)=>dist(a,x.target,n)-dist(a,y.target,n)).map(x=>x.to);
 for(let k=0;k<t;k++){const L=rays[n+k].sort((x,y)=>angle(x.vec,y.vec)),i=L.findIndex((x,i)=>x.pole===1&&L[(i+3)%4].pole===0),O=L.slice(i).concat(L.slice(0,i));ok(i>=0&&L.length===4&&O[0].pole===1&&O[1].pole===1&&O[2].pole===0&&O[3].pole===0,'split wrong');const p=n+2*k,q=p+1;rot[q]=[O[0].to,O[1].to,p];rot[p]=[O[2].to,O[3].to,q];}
 return{W,rot,t};
}

function testWide(C,H,W,t){
 const n=C.n,N=2*(n+t),g=Array.from({length:N},()=>[]);
 for(const[a,b]of W){g[a].push(b^1);g[b].push(a^1)}
 for(let a=0;a<n;a++){
  const Q=[2*a],V=new Uint8Array(N);V[2*a]=1;
  for(let k=0;k<Q.length;k++)for(const l of g[Q[k]])if(!V[l]){V[l]=1;Q.push(l)}
  if(V[2*a+1])return 1;
  for(let b=a+1;b<n;b++){const e=C.idx.get(key(a,b));if(V[2*b+1]){if(!H[e])return 2;}else ok(!H[e],'original demand lost')}
 }
 return 0;
}

function nineSolve(){
 const C=contextWide(9),S={count:0,orbitCount:0,satFail:[],firstCycle:[],firstStraight:0,solved:0,unresolved:[],physicalEdges:0,maxT:0,satCalls:0,trials:0},examples=[];
 let seed=0xa42f8e71;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};
 const R=run9((a,b,c,M)=>{
  S.count++;const x=a+b*4096+c*16777216,H=Array.from({length:36},(_,i)=>Math.floor(x/2**i)%2),D=stockWide(C,H);ok(D,'local fail');
  const orbit=new Set(M.perm.map(P=>P[0][a]+P[1][b]+P[2][c])).size;S.orbitCount+=orbit;
  const F=makeWide(C,H,D);let sign=sat(F);S.satCalls++;
  if(!sign){S.satFail.push({x,E:C.E.filter((_,i)=>H[i]),orbit});return;}
  const cy=precedence(F,sign);if(cy)S.firstCycle.push({x,cy});
  let solved=testWide(C,H,WsignWide(C,H,D,sign),D.X.length)===0;S.trials++;
  if(solved)S.firstStraight++;
  if(!solved){
   for(let j=0;j<80&&!solved;j++){const L=Array.from({length:F.k*2},(_,i)=>i);for(let k=L.length-1;k>0;k--){const u=Math.floor(rand()*(k+1));[L[k],L[u]]=[L[u],L[k]]}
     const x=sat(F,[],L);S.satCalls++;if(x){S.trials++;if(testWide(C,H,WsignWide(C,H,D,x),D.X.length)===0){solved=true;sign=x;}}}
   if(D.flex.length<=15)for(let m=0;m<1<<D.flex.length&&!solved;m++){
    const x=D.X.map(q=>q.def);for(let i=0;i<D.flex.length;i++)x[D.flex[i]]=+(!!(m&(1<<i)));
    if(F.clauses.some(([i,a,j,b])=>x[i]===a&&x[j]===b))continue;
    S.trials++;if(testWide(C,H,WsignWide(C,H,D,x),D.X.length)===0){solved=true;sign=x;}
   }
  }
  if(solved){const {W,rot,t}=WsignWide(C,H,D,sign,true);const q=sphere(9,t,W,rot);ok(testWide(C,H,W,t)===0,'verify');S.solved++;S.physicalEdges+=q.physicalEdges;S.maxT=Math.max(S.maxT,t);}
  else S.unresolved.push({x,orbit,flex:D.flex.length,cross:D.X.length,E:C.E.filter((_,i)=>H[i]),sign});
  if(S.count%500===0)console.error(JSON.stringify({count:S.count,solved:S.solved,unresolved:S.unresolved.length,satFail:S.satFail.length,firstCycle:S.firstCycle.length}));
 });
 ok(S.orbitCount===R.irreducible,'orbit count');return{...R,...S};
}


function controls(n){
 const C=contextWide(n),idx=C.idx,E=C.E,checks=[];
 function check(H,R){
  for(const {i,j,need0,need1} of C.X)if(H[i]&&H[j]&&!(H[need0[0]]&&H[need0[1]])&&!(H[need1[0]]&&H[need1[1]]))return 1;
  for(let a=0;a<n;a++)for(let s0=1;s0<n-3;s0++){let s=(a+s0)%n,ra=R[a],rs=R[s];for(let b0=s0+1;b0<n-2;b0++){
   let b=(a+b0)%n;if(!(ra>>b&1))continue;let rb=R[b],c=false,d=false;
   for(let c0=b0+1;c0<n;c0++){let i=(a+c0)%n;if(!(rs>>i&1))continue;
    if(c&&!(rb>>i&1))return 2;
    if(!(ra>>i&1))c=true;if(!(rb>>i&1))d=true;
   }
  }}
  for(let a=0;a<n-4;a++)for(let c=a+2;c<n-2;c++)for(let e=c+2;e<n;e++){
   if((R[a]>>c&1)||(R[a]>>e&1)||(R[c]>>e&1))continue;
   let N=R[a]&R[c]&R[e],I=N&(((1<<c)-1)^((1<<(a+1))-1)),J=N&(((1<<e)-1)^((1<<(c+1))-1)),K=N&(((1<<n)-1)^((1<<(e+1))-1)|((1<<a)-1));
   // Parentheses on K: retain neighbor intersection with circular complement arc.
   K=N&(((((1<<n)-1)^((1<<(e+1))-1)))|((1<<a)-1));
   if(!I||!J||!K)continue;
   let u=I;while(u){let v=u&-u,i=31-Math.clz32(v);u&=~v;if(R[i]&(J|K))return 3;}u=J;while(u){let v=u&-u,i=31-Math.clz32(v);u&=~v;if(R[i]&K)return 3;}
  }return 0;
 }
 const cross=C.X.map(x=>[x.i,x.j]),ends=E.map(([a,b])=>(1<<a)|(1<<b));
 function reduction(H,R){
  // parentheses correction; actual check below.
  for(let i=0;i<n;i++){let j=(i+1)%n;if(((R[i]^R[j])&~(1<<i|1<<j))===0)return 1;}
  const P=E.map((_,i)=>i),find=i=>P[i]===i?i:P[i]=find(P[i]),merge=(i,j)=>{P[find(i)]=find(j)};
  for(let[i,j]of cross)if(H[i]&&H[j])merge(i,j);const L=new Map;
  for(let i=0;i<E.length;i++)if(H[i]){let a=find(i);L.set(a,(L.get(a)||0)|ends[i]);}
  const full=(1<<n)-1,Q=[...L.values()];if(Q.includes(full))return 0;
  function bad(A,B){if(pc(A&B)>=3)return true;let x=A;while(x){const v=x&-x,i=31-Math.clz32(v);x&=~v;let y=x;while(y){let w=y&-y,j=31-Math.clz32(w);y&=~w;let I=((1<<j)-1)^((1<<(i+1))-1),O=full&~(I|v|w);if((B&I)&&(B&O))return true;}}return false;}
  while(true){let pair=null;outer:for(let i=0;i<Q.length;i++)for(let j=0;j<i;j++)if(bad(Q[i],Q[j])){pair=[i,j];break outer;}if(!pair)return 2;let[i,j]=pair,T=Q[i]|Q[j];if(T===full)return 0;Q.splice(i,1);Q.splice(j,1);Q.push(T);}
 }
 // test against small original forbidden predicates
 
 return{C,check,reduction};
}
function stress(n,total){
 const{C,check,reduction}=controls(n),{E}=C,stats={n,total,accepted:0,twin:0,cluster:0,irreducible:0,firstStraight:0,solved:0,failed:[],satFail:[],cycles:[],physicalEdges:0};let seed=0x213792b5+n;
 const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};
 let H=E.map(()=>true),R=new Uint32Array(n);for(let a=0;a<n;a++)R[a]=((1<<n)-1)^(1<<a);
 const set=(i,b)=>{const[u,v]=E[i];if(b){R[u]|=1<<v;R[v]|=1<<u;}else{R[u]&=~(1<<v);R[v]&=~(1<<u);}H[i]=b;};
 let uniq=new Set;
 for(let k=0;k<total;k++){
  let i=Math.floor(rand()*H.length),b=!H[i];set(i,b);
  if(check(H,R)){set(i,!b);continue;}
  stats.accepted++;
  if(k%10000===0){console.error(n,k,stats.irreducible,stats.failed.length,stats.satFail.length);}
  const d=reduction(H,R);if(d===1){stats.twin++;continue;}if(d===2){stats.cluster++;continue;}
  const s=H.map(x=>+x).join('');if(uniq.has(s))continue;uniq.add(s);stats.irreducible++;
  const D=stockWide(C,H),F=makeWide(C,H,D);let S=sat(F);if(!S){stats.satFail.push(E.filter((_,i)=>H[i]));if(stats.satFail.length>=8)break;continue;}
  const cy=precedence(F,S);if(cy)stats.cycles.push({E:E.filter((_,i)=>H[i]),cy});let solved=!testWide(C,H,WsignWide(C,H,D,S),D.X.length);
  if(solved)stats.firstStraight++;
  for(let j=0;j<60&&!solved;j++){let O=Array.from({length:2*F.k},(_,i)=>i);for(let k=O.length-1;k>0;k--){let u=Math.floor(rand()*(k+1));[O[k],O[u]]=[O[u],O[k]];}let s=sat(F,[],O);if(s&&!testWide(C,H,WsignWide(C,H,D,s),D.X.length)){S=s;solved=true;}}
  if(solved){let {W,rot,t}=WsignWide(C,H,D,S,true);stats.physicalEdges+=sphere(n,t,W,rot).physicalEdges;stats.solved++;}
  else {stats.failed.push({E:E.filter((_,i)=>H[i]),flex:D.flex.length,cross:D.X.length});if(stats.failed.length>=5)break;}
  // restart occasionally rather than confound mutation connectivity with random coverage
  if(k%5000===0)for(let i=0;i<H.length;i++)set(i,true);
 }
 return stats;
}

function rowChains(m){
 const L=[[]];function compatible(A,B){for(let i=0;i<m;i++)if(A>>i&1)for(let j=i+1;j<m;j++)if(B>>j&1&&(!(A>>j&1)||!(B>>i&1)))return false;return true;}
 function rec(Q){for(let b=1;b<1<<m;b++)if(!Q.includes(b)&&Q.every(a=>compatible(a,b))){let R=Q.concat(b);L.push(R);rec(R);}}rec([]);return L;
}

function compatible(m,i,j,a,b){
 const n=2*m,x=2*i+1,y=2*j+1;
 const cross=(a,b,c,d)=>a!==c&&a!==d&&b!==c&&b!==d&&(((c-a+n)%n)<((b-a+n)%n))!==(((d-a+n)%n)<((b-a+n)%n));
 for(let h=0;h<m;h++)if(a>>h&1)for(let k=0;k<m;k++)if(b>>k&1){
  let u=(i+1+h)%m,v=(j+1+k)%m;
  if(cross(x,2*u,y,2*v)&&(!(a>>( (v-i-1+m)%m)&1)||!(b>>((u-j-1+m)%m)&1)))return false;
 }return true;
}

const comb=(n,k)=>{let L=[];function go(A,i){if(A.length===k){L.push(A);return;}for(let j=i;j<=n-k+A.length;j++)go(A.concat(j),j+1);}go([],0);return L;};

const forbidCache=new Map;
function forbid({n,H}){
 if(!forbidCache.has(n)){
  const F=[],G=[];for(let V of comb(n,5))for(let r=0;r<5;r++)for(let d of[1,-1])F.push(Array.from({length:5},(_,j)=>V[(r+d*j+10)%5]));
  for(let V of comb(n,6))for(let j of[0,1])G.push([...V.filter((_,i)=>i%2===j),...V.filter((_,i)=>i%2!==j)]);
  forbidCache.set(n,[F,G]);
 }
 const[F,G]=forbidCache.get(n);
 for(let[a,s,b,c,e]of F)if(H[a][b]&&H[s][c]&&H[s][e]&&!H[a][c]&&!H[b][e])return 5;
 for(let[a,b,c,x,y,z]of G)if(!H[a][b]&&!H[a][c]&&!H[b][c]&&H[a][x]&&H[a][y]&&H[a][z]&&H[b][x]&&H[b][y]&&H[b][z]&&H[c][x]&&H[c][y]&&H[c][z]&&(H[x][y]||H[x][z]||H[y][z]))return 6;
 return 0;
}

function collapse({n,H,E}){
 for(let i=0;i<n;i++){let j=(i+1)%n,yes=true;for(let v=0;v<n;v++)if(v!==i&&v!==j&&H[i][v]!==H[j][v]){yes=false;break;}if(yes)return H[i][j]?1:2;}
 const L=E.map(e=>new Set(e));function merge(A,B){if([...A].filter(x=>B.has(x)).length>=3)return true;let AA=[...A],BB=[...B];for(let i=0;i<AA.length;i++)for(let j=i+1;j<AA.length;j++)for(let k=0;k<BB.length;k++)for(let l=k+1;l<BB.length;l++)if(crosses([AA[i],AA[j]],[BB[k],BB[l]],n))return true;return false;}
 while(true){let p=null;outer:for(let i=0;i<L.length;i++)for(let j=0;j<i;j++)if(merge(L[i],L[j])){p=[i,j];break outer;}
  if(!p)return 3;let[i,j]=p,B=new Set([...L[i],...L[j]]);if(B.size===n)return 0;L.splice(i,1);L.splice(j,1);L.push(B);
 }
}

const Hard=[]; const independent={properCertificates:0,coverEdges:0,clusterPairs:0,alternatingTests:0,hardForbidTests:0,hardCollapse:0,rowChains:0,dihedral:0};
function coreFilter4(){
 const m=4,R=rowChains(m),B=R.length,P={},S={tuples:0,canonical:0,large:0,maxFull:0,maxProper:0,byN:{}},cache=new Map;
 const idx=new Map(R.map((A,i)=>[A.join(','),i])),rev=A=>{let b=0;for(let i=0;i<m;i++)if(A>>i&1)b|=1<<(m-1-i);return b;},ref=R.map(A=>idx.get(A.slice().reverse().map(rev).join(',')));
  // Independent bank enumeration by extremum chains: the extrema weakly
 // decrease, with strict change because equal extrema force equal rows.
 const Bext=Array.from({length:m},(_,a)=>Array.from({length:m-a},(_,d)=>[a,a+d])).flat(),bank=[];
 const bitsA=a=>Array.from({length:m},(_,i)=>i).filter(i=>a>>i&1);
 const bankMasks=Bext.map(([a,b])=>Array.from({length:1<<m},(_,z)=>z).filter(z=>z&&bitsA(z)[0]===a&&bitsA(z).at(-1)===b));
 function seq(Q,last){bank.push(Q.join(','));for(let k=0;k<Bext.length;k++){const [a,b]=Bext[k];if(last&&(a>last[0]||b>last[1]||a===last[0]&&b===last[1]))continue;
  for(let z of bankMasks[k]){if(Q.every(w=>bitsA(w).every(u=>bitsA(z).every(v=>u>=v||!!(w>>v&1)&&!!(z>>u&1)))))seq(Q.concat(z),[a,b]);}
 }}
 seq([],null);ok(bank.length===R.length&&new Set(bank).size===bank.length&&R.every(A=>bank.includes(A.join(','))),'independent row bank');independent.rowChains=bank.length;
 // Every symbolic gap-chain symmetry is the exact relabeling of its actual
 // K-contact endpoints. The reflections reverse old root and K column order.
 for(let r=0;r<m;r++)for(let j=0;j<m;j++)for(let A of R)for(let x=0;x<A.length;x++)for(let h of bitsA(A[x])){
  let i=(r-j+m)%m,root=A.length-1-x,hh=m-1-h,oldAnchor=(j+1+h)%m,newAnchor=(r+1-oldAnchor+m)%m;
  ok(!!(R[ref[idx.get(A.join(','))]][root]>>hh&1)&&newAnchor===(i+1+hh)%m,'reflect gap contacts');independent.dihedral++;
  i=(j-r+m)%m;ok(((oldAnchor-r+m)%m)===(i+1+h)%m,'rotate gap contacts');independent.dihedral++;
 }

 function canonical(T){let code=T.reduce((a,b)=>a*B+b,0);for(let r=0;r<m;r++){let x=0,y=0;for(let i=0;i<m;i++){x=x*B+T[(i+r)%m];y=y*B+ref[T[(r-i+m)%m]];}if(x<code||y<code)return false;}return true;}
 function fullCluster(L,n){
  let E=[],K=[],o=0;for(let i=0;i<m;i++){K.push(o);o+=1+L[i].length;}
  for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)E.push([K[i],K[j]]);
  for(let i=0;i<m;i++)for(let j=0;j<L[i].length;j++)for(let k=0;k<m;k++)if(L[i][j]>>k&1)E.push([K[i]+1+j,K[(i+1+k)%m]]);
  const par=E.map((_,i)=>i),find=x=>par[x]===x?x:par[x]=find(par[x]);const cross=(e,f)=>{let[a,b]=e,[c,d]=f;return a!==c&&a!==d&&b!==c&&b!==d&&((c-a+n)%n<(b-a+n)%n)!==((d-a+n)%n<(b-a+n)%n);};
  for(let i=0;i<E.length;i++)for(let j=0;j<i;j++)if(cross(E[i],E[j]))par[find(i)]=find(j);
  const C=new Map;for(let i=0;i<E.length;i++){let a=find(i);C.set(a,(C.get(a)||0)|1<<E[i][0]|1<<E[i][1]);}
  const full=(1<<n)-1,Q=[...C.values()];if(Q.includes(full))return true;
  const pc=x=>{let s=0;while(x){x&=x-1;s++;}return s;};
  function bad(A,B){if(pc(A&B)>=3)return true;for(let x=A;x;x&=x-1){let v=x&-x,i=31-Math.clz32(v);for(let y=x&~v;y;y&=y-1){let w=y&-y,j=31-Math.clz32(w),I=((1<<j)-1)^((1<<(i+1))-1),O=full&~(I|v|w);if((B&I)&&(B&O))return true;}}return false;}
  while(true){let p=null;outer:for(let i=0;i<Q.length;i++)for(let j=0;j<i;j++)if(bad(Q[i],Q[j])){p=[i,j];break outer;}if(!p){
   // Independent certificate of a stable proper cluster cover for the maximal K graph.
   const L=Q.map(A=>Array.from({length:n},(_,x)=>x).filter(x=>A>>x&1));
   ok(L.every(A=>A.length<n),'proper cover full');
   for(let [a,b] of E){ok(L.some(A=>A.includes(a)&&A.includes(b)),'edge not covered');independent.coverEdges++;}
   for(let i=0;i<L.length;i++)for(let j=0;j<i;j++){const A=L[i],B=L[j];ok(A.filter(x=>B.includes(x)).length<3,'overlap');independent.clusterPairs++;
    for(let a=0;a<A.length;a++)for(let b=a+1;b<A.length;b++)for(let c=0;c<B.length;c++)for(let d=c+1;d<B.length;d++){independent.alternatingTests++;ok(!crosses([A[a],A[b]],[B[c],B[d]],n),'unstable certificate');}}
   independent.properCertificates++;return false;
  }let[i,j]=p,T=Q[i]|Q[j];if(T===full)return true;Q.splice(i,1);Q.splice(j,1);Q.push(T);}
 }
 for(let i=0;i<m;i++)for(let j=i+1;j<m;j++){const ok0=Array.from({length:1<<m},(_,a)=>Array.from({length:1<<m},(_,b)=>compatible(m,i,j,a,b))),L=R.map(A=>R.flatMap((B,k)=>A.every(a=>B.every(b=>ok0[a][b]))?[k]:[])),T=L.map(L=>{let B=new Uint8Array(R.length);for(let x of L)B[x]=1;return B;});P[i+','+j]={L,T};}
 for(let a=0;a<B;a++)for(let b of P['0,1'].L[a])for(let c of P['0,2'].L[a])if(P['1,2'].T[b][c])for(let d of P['0,3'].L[a])if(P['1,3'].T[b][d]&&P['2,3'].T[c][d]){
  S.tuples++;let T=[a,b,c,d];if(!canonical(T))continue;S.canonical++;
  const L=T.map(i=>R[i]),n=4+L.reduce((a,b)=>a+b.length,0);if(n<=9)continue;S.large++;
  let q=S.byN[n]||(S.byN[n]={stocks:0,full:0});q.stocks++;if(fullCluster(L,n)){q.full++;S.maxFull++;Hard.push(L);}else S.maxProper++;
 }
 return S;
}

function analyze4(){
 const S={hardTuples:Hard.length,stocks:0,pass:0,twin:0,proper:0,irreducible:0,actual:0,firstStraight:0,failed:[],satFail:[],maxT:0,physicalEdges:0,byN:{}},cache=new Map;let seed=0x7395a24f,rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32;};
 for(let L of Hard){
  let n=4+L.reduce((a,b)=>a+b.length,0),K=[],k=0;for(let i=0;i<4;i++){K.push(k);k+=1+L[i].length;}if(!cache.has(n))cache.set(n,controls(n));const C=cache.get(n),ctx=C.C,B=S.byN[n]||(S.byN[n]={stocks:0,pass:0,twin:0,proper:0,irreducible:0,actual:0});
  for(let km=0;km<64;km++){let H=ctx.E.map(()=>false),R=new Uint32Array(n),add=(a,b)=>{H[ctx.idx.get(key(a,b))]=true;R[a]|=1<<b;R[b]|=1<<a;};
   for(let i=0,j=0;i<4;i++)for(let l=i+1;l<4;l++,j++)if(km>>j&1)add(K[i],K[l]);
   for(let i=0;i<4;i++)for(let j=0;j<L[i].length;j++)for(let k=0;k<4;k++)if(L[i][j]>>k&1)add(K[i]+1+j,K[(i+1+k)%4]);
   S.stocks++;B.stocks++;const X={n,H:Array.from(R,(r)=>Array.from({length:n},(_,i)=>!!(r>>i&1))),E:ctx.E.filter((_,i)=>H[i])}; const local=X.E.some((e,i)=>X.E.slice(0,i).some(f=>{if(!crosses(e,f,n))return false;const[a,b]=e,[c,d]=f;return !(X.H[a][c]&&X.H[b][d])&&!(X.H[a][d]&&X.H[b][c]);})); const f=local?1:forbid(X); const d0=C.check(H,R);ok(!!f===!!d0,'independent forbidden tuple mismatch');independent.hardForbidTests++;if(d0)continue;S.pass++;B.pass++;let d=C.reduction(H,R);const d1=collapse(X);ok(d===0?d1===0:d===1?d1===1||d1===2:d1===3,'independent cluster reduction mismatch');independent.hardCollapse++;
   if(d===1){S.twin++;B.twin++;continue;}if(d===2){S.proper++;B.proper++;continue;}
   S.irreducible++;B.irreducible++;let D=stockWide(ctx,H),F=makeWide(ctx,H,D),sign=sat(F);if(!sign){S.satFail.push({n,L,K,km,E:ctx.E.filter((_,i)=>H[i])});continue;}
   let solved=!testWide(ctx,H,WsignWide(ctx,H,D,sign),D.X.length);if(solved)S.firstStraight++;
   for(let j=0;j<200&&!solved;j++){let O=Array.from({length:2*F.k},(_,i)=>i);for(let k=O.length-1;k>0;k--){let u=Math.floor(rand()*(k+1));[O[k],O[u]]=[O[u],O[k]];}let x=sat(F,[],O);if(x&&!testWide(ctx,H,WsignWide(ctx,H,D,x),D.X.length)){sign=x;solved=true;}}
   if(!solved){S.failed.push({n,L,K,km,E:ctx.E.filter((_,i)=>H[i]),flex:D.flex.length,cross:D.X.length});continue;}
   let{W,rot,t}=WsignWide(ctx,H,D,sign,true);ok(testWide(ctx,H,W,t)===0,'literal');let q=sphere(n,t,W,rot);S.actual++;B.actual++;S.maxT=Math.max(S.maxT,t);S.physicalEdges+=q.physicalEdges;
  }
 }return S;
}
const filter=coreFilter4(),analysis=analyze4();console.log(JSON.stringify({filter,analysis,independent}));
