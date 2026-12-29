// Same n4/n8 actual dense L controls, direct mean risk Fourier/Gauss heavy branching.
// Predeclared tau=1/25, eps=1/50; exact independent support sums and CE.
// Full ternary quadratic parameter chart; no raw/full phase scan.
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
 const m=n,d=3*n,q=d+1,unit=[1,...z(d)],zero=z(q),logical=new Map(),rows=[],extNames=[],res=[],rid=[],derived=[],controls=[],pads=256;
 const plus=(a,b)=>a.map((x,i)=>x+b[i]),minus=(a,b)=>a.map((x,i)=>x-b[i]),comp=a=>minus(unit,a),put=(t,v)=>{if(logical.has(t))throw Error("dup");logical.set(t,v);return t;};
 for(const [t,v]of [["F",unit],["a",zero],["b",zero],["c",zero],["Z",zero],["z",zero]])put(t,v);rows.push(["F","a","b"],["F","a","c"],["F","b","c"],["F","Z","z"]);
 for(let i=0;i<n;i++){const A=z(q),B=z(q);A[2*i+1]=1;B[2*i+2]=1;const a=put("A"+i,A),b=put("B"+i,B),c=put("C"+i,comp(plus(A,B)));extNames.push([a,b,c]);rows.push([a,b,c]);}
 function chain(terms,prefix,end){let prev="Z",s=zero;for(let i=0;i<terms.length;i++){const [t,sign]=terms[i],u=logical.get(t),ss=sign===1?plus(s,u):minus(s,u),next=i+1===terms.length?(end==="Z"?"Z":put(end,ss)):put(prefix+"S"+i,ss);if(next==="Z"&&ss.some(Boolean))throw Error("signed identity");const c=put(prefix+"C"+i,comp(plus(sign===1?s:ss,u)));if(sign===1)rows.push([prev,t,c],[next,c,"Z"]);else rows.push([next,t,c],[prev,c,"Z"]);s=ss;prev=next;}return s;}
 for(let j=0;j<n;j++){
  const terms=extNames.flatMap(([a,b],i)=>i===j?[[a,-1],[b,1]]:[[a,1],[b,-1]]),c=terms.reduce((s,[t,a])=>a===1?plus(s,logical.get(t)):minus(s,logical.get(t)),zero.slice());controls.push(terms);
  const P=z(q);P[2*n+j+1]=1;const Q=minus(P,c),R=comp(plus(P,Q)),p=put("P"+j,P),qq=put("Q"+j,Q),rr=put("R"+j,R);res.push([p,qq,rr]);rid.push(rows.length);rows.push([p,qq,rr]);
  chain([...terms.map(([t,s])=>[t,-s]),[p,1],[qq,-1]],"E"+j+"_","Z");
  const [a,b]=extNames[j],f="D"+j,v=chain([[p,1],[qq,1],[a,-1],[b,-1]],"J"+j+"_",f);derived.push(f);
  for(let k=0;k<pads;k++){const t=put("DP"+j+"_"+k,comp(v));rows.push([f,"Z",t]);}
 }
 const M=rows.length,phys=[],materials=[],clones=new Map([...logical.keys()].map(t=>[t,[]])),mat=v=>{materials.push(v);return materials.length-1;};
 for(const row of rows)for(let j=0;j<3;j++)phys.push(row.map(t=>{const v=mat(logical.get(t));clones.get(t).push(v);return v;}));
 for(const [t,C]of clones){const e=C.length/3,v=logical.get(t);for(let j=0;j<e;j++)for(let s=0;s<2;s++){const T=s?[C[3*j],C[3*((j+1)%e)+1],C[3*((j+1)%e)+2]]:C.slice(3*j,3*j+3),p=mat(zero),w=mat(comp(v));for(const c of T)phys.push([c,p,w]);}}
 const N=phys.length;if(M!==4+n*(4*n+14+pads)||N!==21*M||materials.length!==N||phys.some(r=>new Set(r).size!==3)||new Set(phys.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size!==N)throw Error("proper");
 const degree=z(N),owners=Array.from({length:N},()=>[]);for(let t=0;t<N;t++)for(const v of phys[t]){degree[v]++;owners[v].push(t);}if(degree.some(v=>v!==3))throw Error("cubic");
 const seen=new Set([0]),stack=[0];while(stack.length){const a=stack.pop();for(const v of phys[a])for(const t of owners[v])if(!seen.has(t)){seen.add(t);stack.push(t);}}if(seen.size!==N)throw Error("connected");
 for(const row of phys)for(let i=0;i<q;i++)if(row.reduce((s,v)=>s+materials[v][i],0)!==(i===0?1:0))throw Error("integer row identity");
 const Y=materials.map(v=>v.map(mod)),U=[...res,...extNames].map(t=>basis([unit,...t.slice(0,2).map(s=>logical.get(s).map(mod))]));
 if(basis(Y).length!==q||basis(U.flat()).length!==q)throw Error("span");
 const menuNames=[...res,...extNames],menus=U.map((V,j)=>all(V.length).filter(l=>dot(l,coords(unit,V))===1&&menuNames[j].map(t=>dot(l,coords(logical.get(t).map(mod),V))).every(x=>x<2)));
 if(menus.some(M=>M.length!==3))throw Error("onehot menu");
 const zv=menus.map((M,j)=>M.map(l=>mod(dot(l,coords(logical.get(menuNames[j][0]).map(mod),U[j]))-dot(l,coords(logical.get(menuNames[j][1]).map(mod),U[j])))));
 if(zv.some(a=>new Set(a).size!==3))throw Error("ternary local coordinate");
 const LJ=U.map(V=>{const B=[unit],L=[];for(const v of V)if(!inSpan(v,basis(B))){B.push(v);L.push(v);}return L;}),cols=LJ.flat(),offs=LJ.map((_,j)=>LJ.slice(0,j).reduce((s,L)=>s+L.length,0)),ker=nullspace(Array.from({length:q-1},(_,i)=>cols.map(v=>v[i+1])),cols.length),rhs=ker.map(a=>{const v=lin(cols,a);if(v.slice(1).some(Boolean))throw Error("K offset");return v[0];});
 const con=menus.map((M,j)=>M.map(l=>ker.map(a=>LJ[j].reduce((s,v,i)=>mod(s+a[offs[j]+i]*dot(l,coords(v,U[j]))),0)))),ref=con.map(M=>M[0]),target=ref.reduce((a,b)=>sub(a,b),rhs.slice()),dif=con.map((M,j)=>M.map(a=>sub(a,ref[j]))),DD=basis(dif.flat()),delta=DD.length;if(delta!==m||ker.length!==m)throw Error("syndrome rank");
 const goal=coords(target,DD),shift=dif.map(M=>M.map(a=>coords(a,DD)));let W=[],Rj=[];for(let j=0;j<U.length;j++){const a=basis(shift[j]);if(a.length===1&&new Set(shift[j].map(key)).size===3&&!inSpan(a[0],basis(W))){W.push(a[0]);Rj.push(j);}}
 if(W.length!==m||Rj.some((j,i)=>j!==i))throw Error("full reserve");
 const ext=U.map((_,j)=>j).filter(j=>!Rj.includes(j)),anchor=coords(goal,W),rcoords=shift.map(M=>M.map(v=>coords(v,W))),mOf=Rj.map((j,h)=>[0,1,2].map(x=>{const k=rcoords[j].findIndex(v=>v[h]===x&&v.every((a,g)=>g===h||a===0));if(k<0)throw Error("actual reserve bijection");return k;})),emap=ext.map(j=>[0,1,2].map(a=>zv[j].indexOf(a)));
 const DB=[unit],ownerIdx=[-1];for(let j=0;j<U.length;j++)for(const v of LJ[j])if(!inSpan(v,basis(DB))){DB.push(v);ownerIdx.push(j);}if(DB.length!==q)throw Error("B full span");
 const mon=[[],...Array.from({length:n},(_,i)=>[i]),...Array.from({length:n},(_,i)=>Array.from({length:n-i},(_,j)=>[i,i+j])).flat()],pos=new Map(mon.map((a,i)=>[a.join(","),i])),Fdim=mon.length,punit=[1,...z(Fdim-1)];
 const zpoly=Rj.map((j,h)=>{const a=z(Fdim);a[0]=anchor[h];for(let i=0;i<n;i++){const u=emap[i].map(m=>rcoords[ext[i]][m][h]),b=mod(u[1]-u[0]);if(mod(u[0]+2*b)!==u[2])throw Error("external syndrome not affine");a[0]=mod(a[0]-u[0]);a[i+1]=mod(-b);}return a;});
 function square(a){const b=z(Fdim);for(let i=0;i<=n;i++)if(a[i])for(let j=0;j<=n;j++)if(a[j]){const S=[...mon[i],...mon[j]].sort((a,b)=>a-b),p=pos.get(S.join(","));b[p]=mod(b[p]+a[i]*a[j]);}return b;}
 const zp2=zpoly.map(square),axis=[punit];
 function interp(f){const b=mod(f[2]-f[1]),c=mod(f[1]-f[0]-b);for(let t=0;t<3;t++)if(mod(f[0]+b*t+c*t*t)!==f[t])throw Error("interp");return [f[0],b,c];}
 for(let a=1;a<q;a++){const j=ownerIdx[a],V=U[j],M=menus[j].map(l=>dot(l,coords(DB[a],V)));if(j>=m){const i=j-m,v=z(Fdim),[c,b,cc]=interp(emap[i].map(m=>M[m]));v[0]=c;v[i+1]=b;v[pos.get(i+","+i)]=cc;axis.push(v);}
  else {const [c,b,cc]=interp(mOf[j].map(i=>M[i]));axis.push(add(scale(punit,c),add(scale(zpoly[j],b),scale(zp2[j],cc))));}}
 const coordinate=Array.from({length:q},(_,i)=>{const v=z(q);v[i]=1;return lin(axis,coords(v,DB));});
 // Independent actual backfill evaluations on a determining degree-two ternary probe set.
 const probes=[z(n)];for(let i=0;i<n;i++)for(let a=1;a<=2;a++){const t=z(n);t[i]=a;probes.push(t);}for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const t=z(n);t[i]=t[j]=1;probes.push(t);}
 if(probes.length!==Fdim)throw Error("probe size");let probeChecks=0;
 for(const z0 of probes){const extm=emap.map((v,i)=>v[z0[i]]),rv=ext.reduce((a,j,i)=>sub(a,rcoords[j][extm[i]]),anchor.slice()),chosen=z(U.length);for(let i=0;i<n;i++)chosen[ext[i]]=extm[i];for(let j=0;j<m;j++)chosen[Rj[j]]=mOf[j][rv[j]];
  const V=z(q);V[0]=1;for(let i=1;i<q;i++){const j=ownerIdx[i];V[i]=dot(menus[j][chosen[j]],coords(DB[i],U[j]));}for(let j=0;j<U.length;j++)for(let i=0;i<U[j].length;i++)if(dot(V,coords(U[j][i],DB))!==menus[j][chosen[j]][i])throw Error("probe global compatibility");
  const raw=Array.from({length:q},(_,i)=>{const a=z(q);a[i]=1;return dot(V,coords(a,DB));}),phi=mon.map(S=>S.reduce((a,i)=>mod(a*z0[i]),1));
  for(let i=0;i<q;i++){if(raw[i]!==dot(coordinate[i],phi))throw Error("probe coefficient response");probeChecks++;}
  const L0=mod(z0.reduce((a,b)=>a+b,0));for(let i=0;i<n;i++){const [p,qq]=res[i].map(t=>dot(logical.get(t).map(mod),raw));if(mod(p-qq)!==mod(L0+z0[i])||dot(logical.get(derived[i]).map(mod),raw)!==mod((L0+z0[i])**2-z0[i]**2))throw Error("probe source control");}
 }
 const forms=[],FM=new Map(),mid=Y.map(v=>{const k=key(v);if(!FM.has(k)){FM.set(k,forms.length);forms.push({v,f:lin(coordinate,v)});}return FM.get(k);}),Rmap=new Map();
 for(const row of phys){const a=row.map(i=>mid[i]).sort((a,b)=>a-b),k=key(a);if(!Rmap.has(k))Rmap.set(k,{a,w:0});Rmap.get(k).w++;}
 const groups=[...Rmap.values()];
 for(const {a}of groups)if(key(a.reduce((v,j)=>add(v,forms[j].f),z(Fdim)))!==key(punit))throw Error("actual polynomial row identity");
 // Convert exact reduced ternary quadratic to symmetric matrix H, lin, constant.
 function quad(f){const H=Array.from({length:n},()=>z(n));for(let i=0;i<n;i++)for(let j=i;j<n;j++){const a=f[pos.get(i+","+j)];H[i][j]=H[j][i]=i===j?a:mod(2*a);}return {c:f[0],l:f.slice(1,n+1),H};}
 function qeval(Q,x){return mod(Q.c+dot(Q.l,x)+Q.H.reduce((s,row,i)=>s+x[i]*dot(row,x),0));}
 const QQ=forms.map(R=>quad(R.f));let classTests=0,lowRankIndependentChecks=0;
 function classify(Q){const B=basis(Q.H),r=B.length,SS=basis([...B,Q.l]);let ok=false;if(r===0)ok=!Q.l.some(Boolean)&&Q.c<2;else if(r===1&&inSpan(Q.l,B)){const x=z(Q.l.length);x[pivot(B[0])]=1;ok=[0,1,2].every(c=>qeval(Q,scale(x,c))<2);}
  classTests++;
  if(SS.length<=3){const piv=SS.map(pivot); // row-basis pivot coordinates give surjective evaluation on support.
   let allbin=true;for(const a of all(SS.length)){const x=z(Q.l.length);piv.forEach((p,i)=>x[p]=a[i]);if(qeval(Q,x)===2)allbin=false;}if(allbin!==ok)throw Error("independent support binary class");lowRankIndependentChecks++;}
  return {ok,r,S:SS};}
 let classSmall=0;for(const a of all(6)){const [c,l0,l1,h00,h01,h11]=a,Q={c,l:[l0,l1],H:[[h00,h01],[h01,h11]]};const ok=all(2).every(x=>qeval(Q,x)<2);if(classify(Q).ok!==ok)throw Error('small complete quadratic classification');classSmall++;}
 function restrictQ(Q,L,c){const p=pivot(L),j=Q.l.length-1,base=z(Q.l.length);base[p]=mod(c*L[p]);const K=[];for(let i=0;i<Q.l.length;i++)if(i!==p){const v=z(Q.l.length);v[i]=1;v[p]=mod(-L[i]*L[p]);K.push(v);}
  const hb=Q.H.map(row=>dot(row,base)),H=K.map(a=>K.map(b=>dot(a,Q.H.map(row=>dot(row,b))))),l=K.map(a=>dot(a,add(Q.l,scale(hb,2))));return {c:qeval(Q,base),l,H};}
 // Exact Eisenstein integer arithmetic for GF3 quadratic character sums.
 const eadd=(a,b)=>[a[0]+b[0],a[1]+b[1]],emul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]-a[1]*b[1]],escale=(a,c)=>a.map(x=>x*c),omega=[[1n,0n],[0n,1n],[-1n,-1n]],same=(a,b)=>a.every((x,i)=>x===b[i]);
 function combo(A,B,a,b){return {c:mod(a*A.c+b*B.c),l:add(scale(A.l,a),scale(B.l,b)),H:A.H.map((r,i)=>add(scale(r,a),scale(B.H[i],b)))};}
 function gauss(Q){let c=Q.c,l=Q.l.slice(),H=Q.H.map(a=>a.slice()),factor=[1n,0n];while(l.length){let p=H.findIndex((r,i)=>r[i]!==0);if(p<0){let a=-1,b=-1;for(let i=0;i<H.length&&a<0;i++)for(let j=i+1;j<H.length;j++)if(H[i][j]){a=i;b=j;break;}
  if(a<0){if(l.some(Boolean))return [0n,0n];return escale(emul(factor,omega[c]),3n**BigInt(l.length));}
  // Congruence with column a=e_a+e_b yields nonzero diagonal.
  const K=Array.from({length:l.length},(_,i)=>{const v=z(l.length);v[i]=1;if(i===a)v[b]=1;return v;});H=K.map(x=>K.map(y=>dot(x,H.map(r=>dot(r,y)))));l=K.map(x=>dot(x,l));p=a;}
  const A=H[p][p],lp=l[p],I=l.map((_,i)=>i).filter(i=>i!==p),h=I.map(i=>H[p][i]),inv=A,old=H;
  factor=emul(factor,A===1?[1n,2n]:[-1n,-2n]);c=mod(c-inv*lp*lp);l=I.map((i,j)=>mod(l[i]-inv*lp*h[j]));H=I.map((i,j)=>I.map((k,v)=>mod(old[i][k]-inv*h[j]*h[v])));
 }return emul(factor,omega[c]);}
 let gaussChecks=0,rowChecks=0,meanCalls=0,gaussCalls=0,maxIndependentSupport=0;
 function independentChar(Q){const S=basis([...Q.H,Q.l]);if(S.length>4)return null;const piv=S.map(pivot);let a=[0n,0n];for(const t of all(S.length)){const x=z(Q.l.length);piv.forEach((p,i)=>x[p]=t[i]);a=eadd(a,omega[qeval(Q,x)]);}maxIndependentSupport=Math.max(maxIndependentSupport,S.length);return escale(a,3n**BigInt(Q.l.length-S.length));}
 function keyQ(Q){return Q.c+"|"+key(Q.l)+"|"+Q.H.map(key).join(",");}
 const fcoef=Array.from({length:3},(_,a)=>Array.from({length:3},(_,b)=>eadd([1n,0n],eadd(omega[mod(-a)],omega[mod(-b)]))));
 function mean(A){meanCalls++;const dim=A[0].l.length,den=3n**BigInt(dim),cache=new Map(),rowRisk=new Map();let N=0n;
  function G(Q){const k=keyQ(Q);if(!cache.has(k)){const s=gauss(Q),v=independentChar(Q);if(v){if(!same(v,s))throw Error("independent Gauss exact check");gaussChecks++;}cache.set(k,s);gaussCalls++;}return cache.get(k);}
  for(const {a,w}of groups){const H=A[a[0]],J=A[a[1]];let s=[0n,0n];for(let i=0;i<3;i++)for(let j=0;j<3;j++)s=eadd(s,emul(fcoef[i][j],G(combo(H,J,i,j))));
   if(s[1]!==0n||s[0]%9n)throw Error("row Fourier integral");const bad=den-s[0]/9n;if(bad<0n||bad>den)throw Error("row Fourier count");
   const S=basis([...H.H,H.l,...J.H,J.l]);if(S.length<=4){const piv=S.map(pivot);let count=0n;for(const t of all(S.length)){const x=z(dim);piv.forEach((p,i)=>x[p]=t[i]);const a=qeval(H,x),b=qeval(J,x);if(!(a===0&&b===0||a===1&&b===0||a===0&&b===1))count++;}if(count*3n**BigInt(dim-S.length)!==bad)throw Error("independent actual row count");rowChecks++;maxIndependentSupport=Math.max(maxIndependentSupport,S.length);}
   N+=BigInt(w)*bad;
  }return {N,den};}
 function print(a){return [String(a.N),String(a.den)]}
 const tauDen=25n,epsDen=50n; // tau=1/25, eps=1/50, stop threshold3/50 of N
 function accept(a){return a.N*50n<=3n*BigInt(N)*a.den;}
 const root=mean(QQ),L=Array(n).fill(1),cmp=mean(QQ.map(Q=>restrictQ(Q,L,0)));if(accept(root)||cmp.N*tauDen>BigInt(N)*cmp.den)throw Error("predeclared mean comparator threshold");
 const score=new Map(),rCut=2+2*Math.ceil(Math.log(32*Number(epsDen))/Math.log(3));let supportMax=0,scoredTerms=0,tooHigh=0;
 for(const g of groups){for(let a=0;a<3;a++)for(let b=0;b<3;b++){if(!a&&!b)continue;const Q=combo(QQ[g.a[0]],QQ[g.a[1]],a,b),S=basis([...Q.H,Q.l]);if(basis(Q.H).length>rCut||!S.length){tooHigh++;continue;}supportMax=Math.max(supportMax,S.length);if(S.length>rCut+1)throw Error("support rank");scoredTerms++;for(const z0 of all(S.length).filter(v=>pivot(v)>=0&&v[pivot(v)]===1)){const w=lin(S,z0),p=pivot(w),v=key(w[p]===2?scale(w,2):w);score.set(v,(score.get(v)??0)+g.w);}}}
 // k=1 => L_b=1, heavy threshold epsilon*N/(2)=N/100.
 const heavy=[...score].filter(([v,s])=>BigInt(s)*100n>=BigInt(N)).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));
 if(!heavy.some(([v])=>v===key(L)))throw Error("mean comparator heavy");
 const coordMeans=[];for(let i=0;i<n;i++){const L=z(n);L[i]=1;for(let c=0;c<3;c++)coordMeans.push(mean(QQ.map(Q=>restrictQ(Q,L,c))));}
 if(coordMeans.some(accept))throw Error("coordinate threshold not strict");const minCoord=coordMeans.reduce((a,b)=>a.N*b.den<=b.N*a.den?a:b);
 let accepted=null,trials=0;outer:for(const [v]of heavy)for(let c=0;c<3;c++){const L=v.split("").map(Number),child=QQ.map(Q=>restrictQ(Q,L,c)),mu=mean(child);trials++;if(accept(mu)){accepted={L,c,mu,child};break outer;}}
 if(!accepted)throw Error("heavy search failure");
 // Deterministic exact conditional expectation on accepted affine subspace.
 const p=pivot(accepted.L),zbase=z(n);zbase[p]=mod(accepted.c*accepted.L[p]);const K=[];for(let j=0;j<n;j++)if(j!==p){const a=z(n);a[j]=1;a[p]=mod(-accepted.L[j]*accepted.L[p]);K.push(a);}
 let current=accepted.child,Mcur=accepted.mu,base=zbase.slice(),steps=[];
 while(K.length){const L=z(K.length);L[0]=1;const children=[0,1,2].map(c=>{const Q=current.map(a=>restrictQ(a,L,c));return {c,Q,mu:mean(Q)}});
  if(children.reduce((a,b)=>a+b.mu.N,0n)!==Mcur.N||children.some(b=>b.mu.den*3n!==Mcur.den))throw Error("exact Gauss CE partition");
  const best=children.reduce((a,b)=>a.mu.N<=b.mu.N?a:b);if(best.mu.N*3n>Mcur.N)throw Error("Gauss CE nonincrease");steps.push(print(best.mu));base=add(base,scale(K.shift(),best.c));current=best.Q;Mcur=best.mu;
 }
 if(Mcur.den!==1n||dot(accepted.L,base)!==accepted.c)throw Error("actual affine CE pin");
 const extm=emap.map((v,i)=>v[base[i]]),rv=ext.reduce((a,j,i)=>sub(a,rcoords[j][extm[i]]),anchor.slice()),chosenModes=z(U.length);for(let i=0;i<n;i++)chosenModes[ext[i]]=extm[i];for(let j=0;j<m;j++)chosenModes[Rj[j]]=mOf[j][rv[j]];
 const V=z(q);V[0]=1;for(let i=1;i<q;i++){const j=ownerIdx[i];V[i]=dot(menus[j][chosenModes[j]],coords(DB[i],U[j]));}for(let j=0;j<U.length;j++)for(let i=0;i<U[j].length;i++)if(dot(V,coords(U[j][i],DB))!==menus[j][chosenModes[j]][i])throw Error("compatible final");
 const raw=Array.from({length:q},(_,i)=>{const a=z(q);a[i]=1;return dot(V,coords(a,DB));}),y=Y.map(v=>dot(v,raw));if(y.some((a,i)=>a!==qeval(QQ[mid[i]],base)))throw Error("actual polynomial final");
 const Rbad=phys.filter(r=>r.some(i=>y[i]===2)||r.reduce((s,i)=>s+y[i],0)!==1).length;if(BigInt(Rbad)!==Mcur.N)throw Error("exact physical risk");
 const x=y.map(v=>v===2?0:v);let Wphys=x.reduce((s,v)=>s+v,0),drop=0;for(let i=0;i<N&&Wphys>N/3;i++)if(x[i]){x[i]=0;Wphys--;drop++;}const defect=phys.filter(r=>r.reduce((s,i)=>s+x[i],0)%2===0).length;if(defect>2*Rbad||Wphys>N/3)throw Error("physical legal");
 // Universal-unsafe comparator count for honest contrast.
 const old=QQ.map(a=>classify(restrictQ(a,L,0))),Pstar=groups.reduce((s,g)=>s+g.w*Number(g.a.some(i=>!old[i].ok)),0);
 return {n,N,M,pads,canonicalGF3Dim:d,syndromeRank:delta,reserve:Rj.length,remaining:0,fullSupport:String(3n**BigInt(n)),rootMeanNumeratorDenominator:print(root),rootMean:Number(root.N)/Number(root.den),comparatorMeanNumeratorDenominator:print(cmp),comparatorMean:Number(cmp.N)/Number(cmp.den),comparatorUniversalUnsafe:Pstar,tau:"1/25",epsilon:"1/50",thresholdMean:"3N/50",rankCutoff:rCut,scoreSupportMax:supportMax,scoredTerms,tooHigh,scoredLines:score.size,heavyCount:heavy.length,largestHeavy:heavy.slice(0,3),chosenLine:accepted.L,chosenValue:accepted.c,branchTrials:trials,chosenMeanNumeratorDenominator:print(accepted.mu),minCoordinateMeanNumeratorDenominator:print(minCoord),minCoordinateMean:Number(minCoord.N)/Number(minCoord.den),coordinateChecks:coordMeans.length,meanCalls,gaussCalls,gaussChecks,rowChecks,maxIndependentSupport,CEsteps:steps,actualExterior:base,actualR:Rbad,W:Wphys,D:defect,drop,actualRowsChecked:N};
}
return [run(4),run(8)];