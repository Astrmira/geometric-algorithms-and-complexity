// Fixed rank3 groups with one global residue relation.
// Exact uniform-compatible count Gram via dual Fourier moment triples.
// Independent full direct Gram and weighted CE, original physical verification.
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


const E=[[0,0,1],[0,1,0],[0,1,1],[1,0,0],[1,0,1],[1,1,0]],cover=[[0,1,62,2,3,5,61,58,7,8,16,39,21,11,13,34,35,22,55,46,25,29,26,49,42,50,45],[63,1,62,2,56,5,61,58,60,8,38,17,21,18,13,34,14,37,55,24,47,29,41,28,42,50,52],[63,1,62,2,4,57,61,58,7,8,9,39,10,12,19,23,36,15,55,24,25,29,26,28,31,43,30],[0,1,62,2,56,5,61,6,59,8,38,39,32,33,20,34,35,37,55,24,54,40,48,27,53,44,51]];
const res3=all(3),rc=a=>a.reduce((s,v)=>3*s+v,0),mode=Array.from({length:64},(_,m)=>Array.from({length:6},(_,j)=>m>>j&1));
const table=res3.map((t,i)=>cover.map(S=>mode[S[i]]));
for(let i=0;i<27;i++){const F=mode.filter(x=>key(x.reduce((a,b,j)=>b?add(a,E[j]):a,z(3)))===key(res3[i]));if(new Set(table[i].map(key)).size!==F.length||table[i].some(x=>!F.some(v=>key(v)===key(x))))throw Error("reused section cover");}
const powN=[[1,0],[0,1],[-1,-1]],powB=[[1n,0n],[0n,1n],[-1n,-1n]],padd=(a,b)=>[a[0]+b[0],a[1]+b[1]],pmul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]-a[1]*b[1]];

