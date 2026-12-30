// Fixed n8/n16 actual canonical onehot path + nonlocal B clique risk.
// Iterated quotient paired-binary reserve; reverse dependent Markov CE.
// Exact independent profile transfer, no raw or full mode enumeration.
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
 const d=n+1,q=d+1,unit=[1,...z(d)],zero=z(q),logical=new Map(),rows=[],A=[],B=[],U=[];
 const plus=(a,b)=>a.map((x,i)=>x+b[i]),comp=a=>unit.map((v,i)=>v-a[i]),put=(t,v)=>{if(logical.has(t))throw Error("dup");logical.set(t,v);return t;};
 for(let i=0;i<=n;i++){const b=z(q);b[i+1]=1;B.push(put("B"+i,b));}
 for(let i=0;i<n;i++){const a=put("A"+i,comp(plus(logical.get(B[i]),logical.get(B[i+1]))));A.push(a);rows.push([a,B[i],B[i+1]]);}
 for(let i=0;i<=n;i++)for(let j=i+1;j<=n;j++){const t=put("T"+i+"_"+j,comp(plus(logical.get(B[i]),logical.get(B[j]))));rows.push([B[i],B[j],t]);}
 const packetNames=[...A,...B];for(const t of packetNames)U.push(basis([unit,logical.get(t).map(mod)]));
 const M=rows.length,phys=[],materials=[],clones=new Map([...logical.keys()].map(t=>[t,[]])),mat=v=>{materials.push(v);return materials.length-1;};
 for(const row of rows)for(let j=0;j<3;j++)phys.push(row.map(t=>{const v=mat(logical.get(t));clones.get(t).push(v);return v;}));
 for(const [t,C]of clones){const e=C.length/3,v=logical.get(t);for(let j=0;j<e;j++)for(let k=0;k<2;k++){const T=k?[C[3*j],C[3*((j+1)%e)+1],C[3*((j+1)%e)+2]]:C.slice(3*j,3*j+3),p=mat(zero),w=mat(comp(v));for(const c of T)phys.push([c,p,w]);}}
 const N=phys.length;if(M!==n+(n+1)*n/2||N!==21*M||materials.length!==N||phys.some(r=>new Set(r).size!==3)||new Set(phys.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size!==N)throw Error("proper");
 const degree=z(N),owners=Array.from({length:N},()=>[]);for(let t=0;t<N;t++)for(const v of phys[t]){degree[v]++;owners[v].push(t);}if(degree.some(v=>v!==3))throw Error("cubic");
 const seen=new Set([0]),stack=[0];while(stack.length){const a=stack.pop();for(const v of phys[a])for(const t of owners[v])if(!seen.has(t)){seen.add(t);stack.push(t);}}if(seen.size!==N)throw Error("connected");
 for(const row of phys)for(let i=0;i<q;i++)if(mod(row.reduce((s,v)=>s+materials[v][i],0))!==(i===0?1:0))throw Error("row identity");
 const Y=materials.map(v=>v.map(mod));if(basis(Y).length!==q||basis(U.flat()).length!==q)throw Error("span");
 const Krows=phys.map(r=>r.every(v=>inSpan(Y[v],[unit]))),retained=new Set(phys.flatMap((_,i)=>Krows[i]?[i]:[])),owned=U.map(V=>{const ok=Y.map(a=>inSpan(a,V)),L=[];for(let i=0;i<N;i++)if(!retained.has(i)&&phys[i].every(v=>ok[v])){retained.add(i);L.push(i);}return L;});
 const labels=packetNames.map(t=>logical.get(t).map(mod)),menus=U.map((V,j)=>all(V.length).filter(l=>dot(l,coords(unit,V))===1&&dot(l,coords(labels[j],V))<2&&owned[j].every(t=>{const x=phys[t].map(v=>dot(l,coords(Y[v],V)));return x.every(a=>a<2)&&x.reduce((a,b)=>a+b,0)===1;})));
 if(menus.some(M=>M.length!==2))throw Error("binary actual menus");const bits=menus.map((M,j)=>M.map(l=>dot(l,coords(labels[j],U[j]))));
 const LJ=U.map(V=>{const B=[unit],L=[];for(const v of V)if(!inSpan(v,basis(B))){B.push(v);L.push(v);}return L;}),cols=LJ.flat(),offs=LJ.map((_,j)=>LJ.slice(0,j).reduce((s,L)=>s+L.length,0)),ker=nullspace(Array.from({length:q-1},(_,i)=>cols.map(v=>v[i+1])),cols.length),rhs=ker.map(a=>{const v=lin(cols,a);if(v.slice(1).some(Boolean))throw Error("K offset");return v[0];});
 const con=menus.map((M,j)=>M.map(l=>ker.map(a=>LJ[j].reduce((s,v,i)=>mod(s+a[offs[j]+i]*dot(l,coords(v,U[j]))),0)))),ref=con.map(M=>M[0]),target=ref.reduce((a,b)=>sub(a,b),rhs.slice()),dif=con.map((M,j)=>M.map(a=>sub(a,ref[j]))),DD=basis(dif.flat()),delta=DD.length;if(delta!==n||ker.length!==n)throw Error("syndrome rank");
 const goal=coords(target,DD),shift=dif.map(M=>M.map(a=>coords(a,DD)));
 let W=[],Rg=[],remaining=U.map((_,j)=>j),initialDirect=null,steps=[];
 while(true){const WB=basis(W),bucket=new Map();for(const j of remaining){const vs=shift[j].map(v=>reduce(v,WB)),P=basis(vs),k=bkey(P);if(P.length!==1||new Set(vs.map(key)).size!==2)continue;if(!bucket.has(k))bucket.set(k,{P,J:[]});bucket.get(k).J.push(j);}
  const elig=[...bucket.values()].filter(a=>a.J.length>=2);if(initialDirect===null)initialDirect=basis(elig.map(a=>a.P[0])).length;if(!elig.length)break;
  const J=elig[0].J.slice(0,2),w=shift[J[0]].find(v=>!inSpan(v,WB));W.push(w);Rg.push(J);remaining=remaining.filter(j=>!J.includes(j));steps.push({rank:W.length,candidateLines:elig.length});
 }
 if(W.length!==delta||initialDirect!==2||Rg.some((g,i)=>g[0]!==i||g[1]!==n+i)||remaining.length!==1||remaining[0]!==2*n)throw Error("triangular acquisition");
 const ext=remaining[0],anchor=coords(goal,W),rcoords=shift.map(M=>M.map(v=>coords(v,W))),G=Rg.map((J,k)=>{const modes=all(2,2),fib=Array.from({length:3},()=>[]),cv=modes.map(M=>J.reduce((a,j,i)=>add(a,rcoords[j][M[i]]),z(n)));for(let m=0;m<4;m++){const v=cv[m];if(v.some((a,i)=>i!==k&&i!==k-1&&a))throw Error("actual dependency not Markov chain");fib[v[k]].push(m);}if(fib.some(a=>!a.length)||fib.map(a=>a.length).sort().join()!=="1,1,2")throw Error("surjection");return {J,modes,fib,cv};});
 if(rcoords[ext].some(v=>v.some((a,i)=>i!==n-1&&a)))throw Error("exterior locality");
 const groupBit=(j,m)=>bits[G[j].J[1]][G[j].modes[m][1]],groupA=(j,m)=>bits[G[j].J[0]][G[j].modes[m][0]];
 function fiber(j,e,parent){const v=mod(anchor[j]-rcoords[ext][e][j]-(j===n-1?0:G[j+1].cv[parent][j]));return G[j].fib[v];}
 // All actual Markov conditionals independently verify their source onehot fibers.
 for(let j=0;j<n;j++)for(let e=0;e<2;e++)for(const p of j===n-1?[0]:[0,1,2,3]){const b=j===n-1?bits[ext][e]:groupBit(j+1,p),f=fiber(j,e,p);if(f.length!==(b?1:2)||f.some(m=>groupA(j,m)+groupBit(j,m)+b!==1))throw Error("Markov mode correspondence");}
 const DB=[unit],ownerIdx=[-1];for(let j=0;j<U.length;j++)for(const v of LJ[j])if(!inSpan(v,basis(DB))){DB.push(v);ownerIdx.push(j);}if(DB.length!==q)throw Error("full B span");
 const yc=Y.map(v=>coords(v,DB)),values=menus.map((M,j)=>M.map(l=>DB.slice(1).map((a,i)=>ownerIdx[i+1]===j?dot(l,coords(a,U[j])):0)));
 const groups=new Map();for(const row of phys){const A=row.map(v=>yc[v]).sort((a,b)=>key(a).localeCompare(key(b)));if(key(A.reduce((a,b)=>add(a,b),z(q)))!==key(unit))throw Error("affine readout");const k=A.map(key).join("|");if(!groups.has(k))groups.set(k,{A,w:0});groups.get(k).w++;}
 const tables=[],den=2n**BigInt(n+1),stat={maxProfileRank:0,maxAncestorClosure:0,maxGroupSupport:0,maxOriginalBitSupport:0,calls:0,independentChecks:0,maxMarkovStates:0,maxIndependentStates:0,profileCells:0};
 for(const C of groups.values()){
  const P=basis(C.A.map(a=>a.slice(1))),s=P.length,AR=C.A.map(a=>({c:a[0],a:coords(a.slice(1),P)}));stat.maxProfileRank=Math.max(stat.maxProfileRank,s);
  const H=G.map(g=>g.modes.map(M=>P.map(a=>dot(a,g.J.reduce((v,j,i)=>add(v,values[j][M[i]]),z(d)))))),extH=menus[ext].map((_,m)=>P.map(a=>dot(a,values[ext][m]))),active=H.flatMap((a,i)=>a.some(v=>key(v)!==key(a[0]))?[i]:[]);
  stat.maxGroupSupport=Math.max(stat.maxGroupSupport,active.length);if(active.length)stat.maxAncestorClosure=Math.max(stat.maxAncestorClosure,n-Math.min(...active));
  const risk=new Map();for(const a of all(s)){const x=AR.map(v=>mod(v.c+dot(v.a,a)));risk.set(key(a),C.w*Number(x.some(v=>v===2)||x.reduce((a,b)=>a+b,0)!==1));}
  const Pactual=P.map(a=>lin(DB.slice(1),a)),support=[];for(let i=0;i<=n;i++)if(Pactual.some(v=>v[i+1]))support.push(i);if(support.length>2)throw Error("source support");stat.maxOriginalBitSupport=Math.max(stat.maxOriginalBitSupport,support.length);
  tables.push({P,s,H,extH,risk,Pactual,support});
 }
 const memo=new Map();
 function profile(T,i,ep,rp){const K=i+"|"+ep+"|"+rp.join(",");if(memo.has(K))return memo.get(K);
  const C=new Map();for(const e of ep<0?[0,1]:[ep]){let M=new Map([["0|"+key(T.extH[e]),{p:0,v:T.extH[e],c:ep<0?1n:2n}]]);for(let j=n-1;j>=0;j--){const Q=new Map();for(const {p,v,c}of M.values()){const F=fiber(j,e,p),list=rp[j]<0?F:[rp[j]];if(list.some(m=>!F.includes(m)))throw Error("pinned invalid existing prefix");const w=rp[j]<0?2n/BigInt(F.length):2n;for(const m of list){const a=add(v,T.H[j][m]),k=m+"|"+key(a);if(!Q.has(k))Q.set(k,{p:m,v:a,c:0n});Q.get(k).c+=c*w;}}M=Q;stat.maxMarkovStates=Math.max(stat.maxMarkovStates,M.size);}for(const {v,c}of M.values()){const k=key(v);C.set(k,(C.get(k)??0n)+c);}}
  // Independent Markov transfer on source B bits and ORIGINAL affine profile forms.
  const D=new Map();for(const e of ep<0?[0,1]:[ep]){const b=bits[ext][e],a=T.Pactual.map(v=>mod(v[0]+v[n+1]*b));let M=new Map([[b+"|"+key(a),{p:b,v:a,c:ep<0?1n:2n}]]);for(let j=n-1;j>=0;j--){const Q=new Map();for(const {p,v,c}of M.values()){const F=p?[0]:[0,1],list=rp[j]<0?F:[groupBit(j,rp[j])];if(list.some(b=>!F.includes(b))||(rp[j]>=0&&groupA(j,rp[j])+list[0]+p!==1))throw Error("independent pinned onehot");const w=rp[j]<0?2n/BigInt(F.length):2n;for(const b of list){const a=add(v,T.Pactual.map(v=>mod(v[j+1]*b))),k=b+"|"+key(a);if(!Q.has(k))Q.set(k,{p:b,v:a,c:0n});Q.get(k).c+=c*w;}}M=Q;stat.maxIndependentStates=Math.max(stat.maxIndependentStates,M.size);}for(const {v,c}of M.values()){const k=key(v);D.set(k,(D.get(k)??0n)+c);}}
  if(C.size!==D.size||[...C].some(([k,v])=>D.get(k)!==v)||[...C.values()].reduce((a,b)=>a+b,0n)!==den)throw Error("independent Markov law");
  stat.calls++;stat.independentChecks++;stat.profileCells+=C.size;memo.set(K,C);return C;
 }
 function query(ep,rp){let v=0n;for(let i=0;i<tables.length;i++){const T=tables[i],C=profile(T,i,ep,rp);for(const [k,c]of C)v+=c*BigInt(T.risk.get(k));}return v;}
 // Independent pair-marker initial risk law from B Markov chain.
 let analytic=0n;for(let a=0;a<=n;a++)for(let b=a+1;b<=n;b++){let D=new Map();for(const bit of [0,1])D.set(bit+"|"+(n===a?bit:0)+(n===b?bit:0),{p:bit,aa:n===a?bit:0,bb:n===b?bit:0,c:1n});for(let j=n-1;j>=0;j--){const E=new Map();for(const {p,aa,bb,c}of D.values())for(const v of p?[0]:[0,1]){const x=j===a?v:aa,y=j===b?v:bb,k=v+"|"+x+y;if(!E.has(k))E.set(k,{p:v,aa:x,bb:y,c:0n});E.get(k).c+=c*(p?2n:1n);}D=E;}analytic+=9n*[...D.values()].filter(o=>o.aa&&o.bb).reduce((s,o)=>s+o.c,0n);}
 const rp=z(n).map(()=>-1),start=query(-1,rp);if(start!==analytic)throw Error("analytic initial risk");
 const c0=query(0,rp),c1=query(1,rp);if(c0+c1!==2n*start)throw Error("ext CE law");const ep=c0<=c1?0:1,mid=ep?c1:c0;let cur=mid;
 for(let j=n-1;j>=0;j--){const F=fiber(j,ep,j===n-1?0:rp[j+1]),C=[];for(const m of F){const p=rp.slice();p[j]=m;C.push({m,v:query(ep,p)});}if(C.reduce((a,b)=>a+b.v,0n)!==BigInt(F.length)*cur)throw Error("reverse CE law");const b=C.reduce((a,b)=>a.v<=b.v?a:b);if(b.v>cur)throw Error("CE");rp[j]=b.m;cur=b.v;}
 const allm=z(U.length);allm[ext]=ep;for(let i=0;i<n;i++)for(let j=0;j<2;j++)allm[G[i].J[j]]=G[i].modes[rp[i]][j];
 const V=z(q);V[0]=1;for(let j=0;j<U.length;j++)for(let i=1;i<q;i++)if(ownerIdx[i]===j)V[i]=values[j][allm[j]][i-1];for(let j=0;j<U.length;j++)for(let i=0;i<U[j].length;i++)if(dot(V,coords(U[j][i],DB))!==menus[j][allm[j]][i])throw Error("backfill");
 const y=yc.map(a=>dot(a,V)),Rbad=phys.filter(r=>r.some(i=>y[i]===2)||r.reduce((s,i)=>s+y[i],0)!==1).length;if(BigInt(Rbad)*den!==cur)throw Error("risk");
 const x=y.map((a,i)=>{if(a===2){if(owners[i].some(t=>retained.has(t)))throw Error("nonbinary retained");return 0;}return a;});let Wphys=x.reduce((a,b)=>a+b,0),drop=0;for(let i=0;i<N&&Wphys>N/3;i++)if(x[i]){x[i]=0;Wphys--;drop++;}const D=phys.filter(r=>r.reduce((s,i)=>s+x[i],0)%2===0).length;if(D>2*Rbad||Wphys>N/3)throw Error("legal");
 let f0=1n,f1=0n;for(let j=0;j<=n;j++){const a=f0+f1,b=f0;f0=a;f1=b;}const targetList=[z(q),...Array.from({length:n+1},()=>z(q))];for(const v of targetList)v[0]=1;for(let i=0;i<=n;i++)targetList[i+1][i+1]=1;for(const v of targetList){const x=Y.map(a=>dot(a,v));if(x.some(a=>a===2)||phys.some(r=>r.reduce((s,i)=>s+x[i],0)!==1))throw Error("analytic target row");}
 return {n,N,M,canonicalGF3Dim:d,Qdim:q,packets:U.length,menuSize:2,covered:retained.size,delta,initialDirectRank:initialDirect,triangularReserveRank:Rg.length,remainingSyndrome:0,steps,compatibleSupportCount:String(f0+f1),exteriorCount:2,groups:tables.length,stat,initial:[String(start),String(den)],mean:Number(start)/Number(den),afterExteriorMean:Number(mid)/Number(den),exteriorBit:bits[ext][ep],selectedB:bits[ext][ep]+rp.reduce((s,m,j)=>s+groupBit(j,m),0),Rbad,W:Wphys,D,analyticCanonicalTargets:targetList.length,analyticTargetRowChecks:targetList.length*N,clamp:y.filter(v=>v===2).length,drop};
}
return [run(8),run(16)];