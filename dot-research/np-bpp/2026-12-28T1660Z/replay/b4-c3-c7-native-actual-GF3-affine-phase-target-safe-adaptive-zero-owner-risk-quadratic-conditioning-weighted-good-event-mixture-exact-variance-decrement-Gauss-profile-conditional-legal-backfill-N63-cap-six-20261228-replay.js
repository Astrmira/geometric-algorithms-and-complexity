// Standalone predeclared adaptive zero-risk quadratic conditioning controls.
// Pure ECMAScript BigInt, no raw input; exact count and variance checks.
function run(){
// Predeclared analytic GF3 owner-phase Rayleigh controls; no raw.
"use strict";
const mod=x=>((x%3)+3)%3,z=d=>Array(d).fill(0),add=(a,b)=>a.map((x,i)=>mod(x+b[i])),sub=(a,b)=>a.map((x,i)=>mod(x-b[i])),scale=(a,c)=>a.map(x=>mod(x*c)),key=a=>a.join("");
function solve(A,b,n){
 const B=A.map((r,i)=>[...r,mod(b[i])]);let r=0,ps=[];
 for(let j=0;j<n;j++){let i=B.findIndex((a,k)=>k>=r&&a[j]);if(i<0)continue;[B[i],B[r]]=[B[r],B[i]];if(B[r][j]===2)B[r]=scale(B[r],2);
  for(let k=0;k<B.length;k++)if(k!==r&&B[k][j])B[k]=sub(B[k],scale(B[r],B[k][j]));ps.push(j);r++;}
 if(B.some(a=>a.slice(0,n).every(x=>!x)&&a[n]))return null;
 const f=Array.from({length:n},(_,i)=>i).filter(i=>!ps.includes(i)),p=z(n);for(let i=0;i<r;i++)p[ps[i]]=B[i][n];
 const K=f.map(j=>{const v=z(n);v[j]=1;for(let i=0;i<r;i++)v[ps[i]]=mod(-B[i][j]);return v;});
 return {p,K,d:K.length};
}
function inventory(n,offs){return {name:"cyclic"+n+"-"+offs.join(""),rows:Array.from({length:n},(_,i)=>offs.map(x=>(x+i)%n)),n,pins:[]};}
function force63(){
 const logical=[["F","a","b"],["F","a","c"],["F","b","c"]],cl=new Map([["F",[]],["a",[]],["b",[]],["c",[]]]),rows=[];
 let n=0;for(const r of logical)for(let k=0;k<3;k++)rows.push(r.map(x=>{const v=n++;cl.get(x).push(v);return v;}));
 const pp=[];
 for(const [x,C]of cl){const d=C.length/3;for(let i=0;i<d;i++)for(let j=0;j<2;j++){
  const T=j?[C[3*i],C[3*((i+1)%d)+1],C[3*((i+1)%d)+2]]:C.slice(3*i,3*i+3),p=n++,q=n++;pp.push([p,0]);for(const v of T)rows.push([v,p,q]);
 }}
 return [{name:"force63-full",rows,n,pins:[]},{name:"force63-private-pins",rows,n,pins:pp},{name:"force63-all-canonical-pins",rows,n,pins:[...pp,...[...cl].map(([x,v])=>[v[0],x==="F"?1:0])]}];
}
const specs=[inventory(6,[0,1,2]),inventory(6,[0,1,3]),inventory(9,[0,1,5]),...force63()];
function make(S){
 const {n,rows,pins}=S,A=rows.map(r=>Array.from({length:n},(_,i)=>r.includes(i)?1:0)),B=Array(n).fill(1);for(const [i,c]of pins){const a=z(n);a[i]=1;A.push(a);B.push(c);}
 const ch=solve(A,B,n);if(!ch)return null;
 const d=ch.d,y=ch.p.map((c,i)=>[c,...ch.K.map(v=>v[i])]),degree=z(n),owners=Array.from({length:n},()=>[]);
 for(let r=0;r<n;r++)for(const v of rows[r]){degree[v]++;owners[v].push(r);}if(degree.some(x=>x!==3)||new Set(rows.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size!==n)throw Error("proper");
 // Scalar S_r = sum actual squared affine values; symmetric matrix row-major,
 // linear and constant slots. Canonical q up to nonzero scalar.
 function sq(a){const [c,...v]=a,M=v.flatMap(x=>v.map(y=>mod(x*y))),l=v.map(x=>mod(2*c*x));return [mod(c*c),...l,...M];}
 const scalars=rows.map(r=>r.reduce((a,i)=>add(a,sq(y[i])),z(1+d+d*d))),dict=new Map();let constCost=0;
 for(const O of owners)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
  let v=sub(scalars[O[i]],scalars[O[j]]),p=v.findIndex(x=>x!==0);if(p<0)continue;if(p===0&&v.slice(1).every(x=>!x)){constCost++;continue;}
  if(v[p]===2)v=scale(v,2);const k=key(v);if(!dict.has(k))dict.set(k,{p:v,w:0});dict.get(k).w++;
 }
 return {ch,y,scalars,dict:[...dict.values()],constCost,owners};
}
const data=specs.map(S=>{const X=make(S);return {name:S.name,n:S.n,consistent:!!X,d:X?.ch.d,qdict:X?.dict.length,constCost:X?.constCost,ownerPairWeight:X?.dict.reduce((a,v)=>a+v.w,0)};});

// Exact Z[omega] Gaussian sums, active-coordinate independent verification.
const pow3=n=>3n**BigInt(n), omega=[[1n,0n],[0n,1n],[-1n,-1n]];
const cmul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]-a[1]*b[1]];
function compact(p,d){
 const I=[];for(let i=0;i<d;i++)if(p[1+i]||p.slice(1+d+i*d,1+d+(i+1)*d).some(Boolean))I.push(i);
 return {c:p[0],l:I.map(i=>p[1+i]),A:I.map(i=>I.map(j=>p[1+d+i*d+j])),I};
}
function gauss(c,l,A){
 l=l.slice();A=A.map(r=>r.slice());let n=l.length,res=[1n,0n];
 while(n){
  let j=A.findIndex((r,i)=>r[i]);if(j<0){
   let i=-1,k=-1;outer:for(let x=0;x<n;x++)for(let y=x+1;y<n;y++)if(A[x][y]){i=x;k=y;break outer;}
   if(i<0){if(l.some(Boolean))return [0n,0n];res=cmul(res,omega[c]);return res.map(v=>v*pow3(n));}
   for(let x=0;x<n;x++)A[x][i]=mod(A[x][i]+A[x][k]);
   for(let x=0;x<n;x++)A[i][x]=mod(A[i][x]+A[k][x]);
   l[i]=mod(l[i]+l[k]);j=i;
  }
  const a=A[j][j],u=l[j],b=A[j],ix=Array.from({length:n},(_,i)=>i).filter(i=>i!==j);
  if(!a)throw Error("zero pivot");
  c=mod(c-a*u*u);
  l=ix.map(i=>mod(l[i]-a*u*b[i]));
  A=ix.map(i=>ix.map(k=>mod(A[i][k]-a*b[i]*b[k])));
  res=cmul(res,a===1?[1n,2n]:[-1n,-2n]);n--;
 }
 return cmul(res,omega[c]);
}
const enc=x=>x.reduce((a,v,i)=>a+v*3**i,0),dec=(v,m)=>Array.from({length:m},(_,i)=>Math.floor(v/3**i)%3);
function profile(bank,J,d,brute=false){
 const m=J.length,L=3**m;if(!m)return [pow3(d)];
 const I=[...new Set(J.flatMap(j=>bank[j].I))].sort((a,b)=>a-b),k=I.length,ix=new Map(I.map((x,i)=>[x,i]));
 const P=J.map(j=>{const {c,l,A,I}=bank[j],ll=z(k),B=Array.from({length:k},()=>z(k));for(let i=0;i<I.length;i++){ll[ix.get(I[i])]=l[i];for(let t=0;t<I.length;t++)B[ix.get(I[i])][ix.get(I[t])]=A[i][t];}return [c,ll,B];});
 const chars=Array.from({length:L},(_,a)=>dec(a,m)),F=chars.map(v=>{
  let c=0,l=z(k),A=Array.from({length:k},()=>z(k));for(let j=0;j<m;j++)if(v[j]){c=mod(c+v[j]*P[j][0]);for(let i=0;i<k;i++){l[i]=mod(l[i]+v[j]*P[j][1][i]);for(let t=0;t<k;t++)A[i][t]=mod(A[i][t]+v[j]*P[j][2][i][t]);}}
  return gauss(c,l,A);
 });
 const outside=pow3(d-k),div=BigInt(L),O=chars.map(a=>{
  let re=0n,im=0n;for(let i=0;i<L;i++){const u=cmul(F[i],omega[mod(-chars[i].reduce((s,v,j)=>s+v*a[j],0))]);re+=u[0];im+=u[1];}
  if(im||re%div||re<0n)throw Error("DFT count");return re/div*outside;
 });
 if(O.reduce((a,b)=>a+b,0n)!==pow3(d))throw Error("count sum");
 if(brute){
  let B=Array(L).fill(0);
  const P2=P.map(([c,l,A])=>{const terms=[];for(let i=0;i<k;i++){if(l[i])terms.push([l[i],i,-1]);for(let t=i;t<k;t++){const a=mod((i===t?1:2)*A[i][t]);if(a)terms.push([a,i,t]);}}return [c,terms];});
  const v=z(k),total=3**k;for(let i=0;i<total;i++){
   let q=0;for(let j=0;j<m;j++){let c=P2[j][0];for(const [a,i,t]of P2[j][1])c+=a*v[i]*(t<0?1:v[t]);q+=mod(c)*3**j;}B[q]++;
   for(let a=0;a<k;a++){if(++v[a]<3)break;v[a]=0;}
  }
  if(O.some((x,i)=>x!==BigInt(B[i])*outside))throw Error("independent profile mismatch");
 }
 return O;
}
function makeCounter(bank,d,brute=false){
 const cache=new Map();let calls=0,bruteCalls=0,profiles=0;
 function get(J,a){
  const A=new Map();for(let i=0;i<J.length;i++){if(A.has(J[i])&&A.get(J[i])!==a[i])return 0n;A.set(J[i],a[i]);}
  const K=[...A.keys()].sort((a,b)=>a-b),key=K.join(",");
  if(!cache.has(key)){let O=profile(bank,K,d,brute);cache.set(key,O);calls++;profiles+=O.length;if(brute)bruteCalls++;}
  return cache.get(key)[enc(K.map(j=>A.get(j)))];
 }
 return {get,stats:()=>({calls,bruteCalls,profiles})};
}
function gram(X,d){const bank=X.dict.map(q=>compact(q.p,d)),F=[[-1,0],...bank.flatMap((_,i)=>[[i,1],[i,2]])],m=F.length,C=makeCounter(bank,d,true),H=Array.from({length:m},()=>Array(m).fill(0n)),G=H.map(r=>r.slice());let total=X.dict.reduce((a,b)=>a+b.w,X.constCost);
 for(let i=0;i<m;i++)for(let j=i;j<m;j++){let J=[],a=[];for(const k of [i,j])if(F[k][0]>=0){J.push(F[k][0]);a.push(F[k][1]);}
  const h=C.get(J,a);let g=BigInt(total)*h;for(let k=0;k<bank.length;k++)g-=BigInt(X.dict[k].w)*C.get([...J,k],[...a,0]);
  H[i][j]=H[j][i]=h;G[i][j]=G[j][i]=g;
 }
 return {H,G,F,stats:C.stats()};
}
// Verify actual physical owner reconstruction and targeted trim.
function physical(S,X,v){
 const y=X.y.map(a=>mod(a[0]+a.slice(1).reduce((s,x,i)=>s+x*v[i],0))),Sval=S.rows.map(r=>mod(r.reduce((s,k)=>s+y[k]*y[k],0)));
 const own=S.rows.map((r,j)=>r.map(i=>mod(y[i]+Sval[j]-1)));
 for(let j=0;j<S.n;j++)if(mod(S.rows[j].reduce((s,i)=>s+y[i],0))!==1||own[j].some(x=>x===2)||own[j].reduce((a,b)=>a+b,0)!==1)throw Error("physical GF3 onehot");
 let M=0,rawQ=0,x=X.owners.map((O,i)=>{const a=O.map(r=>own[r][S.rows[r].indexOf(i)]);for(let j=0;j<3;j++)for(let k=j+1;k<3;k++)rawQ+=+(a[j]!==a[k]);const s=a.reduce((a,b)=>a+b,0);if(s===1||s===2)M++;return +(s>=2);});
 const d=v.length,evalq=p=>mod(p[0]+v.reduce((s,x,i)=>s+x*p[1+i]+x*v.reduce((t,z,j)=>t+z*p[1+d+i*d+j],0),0)),q=X.constCost+X.dict.reduce((s,{p,w})=>s+w*Number(evalq(p)!==0),0);
 if(q!==rawQ||q!==2*M)throw Error("owner weight");
 const pot=()=>S.rows.reduce((s,r)=>s+Math.abs(1-r.reduce((s,i)=>s+x[i],0)),0);
 if(pot()>M)throw Error("potential");let W=x.reduce((a,b)=>a+b,0),del=0;
 while(W>S.n/3){const r=S.rows.find(r=>r.reduce((s,i)=>s+x[i],0)>=2);if(!r)throw Error("no overfull");const old=pot(),i=r.find(i=>x[i]);x[i]=0;W--;del++;if(pot()>old+1)throw Error("trim");}
 const D=S.rows.reduce((s,r)=>s+Number(r.reduce((t,i)=>t+x[i],0)%2===0),0);
 if(3*D>2*q||3*del>M||W>S.n/3||S.pins.some(([i,c])=>y[i]!==c))throw Error("physical D");
 return {q,M,W,D,del,exactRows:S.rows.filter(r=>r.reduce((s,i)=>s+x[i],0)===1).length,x};
}
function restrict(p,d,fixed,rem){
 const c0=p[0],l=p.slice(1,1+d),A=Array.from({length:d},(_,i)=>p.slice(1+d+i*d,1+d+(i+1)*d));
 let c=c0;for(const [i,x]of fixed){c+=l[i]*x;for(const [j,y]of fixed)c+=A[i][j]*x*y;}
 return [mod(c),...rem.map(i=>mod(l[i]+2*[...fixed].reduce((a,[j,x])=>a+A[i][j]*x,0))),...rem.flatMap(i=>rem.map(j=>A[i][j]))];
}

