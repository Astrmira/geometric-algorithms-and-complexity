// Fixed sigma star plus one independent nuisance, paid universal subcube.
// Exact maximal-support unsafe-row witnesses, randomized/heavy deterministic acquisition.
// Actual physical nonzero near witness, no raw/full tuple scan.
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
 const n=k+3,m=k+1,d=n+m,q=d+1,unit=[1,...z(d)],zero=z(q),logical=new Map(),rows=[],A=[],res=[],controls=[],rid=[];
 const plus=(a,b)=>a.map((x,i)=>x+b[i]),minus=(a,b)=>a.map((x,i)=>x-b[i]),comp=a=>minus(unit,a),put=(t,v)=>{if(logical.has(t))throw Error("dup");logical.set(t,v);return t;};
 for(const [t,v]of [["F",unit],["a",zero],["b",zero],["c",zero],["Z",zero],["z",zero]])put(t,v);rows.push(["F","a","b"],["F","a","c"],["F","b","c"],["F","Z","z"]);
 for(let i=0;i<n;i++){const a=z(q);a[i+1]=1;A.push(put("A"+i,a));}
 for(let i=0;i<k;i++)controls.push([[0,1],[i+1,1]]);controls.push([[k+1,1],[k+2,1]]);
 for(let j=0;j<m;j++){const c=controls[j].reduce((s,[i,a])=>a===1?plus(s,logical.get(A[i])):minus(s,logical.get(A[i])),zero.slice()),P=z(q);P[n+j+1]=1;const Q=minus(P,c),R=comp(plus(P,Q));const p=put("P"+j,P),qq=put("Q"+j,Q),rr=put("R"+j,R);res.push([p,qq,rr]);rid.push(rows.length);rows.push([p,qq,rr]);
  const terms=[[p,1],[A[controls[j][1][0]],-1],[A[controls[j][0][0]],-1],[qq,-1]];let prev="Z",s=zero;
  for(let i=0;i<terms.length;i++){const [t,sign]=terms[i],u=logical.get(t),ss=sign===1?plus(s,u):minus(s,u),next=i+1===terms.length?"Z":put("S"+j+"_"+i,ss);if(next==="Z"&&ss.some(Boolean))throw Error("signed identity");
   const c=put("C"+j+"_"+i,comp(plus(sign===1?s:ss,u)));if(sign===1)rows.push([prev,t,c],[next,c,"Z"]);else rows.push([next,t,c],[prev,c,"Z"]);s=ss;prev=next;}
 }
 const M=rows.length,phys=[],materials=[],clones=new Map([...logical.keys()].map(t=>[t,[]])),mat=v=>{materials.push(v);return materials.length-1;};
 for(const row of rows)for(let j=0;j<3;j++)phys.push(row.map(t=>{const v=mat(logical.get(t));clones.get(t).push(v);return v;}));
 for(const [t,C]of clones){const e=C.length/3,v=logical.get(t);for(let j=0;j<e;j++)for(let s=0;s<2;s++){const T=s?[C[3*j],C[3*((j+1)%e)+1],C[3*((j+1)%e)+2]]:C.slice(3*j,3*j+3),p=mat(zero),w=mat(comp(v));for(const c of T)phys.push([c,p,w]);}}
 const N=phys.length;if(M!==4+9*(k+1)||N!==21*M||materials.length!==N||phys.some(r=>new Set(r).size!==3)||new Set(phys.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size!==N)throw Error("proper");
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
 const forms=new Map();for(const v of Y)forms.set(key(v),v);const poly=new Map(),masks=mon.map(S=>S.reduce((a,i)=>a|1<<i,0)),stat={distinctForms:forms.size,badForms:0,independentLocalChecks:0,maxSupportBits:0,unsafeRowsQueries:0};
 function bad(a){const terms=a.flatMap((x,i)=>x?[{x,m:masks[i]}]:[]),p=new Map();const add=(m,x)=>{const y=mod((p.get(m)??0)+x);if(y)p.set(m,y);else p.delete(m);};for(const x of terms){add(x.m,-x.x);for(const y of terms)add(x.m|y.m,x.x*y.x);}return p;}
 function pop(a){let n=0;while(a){a&=a-1;n++;}return n;}
 function restrict(p,pins){let Q=new Map();for(let [s,c]of p){let ok=true;for(const [i,b]of pins)if(s&(1<<i)){if(!b){ok=false;break;}s&=~(1<<i);}if(ok){const v=mod((Q.get(s)??0)+c);if(v)Q.set(s,v);else Q.delete(s);}}return Q;}
 const validSupports=new Set([...Array.from({length:k},(_,i)=>1|(1<<(i+1))),(1<<(k+1))|(1<<(k+2))]);
 for(const v of forms.values()){
  const f=lin(coordinate,v),p=bad(f);if(p.size){stat.badForms++;if(p.size!==1||![...p.keys()].every(s=>validSupports.has(s)))throw Error("strict star+nuisance p");}poly.set(key(v),{v,f,p});
  const S=[];for(let i=0;i<n;i++)if(mon.some((T,j)=>f[j]&&T.includes(i)))S.push(i);if(S.length>2)throw Error("strict support");stat.maxSupportBits=Math.max(stat.maxSupportBits,S.length);
  for(const t of all(S.length,2)){const bits0=z(n);S.forEach((i,j)=>bits0[i]=t[j]);const raw=z(q);raw[0]=1;for(let i=0;i<n;i++)raw[i+1]=bits0[i];for(let j=0;j<m;j++)raw[n+j+1]=Number(mod(bits0[controls[j][0][0]]+bits0[controls[j][1][0]])===1);const x=dot(v,raw),phi=mon.map(T=>T.every(i=>bits0[i])?1:0);if(dot(f,phi)!==x)throw Error("independent source polynomial");let pv=0;for(const [mask,c]of p)if(bits0.every((b,i)=>!(mask&(1<<i))||b))pv=mod(pv+c);if(pv!==mod(x*x-x))throw Error("independent violation");stat.independentLocalChecks++;}
 }
 const rp=Y.map(v=>poly.get(key(v)).p);
 function unsafe(pins){stat.unsafeRowsQueries++;const a=rp.map(p=>restrict(p,pins)),out=[];for(let t=0;t<N;t++){const p=phys[t].map(v=>a[v]).find(p=>p.size);if(p){const S=[...p.keys()].sort((a,b)=>pop(b)-pop(a)||a-b)[0];out.push({t,S});}}return out;}
 const U0=unsafe(new Map()),compPins=new Map([[0,0]]),Pstar=unsafe(compPins).length,T=2*Pstar;
 if(Pstar===0||U0.length!==(k+1)*Pstar||U0.length<=T)throw Error("strict comparator");
 let uniqueExact=[],successful=[],cases=new Map();
 for(let i=0;i<n;i++)for(const b of [0,1]){const u=unsafe(new Map([[i,b]])).length;cases.set(i+"|"+b,u);if(u===0)uniqueExact.push([i,b]);if(u<=T)successful.push([i,b]);}
 if(uniqueExact.length||successful.length!==1||key(successful[0])!==key([0,0]))throw Error("strict paid vs exact rank1");
 // Exact success probability of one random row / maximal-support packet / binary-mode choice.
 let good=0,denom=0;for(const {S}of U0){if(pop(S)!==2)throw Error("strict witness degree");for(let i=0;i<n;i++)if(S&(1<<i))for(const b of [0,1]){denom++;if(cases.get(i+"|"+b)<=T)good++;}}
 if(good!==k*Pstar||denom!==4*U0.length)throw Error("exact random success count");
 let nodes=0,rootHeavy=null;
 function find(pins,budget){nodes++;const B=unsafe(pins);if(B.length<=T)return pins;if(!budget)return null;
  const score=z(n);for(const {S}of B)for(let i=0;i<n;i++)if(S&(1<<i))score[i]++;
  const candidates=score.flatMap((s,i)=>2*budget*s>=B.length?[i]:[]);if(candidates.length>2*2*budget)throw Error("mass candidate bound");if(rootHeavy===null)rootHeavy=candidates.slice();
  for(const i of candidates)for(const b of [0,1]){const p=new Map(pins);p.set(i,b);const a=find(p,budget-1);if(a)return a;}return null;
 }
 const pin=find(new Map(),1);if(!pin||pin.size!==1||pin.get(0)!==0||key(rootHeavy)!==key([0]))throw Error("deterministic heavy branch");
 const t=Array(n).fill(1);for(const [i,b]of pin)t[i]=b;const ex=bits.map((a,i)=>a.indexOf(t[i])),rval=ext.reduce((v,j,i)=>sub(v,rcoords[j][ex[i]]),anchor.slice()),chosen=z(U.length);for(let i=0;i<n;i++)chosen[ext[i]]=ex[i];for(let j=0;j<m;j++)chosen[Rj[j]]=mOf[j][rval[j]];
 const a=z(q);a[0]=1;for(let i=1;i<q;i++){const j=ownerIdx[i];a[i]=dot(menus[j][chosen[j]],coords(DB[i],U[j]));}for(let j=0;j<U.length;j++)for(let i=0;i<U[j].length;i++)if(dot(a,coords(U[j][i],DB))!==menus[j][chosen[j]][i])throw Error("actual compatibility");
 const Yval=Y.map(v=>dot(a,coords(v,DB))),x=Yval.map(v=>v===2?0:v),paidSet=new Set(unsafe(pin).map(o=>o.t));
 for(let j=0;j<N;j++){const r=phys[j];if(mod(r.reduce((s,i)=>s+Yval[i],0))!==1)throw Error("actual affine");if(!paidSet.has(j)&&(r.some(i=>Yval[i]===2)||r.reduce((s,i)=>s+Yval[i],0)!==1))throw Error("actual safe row");}
 const Rbad=phys.filter(r=>r.reduce((s,i)=>s+x[i],0)!==1).length;if(Rbad>Pstar||Rbad===0)throw Error("strict paid risk");let Wphys=x.reduce((s,v)=>s+v,0),drop=0;for(let i=0;i<N&&Wphys>N/3;i++)if(x[i]){x[i]=0;Wphys--;drop++;}const defect=phys.filter(r=>r.reduce((s,i)=>s+x[i],0)%2===0).length;if(defect>2*T||defect===0||Wphys>N/3)throw Error("legal");
 const allzero=materials.map(v=>v[0]);if(allzero.some(v=>v<0||v>1)||phys.some(row=>row.reduce((s,i)=>s+allzero[i],0)!==1))throw Error("analytic target");
 return {k,n,m,N,M,canonicalGF3Dim:d,syndromeRank:delta,reserve:Rj.length,remaining:0,fullSupport:String(2n**BigInt(n)),polynomialFeatures:mon.length,stat,initialUnsafeRows:U0.length,comparatorPaid:Pstar,threshold:T,noExactSinglePin:true,exactOnePinCases:2*n,successfulPaidPin:successful,randomOneStepGood:good,randomOneStepTotal:denom,randomProbability:good/denom,deterministicHeavy:rootHeavy,deterministicNodes:nodes,selectedPin:[0,0],actualRisk:Rbad,W:Wphys,D:defect,drop,actualAllRowsChecked:N,analyticTrueTargetRows:N};
}
return [run(8),run(16)];