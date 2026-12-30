// Fixed rank3 independent reserve groups with one global residue relation.
// Reuse verified degree4 four-section E6 cover, exact GF3 dual Fourier CE.
// Independent 27-state local-risk convolution at every prefix, all physical rows.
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
 let stats={calls:0,rowsChecked:0,charactersChecked:0,maxDeficiency:0,maxKernelSolutions:0,maxDirectStates:0,fourierTables:0,histTables:0,ceChecks:0,prefixActualRank:[]};
 const ep=z(ed).map(()=>-1),sp=z(n).map(()=>-1);
 function query(){
  stats.calls++;const free=Array.from({length:ed},(_,j)=>j).filter(j=>ep[j]<0),P=Ls.map(L=>{const C=L.map(v=>free.map(j=>v[j])),B=basis(C),off=L.map(v=>mod(v.reduce((s,x,j)=>s+(ep[j]<0?0:x*ep[j]),0))),A=C.map(v=>B.length?coords(v,B):[]),X=all(B.length).map(y=>add(off,A.map(a=>dot(a,y))));if(new Set(X.map(key)).size!==X.length)throw Error("actual residue image");return {B,X,Y:all(B.length),d:B.length};});
  const B=P.flatMap(g=>g.B),Dsum=B.length,rank=basis(B).length,def=Dsum-rank;stats.maxDeficiency=Math.max(stats.maxDeficiency,def);if(def>1||rank!==free.length)throw Error("monotone deficiency");
  const K=nullspace(Array.from({length:free.length},(_,i)=>B.map(v=>v[i])),Dsum),sol=all(K.length).map(x=>K.length?lin(K,x):z(Dsum));if(K.length!==def||sol.length!==3**def)throw Error("frequency kernel");
  const off=P.map((_,i)=>P.slice(0,i).reduce((s,g)=>s+g.d,0)),SF=sol.map(v=>P.map((g,i)=>rc(v.slice(off[i],off[i]+g.d))));stats.maxKernelSolutions=Math.max(stats.maxKernelSolutions,SF.length);
  const charCache=Array.from({length:n},()=>new Map()),histCache=Array.from({length:n},()=>new Map()),factorDen=4n**BigInt(n)*3n**BigInt(Dsum),histDen=4n**BigInt(n)*3n**BigInt(rank);
  function localChar(i,c){const k=key(c);if(charCache[i].has(k))return charCache[i].get(k);const g=P[i],V=g.X.map(t=>{const A=sp[i]<0?table[rc(t)]:Array(4).fill(table[rc(t)][sp[i]]);return A.reduce((s,x)=>padd(s,powN[dot(c,x)]),[0,0]);}),Z=g.Y.map(a=>V.reduce((s,v,j)=>padd(s,pmul(v,powN[mod(-dot(a,g.Y[j]))])),[0,0]).map(BigInt));charCache[i].set(k,Z);stats.fourierTables++;return Z;}
  function localHist(i,a,b){const k=key(a)+"|"+key(b);if(histCache[i].has(k))return histCache[i].get(k);const Z=Array(27).fill(0n);for(const t of P[i].X){const A=sp[i]<0?table[rc(t)]:Array(4).fill(table[rc(t)][sp[i]]);for(const x of A)Z[9*t[0]+3*dot(a,x)+dot(b,x)]++;}const L=Z.flatMap((v,j)=>v?[{u:Math.floor(j/9),a:Math.floor(j/3)%3,b:j%3,v}]:[]);histCache[i].set(k,L);stats.histTables++;return L;}
  let totalF=0n,totalH=0n;
  for(const row of R){let rf=[0n,0n];
   for(let h=0;h<9;h++){const [a,b]=all(2)[h],C=P.map((_,i)=>localChar(i,row.P[i].map((v,j)=>mod(a*v+b*row.Q[i][j])))),Ksum=SF.reduce((s,f)=>padd(s,f.reduce((x,y,i)=>pmul(x,C[i][y]),[1n,0n])),[0n,0n]),ch=pmul(Ksum,powB[mod(a*row.c[0]+b*row.c[1])]);rf=padd(rf,pmul(riskFourier[h],ch));stats.charactersChecked++;}
   if(rf[1])throw Error("risk imaginary nonzero");
   let H=Array(27).fill(0n);H[0]=1n;for(let i=0;i<n;i++){const L=localHist(i,row.P[i],row.Q[i]),J=Array(27).fill(0n);for(let j=0;j<27;j++)if(H[j])for(const a of L){const k=9*mod(Math.floor(j/9)+a.u)+3*mod(Math.floor(j/3)%3+a.a)+mod(j%3+a.b);J[k]+=H[j]*a.v;}H=J;stats.maxDirectStates=Math.max(stats.maxDirectStates,H.filter(Boolean).length);}
   if(H.slice(0,9).reduce((s,v)=>s+v,0n)!==histDen)throw Error("direct law normalization");
   let rh=0n;for(let j=0;j<9;j++)if(bad(mod(Math.floor(j/3)+row.c[0]),mod(j%3+row.c[1])))rh+=H[j];
   if(rf[0]*histDen!==rh*9n*factorDen)throw Error("independent Fourier row risk");
   totalF+=rf[0]*BigInt(row.w);totalH+=rh*BigInt(row.w);stats.rowsChecked++;
  }
  if(totalF*histDen!==totalH*9n*factorDen)throw Error("independent total risk");return {v:frac(totalH,histDen),def,rank,Dsum};
 }
 const initial=query(),cur0=initial.v;let cur=cur0;
 for(let i=0;i<ed;i++){const Q=[];for(let v=0;v<3;v++){ep[i]=v;Q.push(query());}const s=Q.reduce((a,b)=>fadd(a,b.v),[0n,1n]);if(!feq(s,fmul(cur,3n)))throw Error("ext conditional mean");let k=0;for(let v=1;v<3;v++)if(fless(Q[v].v,Q[k].v))k=v;ep[i]=k;cur=Q[k].v;stats.prefixActualRank.push([Q[k].rank,Q[k].Dsum,Q[k].def]);stats.ceChecks++;}
 const afterExt=cur;
 for(let i=0;i<n;i++){const Q=[];for(let v=0;v<4;v++){sp[i]=v;Q.push(query());}if(!feq(Q.reduce((a,b)=>fadd(a,b.v),[0n,1n]),fmul(cur,4n)))throw Error("selector conditional mean");let k=0;for(let v=1;v<4;v++)if(fless(Q[v].v,Q[k].v))k=v;sp[i]=k;cur=Q[k].v;stats.ceChecks++;}
 const T=Ls.map(L=>L.map(v=>dot(v,ep))),bits=T.flatMap((t,i)=>table[rc(t)][sp[i]]);if(T.reduce((s,t)=>mod(s+t[0]),0)!==0)throw Error("global residue relation");
 let syndrome=z(r);for(let j=0;j<full;j++)syndrome=add(syndrome,dv[j][bits[j]]);for(let j=0;j<ed;j++)syndrome=add(syndrome,dv[ext[j]][ep[j]]);if(syndrome.some(Boolean))throw Error("actual full compatibility");
 const phase=[1,...freeX.map(j=>bits[j])];if(ax.some((v,j)=>dot(v.map(mod),phase)!==bits[j])||extNames.some((a,j)=>dot(logical.get(a).map(mod),phase)!==ep[j]))throw Error("original actual backfill");
 const y=actual.map(v=>dot(v,phase)),risk=phys.filter(row=>row.some(j=>y[j]===2)||row.reduce((s,j)=>s+y[j],0)!==1).length;if(!feq(cur,[BigInt(risk),1n]))throw Error("final actual row risk");
 const x=y.map(v=>v===2?0:v);let w=x.reduce((s,v)=>s+v,0),drop=0;for(let j=0;j<N&&w>N/3;j++)if(x[j]){x[j]=0;w--;drop++;}const defect=phys.filter(row=>row.reduce((s,j)=>s+x[j],0)%2===0).length;if(w>N/3||defect>2*risk)throw Error("legal");
 const allzero=materials.map(v=>v[0]);if(allzero.some(v=>v!==0&&v!==1)||phys.some(row=>row.reduce((s,j)=>s+allzero[j],0)!==1))throw Error("actual known true");
 return {n,N,M,canonicalGF3Dim:d,scopes:U.length,groups:G.length,spaces:spaces.size,supportTests,syndromeRank:r,exteriorRank:ed,residueRankSum:initRankSum,initialDeficiency:initRankSum-initRank,parameterCount:String(3n**BigInt(ed)*4n**BigInt(n)),compatibleCount:String((2n**BigInt(6*n)+(n%2?-2n:2n)*2n**BigInt(3*n))/3n),aggregateActualGroupSupport:n,aggregateNaturalResidueRank:initRank,aggregateDegree4:true,rowGroups:R.length,stats,initial:cur0.map(String),afterExt:afterExt.map(String),mean:Number(cur0[0])/Number(cur0[1]),meanAfterExt:Number(afterExt[0])/Number(afterExt[1]),ep,sp,risk,W:w,D:defect,drop,originalRowsChecked:N,trueZeroRowsChecked:N};
}
return [run(4),run(8)];