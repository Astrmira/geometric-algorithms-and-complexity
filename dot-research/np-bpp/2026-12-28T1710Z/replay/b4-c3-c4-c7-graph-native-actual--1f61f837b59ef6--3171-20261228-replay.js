// Fixed n8/n16 canonical onehot carriers, binary grouped surjective reserves.
// Exact supporting law, exterior and reserve-fiber CE; no full tuple enumeration.
// Actual GF3 affine readouts, supplied singleton scopes, no raw input.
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
 const d=2*n,q=d+1,unit=[1,...z(d)],zero=z(q),logical=new Map(),rows=[],L=[],groupscope=[[],[],[]];
 const plus=(a,b)=>a.map((x,i)=>x+b[i]),comp=a=>unit.map((v,i)=>v-a[i]),put=(t,v)=>{if(logical.has(t))throw Error("dup");logical.set(t,v);return t;};
 for(let i=0;i<n;i++){const X=z(q),Y=z(q);X[2*i+1]=1;Y[2*i+2]=1;const Z=comp(plus(X,Y));const x=put("X"+i,X),y=put("Y"+i,Y),w=put("Z"+i,Z);
  rows.push([x,y,w]);L.push([x,y,w]);groupscope[0].push(basis([unit,Y.map(mod)]));groupscope[1].push(basis([unit,Z.map(mod)]));groupscope[2].push(basis([unit,X.map(mod)]));
 }
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const a=L[i][0],b=L[j][0],t=put("T"+i+"_"+j,comp(plus(logical.get(a),logical.get(b))));rows.push([a,b,t]);}
 for(let i=0;i+1<n;i++){const a=L[i][1],b=L[i+1][1],t=put("V"+i,comp(plus(logical.get(a),logical.get(b))));rows.push([a,b,t]);}
 const M=rows.length,phys=[],materials=[],clones=new Map([...logical.keys()].map(t=>[t,[]])),mat=v=>{materials.push(v);return materials.length-1;};
 for(const row of rows)for(let j=0;j<3;j++)phys.push(row.map(t=>{const v=mat(logical.get(t));clones.get(t).push(v);return v;}));
 for(const [t,C]of clones){const e=C.length/3,v=logical.get(t);for(let j=0;j<e;j++)for(let k=0;k<2;k++){const T=k?[C[3*j],C[3*((j+1)%e)+1],C[3*((j+1)%e)+2]]:C.slice(3*j,3*j+3),p=mat(zero),w=mat(comp(v));for(const c of T)phys.push([c,p,w]);}}
 const N=phys.length;if(M!==2*n-1+n*(n-1)/2||N!==21*M||materials.length!==N||phys.some(r=>new Set(r).size!==3)||new Set(phys.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size!==N)throw Error("proper");
 const degree=z(N),owners=Array.from({length:N},()=>[]);for(let t=0;t<N;t++)for(const v of phys[t]){degree[v]++;owners[v].push(t);}if(degree.some(v=>v!==3))throw Error("cubic");
 const seen=new Set([0]),stack=[0];while(stack.length){const a=stack.pop();for(const v of phys[a])for(const t of owners[v])if(!seen.has(t)){seen.add(t);stack.push(t);}}if(seen.size!==N)throw Error("connected");
 for(const row of phys)for(let i=0;i<q;i++)if(mod(row.reduce((s,v)=>s+materials[v][i],0))!==(i===0?1:0))throw Error("row identity");
 const Y=materials.map(v=>v.map(mod)),U=groupscope.flat();if(basis(Y).length!==q||basis(U.flat()).length!==q)throw Error("span");
 const Krows=phys.map(r=>r.every(v=>inSpan(Y[v],[unit]))),retained=new Set(phys.flatMap((_,i)=>Krows[i]?[i]:[])),owned=U.map(V=>{const ok=Y.map(a=>inSpan(a,V)),L=[];for(let i=0;i<N;i++)if(!retained.has(i)&&phys[i].every(v=>ok[v])){retained.add(i);L.push(i);}return L;});
 const labels=U.map((_,j)=>logical.get(L[j%n][j<n?1:j<2*n?2:0]).map(mod));
 const menus=U.map((V,j)=>all(V.length).filter(l=>dot(l,coords(unit,V))===1&&dot(l,coords(labels[j],V))<2&&owned[j].every(t=>{const x=phys[t].map(v=>dot(l,coords(Y[v],V)));return x.every(a=>a<2)&&x.reduce((a,b)=>a+b,0)===1;})));
 if(menus.some(M=>M.length!==2))throw Error("binary actual menus");
 const bits=menus.map((M,j)=>M.map(l=>dot(l,coords(labels[j],U[j]))));
 const LJ=U.map(V=>{const B=[unit],L=[];for(const v of V)if(!inSpan(v,basis(B))){B.push(v);L.push(v);}return L;}),cols=LJ.flat(),offs=LJ.map((_,j)=>LJ.slice(0,j).reduce((s,L)=>s+L.length,0)),ker=nullspace(Array.from({length:q-1},(_,i)=>cols.map(v=>v[i+1])),cols.length),rhs=ker.map(a=>{const v=lin(cols,a);if(v.slice(1).some(Boolean))throw Error("K offset");return v[0];});
 const con=menus.map((M,j)=>M.map(l=>ker.map(a=>LJ[j].reduce((s,v,i)=>mod(s+a[offs[j]+i]*dot(l,coords(v,U[j]))),0)))),ref=con.map(M=>M[0]),target=ref.reduce((a,b)=>sub(a,b),rhs.slice()),dif=con.map((M,j)=>M.map(a=>sub(a,ref[j]))),DD=basis(dif.flat()),delta=DD.length;if(delta!==n||ker.length!==n)throw Error("syndrome rank");
 const goal=coords(target,DD),shift=dif.map(M=>M.map(a=>coords(a,DD))),buckets=new Map();let individual=0;
 for(let j=0;j<U.length;j++){const B=basis(shift[j]),k=bkey(B),size=new Set(shift[j].map(key)).size;if(B.length!==1||size!==2)throw Error("strict rank1 binary");if(size===3)individual++;if(!buckets.has(k))buckets.set(k,{B,j:[]});buckets.get(k).j.push(j);}
 let W=[],Rg=[];for(const {B,j}of buckets.values())if(j.length>=2&&!inSpan(B[0],basis(W))){W.push(B[0]);Rg.push(j.slice(0,2));}
 if(W.length!==delta||Rg.some((g,i)=>g[0]!==i||g[1]!==n+i))throw Error("greedy paired reserve");
 const used=new Set(Rg.flat()),out=U.map((_,j)=>j).filter(j=>!used.has(j)),anchor=coords(goal,W),rcoords=shift.map(M=>M.map(v=>coords(v,W)));
 const G=Rg.map((J,k)=>{const modes=all(J.length,2),fib=Array.from({length:3},()=>[]);for(let m=0;m<modes.length;m++){const v=J.reduce((a,j,i)=>add(a,rcoords[j][modes[m][i]]),z(n));if(v.some((a,i)=>i!==k&&a))throw Error("reserve group line");fib[v[k]].push(m);}if(fib.some(a=>!a.length)||fib.map(a=>a.length).sort().join()!=="1,1,2")throw Error("surjection");return {J,modes,fib};});
 for(let j=0;j<n;j++)for(let m=0;m<2;m++){const p=rcoords[out[j]][m];if(p.some((a,i)=>i!==j&&a))throw Error("nonlocal ext");const f=G[j].fib[mod(anchor[j]-p[j])],x=bits[out[j]][m];if(f.length!==(x?1:2)||f.some(t=>x+G[j].J.reduce((a,p,i)=>a+bits[p][G[j].modes[t][i]],0)!==1))throw Error("actual fiber onehot");}
 const DB=[unit],ownerIdx=[-1];for(let j=0;j<U.length;j++)for(const v of LJ[j])if(!inSpan(v,basis(DB))){DB.push(v);ownerIdx.push(j);}if(DB.length!==q)throw Error("full B span");
 const yc=Y.map(v=>coords(v,DB)),values=menus.map((M,j)=>M.map(l=>DB.slice(1).map((a,i)=>ownerIdx[i+1]===j?dot(l,coords(a,U[j])):0)));
 const groups=new Map();for(const row of phys){const A=row.map(v=>yc[v]).sort((a,b)=>key(a).localeCompare(key(b)));if(key(A.reduce((a,b)=>add(a,b),z(q)))!==key(unit))throw Error("affine readout");const k=A.map(key).join("|");if(!groups.has(k))groups.set(k,{A,w:0});groups.get(k).w++;}
 const tables=[],Fd=2n**BigInt(n),stat={maxProfileRank:0,maxControlRank:0,maxDependentReserveControls:0,stochasticDependentProfiles:0,detAffineProfiles:0,constantProfiles:0,exteriorCalls:0,fiberCalls:0,independentChecks:0,maxStates:0,maxFiberProfileStates:0,maxSupport:0,profileCells:0};
 function hist(a){const M=new Map();for(const v of a){const k=key(v);if(!M.has(k))M.set(k,{v,c:0n});M.get(k).c++;}return {M,den:BigInt(a.length)};}
 function same(a,b){return a.M.size===b.M.size&&[...a.M].every(([k,v])=>b.M.has(k)&&v.c*b.den===b.M.get(k).c*a.den);}
 for(const C of groups.values()){
  const P=basis(C.A.map(a=>a.slice(1))),s=P.length,AR=C.A.map(a=>({c:a[0],a:coords(a.slice(1),P)}));stat.maxProfileRank=Math.max(stat.maxProfileRank,s);
  const H=G.map(g=>g.modes.map(M=>P.map(a=>dot(a,g.J.reduce((v,j,i)=>add(v,values[j][M[i]]),z(d)))))),Dists=G.map((g,j)=>g.fib.map(f=>hist(f.map(m=>H[j][m])))),aff=[],constant=[],dependent=[];
  for(let j=0;j<n;j++){const ds=Dists[j];if(ds.every(h=>h.M.size===1)){const a=[...ds[0].M.values()][0].v,b=sub([...ds[1].M.values()][0].v,a);if(key(add(a,scale(b,2)))===key([...ds[2].M.values()][0].v)){aff.push({j,a,b});stat.detAffineProfiles++;continue;}}
   if(same(ds[0],ds[1])&&same(ds[0],ds[2])){constant.push(j);stat.constantProfiles++;}else{dependent.push(j);if(ds.some(h=>h.M.size>1))stat.stochasticDependentProfiles++;}}
  stat.maxDependentReserveControls=Math.max(stat.maxDependentReserveControls,dependent.length);
  const base=[...aff.reduce((a,b)=>add(a,add(b.a,scale(b.b,anchor[b.j]))),z(s)),...dependent.map(j=>anchor[j])];
  const direct=out.map(j=>menus[j].map((l,m)=>{const p=scale(rcoords[j][m],2),a=aff.reduce((a,b)=>add(a,scale(b.b,p[b.j])),P.map(v=>dot(v,values[j][m])));return [...a,...dependent.map(i=>p[i])];}));
  const shift0=direct.map(M=>M[0]),offset=shift0.reduce((a,b)=>add(a,b),base),diff=direct.map((M,j)=>M.map(a=>sub(a,shift0[j]))),bank=basis(diff.flat()),rank=bank.length,disp=diff.map(M=>M.map(v=>coords(v,bank)));stat.maxControlRank=Math.max(stat.maxControlRank,rank);
  const risk=new Map();for(const a of all(s)){const x=AR.map(v=>mod(v.c+dot(v.a,a)));risk.set(key(a),C.w*Number(x.some(v=>v===2)||x.reduce((a,b)=>a+b,0)!==1));}
  const Pactual=P.map(a=>lin(DB.slice(1),a)),support=[];for(let i=0;i<n;i++)if(Pactual.some(v=>v.slice(2*i+1,2*i+3).some(Boolean)))support.push(i);if(support.length>2)throw Error("strict support");stat.maxSupport=Math.max(stat.maxSupport,support.length);
  tables.push({P,s,rank,offset,bank,disp,risk,aff,constant,dependent,Dists,H,Pactual,support});
 }
 function conv(initial,dists){let A=new Map([[key(initial),{v:initial,c:1n}]]),den=1n;for(const h of dists){const B=new Map();for(const {v,c}of A.values())for(const o of h.M.values()){const a=add(v,o.v),k=key(a);if(!B.has(k))B.set(k,{v:a,c:0n});B.get(k).c+=c*o.c;}A=B;den*=h.den;stat.maxFiberProfileStates=Math.max(stat.maxFiberProfileStates,A.size);}return {A,den};}
 function independent(T,ep,rp){const D=new Map();function rec(k,x,w){if(k===T.support.length){const a=key(T.Pactual.map(v=>dot(v,x)));D.set(a,(D.get(a)??0n)+w);return;}const i=T.support[k];for(const m of ep[i]<0?[0,1]:[ep[i]]){const X=bits[out[i]][m],v=mod(anchor[i]-rcoords[out[i]][m][i]),fiber=rp[i]<0?G[i].fib[v]:[rp[i]],px=ep[i]<0?2n:4n;for(const t of fiber){if(!G[i].fib[v].includes(t))throw Error("pinned wrong fiber");const Y=bits[G[i].J[0]][G[i].modes[t][0]],y=x.slice();y[2*i+1]=X;y[2*i+2]=Y;rec(k+1,y,w*(px/BigInt(fiber.length)));}}}const x=z(q);x[0]=1;rec(0,x,1n);return {D,den:4n**BigInt(T.support.length)};}
 function verify(T,C,den,ep,rp){const {D,den:b}=independent(T,ep,rp);if(C.size!==D.size||[...C].some(([k,v])=>!D.has(k)||v*b!==D.get(k)*den))throw Error("independent conditional law");stat.independentChecks++;stat.profileCells+=C.size;}
 const memo=new Map(),norp=z(n).map(()=>-1);
 function extDist(T,i,ep){const k="e"+i+"|"+ep.join(",");if(memo.has(k))return memo.get(k);
  let A=new Map([[key(z(T.rank)),{v:z(T.rank),c:1n}]]);for(let j=0;j<n;j++){const B=new Map();for(const {v,c}of A.values())for(const m of ep[j]<0?[0,1]:[ep[j]]){const x=add(v,T.disp[j][m]),k=key(x);if(!B.has(k))B.set(k,{v:x,c:0n});B.get(k).c+=c;}A=B;stat.maxStates=Math.max(stat.maxStates,A.size);}
  const C=new Map();for(const {v,c}of A.values()){const x=T.rank?add(T.offset,lin(T.bank,v)):T.offset,dists=[...T.constant.map(j=>T.Dists[j][0]),...T.dependent.map((j,k)=>T.Dists[j][x[T.s+k]])],law=conv(x.slice(0,T.s),dists);if(Fd%law.den)throw Error("den");for(const [k,o]of law.A)C.set(k,(C.get(k)??0n)+c*o.c*(Fd/law.den));}
  const den=(2n**BigInt(ep.filter(x=>x<0).length))*Fd;verify(T,C,den,ep,norp);stat.exteriorCalls++;const a={C,den};memo.set(k,a);return a;
 }
 let Efix=null,exInput=null;
 function fibDist(T,i,rp){const k="r"+i+"|"+rp.join(",");if(memo.has(k))return memo.get(k);
  const dists=G.map((g,j)=>hist((rp[j]<0?g.fib[exInput[j]]:[rp[j]]).map(m=>T.H[j][m]))),initial=out.reduce((v,j,i)=>add(v,T.P.map(a=>dot(a,values[j][Efix[i]]))),z(T.s)),law=conv(initial,dists),C=new Map([...law.A].map(([k,o])=>[k,o.c*(Fd/law.den)]));verify(T,C,Fd,Efix,rp);stat.fiberCalls++;const a={C,den:Fd};memo.set(k,a);return a;
 }
 function query(pin,ext){let den=null,N=0n;for(let i=0;i<tables.length;i++){const T=tables[i],a=ext?extDist(T,i,pin):fibDist(T,i,pin);if(den===null)den=a.den;else if(den!==a.den)throw Error("common den");if([...a.C.values()].reduce((a,b)=>a+b,0n)!==den)throw Error("probability mass");for(const [k,v]of a.C)N+=v*BigInt(T.risk.get(k));}return {den,N};}
 const ep=z(n).map(()=>-1),start=query(ep,true);if(16n*start.N!==BigInt(36*n*(n-1)/2+9*(n-1))*start.den)throw Error("analytic mean");
 let cur=start;for(let i=0;i<n;i++){const C=[];for(let m=0;m<2;m++){const p=ep.slice();p[i]=m;C.push({...query(p,true),m});}if(C.reduce((s,a)=>s+a.N,0n)!==cur.N||C.reduce((s,a)=>s+a.den,0n)!==cur.den)throw Error("exterior prefix partition");const b=C.reduce((a,b)=>a.N*b.den<=b.N*a.den?a:b);if(b.N*cur.den>cur.N*b.den)throw Error("CE ext");ep[i]=b.m;cur=b;}
 Efix=ep.slice();exInput=out.reduce((a,j,i)=>sub(a,rcoords[j][ep[i]]),anchor.slice());const mid=cur,rp=z(n).map(()=>-1);cur=query(rp,false);if(cur.N*mid.den!==mid.N*cur.den)throw Error("same transition law");
 for(let i=0;i<n;i++){const fiber=G[i].fib[exInput[i]],C=[];for(const m of fiber){const p=rp.slice();p[i]=m;C.push({...query(p,false),m});}if(C.reduce((s,a)=>s+a.N,0n)!==BigInt(fiber.length)*cur.N||C.some(a=>a.den!==cur.den))throw Error("fiber conditioning law");const b=C.reduce((a,b)=>a.N<=b.N?a:b);if(b.N>cur.N)throw Error("CE fiber");rp[i]=b.m;cur=b;}
 const allm=z(U.length);for(let i=0;i<n;i++){allm[out[i]]=ep[i];for(let j=0;j<2;j++)allm[G[i].J[j]]=G[i].modes[rp[i]][j];}
 const V=z(q);V[0]=1;for(let j=0;j<U.length;j++)for(let i=1;i<q;i++)if(ownerIdx[i]===j)V[i]=values[j][allm[j]][i-1];for(let j=0;j<U.length;j++)for(let i=0;i<U[j].length;i++)if(dot(V,coords(U[j][i],DB))!==menus[j][allm[j]][i])throw Error("backfill");
 const y=yc.map(a=>dot(a,V)),Rbad=phys.filter(r=>r.some(i=>y[i]===2)||r.reduce((s,i)=>s+y[i],0)!==1).length;if(BigInt(Rbad)*cur.den!==cur.N)throw Error("risk");
 const x=y.map((a,i)=>{if(a===2){if(owners[i].some(t=>retained.has(t)))throw Error("nonbinary retained");return 0;}return a;});let Wphys=x.reduce((a,b)=>a+b,0),drop=0;for(let i=0;i<N&&Wphys>N/3;i++)if(x[i]){x[i]=0;Wphys--;drop++;}const D=phys.filter(r=>r.reduce((s,i)=>s+x[i],0)%2===0).length;if(D>2*Rbad||Wphys>N/3)throw Error("legal");
 let C=new Map([["00",1n]]);for(let i=0;i<n;i++){const B=new Map();for(const [k,c]of C)for(let m=0;m<3;m++){const xx=m===0,yy=m===1;if((xx&&k[1]==="1")||(yy&&k[0]==="1"))continue;const a=(yy?"1":"0")+(xx||k[1]==="1"?"1":"0");B.set(a,(B.get(a)??0n)+c);}C=B;}const count=[...C.values()].reduce((a,b)=>a+b,0n);
 return {n,N,M,canonicalGF3Dim:d,Qdim:q,packets:U.length,menuSize:2,covered:retained.size,delta,individualFullReserve:individual,surjectivePairGroups:Rg.length,buckets:buckets.size,remainingSyndrome:0,compatibleSupportCount:String(3n**BigInt(n)),exteriorCount:String(2n**BigInt(n)),lawMassRatioExtreme:String(2n**BigInt(n)),groups:tables.length,stat,initial:[String(start.N),String(start.den)],mean:Number(start.N)/Number(start.den),mid:[String(mid.N),String(mid.den)],afterExteriorMean:Number(mid.N)/Number(mid.den),exteriorXones:ep.filter((m,i)=>bits[out[i]][m]===1).length,Rbad,W:Wphys,D,analyticCanonicalTargetCount:String(count),clamp:y.filter(v=>v===2).length,drop};
}
return [run(8),run(16)];