// Zero-support-only Gauss: exact count of all selected polynomial equalities.
// Use linear dependence reduction on coefficient vectors (safe specifically
// for all-zero queried profiles), then sum only the zero Fourier cell.
function independent(P){
 const B=new Map();for(let v of P){v=v.slice();for(let j=0;j<v.length;j++)if(v[j]){if(B.has(j)){const b=B.get(j),a=v[j];v=v.map((x,i)=>mod(x-a*b[i]));}else{if(v[j]===2)v=v.map(x=>mod(2*x));B.set(j,v);break;}}}return [...B.values()];
}
function zeroGauss(P,d){
 P=independent(P);let m=P.length;if(m===0)return pow3(d);
 const I=[...new Set(P.flatMap(p=>compact(p,d).I))].sort((a,b)=>a-b),k=I.length;
 const T=P.map(p=>restrict(p,d,new Map(),I)),L=1+k+k*k,total=3**m;
 if(m>12)throw Error("declared Gauss rank cap unexpectedly exceeded");
 let re=0n,im=0n;
 for(let a=0;a<total;a++){const v=dec(a,m),p=z(L);for(let j=0;j<m;j++)if(v[j])for(let i=0;i<L;i++)p[i]=mod(p[i]+v[j]*T[j][i]);
  const [x,y]=gauss(p[0],p.slice(1,1+k),Array.from({length:k},(_,i)=>p.slice(1+k+i*k,1+k+(i+1)*k)));re+=x;im+=y;
 }
 const div=pow3(m);if(im||re%div||re<0n)throw Error("zero Gauss exact");
 return re/div*pow3(d-k);
}
function evalPoly(p,v){const d=v.length;let s=p[0];for(let i=0;i<d;i++){s+=v[i]*p[1+i];for(let j=0;j<d;j++)s+=v[i]*v[j]*p[1+d+i*d+j];}return mod(s);}
function makeZeroOracle(X,FIX=new Map()){
 const d=X.ch.d,split=d===19?[17,18].filter(i=>!FIX.has(i)):[],A=[],stats={requests:0,cacheHits:0,localGauss:0,localDirectCells:0,maxComp:0,maxLocalDegree:0,splitCells:3**split.length};
 for(let code=0;code<3**split.length;code++){
  const fixed=new Map(FIX);split.forEach((i,j)=>fixed.set(i,dec(code,split.length)[j]));
  const rem=Array.from({length:d},(_,i)=>i).filter(i=>!fixed.has(i)),r=rem.length,poly=X.dict.map(({p,w})=>({p:restrict(p,d,fixed,rem),w})),parent=Array.from({length:r},(_,i)=>i),find=i=>parent[i]===i?i:parent[i]=find(parent[i]),constStatus=new Map(),non=[];
  for(let j=0;j<poly.length;j++){const I=compact(poly[j].p,r).I;if(!I.length){constStatus.set(j,poly[j].p[0]);continue;}for(const i of I)parent[find(i)]=find(I[0]);non.push({j,I});}
  const comps=new Map();for(let i=0;i<r;i++){const j=find(i);if(!comps.has(j))comps.set(j,{I:[],Q:new Map(),cache:new Map()});comps.get(j).I.push(i);}
  const where=new Map();
  for(const {j,I}of non){const k=find(I[0]);if(I.some(i=>find(i)!==k))throw Error("component");comps.get(k).Q.set(j,restrict(poly[j].p,r,new Map(),comps.get(k).I));where.set(j,k);}
  for(const C of comps.values()){
   const d=C.I.length;stats.maxComp=Math.max(stats.maxComp,d);if(d>8)throw Error("measured comp cap");
   C.points=Array.from({length:3**d},(_,k)=>dec(k,d));C.mask=new Map();
   for(const [j,p]of C.Q){let m=0n;for(let i=0;i<C.points.length;i++)if(evalPoly(p,C.points[i])===0)m|=1n<<BigInt(i);C.mask.set(j,m);}
  }
  A.push({comps,where,constStatus});
 }
 const outerCache=new Map();
 function count(J){
  J=[...new Set(J)].sort((a,b)=>a-b);const key=J.join(",");stats.requests++;
  if(outerCache.has(key)){stats.cacheHits++;return outerCache.get(key);}
  let total=0n;
  for(const B of A){if(J.some(j=>B.constStatus.has(j)&&B.constStatus.get(j)!==0))continue;
   const CJs=new Map();for(const j of J)if(B.where.has(j)){const k=B.where.get(j);if(!CJs.has(k))CJs.set(k,[]);CJs.get(k).push(j);}
   let result=1n;
   for(const [k,C]of B.comps){const local=CJs.get(k)??[],lkey=local.join(",");
    if(!local.length){result*=pow3(C.I.length);continue;}
    if(!C.cache.has(lkey)){
     const z=zeroGauss(local.map(j=>C.Q.get(j)),C.I.length);
     let m=(1n<<BigInt(C.points.length))-1n;for(const j of local)m &= C.mask.get(j);let v=0n;while(m){m&=m-1n;v++;}
     if(v!==z)throw Error("independent local zero profile");
     C.cache.set(lkey,z);stats.localGauss++;stats.localDirectCells+=C.points.length;stats.maxLocalDegree=Math.max(stats.maxLocalDegree,local.length);
    }result*=C.cache.get(lkey);if(!result)break;
   }total+=result;
  }
  outerCache.set(key,total);return total;
 }
 return {count,stats};
}
const threshold=S=>BigInt(S.n/3),cap=6;
function mean(X,O,J){const C=O.count(J),W=BigInt(X.constCost+X.dict.reduce((s,v)=>s+v.w,0));let q=W*C;for(let j=0;j<X.dict.length;j++)q-=BigInt(X.dict[j].w)*O.count([...J,j]);return {C,q};}
function step(X,O,J){
 const C=O.count(J),W=BigInt(X.constCost+X.dict.reduce((s,v)=>s+v.w,0)),N=X.dict.length;
 if(!C)return {C,q:0n,q2:0n,candidates:[],empty:true};
 const a=Array.from({length:N},(_,j)=>O.count([...J,j])),aa=Array.from({length:N},()=>Array(N).fill(0n)),w=X.dict.map(v=>BigInt(v.w));
 const E=a.reduce((s,v,j)=>s+w[j]*v,0n),q=W*C-E;
 let E2=0n;for(let i=0;i<N;i++)for(let j=i;j<N;j++){const v=O.count([...J,i,j]);aa[i][j]=aa[j][i]=v;E2+=(i===j?1n:2n)*w[i]*w[j]*v;}
 const q2=W*W*C-2n*W*E+E2,varNum=q2*C-q*q;
 if(varNum<0n)throw Error("variance");
 const candidates=a.map((c,j)=>({j,C:c,q:W*c-aa[j].reduce((s,v,i)=>s+w[i]*v,0n)}));
 // exact covariance-mixture identity; total good event weight E, numerator sum_j w_j q_cond_j.
 const mixC=candidates.reduce((s,v,j)=>s+w[j]*v.C,0n),mixQ=candidates.reduce((s,v,j)=>s+w[j]*v.q,0n);
 if(mixC!==E||mixQ!==W*E-E2)throw Error("mixture count");
 if(E&&q*E-C*mixQ!==varNum)throw Error("variance drop identity");
 return {C,q,q2,varNum,candidates,mixC,mixQ};
}
const output=[];
for(const S of specs){
 const X=make(S),O=makeZeroOracle(X),J=[],log=[];let status="",R;
 for(let k=0;;k++){
  R=step(X,O,J);const {C,q,varNum,candidates,mixC,mixQ}=R;
  if(!C){status="empty-exact-only";break;}
  const meanRatio=Number(q)/Number(C),variance=Number(varNum)/Number(C*C);
  const L={k,J:J.slice(),C:String(C),q:String(q),q2:String(R.q2),mean:meanRatio,varNumerator:String(varNum),variance,mixC:String(mixC),mixQ:String(mixQ)};
  log.push(L);
  if(q<threshold(S)*C){status="threshold";break;}
  if(X.constCost>0){status="constant-positive-exact-only";break;}
  if(candidates.some(v=>!v.C)){status="zero-event-empty-exact-only";break;}
  if(!varNum&&q>0n){status="positive-constant-risk-exact-only";break;}
  if(k===cap){status="cap-mean-not-below-threshold";break;}
  let best=null;for(const v of candidates)if(v.C&&(!best||v.q*best.C<best.q*v.C))best=v;
  if(!best||best.q*C>=q*best.C||J.includes(best.j))throw Error("strict progress");
  if((q*best.C-C*best.q)*mixC<varNum*best.C)throw Error("variance lower progress");
  L.chosen={j:best.j,w:X.dict[best.j].w,C:String(best.C),q:String(best.q),mean:Number(best.q)/Number(best.C)};
  J.push(best.j);
 }
 // A separate conditional CE even if the measured mean threshold is not
 // attained. An exact-only infeasibility status is retained, not reinterpreted.
 const fixed=new Map(),blocks=X.ch.d===19?[[17,18],...Array.from({length:17},(_,i)=>[i])]:Array.from({length:X.ch.d},(_,i)=>[i]);
 let CE=mean(X,O,J),ceStats={requests:0,cacheHits:0,localGauss:0,localDirectCells:0,maxComp:0,maxLocalDegree:0};let steps=0;
 if(CE.C>0n){
  for(const B of blocks){
   const children=Array.from({length:3**B.length},(_,a)=>dec(a,B.length)).map(A=>{let F=new Map(fixed);B.forEach((i,j)=>F.set(i,A[j]));const M=makeZeroOracle(X,F),R=mean(X,M,J);for(const k of ["requests","cacheHits","localGauss","localDirectCells"])ceStats[k]+=M.stats[k];for(const k of ["maxComp","maxLocalDegree"])ceStats[k]=Math.max(ceStats[k],M.stats[k]);return {...R,A};});
   if(children.reduce((s,v)=>s+v.C,0n)!==CE.C||children.reduce((s,v)=>s+v.q,0n)!==CE.q)throw Error("owner CE mass partition");
   const Bst=children.filter(v=>v.C).reduce((u,v)=>u.q*v.C<=v.q*u.C?u:v);if(Bst.q*CE.C>CE.q*Bst.C)throw Error("owner CE");
   B.forEach((i,j)=>fixed.set(i,Bst.A[j]));CE=Bst;steps++;
  }
 }
 let final=null; if(CE.C>0n){const v=Array.from({length:X.ch.d},(_,i)=>fixed.get(i)),P=physical(S,X,v);if(J.some(j=>evalPoly(X.dict[j].p,v)!==0)||CE.q!==BigInt(P.q)*CE.C)throw Error("final selected zero/actual risk");final={phase:v,q:P.q,W:P.W,D:P.D,exactRows:P.exactRows,originalRows:S.n,steps};}
 output.push({name:S.name,n:S.n,d:X.ch.d,threshold:String(threshold(S)),cap,status,J,log,oracle:O.stats,ceStats,final});
}
return output;
}
console.log(JSON.stringify(run(),null,2));
