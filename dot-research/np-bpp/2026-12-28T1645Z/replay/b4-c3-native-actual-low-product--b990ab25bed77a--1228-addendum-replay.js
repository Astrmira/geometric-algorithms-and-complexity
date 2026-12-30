// Fixed new ANALYTIC short-girth controls k=3,4 from prior positive
// onehot/21x compiler + forbidden cross-pair rows. No raw input.
// Acquisition uses original affine labels and literal translated product quotient.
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
function spaces(d){
 const out=[];
 function choose(i,P){
  if(i===d){
   const B=P.map(p=>{const v=z(d);v[p]=1;return v;}),free=[];
   for(let r=0;r<P.length;r++)for(let j=P[r]+1;j<d;j++)if(!P.includes(j))free.push([r,j]);
   for(const a of all(free.length)){const A=B.map(x=>x.slice());for(let k=0;k<free.length;k++)A[free[k][0]][free[k][1]]=a[k];out.push(A);}return;
  }choose(i+1,P);choose(i+1,[...P,i]);
 }choose(0,[]);return out;
}
function run(k){
 const d=2*(k-1),q=d+1,unit=[1,...z(d)],zero=z(q),logical=new Map(),rows=[];
 const plus=(a,b)=>a.map((x,i)=>x+b[i]),minus=(a,b)=>a.map((x,i)=>x-b[i]),comp=a=>minus(unit,a);
 function put(k,a){if(logical.has(k))throw Error("variable dup");logical.set(k,a);return k;}
 put("F",unit);put("Z",zero);for(const t of ["a","b","c","z"])put(t,zero);
 rows.push(["F","a","b"],["F","a","c"],["F","b","c"],["F","Z","z"]);
 const xs=[];
 for(let b=0;b<2;b++){
  const x=[];let dep=unit.slice();for(let i=1;i<k;i++)dep[1+b*(k-1)+i-1]=-1;
  x.push(put(b+"x0",dep));for(let i=1;i<k;i++){const v=z(q);v[1+b*(k-1)+i-1]=1;x.push(put(b+"x"+i,v));}
  xs.push(x);
  const s=["Z"];for(let i=1;i<k;i++)s.push(put(b+"s"+i,x.slice(0,i).reduce((v,t)=>plus(v,logical.get(t)),zero)));s.push("F");
  for(let i=1;i<=k;i++){const c=put(b+"sc"+i,comp(logical.get(s[i])));rows.push([s[i-1],x[i-1],c],[s[i],c,"Z"]);}
  for(let i=0;i<k;i++)for(let j=i+1;j<k;j++){const p=put(b+"p"+i+","+j,plus(logical.get(x[i]),logical.get(x[j]))),c=put(b+"pc"+i+","+j,comp(logical.get(p)));rows.push([x[i],x[j],c],[p,c,"Z"]);}
 }
 for(let i=0;i<k;i++)for(let j=0;j<k;j++)if(j!==i&&j!==(i+1)%k){
  const a=xs[0][i],b=xs[1][j],c=put("cross"+i+","+j,comp(plus(logical.get(a),logical.get(b))));rows.push([a,b,c]);
 }
 const M=rows.length;if(M!==3*k*k+4)throw Error("logical count");
 const phys=[],materials=[],clones=new Map([...logical.keys()].map(t=>[t,[]]));
 const mat=v=>{materials.push(v);return materials.length-1;};
 for(const r of rows)for(let i=0;i<3;i++)phys.push(r.map(t=>{const v=mat(logical.get(t));clones.get(t).push(v);return v;}));
 for(const [t,C]of clones){const v=logical.get(t),n=C.length/3;if(!n||n%1)throw Error("occ");
  for(let j=0;j<n;j++)for(let b=0;b<2;b++){
   const J=b?[C[3*j],C[3*((j+1)%n)+1],C[3*((j+1)%n)+2]]:C.slice(3*j,3*j+3),p=mat(zero),a=mat(comp(v));
   for(const c of J)phys.push([c,p,a]);
  }}
 const N=phys.length;if(N!==21*M||materials.length!==N||new Set(phys.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size!==N||phys.some(r=>new Set(r).size!==3))throw Error("proper");
 const deg=z(N),ownerRows=Array.from({length:N},()=>[]);for(let i=0;i<N;i++)for(const v of phys[i]){deg[v]++;ownerRows[v].push(i);}if(deg.some(x=>x!==3))throw Error("cubic");
 const se=new Set([0]),todo=[0];while(todo.length){const u=todo.pop();for(const v of phys[u])for(const j of ownerRows[v])if(!se.has(j)){se.add(j);todo.push(j);}}if(se.size!==N)throw Error("connected");
 for(const p of [2,3])for(const r of phys)for(let j=0;j<q;j++)if(((r.reduce((s,v)=>s+materials[v][j],0)%p)+p)%p!==(j===0?1:0))throw Error("affine rows");
 // Actual GF2 homogeneous labels and signed GF3 affine coefficients.
 const labels=[],freq=[],lookup=new Map(),ml=[];
 for(const v of materials){
  const f=((v[0]%2)+2)%2,mask=v.slice(1).reduce((s,x,i)=>s+(((x%2)+2)%2)*2**i,0);
  const chi=v.map((x,i)=>mod((f?-1:1)*((i===0?1:0)-2*x)));
  if(!lookup.has(mask)){lookup.set(mask,labels.length);freq.push(mask);labels.push(chi);}
  const t=lookup.get(mask);if(key(labels[t])!==key(chi))throw Error("alias conflict");ml.push([t,f]);
 }
 const Q=basis(labels);if(Q.length!==q)throw Error("Q dimension");
 const F=[...new Set(freq.flatMap(a=>freq.map(b=>a^b)))].sort((a,b)=>a-b),fpos=new Map(F.map((x,i)=>[x,i]));
 const R0=nullspace(Array.from({length:q},(_,j)=>labels.map(v=>v[j])),labels.length);
 const R=basis(R0.flatMap(r=>freq.map(t=>{const v=z(F.length);for(let i=0;i<r.length;i++)v[fpos.get(freq[i]^t)]=mod(v[fpos.get(freq[i]^t)]+r[i]);return v;})));
 const QB=[],Qinds=[];for(let i=0;i<labels.length;i++)if(!inSpan(labels[i],basis(QB))){QB.push(labels[i]);Qinds.push(i);}
 const fs=a=>{const v=z(F.length);v[fpos.get(a)]=1;return reduce(v,R);},sigs=Qinds.map(i=>fs(freq[i])),SB=basis(sigs);
 if(SB.length!==q)throw Error("Q injection");
 const sn=F.map(a=>{const v=fs(a),p=pivot(v);if(p<0)throw Error("zero virtual");return key(scale(v,v[p]));});
 if(new Set(sn).size!==F.length)throw Error("proportional virtual");
 // Bilinear measured product table on independent actual singleton basis.
 const PP=Qinds.map(i=>Qinds.map(j=>fs(freq[i]^freq[j]))),cc=new Map(),ms=new Map(),mp=new Map();
 function C(v){let k=key(v);if(!cc.has(k)){let a=coords(v,QB);if(!a)throw Error("Q coeff");cc.set(k,a);}return cc.get(k);}
 const sig=v=>lin(sigs,C(v));
 function ps(v,w){const k=[key(v),key(w)].sort().join("|");if(!ms.has(k)){const a=C(v),b=C(w);let t=z(F.length);for(let i=0;i<q;i++)for(let j=0;j<q;j++)if(a[i]&&b[j])t=add(t,scale(PP[i][j],mod(a[i]*b[j])));ms.set(k,t);}return ms.get(k);}
 function measured(v,w){const k=[key(v),key(w)].sort().join("|");if(!mp.has(k)){const a=coords(ps(v,w),sigs);mp.set(k,a?lin(QB,a):null);}return mp.get(k);}
 function closed(U){return U.every(a=>U.every(b=>{const t=measured(a,b);return t&&inSpan(t,U);}));}
 function domain(U){
  const cols=QB.map(v=>U.flatMap(u=>reduce(ps(u,v),SB))),A=Array.from({length:cols[0].length},(_,i)=>cols.map(v=>v[i]));
  return basis(nullspace(A,q).map(a=>lin(QB,a)));
 }
 const base=new Map();
 for(const row of phys){const U=basis([unit,...row.map(v=>labels[ml[v][0]])]);if(!closed(U)||U.length>3)throw Error("row packet");base.set(bkey(U),U);}
 const candidates=new Map(),tested=new Set(),ex=[];
 for(const U of base.values()){
  if(U.length===1)continue;
  const D=domain(U),C=[];let B=U.slice();for(const v of D)if(!inSpan(v,B)){C.push(v);B=basis([...B,v]);}
  if(C.length>5)throw Error("predeclared domain cap");ex.push(C.length);
  for(const S of spaces(C.length)){
   const V=basis([...U,...S.map(a=>lin(C,a))]),ky=bkey(V);
   if(tested.has(ky))continue;tested.add(ky);if(closed(V))candidates.set(ky,V);
  }
 }
 const menuCache=new Map();
 function menu(U){
  const ky=bkey(U);if(menuCache.has(ky))return menuCache.get(ky);
  const one=coords(unit,U),P=U.map(a=>U.map(b=>coords(measured(a,b),U))),L=labels.flatMap((v,i)=>inSpan(v,U)?[i]:[]),LC=L.map(t=>coords(labels[t],U)),states=[];
  for(const lambda of all(U.length))if(dot(lambda,one)===1&&P.every((r,i)=>r.every((c,j)=>dot(lambda,c)===mod(lambda[i]*lambda[j])))&&LC.every(c=>dot(lambda,c)!==0))states.push(lambda);
  if(states.length>U.length)throw Error("eigenmenu size");
  menuCache.set(ky,states);return states;
 }
 const maxRank=Math.max(...[...candidates.values()].map(U=>U.length));
 const maxPackets=[...candidates.values()].filter(U=>U.length===maxRank);
 if(maxRank!==k)throw Error("independent analytic maximum rank check");
 // Mechanically scan all recovered size-k packets, no supplied final pair.
 function pair(U,V){
  if(basis([...U,...V]).length!==q)return null;
  const singles=[...U,...V],columns=[...singles.map(sig),...U.flatMap(a=>V.map(b=>ps(a,b)))];
  const rel=nullspace(Array.from({length:F.length},(_,i)=>columns.map(v=>v[i])),columns.length);
  const E=[],Eidx=[];for(let i=0;i<columns.length;i++)if(!inSpan(columns[i],basis(E))){E.push(columns[i]);Eidx.push(i);}
  const B=[],Bidx=[];for(let i=0;i<singles.length;i++)if(!inSpan(singles[i],basis(B))){B.push(singles[i]);Bidx.push(i);}
  const LC=labels.map(v=>coords(v,B)),EC=QB.map(a=>QB.map(b=>coords(ps(a,b),E))),SC=QB.map(a=>coords(a,B));
  if(EC.some(r=>r.some(x=>!x)))throw Error("missing full products");
  const valid=[],words=[];let states=0,failedBinary=0,failedRows=0;
  for(const a of menu(U))for(const b of menu(V)){
   const value=[...a,...b,...a.flatMap(x=>b.map(y=>mod(x*y)))];if(rel.some(r=>dot(r,value)!==0))continue;states++;
   const e=Eidx.map(i=>value[i]),l=Bidx.map(i=>value[i]);
   // Full merged evaluation signature verifies every actual Q basis pair.
   if(EC.some((r,i)=>r.some((x,j)=>dot(x,e)!==mod(dot(SC[i],l)*dot(SC[j],l)))))throw Error("cross signature");
   const x=LC.map(c=>dot(c,l));if(x.some(v=>v===0)){failedBinary++;continue;}
   const w=ml.map(([t,f])=>(x[t]===2?1:0)^f);
   if(phys.some(r=>r.reduce((s,i)=>s+w[i],0)!==1)||w.reduce((a,b)=>a+b,0)!==N/3){failedRows++;continue;}
   valid.push({e,l});words.push(key(w));
  }
  return {left:menu(U).length,right:menu(V).length,formalFeatures:columns.length,relationRank:rel.length,E_rank:E.length,consistentPairs:states,failedBinary,failedRows,words:[...new Set(words)]};
 }
 let picked=null,testedPairs=0;
 for(let i=0;i<maxPackets.length;i++){for(let j=i+1;j<maxPackets.length;j++){
   const r=pair(maxPackets[i],maxPackets[j]);if(!r)continue;testedPairs++;if(r.words.length){picked={...r,leftKey:bkey(maxPackets[i]),rightKey:bkey(maxPackets[j])};break;}
  }if(picked)break;}
 if(!picked)throw Error("mechanical covering pair not found");
 // Indep canonical target verification only after packet acquisition.
 const trueWords=[];
 for(const a of all(d,2)){const u=[1,...a],x=materials.map(v=>((v.reduce((s,c,i)=>s+c*u[i],0)%2)+2)%2);
  if(phys.every(r=>r.reduce((s,i)=>s+x[i],0)===1))trueWords.push(key(x));}
 const trueWords3=[];for(const a of all(d)){const u=[1,...a],x=materials.map(v=>dot(v,u));if(x.every(v=>v!==2)&&phys.every(r=>r.reduce((s,i)=>s+x[i],0)===1))trueWords3.push(key(x));}
 if(trueWords.length!==2*k||trueWords3.length!==trueWords.length||trueWords3.some(w=>!trueWords.includes(w)))throw Error("target enumeration");
 if(picked.words.length!==trueWords.length||picked.words.some(w=>!trueWords.includes(w)))throw Error("merged physical exact words");
 // Known analytic block identity used only as an independent recovered packet check.
 const blockU=xs.map(a=>basis([unit,...a.map(t=>logical.get(t).map(mod))]));
 if(blockU.some(U=>U.length!==k||!candidates.has(bkey(U))||!closed(U)||domain(U).length!==k))throw Error("maximal local blocks not acquired");
 if(closed(Q))throw Error("strict nonclosure");
 const known=pair(...blockU);if(!known||known.consistentPairs!==2*k||known.words.length!==2*k||known.failedBinary||known.failedRows)throw Error("strict exact cyclic pair");
 function stats(r){const {words,...s}=r;return {...s,exactWordCount:words.length,actualRowChecks:words.length*N};}
 // Mechanical full product-excess collapse (no seed packet decomposition).
 function collapseSolve(Z){
  const E=[...sigs,...Z],excess=Z.length;
  if(basis(E).length!==F.length-R.length)throw Error("complement span");
  const ucoord=C(unit),out=[],allWords=new Set();
  for(const eta of all(excess)){
   function collapsed(a,b){const t=coords(ps(a,b),E);if(!t)throw Error("excess preimage");let v=lin(QB,t.slice(0,q));return add(v,scale(unit,dot(t.slice(q),eta)));}
   const ops=QB.map(a=>QB.map(b=>C(collapsed(a,b))));
   let ns=[{s:[],B:Array.from({length:q},(_,i)=>{const v=z(q);v[i]=1;return v;})}],maxDimSum=q;
   for(let j=0;j<q;j++){
    const next=[];
    for(const node of ns)for(let a=0;a<3;a++){
     const A=Array.from({length:q},(_,i)=>node.B.map(v=>mod(dot(v,ops[j][i])-a*v[i]))),
       N=nullspace(A,node.B.length).map(c=>lin(node.B,c));
     if(N.some(v=>dot(v,ucoord)!==0))next.push({s:[...node.s,a],B:N});
    }
    ns=next;const ds=ns.reduce((a,n)=>a+n.B.length,0);if(ds>q)throw Error("eigen dims");maxDimSum=Math.max(maxDimSum,ds);
   }
   let good=0,badBinary=0,badRows=0;
   for(const node of ns){
    const l=node.B.find(v=>dot(v,ucoord)!==0),v=scale(l,dot(l,ucoord)); // inverse of 1/2 is same over GF3
    if(key(v)!==key(node.s)||dot(v,ucoord)!==1)throw Error("unit unique profile");
    if(ops.some((T,i)=>T.some((c,j)=>dot(v,c)!==mod(v[i]*v[j]))))throw Error("collapsed mul");
    const x=labels.map(a=>dot(v,C(a)));if(x.some(a=>a===0)){badBinary++;continue;}
    const w=ml.map(([t,f])=>(x[t]===2?1:0)^f);
    if(w.reduce((a,b)=>a+b,0)!==N/3||phys.some(r=>r.reduce((a,j)=>a+w[j],0)!==1)){badRows++;continue;}
    allWords.add(key(w));good++;
   }
   out.push({eta,profiles:ns.length,valid:good,badBinary,badRows});
  }
  if(allWords.size!==trueWords.length||[...allWords].some(w=>!trueWords.includes(w)))throw Error("collapse exact words");
  return {excess,branches:out,totalWords:allWords.size,actualRowChecks:allWords.size*N};
 }
 let Cbas=basis(sigs),Z=[];
 for(const a of F){const v=fs(a);if(!inSpan(v,Cbas)){Z.push(v);Cbas=basis([...Cbas,v]);}}
 if(Z.length!==1)throw Error("strict excess");
 const collapse=collapseSolve(Z);
 const xe=logical.get(xs[0][0]).map(mod),ye=logical.get(xs[1][0]).map(mod),canonicalZ=ps(xe,ye);
 const analyticCollapse=collapseSolve([canonicalZ]);
 if(analyticCollapse.branches.map(r=>r.valid).join(",")!==(2*k-1)+",1,0")throw Error("analytic branch counts");
 // COMPLETE actual-generated small product-excess acquisition from FIRST
 // automatic rank3 owner row packet. Allow c_V<=1. Actual L-image banks
 // of size <= b0*1, enumerate ambient subspaces then exact local states.
 const seed=[...base.values()].find(U=>U.length===3),seedKey=bkey(seed),D0=domain(seed),b0=seed.length,lim=1;
 const image=v=>seed.flatMap(u=>reduce(ps(u,v),SB)),LI=labels.map(image),Lrank=basis(LI).length;
 const ambient=new Map();let banks=0;
 function banksRec(start,A,B){
  banks++;const H=basis([...D0,...A.map(i=>labels[i])]);ambient.set(bkey(H),H);
  if(A.length===b0*lim)return;
  for(let i=start;i<labels.length;i++)if(!inSpan(LI[i],B))banksRec(i+1,[...A,i],basis([...B,LI[i]]));
 }banksRec(0,[],[]);
 const amb=[...ambient.values()],maxAmb=amb.filter(A=>!amb.some(B=>B.length>A.length&&A.every(v=>inSpan(v,B))));
 const ownerSeedRows=phys.filter(row=>bkey(basis([unit,...row.map(v=>labels[ml[v][0]])]))===seedKey);
 function localStates(V,E){
  const Ssig=V.map(sig),Bsig=basis(Ssig),Z=[];let X=Bsig;
  for(const v of E)if(!inSpan(v,X)){Z.push(v);X=basis([...X,v]);}
  const c=Z.length;if(c>lim)throw Error("local excess");
  const cols=[...Ssig,...Z],unitCoord=coords(unit,V),L=labels.flatMap((a,i)=>inSpan(a,V)?[i]:[]),LC=L.map(i=>coords(labels[i],V));
  const states=[];let allProfiles=0;
  for(const eta of all(c)){
   const ops=V.map(a=>V.map(b=>{const r=coords(ps(a,b),cols);if(!r)throw Error("E span");return add(r.slice(0,V.length),scale(unitCoord,dot(r.slice(V.length),eta)));}));
   let ns=[{s:[],B:Array.from({length:V.length},(_,i)=>{const v=z(V.length);v[i]=1;return v;})}];
   for(let j=0;j<V.length;j++){
    const next=[];
    for(const node of ns)for(let x=0;x<3;x++){
     const A=Array.from({length:V.length},(_,i)=>node.B.map(v=>mod(dot(v,ops[j][i])-x*v[i]))),
       Nnull=nullspace(A,node.B.length).map(a=>lin(node.B,a));
     if(Nnull.some(v=>dot(v,unitCoord)!==0))next.push({s:[...node.s,x],B:Nnull});
    }ns=next;if(ns.reduce((a,n)=>a+n.B.length,0)>V.length)throw Error("local eig dims");
   }
   for(const node of ns){allProfiles++;const l=node.s;if(dot(l,unitCoord)!==1||ops.some((r,i)=>r.some((a,j)=>dot(l,a)!==mod(l[i]*l[j]))))throw Error("local eval");
    const vals=LC.map(a=>dot(l,a));if(vals.some(x=>x===0))continue;
    const bit=v=>{const [t,f]=ml[v];return (vals[L.indexOf(t)]===2?1:0)^f;};
    if(ownerSeedRows.some(row=>row.reduce((a,v)=>a+bit(v),0)!==1))continue;
    states.push({eta,l,vals,L});
   }
  }
  if(allProfiles>3**c*V.length)throw Error("local state count bound");return {states,allProfiles};
 }
 const vv=new Map();
 for(const H of maxAmb){const C0=[];let A=seed.slice();for(const v of H)if(!inSpan(v,A)){C0.push(v);A=basis([...A,v]);}
  for(const S of spaces(C0.length)){const V=basis([...seed,...S.map(a=>lin(C0,a))]);vv.set(bkey(V),V);}
 }
 let generated=0,closedCount=0,excessOneCount=0,maxClosed=0,maxExcess=0,maxMenu=0,fullLocalWords=[],totalAcquiredStates=0;
 for(const V of vv.values()){
  if(basis([...seed,...labels.filter(a=>inSpan(a,V))]).length!==V.length)continue;generated++;
  const E=basis([...V.map(sig),...V.flatMap(a=>V.map(b=>ps(a,b)))]),c=E.length-V.length;
  if(c>lim)continue;
  if(c===0){closedCount++;maxClosed=Math.max(maxClosed,V.length);}else{excessOneCount++;maxExcess=Math.max(maxExcess,V.length);}
  const sm=localStates(V,E);maxMenu=Math.max(maxMenu,sm.states.length);totalAcquiredStates+=sm.states.length;
  if(V.length===q){if(c!==1)throw Error("strict global excess");
   for(const state of sm.states){const w=ml.map(([t,f])=>(state.vals[state.L.indexOf(t)]===2?1:0)^f);if(phys.some(r=>r.reduce((a,i)=>a+w[i],0)!==1)||w.reduce((a,x)=>a+x,0)!==N/3)throw Error("actual full state");fullLocalWords.push(key(w));}
  }
 }
 if(maxClosed===q||maxExcess!==q||fullLocalWords.length!==trueWords.length||fullLocalWords.some(w=>!trueWords.includes(w)))throw Error("small excess acquisition");
 const acquisition={seedRank:b0,baseDomainRank:D0.length,baseImageRank:Lrank,independentActualBanksTested:banks,distinctAmbients:amb.length,maximalAmbients:maxAmb.length,
  testedSuperspaces:vv.size,actualGenerated:generated,closedCount,excessOneCount,maxClosedRank:maxClosed,maxAllowedExcessRank:maxExcess,maxLocalMenu:maxMenu,totalAcquiredStates,fullWords:fullLocalWords.length,allOriginalRowChecks:fullLocalWords.length*N};
 // Selective bounded product-preimage completion from EACH distinct
 // actual one-label extension of the automatic first rank3 seed.
 const starts=new Map();
 for(const f of labels){const U=basis([...seed,f]);if(U.length>seed.length)starts.set(bkey(U),U);}
 const ef=U=>basis([...U.map(sig),...U.flatMap(a=>U.map(b=>ps(a,b)))]);
 function preimages(U,E){
  const cols=QB.map(f=>reduce(sig(f),E)),A=Array.from({length:F.length},(_,i)=>cols.map(v=>v[i]));
  const P=basis(nullspace(A,q).map(a=>lin(QB,a)));if(!U.every(v=>inSpan(v,P)))throw Error("preimage U");
  const C=[];let B=U.slice();for(const v of P)if(!inSpan(v,B)){C.push(v);B=basis([...B,v]);}return C;
 }
 let visited=0,prunes=0;
 function repair(U,r){
  visited++;const E=ef(U),c=E.length-U.length;
  if(c<=lim)return {V:U,E,c,steps:[]};
  if(!r||c>lim+r){prunes++;return null;}
  const C=preimages(U,E);if(C.length>c)throw Error("preimage quotient");
  for(const a of all(C.length)){const first=a.find(x=>x!==0);if(first!==1)continue; // one projective line
   const f=lin(C,a),V=basis([...U,f]);if(V.length!==U.length+1)throw Error("rank growth");
   const hit=labels.some(x=>!inSpan(x,U)&&inSpan(x,V));
   const R=repair(V,r-1);if(R)return {...R,steps:[{fromRank:U.length,fromExcess:c,preimageQuotient:C.length,actualLabelLine:hit},...R.steps]};
  }return null;
 }
 const repairs=[];let initialLow=0,initialHigh=0,successHigh=0,maxDepth=0,noncharSteps=0,noncharOutputs=0,fullRepairs=0,allFullChecks=0,highCCounts={};
 for(const U of starts.values()){
  const c0=ef(U).length-U.length,remaining=q-U.length;
  if(c0<=lim){initialLow++;continue;}
  initialHigh++;highCCounts[c0]=(highCCounts[c0]||0)+1;
  const R=repair(U,remaining);if(!R)throw Error("comparator full Q gives completion");
  successHigh++;maxDepth=Math.max(maxDepth,R.steps.length);noncharSteps+=R.steps.filter(s=>!s.actualLabelLine).length;
  if(basis([...U,...labels.filter(x=>inSpan(x,R.V))]).length!==R.V.length)noncharOutputs++;
  const sm=localStates(R.V,R.E);if(!sm.states.length)throw Error("repaired target states");
  if(R.V.length===q){
   fullRepairs++;for(const st of sm.states){const w=ml.map(([t,f])=>(st.vals[st.L.indexOf(t)]===2?1:0)^f);if(!trueWords.includes(key(w))||phys.some(r=>r.reduce((a,i)=>a+w[i],0)!==1))throw Error("full repair row");allFullChecks+=N;}
  }
  repairs.push({initialRank:U.length,initialExcess:c0,remaining,finalRank:R.V.length,finalExcess:R.c,steps:R.steps,menu:sm.states.length});
 }
 // Predeclared family may have no high-excess start; retain honest count.
 const selectiveCompletion={distinctStarts:starts.size,initialLow,initialHigh,highCCounts,successHigh,visited,prunes,maxDepth,noncharSteps,noncharOutputs,fullRepairs,allFullChecks,repairs};
 return {k,N,logicalRows:M,Qdim:q,selectiveCompletion,acquisition,collapse,analyticCollapse,labelCount:labels.length,frequencyCount:F.length,translatedRank:R.length,productQuotientDim:F.length-R.length,basePacketCount:base.size,
 maxDomainExcess:Math.max(...ex),testedSubspaces:tested.size,closedCandidates:candidates.size,mechanicallyMaxRank:maxRank,rankKPackets:maxPackets.length,mechanicallyTestedCoverPairs:testedPairs,mechanical:stats(picked),
 independentlyKnownBlockPair:stats(known),bothBlockDomains:blockU.map(U=>domain(U).length),fullQPairClosed:false,bruteGF2Exact:trueWords.length,bruteGF3Exact:trueWords3.length};
}
console.log(JSON.stringify([run(3),run(4)],null,2));