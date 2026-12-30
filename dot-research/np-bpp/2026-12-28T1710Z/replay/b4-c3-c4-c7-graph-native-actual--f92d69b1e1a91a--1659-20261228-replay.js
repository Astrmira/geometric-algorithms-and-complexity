// Fixed n8/n16 canonical actual linked-onehot chain; GF3 menu scopes supplied.
// Mechanical systematic rank-one reserve and exact projected conditional risk law.
// No raw data, no full mode enumeration.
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
 // Original physical rows grouped only by identical affine readout triple.
 const groups=new Map();for(const row of phys){const A=row.map(v=>yc[v]).sort((a,b)=>key(a).localeCompare(key(b)));if(key(A.reduce((a,b)=>add(a,b),z(q)))!==key(unit))throw Error("affine readout");const k=A.map(key).join("|");if(!groups.has(k))groups.set(k,{A,w:0});groups.get(k).w++;}
 const tables=[],stat={maxProfileRank:0,maxControlRank:0,maxNonlinearControls:0,affineReserveResponses:0,nonlinearReserveResponses:0,DPcalls:0,transferChecks:0,maxStates:0,profileCells:0,maxIndependentGroupSupport:0};
 for(const C of groups.values()){
  const P=basis(C.A.map(a=>a.slice(1))),s=P.length,AR=C.A.map(a=>({c:a[0],a:coords(a.slice(1),P)}));stat.maxProfileRank=Math.max(stat.maxProfileRank,s);
  const h=Rj.map((j,k)=>mOf[k].map(m=>P.map(a=>dot(a,values[j][m])))),coeff=h.map(M=>{const u=sub(M[1],M[0]),v=sub(M[2],M[0]),b=sub(v,u),c=sub(u,b);for(let t=0;t<3;t++)if(key(add(M[0],add(scale(b,t),scale(c,mod(t*t)))))!==key(M[t]))throw Error("quadratic response");return {a:M[0],b,c};}),nonlin=coeff.flatMap((a,i)=>a.c.some(Boolean)?[i]:[]);
  stat.maxNonlinearControls=Math.max(stat.maxNonlinearControls,nonlin.length);stat.nonlinearReserveResponses+=nonlin.length;stat.affineReserveResponses+=coeff.length-nonlin.length;
  const base=[...coeff.reduce((a,b,i)=>add(a,add(b.a,scale(b.b,anchor[i]))),z(s)),...nonlin.map(i=>anchor[i])];
  const direct=out.map(j=>menus[j].map((l,m)=>{const p=scale(rcoords[j][m],2),a=coeff.reduce((a,b,i)=>add(a,scale(b.b,p[i])),P.map(v=>dot(v,values[j][m])));return [...a,...nonlin.map(i=>p[i])];}));
  const shift0=direct.map(M=>M[0]),offset=shift0.reduce((a,b)=>add(a,b),base),diff=direct.map((M,j)=>M.map(a=>sub(a,shift0[j]))),bank=basis(diff.flat()),rank=bank.length,disp=diff.map(M=>M.map(v=>coords(v,bank)));
  stat.maxControlRank=Math.max(stat.maxControlRank,rank);
  const risk=new Map();for(const a of all(s)){const x=AR.map(v=>mod(v.c+dot(v.a,a)));risk.set(key(a),C.w*Number(x.some(v=>v===2)||x.reduce((a,b)=>a+b,0)!==1));}
  function theta(v){let a=v.slice(0,s);for(let k=0;k<nonlin.length;k++)a=add(a,scale(coeff[nonlin[k]].c,mod(v[s+k]**2)));return a;}
  // Independent original-chart form for each actual profile axis.
  const Pactual=P.map(a=>lin(DB.slice(1),a)),support=[];for(let i=0;i<n;i++)if(Pactual.some(v=>v.slice(3*i+1,3*i+4).some(Boolean)))support.push(i);
  if(support.length>2)throw Error("strict local source support");stat.maxIndependentGroupSupport=Math.max(stat.maxIndependentGroupSupport,support.length);
  tables.push({P,s,rank,offset,bank,disp,risk,theta,Pactual,support});
 }
 const memo=new Map();
 function counts(T,i,pin){const k=i+"|"+pin.join(",");if(memo.has(k))return memo.get(k);
  let A=new Map([[key(z(T.rank)),{v:z(T.rank),c:1n}]]);
  for(let j=0;j<out.length;j++){const B=new Map();for(const {v,c}of A.values())for(const m of pin[j]<0?[0,1,2]:[pin[j]]){const x=add(v,T.disp[j][m]),k=key(x);if(!B.has(k))B.set(k,{v:x,c:0n});B.get(k).c+=c;}A=B;stat.maxStates=Math.max(stat.maxStates,A.size);}
  const C=new Map();for(const {v,c}of A.values()){const x=T.rank?add(T.offset,lin(T.bank,v)):T.offset,a=key(T.theta(x));C.set(a,(C.get(a)??0n)+c);}
  const D=new Map(),rest=out.filter((_,j)=>!T.support.includes(j)&&pin[j]<0).length,mult=3n**BigInt(rest);
  function rec(k,x){if(k===T.support.length){const a=key(T.Pactual.map(v=>dot(v,x)));D.set(a,(D.get(a)??0n)+mult);return;}const i=T.support[k];for(const m of pin[i]<0?[0,1,2]:[pin[i]]){const y=x.slice(),[a,b]=source[out[i]][m];y[3*i+1]=a;y[3*i+2]=b;y[3*i+3]=a;rec(k+1,y);}}
  const x=z(q);x[0]=1;rec(0,x);if(C.size!==D.size||[...C].some(([k,v])=>D.get(k)!==v))throw Error("independent conditional profile law");
  stat.DPcalls++;stat.transferChecks++;stat.profileCells+=C.size;memo.set(k,C);return C;
 }
 function query(pin){let mass=null,N=0n;for(let i=0;i<tables.length;i++){const T=tables[i],C=counts(T,i,pin),c=[...C.values()].reduce((a,b)=>a+b,0n);if(mass===null)mass=c;else if(mass!==c)throw Error("mass mismatch");for(const [k,v]of C)N+=v*BigInt(T.risk.get(k));}return {mass,N};}
 const pins=z(out.length).map(()=>-1),start=query(pins),full=3n**BigInt(n);if(start.mass!==full||start.N!==BigInt(n-1)*full)throw Error("analytic mean");
 let cur=start;for(let i=0;i<n;i++){const children=[];for(let m=0;m<3;m++){const p=pins.slice();p[i]=m;children.push({...query(p),m});}if(children.reduce((s,c)=>s+c.mass,0n)!==cur.mass||children.reduce((s,c)=>s+c.N,0n)!==cur.N)throw Error("prefix count partition");const best=children.reduce((a,b)=>a.N*b.mass<=b.N*a.mass?a:b);if(best.N*cur.mass>cur.N*best.mass)throw Error("CE");pins[i]=best.m;cur=best;}
 const allm=z(U.length);for(let i=0;i<n;i++)allm[out[i]]=pins[i];const un=out.reduce((a,j)=>sub(a,rcoords[j][allm[j]]),anchor.slice());for(let k=0;k<Rj.length;k++)allm[Rj[k]]=mOf[k][un[k]];
 const V=z(q);V[0]=1;for(let j=0;j<U.length;j++)for(let i=1;i<q;i++)if(ownerIdx[i]===j)V[i]=values[j][allm[j]][i-1];for(let j=0;j<U.length;j++)for(let i=0;i<U[j].length;i++)if(dot(V,coords(U[j][i],DB))!==menus[j][allm[j]][i])throw Error("global consistency/backfill");
 const y=yc.map(a=>dot(a,V)),Rbad=phys.filter(r=>r.some(i=>y[i]===2)||r.reduce((s,i)=>s+y[i],0)!==1).length;if(BigInt(Rbad)!==cur.N||cur.mass!==1n)throw Error("risk");
 const x=y.map((a,i)=>{if(a===2){if(owners[i].some(t=>retained.has(t)))throw Error("nonbinary retained");return 0;}return a;});if([...retained].some(t=>phys[t].reduce((s,i)=>s+x[i],0)!==1))throw Error("retained");
 let Wphys=x.reduce((a,b)=>a+b,0),drop=0;for(let i=0;i<N&&Wphys>N/3;i++)if(x[i]){x[i]=0;Wphys--;drop++;}const D=phys.filter(r=>r.reduce((s,i)=>s+x[i],0)%2===0).length;if(D>2*Rbad||Wphys>N/3)throw Error("legal");
 // Independently compute exact target count on the supplied path: each vertex has D=0 in two modes or D=1 in one.
 let c0=1n,c1=0n;for(let i=0;i<n;i++){const a=2n*(c0+c1),b=c0;c0=a;c1=b;}const count=c0+c1;
 return {n,N,M,canonicalGF3Dim:d,Qdim:q,packets:U.length,menuSize:3,covered:retained.size,delta,reserve:Rj.length,candidates,remainingSyndrome:0,compatibleCount:String(full),fixedOrderFullDPStates:String(full),groups:tables.length,stat,mean:Number(start.N)/Number(start.mass),initial:[String(start.N),String(start.mass)],Rbad,W:Wphys,D,analyticTargetCount:String(count),clamp:y.filter(v=>v===2).length,drop};
}
return [run(8),run(16)];