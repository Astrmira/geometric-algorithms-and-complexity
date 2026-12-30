// Standalone fixed old N840 deterministic folded-Wronskian deficit controls.
function run(){
// Predeclared analytic many-block path carrier, k=3, b=3,4,8.
// Actual row-span-count acquisition and exact measured pair product tables.
// No supplied recovered block nodes/order; no raw input.
"use strict";
const mod=x=>((x%3)+3)%3,z=d=>Array(d).fill(0),add=(a,b)=>a.map((x,i)=>mod(x+b[i])),sub=(a,b)=>a.map((x,i)=>mod(x-b[i])),scale=(a,c)=>a.map(x=>mod(x*c)),key=a=>a.join(""),dot=(a,b)=>mod(a.reduce((s,x,i)=>s+x*b[i],0));
function pivot(v){return v.findIndex(x=>x!==0);}
function reduce(v,B){let u=v.slice();for(const w of B){let x=u[pivot(w)];if(x)u=sub(u,scale(w,x));}return u;}
function basis(vs){const B=[];for(const v of vs){let u=reduce(v,B),p=pivot(u);if(p<0)continue;if(u[p]===2)u=scale(u,2);for(let i=0;i<B.length;i++)if(B[i][p])B[i]=sub(B[i],scale(u,B[i][p]));B.push(u);B.sort((a,b)=>pivot(a)-pivot(b));}return B;}
const inSpan=(v,B)=>pivot(reduce(v,B))<0,bkey=B=>B.map(key).join("|");
function nullspace(A,n){const B=basis(A),ps=B.map(pivot),out=[];for(let j=0;j<n;j++)if(!ps.includes(j)){let v=z(n);v[j]=1;for(let i=B.length-1;i>=0;i--)v[ps[i]]=mod(-dot(B[i],v));out.push(v);}return out;}
function lin(B,a){return B.reduce((v,w,i)=>add(v,scale(w,a[i])),z(B[0].length));}
function coords(v,B){
 const P=[];for(let i=0;i<B.length;i++){let u=B[i].slice(),a=z(B.length);a[i]=1;
  for(const [w,c]of P){let x=u[pivot(w)];if(x){u=sub(u,scale(w,x));a=sub(a,scale(c,x));}}
  if(pivot(u)<0)throw Error("dependent coords");if(u[pivot(u)]===2){u=scale(u,2);a=scale(a,2);}
  P.push([u,a]);P.sort((a,b)=>pivot(a[0])-pivot(b[0]));
 }
 let u=v.slice(),a=z(B.length);for(const [w,c]of P){let x=u[pivot(w)];if(x){u=sub(u,scale(w,x));a=add(a,scale(c,x));}}
 return pivot(u)<0?a:null;
}
function all(d,p=3){let a=[[]];for(let i=0;i<d;i++)a=a.flatMap(v=>Array.from({length:p},(_,x)=>[...v,x]));return a;}

// Actual analytic K4 parity gadget in separate canonical GF2/GF3 charts.
// Exact sparse translated-relation quotient, independent modulo unit scopes.
function affine(rows,pins,vars,p){
 const mp=x=>((x%p)+p)%p,N=vars.length,V=new Map(vars.map((t,i)=>[t,i])),B=rows.map(r=>{const a=Array(N+1).fill(0);for(const t of r)a[V.get(t)]=mp(a[V.get(t)]+1);a[N]=1;return a;});
 for(const [t,x]of pins){const a=Array(N+1).fill(0);a[V.get(t)]=1;a[N]=x;B.push(a);}
 let r=0,cs=[];for(let i=0;i<N;i++){const j=B.findIndex((a,k)=>k>=r&&a[i]);if(j<0)continue;[B[r],B[j]]=[B[j],B[r]];if(B[r][i]===2)B[r]=B[r].map(x=>mp(2*x));for(let k=0;k<B.length;k++)if(k!==r&&B[k][i]){const a=B[k][i];B[k]=B[k].map((x,l)=>mp(x-a*B[r][l]));}cs.push(i);r++;}
 if(B.some(a=>a.slice(0,N).every(x=>!x)&&a[N]))throw Error("affine inconsistent");
 const free=Array.from({length:N},(_,j)=>j).filter(j=>!cs.includes(j)),d=free.length,out=Array.from({length:N},()=>z(d+1));
 for(let j=0;j<d;j++)out[free[j]][j+1]=1;for(let i=0;i<r;i++){out[cs[i]][0]=B[i][N];for(let j=0;j<d;j++)out[cs[i]][j+1]=mp(-B[i][free[j]]);}
 return {d,L:new Map(vars.map((t,i)=>[t,out[i]]))};
}
function run(n){
 const vars=[],rows=[],pins=[],names=new Set(),put=t=>{if(names.has(t))throw Error("dup");vars.push(t);names.add(t);return t;};
 const A=[],B=[];for(let i=0;i<n;i++){A.push(put("A"+i));B.push(put("B"+i));}
 for(const [t,c]of [["F",1],["a",0],["b",0],["c",0],["Z",0],["z",0]]){put(t);pins.push([t,c]);}
 rows.push(["F","a","b"],["F","a","c"],["F","b","c"],["F","Z","z"]);
 for(let i=0;i<n-1;i++){
  const ports=[A[i],B[i],A[i+1],B[i+1]],E=new Map(),ek=(a,b)=>[a,b].sort((a,b)=>a-b).join(",");
  for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)E.set(ek(a,b),put("edge"+i+":"+a+","+b));
  for(let a=0;a<4;a++){const x=E.get(ek(a,(a+1)%4)),other=Array.from({length:4},(_,b)=>b).filter(b=>b!==a&&b!==(a+1)%4).map(b=>E.get(ek(a,b))),c=put("C"+i+":"+a),d=put("D"+i+":"+a);
   rows.push([ports[a],x,c],[d,...other],[c,d,"Z"]);
  }
 }
 const M=rows.length,charts=[affine(rows,pins,vars,2),affine(rows,pins,vars,3)],d=4*n-2,q=d+1;
 if(M!==12*(n-1)+4||charts.some(x=>x.d!==d))throw Error("declared chart rank");
 const Z=[z(q),z(q)],unit=[1,...z(d)],mp=(x,p)=>((x%p)+p)%p,comp=v=>v.map((a,p)=>a.map((x,j)=>mp((j===0?1:0)-x,p+2)));
 const phys=[],materials=[],clone=new Map(vars.map(t=>[t,[]])),mat=v=>{materials.push(v);return materials.length-1;};
 for(const row of rows)for(let i=0;i<3;i++)phys.push(row.map(t=>{const v=mat(charts.map(C=>C.L.get(t)));clone.get(t).push(v);return v;}));
 for(const [t,C]of clone){const v=charts.map(C=>C.L.get(t)),e=C.length/3;for(let j=0;j<e;j++)for(let k=0;k<2;k++){
  const T=k?[C[3*j],C[3*((j+1)%e)+1],C[3*((j+1)%e)+2]]:C.slice(3*j,3*j+3),p=mat(Z),u=mat(comp(v));for(const w of T)phys.push([w,p,u]);}}
 const N=phys.length;if(N!==21*M||materials.length!==N||phys.some(r=>new Set(r).size!==3)||new Set(phys.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size!==N)throw Error("proper");
 const degree=z(N),owners=Array.from({length:N},()=>[]);for(let r=0;r<N;r++)for(const v of phys[r]){degree[v]++;owners[v].push(r);}if(degree.some(v=>v!==3))throw Error("cubic");const seen=new Set([0]),stack=[0];while(stack.length){const r=stack.pop();for(const v of phys[r])for(const s of owners[v])if(!seen.has(s)){seen.add(s);stack.push(s);}}if(seen.size!==N)throw Error("connected");
 for(let p=0;p<2;p++)for(const row of phys)for(let j=0;j<q;j++)if(mp(row.reduce((s,v)=>s+materials[v][p][j],0),p+2)!==(j===0?1:0))throw Error("actual row identity");
 const labels=[],freq=[],lookup=new Map(),ml=[];
 for(const [a,b]of materials){const f=a[0],mask=a.slice(1).reduce((s,x,j)=>s+x*2**j,0),chi=b.map((x,j)=>mod((f?-1:1)*((j===0?1:0)-2*x)));
  if(!lookup.has(mask)){lookup.set(mask,labels.length);labels.push(chi);freq.push(mask);}const i=lookup.get(mask);if(key(labels[i])!==key(chi))throw Error("GF2/GF3 alias inconsistency");ml.push([i,f]);}
 const Q=basis(labels);if(Q.length!==q)throw Error("actual Q rank");
 const F=[...new Set(freq.flatMap(a=>freq.map(b=>a^b)))].sort((a,b)=>a-b),fi=new Map(F.map((a,i)=>[a,i])),zeroid=lookup.get(0);
 // Sparse original row relations in actual normalized dictionary, verified
 // full degree-one relation rank; translate each sparse independent basis row.
 const rRows=[],RB=new Map();
 function insertSparse(v,B){
  v=new Map(v);while(v.size){let p=Infinity;for(const i of v.keys())if(i<p)p=i;const a=v.get(p);if(B.has(p)){for(const [j,x]of B.get(p)){const c=mod((v.get(j)??0)-a*x);if(c)v.set(j,c);else v.delete(j);}}else{if(a===2)for(const [i,x]of v)v.set(i,mod(2*x));B.set(p,v);return true;}}
  return false;
 }
 function comb(v,j,a){const c=mod((v.get(j)??0)+a);if(c)v.set(j,c);else v.delete(j);}
 const rowKeys=new Set();
 for(const row of phys){const v=new Map([[zeroid,2]]);for(const id of row){const [t,f]=ml[id];comb(v,t,f?2:1);}if(!v.size)continue;
  const k=[...v].sort((a,b)=>a[0]-b[0]).map(a=>a.join(":")).join("|");if(rowKeys.has(k))continue;rowKeys.add(k);
  if([...v].reduce((a,[i,x])=>add(a,scale(labels[i],x)),z(q)).some(Boolean))throw Error("row relation semantics");
  if(insertSparse(v,RB))rRows.push(v);
 }
 if(RB.size!==labels.length-q)throw Error("row relation completion "+RB.size+" vs "+(labels.length-q));
 const R=new Map();let translate=0;for(const v of rRows)for(const t of freq){const r=new Map();for(const [i,a]of v)comb(r,fi.get(freq[i]^t),a);insertSparse(r,R);translate++;}
 const piv=[...R.keys()].sort((a,b)=>a-b),free=Array.from({length:F.length},(_,i)=>i).filter(i=>!R.has(i)),freeIndex=new Map(free.map((x,i)=>[x,i])),fsCache=new Map();
 function fs(a){if(!fsCache.has(a)){const v=new Map([[fi.get(a),1]]);for(const p of piv)if(v.has(p)){const x=v.get(p);for(const [j,y]of R.get(p))comb(v,j,-x*y);}const out=z(free.length);for(const [j,x]of v){const k=freeIndex.get(j);if(k===undefined)throw Error("quotient reduction");out[k]=x;}fsCache.set(a,out);}return fsCache.get(a);}
 const QB=[],Qi=[];for(let i=0;i<labels.length;i++)if(!inSpan(labels[i],basis(QB))){QB.push(labels[i]);Qi.push(i);}
 const sigs=Qi.map(i=>fs(freq[i])),SB=basis(sigs);if(SB.length!==q)throw Error("actual injection");
 // Cache coordinate conversion via precomputed basis inverse for repeated dense
 // product checks. Coordinate routine is exact and independent of raw source.
 const PP=Qi.map(i=>Qi.map(j=>fs(freq[i]^freq[j]))),cc=new Map(),mv=new Map();
 function C(v){const k=key(v);if(!cc.has(k)){const a=coords(v,QB);if(!a)throw Error("Q coord");cc.set(k,a);}return cc.get(k);}
 function ps(v,w){const k=[key(v),key(w)].sort().join("|");if(!mv.has(k)){const a=C(v),b=C(w),t=z(free.length);for(let i=0;i<q;i++)for(let j=0;j<q;j++)if(a[i]&&b[j])for(let k=0;k<t.length;k++)if(PP[i][j][k])t[k]=mod(t[k]+a[i]*b[j]*PP[i][j][k]);mv.set(k,t);}return mv.get(k);}

 const classes=new Map();let candidatePairs=0;
 for(let a=0;a<labels.length;a++)for(let b=a+1;b<labels.length;b++){
  if(basis([unit,labels[a],labels[b]]).length!==3)continue;const h=freq[a]^freq[b],p=fs(h),r=reduce(p,SB),j=pivot(r);if(j<0)continue;
  const alpha=r[j],key0=key(scale(r,alpha)),u=basis([unit,labels[a],labels[b]]),P=scale(p,alpha);
  if(!classes.has(key0))classes.set(key0,[]);classes.get(key0).push({a,b,h,u,P});candidatePairs++;
 }

 const scopes=[...classes.values()].flat().map((a,id)=>({...a,id,hres:reduce(a.P,SB)}));

 function solveDense(E,n){let B=E.map(a=>a.slice()),k=0,P=[];for(let i=0;i<n;i++){let j=B.findIndex((a,t)=>t>=k&&a[i]);if(j<0)continue;[B[k],B[j]]=[B[j],B[k]];if(B[k][i]===2)B[k]=scale(B[k],2);for(let t=0;t<B.length;t++)if(t!==k&&B[t][i])B[t]=sub(B[t],scale(B[k],B[t][i]));P.push(i);k++;}if(B.some(a=>a.slice(0,n).every(x=>!x)&&a[n]))return null;let v=z(n);P.forEach((a,j)=>v[a]=B[j][n]);return v;}

 // Construct exact finite extension GF(3^h) by exhaustive small modulus
 // irreducibility test; tables are replay-only. General cost polynomial in
 // field cardinality here, which is itself chosen polynomial in M,k.
 function fieldFor(M,k){
  let h=1,Q=3;while(Q<=Math.max(M,k*(M-1))) {h++;Q*=3;}
  function digits(a,n){return Array.from({length:n},(_,i)=>Math.floor(a/3**i)%3);}
  function trim(a){while(a.length&&a[a.length-1]===0)a.pop();return a;}
  function rem(A,B){A=trim(A.slice());for(let i=A.length-1;i>=B.length-1;i--){const t=A[i];if(t)for(let j=0;j<B.length;j++)A[i-B.length+1+j]=mod(A[i-B.length+1+j]-t*B[j]);}return trim(A);}
  let p=null;outer:for(let a=1;a<Q;a++){const A=[...digits(a,h),1];if(!A[0])continue;for(let d=1;d<=Math.floor(h/2);d++)for(let v=0;v<3**d;v++){const D=[...digits(v,d),1];if(!D[0])continue;if(!rem(A,D).length)continue outer;}p=A;break;}
  if(!p)throw Error("field construction");
  const enc=a=>a.reduce((s,x,i)=>s+x*3**i,0),V=Array.from({length:Q},(_,i)=>digits(i,h)),A=V.map(a=>V.map(b=>enc(a.map((x,i)=>mod(x+b[i]))))),
  neg=V.map(a=>enc(a.map(x=>mod(-x)))),mul=V.map(a=>V.map(b=>{let c=z(2*h-1);for(let i=0;i<h;i++)for(let j=0;j<h;j++)c[i+j]=mod(c[i+j]+a[i]*b[j]);const x=rem(c,p);return enc(x);}));
  const inv=V.map((_,a)=>a?mul[a].findIndex(x=>x===1):-1);if(inv.slice(1).some(x=>x<=0))throw Error("not field");
  function power(a,n){let c=1;while(n){if(n%2)c=mul[c][a];a=mul[a][a];n=Math.floor(n/2);}return c;}
  let g=-1,factors=[],n=Q-1;for(let i=2;i<=n;i++)if(n%i===0){factors.push(i);while(n%i===0)n/=i;}for(let a=2;a<Q;a++)if(factors.every(p=>power(a,(Q-1)/p)!==1)){g=a;break;}if(g<0){if(Q===3)g=2;else throw Error("primitive");}
  const seen=new Set(Array.from({length:Q-1},(_,i)=>power(g,i)));if(seen.size!==Q-1||power(g,Q-1)!==1)throw Error("order");
  function ins(B,v){v=v.slice();for(const [i,a]of B){const x=v[i];if(x)for(let j=i;j<v.length;j++)v[j]=A[v[j]][neg[mul[x][a[j]]]];}const i=v.findIndex(x=>x!==0);if(i<0)return null;const x=inv[v[i]],w=v.map(a=>mul[a][x]);return [...B,[i,w]].sort((a,b)=>a[0]-b[0]);}
  return {Q,h,p,g,A,mul,power,ins};
 }
 function runBank(T,r,kcap){
  const k=T.length,L=1<<k,Konly=phys.map(row=>row.every(v=>inSpan(labels[ml[v][0]],[unit]))),Krows=Konly.filter(Boolean).length;
  const owned=T.map(({u})=>{const labelOK=labels.map(a=>inSpan(a,u));return phys.flatMap((row,t)=>!Konly[t]&&row.every(v=>labelOK[ml[v][0]])?[t]:[]);});

  const weights=owned.map(a=>a.length),masks=Array.from({length:L},(_,m)=>Array.from({length:k},(_,i)=>i).filter(i=>m>>i&1));
  const rowMask=owned.map(R=>R.reduce((a,t)=>a|(1n<<BigInt(t)),0n)),unions=Array(L).fill(0n),w=z(L);
  function pop(a){let s=0;while(a){a&=a-1n;s++;}return s;}
  for(let mask=1;mask<L;mask++){const i=masks[mask][0];unions[mask]=unions[mask^(1<<i)]|rowMask[i];w[mask]=pop(unions[mask]);}

  const span=masks.map(S=>basis([unit,...S.flatMap(j=>T[j].u)])),deficit=masks.map((S,i)=>2*S.length-(span[i].length-1)),independent=deficit.map(x=>x===0),directMasks=masks.flatMap((S,i)=>independent[i]?[i]:[]);
  const proj=T.map(({u})=>basis(u.map(v=>reduce(v,[unit]))));if(proj.some(a=>a.length!==2))throw Error("scope rank2 modulo unit");
  const annih=T.map(({u})=>nullspace(u,q)),models=new Map(),cache=new Map();
  function model(S){
   const H=basis(S.map(j=>T[j].hres));if(H.length>r)return null;const key0=bkey(H);if(models.has(key0))return models.get(key0);
   const HB=[],PB=[];for(const {hres,P}of T)if(inSpan(hres,H)&&!inSpan(hres,basis(HB))){HB.push(hres);PB.push(P);}if(HB.length!==H.length)throw Error("H basis");
   const cons=T.map(({hres,P},j)=>{
    if(!inSpan(hres,H))return null;
    const a=HB.length?coords(hres,HB):[],s0=HB.length?lin(PB,a):z(free.length),diff=coords(sub(P,s0),sigs);if(!diff)throw Error("preimage");
    const rhs=lin(QB,diff),eq=annih[j].map(l=>[...a.flatMap(x=>l.map(y=>mod(x*y))),dot(l,rhs)]);
    return {a,rhs,eq};
   });
   const M={H,HB,PB,cons};models.set(key0,M);return M;
  }
  function section(mask){
   if(cache.has(mask))return cache.get(mask);
   const S=masks[mask],M=model(S);if(!M||S.some(j=>!M.cons[j])){cache.set(mask,null);return null;}
   const tau=solveDense(S.flatMap(j=>M.cons[j].eq),q*M.HB.length);if(!tau){cache.set(mask,null);return null;}
   let compatible=0;for(let j=0;j<k;j++){const c=M.cons[j];if(c&&c.eq.every(e=>dot(e.slice(0,-1),tau)===e.at(-1)))compatible|=1<<j;}
   if((compatible&mask)!==mask)throw Error("seed incompatible");
   const result={M,tau,compatible};cache.set(mask,result);return result;
  }



  // Exact additive bounded-deficiency via all folded evaluation parameters.
  // Finite parity optimization itself uses exhaustive mask DP for each t.
  const Mcol=2*k,field=fieldFor(Mcol,kcap),Tcount=kcap*(Mcol-1)+1,columns=proj.flat(),additive=masks.map(S=>S.reduce((s,j)=>s+weights[j],0)),attained=Array(L).fill(false),bestAug=Array(L).fill(0),whichT=Array(L).fill(0),firstIndependent=Array(L).fill(false);let augRankChecks=0,finiteParityTests=0;
  for(let t=0;t<Tcount;t++){
   const C=columns.map((v,j)=>[...v,...Array.from({length:kcap},(_,i)=>field.power(field.mul[field.power(field.g,i)][t],j))]),B=Array(L).fill(null),P=Array(L).fill(0);B[0]=[];
   for(let mask=1;mask<L;mask++){const j=masks[mask][0],prev=mask^(1<<j);if(B[prev]){augRankChecks++;let x=field.ins(B[prev],C[2*j]);if(x)x=field.ins(x,C[2*j+1]);B[mask]=x;}
    if(B[mask]){attained[mask]=true;if(t===0)firstIndependent[mask]=true;P[mask]=mask;if(deficit[mask]>kcap)throw Error("augmented false feasible");}
    else{let b=0;for(const j of masks[mask]){const m=P[mask^(1<<j)];finiteParityTests++;if(additive[m]>additive[b])b=m;}P[mask]=b;}
    if(additive[P[mask]]>additive[bestAug[mask]]){bestAug[mask]=P[mask];whichT[mask]=t;}
   }
  }
  attained[0]=true;
  if(attained.some((a,i)=>a!==(deficit[i]<=kcap)))throw Error("rank completion exact support");
  const needLater=attained.filter((a,i)=>i&&a&&!firstIndependent[i]).length,firstLater=attained.findIndex((a,i)=>i&&a&&!firstIndependent[i]);
  let brute=0,seedBest=null,seedTests=0,exhaustive=0,feasibleCount=0,unionBest=0,directBest=0;
  for(let mask=0;mask<L;mask++){exhaustive++;const a=section(mask);
   if(a){if(deficit[mask]<=kcap){feasibleCount++;if(additive[mask]>additive[brute])brute=mask;if(w[mask]>w[unionBest])unionBest=mask;}if(independent[mask]&&w[mask]>w[directBest])directBest=mask;}
   if(masks[mask].length<=3*r){seedTests++;if(!a)continue;const selected=bestAug[a.compatible];if(!seedBest||additive[selected]>additive[seedBest.selected])seedBest={...a,seed:mask,selected,t:whichT[a.compatible]};}
  }
  if(!seedBest||additive[seedBest.selected]!==additive[brute]||deficit[seedBest.selected]>kcap)throw Error("additive exact rank completion");
  const selected0=seedBest.selected,loss=additive[selected0]-w[selected0],top=masks[selected0].map(j=>weights[j]).sort((a,b)=>b-a).slice(0,kcap).reduce((a,b)=>a+b,0);
  if(loss>top||w[selected0]<w[unionBest]-top)throw Error("union loss theorem");
  // Full final actual product section identity checks and direct selection.
  let checks=0;const {M,tau,selected}=seedBest;
  for(const j of masks[selected])for(const a of T[j].u)for(const b of T[j].u){const p=ps(a,b),h=reduce(p,SB);if(!inSpan(h,M.H))throw Error("residue");const a0=M.HB.length?coords(h,M.HB):[],s0=M.HB.length?lin(M.PB,a0):z(free.length),tv=z(q);
   for(let i=0;i<a0.length;i++)for(let k=0;k<q;k++)tv[k]=mod(tv[k]+a0[i]*tau[i*q+k]);
   const ss=add(s0,lin(sigs,coords(tv,QB))),cq=coords(sub(p,ss),sigs);if(!cq||!inSpan(lin(QB,cq),T[j].u))throw Error("actual product section");checks++;
  }


  // UNION actual row coverage, with unique owner assignment only after
  // acquisition (overlapping scope supports are permitted).
  const ids=masks[selected],owner=ids.map(()=>[]),retained=new Set(phys.flatMap((_,t)=>Konly[t]?[t]:[]));
  ids.forEach((j,a)=>{for(const t of owned[j])if(!retained.has(t)){retained.add(t);owner[a].push(t);}});
  if(retained.size!==Krows+w[selected])throw Error("union exact coverage");
  const paid=N-retained.size,packet=ids.map(j=>T[j].u),LJ=packet.map(U=>{let b=[unit],E=[];for(const v of U)if(!inSpan(v,basis(b))){b.push(v);E.push(v);}if(E.length!==2)throw Error("packet dimension");return E;}),cols=LJ.flat();
  const ker=nullspace(Array.from({length:q-1},(_,j)=>cols.map(v=>v[j+1])),cols.length),delta=ker.length,rhs=ker.map(v=>{const w=lin(cols,v);if(w.slice(1).some(Boolean))throw Error("kernel");return w[0];});
  if(delta!==cols.length-(basis([unit,...cols]).length-1))throw Error("dependency rank");
  const prod=[];
  for(const U of packet){const p=[];for(const a of U)for(const b of U){const X=ps(a,b),h=reduce(X,SB),aa=M.HB.length?coords(h,M.HB):[],s0=M.HB.length?lin(M.PB,aa):z(free.length),tv=z(q);
   for(let i=0;i<aa.length;i++)for(let j=0;j<q;j++)tv[j]=mod(tv[j]+aa[i]*tau[i*q+j]);
   const Y=add(s0,lin(sigs,coords(tv,QB))),D=coords(sub(X,Y),sigs);if(!D)throw Error("collapse");const cc=coords(lin(QB,D),U);if(!cc)throw Error("internal");p.push({aa,cc});}prod.push(p);}
  let best=null,branches=0,skips=0,retainedChecks=0,maxEff=0,maxStates=0,allBackfillRows=0,records=[];
  const read=(c,f)=>c===0?-1:(c===2?1:0)^f;
  for(const eta of all(M.HB.length)){
   const menu=packet.map((U,j)=>all(U.length).filter(l=>dot(l,coords(unit,U))===1&&prod[j].every(({aa,cc},t)=>mod(dot(l,cc)+dot(eta,aa))===mod(l[Math.floor(t/U.length)]*l[t%U.length]))));
   const filtered=[];
   for(let j=0;j<packet.length;j++){
    const U=packet[j],readLocal=(l,v)=>{const [i,f]=ml[v];return read(dot(l,coords(labels[i],U)),f);};
    filtered.push(menu[j].filter(l=>{let pass=true;for(const t of owner[j]){retainedChecks++;const x=phys[t].map(v=>readLocal(l,v));pass&&=x.every(x=>x>=0)&&x.reduce((a,b)=>a+b,0)===1;}return pass;}));
   }
   if(filtered.some(m=>!m.length)){records.push({eta,status:"local-empty"});continue;}
   const contributions=filtered.map((L,j)=>L.map(l=>{const v=LJ[j].map(a=>dot(l,coords(a,packet[j])));return ker.map(r=>mod(r[2*j]*v[0]+r[2*j+1]*v[1]));}));
   const base=contributions.map(a=>a[0]),target=base.reduce((s,v)=>sub(s,v),rhs.slice()),dif=contributions.map((C,j)=>C.map(a=>sub(a,base[j]))),D=basis(dif.flat()),de=D.length;maxEff=Math.max(maxEff,de);
   if(!inSpan(target,D)){records.push({eta,status:"affine-syndrome-infeasible",eff:de});continue;}
   if(de>10){skips++;records.push({eta,status:"rank-cap",eff:de});continue;}
   const tar=key(de?coords(target,D):[]),shifts=dif.map(C=>C.map(a=>de?coords(a,D):[]));let dp=new Map([[key(z(de)),{x:z(de),m:[]}]]);
   maxStates=Math.max(maxStates,dp.size);
   for(let j=0;j<filtered.length;j++){const nx=new Map();for(const {x,m}of dp.values())for(let a=0;a<filtered[j].length;a++){const v=add(x,shifts[j][a]),k=key(v);if(!nx.has(k))nx.set(k,{x:v,m:[...m,a]});}dp=nx;maxStates=Math.max(maxStates,dp.size);}
   if(!dp.has(tar)){records.push({eta,status:"syndrome-no",eff:de});continue;}
   const modes=dp.get(tar).m;
   const DB=[unit],value=[1];
   for(let j=0;j<packet.length;j++)for(const a of LJ[j])if(!inSpan(a,basis(DB))){DB.push(a);value.push(dot(filtered[j][modes[j]],coords(a,packet[j])));}
   for(const a of labels)if(!inSpan(a,basis(DB))){DB.push(a);value.push(0);}
   if(DB.length!==q)throw Error("assembled basis");
   for(let j=0;j<packet.length;j++)for(let i=0;i<packet[j].length;i++)if(dot(value,coords(packet[j][i],DB))!==filtered[j][modes[j]][i])throw Error("syndrome overlap consistency");
   const ac=labels.map(v=>coords(v,DB)),x=ml.map(([i,f])=>read(dot(value,ac[i]),f));let clamped=0;
   for(let i=0;i<N;i++)if(x[i]<0){if(owners[i].some(t=>retained.has(t)))throw Error("nonbinary retained");x[i]=0;clamped++;}
   let failed=0;for(let t=0;t<N;t++){allBackfillRows++;const a=phys[t].reduce((s,v)=>s+x[v],0);if(a!==1){if(retained.has(t))throw Error("retained original");failed++;}}
   if(failed>paid)throw Error("paid union");
   let W=x.reduce((a,b)=>a+b,0),drop=0;for(let i=0;i<N&&W>N/3;i++)if(x[i]){x[i]=0;W--;drop++;}
   const defect=phys.filter(row=>row.reduce((a,v)=>a+x[v],0)%2===0).length;if(W>N/3||defect>2*paid)throw Error("paid trim");
   const rec={eta,status:"physical",eff:de,W,D:defect,clamped,failed,drop,covered:retained.size,paid,originalRows:N};records.push(rec);branches++;if(!best||defect<best.D)best=rec;
  }
  if(!best&&!skips)throw Error("known YES lost");
  return {r,kcap,k,ids:T.map(a=>a.id),weights,additiveOpt:additive[brute],bruteMask:masks[brute],unionSelected:w[selected0],unionOpt:w[unionBest],directBest:w[directBest],loss,topWeights:top,seed:masks[seedBest.seed],retained:ids,t:seedBest.t,fieldQ:field.Q,fieldMod:field.p,primitive:field.g,Tcount,augRankChecks,finiteParityTests,maskSupport:L,needLater,firstLater:firstLater>0?{mask:masks[firstLater],delta:deficit[firstLater]}:null,seedTests,exhaustive,feasibleCount,productChecks:checks,Krows,covered:retained.size,paid,delta,maxEff,maxStates,branches,skips,retainedChecks,allBackfillRows,status:best?"legal":"UNKNOWN-rank-cap",backfill:best,records};

 }

 const classesTests=[],cross=[];let j=0;
 for(const L of classes.values()){const T=L.map(a=>scopes.find(b=>a.a===b.a&&a.b===b.b));if(T.length<2)continue;if(j++===4)break;for(const cap of [1,2])classesTests.push(runBank(T.slice(0,12),1,cap));}
 for(const start of [0,3,5,7]){const T=[...scopes.slice(start),...scopes.slice(0,start)].slice(0,10);for(const r of [1,2])for(const cap of [1,2])cross.push(runBank(T,r,cap));}

 const results=[...classesTests,...cross],legal=results.filter(a=>a.backfill),strict=results.filter(a=>a.unionSelected<a.unionOpt),late=results.filter(a=>a.needLater>0);
 return {n,N,pairs:scopes.length,classes:classes.size,allBanks:results.length,legalBanks:legal.length,strictUnionLoss:strict.length,needLaterBanks:late.length,firstStrict:strict[0]??null,firstLate:late[0]??null,totalExhaustive:results.reduce((a,x)=>a+x.exhaustive,0),totalSeedTests:results.reduce((a,x)=>a+x.seedTests,0),totalFieldEvaluations:results.reduce((a,x)=>a+x.Tcount,0),totalAugRankChecks:results.reduce((a,x)=>a+x.augRankChecks,0),totalFiniteParityTests:results.reduce((a,x)=>a+x.finiteParityTests,0),totalSupportMasks:results.reduce((a,x)=>a+x.maskSupport,0),totalNeedLater:results.reduce((a,x)=>a+x.needLater,0),totalProductChecks:results.reduce((a,x)=>a+x.productChecks,0),maxDelta:Math.max(...results.map(a=>a.delta)),maxEff:Math.max(...results.map(a=>a.maxEff)),maxDPStates:Math.max(...results.map(a=>a.maxStates)),minP:Math.min(...results.map(a=>a.paid)),minD:Math.min(...legal.map(a=>a.backfill.D)),totalRetainedChecks:results.reduce((s,a)=>s+a.retainedChecks,0),actualAllBackfillRows:results.reduce((s,a)=>s+a.allBackfillRows,0),bestCoverage:results.reduce((a,b)=>a.paid<=b.paid?a:b),classTests:classesTests,crossBanks:cross};
}
return run(4);
}
console.log(JSON.stringify(run(),null,2));
