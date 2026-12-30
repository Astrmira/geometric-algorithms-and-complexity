// Fixed independent paired-mux and distinct-six rank3 noninjective reservoirs.
// Exact full-support index chart, coefficient identities, original-row replay.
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


const E=[[0,0,1],[0,1,0],[0,1,1],[1,0,0],[1,0,1],[1,1,0]];
const zeroP=()=>new Map(),constant=c=>mod(c)?new Map([["",mod(c)]]):zeroP();
function padd(a,b,s=1){let q=new Map(a);for(const [k,c]of b){const n=mod((q.get(k)||0)+s*c);if(n)q.set(k,n);else q.delete(k);}return q;}
function pscale(a,s){return padd(zeroP(),a,s);}
function pmul(a,b){let q=zeroP();for(const [ka,ca]of a)for(const [kb,cb]of b){let C=new Map(),ok=true;for(const k of [ka,kb])if(k)for(const t of k.split(",")){const [i,j]=t.split(":").map(Number);if(C.has(i)&&C.get(i)!==j){ok=false;break;}C.set(i,j);}if(!ok)continue;const k=[...C].sort((a,b)=>a[0]-b[0]).map(x=>x.join(":")).join(","),n=mod((q.get(k)||0)+ca*cb);if(n)q.set(k,n);else q.delete(k);}return q;}
function pind(i,j,sz){if(j)return new Map([[i+":"+j,1]]);let a=constant(1);for(let k=1;k<sz;k++)a=padd(a,pind(i,k,sz),-1);return a;}
function pf3(a,y){let d=padd(a,constant(y),-1);return padd(constant(1),pmul(d,d),-1);}
function evalP(a,u){let s=0;for(const [k,c]of a){if(!k||k.split(",").every(t=>{const [i,j]=t.split(":").map(Number);return u[i]===j;}))s+=c;}return mod(s);}
const pdeg=a=>Math.max(0,...[...a.keys()].map(k=>k?k.split(",").length:0));
function plin(P,c){return P.reduce((a,v,i)=>padd(a,v,c[i]),zeroP());}
function combos(J,k,cb,start=0,p=[]){if(!k){cb(p);return;}for(let a=start;a<=J.length-k;a++)combos(J,k-1,cb,a+1,[...p,J[a]]);}
function support(vs,r){let S=new Map([["0".repeat(r),z(r)]]);for(const M of vs){const T=new Map();for(const u of S.values())for(const v of M){const t=add(u,v);T.set(key(t),t);}S=T;}return S;}
function run(kind,n){
 const mux=kind==="mux",d=(mux?3:6)*n,q=d+1,unit=[1,...z(d)],zero=z(q),logical=new Map(),rows=[],poolNames=[],extNames=[];
 const plus=(a,b)=>a.map((x,i)=>x+b[i]),minus=(a,b)=>a.map((x,i)=>x-b[i]),comp=a=>minus(unit,a),put=(t,v)=>{if(logical.has(t))throw Error("dup");logical.set(t,v);return t;},axis=i=>{const a=z(q);a[i+1]=1;return a;};
 for(const [j,v]of [["F",unit],["a",zero],["b",zero],["c",zero],["Z",zero],["z",zero]])put(j,v);
 rows.push(["F","a","b"],["F","a","c"],["F","b","c"],["F","Z","z"]);
 const T=[];
 if(mux){
  for(let i=0;i<n;i++){const s=axis(3*i),x=axis(3*i+1),u=axis(3*i+2),y=minus(s,x),v=minus(comp(s),u);
   const S=put("S"+i,s),B=put("Sbar"+i,comp(s)),X=put("X"+i,x),Y=put("Y"+i,y),U=put("U"+i,u),V=put("V"+i,v),w=put("T"+i,comp(plus(x,u)));T.push(w);
   extNames.push(S);poolNames.push(X,Y,U,V);rows.push([S,B,"Z"],[X,Y,B],[U,V,S],[X,U,w]);}
 }else{
  for(let i=0;i<6*n;i++)poolNames.push(put("X"+i,axis(i)));
  for(let i=0;i<n;i++)for(let j=0;j<3;j++){const y=z(q);for(let h=0;h<6;h++)y[1+6*i+h]=-E[h][j];extNames.push(put("Y"+(3*i+j),y));
   const terms=[];for(let h=0;h<6;h++)if(E[h][j])terms.push(poolNames[6*i+h]);terms.push(extNames[3*i+j]);let s=zero,old="Z";
   for(let k=0;k<terms.length;k++){const u=logical.get(terms[k]),ss=plus(s,u),next=k+1===terms.length?"Z":put("S"+i+"_"+j+"_"+k,ss),c=put("C"+i+"_"+j+"_"+k,comp(plus(s,u)));if(next==="Z"&&ss.some(Boolean))throw Error("sum identity");rows.push([old,terms[k],c],[next,c,"Z"]);s=ss;old=next;}
  }
 }
 const M=rows.length,phys=[],materials=[],clones=new Map([...logical.keys()].map(j=>[j,[]])),mat=v=>{materials.push(v);return materials.length-1;};
 for(const row of rows)for(let j=0;j<3;j++)phys.push(row.map(t=>{const v=mat(logical.get(t));clones.get(t).push(v);return v;}));
 for(const [a,C]of clones){const e=C.length/3,v=logical.get(a);for(let j=0;j<e;j++)for(let k=0;k<2;k++){const T=k?[C[3*j],C[3*((j+1)%e)+1],C[3*((j+1)%e)+2]]:C.slice(3*j,3*j+3),p=mat(zero),w=mat(comp(v));for(const c of T)phys.push([c,p,w]);}}
 const N=phys.length;if(N!==21*M||materials.length!==N||phys.some(r=>new Set(r).size!==3)||new Set(phys.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size!==N)throw Error("proper");
 const owners=Array.from({length:N},()=>[]);for(let j=0;j<N;j++)for(const v of phys[j])owners[v].push(j);if(owners.some(L=>L.length!==3))throw Error("cubic");
 const seen=new Set([0]),stack=[0];while(stack.length){const a=stack.pop();for(const v of phys[a])for(const k of owners[v])if(!seen.has(k)){seen.add(k);stack.push(k);}}if(seen.size!==N)throw Error("connected");
 for(const row of phys)for(let j=0;j<q;j++)if(row.reduce((s,v)=>s+materials[v][j],0)!==(j===0?1:0))throw Error("actual integer identity");
 const actual=materials.map(v=>v.map(mod)),names=[...poolNames,...extNames],labels=names.map(a=>logical.get(a).map(mod)),U=labels.map(v=>basis([unit,v])),pool=poolNames.map((_,i)=>i),ext=extNames.map((_,i)=>pool.length+i);if(basis(actual).length!==q||basis(U.flat()).length!==q||U.some(v=>v.length!==2))throw Error("scope rank");
 const menu=U.map((V,j)=>all(2).filter(l=>dot(l,coords(unit,V))===1&&(j>=pool.length&&!mux||dot(l,coords(labels[j],V))<2)).sort((a,b)=>dot(a,coords(labels[j],V))-dot(b,coords(labels[j],V))));if(menu.some((M,j)=>M.length!==(j>=pool.length&&!mux?3:2)))throw Error("actual menu");
 const LJ=U.map(V=>{const B=[unit],L=[];for(const v of V)if(!inSpan(v,basis(B))){B.push(v);L.push(v);}return L;}),cols=LJ.flat(),offs=LJ.map((_,j)=>LJ.slice(0,j).reduce((s,L)=>s+L.length,0)),ker=nullspace(Array.from({length:q-1},(_,i)=>cols.map(v=>v[i+1])),cols.length),rhs=ker.map(a=>{const v=lin(cols,a);if(v.slice(1).some(Boolean))throw Error("K offset");return v[0];});
 const con=menu.map((M,j)=>M.map(l=>ker.map(a=>LJ[j].reduce((s,v,i)=>mod(s+a[offs[j]+i]*dot(l,coords(v,U[j]))),0)))),ref=con.map(M=>M[0]),target=ref.reduce((a,b)=>sub(a,b),rhs.slice()),dif=con.map((M,j)=>M.map(a=>sub(a,ref[j]))),DD=basis(dif.flat()),delta=DD.length;if(delta!==(mux?2:3)*n||ker.length!==delta)throw Error("syndrome rank");
 const dv=dif.map(M=>M.map(v=>coords(v,DD))),goal=coords(target,DD);if(!goal)throw Error("offset");const poolv=pool.map(j=>dv[j][1]);if(basis(poolv).length!==delta)throw Error("pool full span");
 // Complete direct rank<=b candidate acquisition; no provided partition.
 const cap=mux?1:3,sz=mux?2:6,spaces=new Map();
 for(let k=1;k<=cap;k++)combos(pool,k,J=>{const B=basis(J.map(j=>poolv[j]));if(B.length===k)spaces.set(bkey(B),B);});
 let candidates=[],supportTests=0;
 for(const B of spaces.values()){const J=pool.filter(j=>inSpan(poolv[j],B)),r=B.length;if(J.length<Math.ceil(r*Math.log2(3)))continue;for(let k=Math.ceil(r*Math.log2(3));k<=Math.min(sz,J.length);k++)combos(J,k,L=>{supportTests++;const M=L.map(j=>dv[j].map(v=>coords(v,B)));if(support(M,r).size===3**r)candidates.push({J:L,B});});}
 candidates.sort((a,b)=>a.J[0]-b.J[0]||a.J.length-b.J.length);const G=[],W=[],used=new Set();
 for(const g of candidates)if(g.J.every(j=>!used.has(j))&&basis([...W,...g.B]).length===W.length+g.B.length){W.push(...g.B);g.J.forEach(j=>used.add(j));G.push(g);}
 if(W.length!==delta||used.size!==pool.length||G.length!==(mux?2:1)*n||G.some(g=>g.B.length!==cap||g.J.length!==sz))throw Error("exact direct acquired groups");
 for(let i=0;i<G.length;i++)if(G[i].J.some((j,k)=>j!==i*sz+k))throw Error("independent source grouping");
 const gc=coords(goal,W),ec=ext.map(j=>dv[j].map(v=>coords(v,W))),sizes=ext.map(j=>menu[j].length),PP=Array.from({length:menu.length},()=>[]),extCount=ext.length;
 for(let k=0;k<ext.length;k++){const j=ext[k];for(let h=0;h<U[j].length;h++){let p=zeroP();for(let m=0;m<menu[j].length;m++)p=padd(p,pind(k,m,sizes[k]),menu[j][m][h]);PP[j][h]=p;}}
 let offset=0,maxFiber=0,fiberCells=0,fiberChecks=0,paramCells=0,minMult=Infinity,maxMult=0,profileDeg=0;const D=[];
 for(let i=0;i<G.length;i++){const g=G[i],r=g.B.length,arr=Array.from({length:3**r},()=>[]),mc=all(g.J.length,2),vv=mc.map(M=>M.reduce((a,m,k)=>add(a,dv[g.J[k]][m]),z(delta))),rank=(a)=>a.reduce((s,x,j)=>s+x*3**(r-j-1),0);
  for(let m=0;m<mc.length;m++){const c=coords(vv[m],W);if(c.some((x,j)=>x&&(j<offset||j>=offset+r)))throw Error("direct original groups");arr[rank(c.slice(offset,offset+r))].push(m);}
  if(arr.some(L=>!L.length))throw Error("full actual fibers");const Lmax=Math.max(...arr.map(L=>L.length)),si=sizes.length;sizes.push(Lmax);maxFiber=Math.max(maxFiber,Lmax);fiberCells+=arr.length;fiberChecks+=mc.length;
  const tP=Array.from({length:r},(_,h)=>{let p=constant(gc[offset+h]);for(let j=0;j<ext.length;j++)for(let m=0;m<menu[ext[j]].length;m++)p=padd(p,pind(j,m,sizes[j]),-ec[j][m][offset+h]);return p;});
  const profileSupport=Array.from({length:extCount},(_,j)=>j).filter(j=>tP.some(p=>[...p.keys()].some(k=>k.split(",").some(t=>t.startsWith(j+":")))));profileDeg=Math.max(profileDeg,Math.max(...tP.map(pdeg)));
  const qP=g.J.map(j=>U[j].map(()=>zeroP())),tbl=[];
  for(let a=0;a<arr.length;a++){const res=all(r)[a],I=res.reduce((p,v,h)=>pmul(p,pf3(tP[h],v)),constant(1)),L=arr[a],mult=new Map();for(let k=0;k<Lmax;k++){const m=L[k%L.length],I2=pmul(I,pind(si,k,Lmax));tbl.push({a,k,m});mult.set(m,(mult.get(m)||0)+1);for(let j=0;j<g.J.length;j++)for(let h=0;h<U[g.J[j]].length;h++)qP[j][h]=padd(qP[j][h],I2,menu[g.J[j]][mc[m][j]][h]);}
   if(mult.size!==L.length||[...mult.keys()].some(m=>!L.includes(m)))throw Error("full selector support");minMult=Math.min(minMult,...mult.values());maxMult=Math.max(maxMult,...mult.values());paramCells+=Lmax;}
  for(let j=0;j<g.J.length;j++)PP[g.J[j]]=qP[j];
  D.push({J:g.J,r,si,Lmax,arr,mc,tP,profileSupport,rank,tbl});offset+=r;
 }
 if(offset!==delta)throw Error("full direct rank");
 // Global actual functional on a basis; no assumed source expression.
 const DB=[unit],DP=[constant(1)];
 for(let j=0;j<U.length;j++)for(let k=0;k<U[j].length;k++)if(!inSpan(U[j][k],basis(DB))){DB.push(U[j][k]);DP.push(PP[j][k]);}
 if(DB.length!==q)throw Error("full Q");
 for(let j=0;j<U.length;j++)for(let k=0;k<U[j].length;k++)if(padd(plin(DP,coords(U[j][k],DB)),PP[j][k],-1).size)throw Error("symbolic full overlap");
 const map=new Map(),read=a=>{const k=key(a);if(!map.has(k))map.set(k,plin(DP,coords(a,DB)));return map.get(k);},matP=actual.map(read),binary=new Map(),isBinary=a=>{const k=key(a);if(!binary.has(k)){const p=read(a);binary.set(k,!padd(pmul(p,p),p,-1).size);}return binary.get(k);};
 const coeff=new Map();for(let j=0;j<q;j++)for(const [k,c]of DP[j]){if(!coeff.has(k))coeff.set(k,z(q));coeff.get(k)[j]=c;}
 const affineRank=basis([...coeff.values()]).length,kernelRank=q-affineRank,binaryCount=actual.filter(isBinary).length;let globalCovered=0;
 for(const row of phys){if(padd(row.reduce((s,j)=>padd(s,matP[j]),zeroP()),constant(1),-1).size)throw Error("symbolic original row");if(row.every(j=>isBinary(actual[j])))globalCovered++;}
 let localCovered=0;const containment=U.map((V,j)=>new Map([...map.keys()].map(k=>[k,coords(k.split("").map(Number),V)])));
 // direct actual single-scope binary and original count-one checks
 for(const row of phys){let ok=false;for(let j=0;j<U.length&&!ok;j++){const L=row.map(v=>containment[j].get(key(actual[v])));if(L.every(Boolean)&&menu[j].every(m=>{const x=L.map(a=>dot(m,a));return x.every(v=>v<2)&&x.reduce((s,v)=>s+v,0)===1;}))ok=true;}if(ok)localCovered++;}
 let localChecks=0,ordinaryChecks=0,distinctLocal=[],sectionDegrees=[],crossAliasCount=0;
 // Independent local full-support table and affine classification, no global scan.
 for(let i=0;i<n;i++){
  const ids=mux?[i,D[2*i].si,D[2*i+1].si]:[3*i,3*i+1,3*i+2,D[i].si],sets=ids.map(j=>Array.from({length:sizes[j]},(_,m)=>m)),M=sets.reduce((a,b)=>a.flatMap(v=>b.map(w=>[...v,w])),[[]]),P=Array.from({length:mux?3:6},(_,j)=>read(axis((mux?3:6)*i+j).map(mod))),S=new Set();
  for(const m of M){const v=z(sizes.length);ids.forEach((j,k)=>v[j]=m[k]);const x=P.map(p=>evalP(p,v));S.add(key(x));if(mux){const [s,a,b]=x;if(a>s||b>1-s)throw Error("mux true support");const tp=read(logical.get(T[i]).map(mod));if(evalP(tp,v)!==1-a-b)throw Error("mux output");}else{if(x.some(v=>v>1)||E.reduce((a,u,j)=>x[j]?add(a,u):a,z(3)).some((v,j)=>mod(v+m[j])))throw Error("rank3 support exact");}
   localChecks++;
  }
  if(S.size!==(mux?4:64))throw Error("full local support");distinctLocal.push(S.size);
  if(mux){const target=logical.get(T[i]).map(mod);for(const L of labels)if(key(L)===key(target)||key(comp(L).map(mod))===key(target))crossAliasCount++;}
  else{
   // Given fixed selector, explicit reduced power-basis degree on three full GF3 exterior axes.
   const degree=[];
   for(let k=0;k<sizes[D[i].si];k++){
    let md=0;for(const p of P){let cc=new Map();for(const [s,c]of p){let v=new Map([["000",c]]);for(const token of s?s.split(","):[]){const [j,m]=token.split(":").map(Number);if(j===D[i].si){if(k!==m){v=new Map();break;}continue;}const h=j-3*i;if(h<0||h>=3)throw Error("local ordinary section support");let T=new Map();const C=[mod(1-m*m),mod(2*m),2];for(const [e,a]of v)for(let h2=0;h2<3;h2++)if(C[h2]){let f=e.split("").map(Number);f[h]+=h2;if(f[h]>2)throw Error("power reduction");const u=f.join("");T.set(u,mod((T.get(u)||0)+a*C[h2]));}v=T;}for(const [e,a]of v){cc.set(e,mod((cc.get(e)||0)+a));}}
      for(const y of all(3)){const v=z(sizes.length);for(let h=0;h<3;h++)v[3*i+h]=y[h];v[D[i].si]=k;const a=mod([...cc].reduce((s,[e,c])=>s+c*e.split("").reduce((v,h,j)=>v*y[j]**Number(h),1),0));if(a!==evalP(p,v))throw Error("ordinary interpolation check");ordinaryChecks++;}md=Math.max(md,...[...cc].filter(([e,a])=>a).map(([e])=>e.split("").reduce((s,v)=>s+Number(v),0)));
    }degree.push(md);
   }if(degree.some(d=>d<=2))throw Error("strict no quadratic section");sectionDegrees.push(degree);
  }
 }
 if(kernelRank!==0||mux&&(!actual.every(isBinary)||crossAliasCount))throw Error("strict symbolic affine/binary");
 if(!mux)for(let j=0;j<N;j++){const a=actual[j],supp=a.slice(1).filter(Boolean).length,expected=supp===0?a[0]<2:supp===1&&((a[0]===0&&a.slice(1).find(Boolean)===1)||(a[0]===1&&a.slice(1).find(Boolean)===2));if(isBinary(a)!==expected)throw Error("independent full-binary-chart classification");}
 // Predeclared concrete compatible Cartesian parameter all exterior 1, selector 0.
 const param=z(sizes.length);for(let j=0;j<ext.length;j++)param[j]=1;const evals=matP.map(p=>evalP(p,param)),risk=phys.filter(row=>row.some(j=>evals[j]===2)||row.reduce((s,j)=>s+evals[j],0)!==1).length;
 const x=evals.map(v=>v===2?0:v);let w=x.reduce((s,v)=>s+v,0),drop=0;for(let j=0;j<N&&w>N/3;j++)if(x[j]){x[j]=0;w--;drop++;}const defect=phys.filter(row=>row.reduce((s,j)=>s+x[j],0)%2===0).length;if(w>N/3||defect>2*risk||risk>N-globalCovered)throw Error("legal");
 const allzero=materials.map(v=>v[0]);if(allzero.some(v=>v!==0&&v!==1)||phys.some(row=>row.reduce((s,j)=>s+allzero[j],0)!==1))throw Error("actual known source target");
 return {kind,n,N,M,canonicalGF3Dim:d,scopes:U.length,pool:pool.length,syndromeRank:delta,spaces:spaces.size,supportTests,groups:G.length,groupRank:cap,groupSize:sz,maxFiber,fiberCells,fiberChecks,paramCells,parameterCount:String(sizes.reduce((a,b)=>a*BigInt(b),1n)),compatibleCount:String(BigInt(mux?4:64)**BigInt(n)),minFiberMultiplicity:minMult,maxFiberMultiplicity:maxMult,maxExteriorContributionDegree:profileDeg,maxReadoutDegree:Math.max(...[...map.values()].map(pdeg)),coefficientRows:coeff.size,affineKernelRank:kernelRank,uniqueMaterialForms:map.size,globalBinaryMaterials:binaryCount,localCovered,globalCovered,localChecks,ordinaryChecks,distinctLocal,crossAliasCount,sectionDegrees,risk,W:w,D:defect,drop,allOriginalRowsVerified:N,knownTargetRows:N};
}
return [run("mux",6),run("mux",12),run("rank3",2),run("rank3",4)];