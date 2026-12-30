// Fixed k2/k4 actual signed-control mux, polynomial universal binary identities.
// Systematic full bijective reserve, no affine annihilator, global material paid support.
// Exact independent 3-bit block checks and explicit legal physical word; no raw.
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
 const n=3*k,m=2*k,d=n+m,q=d+1,unit=[1,...z(d)],zero=z(q),logical=new Map(),rows=[],A=[],res=[],controls=[],rid=[],Hnames=[],pads=16;
 const plus=(a,b)=>a.map((x,i)=>x+b[i]),minus=(a,b)=>a.map((x,i)=>x-b[i]),comp=a=>minus(unit,a),put=(t,v)=>{if(logical.has(t))throw Error("dup");logical.set(t,v);return t;};
 for(const [t,v]of [["F",unit],["a",zero],["b",zero],["c",zero],["Z",zero],["z",zero]])put(t,v);rows.push(["F","a","b"],["F","a","c"],["F","b","c"],["F","Z","z"]);
 for(let i=0;i<n;i++){const a=z(q);a[i+1]=1;A.push(put("A"+i,a));}
 for(let i=0;i<k;i++)controls.push([[3*i,1],[3*i+1,1]],[[3*i,1],[3*i+2,1]]);
 for(let j=0;j<m;j++){const c=controls[j].reduce((s,[i,a])=>a===1?plus(s,logical.get(A[i])):minus(s,logical.get(A[i])),zero.slice()),P=z(q);P[n+j+1]=1;const Q=minus(P,c),R=comp(plus(P,Q));const p=put("P"+j,P),qq=put("Q"+j,Q),rr=put("R"+j,R);res.push([p,qq,rr]);rid.push(rows.length);rows.push([p,qq,rr]);
  const terms=[...controls[j].map(([i,s])=>[A[i],-s]),[p,1],[qq,-1]];let prev="Z",s=zero;
  for(let i=0;i<terms.length;i++){const [t,sign]=terms[i],u=logical.get(t),ss=sign===1?plus(s,u):minus(s,u),next=i+1===terms.length?"Z":put("S"+j+"_"+i,ss);if(next==="Z"&&ss.some(Boolean))throw Error("signed identity");
   const c=put("C"+j+"_"+i,comp(plus(sign===1?s:ss,u)));if(sign===1)rows.push([prev,t,c],[next,c,"Z"]);else rows.push([next,t,c],[prev,c,"Z"]);s=ss;prev=next;}
 }
 for(let i=0;i<k;i++){const terms=[[res[2*i][1],1],[A[3*i+2],1],[res[2*i+1][1],-1]];let prev="Z",s=zero;for(let j=0;j<terms.length;j++){const [t,sign]=terms[j],u=logical.get(t),ss=sign===1?plus(s,u):minus(s,u),next=put(j===2?"H"+i:"HS"+i+"_"+j,ss);const c=put("HC"+i+"_"+j,comp(plus(sign===1?s:ss,u)));if(sign===1)rows.push([prev,t,c],[next,c,"Z"]);else rows.push([next,t,c],[prev,c,"Z"]);s=ss;prev=next;}Hnames.push(prev);for(let j=0;j<pads;j++){const z0=put("HT"+i+"_"+j,comp(s));rows.push([prev,"Z",z0]);}}
 const M=rows.length,phys=[],materials=[],clones=new Map([...logical.keys()].map(t=>[t,[]])),mat=v=>{materials.push(v);return materials.length-1;};
 for(const row of rows)for(let j=0;j<3;j++)phys.push(row.map(t=>{const v=mat(logical.get(t));clones.get(t).push(v);return v;}));
 for(const [t,C]of clones){const e=C.length/3,v=logical.get(t);for(let j=0;j<e;j++)for(let s=0;s<2;s++){const T=s?[C[3*j],C[3*((j+1)%e)+1],C[3*((j+1)%e)+2]]:C.slice(3*j,3*j+3),p=mat(zero),w=mat(comp(v));for(const c of T)phys.push([c,p,w]);}}
 const N=phys.length;if(M!==4+(24+pads)*k||N!==21*M||materials.length!==N||phys.some(r=>new Set(r).size!==3)||new Set(phys.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size!==N)throw Error("proper");
 const degree=z(N),owners=Array.from({length:N},()=>[]);for(let t=0;t<N;t++)for(const v of phys[t]){degree[v]++;owners[v].push(t);}if(degree.some(v=>v!==3))throw Error("cubic");
 const seen=new Set([0]),stack=[0];while(stack.length){const a=stack.pop();for(const v of phys[a])for(const t of owners[v])if(!seen.has(t)){seen.add(t);stack.push(t);}}if(seen.size!==N)throw Error("connected");
 for(const row of phys)for(let i=0;i<q;i++)if(row.reduce((s,v)=>s+materials[v][i],0)!==(i===0?1:0))throw Error("integer row identity");
 const Y=materials.map(v=>v.map(mod)),U=[...res.map(t=>basis([unit,...t.slice(0,2).map(s=>logical.get(s).map(mod))])),...A.map(t=>basis([unit,logical.get(t).map(mod)]))];if(basis(Y).length!==q||basis(U.flat()).length!==q)throw Error("span");
 const menus=U.map((V,j)=>all(V.length).filter(l=>dot(l,coords(unit,V))===1&&(j<m?[0,1,2].every(k=>{const x=phys[3*rid[j]+k].map(v=>dot(l,coords(Y[v],V)));return x.every(a=>a<2)&&x.reduce((a,b)=>a+b,0)===1;}):dot(l,coords(logical.get(A[j-m]),V))<2)));
 if(menus.some((a,j)=>a.length!==(j<m?3:2)))throw Error("actual menu");
 const bits=menus.slice(m).map((M,j)=>M.map(l=>dot(l,coords(logical.get(A[j]),U[m+j]))));
 const LJ=U.map(V=>{const B=[unit],L=[];for(const v of V)if(!inSpan(v,basis(B))){B.push(v);L.push(v);}return L;}),cols=LJ.flat(),offs=LJ.map((_,j)=>LJ.slice(0,j).reduce((s,L)=>s+L.length,0)),ker=nullspace(Array.from({length:q-1},(_,i)=>cols.map(v=>v[i+1])),cols.length),rhs=ker.map(a=>{const v=lin(cols,a);if(v.slice(1).some(Boolean))throw Error("K offset");return v[0];});
 const con=menus.map((M,j)=>M.map(l=>ker.map(a=>LJ[j].reduce((s,v,i)=>mod(s+a[offs[j]+i]*dot(l,coords(v,U[j]))),0)))),ref=con.map(M=>M[0]),target=ref.reduce((a,b)=>sub(a,b),rhs.slice()),dif=con.map((M,j)=>M.map(a=>sub(a,ref[j]))),DD=basis(dif.flat()),delta=DD.length;if(delta!==m||ker.length!==m)throw Error("syndrome rank");
 const goal=coords(target,DD),shift=dif.map(M=>M.map(a=>coords(a,DD)));let W=[],Rj=[];
 for(let j=0;j<U.length;j++){const a=basis(shift[j]);if(a.length===1&&new Set(shift[j].map(key)).size===3&&menus[j].length===3&&!inSpan(a[0],basis(W))){W.push(a[0]);Rj.push(j);}}
 if(W.length!==m||Rj.some((j,i)=>j!==i))throw Error("full systematic reserve");
 const ext=U.map((_,j)=>j).filter(j=>!Rj.includes(j)),anchor=coords(goal,W),rcoords=shift.map(M=>M.map(v=>coords(v,W))),mOf=Rj.map((j,h)=>[0,1,2].map(x=>{const k=rcoords[j].findIndex(v=>v[h]===x&&v.every((a,g)=>g===h||a===0));if(k<0)throw Error("actual reserve bijection");return k;}));
 const DB=[unit],ownerIdx=[-1];for(let j=0;j<U.length;j++)for(const v of LJ[j])if(!inSpan(v,basis(DB))){DB.push(v);ownerIdx.push(j);}if(DB.length!==q)throw Error("B full span");
 // Exact Boolean polynomial basis 1,t_i,t_i*t_j, i<j.
 const mon=[[],...Array.from({length:n},(_,i)=>[i]),...Array.from({length:n},(_,i)=>Array.from({length:n-i-1},(_,j)=>[i,i+j+1])).flat()],pos=new Map(mon.map((a,i)=>[a.join(","),i])),D=mon.length,punit=[1,...z(D-1)];
 const zpoly=Rj.map((j,h)=>{const a=z(D);a[0]=anchor[h];for(let i=0;i<n;i++){const mode0=bits[i].indexOf(0),mode1=bits[i].indexOf(1),v0=rcoords[ext[i]][mode0][h],v1=rcoords[ext[i]][mode1][h];a[0]=mod(a[0]-v0);a[i+1]=mod(v0-v1);}return a;});
 function square(a){const b=z(D);for(let i=0;i<=n;i++)if(a[i])for(let j=0;j<=n;j++)if(a[j]){const S=[...new Set([...mon[i],...mon[j]])].sort((a,b)=>a-b),p=pos.get(S.join(","));b[p]=mod(b[p]+a[i]*a[j]);}return b;}
 const zp2=zpoly.map(square),axis=[punit];
 for(let a=1;a<q;a++){const j=ownerIdx[a],V=U[j],M=menus[j].map(l=>dot(l,coords(DB[a],V)));if(j>=m){const i=j-m,v=z(D),zero=M[bits[i].indexOf(0)],one=M[bits[i].indexOf(1)];v[0]=zero;v[i+1]=mod(one-zero);axis.push(v);}
  else {const f=mOf[j].map(i=>M[i]),b=mod(f[2]-f[1]),c=mod(f[1]-f[0]-b);for(let t=0;t<3;t++)if(mod(f[0]+b*t+c*t*t)!==f[t])throw Error("actual quadratic response");axis.push(add(scale(punit,f[0]),add(scale(zpoly[j],b),scale(zp2[j],c))));}}
 let coordinate=[];for(let i=0;i<q;i++){const a=z(q);a[i]=1;coordinate.push(lin(axis,coords(a,DB)));}
 // No necessary affine aliases: full compatible support spans Q (matrix rank test).
 const kernel=basis(nullspace(Array.from({length:D},(_,i)=>coordinate.map(v=>v[i])),q));if(kernel.length!==0)throw Error("unexpected affine annihilator");
 const forms=new Map();for(const v of Y)forms.set(key(v),v);const rec=new Map(),polyKey=new Map(),stat={distinctForms:forms.size,identityTests:0,independentBlockChecks:0,maxBlockSupport:0,globalBinary:0,globalNonbinary:0};
 const masks=mon.map(S=>S.reduce((a,i)=>a|1<<i,0));function binary(a){const terms=a.flatMap((x,i)=>x?[{x,m:masks[i]}]:[]),p=new Map();const add=(m,x)=>{const y=mod((p.get(m)??0)+x);if(y)p.set(m,y);else p.delete(m);};for(const x of terms){add(x.m,-x.x);for(const y of terms)add(x.m|y.m,x.x*y.x);}return p.size===0;}
 for(const v of forms.values()){
  const f=lin(coordinate,v),ok=binary(f),support=[];for(let i=0;i<k;i++)if(v.slice(3*i+1,3*i+4).some(Boolean)||v.slice(n+2*i+1,n+2*i+3).some(Boolean))support.push(i);
  if(support.length>1)throw Error("strict block source");stat.maxBlockSupport=Math.max(stat.maxBlockSupport,support.length);
  let ind=true;if(!support.length){ind=v[0]<2;stat.independentBlockChecks++;}else{const j=support[0];for(const a of all(3,2)){const [A,B,C]=a,P=Number(mod(A+B)===1),PP=Number(mod(A+C)===1),raw=z(q);raw[0]=1;raw[3*j+1]=A;raw[3*j+2]=B;raw[3*j+3]=C;raw[n+2*j+1]=P;raw[n+2*j+2]=PP;const x=dot(v,raw);if(x===2)ind=false;const t=z(n);for(let i=0;i<3;i++)t[3*j+i]=a[i];const phi=mon.map(S=>S.every(i=>t[i])?1:0);if(dot(f,phi)!==x)throw Error("source polynomial direct check");stat.independentBlockChecks++;}}
  if(ok!==ind)throw Error("independent binaryity");stat.identityTests++;if(ok)stat.globalBinary++;else stat.globalNonbinary++;
  rec.set(key(v),{v,f,ok});if(!polyKey.has(key(f)))polyKey.set(key(f),[]);polyKey.get(key(f)).push(v);
 }
 const local=new Set(),glob=new Set();for(const {v,ok}of rec.values()){if(ok)glob.add(key(v));if(inSpan(v,[unit])&&v[0]<2){local.add(key(v));continue;}for(let j=0;j<U.length;j++){const a=coords(v,U[j]);if(a&&menus[j].every(l=>dot(a,l)<2)){local.add(key(v));break;}}}
 if([...local].some(k=>!glob.has(k)))throw Error("local unsafe");
 for(let j=0;j<k;j++){const v=logical.get(Hnames[j]).map(mod),f=rec.get(key(v)).f;if(U.some(V=>inSpan(v,V))||!glob.has(key(v)))throw Error("strict mux");for(let i=0;i<U.length;i++){
   const V=U[i],qpol=u=>lin(coordinate,u);
   // A mux depends on three exterior bits; singleton and two-bit reservoir cannot express it.
   const Q=basis(V.map(qpol));if(inSpan(f,Q)||inSpan(sub(punit,f),Q))throw Error("mux latent local alias");
  }
  const a=z(D),A=3*j,B=A+1,C=A+2;a[C+1]=1;a[pos.get([A,B].join(","))]=1;a[pos.get([A,C].join(","))]=2;if(key(a)!==key(f))throw Error("mux exact polynomial");}
 const localLost=Y.filter(v=>!local.has(key(v))).length,globalLost=Y.filter(v=>!glob.has(key(v))).length,localPay=phys.filter(row=>row.some(v=>!local.has(key(Y[v])))).length,globalPay=phys.filter(row=>row.some(v=>!glob.has(key(Y[v])))).length;
 // Predeclared all-one exterior modes (not the all-zero true target), legal paid output.
 const t=Array(n).fill(1),ex=bits.map((a,i)=>a.indexOf(t[i])),rval=ext.reduce((v,j,i)=>sub(v,rcoords[j][ex[i]]),anchor.slice()),chosen=z(U.length);for(let i=0;i<n;i++)chosen[ext[i]]=ex[i];for(let j=0;j<m;j++)chosen[Rj[j]]=mOf[j][rval[j]];
 const a=z(q);a[0]=1;for(let i=1;i<q;i++){const j=ownerIdx[i];a[i]=dot(menus[j][chosen[j]],coords(DB[i],U[j]));}for(let j=0;j<U.length;j++)for(let i=0;i<U[j].length;i++)if(dot(a,coords(U[j][i],DB))!==menus[j][chosen[j]][i])throw Error("actual compatible tuple");
 const phi=mon.map(S=>S.every(i=>t[i])?1:0),y=Y.map(v=>dot(a,coords(v,DB))),x=y.map(v=>v===2?0:v);if(y.some((v,i)=>v!==dot(rec.get(key(Y[i])).f,phi)))throw Error("actual mode polynomial");
 for(const row of phys){if(mod(row.reduce((a,i)=>a+y[i],0))!==1)throw Error("actual full affine");if(row.every(i=>glob.has(key(Y[i])))&&(row.some(i=>y[i]===2)||row.reduce((a,i)=>a+y[i],0)!==1))throw Error("global paid certificate");}
 const risk=phys.filter(row=>row.reduce((a,i)=>a+x[i],0)!==1).length;if(risk>globalPay)throw Error("actual risk paid");let Wphys=x.reduce((a,b)=>a+b,0),drop=0;for(let i=0;i<N&&Wphys>N/3;i++)if(x[i]){x[i]=0;Wphys--;drop++;}const defect=phys.filter(row=>row.reduce((a,i)=>a+x[i],0)%2===0).length;if(defect>2*globalPay||Wphys>N/3)throw Error("legal");
 const allzero=materials.map(v=>v[0]);if(allzero.some(v=>v<0||v>1)||phys.some(row=>row.reduce((a,j)=>a+allzero[j],0)!==1))throw Error("analytic target");
 return {k,n,m,N,M,pads,oldGF3Dim:d,affineAnnihilatorRank:kernel.length,syndromeRank:delta,reserve:Rj.length,remaining:0,fullSupport:String(2n**BigInt(n)),polynomialFeatures:D,maxBinaryIdentityDegree:4,stat,strictMux:k,localLostPhysical:localLost,globalLostPhysical:globalLost,localPay,globalPay,allOneExteriorRisk:risk,W:Wphys,D:defect,drop,analyticTrueTargetRows:N};
}
return [run(2),run(4)];