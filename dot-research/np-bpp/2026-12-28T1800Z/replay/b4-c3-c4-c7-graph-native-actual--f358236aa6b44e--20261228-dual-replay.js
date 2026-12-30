// Separate analytically predeclared dual-sign quartic strict control, k4,pads640 per sign.
// Exact physical pad incidence lower and upper, tau=.03, epsilon=.005.
// Nested Gauss heavy affine pin vs every coordinate pin, no raw.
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

function run(k){
 const n=k+2,m=2*k,d=2*n+m,q=d+1,unit=[1,...z(d)],zero=z(q),logical=new Map(),rows=[],extNames=[],res=[],derived=[],controls=[],pads=640,padTracks=[];
 const plus=(a,b)=>a.map((x,i)=>x+b[i]),minus=(a,b)=>a.map((x,i)=>x-b[i]),comp=a=>minus(unit,a),put=(t,v)=>{if(logical.has(t))throw Error("dup");logical.set(t,v);return t;};
 for(const [t,v]of [["F",unit],["a",zero],["b",zero],["c",zero],["Z",zero],["z",zero]])put(t,v);rows.push(["F","a","b"],["F","a","c"],["F","b","c"],["F","Z","z"]);
 for(let i=0;i<n;i++){const A=z(q),B=z(q);A[2*i+1]=1;B[2*i+2]=1;const a=put("A"+i,A),b=put("B"+i,B),c=put("C"+i,comp(plus(A,B)));extNames.push([a,b,c]);rows.push([a,b,c]);}
 function chain(terms,prefix,end){let prev="Z",s=zero;for(let i=0;i<terms.length;i++){const [t,sign]=terms[i],u=logical.get(t),ss=sign===1?plus(s,u):minus(s,u),next=i+1===terms.length?(end==="Z"?"Z":put(end,ss)):put(prefix+"S"+i,ss);if(next==="Z"&&ss.some(Boolean))throw Error("signed identity");const c=put(prefix+"C"+i,comp(plus(sign===1?s:ss,u)));if(sign===1)rows.push([prev,t,c],[next,c,"Z"]);else rows.push([next,t,c],[prev,c,"Z"]);s=ss;prev=next;}return s;}
 for(let j=0;j<m;j++){const b=j%2,x=2+Math.floor(j/2),terms=[...extNames[b].slice(0,2),...extNames[x].slice(0,2)].map(t=>[t,1]),c=terms.reduce((s,[t,a])=>plus(s,logical.get(t)),zero.slice());controls.push([b,x]);
  const P=z(q);P[2*n+j+1]=1;const Q=minus(P,c),R=comp(plus(P,Q)),p=put("P"+j,P),qq=put("Q"+j,Q),rr=put("R"+j,R);res.push([p,qq,rr]);rows.push([p,qq,rr]);chain([...terms.map(([t,s])=>[t,-s]),[p,1],[qq,-1]],"E"+j+"_","Z");
 }
 for(let i=0;i<k;i++){const [p,q]=res[2*i],[r,s]=res[2*i+1],f="D"+i,v=chain([[p,1],[q,1],[r,-1],[s,-1]],"J"+i+"_",f);derived.push(f);const g="G"+i,w=chain([[f,-1]],"NEG"+i+"_",g);derived.push(g);for(const [tag,a]of [[f,v],[g,w]])for(let j=0;j<pads;j++){const t=put(tag+"PAD"+j,comp(a));padTracks.push({row:rows.length,tag});rows.push([tag,"Z",t]);}}
 const M=rows.length,phys=[],materials=[],clones=new Map([...logical.keys()].map(t=>[t,[]])),mat=v=>{materials.push(v);return materials.length-1;};
 for(const row of rows)for(let j=0;j<3;j++)phys.push(row.map(t=>{const v=mat(logical.get(t));clones.get(t).push(v);return v;}));
 for(const [t,C]of clones){const e=C.length/3,v=logical.get(t);for(let j=0;j<e;j++)for(let s=0;s<2;s++){const T=s?[C[3*j],C[3*((j+1)%e)+1],C[3*((j+1)%e)+2]]:C.slice(3*j,3*j+3),p=mat(zero),w=mat(comp(v));for(const c of T)phys.push([c,p,w]);}}
 const N=phys.length;if(M!==6+k*(37+2*pads)||N!==21*M||materials.length!==N||phys.some(r=>new Set(r).size!==3)||new Set(phys.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size!==N)throw Error("proper");
 const degree=z(N),owners=Array.from({length:N},()=>[]);for(let t=0;t<N;t++)for(const v of phys[t]){degree[v]++;owners[v].push(t);}if(degree.some(v=>v!==3))throw Error("cubic");
 const seen=new Set([0]),stack=[0];while(stack.length){const a=stack.pop();for(const v of phys[a])for(const t of owners[v])if(!seen.has(t)){seen.add(t);stack.push(t);}}if(seen.size!==N)throw Error("connected");
 for(const row of phys)for(let i=0;i<q;i++)if(row.reduce((s,v)=>s+materials[v][i],0)!==(i===0?1:0))throw Error("integer row identity");
 const padAll=new Set(),padBad=new Set();let padTriplesChecked=0;
 for(const {row,tag}of padTracks){const v=logical.get(tag).map(mod),target=key([key(v),key(z(q)),key(sub(unit,v))].sort()),allRows=new Set(),badRows=new Set();
  for(let t=3*row;t<3*row+3;t++){allRows.add(t);badRows.add(t);for(let i=0;i<3;i++){const c=phys[t][i];for(const owner of owners[c])if(owner!==t){allRows.add(owner);if(i!==1)badRows.add(owner);}}}
  if(allRows.size!==21||badRows.size!==15)throw Error("actual pad incidence counts");for(const t of allRows){if(padAll.has(t))throw Error("pad physical overlap");padAll.add(t);}for(const t of badRows){if(padBad.has(t))throw Error("bad pad overlap");padBad.add(t);if(key(phys[t].map(i=>key(materials[i].map(mod))).sort())!==target)throw Error("actual pad bad response triple");padTriplesChecked++;}
 }
 if(padAll.size!==21*2*k*pads||padBad.size!==15*2*k*pads)throw Error("pad totals");
 const sourceUpper=N-padAll.size,coordLowerNum=15*k*pads,coordLowerDen=9;
 if(100*sourceUpper>3*N||200*coordLowerNum<=7*N*coordLowerDen)throw Error("predeclared analytic strict thresholds");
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
 function interp(f){const b=mod(f[2]-f[1]),c=mod(f[1]-f[0]-b);for(let t=0;t<3;t++)if(mod(f[0]+b*t+c*t*t)!==f[t])throw Error("interp");return [f[0],b,c];}
 let nonlinearControls=0;
 const zpoly=Rj.map((j,h)=>{const a=z(Fdim);a[0]=anchor[h];for(let i=0;i<n;i++){const u=emap[i].map(m=>rcoords[ext[i]][m][h]),[c,b,v]=interp(u);a[0]=mod(a[0]-c);a[i+1]=mod(-b);a[pos.get(i+","+i)]=mod(-v);}if(a.slice(n+1).some(Boolean))nonlinearControls++;return a;});
 if(nonlinearControls!==m)throw Error("strict nonlinear control");
 // Exact outer-square representation q0(t)+sum_j w_j u_j(t)^2, each u_j quadratic.
 const clean=(f,w)=>({f,w}),zeroRep=()=>clean(z(Fdim),z(m)),srep=(a,c)=>clean(scale(a.f,c),scale(a.w,c)),arep=(a,b)=>clean(add(a.f,b.f),add(a.w,b.w));
 const axis=[clean(punit,z(m))];
 for(let a=1;a<q;a++){const j=ownerIdx[a],V=U[j],M=menus[j].map(l=>dot(l,coords(DB[a],V)));if(j>=m){const i=j-m,v=z(Fdim),[c,b,cc]=interp(emap[i].map(m=>M[m]));v[0]=c;v[i+1]=b;v[pos.get(i+","+i)]=cc;axis.push(clean(v,z(m)));}
  else {const [c,b,cc]=interp(mOf[j].map(i=>M[i])),w=z(m);w[j]=cc;axis.push(clean(add(scale(punit,c),scale(zpoly[j],b)),w));}}
 const toRep=(A,B)=>A.reduce((s,v,i)=>arep(s,srep(v,B[i])),zeroRep()),coordinate=Array.from({length:q},(_,i)=>{const v=z(q);v[i]=1;return toRep(axis,coords(v,DB));});
 function monval(S,t){return S.reduce((s,i)=>mod(s*t[i]),1);}
 function evalPoly(f,t){return dot(f,mon.map(S=>monval(S,t)));}
 function evalRep(a,t){return mod(evalPoly(a.f,t)+a.w.reduce((s,v,j)=>s+v*evalPoly(zpoly[j],t)**2,0));}
 const forms=[],FM=new Map(),mid=Y.map(v=>{const k=key(v);if(!FM.has(k)){FM.set(k,forms.length);forms.push({v,a:toRep(coordinate,v)});}return FM.get(k);}),Rmap=new Map();
 for(const row of phys){const a=row.map(i=>mid[i]).sort((a,b)=>a-b),k=key(a);if(!Rmap.has(k))Rmap.set(k,{a,w:0});Rmap.get(k).w++;}
 const groups=[...Rmap.values()];
 for(const {a}of groups){const b=a.reduce((s,j)=>arep(s,forms[j].a),zeroRep());if(key(b.f)!==key(punit)||b.w.some(Boolean))throw Error("exact response row identity");}
 // Independent same actual source original-chart evaluations on each form's ≤3 relevant exteriors.
 let localChecks=0,maxSourceSupport=0;
 for(const {v,a}of forms){const S=new Set();for(let i=0;i<n;i++)if(v[2*i+1]||v[2*i+2])S.add(i);for(let j=0;j<m;j++)if(v[2*n+j+1])for(const i of controls[j])S.add(i);const J=[...S];if(J.length>3)throw Error("strict source support");maxSourceSupport=Math.max(maxSourceSupport,J.length);
  for(const b of all(J.length)){const t=z(n);J.forEach((i,j)=>t[i]=b[j]);const raw=z(q);raw[0]=1;for(let i=0;i<n;i++){raw[2*i+1]=Number(t[i]===1);raw[2*i+2]=Number(t[i]===2);}for(let j=0;j<m;j++){const [a,b]=controls[j],s=mod(t[a]**2+t[b]**2);raw[2*n+j+1]=Number(s===1);}if(evalRep(a,t)!==dot(v,raw))throw Error("independent quartic response");localChecks++;}
 }
 // Exact polynomial expansion of each derived f_i, verify genuinely degree four.
 function expand(a){const P=new Map(),put=(S,c)=>{const cnt=z(n);S.forEach(i=>cnt[i]++);const T=[];for(let i=0;i<n;i++){let c=cnt[i];while(c>=3)c-=2;for(let j=0;j<c;j++)T.push(i);}const k=T.join(","),u=mod((P.get(k)??0)+c);if(u)P.set(k,u);else P.delete(k);};for(let j=0;j<Fdim;j++)if(a.f[j])put(mon[j],a.f[j]);for(let k=0;k<m;k++)if(a.w[k])for(let i=0;i<Fdim;i++)if(zpoly[k][i])for(let j=0;j<Fdim;j++)if(zpoly[k][j])put([...mon[i],...mon[j]],a.w[k]*zpoly[k][i]*zpoly[k][j]);return P;}
 let strictQuartic=0;for(let i=0;i<derived.length;i++){const v=logical.get(derived[i]).map(mod),p=expand(toRep(coordinate,v));if([...p.keys()].some(s=>s.split(",").length===4))strictQuartic++;else throw Error("no genuine quartic");}
 // Convert degree2 polynomial to symmetric quadratic model.
 function quad(f){const H=Array.from({length:n},()=>z(n));for(let i=0;i<n;i++)for(let j=i;j<n;j++){const a=f[pos.get(i+","+j)];H[i][j]=H[j][i]=i===j?a:mod(2*a);}return {c:f[0],l:f.slice(1,n+1),H};}
 function qeval(Q,x){return mod(Q.c+dot(Q.l,x)+Q.H.reduce((s,row,i)=>s+x[i]*dot(row,x),0));}
 function restrictQ(Q,L,c){const p=pivot(L),base=z(Q.l.length);base[p]=mod(c*L[p]);const K=[];for(let i=0;i<Q.l.length;i++)if(i!==p){const v=z(Q.l.length);v[i]=1;v[p]=mod(-L[i]*L[p]);K.push(v);}
  const hb=Q.H.map(row=>dot(row,base)),H=K.map(a=>K.map(b=>dot(a,Q.H.map(row=>dot(row,b))))),l=K.map(a=>dot(a,add(Q.l,scale(hb,2))));return {c:qeval(Q,base),l,H};}
 const Froot=forms.map(R=>({Q:quad(R.a.f),w:R.a.w})),Uroot=zpoly.map(quad);
 const eadd=(a,b)=>[a[0]+b[0],a[1]+b[1]],emul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]-a[1]*b[1]],escale=(a,c)=>a.map(x=>x*c),omega=[[1n,0n],[0n,1n],[-1n,-1n]],same=(a,b)=>a.every((x,i)=>x===b[i]);
 function combo(A,B,a,b){return {c:mod(a*A.c+b*B.c),l:add(scale(A.l,a),scale(B.l,b)),H:A.H.map((r,i)=>add(scale(r,a),scale(B.H[i],b)))};}
 function gauss(Q){let c=Q.c,l=Q.l.slice(),H=Q.H.map(a=>a.slice()),factor=[1n,0n];while(l.length){let p=H.findIndex((r,i)=>r[i]!==0);if(p<0){let a=-1,b=-1;for(let i=0;i<H.length&&a<0;i++)for(let j=i+1;j<H.length;j++)if(H[i][j]){a=i;b=j;break;}
  if(a<0){if(l.some(Boolean))return [0n,0n];return escale(emul(factor,omega[c]),3n**BigInt(l.length));}
  // Congruence with column a=e_a+e_b yields nonzero diagonal.
  const K=Array.from({length:l.length},(_,i)=>{const v=z(l.length);v[i]=1;if(i===a)v[b]=1;return v;});H=K.map(x=>K.map(y=>dot(x,H.map(r=>dot(r,y)))));l=K.map(x=>dot(x,l));p=a;}
  const A=H[p][p],lp=l[p],I=l.map((_,i)=>i).filter(i=>i!==p),h=I.map(i=>H[p][i]),inv=A,old=H;
  factor=emul(factor,A===1?[1n,2n]:[-1n,-2n]);c=mod(c-inv*lp*lp);l=I.map((i,j)=>mod(l[i]-inv*lp*h[j]));H=I.map((i,j)=>I.map((k,v)=>mod(old[i][k]-inv*h[j]*h[v])));
 }return emul(factor,omega[c]);}
 let gaussChecks=0,outerChecks=0,rowChecks=0,meanCalls=0,gaussCalls=0,outerCalls=0,maxIndependentSupport=0,maxOuterTerms=0;
 function independentChar(Q){const S=basis([...Q.H,Q.l]);if(S.length>4)return null;const piv=S.map(pivot);let a=[0n,0n];for(const t of all(S.length)){const x=z(Q.l.length);piv.forEach((p,i)=>x[p]=t[i]);a=eadd(a,omega[qeval(Q,x)]);}maxIndependentSupport=Math.max(maxIndependentSupport,S.length);return escale(a,3n**BigInt(Q.l.length-S.length));}
 function keyQ(Q){return Q.c+"|"+key(Q.l)+"|"+Q.H.map(key).join(",");}
 function combine(A,B,a,b){return {Q:combo(A.Q,B.Q,a,b),w:add(scale(A.w,a),scale(B.w,b))};}
 // exact Fourier numerator for u -> omega^{c*u^2}; coefficients /3
 const beta=Array.from({length:3},(_,c)=>Array.from({length:3},(_,a)=>[0,1,2].reduce((s,u)=>eadd(s,omega[mod(c*u*u-a*u)]),[0n,0n])));
 const fcoef=Array.from({length:3},(_,a)=>Array.from({length:3},(_,b)=>eadd([1n,0n],eadd(omega[mod(-a)],omega[mod(-b)]))));
 function evaluate(R,U,x){return mod(qeval(R.Q,x)+R.w.reduce((s,v,i)=>s+v*qeval(U[i],x)**2,0));}
 function outerSupport(R,U){return basis([...R.Q.H,R.Q.l,...R.w.flatMap((v,i)=>v?[...U[i].H,U[i].l]:[])]);}
 function terms(R,U,fn){const I=R.w.flatMap((v,i)=>v?[i]:[]);maxOuterTerms=Math.max(maxOuterTerms,I.length);for(const a of all(I.length)){let Q=R.Q,c=[1n,0n];for(let j=0;j<I.length;j++){const i=I[j];Q=combo(Q,U[i],1,a[j]);c=emul(c,beta[R.w[i]][a[j]]);}fn(Q,c);}return I.length;}
 function mean(A,U){meanCalls++;const dim=A[0].Q.l.length,den=3n**BigInt(dim),cache=new Map(),outerCache=new Map();let N=0n;
  function G(Q){const k=keyQ(Q);if(!cache.has(k)){const s=gauss(Q),v=independentChar(Q);if(v){if(!same(v,s))throw Error("independent Gauss");gaussChecks++;}cache.set(k,s);gaussCalls++;}return cache.get(k);}
  function O(R){const k=keyQ(R.Q)+"|"+key(R.w);if(!outerCache.has(k)){let a=[0n,0n];const r=terms(R,U,(Q,c)=>{a=eadd(a,emul(c,G(Q)));}),den=3n**BigInt(r);if(a.some(v=>v%den))throw Error("outer divisibility");a=a.map(v=>v/den);const S=outerSupport(R,U);if(S.length<=4){const piv=S.map(pivot);let b=[0n,0n];for(const t of all(S.length)){const x=z(dim);piv.forEach((p,i)=>x[p]=t[i]);b=eadd(b,omega[evaluate(R,U,x)]);}b=escale(b,3n**BigInt(dim-S.length));if(!same(a,b))throw Error("independent outer character");outerChecks++;maxIndependentSupport=Math.max(maxIndependentSupport,S.length);}outerCache.set(k,a);outerCalls++;}return outerCache.get(k);}
  for(const {a,w}of groups){const H=A[a[0]],J=A[a[1]];let s=[0n,0n];for(let i=0;i<3;i++)for(let j=0;j<3;j++)s=eadd(s,emul(fcoef[i][j],O(combine(H,J,i,j))));if(s[1]!==0n||s[0]%9n)throw Error("row Fourier integral");const bad=den-s[0]/9n;if(bad<0n||bad>den)throw Error("row count");
   const S=basis([...outerSupport(H,U),...outerSupport(J,U)]);if(S.length<=4){const piv=S.map(pivot);let count=0n;for(const t of all(S.length)){const x=z(dim);piv.forEach((p,i)=>x[p]=t[i]);const a=evaluate(H,U,x),b=evaluate(J,U,x);if(!(a===0&&b===0||a===1&&b===0||a===0&&b===1))count++;}if(count*3n**BigInt(dim-S.length)!==bad)throw Error("independent actual row count");rowChecks++;maxIndependentSupport=Math.max(maxIndependentSupport,S.length);}N+=BigInt(w)*bad;
  }return {N,den};}
 function subChart(F,U,L,c){return {F:F.map(a=>({Q:restrictQ(a.Q,L,c),w:a.w})),U:U.map(a=>restrictQ(a,L,c))};}
 function mc(C){return mean(C.F,C.U);}
 function print(a){return [String(a.N),String(a.den)]}
 const tauDen=100n,epsDen=200n;function accept(a){return a.N*200n<=7n*BigInt(N)*a.den;}
 const root=mean(Froot,Uroot),L=z(n);L[0]=1;L[1]=2;const cmp=mc(subChart(Froot,Uroot,L,0));if(accept(root)||cmp.N*tauDen>3n*BigInt(N)*cmp.den)throw Error("predeclared mean comparator threshold");
 let rBound=0;for(const g of groups)for(let a=0;a<3;a++)for(let b=0;b<3;b++)if(a||b)rBound=Math.max(rBound,combine(Froot[g.a[0]],Froot[g.a[1]],a,b).w.filter(Boolean).length);
 if(rBound>2)throw Error("strict outer rank/resource");const rCut=2+2*Math.ceil(Math.log(32*Number(epsDen)*3**rBound)/Math.log(3)),score=new Map();let supportMax=0,scoredTerms=0,skippedTerms=0;
 for(const g of groups)for(let a=0;a<3;a++)for(let b=0;b<3;b++)if(a||b){const R=combine(Froot[g.a[0]],Froot[g.a[1]],a,b);terms(R,Uroot,(Q,c)=>{const S=basis([...Q.H,Q.l]);if(basis(Q.H).length>rCut||!S.length){skippedTerms++;return;}supportMax=Math.max(supportMax,S.length);scoredTerms++;for(const v of all(S.length).filter(v=>pivot(v)>=0&&v[pivot(v)]===1)){const w=lin(S,v),p=pivot(w),k=key(w[p]===2?scale(w,2):w);score.set(k,(score.get(k)??0)+g.w);}});}
 const heavy=[...score].filter(([v,s])=>BigInt(s)*400n>=BigInt(N)).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));if(!heavy.some(([v])=>v===key(L)))throw Error("comparator heavy");
 const coord=[];for(let i=0;i<n;i++){const L=z(n);L[i]=1;for(let c=0;c<3;c++)coord.push(mc(subChart(Froot,Uroot,L,c)));}
 const coordAccepted=coord.map((a,i)=>accept(a)?[Math.floor(i/3),i%3]:null).filter(Boolean);if(coordAccepted.length)throw Error('strict coordinate threshold');if(coord.some(a=>a.N*BigInt(coordLowerDen)<BigInt(coordLowerNum)*a.den))throw Error('coordinate analytic lower');const minCoord=coord.reduce((a,b)=>a.N*b.den<=b.N*a.den?a:b);
 let chosen=null,trials=0;outer:for(const [v]of heavy)for(let c=0;c<3;c++){const L=v.split("").map(Number),chart=subChart(Froot,Uroot,L,c),mu=mc(chart);trials++;if(accept(mu)){chosen={L,c,chart,mu};break outer;}}
 if(!chosen||chosen.L.filter(Boolean).length<2)throw Error("heavy search failed");
 const p=pivot(chosen.L),base=z(n);base[p]=mod(chosen.c*chosen.L[p]);let point=base.slice();const K=[];for(let i=0;i<n;i++)if(i!==p){const v=z(n);v[i]=1;v[p]=mod(-chosen.L[i]*chosen.L[p]);K.push(v);}
 let chart=chosen.chart,mu=chosen.mu,steps=[];while(K.length){const L=z(K.length);L[0]=1;const children=[0,1,2].map(c=>{const q=subChart(chart.F,chart.U,L,c);return {c,q,mu:mc(q)};});if(children.reduce((a,b)=>a+b.mu.N,0n)!==mu.N||children.some(b=>b.mu.den*3n!==mu.den))throw Error("CE partition");const b=children.reduce((a,b)=>a.mu.N<=b.mu.N?a:b);if(b.mu.N*3n>mu.N)throw Error("CE");steps.push(print(b.mu));point=add(point,scale(K.shift(),b.c));chart=b.q;mu=b.mu;}
 const extm=emap.map((v,i)=>v[point[i]]),rv=ext.reduce((a,j,i)=>sub(a,rcoords[j][extm[i]]),anchor.slice()),chosenModes=z(U.length);for(let i=0;i<n;i++)chosenModes[ext[i]]=extm[i];for(let j=0;j<m;j++)chosenModes[Rj[j]]=mOf[j][rv[j]];
 const V=z(q);V[0]=1;for(let i=1;i<q;i++){const j=ownerIdx[i];V[i]=dot(menus[j][chosenModes[j]],coords(DB[i],U[j]));}for(let j=0;j<U.length;j++)for(let i=0;i<U[j].length;i++)if(dot(V,coords(U[j][i],DB))!==menus[j][chosenModes[j]][i])throw Error("actual final compatibility");
 const raw=Array.from({length:q},(_,i)=>{const a=z(q);a[i]=1;return dot(V,coords(a,DB));}),y=Y.map(v=>dot(v,raw));if(y.some((a,i)=>a!==evaluate(Froot[mid[i]],Uroot,point)))throw Error("actual final polynomial");
 const Rbad=phys.filter(r=>r.some(i=>y[i]===2)||r.reduce((s,i)=>s+y[i],0)!==1).length;if(mu.den!==1n||BigInt(Rbad)!==mu.N)throw Error("actual risk");
 const x=y.map(v=>v===2?0:v);let Wphys=x.reduce((s,v)=>s+v,0),drop=0;for(let i=0;i<N&&Wphys>N/3;i++)if(x[i]){x[i]=0;Wphys--;drop++;}const defect=phys.filter(r=>r.reduce((s,i)=>s+x[i],0)%2===0).length;if(defect>2*Rbad||Wphys>N/3)throw Error("legal output");
 const allzero=materials.map(v=>v[0]);if(allzero.some(v=>v<0||v>1)||phys.some(row=>row.reduce((s,i)=>s+allzero[i],0)!==1))throw Error("analytic true target");
 return {k,n,m,N,M,pads,padAllPhysical:padAll.size,padBadTriples:padBad.size,padTriplesChecked,sourceUpper,coordinateAnalyticLower:[coordLowerNum,coordLowerDen],canonicalGF3Dim:d,syndromeRank:delta,reserve:Rj.length,remaining:0,fullSupport:String(3n**BigInt(n)),quadraticInnerFeatures:Fdim,nonlinearControls,strictQuartic,distinctForms:forms.length,rowGroups:groups.length,localChecks,maxSourceSupport,rBound,maxOuterTerms,rootMean:print(root),comparatorMean:print(cmp),tau:"3/100",epsilon:"1/200",rankCutoff:rCut,scoreSupportMax:supportMax,scoredTerms,skippedTerms,scoredLines:score.size,heavyCount:heavy.length,topHeavy:heavy.slice(0,5),chosenLine:chosen.L,chosenValue:chosen.c,branchTrials:trials,chosenMean:print(chosen.mu),minCoordinateMean:print(minCoord),coordinateChecks:coord.length,coordinateAccepted:coordAccepted,meanCalls,gaussCalls,gaussChecks,outerCalls,outerChecks,rowChecks,maxIndependentSupport,CEsteps:steps,actualExterior:point,actualR:Rbad,W:Wphys,D:defect,drop,actualRowsChecked:N,analyticTrueTargetRows:N};
}
return [run(4)];