// Fixed actual pure onehot path n8/n64, q=2 material-weight reserve.
// Compare same exterior tuple row-owner vs material-owner coverage.
// Exact projected path transfer; no raw or generic quotient claim.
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
 const d=n+1,q=d+1,unit=[1,...z(d)],zero=z(q),logical=new Map(),rows=[],A=[],B=[],U=[],kReserve=2;
 const plus=(a,b)=>a.map((x,i)=>x+b[i]),comp=a=>unit.map((v,i)=>v-a[i]),put=(t,v)=>{if(logical.has(t))throw Error("dup");logical.set(t,v);return t;};
 for(let i=0;i<=n;i++){const b=z(q);b[i+1]=1;B.push(put("B"+i,b));}
 for(let i=0;i<n;i++){const a=put("A"+i,comp(plus(logical.get(B[i]),logical.get(B[i+1]))));A.push(a);rows.push([a,B[i],B[i+1]]);}
 const names=[...A,...B];for(const t of names)U.push(basis([unit,logical.get(t).map(mod)]));
 const M=rows.length,phys=[],materials=[],clones=new Map([...logical.keys()].map(t=>[t,[]])),mat=v=>{materials.push(v);return materials.length-1;};
 for(const row of rows)for(let j=0;j<3;j++)phys.push(row.map(t=>{const v=mat(logical.get(t));clones.get(t).push(v);return v;}));
 for(const [t,C]of clones){const e=C.length/3,v=logical.get(t);for(let j=0;j<e;j++)for(let k=0;k<2;k++){const T=k?[C[3*j],C[3*((j+1)%e)+1],C[3*((j+1)%e)+2]]:C.slice(3*j,3*j+3),p=mat(zero),w=mat(comp(v));for(const c of T)phys.push([c,p,w]);}}
 const N=phys.length;if(M!==n||N!==21*M||materials.length!==N||phys.some(r=>new Set(r).size!==3)||new Set(phys.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size!==N)throw Error("proper");
 const degree=z(N),owners=Array.from({length:N},()=>[]);for(let t=0;t<N;t++)for(const v of phys[t]){degree[v]++;owners[v].push(t);}if(degree.some(v=>v!==3))throw Error("cubic");
 const seen=new Set([0]),stack=[0];while(stack.length){const a=stack.pop();for(const v of phys[a])for(const t of owners[v])if(!seen.has(t)){seen.add(t);stack.push(t);}}if(seen.size!==N)throw Error("connected");
 for(const row of phys)for(let i=0;i<q;i++)if(row.reduce((s,v)=>s+materials[v][i],0)!==(i===0?1:0))throw Error("integer row identity");
 const Y=materials.map(v=>v.map(mod)),labels=names.map(t=>logical.get(t).map(mod));if(basis(Y).length!==q||basis(U.flat()).length!==q)throw Error("span");
 const menus=U.map((V,j)=>all(V.length).filter(l=>dot(l,coords(unit,V))===1&&dot(l,coords(labels[j],V))<2));if(menus.some(M=>M.length!==2))throw Error("binary menu");
 const bits=menus.map((M,j)=>M.map(l=>dot(l,coords(labels[j],U[j]))));
 const Kmat=Y.map(v=>inSpan(v,[unit])&&v[0]<2),materialOwners=Y.map((v,i)=>Kmat[i]?[]:U.flatMap((V,j)=>{const a=coords(v,V);return a&&menus[j].every(l=>dot(l,a)<2)?[j]:[];}));
 if(materialOwners.some((a,i)=>!Kmat[i]&&a.length!==1))throw Error("actual unique material owner");
 const cost=U.map((_,j)=>materialOwners.reduce((s,a,i)=>s+(a.includes(j)?degree[i]:0),0));if(cost.some(w=>w!==15&&w!==30))throw Error("actual physical cost");
 const baseline=phys.flatMap((R,t)=>R.every(v=>Kmat[v])||U.some((V,j)=>R.every(v=>Kmat[v]||materialOwners[v].includes(j))&&menus[j].every(l=>{const a=R.map(v=>dot(l,coords(Y[v],V)));return a.every(x=>x<2)&&a.reduce((a,b)=>a+b,0)===1;}))?[t]:[]);
 if(N-baseline.length!==3*n)throw Error("baseline payload uncovered");
 const LJ=U.map(V=>{const B=[unit],L=[];for(const v of V)if(!inSpan(v,basis(B))){B.push(v);L.push(v);}return L;}),cols=LJ.flat(),offs=LJ.map((_,j)=>LJ.slice(0,j).reduce((s,L)=>s+L.length,0)),ker=nullspace(Array.from({length:q-1},(_,i)=>cols.map(v=>v[i+1])),cols.length),rhs=ker.map(a=>{const v=lin(cols,a);if(v.slice(1).some(Boolean))throw Error("K offset");return v[0];});
 const con=menus.map((M,j)=>M.map(l=>ker.map(a=>LJ[j].reduce((s,v,i)=>mod(s+a[offs[j]+i]*dot(l,coords(v,U[j]))),0)))),ref=con.map(M=>M[0]),target=ref.reduce((a,b)=>sub(a,b),rhs.slice()),dif=con.map((M,j)=>M.map(a=>sub(a,ref[j]))),DD=basis(dif.flat()),delta=DD.length;if(delta!==n||ker.length!==n)throw Error("syndrome rank");
 const goal=coords(target,DD),shift=dif.map(M=>M.map(a=>coords(a,DD))),vec=shift.map(M=>M.find(v=>v.some(Boolean))),R=[];
 for(const j of U.map((_,i)=>i).sort((a,b)=>cost[a]-cost[b]||a-b))if(R.length<kReserve&&!inSpan(vec[j],basis(R.map(i=>vec[i]))))R.push(j);
 const W=basis(R.map(i=>vec[i]));if(W.length!==kReserve||R.some((j,i)=>j!==i))throw Error("weighted reserve");
 let best=Infinity,pairChecks=0;for(let i=0;i<U.length;i++)for(let j=i+1;j<U.length;j++){if(basis([vec[i],vec[j]]).length===2){best=Math.min(best,cost[i]+cost[j]);pairChecks++;}}
 const totalCost=R.reduce((s,j)=>s+cost[j],0);if(totalCost!==best)throw Error("minimum reserve");
 // Source exact relation kernel check: n independent logical rows, with unit RHS.
 const rel=rows.map(row=>row.reduce((v,t)=>{v[names.indexOf(t)]++;return v;},z(names.length)));
 if(basis(rel).length!==n||rel.some(a=>key(lin(labels,a.map(mod)))!==key(unit)))throw Error("source relation check");
 // Check actual homogeneous relation basis on raw singleton names maps to source row relation span.
 const actualRel=ker.map(a=>a.map((v,j)=>mod(v*LJ[j][0][pivot(labels[j].slice(1))+1]*(labels[j][pivot(labels[j].slice(1))+1]===2?2:1))));
 if(basis(actualRel).length!==n||actualRel.some(v=>!inSpan(v,basis(rel))))throw Error("actual relation row span");
 // Exact projected source path DP: unreserved A_j enforces not both B endpoints1.
 let C=new Map([[0,{count:1n,score:0,B:[0]}],[1,{count:1n,score:1,B:[1]}]]);
 for(let i=0;i<n;i++){const D=new Map();for(const [prev,a]of C)for(const bit of [0,1]){if(!R.includes(i)&&prev&&bit)continue;const score=a.score+bit,Bs=[...a.B,bit];if(!D.has(bit))D.set(bit,{count:0n,score,B:Bs});const c=D.get(bit);c.count+=a.count;if(score>c.score){c.score=score;c.B=Bs;}}C=D;}
 const cnt=[...C.values()].reduce((s,a)=>s+a.count,0n),sol=[...C.values()].reduce((a,b)=>a.score>=b.score?a:b),ext=U.map((_,j)=>j).filter(j=>!R.includes(j)),mode=ext.map(j=>bits[j].indexOf(j<n?1-sol.B[j]-sol.B[j+1]:sol.B[j-n]));
 if(mode.some(m=>m<0))throw Error("source projected profile");
 const residual=ext.reduce((a,j,i)=>sub(a,shift[j][mode[i]]),goal.slice());if(!inSpan(residual,W))throw Error("actual quotient");
 const BE=[unit],V=[1];for(let i=0;i<ext.length;i++){const j=ext[i],l=menus[j][mode[i]];for(let k=0;k<U[j].length;k++)if(!inSpan(U[j][k],basis(BE))){BE.push(U[j][k]);V.push(l[k]);}}
 if(BE.length!==q)throw Error("ext full span");for(let i=0;i<ext.length;i++){const j=ext[i],l=menus[j][mode[i]];for(let k=0;k<U[j].length;k++)if(dot(coords(U[j][k],BE),V)!==l[k])throw Error("ext agreement");}
 const reserveVals=R.map(j=>dot(coords(labels[j],BE),V)),lost=materialOwners.map((a,i)=>!Kmat[i]&&a.every(j=>R.includes(j))),lostIDs=lost.filter(Boolean).length,matPaid=phys.filter(row=>row.some(v=>lost[v])).length;
 const rowPaid=phys.filter(row=>!row.every(v=>Kmat[v])&&!ext.some(j=>row.every(v=>Kmat[v]||materialOwners[v].includes(j))&&menus[j].every(l=>{const a=row.map(v=>dot(l,coords(Y[v],U[j])));return a.every(x=>x<2)&&a.reduce((a,b)=>a+b,0)===1;}))).length;
 const y=Y.map(v=>dot(coords(v,BE),V));for(let t=0;t<N;t++)if(!phys[t].some(v=>lost[v])&&(phys[t].some(v=>y[v]===2)||phys[t].reduce((s,v)=>s+y[v],0)!==1))throw Error("individual binary gluing");
 const x=y.map(v=>v===2?0:v),Rbad=phys.filter(row=>row.reduce((s,v)=>s+x[v],0)!==1).length;if(Rbad>matPaid)throw Error("material paid risk");
 let Wphys=x.reduce((a,b)=>a+b,0),drop=0;for(let i=0;i<N&&Wphys>N/3;i++)if(x[i]){x[i]=0;Wphys--;drop++;}const D=phys.filter(row=>row.reduce((s,v)=>s+x[v],0)%2===0).length;if(D>2*matPaid||Wphys>N/3)throw Error("legal");
 return {n,N,M,canonicalGF3Dim:d,packets:U.length,delta,reserve:R,reserveRank:W.length,remaining:delta-W.length,pairChecks,minMaterialDegreeCharge:best,lostIDs,incidentUpper:totalCost,nonreserveRowOwnerBaseline:N-baseline.length,reservedRowOwnerPay:rowPaid,materialOwnerPay:matPaid,exactProjectedExteriorCount:String(cnt),selectedB:sol.score,BextRank:BE.length,reserveVals,actualR:Rbad,W:Wphys,D,drop,actualAllMaterialRowsChecked:N};
}
return [run(8),run(64)];