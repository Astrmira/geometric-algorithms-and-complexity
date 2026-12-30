// Fixed rare-mode rank1 full-support reserve groups, dense pair residue overlap.
// Deterministic normalized Fourier sparse convolution with rigorous sup error.
// Actual original-row exact verification, no raw.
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


const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t;}return a;};
const er=(a,b,d=1n)=>{const g=gcd(gcd(a,b),d)||1n;return [a/g,b/g,d/g];},e0=er(0n,0n),e1=er(1n,0n),epow=[e1,er(0n,1n),er(-1n,-1n)],powB=[[1n,0n],[0n,1n],[-1n,-1n]],pmul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]-a[1]*b[1]],padd=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const ea=(a,b)=>er(a[0]*b[2]+b[0]*a[2],a[1]*b[2]+b[1]*a[2],a[2]*b[2]),em=(a,b)=>er(a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]-a[1]*b[1],a[2]*b[2]),es=(a,k,d=1n)=>er(a[0]*k,a[1]*k,a[2]*d),nonzero=a=>a[0]||a[1],eqE=(a,b)=>a[0]*b[2]===b[0]*a[2]&&a[1]*b[2]===b[1]*a[2],lessE=(a,b)=>a[0]*b[2]<b[0]*a[2],magNum=a=>a[0]*a[0]-a[0]*a[1]+a[1]*a[1],fnum=a=>Number(a[0])/Number(a[2]),ediff=(a,b)=>ea(a,es(b,-1n)),within=(a,b,t)=>{const q=ediff(a,b);return magNum(q)*t[2]*t[2]<=t[0]*t[0]*q[2]*q[2];};
const riskFourier=all(2).map(k=>{let s=e0;for(const v of all(2))if(v[0]>1||v[1]>1||mod(1-v[0]-v[1])>1)s=ea(s,epow[mod(-dot(v,k))]);return es(s,1n,9n);});
const modes=Array.from({length:8},(_,m)=>Array.from({length:3},(_,j)=>m>>j&1)),FIB=Array.from({length:3},(_,r)=>modes.filter(x=>mod(x.reduce((s,v)=>s+v,0))===r)),BASE=FIB.map(L=>L.find(x=>x[0]===0));if(FIB.some(L=>!L.length)||BASE.some(x=>!x))throw Error("full fibers and rare baseline");
function RNG(seed){let s=seed>>>0;return k=>{const lim=0x100000000-(0x100000000%k);while(true){s^=s<<13;s^=s>>>17;s^=s<<5;s>>>=0;if(s<lim)return s%k;}};}
function ceilRoot(a){let lo=0n,hi=1n;while(hi*hi<a)hi*=2n;while(lo+1n<hi){const m=(lo+hi)/2n;if(m*m>=a)hi=m;else lo=m;}return a===0n?0n:hi;}
function run(n){
 const edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);const m=edges.length,d=n+2*m,q=d+1,unit=[1,...z(d)],zero=z(q),logical=new Map(),rows=[],XN=[],Zs=[],T=[];
 const plus=(a,b)=>a.map((x,i)=>x+b[i]),minus=(a,b)=>a.map((x,i)=>x-b[i]),comp=a=>minus(unit,a),neg=a=>a.map(x=>-x),put=(t,v)=>{if(logical.has(t))throw Error("dup");logical.set(t,v);return t;},axis=i=>{let a=z(q);a[i+1]=1;return a;};
 for(const [j,v]of [["F",unit],["a",zero],["b",zero],["c",zero],["Z",zero],["z",zero]])put(j,v);rows.push(["F","a","b"],["F","a","c"],["F","b","c"],["F","Z","z"]);
 for(let i=0;i<n;i++)Zs.push(put("Z"+i,axis(i)));
 for(let i=0;i<m;i++){const [a,b]=edges[i],x=axis(n+2*i),y=axis(n+2*i+1),w=minus(minus(plus(axis(a),axis(b)),x),y);for(const [j,v]of [[0,x],[1,y],[2,w]])XN.push(put("X"+(3*i+j),v));}
 function signed(terms,id){let s=zero,old="Z",seq=[];for(let k=0;k<terms.length;k++){const [t,sign]=terms[k],u=logical.get(t),ss=sign===1?plus(s,u):minus(s,u),next=k+1===terms.length?"Z":put("S"+id+"_"+k,ss),c=put("C"+id+"_"+k,comp(plus(sign===1?s:ss,u)));if(next==="Z"&&ss.some(Boolean))throw Error("sum identity");if(sign===1)rows.push([old,t,c],[next,c,"Z"]);else rows.push([next,t,c],[old,c,"Z"]);s=ss;old=next;seq.push(next);}return seq;}
 for(let i=0;i<m;i++)signed([[XN[3*i],1],[XN[3*i+1],1],[XN[3*i+2],1],[Zs[edges[i][0]],-1],[Zs[edges[i][1]],-1]],"e"+i);
 const agg=Array.from({length:m},(_,i)=>logical.get(XN[3*i])).reduce((s,v)=>plus(s,v),zero),aggN=put("AggNeg",neg(agg)),seq=signed([...Array.from({length:m},(_,i)=>[XN[3*i],1]),[aggN,1]],"aggregate");
 if(key(logical.get(seq[m-1]))!==key(agg))throw Error("actual aggregate");
 const M=rows.length,phys=[],materials=[],clones=new Map([...logical.keys()].map(j=>[j,[]])),mat=v=>{materials.push(v);return materials.length-1;};
 for(const row of rows)for(let j=0;j<3;j++)phys.push(row.map(t=>{const v=mat(logical.get(t));clones.get(t).push(v);return v;}));
 for(const [a,C]of clones){const e=C.length/3,v=logical.get(a);for(let j=0;j<e;j++)for(let k=0;k<2;k++){const T=k?[C[3*j],C[3*((j+1)%e)+1],C[3*((j+1)%e)+2]]:C.slice(3*j,3*j+3),p=mat(zero),w=mat(comp(v));for(const c of T)phys.push([c,p,w]);}}
 const N=phys.length;if(N!==21*M||M!==12*m+6||materials.length!==N||phys.some(r=>new Set(r).size!==3)||new Set(phys.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size!==N)throw Error("proper");
 const degree=z(N),owners=Array.from({length:N},()=>[]);for(let j=0;j<N;j++)for(const v of phys[j]){degree[v]++;owners[v].push(j);}if(degree.some(x=>x!==3))throw Error("cubic");
 const seen=new Set([0]),stack=[0];while(stack.length){const a=stack.pop();for(const v of phys[a])for(const k of owners[v])if(!seen.has(k)){seen.add(k);stack.push(k);}}if(seen.size!==N)throw Error("connected");
 for(const row of phys)for(let j=0;j<q;j++)if(row.reduce((s,v)=>s+materials[v][j],0)!==(j===0?1:0))throw Error("integer actual identities");
 const actual=materials.map(v=>v.map(mod)),names=[...XN,...Zs],labels=names.map(t=>logical.get(t).map(mod)),U=labels.map(v=>basis([unit,v])),pool=XN.map((_,i)=>i),ext=Zs.map((_,i)=>pool.length+i);if(basis(U.flat()).length!==q||U.some(v=>v.length!==2))throw Error("scope rank");
 const menu=U.map((V,j)=>all(2).filter(l=>dot(l,coords(unit,V))===1&&(j>=pool.length||dot(l,coords(labels[j],V))<2)).sort((a,b)=>dot(a,coords(labels[j],V))-dot(b,coords(labels[j],V))));if(menu.some((M,j)=>M.length!==(j>=pool.length?3:2)))throw Error("mode menu");
 const LJ=U.map(V=>{const B=[unit],L=[];for(const v of V)if(!inSpan(v,basis(B))){B.push(v);L.push(v);}return L;}),cols=LJ.flat(),offs=LJ.map((_,j)=>LJ.slice(0,j).reduce((s,L)=>s+L.length,0)),ker=nullspace(Array.from({length:q-1},(_,i)=>cols.map(v=>v[i+1])),cols.length),rhs=ker.map(a=>{const v=lin(cols,a);if(v.slice(1).some(Boolean))throw Error("K offset");return v[0];});
 const con=menu.map((M,j)=>M.map(l=>ker.map(a=>LJ[j].reduce((s,v,i)=>mod(s+a[offs[j]+i]*dot(l,coords(v,U[j]))),0)))),ref=con.map(M=>M[0]),target=ref.reduce((a,b)=>sub(a,b),rhs.slice()),dif=con.map((M,j)=>M.map(a=>sub(a,ref[j]))),DD=basis(dif.flat()),delta=DD.length;if(delta!==m||ker.length!==m||target.some(Boolean))throw Error("syndrome");
 const dv=dif.map(M=>M.map(a=>coords(a,DD))),bucket=new Map();for(const j of pool){const B=basis([dv[j][1]]),k=bkey(B);if(!bucket.has(k))bucket.set(k,{B,J:[]});bucket.get(k).J.push(j);}
 const G=[...bucket.values()].sort((a,b)=>a.J[0]-b.J[0]),W=G.map(o=>o.B[0]);if(G.length!==m||basis(W).length!==m||G.some((o,i)=>o.J.length!==3||o.J.some((j,k)=>j!==3*i+k)))throw Error("actual full line group acquisition");
 const Ls=[];let fiberChecks=0;
 for(let i=0;i<m;i++){const v=G[i].J.map(j=>coords(dv[j][1],W)),scale0=v[0][i];if(v.some(a=>a.some((x,h)=>x!==(h===i?scale0:0))))throw Error("equal actual line contributions");for(let t=0;t<3;t++){const F=modes.filter(x=>mod(x.reduce((s,v)=>s+v,0)*scale0)===mod(t*scale0));if(F.length!==FIB[t].length||F.some(x=>!FIB[t].some(y=>key(x)===key(y))))throw Error("actual fibers");fiberChecks++;}
  const h=ext.map((j,k)=>{const w=mod(-coords(dv[j][1],W)[i]*scale0),expected=edges[i].includes(k)?1:0;if(w!==expected)throw Error("actual exterior t");return w;});Ls.push(h);
 }
 if(basis(Ls).length!==n)throw Error("full residue span");
 // Extract actual row-character decomposition. Aggregate rows may use MANY rare x bits, no y.
 const grouped=new Map();for(const row of phys){const A=row.map(v=>actual[v]).sort((a,b)=>key(a).localeCompare(key(b))),k=A.map(key).join("|");if(!grouped.has(k))grouped.set(k,{A,w:0});grouped.get(k).w++;}
 const merged=new Map();for(const {A,w}of grouped.values())for(let j=0;j<9;j++){if(!nonzero(riskFourier[j]))continue;const [a,b]=all(2)[j],v=A[0].map((x,i)=>mod(a*x+b*A[1][i])),ell=v.slice(1,1+n),F=[];for(let i=0;i<m;i++){const c=[v[1+n+2*i],v[2+n+2*i],0];if(c.some(Boolean))F.push({i,c});}if(F.length>1&&F.some(o=>o.c[1]))throw Error("global row not rare-only");const k=key(ell)+"|"+F.map(o=>o.i+":"+key(o.c)).join("|");const wt=em(es(riskFourier[j],BigInt(w),BigInt(N)),epow[v[0]]);if(!merged.has(k))merged.set(k,{ell,F,w:e0});const t=merged.get(k);t.w=ea(t.w,wt);}
 const baseTerms=[...merged.values()].filter(t=>nonzero(t.w));
 const Urare=er(BigInt(m+3),0n,BigInt(m)),Uother=er(2n,0n),Ub=21n,epsCE=er(1n,0n,50n),err=er(1n,0n,BigInt(100*n)),prune=er(1n,0n,BigInt(300*n*m)*Ub);
 // err=epsilon/(2n), factor scaled error<=e/3; common prune delta=e/(3 m Ub).
 const weightDen=BigInt(6*m),weights=(t,x)=>BigInt(6/FIB[t].length+(key(x)===key(BASE[t])?6*(m-1):0));
 for(let t=0;t<3;t++)if(FIB[t].reduce((s,x)=>s+weights(t,x),0n)!==weightDen)throw Error("mode law exact");
 let stat={contexts:0,terms:0,localTables:0,convStages:0,exactStages:0,maxApproxSupport:0,maxExactSupport:0,dropped:0,maxKappa:0,rootMaxKappa:0,maxU:0,rootCoeffChecks:0,queryErrorChecks:0,ceMeanChecks:0,maxError:0,selChecks:0};
 const empty=z(n).map(()=>-1),spEmpty=Array(m).fill(undefined);
 function ctx(ep,sp,modeCheckRoot=false,audit=true){
  stat.contexts++;const free=Array.from({length:n},(_,j)=>j).filter(j=>ep[j]<0),P=Ls.map(v=>({L:free.map(j=>v[j]),off:mod(v.reduce((s,x,j)=>s+(ep[j]<0?0:x*ep[j]),0))})),cache=Array.from({length:m},()=>new Map()),Ccache=new Map(),Ecache=new Map(),dims=free.length;
  function table(i,c){const k=key(c);if(cache[i].has(k))return cache[i].get(k);const g=P[i],r=g.L.some(Boolean)?1:0,Y=r?[0,1,2]:[0],V=Y.map(q=>{const t=mod(g.off+q),F=sp[i]===undefined?FIB[t]:[sp[i]],w=F.reduce((s,x)=>{if(!FIB[t].some(y=>key(x)===key(y)))throw Error("actual sampler fiber");const v=sp[i]===undefined?weights(t,x):weightDen,p=powB[dot(c,x)];return padd(s,[p[0]*v,p[1]*v]);},[0n,0n]);return w;}),D=weightDen*BigInt(Y.length),A=Y.flatMap(a=>{const v=V.reduce((s,b,j)=>padd(s,pmul(b,powB[mod(-a*Y[j])])),[0n,0n]);return v[0]||v[1]?[{v:scale(g.L,a),a:v}]:[];}),U=c[1]===0?Urare:Uother;
   // Actual exact rational bound on L1 via dyadic upward modulus upper.
   const Q=1n<<24n;let num=0n;for(const o of A){const a=magNum(o.a),t=(a*Q*Q+D*D-1n)/(D*D);num+=ceilRoot(t);}if(num*U[2]>U[0]*Q)throw Error("local spectral U bound");
   const off=A.length?A[0].v:z(dims),B=basis(A.map(a=>sub(a.v,off))),obj={A,D,U,B};cache[i].set(k,obj);stat.localTables++;return obj;
  }
  function conv(F,exact){
   const cache2=exact?Ecache:Ccache,K=F.map(o=>o.i+":"+key(o.c)).join("|");if(cache2.has(K))return cache2.get(K);
   if(!F.length){const A={S:new Map([["0".repeat(dims),{v:z(dims),a:[1n,0n]}]]),D:1n,U:e1};cache2.set(K,A);return A;}
   const prev=conv(F.slice(0,-1),exact),f=table(F[F.length-1].i,F[F.length-1].c),S=new Map(),den=prev.D*f.D*f.U[0],U=em(prev.U,f.U);
   for(const a of prev.S.values())for(const b of f.A){const v=add(a.v,b.v),k=key(v),x=pmul(a.a,b.a).map(x=>x*f.U[2]);if(!S.has(k))S.set(k,{v,a:[0n,0n]});const t=S.get(k);t.a=padd(t.a,x);}
   for(const [k,o]of S){const a=magNum(o.a);if(!a||!exact&&a*prune[2]*prune[2]<=prune[0]*prune[0]*den*den){S.delete(k);if(!exact&&a)stat.dropped++;}}
   if(!exact&&BigInt(S.size)*prune[0]>prune[2])throw Error("normalized l1 support cap");
   if(exact){stat.exactStages++;stat.maxExactSupport=Math.max(stat.maxExactSupport,S.size);}else{stat.convStages++;stat.maxApproxSupport=Math.max(stat.maxApproxSupport,S.size);}
   const out={S,D:den,U};cache2.set(K,out);return out;
  }
  let ap=e0,ex=e0;
  for(const T of baseTerms){stat.terms++;const ell=free.map(j=>T.ell[j]),phase=epow[mod(T.ell.reduce((s,v,j)=>s+(ep[j]<0?0:v*ep[j]),0))],target=key(scale(ell,2)),A=conv(T.F,false),B=audit?conv(T.F,true):null;if(B&&(A.D!==B.D||!eqE(A.U,B.U))||A.U[0]>Ub*A.U[2])throw Error("factor normalization");
   stat.maxU=Math.max(stat.maxU,fnum(A.U));const allB=T.F.flatMap(o=>table(o.i,o.c).B),kap=allB.length-basis(allB).length;stat.maxKappa=Math.max(stat.maxKappa,kap);if(modeCheckRoot)stat.rootMaxKappa=Math.max(stat.rootMaxKappa,kap);
   const a=A.S.get(target)?.a||[0n,0n],b=B?(B.S.get(target)?.a||[0n,0n]):[0n,0n],av=es(er(a[0],a[1],A.D),A.U[0],A.U[2]),bv=B?es(er(b[0],b[1],B.D),B.U[0],B.U[2]):e0,w=em(T.w,phase);
   ap=ea(ap,em(w,av));ex=ea(ex,em(w,bv));
   if(modeCheckRoot){const e=es(em(prune,A.U),BigInt(T.F.length));for(const [k,o]of B.S){const p=A.S.get(k)?.a||[0n,0n],d=er((o.a[0]-p[0])*A.U[0],(o.a[1]-p[1])*A.U[0],A.D*A.U[2]);if(!within(d,e0,e))throw Error("full exact root coefficient truncation bound");stat.rootCoeffChecks++;}for(const [k,o]of A.S)if(!B.S.has(k)){const d=er(o.a[0]*A.U[0],o.a[1]*A.U[0],A.D*A.U[2]);if(!within(d,e0,e))throw Error("approx spurious coefficient bound");stat.rootCoeffChecks++;}}
  }
  if(audit){if(ex[1])throw Error("exact risk real");if(!within(ap,ex,err))throw Error("uniform mean error certificate");stat.queryErrorChecks++;const df=ediff(ap,ex);stat.maxError=Math.max(stat.maxError,Math.abs(Number(2n*df[0]-df[1])/Number(2n*df[2])));}return {ap:er(ap[0]*2n-ap[1],0n,2n*ap[2]),ex:audit?ex:null};
 }
 const root=ctx(empty,spEmpty,true);if(stat.rootMaxKappa!==m-n)throw Error("strict high per-factor κ");
 function optimize(approx){const ep=empty.slice(),sp=spEmpty.slice();let cur=root.ex,over=0,before=stat.contexts;const perStep=[];
  for(let i=0;i<n;i++){const Q=[];for(let v=0;v<3;v++){ep[i]=v;Q.push(ctx(ep,sp));}if(!eqE(Q.reduce((s,a)=>ea(s,a.ex),e0),es(cur,3n)))throw Error("exact mean partition");let k=0;for(let j=1;j<3;j++)if(lessE(approx?Q[j].ap:Q[j].ex,approx?Q[k].ap:Q[k].ex))k=j;ep[i]=k;if(lessE(ea(cur,es(err,2n)),Q[k].ex))throw Error("approx CE error budget");cur=Q[k].ex;stat.ceMeanChecks++;perStep.push(cur.map(String));}
  const after=cur;
  for(let i=0;i<m;i++){const t=dot(Ls[i],ep),F=FIB[t],Q=[];for(const x of F){sp[i]=x;Q.push(ctx(ep,sp));}if(!eqE(Q.reduce((s,a,j)=>ea(s,es(a.ex,weights(t,F[j]))),e0),es(cur,weightDen)))throw Error("selector actual weighted mean");let k=0;for(let j=1;j<F.length;j++)if(lessE(Q[j].ex,Q[k].ex))k=j;sp[i]=F[k];cur=Q[k].ex;stat.selChecks++;}
  if(lessE(ea(root.ex,epsCE),cur))throw Error("final additive objective envelope");return output(ep,sp,cur,stat.contexts-before,after,perStep);
 }
 function output(ep,sp,cur,queries,after=null,perStep=[]){const X=sp.flat(),phase=[1,...ep,...sp.flatMap(x=>[x[0],x[1]])];for(let j=0;j<3*m;j++)if(dot(logical.get(XN[j]).map(mod),phase)!==X[j])throw Error("actual backfill");let syndrome=z(delta);for(let j=0;j<3*m;j++)syndrome=add(syndrome,dv[j][X[j]]);for(let j=0;j<n;j++)syndrome=add(syndrome,dv[ext[j]][ep[j]]);if(syndrome.some(Boolean))throw Error("actual complete syndrome");const y=actual.map(v=>dot(v,phase)),R=phys.filter(row=>row.some(j=>y[j]===2)||row.reduce((s,j)=>s+y[j],0)!==1).length;if(cur&&!eqE(cur,er(BigInt(R),0n,BigInt(N))))throw Error("original risk");
  const x=y.map(v=>v===2?0:v);let w=x.reduce((s,v)=>s+v,0),drop=0;for(let j=0;j<N&&w>N/3;j++)if(x[j]){x[j]=0;w--;drop++;}const D=phys.filter(row=>row.reduce((s,j)=>s+x[j],0)%2===0).length;if(w>N/3||D>2*R)throw Error("actual legal");return {ep,R,W:w,D,drop,afterExt:after?after.map(String):null,queries,perStep,originalRowsChecked:N};
 }
 const approx=optimize(true),exact=optimize(false);
 function approxOnly(){const ep=empty.slice(),sp=spEmpty.slice(),before=stat.contexts,eb=stat.exactStages,ab=stat.convStages;const root=ctx(ep,sp,false,false),perStep=[];for(let i=0;i<n;i++){const Q=[];for(let v=0;v<3;v++){ep[i]=v;Q.push(ctx(ep,sp,false,false));}let k=0;for(let j=1;j<3;j++)if(lessE(Q[j].ap,Q[k].ap))k=j;ep[i]=k;perStep.push(Q[k].ap.map(String));}const exteriorApproxStages=stat.convStages-ab,exteriorExactStages=stat.exactStages-eb;if(exteriorExactStages)throw Error("approx-only exterior used exact");let cur=ctx(ep,sp).ex,after=cur;for(let i=0;i<m;i++){const t=dot(Ls[i],ep),F=FIB[t],Q=[];for(const x of F){sp[i]=x;Q.push(ctx(ep,sp).ex);}if(!eqE(Q.reduce((s,a,j)=>ea(s,es(a,weights(t,F[j]))),e0),es(cur,weightDen)))throw Error("approx-only fixed ext mean");let k=0;for(let j=1;j<F.length;j++)if(lessE(Q[j],Q[k]))k=j;sp[i]=F[k];cur=Q[k];}if(lessE(ea(ea(root.ap,err),epsCE),cur))throw Error("certified approx-only overall envelope");const out=output(ep,sp,cur,stat.contexts-before,after,perStep);return {...out,exteriorApproxStages,exteriorExactStages};}
 const only=approxOnly();if(key(only.ep)!==key(approx.ep)||only.D!==approx.D)throw Error("approx-only replay compare");const rng=RNG(0xd1cc000+n),ep=Array.from({length:n},()=>rng(3)),sp=Ls.map(v=>{const t=dot(v,ep);return rng(m)===0?FIB[t][rng(FIB[t].length)]:BASE[t];}),sample=output(ep,sp,null,0);
 const known=materials.map(v=>v[0]);if(known.some(v=>v!==0&&v!==1)||phys.some(row=>row.reduce((s,j)=>s+known[j],0)!==1))throw Error("known exact");
 return {n,m,N,M,canonicalDim:d,syndromeRank:delta,groups:G.length,actualFiberChecks:fiberChecks,globalResidueRank:basis(Ls).length,globalKappa:m-basis(Ls).length,aggregateFullFrequencyTuples:String(3n**BigInt(m)),rootMaxKappa:stat.rootMaxKappa,actualMaxU:stat.maxU,provenU:21,rootMeanApprox:root.ap.map(String),rootMeanExact:root.ex.map(String),rootMeanDecimal:fnum(root.ex),perExteriorStepError:err.map(String),totalCEEnvelope:epsCE.map(String),commonPruneThreshold:prune.map(String),mergedTerms:baseTerms.length,expressionGroups:grouped.size,stat,approx,exact,only,sample,knownTargetRows:N};
}
return [run(6),run(8)];