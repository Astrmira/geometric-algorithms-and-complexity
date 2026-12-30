// Same predeclared r3/r4 actual canonical source as four-packed reserve proof.
// Weighted linear-span reserve basis relaxation, not actual subset-sum extension.
// Independently exhaustive small basis weight comparison, original physical verification.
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

function run(r){
 let project=all(r).filter(v=>pivot(v)>=0&&v[pivot(v)]===1),E=[];
 for(let k=0;k<4;k++){const B=[];for(const v of project)if(B.length<r&&!inSpan(v,basis(B)))B.push(v);if(B.length!==r)throw Error("fixed four bases");E.push(...B);const S=new Set(B.map(key));project=project.filter(v=>!S.has(key(v)));}
 const d=4*r,q=d+1,unit=[1,...z(d)],zero=z(q),logical=new Map(),rows=[],X=[],Y=[],Zs=[];
 const plus=(a,b)=>a.map((x,i)=>x+b[i]),minus=(a,b)=>a.map((x,i)=>x-b[i]),comp=a=>minus(unit,a),put=(t,v)=>{if(logical.has(t))throw Error("dup");logical.set(t,v);return t;};
 for(const [t,v]of [["F",unit],["a",zero],["b",zero],["c",zero],["Z",zero],["z",zero]])put(t,v);
 rows.push(["F","a","b"],["F","a","c"],["F","b","c"],["F","Z","z"]);
 for(let i=0;i<d;i++){const x=z(q);x[i+1]=1;X.push(put("X"+i,x));}
 for(let j=0;j<r;j++){const y=[0,...E.map(v=>v[j]===2?1:-v[j])];Y.push(put("Y"+j,y));}
 for(let j=0;j<r;j++){const terms=[];for(let i=0;i<d;i++)if(E[i][j])terms.push([X[i],E[i][j]===2?-1:1]);terms.push([Y[j],1]);let prev="Z",s=zero;
  for(let k=0;k<terms.length;k++){const [t,sign]=terms[k],u=logical.get(t),ss=sign===1?plus(s,u):minus(s,u);let next=k+1===terms.length?"Z":put("S"+j+"_"+k,ss);if(next==="Z"&&ss.some(Boolean))throw Error("equation integer identity");
   const c=put("C"+j+"_"+k,comp(plus(sign===1?s:ss,u)));if(sign===1)rows.push([prev,t,c],[next,c,"Z"]);else rows.push([next,t,c],[prev,c,"Z"]);s=ss;prev=next;
  }
 }
 for(let j=0;j+1<r;j++){const w=put("Q"+j,comp(plus(logical.get(Y[j]),logical.get(Y[j+1]))));Zs.push(w);rows.push([Y[j],Y[j+1],w]);}
 const exteriorNames=[...Y,...Zs],pad=128,sourceRows=rows.length;
 for(let i=0;i<exteriorNames.length;i++)for(let k=0;k<pad;k++){const t=exteriorNames[i],p=put("P"+i+"_"+k,comp(logical.get(t)));rows.push([t,"Z",p]);}
 const M=rows.length,phys=[],materials=[],clones=new Map([...logical.keys()].map(t=>[t,[]])),mat=v=>{materials.push(v);return materials.length-1;};
 for(const row of rows)for(let j=0;j<3;j++)phys.push(row.map(t=>{const v=mat(logical.get(t));clones.get(t).push(v);return v;}));
 for(const [t,C]of clones){const e=C.length/3,v=logical.get(t);for(let j=0;j<e;j++)for(let k=0;k<2;k++){const T=k?[C[3*j],C[3*((j+1)%e)+1],C[3*((j+1)%e)+2]]:C.slice(3*j,3*j+3),p=mat(zero),w=mat(comp(v));for(const c of T)phys.push([c,p,w]);}}
 const N=phys.length;if(N!==21*M||materials.length!==N||phys.some(r=>new Set(r).size!==3)||new Set(phys.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size!==N)throw Error("proper");
 const degree=z(N),owners=Array.from({length:N},()=>[]);for(let t=0;t<N;t++)for(const v of phys[t]){degree[v]++;owners[v].push(t);}if(degree.some(v=>v!==3))throw Error("cubic");
 const seen=new Set([0]),stack=[0];while(stack.length){const a=stack.pop();for(const v of phys[a])for(const t of owners[v])if(!seen.has(t)){seen.add(t);stack.push(t);}}if(seen.size!==N)throw Error("connected");
 for(const row of phys)for(let i=0;i<q;i++)if(row.reduce((s,v)=>s+materials[v][i],0)!==(i===0?1:0))throw Error("integer canonical row identity");
 const actual=materials.map(v=>v.map(mod)),names=[...X,...exteriorNames],labels=names.map(t=>logical.get(t).map(mod)),U=labels.map(v=>basis([unit,v]));if(basis(actual).length!==q||basis(U.flat()).length!==q||U.some(v=>v.length!==2))throw Error("scope ranks");
 const menus=U.map((V,j)=>all(V.length).filter(l=>dot(l,coords(unit,V))===1&&dot(l,coords(labels[j],V))<2));if(menus.some(M=>M.length!==2))throw Error("binary menu");
 const bits=menus.map((M,j)=>M.map(l=>dot(l,coords(labels[j],U[j]))));
 const Krows=phys.map(row=>row.every(v=>inSpan(actual[v],[unit]))),Kset=new Set(phys.flatMap((_,i)=>Krows[i]?[i]:[]));
 const cert=U.map((V,j)=>{const A=actual.map(a=>coords(a,V)),out=[];for(let t=0;t<N;t++)if(!Krows[t]&&phys[t].every(v=>A[v]!==null)&&menus[j].every(l=>{const b=phys[t].map(v=>dot(l,A[v]));return b.every(x=>x<2)&&b.reduce((a,b)=>a+b,0)===1;}))out.push(t);return out;});
 const co=z(N);for(const S of cert)for(const t of S)co[t]++;if(co.some(x=>x>1))throw Error('nonconstant owner overlap');
 const uncoveredBase=N-Kset.size-cert.reduce((s,a)=>s+a.length,0);
 const cutoff=500,pool=U.map((_,j)=>j).filter(j=>cert[j].length<cutoff);let ext=U.map((_,j)=>j).filter(j=>!pool.includes(j));if(pool.length!==d||pool.some((v,i)=>v!==i)||ext.length!==2*r-1)throw Error("measured cheap pool");
 const LJ=U.map(V=>{const B=[unit],L=[];for(const v of V)if(!inSpan(v,basis(B))){B.push(v);L.push(v);}return L;}),cols=LJ.flat(),offs=LJ.map((_,j)=>LJ.slice(0,j).reduce((s,L)=>s+L.length,0)),ker=nullspace(Array.from({length:q-1},(_,i)=>cols.map(v=>v[i+1])),cols.length),rhs=ker.map(a=>{const v=lin(cols,a);if(v.slice(1).some(Boolean))throw Error("K offset");return v[0];});
 const con=menus.map((M,j)=>M.map(l=>ker.map(a=>LJ[j].reduce((s,v,i)=>mod(s+a[offs[j]+i]*dot(l,coords(v,U[j]))),0)))),ref=con.map(M=>M[0]),target=ref.reduce((a,b)=>sub(a,b),rhs.slice()),dif=con.map((M,j)=>M.map(a=>sub(a,ref[j]))),DD=basis(dif.flat()),delta=DD.length;if(delta!==2*r-1||ker.length!==delta)throw Error("syndrome rank");
 const goal=coords(target,DD),shift=dif.map(M=>M.map(a=>coords(a,DD))),vectors=shift.map(M=>M.find(v=>v.some(Boolean)));if(vectors.some(v=>!v))throw Error("nonconstant contribution");
 const W=basis(pool.map(j=>vectors[j]));if(W.length!==r)throw Error("reserve rank");

 const greedy=[];for(const j of pool.slice().sort((i,j)=>cert[i].length-cert[j].length||i-j))if(!inSpan(vectors[j],basis(greedy.map(i=>vectors[i]))))greedy.push(j);
 if(greedy.length!==r)throw Error("greedy");
 const greedyCost=greedy.reduce((a,j)=>a+cert[j].length,0);let minCost=Infinity,bases=0;
 function enumB(i,J){if(J.length===r){if(basis(J.map(j=>vectors[j])).length===r){bases++;minCost=Math.min(minCost,J.reduce((a,j)=>a+cert[j].length,0));}return;}for(let j=i;j<=pool.length-(r-J.length);j++)enumB(j+1,[...J,pool[j]]);}
 enumB(0,[]);if(minCost!==greedyCost)throw Error("basis cost");
 ext=U.map((_,j)=>j).filter(j=>!greedy.includes(j));
 const projected=ext.map(j=>shift[j].map(v=>reduce(v,W))),Q=basis(projected.flat()),rho=Q.length,qt=coords(reduce(goal,W),Q),pd=projected.map(M=>M.map(v=>coords(v,Q)));if(rho!==r-1||!qt)throw Error("remaining quotient");
 // Exact remaining quotient count/maximum-exterior-ones backfill. No reservoir witness.
 let D=new Map([[key(z(rho)),{v:z(rho),count:1n,best:0,mode:[]}]]),maxDP=1;
 for(let i=0;i<ext.length;i++){const M=new Map();for(const a of D.values())for(let m=0;m<2;m++){const v=add(a.v,pd[i][m]),k=key(v),b=a.best+((ext[i]>=d&&ext[i]<d+r)?100:1)*bits[ext[i]][m],mode=[...a.mode,m];if(!M.has(k))M.set(k,{v,count:0n,best:b,mode});const c=M.get(k);c.count+=a.count;if(b>c.best){c.best=b;c.mode=mode;}}D=M;maxDP=Math.max(maxDP,D.size);}
 const sol=D.get(key(qt));if(!sol||sol.best<1)throw Error("no ext witness");
 // Exact B_ext linear gluing by actual basis, check ALL exterior restrictions.
 const BE=[unit],axisVal=[1];for(let i=0;i<ext.length;i++){const j=ext[i],l=menus[j][sol.mode[i]];for(let k=0;k<U[j].length;k++)if(!inSpan(U[j][k],basis(BE))){BE.push(U[j][k]);axisVal.push(l[k]);}}
 for(let i=0;i<ext.length;i++){const j=ext[i],l=menus[j][sol.mode[i]];for(let k=0;k<U[j].length;k++)if(dot(coords(U[j][k],BE),axisVal)!==l[k])throw Error("ext agreement");}
 const covered=new Set(Kset);for(const j of ext)for(const t of cert[j])covered.add(t);
 const ce=new Map(),x=actual.map(v=>{const k=key(v);if(!ce.has(k)){const a=coords(v,BE);ce.set(k,a?dot(a,axisVal):-1);}const y=ce.get(k);return y===0||y===1?y:0;});
 for(const t of covered)if(phys[t].reduce((s,i)=>s+x[i],0)!==1)throw Error("paid scope");
 const P=N-covered.size;if(P!==uncoveredBase+greedyCost)throw Error('exact paid ownership');const R=phys.filter(row=>row.reduce((s,i)=>s+x[i],0)!==1).length;if(R>P)throw Error("physical paid risk");
 let Wphys=x.reduce((a,b)=>a+b,0),drop=0;for(let i=0;i<N&&Wphys>N/3;i++)if(x[i]){x[i]=0;Wphys--;drop++;}const parity=phys.filter(row=>row.reduce((s,i)=>s+x[i],0)%2===0).length;if(parity>2*P||Wphys>N/3)throw Error("legal paid");

 if(BE.length!==q)throw Error("basis deletion ext span");
 const reserveRead=greedy.map(j=>dot(coords(labels[j],BE),axisVal)),badReserve=reserveRead.filter(v=>v===2).length;
 const omitted=ext.reduce((v,j,i)=>sub(v,shift[j][sol.mode[i]]),goal.slice()),gBasis=greedy.map(j=>vectors[j]),rhoRes=coords(omitted,gBasis);if(!rhoRes||rhoRes.some((v,i)=>(v===2)!==(reserveRead[i]===2)))throw Error("relaxed reserve coords");
 const known=materials.map(v=>v[0]);if(known.some(x=>x<0||x>1)||phys.some(row=>row.reduce((s,i)=>s+known[i],0)!==1))throw Error("analytic allzero target");
 return {r,N,M,sourceRows,pad,canonicalGF3Dim:d,Qdim:q,scopes:U.length,cutoff,cheapPool:pool.length,greedy,greedyCost,minCost,bases,uncoveredBase,cheapCoverageRange:[Math.min(...pool.map(j=>cert[j].length)),Math.max(...pool.map(j=>cert[j].length))],exteriorCoverageRange:[Math.min(...ext.map(j=>cert[j].length)),Math.max(...ext.map(j=>cert[j].length))],delta,reserveRank:r,badReserve,reserveRead,remainingRank:rho,maxDP,compatibleExteriorCount:String(sol.count),selectedYones:Math.floor(sol.best/100),nonreservedXones:ext.reduce((s,j,i)=>s+(j<d?bits[j][sol.mode[i]]:0),0),extQones:ext.reduce((s,j,i)=>s+(j>=d+r?bits[j][sol.mode[i]]:0),0),BextRank:BE.length,covered:covered.size,P,R,W:Wphys,D:parity,drop,paidRatio:P/N,parityRatio:parity/N,actualReserveExtension:badReserve===0,analyticTrueTargetRows:N};
}
return [run(3),run(4)];