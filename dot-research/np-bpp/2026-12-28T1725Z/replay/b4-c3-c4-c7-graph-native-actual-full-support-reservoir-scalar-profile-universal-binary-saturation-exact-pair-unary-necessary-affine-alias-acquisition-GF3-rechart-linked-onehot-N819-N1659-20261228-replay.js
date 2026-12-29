// Prior linked-onehot chain N819/N1659, exact systematic reserve full-support law.
// Global binary support and actual affine alias acquisition, independent block histograms.
// No all-tuple scan, no raw data; actual original GF3 rechart.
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

function intersection(U,V){
 const cols=[...U,...V],K=nullspace(Array.from({length:U[0].length},(_,i)=>cols.map(v=>v[i])),cols.length);
 return basis(K.map(a=>lin(U,a.slice(0,U.length))));
}

function run(n){
 const d=3*n,q=d+1,unit=[1,...z(d)],zero=z(q),logical=new Map(),rows=[],L=[],R=[],right=[],left=[];
 const plus=(a,b)=>a.map((x,i)=>x+b[i]),minus=(a,b)=>a.map((x,i)=>x-b[i]),comp=a=>minus(unit,a),put=(t,v)=>{if(logical.has(t))throw Error("dup");logical.set(t,v);return t;};
 for(let i=0;i<n;i++){const A=z(q),B=z(q),D=z(q);A[3*i+1]=1;B[3*i+2]=1;D[3*i+3]=1;const E=minus(plus(B,D),A),C=comp(plus(A,B)),F=comp(plus(D,E)),H=comp(plus(A,E));
  const a=put("A"+i,A),b=put("B"+i,B),c=put("C"+i,C),dd=put("D"+i,D),e=put("E"+i,E),f=put("F"+i,F),h=put("H"+i,H);
  L.push([a,b,c]);R.push([dd,e,f]);rows.push([a,b,c],[dd,e,f],[a,e,h],[b,dd,h]);left.push(basis([unit,A,B]));right.push(basis([unit,D,E]));
 }
 for(let i=0;i+1<n;i++){const a=R[i][0],b=R[i+1][0],t=put("T"+i,comp(plus(logical.get(a),logical.get(b))));rows.push([a,b,t]);}
 const M=rows.length,phys=[],materials=[],clones=new Map([...logical.keys()].map(t=>[t,[]])),mat=v=>{materials.push(v);return materials.length-1;};
 for(const row of rows)for(let j=0;j<3;j++)phys.push(row.map(t=>{const v=mat(logical.get(t));clones.get(t).push(v);return v;}));
 for(const [t,C]of clones){const e=C.length/3,v=logical.get(t);for(let j=0;j<e;j++)for(let k=0;k<2;k++){const T=k?[C[3*j],C[3*((j+1)%e)+1],C[3*((j+1)%e)+2]]:C.slice(3*j,3*j+3),p=mat(zero),w=mat(comp(v));for(const c of T)phys.push([c,p,w]);}}
 const N=phys.length;if(M!==5*n-1||N!==21*M||materials.length!==N||phys.some(r=>new Set(r).size!==3)||new Set(phys.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size!==N)throw Error("proper");
 const degree=z(N),owners=Array.from({length:N},()=>[]);for(let t=0;t<N;t++)for(const v of phys[t]){degree[v]++;owners[v].push(t);}if(degree.some(v=>v!==3))throw Error("cubic");
 const seen=new Set([0]),stack=[0];while(stack.length){const a=stack.pop();for(const v of phys[a])for(const t of owners[v])if(!seen.has(t)){seen.add(t);stack.push(t);}}if(seen.size!==N)throw Error("connected");
 for(const row of phys)for(let i=0;i<q;i++)if(mod(row.reduce((s,v)=>s+materials[v][i],0))!==(i===0?1:0))throw Error("actual row identity");
 const Y=materials.map(v=>v.map(mod)),U=[...right,...left];
 if(basis(Y).length!==q||basis(U.flat()).length!==q)throw Error("span");
 const Krows=phys.map(r=>r.every(v=>inSpan(Y[v],[unit]))),retained=new Set(phys.flatMap((_,i)=>Krows[i]?[i]:[])),owned=U.map(V=>{const ok=Y.map(a=>inSpan(a,V)),L=[];for(let i=0;i<N;i++)if(!retained.has(i)&&phys[i].every(v=>ok[v])){retained.add(i);L.push(i);}return L;});
 const menus=U.map((V,j)=>all(V.length).filter(l=>dot(l,coords(unit,V))===1&&owned[j].every(t=>{const x=phys[t].map(v=>dot(l,coords(Y[v],V)));return x.every(a=>a<2)&&x.reduce((a,b)=>a+b,0)===1;})));
 if(menus.some(M=>M.length!==3))throw Error("actual menus");
 for(let j=0;j<U.length;j++)for(const a of U[j])if(!inSpan(a,basis(Y)))throw Error("nonactual scope");
 const LJ=U.map(V=>{const B=[unit],L=[];for(const v of V)if(!inSpan(v,basis(B))){B.push(v);L.push(v);}return L;}),cols=LJ.flat(),offs=LJ.map((_,j)=>LJ.slice(0,j).reduce((s,L)=>s+L.length,0)),ker=nullspace(Array.from({length:q-1},(_,i)=>cols.map(v=>v[i+1])),cols.length),rhs=ker.map(a=>{const v=lin(cols,a);if(v.slice(1).some(Boolean))throw Error("K offset");return v[0];});
 const con=menus.map((M,j)=>M.map(l=>ker.map(a=>LJ[j].reduce((s,v,i)=>mod(s+a[offs[j]+i]*dot(l,coords(v,U[j]))),0)))),ref=con.map(M=>M[0]),target=ref.reduce((a,b)=>sub(a,b),rhs.slice()),dif=con.map((M,j)=>M.map(a=>sub(a,ref[j]))),DD=basis(dif.flat()),delta=DD.length;
 if(delta!==n||ker.length!==n)throw Error("syndrome rank");
 const goal=coords(target,DD),shift=dif.map(M=>M.map(a=>coords(a,DD)));
 let W=[],Rj=[],candidates=0;for(let j=0;j<U.length;j++){const a=basis(shift[j]);if(a.length!==1||new Set(shift[j].map(key)).size!==3||menus[j].length!==3)continue;candidates++;if(!inSpan(a[0],basis(W))){W.push(a[0]);Rj.push(j);}}
 if(W.length!==delta||candidates!==2*n||Rj.some((j,i)=>j!==i))throw Error("reservoir");
 const out=U.map((_,j)=>j).filter(j=>!Rj.includes(j)),anchor=coords(goal,W),rcoords=shift.map(M=>M.map(v=>coords(v,W))),mOf=Rj.map((j,h)=>[0,1,2].map(x=>{const k=rcoords[j].findIndex(v=>v[h]===x&&v.every((a,g)=>g===h||a===0));if(k<0)throw Error("not a reserve bijection");return k;}));
 const source=menus.map((M,j)=>M.map(l=>{const row=j<n?R[j]:L[j-n];const a=row.map(t=>dot(l,coords(logical.get(t).map(mod),U[j])));if(a.some(x=>x>1)||a.reduce((s,v)=>s+v,0)!==1)throw Error("source local mode");return a;}));
 // Verify mechanical reservoir formula on each matched block: values of right and left pair agree.
 for(let j=0;j<out.length;j++)for(let m=0;m<3;m++){const a=source[out[j]][m],proj=rcoords[out[j]][m];if(proj.some((v,k)=>k!==j&&v))throw Error("nonlocal reserve");
  const v=mod(anchor[j]-proj[j]),b=source[Rj[j]][mOf[j][v]];if(key(a)!==key(b))throw Error("actual reserve correspondence");}
 const DB=[unit],ownerIdx=[-1];for(let j=0;j<U.length;j++)for(const v of LJ[j])if(!inSpan(v,basis(DB))){DB.push(v);ownerIdx.push(j);}
 if(DB.length!==q)throw Error("full B span");
 const yc=Y.map(v=>coords(v,DB)),values=menus.map((M,j)=>M.map(l=>DB.slice(1).map((a,i)=>ownerIdx[i+1]===j?dot(l,coords(a,U[j])):0)));
 // Since the actual reserve projection is supported on its matched exterior block, combine
 // exactly its nonlinear response with that exterior contribution. All exterior tuples allowed.
 const block=out.map((j,i)=>menus[j].map((_,m)=>add(values[j][m],values[Rj[i]][mOf[i][mod(anchor[i]-rcoords[j][m][i])]])));
 const DMap=new Map();for(const v of Y)DMap.set(key(v),v);const forms=[...DMap.values()],total=3n**BigInt(n);
 const records=forms.map(v=>{const a=coords(v,DB),g=block.map((M,i)=>M.map(w=>dot(a.slice(1),w))),orig=source.slice(n).map((M,i)=>M.map(([x,y])=>mod((v[3*i+1]+v[3*i+3])*x+v[3*i+2]*y)));
  // Verify all actual source block contributions (basis K offsets kept explicit).
  if(a[0]!==v[0]||g.some((M,i)=>key(M)!==key(orig[i])))throw Error("independent actual block readout identity");
  return {v,c:a[0],g,orig};});
 const lookup=new Map(records.map(a=>[key(a.v),a])),memo=new Map(),stat={distinctForms:forms.length,unaryTests:0,pairTests:0,uniqueHist:0,independentHistogramChecks:0,maxScalarStates:0,maxIndependentBlockSupport:0,nonzeroAliasEquations:0};
 function hist(R){const k=key(R.v);if(memo.has(k))return memo.get(k);
  let a=[0n,0n,0n];a[R.c]=1n;for(const M of R.g){const b=[0n,0n,0n];for(let i=0;i<3;i++)for(const g of M)b[mod(i+g)]+=a[i];a=b;stat.maxScalarStates=Math.max(stat.maxScalarStates,a.filter(x=>x>0n).length);}
  const V=R.orig.flatMap((M,i)=>M.some(Boolean)?[i]:[]);if(V.length>4)throw Error("strict source pair support");stat.maxIndependentBlockSupport=Math.max(stat.maxIndependentBlockSupport,V.length);const b=[0n,0n,0n],mult=3n**BigInt(n-V.length);
  function rec(j,v){if(j===V.length){b[v]+=mult;return;}for(const x of R.orig[V[j]])rec(j+1,mod(v+x));}rec(0,R.v[0]);
  if(a.some((x,i)=>x!==b[i])||a.reduce((s,x)=>s+x,0n)!==total)throw Error("independent hist compare");stat.uniqueHist++;stat.independentHistogramChecks++;memo.set(k,a);return a;
 }
 const global=new Set(),eq=[],nonzero=new Set();function push(v){if(v.some(Boolean)&&!nonzero.has(key(v))){eq.push(v);nonzero.add(key(v));stat.nonzeroAliasEquations++;}}
 for(const R of records){const h=hist(R);stat.unaryTests++;if(h[2]===0n)global.add(key(R.v));for(let c=0;c<3;c++)if(h[c]===total)push(sub(R.v,scale(unit,c)));}
 for(let i=0;i<records.length;i++)for(let j=i+1;j<records.length;j++){const A=records[i],B=records[j];for(const sign of [1,2]){const off=sign===1?1:0,v=sub(add(A.v,scale(B.v,sign)),scale(unit,off)),R={v,c:mod(A.c+sign*B.c-off),g:A.g.map((a,i)=>a.map((x,m)=>mod(x+sign*B.g[i][m]))),orig:A.orig.map((a,i)=>a.map((x,m)=>mod(x+sign*B.orig[i][m])))};stat.pairTests++;if(hist(R)[0]===total)push(v);}}
 const Qeq=basis(eq);if(Qeq.length!==n||Qeq.some(v=>v[0]!==0))throw Error("alias rank");
 for(let i=0;i<n;i++){const a=logical.get(L[i][0]).map(mod),d0=logical.get(R[i][0]).map(mod);if(!inSpan(sub(a,d0),Qeq))throw Error("missing A=D");}
 const newK=nullspace(Qeq.map(v=>v.slice(1)),q-1);if(newK.length!==2*n)throw Error("new chart dim");
 function re(v){return [v[0],...newK.map(a=>dot(v.slice(1),a))];}
 const YY=Y.map(re);for(const row of phys)if(key(row.reduce((a,j)=>add(a,YY[j]),z(2*n+1)))!==key([1,...z(2*n)]))throw Error("rechart original row identity");
 // Compare exact material binary owner coverage before and after GLOBAL support saturation.
 const local=new Set();for(const R of records){const v=R.v;if(inSpan(v,[unit])&&v[0]<2){local.add(key(v));continue;}for(let j=0;j<U.length;j++){const a=coords(v,U[j]);if(a&&menus[j].every(l=>dot(a,l)<2)){local.add(key(v));break;}}}
 if([...local].some(v=>!global.has(v)))throw Error("unsound local binary coverage");
 const locallyLost=Y.filter(v=>!local.has(key(v))).length,globallyLost=Y.filter(v=>!global.has(key(v))).length,localPay=phys.filter(row=>row.some(v=>!local.has(key(Y[v])))).length,globalPay=phys.filter(row=>row.some(v=>!global.has(key(Y[v])))).length;
 for(let i=0;i<n;i++){const v=logical.get("H"+i).map(mod);if(U.some(P=>inSpan(v,P))||!global.has(key(v)))throw Error("H not strict global binary");}
 // Every original all-global-binary row has exact profile values on all supported states by field row identity.
 // Independent check a representative actual full-support state all C/F selected (A=B=D=0).
 const x=materials.map(v=>v[0]);if(x.some(v=>v!==0&&v!==1)||phys.some(row=>row.reduce((s,j)=>s+x[j],0)!==1))throw Error("analytic actual target preservation");
 // Recompute local owner binary coverage after projecting each scope and EVERY old local mode.
 const UU=U.map(V=>basis(V.map(re))),MM=U.map((V,j)=>{const A=V.map(re),B=UU[j],map=menus[j].map(l=>B.map(v=>{const C=[],I=[];for(let i=0;i<A.length;i++)if(!inSpan(A[i],basis(C))){C.push(A[i]);I.push(i);}const a=coords(v,C);return mod(a.reduce((s,x,i)=>s+x*l[I[i]],0));}));for(let k=0;k<A.length;k++)for(let m=0;m<map.length;m++)if(dot(coords(A[k],B),map[m])!==menus[j][m][k])throw Error("new local mode consistency");return map;});
 const newLocal=new Set();for(const R of records){const v=re(R.v);if(v.slice(1).every(x=>x===0)&&v[0]<2){newLocal.add(key(R.v));continue;}for(let j=0;j<UU.length;j++){const a=coords(v,UU[j]);if(a&&MM[j].every(l=>dot(a,l)<2)){newLocal.add(key(R.v));break;}}}
 if([...newLocal].some(v=>!global.has(v)))throw Error("new local unsound");
 const newPay=phys.filter(row=>row.some(v=>!newLocal.has(key(Y[v])))).length;
 return {n,N,M,oldGF3Dim:d,newGF3Dim:newK.length,aliasRank:Qeq.length,packets:U.length,compatibleSupport:String(total),fullSupportUniform:true,stat,localBinaryDistinct:local.size,globalBinaryDistinct:global.size,localLostPhysical:locallyLost,globalLostPhysical:globallyLost,localPay,globalPay,rechartedLocalPay:newPay,HStrict:n,originalRowIdentityChecks:N,analyticOriginalTargetRows:N};
}
return [run(8),run(16)];