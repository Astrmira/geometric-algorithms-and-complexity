// Fixed canonical two chains of rank-3 six-binary surjective blocks.
// Mechanical full group scan in the actual syndrome quotient, all saturation orders,
// exact reverse full-support law, rational risk CE and original-row legal check.
// No raw data or full cross-block phase scan.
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


function combos(J,k,cb,start=0,p=[]){if(!k){cb(p);return;}for(let a=start;a<=J.length-k;a++)combos(J,k-1,cb,a+1,[...p,J[a]]);}
function sumSupport(vs,r){let S=new Map([["0".repeat(r),z(r)]]);for(const v of vs){const T=new Map(S);for(const u of S.values()){const t=add(u,v);T.set(key(t),t);}S=T;}return S;}
const E=[[0,0,1],[0,1,0],[0,1,1],[1,0,0],[1,0,1],[1,1,0]];
function run(t){
 const half=t/2,boundary=i=>i%half===0,hasNext=i=>(i+1)%half!==0,prev=i=>i-1;
 const d=6*t,q=d+1,r=3*t,unit=[1,...z(d)],zero=z(q),logical=new Map(),rows=[],X=[],Y=[];
 const plus=(a,b)=>a.map((x,i)=>x+b[i]),minus=(a,b)=>a.map((x,i)=>x-b[i]),comp=a=>minus(unit,a),put=(t,v)=>{if(logical.has(t))throw Error("dup");logical.set(t,v);return t;};
 for(const [a,v]of [["F",unit],["a",zero],["b",zero],["c",zero],["Z",zero],["z",zero]])put(a,v);
 rows.push(["F","a","b"],["F","a","c"],["F","b","c"],["F","Z","z"]);
 const A=Array.from({length:d},(_,j)=>{const i=Math.floor(j/6),k=j%6,v=z(r);for(let h=0;h<3;h++)v[3*i+h]=E[k][h];if(k===0&&!boundary(i))v[3*(i-1)]=1;return v;});
 for(let j=0;j<d;j++){const x=z(q);x[j+1]=1;X.push(put("X"+j,x));}
 for(let j=0;j<r;j++)Y.push(put("Y"+j,[0,...A.map(v=>-v[j])]));
 for(let j=0;j<r;j++){const terms=[];for(let i=0;i<d;i++)if(A[i][j])terms.push(X[i]);terms.push(Y[j]);let s=zero,old="Z";
  for(let k=0;k<terms.length;k++){const u=logical.get(terms[k]),ss=plus(s,u),next=k+1===terms.length?"Z":put("S"+j+"_"+k,ss),c=put("C"+j+"_"+k,comp(plus(s,u)));if(next==="Z"&&ss.some(Boolean))throw Error("affine equation integer");rows.push([old,terms[k],c],[next,c,"Z"]);s=ss;old=next;}
 }
 const M=rows.length,phys=[],materials=[],clones=new Map([...logical.keys()].map(j=>[j,[]])),mat=v=>{materials.push(v);return materials.length-1;};
 for(const row of rows)for(let j=0;j<3;j++)phys.push(row.map(t=>{const v=mat(logical.get(t));clones.get(t).push(v);return v;}));
 for(const [a,C]of clones){const e=C.length/3,v=logical.get(a);for(let j=0;j<e;j++)for(let k=0;k<2;k++){const T=k?[C[3*j],C[3*((j+1)%e)+1],C[3*((j+1)%e)+2]]:C.slice(3*j,3*j+3),p=mat(zero),w=mat(comp(v));for(const c of T)phys.push([c,p,w]);}}
 const N=phys.length;if(N!==21*M||materials.length!==N||phys.some(r=>new Set(r).size!==3)||new Set(phys.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size!==N)throw Error("proper");
 const owners=Array.from({length:N},()=>[]);for(let j=0;j<N;j++)for(const v of phys[j])owners[v].push(j);if(owners.some(L=>L.length!==3))throw Error("cubic");
 const seen=new Set([0]),stack=[0];while(stack.length){const a=stack.pop();for(const v of phys[a])for(const k of owners[v])if(!seen.has(k)){seen.add(k);stack.push(k);}}if(seen.size!==N)throw Error("connected");
 for(const row of phys)for(let j=0;j<q;j++)if(row.reduce((s,v)=>s+materials[v][j],0)!==(j===0?1:0))throw Error("actual integer row identity");
 const actual=materials.map(v=>v.map(mod)),names=[...X,...Y],labels=names.map(a=>logical.get(a).map(mod)),U=labels.map(v=>basis([unit,v]));if(basis(actual).length!==q||basis(U.flat()).length!==q||U.some(v=>v.length!==2))throw Error("scope ranks");
 const menus=U.map((V,j)=>all(V.length).filter(l=>dot(l,coords(unit,V))===1&&dot(l,coords(labels[j],V))<2).sort((a,b)=>dot(a,coords(labels[j],V))-dot(b,coords(labels[j],V))));if(menus.some(M=>M.length!==2))throw Error("binary actual menus");
 const cert=U.map((V,j)=>{const a=actual.map(v=>coords(v,V));let n=0;for(const row of phys)if(row.every(v=>a[v]!==null)&&menus[j].every(l=>{const b=row.map(v=>dot(l,a[v]));return b.every(v=>v<2)&&b.reduce((s,v)=>s+v,0)===1;}))n++;return n;});
 const LJ=U.map(V=>{const B=[unit],L=[];for(const v of V)if(!inSpan(v,basis(B))){B.push(v);L.push(v);}return L;}),cols=LJ.flat(),offs=LJ.map((_,j)=>LJ.slice(0,j).reduce((s,L)=>s+L.length,0)),ker=nullspace(Array.from({length:q-1},(_,i)=>cols.map(v=>v[i+1])),cols.length),rhs=ker.map(a=>{const v=lin(cols,a);if(v.slice(1).some(Boolean))throw Error("K offset");return v[0];});
 const con=menus.map((M,j)=>M.map(l=>ker.map(a=>LJ[j].reduce((s,v,i)=>mod(s+a[offs[j]+i]*dot(l,coords(v,U[j]))),0)))),ref=con.map(M=>M[0]),target=ref.reduce((a,b)=>sub(a,b),rhs.slice()),dif=con.map((M,j)=>M.map(a=>sub(a,ref[j]))),DD=basis(dif.flat()),delta=DD.length;if(delta!==r||ker.length!==r||target.some(Boolean))throw Error("exact syndrome rank and centered offset");
 const vectors0=dif.map(M=>M[1]),VB=vectors0.slice(d);if(basis(VB).length!==r)throw Error("ext contribution axes");const vectors=vectors0.map(v=>coords(v,VB));if(vectors.slice(0,d).some((v,j)=>key(v)!==key(A[j])))throw Error("independent source relation identity");
 const pool=Array.from({length:d},(_,i)=>i),stats={scans:0,subspaces:0,supportTests:0,groups:0};
 function eligible(W,remaining,st=stats){
  const B=basis(W),P=remaining.filter(j=>!inSpan(vectors[j],B)),pv=new Map(P.map(j=>[j,reduce(vectors[j],B)])),spaces=new Map();st.scans++;
  for(let b=1;b<=3;b++)combos(P,b,J=>{const C=basis(J.map(j=>pv.get(j)));if(C.length===b)spaces.set(bkey(C),C);});
  st.subspaces+=spaces.size;const out=new Map();
  for(const C of spaces.values()){
   const b=C.length,J=P.filter(j=>inSpan(pv.get(j),C)),cv=new Map(J.map(j=>[j,coords(pv.get(j),C)]));if(J.length<Math.ceil(b*Math.log2(3)))continue;
   st.supportTests++;if(sumSupport(J.map(j=>cv.get(j)),b).size!==3**b)continue;
   for(let k=Math.ceil(b*Math.log2(3));k<=Math.min(6,J.length);k++)combos(J,k,L=>{st.supportTests++;if(sumSupport(L.map(j=>cv.get(j)),b).size===3**b){out.set(L.join(","),{J:L,rank:b});}});
  }
  st.groups+=out.size;return [...out.values()].sort((a,b)=>a.J[0]-b.J[0]||a.J.length-b.J.length||a.J.join(",").localeCompare(b.J.join(",")));
 }
 const ranks=[],order=[],groups=[],W=[];let rem=pool.slice();
 while(true){const can=eligible(W,rem);ranks.push(can.map(o=>o.rank));if(!can.length)break;const G=can[0];if(G.rank!==3||G.J.length!==6||G.J.some((j,k)=>j!==G.J[0]+k)||G.J[0]%6)throw Error("strict acquired candidate");const i=G.J[0]/6;order.push(i);groups.push(G.J);for(const j of G.J)if(!inSpan(vectors[j],basis(W)))W.push(vectors[j]);rem=rem.filter(j=>!G.J.includes(j));
  for(const j of G.J)if(!inSpan(vectors[j],basis(W)))throw Error("removed difference");const expected=basis(order.flatMap(i=>Array.from({length:3},(_,h)=>{let v=z(r);v[3*i+h]=1;return v;})));if(bkey(basis(W))!==bkey(expected))throw Error("actual span flag");
 }
 if(W.length!==r||rem.length||ranks.flat().some(x=>x!==3))throw Error("full flag/no small seed");
 // Every reachable saturation prefix for this fixed bank; independent order replay caches by consumed block set.
 const memo=new Map();function branch(mask){if(memo.has(mask))return memo.get(mask);const selected=Array.from({length:t},(_,i)=>i).filter(i=>mask>>i&1),B=basis(selected.flatMap(i=>vectors.slice(6*i,6*i+6))),R=pool.filter(j=>!(mask>>(Math.floor(j/6))&1)),C=eligible(B,R);const pred=Array.from({length:t},(_,i)=>i).filter(i=>!(mask>>i&1)&&(boundary(i)||(mask>>(i-1)&1)));if(C.length!==pred.length||C.some((g,j)=>g.rank!==3||g.J.length!==6||g.J[0]!==6*pred[j]))throw Error("all exact eligible groups");let n=0;if(!C.length){if(B.length!==r)throw Error("unsaturated order");n=1;}else for(const G of C)n+=branch(mask|1<<(G.J[0]/6));memo.set(mask,n);return n;}const numOrders=branch(0);
 // All 64 X patterns, all actual group fibers, and independent source check for each parent bit, Y triple.
 const mode=Array.from({length:64},(_,m)=>Array.from({length:6},(_,j)=>m>>j&1)),extMode=Array.from({length:8},(_,m)=>Array.from({length:3},(_,j)=>m>>j&1));
 const F=[];let fiberChecks=0,fullFibChecks=0;
 for(let i=0;i<t;i++){const arr=Array.from({length:2},()=>Array.from({length:8},()=>[]));for(let p=0;p<2;p++)for(let y=0;y<8;y++)for(let m=0;m<64;m++){const cv=mode[m].reduce((a,b,j)=>b?add(a,vectors[6*i+j]):a,z(r)),a=cv.slice(3*i,3*i+3),rhs=extMode[y].map((u,h)=>mod(u+(h===0?p:0))),ok=add(a,rhs).every(v=>v===0);const src=mode[m].reduce((a,b,j)=>b?add(a,E[j]):a,z(3)),good=src.every((v,h)=>mod(v+extMode[y][h]+(h===0?p:0))===0);if(ok!==good)throw Error("fiber independent source");if(ok)arr[p][y].push(m);fiberChecks++;}
  for(let p=0;p<2;p++)for(const L of arr[p])if(!L.length)throw Error("nonempty actual fiber");
  const all27=Array.from({length:27},(_,m)=>[m%3,Math.floor(m/3)%3,Math.floor(m/9)]);for(const y of all27){const c=mode.filter(M=>M.reduce((a,b,j)=>b?add(a,E[j]):a,z(3)).every((v,k)=>v===y[k])).length;if(c<1)throw Error("full 27 residues");fullFibChecks++;}
  F.push(arr);
 }
 // Count all compatible tuples by exact actual source transfer, no full cross-block scan.
 let support=1n;for(let beg=0;beg<t;beg+=half){let C=[1n,1n];for(let i=beg;i<beg+half;i++){const D=[0n,0n];for(let p=0;p<2;p++)for(let y=0;y<8;y++)for(const m of F[i][p][y])D[p]+=C[mode[m][0]];C=D;}support*=C[0];}
 // Assign original physical row predicates to their true support: one block + optional next block first bit.
 const R=Array.from({length:t},()=>[]);let Krow=0;
 const grouped=new Map();for(const row of phys){const V=row.map(j=>actual[j]).sort((a,b)=>key(a).localeCompare(key(b))),k=V.map(key).join("|");if(!grouped.has(k))grouped.set(k,{V,w:0});grouped.get(k).w++;}
 function bad(V,m,p,i){const w=V.map(v=>mod(v[0]+mode[m].reduce((s,b,j)=>s+b*v[6*i+j+1],0)+(hasNext(i)?p*v[6*(i+1)+1]:0)));return Number(w.some(x=>x===2)||w.reduce((s,x)=>s+x,0)!==1);}
 for(const {V,w}of grouped.values()){
  const S=Array.from({length:d},(_,j)=>j).filter(j=>V.some(a=>a[j+1]));if(!S.length){if(V.some(v=>v[0]>1)||V.reduce((s,v)=>s+v[0],0)!==1)throw Error("constant rows");Krow+=w;continue;}
  const i=Math.floor(S[0]/6);if(S.some(j=>Math.floor(j/6)!==i&&!(hasNext(i)&&j===6*(i+1))))throw Error("unsupported original row");R[i].push({V,w});
 }
 const costs=R.map((L,i)=>Array.from({length:2},(_,p)=>mode.map((_,m)=>L.reduce((s,g)=>s+g.w*bad(g.V,m,p,i),0))));
 // Reverse generation law. Ext triple fixed or uniform, then actual fiber conditionally uniform.
 // Per-chain scaled step denominator 96 = 8*lcm(1,2,3,4). Exact rational moments.
 let lawCalls=0,transitionChecks=0;const DEN=96n**BigInt(half);
 function val(ep,rp){
  let tot=0n;lawCalls++;
  for(let beg=0;beg<t;beg+=half){
   let C=[1n,0n],cost=0n;
   for(let i=beg+half-1;i>=beg;i--){const D=[0n,0n];let local=0n;
    for(let p=0;p<2;p++)if(C[p]){const ys=ep[i]<0?Array.from({length:8},(_,j)=>j):[ep[i]],yw=ep[i]<0?1n:8n;let outgoing=0n;for(const y of ys){const L=F[i][p][y],ms=rp[i]<0?L:[rp[i]];if(ms.some(m=>!L.includes(m)))throw Error("pinned group inconsistent");if(12%L.length)throw Error("fiber size");
      const mw=rp[i]<0?12n/BigInt(L.length):12n;for(const m of ms){const a=C[p]*yw*mw;D[mode[m][0]]+=a;local+=a*BigInt(costs[i][p][m]);outgoing+=a;}}
      if(outgoing!==96n*C[p])throw Error("law mass");transitionChecks++;}
    cost=96n*cost+local;C=D;
   }
   if(C[0]+C[1]!==DEN)throw Error("chain total");
   tot+=cost;
  }
  return tot;
 }
 const ep=z(t).map(()=>-1),rp=ep.slice(),initial=val(ep,rp);let cur=initial,meanAfterExt;
 for(let i=0;i<t;i++){const C=[];for(let y=0;y<8;y++){ep[i]=y;C.push(val(ep,rp));}ep[i]=-1;if(C.reduce((s,v)=>s+v,0n)!==8n*cur)throw Error("exterior CE mean");const k=C.reduce((a,v,j)=>v<C[a]?j:a,0);ep[i]=k;cur=C[k];}
 meanAfterExt=cur;
 for(const i of order.slice().reverse()){const p=hasNext(i)?mode[rp[i+1]][0]:0,L=F[i][p][ep[i]],C=[];for(const m of L){rp[i]=m;C.push(val(ep,rp));}if(C.reduce((s,v)=>s+v,0n)!==BigInt(L.length)*cur)throw Error("reserve CE mean");const k=C.reduce((a,v,j)=>v<C[a]?j:a,0);rp[i]=L[k];cur=C[k];}
 const bits=rp.flatMap(m=>mode[m]),phase=[1,...bits],ys=actual.map(a=>dot(a,phase));if(labels.slice(d).some((a,j)=>dot(a,phase)!==extMode[ep[Math.floor(j/3)]][j%3]))throw Error("actual full menu backfill");
 const sum=bits.reduce((s,b,j)=>b?add(s,vectors[j]):s,z(r)),full=ep.reduce((s,y,i)=>extMode[y].reduce((a,b,j)=>b?add(a,vectors[d+3*i+j]):a,s),sum);if(full.some(Boolean))throw Error("full actual syndrome");
 const risk=phys.filter(row=>row.some(j=>ys[j]===2)||row.reduce((s,j)=>s+ys[j],0)!==1).length;if(cur!==BigInt(risk)*DEN)throw Error("physical risk");
 const x=ys.map(v=>v===2?0:v);let w=x.reduce((s,v)=>s+v,0),drop=0;for(let j=0;j<N&&w>N/3;j++)if(x[j]){x[j]=0;w--;drop++;}const defect=phys.filter(row=>row.reduce((s,j)=>s+x[j],0)%2===0).length;if(w>N/3||defect>2*risk)throw Error("legal");
 const known=materials.map(v=>v[0]);if(known.some(v=>v!==0&&v!==1)||phys.some(row=>row.reduce((s,v)=>s+known[v],0)!==1))throw Error("allzero exact target");
 return {t,N,M,canonicalGF3Dim:d,syndromeRank:r,scopes:U.length,pool:d,initialCandidateGroups:ranks[0].length,initialRank1or2:0,groupRanks:ranks.map(a=>a.length),greedyOrder:order,greedyFinalRank:W.length,reachablePrefixSets:memo.size,allSaturatedOrders:numOrders,stats,fullSupportCompatibleCount:String(support),exteriorCount:String(8n**BigInt(t)),fiberChecks,fullFibChecks,physicalRowGroups:grouped.size,constantRows:Krow,maxAdjacentModeStates:128,lawCalls,transitionChecks,initial:[String(initial),String(DEN)],afterExt:[String(meanAfterExt),String(DEN)],means:[Number(initial)/Number(DEN),Number(meanAfterExt)/Number(DEN)],extModes:ep,reserveModes:rp,risk,W:w,D:defect,drop,allOriginalRowsChecked:N,trueZeroRowsChecked:N};
}
return [run(4),run(6)];