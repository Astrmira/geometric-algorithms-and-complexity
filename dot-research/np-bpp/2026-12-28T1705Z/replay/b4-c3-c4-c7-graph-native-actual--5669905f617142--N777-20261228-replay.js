// Predeclared analytic prefix-sum canonical carriers, n=8,16.
// Supplied actual packet scopes; all products and owner rows checked.
// Joint compressed syndrome/profile counts, independent transfer; no raw input.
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
 const d=n+1,q=d+1,unit=[1,...z(d)],zero=z(q),logical=new Map(),rows=[],A=[],S=["Z"];
 const plus=(a,b)=>a.map((x,i)=>x+b[i]),comp=a=>a.map((x,i)=>unit[i]-x),put=(t,v)=>{if(logical.has(t))throw Error("dup");logical.set(t,v);return t;};
 for(const [t,v]of [["F",unit],["a",zero],["b",zero],["c",zero],["Z",zero],["z",zero]])put(t,v);
 rows.push(["F","a","b"],["F","a","c"],["F","b","c"],["F","Z","z"]);
 let pref=zero;for(let i=0;i<n;i++){const v=z(q);v[i+1]=1;A.push(put("A"+i,v));pref=plus(pref,v);S.push(put("S"+(i+1),pref));const c=put("C"+i,comp(pref));rows.push([S[i],A[i],c],[S[i+1],c,"Z"]);}
 const p=z(q);p[n+1]=1;put("P",p);put("Q",comp(plus(pref,p)));rows.push([S[n],"P","Q"]);
 const M=rows.length,phys=[],materials=[],clones=new Map([...logical.keys()].map(t=>[t,[]])),mat=v=>{materials.push(v);return materials.length-1;};
 for(const row of rows)for(let i=0;i<3;i++)phys.push(row.map(t=>{const v=mat(logical.get(t));clones.get(t).push(v);return v;}));
 for(const [t,C]of clones){const e=C.length/3,v=logical.get(t);for(let j=0;j<e;j++)for(let k=0;k<2;k++){const T=k?[C[3*j],C[3*((j+1)%e)+1],C[3*((j+1)%e)+2]]:C.slice(3*j,3*j+3),p=mat(zero),w=mat(comp(v));for(const c of T)phys.push([c,p,w]);}}
 const N=phys.length;if(M!==2*n+5||N!==21*M||materials.length!==N||phys.some(r=>new Set(r).size!==3)||new Set(phys.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size!==N)throw Error("proper");
 const degree=z(N),owners=Array.from({length:N},()=>[]);for(let t=0;t<N;t++)for(const v of phys[t]){degree[v]++;owners[v].push(t);}if(degree.some(v=>v!==3))throw Error("cubic");
 const seen=new Set([0]),stack=[0];while(stack.length){const a=stack.pop();for(const v of phys[a])for(const t of owners[v])if(!seen.has(t)){seen.add(t);stack.push(t);}}if(seen.size!==N)throw Error("connected");
 for(const p of [2,3])for(const row of phys)for(let i=0;i<q;i++)if((((row.reduce((s,v)=>s+materials[v][i],0))%p)+p)%p!==(i===0?1:0))throw Error("actual row identity");
 const labels=[],freq=[],lookup=new Map(),ml=[];
 for(const v of materials){const f=((v[0]%2)+2)%2,mask=v.slice(1).reduce((s,x,i)=>s+(((x%2)+2)%2)*2**i,0),chi=v.map((x,i)=>mod((f?-1:1)*((i===0?1:0)-2*x)));
  if(!lookup.has(mask)){lookup.set(mask,labels.length);freq.push(mask);labels.push(chi);}const t=lookup.get(mask);if(key(labels[t])!==key(chi))throw Error("alias");ml.push([t,f]);}
 const Q=basis(labels);if(Q.length!==q)throw Error("Q/labels");
 const F=[...new Set(freq.flatMap(a=>freq.map(c=>a^c)))].sort((a,b)=>a-b),fpos=new Map(F.map((a,j)=>[a,j]));
 const R0=nullspace(Array.from({length:q},(_,j)=>labels.map(v=>v[j])),labels.length);
 const R=basis(R0.flatMap(r=>freq.map(t=>{const v=z(F.length);for(let i=0;i<r.length;i++)v[fpos.get(freq[i]^t)]=mod(v[fpos.get(freq[i]^t)]+r[i]);return v;})));
 const QB=[],Qi=[];for(let i=0;i<labels.length;i++)if(!inSpan(labels[i],basis(QB))){QB.push(labels[i]);Qi.push(i);}
 const fsCache=new Map();function fs(a){if(!fsCache.has(a)){const v=z(F.length);v[fpos.get(a)]=1;fsCache.set(a,reduce(v,R));}return fsCache.get(a);}
 const sigs=Qi.map(i=>fs(freq[i])),SB=basis(sigs);if(SB.length!==q)throw Error("injection");
 const PP=Qi.map(i=>Qi.map(j=>fs(freq[i]^freq[j]))),cc=new Map(),sc=new Map(),ms=new Map();
 function C(v){let k=key(v);if(!cc.has(k)){let a=coords(v,QB);if(!a)throw Error("Q coord");cc.set(k,a);}return cc.get(k);}
 function sig(v){let k=key(v);if(!sc.has(k))sc.set(k,lin(sigs,C(v)));return sc.get(k);}
 function ps(v,w){const k=[key(v),key(w)].sort().join("|");if(!ms.has(k)){const a=C(v),b=C(w);let t=z(F.length);for(let i=0;i<q;i++)for(let j=0;j<q;j++)if(a[i]&&b[j])t=add(t,scale(PP[i][j],mod(a[i]*b[j])));ms.set(k,t);}return ms.get(k);}

 // Supplied analytic packet bank, independently checked product closure.
 const U=Array.from({length:n},(_,i)=>basis([unit,labels[lookup.get(2**i)]]));U.push(basis([unit,labels[lookup.get(1)],labels[lookup.get(2)]]));
 const product=U.map(V=>V.flatMap(a=>V.map(b=>{const c=coords(ps(a,b),sigs);if(!c)throw Error("not actual product");const p=coords(lin(QB,c),V);if(!p)throw Error("not closed");return p;})));
 const B=basis(U.flat()),LJ=U.map(V=>{const B=[unit],L=[];for(const v of V)if(!inSpan(v,basis(B))){B.push(v);L.push(v);}return L;}),cols=LJ.flat(),ker=nullspace(Array.from({length:q-1},(_,i)=>cols.map(v=>v[i+1])),cols.length),rhs=ker.map(a=>{const v=lin(cols,a);if(v.slice(1).some(Boolean))throw Error("K offset");return v[0];});
 if(ker.length!==2||B.length!==n+1)throw Error("overlap rank");
 const Krows=phys.map(r=>r.every(v=>inSpan(labels[ml[v][0]],[unit]))),retained=new Set(phys.flatMap((_,i)=>Krows[i]?[i]:[])),owned=U.map(V=>{const ok=labels.map(a=>inSpan(a,V)),L=[];for(let i=0;i<N;i++)if(!retained.has(i)&&phys[i].every(v=>ok[ml[v][0]])){retained.add(i);L.push(i);}return L;});
 const read=(c,f)=>c===0?-1:(c===2?1:0)^f;
 const menus=U.map((V,j)=>all(V.length).filter(l=>dot(l,coords(unit,V))===1&&product[j].every((p,t)=>dot(l,p)===mod(l[Math.floor(t/V.length)]*l[t%V.length]))&&owned[j].every(t=>{const x=phys[t].map(v=>{const [i,f]=ml[v];return read(dot(l,coords(labels[i],V)),f);});return x.every(x=>x>=0)&&x.reduce((a,b)=>a+b,0)===1;})));
 if(menus.some((M,j)=>M.length!==(j<n?2:3)))throw Error("mode count");
 const source=menus.map((M,j)=>M.map(l=>j<n?[read(dot(l,coords(labels[lookup.get(2**j)],U[j])),0)]:[read(dot(l,coords(labels[lookup.get(1)],U[j])),0),read(dot(l,coords(labels[lookup.get(2)],U[j])),0)]));
 const offs=[];let o=0;for(const L of LJ){offs.push(o);o+=L.length;}
 const con=menus.map((M,j)=>M.map(l=>ker.map(a=>LJ[j].reduce((s,v,i)=>mod(s+a[offs[j]+i]*dot(l,coords(v,U[j]))),0)))),ref=con.map(M=>M[0]),target=ref.reduce((a,b)=>sub(a,b),rhs.slice()),dif=con.map((M,j)=>M.map(a=>sub(a,ref[j]))),DD=basis(dif.flat()),de=DD.length,goal=key(coords(target,DD)),shifts=dif.map(M=>M.map(v=>coords(v,DD)));
 if(de!==2)throw Error("effective rank");
 const residual=basis(labels.map(v=>reduce(v,B)));if(residual.length!==1)throw Error("residual");
 const DB=[unit],ownerIdx=[-1];for(let j=0;j<U.length;j++)for(const v of LJ[j])if(!inSpan(v,basis(DB))){DB.push(v);ownerIdx.push(j);}
 const BD=DB.length;for(const v of labels)if(!inSpan(v,basis(DB))){DB.push(v);ownerIdx.push(-2);}if(DB.length!==q||BD!==n+1)throw Error("full basis");
 const ac=labels.map(v=>coords(v,DB)),yc=ml.map(([i,f])=>ac[i].map((x,k)=>mod(2*(k===0?1:0)-2*(f?2:1)*x))),values=menus.map((M,j)=>M.map(l=>DB.slice(1,BD).map((a,i)=>ownerIdx[i+1]===j?dot(l,coords(a,U[j])):0)));
 const residualRows=new Map(),fixedRows=new Map();
 for(const row of phys){const A=row.map(v=>yc[v]).sort((a,b)=>key(a).localeCompare(key(b)));if(key(A.reduce((a,b)=>add(a,b),z(q)))!==key(unit))throw Error("row affine");const M=A.some(a=>a[BD])?residualRows:fixedRows,k=A.map(key).join("|");if(!M.has(k))M.set(k,{A,w:0});M.get(k).w++;}
 const blocks=[{rows:[...residualRows.values()],r:1},...[...fixedRows.values()].map(a=>({rows:[a],r:0}))];
 const tables=[];for(const C of blocks){const mass=C.rows.reduce((a,g)=>a+g.w,0),P=basis(C.rows.flatMap(g=>g.A.map(a=>a.slice(1,BD)))),s=P.length,R=C.rows.map(g=>({A:g.A.map(a=>({c:a[0],a:s?coords(a.slice(1,BD),P):[],z:a[BD]})),w:g.w}));
  const support=new Set();for(const a of P)for(let i=0;i<a.length;i++)if(a[i]&&ownerIdx[i+1]>=0)support.add(ownerIdx[i+1]);
  const joint=menus.map((M,j)=>M.map((l,m)=>[...shifts[j][m],...P.map(a=>dot(a,values[j][m]))])),orient=C.r?[0,1,2]:[0],table=new Map(),den=BigInt(mass)**BigInt(orient.length-1);
  for(const a of all(s)){const counts=orient.map(z0=>R.reduce((sum,g)=>{const x=g.A.map(v=>mod(v.c+dot(v.a,a)+v.z*z0));return sum+g.w*Number(x.some(a=>a===2)||x.reduce((a,b)=>a+b,0)!==1);},0));const k=counts.indexOf(Math.min(...counts));table.set(key(a),{zero:counts[0],min:counts[k],z:orient[k],product:counts.reduce((a,b)=>a*BigInt(b),1n)});}
  tables.push({B:P,s,mass,support:support.size,den,joint,table,C});
 }
 const common=tables.reduce((a,b)=>a*b.den,1n),memo=new Map(),stat={DPcalls:0,maxStates:0,profileCells:0,independentTransferChecks:0,n8BruteChecks:0};
 function profile(T,i,pin){
  const K=i+"|"+pin.join(",");if(memo.has(K))return memo.get(K);
  let D=new Map([[key(z(de+T.s)),{a:z(de+T.s),c:1n}]]);
  for(let j=0;j<U.length;j++){const E=new Map();for(const {a,c}of D.values())for(const m of pin[j]<0?menus[j].map((_,i)=>i):[pin[j]]){const b=add(a,T.joint[j][m]),k=key(b);if(!E.has(k))E.set(k,{a:b,c:0n});E.get(k).c+=c;}D=E;stat.maxStates=Math.max(stat.maxStates,D.size);}
  const C=new Map();for(const {a,c}of D.values())if(key(a.slice(0,de))===goal)C.set(key(a.slice(de)),c);
  // independent source-specific transfer: all A bits, only not both first
  // two; pins of overlap packet constrain those two exact bit states.
  const allowed=Array.from({length:n},(_,j)=>pin[j]<0?[0,1]:source[j][pin[j]].slice());let X=new Map();
  for(const a of [[0,0],[0,1],[1,0]])if(allowed[0].includes(a[0])&&allowed[1].includes(a[1])&&(pin[n]<0||key(a)===key(source[n][pin[n]]))){
   const v=add(T.joint[0][source[0].findIndex(x=>x[0]===a[0])].slice(de),T.joint[1][source[1].findIndex(x=>x[0]===a[1])].slice(de)),k=key(v);X.set(k,{a:v,c:(X.get(k)?.c??0n)+1n});
  }
  for(let i=2;i<n;i++){const Y=new Map();for(const {a,c}of X.values())for(const bit of allowed[i]){const v=add(a,T.joint[i][source[i].findIndex(x=>x[0]===bit)].slice(de)),k=key(v);if(!Y.has(k))Y.set(k,{a:v,c:0n});Y.get(k).c+=c;}X=Y;}
  if(T.joint[n].some(a=>a.slice(de).some(Boolean)))throw Error("overlap packet extra B coordinate");
  if(X.size!==C.size||[...C].some(([k,v])=>v!==X.get(k)?.c))throw Error("independent profile distribution compare");
  stat.independentTransferChecks++;
  if(n===8&&pin.every(a=>a<0)){const R=new Map();for(const a of all(n,2)){if(a[0]&&a[1])continue;let v=z(T.s);for(let i=0;i<n;i++)v=add(v,T.joint[i][source[i].findIndex(x=>x[0]===a[i])].slice(de));const k=key(v);R.set(k,(R.get(k)??0n)+1n);}if(R.size!==C.size||[...C].some(([k,v])=>v!==R.get(k)))throw Error("N8 brute");stat.n8BruteChecks++;}
  memo.set(K,C);stat.DPcalls++;stat.profileCells+=C.size;return C;
 }
 function query(pin,kind){let C=null,N=0n;for(let i=0;i<tables.length;i++){const T=tables[i],P=profile(T,i,pin),c=[...P.values()].reduce((a,b)=>a+b,0n);if(C===null)C=c;else if(C!==c)throw Error("common mass");for(const [k,v]of P){const r=T.table.get(k),w=kind==="zero"?BigInt(r.zero):kind==="min"?BigInt(r.min):r.product*(common/T.den);N+=w*v;}}return {C,N};}
 const none=z(U.length).map(()=>-1),base=query(none,"zero");if(base.C!==3n*2n**BigInt(n-2))throw Error("mode count");
 function finish(kind){let pin=none.slice(),cur=query(pin,kind),initial=cur;for(let i=0;i<U.length;i++){let best=null,children=[];for(let j=0;j<menus[i].length;j++){const p=pin.slice();p[i]=j;const v=query(p,kind);children.push(v);if(v.C>0n&&(!best||v.N*best.C<best.N*v.C))best={...v,j};}if(!best||children.reduce((s,v)=>s+v.C,0n)!==cur.C||children.reduce((s,v)=>s+v.N,0n)!==cur.N||best.N*cur.C>cur.N*best.C)throw Error("CE");pin[i]=best.j;cur=best;}
  const V=z(q);V[0]=1;for(let j=0;j<U.length;j++)for(let i=1;i<BD;i++)if(ownerIdx[i]===j)V[i]=values[j][pin[j]][i-1];let pred=0;
  for(const T of tables){const a=T.B.map(p=>dot(p,V.slice(1,BD))),v=T.table.get(key(a));if(T.C.r)V[BD]=kind==="zero"?0:v.z;pred+=kind==="zero"?v.zero:v.min;}
  for(let j=0;j<U.length;j++)for(let i=0;i<U[j].length;i++)if(dot(V,coords(U[j][i],DB))!==menus[j][pin[j]][i])throw Error("global consistency");
  const y=yc.map(a=>dot(a,V)),R=phys.filter(r=>r.some(i=>y[i]===2)||r.reduce((s,i)=>s+y[i],0)!==1).length;if(R!==pred)throw Error("risk");let clamp=0;const x=y.map((a,i)=>{if(a===2){if(owners[i].some(t=>retained.has(t)))throw Error("nonbinary retained");clamp++;return 0;}return a;});if([...retained].some(t=>phys[t].reduce((s,i)=>s+x[i],0)!==1))throw Error("retained");
  let W=x.reduce((a,b)=>a+b,0),drop=0;for(let i=0;i<N&&W>N/3;i++)if(x[i]){x[i]=0;W--;drop++;}const D=phys.filter(r=>r.reduce((s,i)=>s+x[i],0)%2===0).length;if(D>2*R||W>N/3)throw Error("legal");
  const den=kind==="H"?common:1n;return {kind,mean:Number(initial.N)/Number(initial.C*den),initial:[String(initial.N),String(initial.C*den)],R,W,D,clamp,drop};}
 const policy=["zero","min","H"].map(finish);
 const sparseTargets=[z(q),z(q),...Array.from({length:n},()=>z(q))];for(const a of sparseTargets)a[0]=1;sparseTargets[1][q-1]=1;for(let i=0;i<n;i++)sparseTargets[i+2][i+1]=1;for(const a of sparseTargets){const x=materials.map(v=>v.reduce((s,c,j)=>s+c*a[j],0));if(x.some(v=>v!==0&&v!==1)||phys.some(r=>r.reduce((s,j)=>s+x[j],0)!==1)||x.reduce((s,v)=>s+v,0)!==N/3)throw Error('analytic sparse target');}
 return {n,N,M,dGF2:d,dGF3:d,Qdim:q,labels:labels.length,pairFreq:F.length,productExcess:F.length-R.length-q,packets:U.length,menuSizes:menus.map(a=>a.length),syndrome:ker.length,eff:de,uniformCount:String(base.C),covered:retained.size,residual:{mass:tables[0].mass,support:tables[0].support,profileRank:tables[0].s,orientations:3},maxFixedProfile:Math.max(...tables.slice(1).map(T=>T.s)),maxFixedSupport:Math.max(...tables.slice(1).map(T=>T.support)),groups:tables.length,analyticCanonicalTargets:sparseTargets.length,analyticTargetRowChecks:sparseTargets.length*N,stat,policy};
}
return [run(8),run(16)];