function combos(J,k,cb,start=0,p=[]){if(!k){cb(p);return;}for(let a=start;a<=J.length-k;a++)combos(J,k-1,cb,a+1,[...p,J[a]]);}
function support(vs,r){let S=new Map([["0".repeat(r),z(r)]]);for(const M of vs){const T=new Map();for(const u of S.values())for(const v of M){const t=add(u,v);T.set(key(t),t);}S=T;}return S;}
const bad=(a,b)=>Number(a>1||b>1||mod(1-a-b)>1),riskFourier=all(2).map(k=>{let a=[0,0];for(const v of all(2))if(bad(...v))a=padd(a,powN[mod(-dot(v,k))]);return a.map(BigInt);});
function gcd(a,b){while(b){const t=a%b;a=b;b=t;}return a<0n?-a:a;}
const frac=(a,b)=>{const d=gcd(a,b);return [a/d,b/d];},fadd=(a,b)=>frac(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),fmul=(a,b)=>frac(a[0]*b,a[1]),fless=(a,b)=>a[0]*b[1]<b[0]*a[1],feq=(a,b)=>a[0]*b[1]===b[0]*a[1];
function run(n){
 const full=6*n,dep=6*(n-1)+3,d=full-1,q=d+1,r=3*n,unit=[1,...z(d)],zero=z(q),logical=new Map(),rows=[],XN=[],YN=[],extNames=[],extIDs=[],freeX=Array.from({length:full},(_,i)=>i).filter(i=>i!==dep),ax=Array.from({length:full},(_,j)=>{let v=z(q);if(j!==dep)v[freeX.indexOf(j)+1]=1;return v;});
 for(let i=0;i<n;i++)for(let j=0;j<6;j++)if(E[j][0]&&6*i+j!==dep)ax[dep][freeX.indexOf(6*i+j)+1]=-1;
 const plus=(a,b)=>a.map((x,i)=>x+b[i]),minus=(a,b)=>a.map((x,i)=>x-b[i]),comp=a=>minus(unit,a),put=(t,v)=>{if(logical.has(t))throw Error("dup");logical.set(t,v);return t;};
 for(const [j,v]of [["F",unit],["a",zero],["b",zero],["c",zero],["Z",zero],["z",zero]])put(j,v);
 rows.push(["F","a","b"],["F","a","c"],["F","b","c"],["F","Z","z"]);
 for(let j=0;j<full;j++)XN.push(put("X"+j,ax[j]));
 for(let i=0;i<n;i++)for(let j=0;j<3;j++){const v=z(q);for(let k=0;k<6;k++)if(E[k][j])for(let h=0;h<q;h++)v[h]-=ax[6*i+k][h];YN.push(put("Y"+(3*i+j),v));if(!(i===n-1&&j===0)){extNames.push(YN[3*i+j]);extIDs.push(3*i+j);}}
 function sumRows(terms,id){let s=zero,old="Z";const seq=[];for(let k=0;k<terms.length;k++){const u=logical.get(terms[k]),ss=plus(s,u),next=k+1===terms.length?"Z":put("S"+id+"_"+k,ss),c=put("C"+id+"_"+k,comp(plus(s,u)));if(next==="Z"&&ss.some(Boolean))throw Error("sum identity");rows.push([old,terms[k],c],[next,c,"Z"]);s=ss;old=next;seq.push(next);}return seq;}
 for(let i=0;i<n;i++)for(let j=0;j<3;j++){const terms=[];for(let k=0;k<6;k++)if(E[k][j])terms.push(XN[6*i+k]);terms.push(YN[3*i+j]);sumRows(terms,i+"_"+j);}
 const globalTerms=[];for(let k of [4,3,5])for(let i=0;i<n;i++)globalTerms.push(XN[6*i+k]);const agg=sumRows(globalTerms,"global")[n-1],aggA=logical.get(agg);
 if(aggA.some((v,h)=>v!==Array.from({length:n},(_,i)=>ax[6*i+4][h]).reduce((a,b)=>a+b,0)))throw Error("actual nonlocal aggregate");
 const M=rows.length,phys=[],materials=[],clones=new Map([...logical.keys()].map(j=>[j,[]])),mat=v=>{materials.push(v);return materials.length-1;};
 for(const row of rows)for(let j=0;j<3;j++)phys.push(row.map(t=>{const v=mat(logical.get(t));clones.get(t).push(v);return v;}));
 for(const [a,C]of clones){const e=C.length/3,v=logical.get(a);for(let j=0;j<e;j++)for(let k=0;k<2;k++){const T=k?[C[3*j],C[3*((j+1)%e)+1],C[3*((j+1)%e)+2]]:C.slice(3*j,3*j+3),p=mat(zero),w=mat(comp(v));for(const c of T)phys.push([c,p,w]);}}
 const N=phys.length;if(N!==21*M||M!==4+30*n||materials.length!==N||phys.some(r=>new Set(r).size!==3)||new Set(phys.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size!==N)throw Error("proper");
 const degree=z(N),owners=Array.from({length:N},()=>[]);for(let j=0;j<N;j++)for(const v of phys[j]){degree[v]++;owners[v].push(j);}if(degree.some(x=>x!==3))throw Error("cubic");
 const seen=new Set([0]),stack=[0];while(stack.length){const a=stack.pop();for(const v of phys[a])for(const k of owners[v])if(!seen.has(k)){seen.add(k);stack.push(k);}}if(seen.size!==N)throw Error("connected");
 for(const row of phys)for(let j=0;j<q;j++)if(row.reduce((s,v)=>s+materials[v][j],0)!==(j===0?1:0))throw Error("actual integer identity");
 const actual=materials.map(v=>v.map(mod)),names=[...XN,...extNames],labels=names.map(a=>logical.get(a).map(mod)),U=labels.map(v=>basis([unit,v])),pool=XN.map((_,i)=>i),ext=extNames.map((_,i)=>pool.length+i),ed=ext.length;if(basis(actual).length!==q||basis(U.flat()).length!==q||U.some(v=>v.length!==2))throw Error("scope rank");
 const menu=U.map((V,j)=>all(2).filter(l=>dot(l,coords(unit,V))===1&&(j>=pool.length||dot(l,coords(labels[j],V))<2)).sort((a,b)=>dot(a,coords(labels[j],V))-dot(b,coords(labels[j],V))));if(menu.some((M,j)=>M.length!==(j>=pool.length?3:2)))throw Error("actual menu");
 const LJ=U.map(V=>{const B=[unit],L=[];for(const v of V)if(!inSpan(v,basis(B))){B.push(v);L.push(v);}return L;}),cols=LJ.flat(),offs=LJ.map((_,j)=>LJ.slice(0,j).reduce((s,L)=>s+L.length,0)),ker=nullspace(Array.from({length:q-1},(_,i)=>cols.map(v=>v[i+1])),cols.length),rhs=ker.map(a=>{const v=lin(cols,a);if(v.slice(1).some(Boolean))throw Error("K offset");return v[0];});
 const con=menu.map((M,j)=>M.map(l=>ker.map(a=>LJ[j].reduce((s,v,i)=>mod(s+a[offs[j]+i]*dot(l,coords(v,U[j]))),0)))),ref=con.map(M=>M[0]),target=ref.reduce((a,b)=>sub(a,b),rhs.slice()),dif=con.map((M,j)=>M.map(a=>sub(a,ref[j]))),DD=basis(dif.flat()),delta=DD.length;if(delta!==r||ker.length!==r||target.some(Boolean))throw Error("syndrome rank");
 const dv=dif.map(M=>M.map(v=>coords(v,DD))),poolv=pool.map(j=>dv[j][1]);if(basis(poolv).length!==r)throw Error("full pool span");
 // Group acquisition: exact rank3 subspace scan on actual pool.
 const spaces=new Map();for(let k=1;k<=3;k++)combos(pool,k,J=>{const B=basis(J.map(j=>poolv[j]));if(B.length===k)spaces.set(bkey(B),B);});
 let candidates=[],supportTests=0;for(const B of spaces.values()){const J=pool.filter(j=>inSpan(poolv[j],B)),b=B.length;if(J.length<Math.ceil(b*Math.log2(3)))continue;for(let k=Math.ceil(b*Math.log2(3));k<=Math.min(6,J.length);k++)combos(J,k,L=>{supportTests++;if(support(L.map(j=>dv[j].map(v=>coords(v,B))),b).size===3**b)candidates.push({J:L,B});});}
 candidates.sort((a,b)=>a.J[0]-b.J[0]||a.J.length-b.J.length);const G=[],W=[],used=new Set();for(const g of candidates)if(g.J.every(j=>!used.has(j))&&basis([...W,...g.B]).length===W.length+g.B.length){W.push(...g.B);g.J.forEach(j=>used.add(j));G.push(g);}
 if(W.length!==r||used.size!==full||G.length!==n||G.some((g,i)=>g.B.length!==3||g.J.length!==6||g.J.some((j,k)=>j!==6*i+k)))throw Error("direct acquired groups");
 // Independently derive actual residue maps in source E coordinates. Verify all actual fibers and every column map.
 const ec=ext.map(j=>dv[j].map(v=>coords(v,W))),Ls=[],F=[];
 for(let i=0;i<n;i++){
  const g=G[i],srcMap=[],V=[];for(let j=0;j<6;j++){const v=coords(dv[g.J[j]][1],W);if(v.some((x,h)=>x&&Math.floor(h/3)!==i))throw Error("direct group");V.push(v.slice(3*i,3*i+3));}
  const B=[V[3],V[1],V[0]];if(basis(B).length!==3)throw Error("actual E basis");
  for(let j=0;j<6;j++)if(key(coords(V[j],B))!==key(E[j]))throw Error("actual E linear mapping");
  for(const t of res3){const L=mode.filter(x=>key(x.reduce((a,b,j)=>b?add(a,V[j]):a,z(3)))===key(lin(B,t)));const C=table[rc(t)];if(new Set(C.map(key)).size!==L.length||C.some(x=>!L.some(v=>key(v)===key(x))))throw Error("actual full indexed group fibers");}
  const L=Array.from({length:3},(_,h)=>ext.map((j,k)=>{const got=coords(scale(ec[k][1].slice(3*i,3*i+3),2),B)[h],tt=extIDs[k],expected=(tt===3*i+h?2:i===n-1&&h===0&&tt%3===0?1:0);if(got!==expected)throw Error("actual exterior linear map");for(let v=0;v<3;v++)if(coords(scale(ec[k][v].slice(3*i,3*i+3),2),B)[h]!==mod(got*v))throw Error("actual ternary mode affine");return got;}));
  Ls.push(L);
 }
 const allNormals=Ls.flat(),initRank=basis(allNormals).length,initRankSum=Ls.reduce((s,L)=>s+basis(L).length,0);if(initRank!==ed||initRankSum-initRank!==1)throw Error("strict global deficiency");
 // Pin coordinate schedule: each exterior axis is a member of some actual full residue normal subspace.
 for(let j=0;j<ed;j++){const u=z(ed);u[j]=1;if(!Ls.some(L=>inSpan(u,basis(L))))throw Error("pin belongs group");}
 // Actual row coefficients in canonical free X basis. Use group-local contributions, no invented affine evaluation.
 const map=new Map();for(const row of phys){const A=row.map(v=>actual[v]).sort((a,b)=>key(a).localeCompare(key(b))),k=A.map(key).join("|");if(!map.has(k))map.set(k,{A,w:0});map.get(k).w++;}
 const split=a=>Array.from({length:n},(_,i)=>Array.from({length:6},(_,j)=>{const f=freeX.indexOf(6*i+j);return f<0?0:a[f+1];}));
 const R=[...map.values()].map(({A,w})=>({c:[A[0][0],A[1][0]],P:split(A[0]),Q:split(A[1]),w}));
 const ag=split(aggA.map(mod));if(ag.some(v=>key(v)!=="000010"))throw Error("aggregate all groups");
 // Verify selected fixed section each x4 has ordinary degree4 on own residue coordinates.
 for(let a=0;a<4;a++){const high=res3.filter(e=>e.reduce((s,v)=>s+v,0)===4);if(!high.some(e=>mod(res3.reduce((s,t)=>s+table[rc(t)][a][4]*e.reduce((p,v,j)=>mod(p*[mod(1-t[j]*t[j]),mod(2*t[j]),2][v]),1),0))))throw Error("aggregate local degree4");}

 const FIB=res3.map(t=>mode.filter(x=>key(x.reduce((a,b,j)=>b?add(a,E[j]):a,z(3)))===key(t)));
 if(FIB.some(F=>!F.length)||FIB.reduce((s,F)=>s+F.length,0)!==64)throw Error("full actual fiber labels");
 const m=1+full,ix=(i,j)=>i*m+j,zeroMat=()=>Array(m*m).fill(0n),mix=()=>({R:zeroMat(),I:zeroMat()});
 function context(ep){const free=Array.from({length:ed},(_,j)=>j).filter(j=>ep[j]<0),P=Ls.map(L=>{const C=L.map(v=>free.map(j=>v[j])),B=basis(C),off=L.map(v=>mod(v.reduce((s,x,j)=>s+(ep[j]<0?0:x*ep[j]),0))),A=C.map(v=>B.length?coords(v,B):[]),Y=all(B.length),X=Y.map(y=>add(off,A.map(a=>dot(a,y))));return {B,X,Y,d:B.length};}),B=P.flatMap(g=>g.B),Dsum=B.length,rank=basis(B).length,def=Dsum-rank,K=nullspace(Array.from({length:free.length},(_,i)=>B.map(v=>v[i])),Dsum),sol=all(K.length).map(x=>K.length?lin(K,x):z(Dsum)),off=P.map((_,i)=>P.slice(0,i).reduce((s,g)=>s+g.d,0)),SF=sol.map(v=>P.map((g,i)=>v.slice(off[i],off[i]+g.d)));if(rank!==free.length||def>1||K.length!==def)throw Error("adapted κ prefix");return {P,rank,def,SF};}
 const root=context(z(ed).map(()=>-1)),cache=Array.from({length:n},()=>new Map()),gst={matrixCharTerms:0,matrixKernelTerms:0,matrixTables:0,directRootRows:0,rootRowsAllEntries:0};
 const one=[1n,0n],addTo=(A,j,k,v)=>{const t=ix(j,k);A.R[t]+=v[0];A.I[t]+=v[1];};
 function gramLocal(i,c,a){
  const k=key(c)+"|"+key(a);if(cache[i].has(k))return cache[i].get(k);const P=root.P[i];let C=[0,0],V=Array.from({length:6},()=>[0,0]),M=Array.from({length:36},()=>[0,0]);
  for(let j=0;j<P.X.length;j++){let v=P.X[j],ph=dot(a,P.Y[j]);for(const x of FIB[rc(v)]){const w=powN[mod(dot(c,x)-ph)];C=padd(C,w);for(let h=0;h<6;h++)if(x[h]){V[h]=padd(V[h],w);for(let u=h;u<6;u++)if(x[u])M[6*h+u]=padd(M[6*h+u],w);}}}
  const out={C:C.map(BigInt),V:V.map(a=>a.map(BigInt)),M:M.map(a=>a.map(BigInt))};cache[i].set(k,out);gst.matrixTables++;return out;
 }
 function gramChar(A,C,weight){
  gst.matrixCharTerms++;
  for(const s of root.SF){gst.matrixKernelTerms++;const L=C.map((c,i)=>gramLocal(i,c,s[i])),prod=(i=-1,j=-1)=>L.reduce((v,x,k)=>k===i||k===j?v:pmul(v,x.C),weight),cc=prod();addTo(A,0,0,cc);
   for(let i=0;i<n;i++){const p=prod(i),at=1+6*i;for(let j=0;j<6;j++){addTo(A,0,at+j,pmul(p,L[i].V[j]));for(let k=j;k<6;k++)addTo(A,at+j,at+k,pmul(p,L[i].M[6*j+k]));}
    for(let h=i+1;h<n;h++){const V=prod(i,h),bt=1+6*h;for(let j=0;j<6;j++)for(let k=0;k<6;k++)addTo(A,at+j,bt+k,pmul(pmul(V,L[i].V[j]),L[h].V[k]));}
   }
  }
 }
 // Combine identical actual character normal/decomposition terms across original expression groups.
 const termMap=new Map();for(const row of R)for(let h=0;h<9;h++){const [a,b]=all(2)[h],q=riskFourier[h];if(!q[0]&&!q[1])continue;const C=row.P.map((v,i)=>v.map((x,j)=>mod(a*x+b*row.Q[i][j]))),w=pmul(q,powB[mod(a*row.c[0]+b*row.c[1])]).map(x=>x*BigInt(row.w)),k=C.map(key).join("|");if(!termMap.has(k))termMap.set(k,{C,w:[0n,0n]});const t=termMap.get(k);t.w=padd(t.w,w);}
 const Hc=mix(),Gc=mix();gramChar(Hc,Array.from({length:n},()=>z(6)),one);for(const {C,w}of termMap.values())if(w[0]||w[1])gramChar(Gc,C,w);
 function finalize(A,den){const M=zeroMat();for(let i=0;i<m;i++)for(let j=i;j<m;j++){const k=ix(i,j);if(A.I[k]||A.R[k]%den)throw Error("integer real Gram");M[k]=M[ix(j,i)]=A.R[k]/den;}return M;}
 const H=finalize(Hc,3n**BigInt(root.def)),Gm=finalize(Gc,9n*3n**BigInt(root.def)),analytic=(2n**BigInt(6*n)+(n%2?-2n:2n)*2n**BigInt(3*n))/3n;
 if(H[0]!==analytic)throw Error("exact compatible count");for(let i=1;i<m;i++)if(H[ix(i,i)]!==H[ix(0,i)]||Gm[ix(i,i)]!==Gm[ix(0,i)])throw Error("actual bit Gram diagonal");
 // Independent direct full matrix histogram over the one actual residue relation.
 // Every local state count <=64^n<=2^48 in fixed n<=8; Number integer arithmetic exact,
 // use BigInt for summing original-row multiplicity across rows.
 if(64**n>Number.MAX_SAFE_INTEGER)throw Error("direct finite exact bound");
 const num=(d)=>({c:0,v:new Float64Array(d),M:new Float64Array(d*d)}),directCache=Array.from({length:n},()=>new Map());
 function histLocal(i,a,b){const k=key(a)+"|"+key(b);if(directCache[i].has(k))return directCache[i].get(k);const H=Array.from({length:27},()=>num(6));for(let t=0;t<27;t++)for(const x of FIB[t]){const j=9*res3[t][0]+3*dot(a,x)+dot(b,x),r=H[j];r.c++;for(let k=0;k<6;k++)if(x[k]){r.v[k]++;for(let u=k;u<6;u++)if(x[u])r.M[k*6+u]++;}}const L=H.flatMap((o,j)=>o.c?[{...o,j}]:[]);directCache[i].set(k,L);return L;}
 function addMom(out,A,B,d){const p=d+6;out.c+=A.c*B.c;for(let j=0;j<d;j++){out.v[j]+=A.v[j]*B.c;for(let k=j;k<d;k++)out.M[j*p+k]+=A.M[j*d+k]*B.c;for(let k=0;k<6;k++)out.M[j*p+d+k]+=A.v[j]*B.v[k];}for(let j=0;j<6;j++){out.v[d+j]+=B.v[j]*A.c;for(let k=j;k<6;k++)out.M[(d+j)*p+d+k]+=B.M[j*6+k]*A.c;}}
 function directGramRow(row){let A=Array(27).fill(null);A[0]=num(0);A[0].c=1;for(let i=0;i<n;i++){const B=histLocal(i,row.P[i],row.Q[i]),D=Array(27).fill(null);for(let j=0;j<27;j++)if(A[j])for(const b of B){const a=A[j],k=9*mod(Math.floor(j/9)+Math.floor(b.j/9))+3*mod(Math.floor(j/3)%3+Math.floor(b.j/3)%3)+mod(j%3+b.j%3);if(!D[k])D[k]=num(6*(i+1));addMom(D[k],a,b,6*i);}A=D;}
  const TT=new Float64Array(m*m),RR=new Float64Array(m*m);for(let j=0;j<9;j++)if(A[j]){const a=A[j],fail=bad(mod(Math.floor(j/3)+row.c[0]),mod(j%3+row.c[1]));TT[0]+=a.c;if(fail)RR[0]+=a.c;for(let h=0;h<full;h++){TT[ix(0,h+1)]+=a.v[h];if(fail)RR[ix(0,h+1)]+=a.v[h];for(let k=h;k<full;k++){TT[ix(h+1,k+1)]+=a.M[h*full+k];if(fail)RR[ix(h+1,k+1)]+=a.M[h*full+k];}}}
  if(!Number.isSafeInteger(TT[0])||BigInt(TT[0])!==analytic)throw Error("direct normalization");
  for(let i=0;i<m;i++)for(let j=i;j<m;j++){const k=ix(i,j);if(!Number.isSafeInteger(TT[k])||!Number.isSafeInteger(RR[k])||BigInt(TT[k])!==H[k])throw Error("direct H full entries");gst.rootRowsAllEntries++;}
  gst.directRootRows++;return RR;
 }
 const Gd=zeroMat();for(const row of R){const a=directGramRow(row);for(let i=0;i<m;i++)for(let j=i;j<m;j++)Gd[ix(i,j)]+=BigInt(a[ix(i,j)])*BigInt(row.w);}
 for(let i=0;i<m;i++)for(let j=i;j<m;j++)if(Gd[ix(i,j)]!==Gm[ix(i,j)])throw Error("independent full G exact");
 // Rational symmetric elimination and exact negative direction. Schur complement stores pivot rows
 // for reconstruction only, no huge integer congruence basis.
 const fneg=a=>[-a[0],a[1]],fsub=(a,b)=>fadd(a,fneg(b)),fmul2=(a,b)=>frac(a[0]*b[0],a[1]*b[1]),fdiv=(a,b)=>{if(!b[0])throw Error("div0");return b[0]>0n?frac(a[0]*b[1],a[1]*b[0]):frac(-a[0]*b[1],-a[1]*b[0]);},fz=[0n,1n];
 const qform=(A,p)=>{let s=0n;for(let i=0;i<m;i++)for(let j=i;j<m;j++)s+=A[ix(i,j)]*p[i]*p[j]*(i===j?1n:2n);return s;};
 function test(t,want=false){const A=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>[Gm[ix(i,j)]-BigInt(t)*H[ix(i,j)],1n])),active=Array.from({length:m},(_,j)=>j),piv=[];let wit=null;
  function recon(x){for(let j=piv.length-1;j>=0;j--){const {k,L}=piv[j];let a=fz;for(const [i,l]of L)a=fadd(a,fmul2(l,x[i]));x[k]=fneg(a);}return x;}
  while(active.length){
   const neg=active.find(i=>A[i][i][0]<0n);if(neg!==undefined){if(!want)return {psd:false};const x=Array.from({length:m},()=>fz);x[neg]=[1n,1n];wit=recon(x);break;}
   let zeroBad=null;for(const i of active)if(!A[i][i][0]){const j=active.find(j=>A[i][j][0]);if(j!==undefined){zeroBad=[i,j];break;}}
   if(zeroBad){if(!want)return {psd:false};const [i,j]=zeroBad,x=Array.from({length:m},()=>fz),u=A[i][j],v=A[j][j],alpha=fdiv(fneg(u),fadd(v,fadd([u[0]<0n?-u[0]:u[0],u[1]],[1n,1n])));x[i]=[1n,1n];x[j]=alpha;wit=recon(x);break;}
   const k=active.find(i=>A[i][i][0]>0n);if(k===undefined)return {psd:true};const S=active.filter(i=>i!==k),L=S.map(i=>[i,fdiv(A[k][i],A[k][k])]);for(let i0=0;i0<S.length;i0++)for(let j0=i0;j0<S.length;j0++){const i=S[i0],j=S[j0],a=fsub(A[i][j],fmul2(L[i0][1],A[k][j]));A[i][j]=A[j][i]=a;}piv.push({k,L});active.splice(active.indexOf(k),1);
  }
  if(!wit)return {psd:true};let lcm=1n;for(const v of wit)lcm=lcm/gcd(lcm,v[1])*v[1];let p=wit.map(v=>v[0]*(lcm/v[1])),g=p.reduce((a,b)=>gcd(a,b),0n);p=p.map(x=>x/g);if(qform(Gm,p)-BigInt(t)*qform(H,p)>=0n||qform(H,p)<=0n)throw Error("negative witness verify");
  const max=p.reduce((a,b)=>a>(b<0n?-b:b)?a:(b<0n?-b:b),0n);for(let bits of [4,8,16,32,64]){const B=1n<<BigInt(bits),P=p.map(v=>{let a=v<0n?-v:v,q=(a*B+max/2n)/max;return v<0n?-q:q;});if(qform(H,P)>0n&&qform(Gm,P)-BigInt(t)*qform(H,P)<0n)return {psd:false,p:P,roundedBits:bits};}return {psd:false,p,roundedBits:0};
 }
 let lo=0,hi=N+1,tests=[];if(!test(lo).psd||test(hi).psd)throw Error("Rayleigh endpoint");while(hi-lo>1){const mid=Math.floor((lo+hi)/2),a=test(mid);tests.push([mid,a.psd]);if(a.psd)lo=mid;else hi=mid;}const wit=test(hi,true),p=wit.p;if(!p||wit.psd)throw Error("no negative direction");
 const ray=frac(qform(Gm,p),qform(H,p)),uniform=frac(Gm[0],H[0]);
 // Weighted scalar moment Fourier + independent direct convolution for every actual CE query.
 function optimize(p){
  const ep=z(ed).map(()=>-1),sp=z(n).map(()=>-1),Pbits=mode.map((_,j)=>Array.from({length:n},(_,i)=>mode[j].reduce((s,x,h)=>s+BigInt(x)*p[1+6*i+h],0n))),byKey=new Map(mode.map((x,j)=>[key(x),j])),pval=(i,x)=>Pbits[byKey.get(key(x))][i];
  const stats={calls:0,rows:0,chars:0,maxDef:0,maxKernel:0,meanChecks:0,maxDirectStates:0};
  const cz=()=>[[0n,0n],[0n,0n],[0n,0n]],tplus=(a,b)=>a.map((x,i)=>padd(x,b[i])),times=(a,b)=>[pmul(a[0],b[0]),padd(pmul(a[1],b[0]),pmul(a[0],b[1])),padd(padd(pmul(a[2],b[0]),pmul(a[0],b[2])),pmul(pmul(a[1],b[1]),[2n,0n]))],tconst=[[1n,0n],[p[0],0n],[p[0]*p[0],0n]];
  function query(){
   stats.calls++;const C=context(ep),{P,def,SF}=C;stats.maxDef=Math.max(stats.maxDef,def);stats.maxKernel=Math.max(stats.maxKernel,SF.length);const den=3n**BigInt(def),cc=Array.from({length:n},()=>new Map()),hh=Array.from({length:n},()=>new Map());
   const allowed=(i,t)=>{const L=FIB[rc(t)];if(sp[i]<0)return L;const x=mode[sp[i]];if(!L.some(v=>key(v)===key(x)))throw Error("pin actual fiber");return [x];};
   function local(i,c,a){const k=key(c)+"|"+key(a);if(cc[i].has(k))return cc[i].get(k);let M=cz(),g=P[i];for(let j=0;j<g.X.length;j++){const t=g.X[j],ph=dot(a,g.Y[j]);for(const x of allowed(i,t)){const v=pval(i,x),w=powB[mod(dot(c,x)-ph)];M=tplus(M,[w,pmul(w,[v,0n]),pmul(w,[v*v,0n])]);}}cc[i].set(k,M);return M;}
   function mom(C){let M=cz();for(const s of SF){let v=tconst;for(let i=0;i<n;i++)v=times(v,local(i,C[i],s[i]));M=tplus(M,v);}return M;}
   const H=mom(Array.from({length:n},()=>z(6)));if(H[0][1]||H[2][1]||H[0][0]%den||H[2][0]%den)throw Error("weighted count integer");const count=H[0][0]/den,h=H[2][0]/den;let g=0n;
   function hist(i,a,b){const k=key(a)+"|"+key(b);if(hh[i].has(k))return hh[i].get(k);const A=Array.from({length:27},()=>[0n,0n,0n]);for(const t of P[i].X)for(const x of allowed(i,t)){const v=pval(i,x),j=9*t[0]+3*dot(a,x)+dot(b,x);A[j][0]++;A[j][1]+=v;A[j][2]+=v*v;}const L=A.flatMap((v,j)=>v[0]?[{v,j}]:[]);hh[i].set(k,L);return L;}
   for(const row of R){let rg=[0n,0n];for(let j=0;j<9;j++){const [a,b]=all(2)[j],w=riskFourier[j];if(!w[0]&&!w[1])continue;const D=row.P.map((v,i)=>v.map((x,k)=>mod(a*x+b*row.Q[i][k]))),M=mom(D)[2],phase=powB[mod(a*row.c[0]+b*row.c[1])];rg=padd(rg,pmul(pmul(M,w),phase));stats.chars++;}
    if(rg[1]||rg[0]%(9n*den))throw Error("weighted row risk count");const rr=rg[0]/(9n*den);let A=Array.from({length:27},()=>[0n,0n,0n]);A[0]=[1n,p[0],p[0]*p[0]];
    for(let i=0;i<n;i++){const L=hist(i,row.P[i],row.Q[i]),B=Array.from({length:27},()=>[0n,0n,0n]);for(let j=0;j<27;j++)if(A[j][0])for(const {v,j:k}of L){const z0=9*mod(Math.floor(j/9)+Math.floor(k/9))+3*mod(Math.floor(j/3)%3+Math.floor(k/3)%3)+mod(j%3+k%3),a=A[j],q=B[z0];q[0]+=a[0]*v[0];q[1]+=a[1]*v[0]+a[0]*v[1];q[2]+=a[2]*v[0]+a[0]*v[2]+2n*a[1]*v[1];}A=B;stats.maxDirectStates=Math.max(stats.maxDirectStates,A.filter(x=>x[0]).length);}
    let dh=0n,dr=0n,dc=0n;for(let j=0;j<9;j++){dc+=A[j][0];dh+=A[j][2];if(bad(mod(Math.floor(j/3)+row.c[0]),mod(j%3+row.c[1])))dr+=A[j][2];}if(dc!==count||dh!==h||dr!==rr)throw Error("exact weighted direct row check");stats.rows++;g+=rr*BigInt(row.w);
   }
   return {h,g,count};
  }
  const start=query();if(start.h!==qform(H,p)||start.g!==qform(Gm,p)||start.count!==analytic)throw Error("weighted direct initial Gram");
  let cur=start;function pick(C){if(C.reduce((s,x)=>s+x.h,0n)!==cur.h||C.reduce((s,x)=>s+x.g,0n)!==cur.g||C.reduce((s,x)=>s+x.count,0n)!==cur.count)throw Error("exact partition sums");let k=-1;for(let j=0;j<C.length;j++)if(C[j].h&&(k<0||C[j].g*C[k].h<C[k].g*C[j].h))k=j;if(k<0)throw Error("no positive weighted child");stats.meanChecks++;return k;}
  for(let i=0;i<ed;i++){const C=[];for(let v=0;v<3;v++){ep[i]=v;C.push(query());}const k=pick(C);ep[i]=k;cur=C[k];}
  const mid=cur,T=Ls.map(L=>L.map(v=>dot(v,ep)));
  for(let i=0;i<n;i++){const L=FIB[rc(T[i])].map(x=>byKey.get(key(x))),Q=[];for(const s of L){sp[i]=s;Q.push(query());}const k=pick(Q);sp[i]=L[k];cur=Q[k];}
  const bits=sp.flatMap(s=>mode[s]);let syndrome=z(r);for(let j=0;j<full;j++)syndrome=add(syndrome,dv[j][bits[j]]);for(let j=0;j<ed;j++)syndrome=add(syndrome,dv[ext[j]][ep[j]]);if(syndrome.some(Boolean))throw Error("actual full syndrome");
  const phase=[1,...freeX.map(j=>bits[j])];if(ax.some((v,j)=>dot(v.map(mod),phase)!==bits[j])||extNames.some((a,j)=>dot(logical.get(a).map(mod),phase)!==ep[j]))throw Error("actual physical backfill");
  const y=actual.map(v=>dot(v,phase)),risk=phys.filter(row=>row.some(j=>y[j]===2)||row.reduce((s,j)=>s+y[j],0)!==1).length,pp=bits.reduce((s,x,j)=>s+p[j+1]*BigInt(x),p[0]);if(!cur.h||cur.h!==pp*pp||cur.g!==cur.h*BigInt(risk)||cur.count!==1n)throw Error("exact final weight");
  const x=y.map(v=>v===2?0:v);let w=x.reduce((s,v)=>s+v,0),drop=0;for(let j=0;j<N&&w>N/3;j++)if(x[j]){x[j]=0;w--;drop++;}const defect=phys.filter(row=>row.reduce((s,j)=>s+x[j],0)%2===0).length;if(w>N/3||defect>2*risk)throw Error("legal");
  return {initial:frac(start.g,start.h).map(String),afterExt:frac(mid.g,mid.h).map(String),initialMass:String(start.h),risk,W:w,D:defect,drop,ep,sp,stats,originalRowsChecked:N};
 }
 const baseline=optimize([1n,...Array(full).fill(0n)]),weighted=optimize(p);
 const known=materials.map(v=>v[0]);if(known.some(v=>v!==0&&v!==1)||phys.some(row=>row.reduce((s,j)=>s+known[j],0)!==1))throw Error("known target original rows");
 return {n,N,M,canonicalGF3Dim:d,groups:G.length,syndromeRank:r,exteriorRank:ed,deficiency:root.def,features:m,spaces:spaces.size,supportTests,rowGroups:R.length,compatibleCount:String(H[0]),uniformMean:uniform.map(String),uniformMeanDecimal:Number(uniform[0])/Number(uniform[1]),matrixH:H.map(String),matrixG:Gm.map(String),matrixStats:gst,combinedCharTerms:termMap.size,rayleighBracket:[lo,hi],psdTests:tests,witness:p.map(String),roundedBits:wit.roundedBits,rayleigh:ray.map(String),rayleighDecimal:Number(ray[0])/Number(ray[1]),baseline,weighted,knownTargetRows:N};
}
return [run(4),run(8)];