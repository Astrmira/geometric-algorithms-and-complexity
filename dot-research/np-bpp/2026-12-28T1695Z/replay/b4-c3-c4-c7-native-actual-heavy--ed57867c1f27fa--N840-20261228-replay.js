// Standalone heavy-color fixed coefficient contraction replay, fixed prior N840.
function run(){
// Predeclared analytic many-block path carrier, k=3, b=3,4,8.
// Actual row-span-count acquisition and exact measured pair product tables.
// No supplied recovered block nodes/order; no raw input.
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

// Actual analytic K4 parity gadget in separate canonical GF2/GF3 charts.
// Exact sparse translated-relation quotient, independent modulo unit scopes.
function affine(rows,pins,vars,p){
 const mp=x=>((x%p)+p)%p,N=vars.length,V=new Map(vars.map((t,i)=>[t,i])),B=rows.map(r=>{const a=Array(N+1).fill(0);for(const t of r)a[V.get(t)]=mp(a[V.get(t)]+1);a[N]=1;return a;});
 for(const [t,x]of pins){const a=Array(N+1).fill(0);a[V.get(t)]=1;a[N]=x;B.push(a);}
 let r=0,cs=[];for(let i=0;i<N;i++){const j=B.findIndex((a,k)=>k>=r&&a[i]);if(j<0)continue;[B[r],B[j]]=[B[j],B[r]];if(B[r][i]===2)B[r]=B[r].map(x=>mp(2*x));for(let k=0;k<B.length;k++)if(k!==r&&B[k][i]){const a=B[k][i];B[k]=B[k].map((x,l)=>mp(x-a*B[r][l]));}cs.push(i);r++;}
 if(B.some(a=>a.slice(0,N).every(x=>!x)&&a[N]))throw Error("affine inconsistent");
 const free=Array.from({length:N},(_,j)=>j).filter(j=>!cs.includes(j)),d=free.length,out=Array.from({length:N},()=>z(d+1));
 for(let j=0;j<d;j++)out[free[j]][j+1]=1;for(let i=0;i<r;i++){out[cs[i]][0]=B[i][N];for(let j=0;j<d;j++)out[cs[i]][j+1]=mp(-B[i][free[j]]);}
 return {d,L:new Map(vars.map((t,i)=>[t,out[i]]))};
}
function run(n){
 const vars=[],rows=[],pins=[],names=new Set(),put=t=>{if(names.has(t))throw Error("dup");vars.push(t);names.add(t);return t;};
 const A=[],B=[];for(let i=0;i<n;i++){A.push(put("A"+i));B.push(put("B"+i));}
 for(const [t,c]of [["F",1],["a",0],["b",0],["c",0],["Z",0],["z",0]]){put(t);pins.push([t,c]);}
 rows.push(["F","a","b"],["F","a","c"],["F","b","c"],["F","Z","z"]);
 for(let i=0;i<n-1;i++){
  const ports=[A[i],B[i],A[i+1],B[i+1]],E=new Map(),ek=(a,b)=>[a,b].sort((a,b)=>a-b).join(",");
  for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)E.set(ek(a,b),put("edge"+i+":"+a+","+b));
  for(let a=0;a<4;a++){const x=E.get(ek(a,(a+1)%4)),other=Array.from({length:4},(_,b)=>b).filter(b=>b!==a&&b!==(a+1)%4).map(b=>E.get(ek(a,b))),c=put("C"+i+":"+a),d=put("D"+i+":"+a);
   rows.push([ports[a],x,c],[d,...other],[c,d,"Z"]);
  }
 }
 const M=rows.length,charts=[affine(rows,pins,vars,2),affine(rows,pins,vars,3)],d=4*n-2,q=d+1;
 if(M!==12*(n-1)+4||charts.some(x=>x.d!==d))throw Error("declared chart rank");
 const Z=[z(q),z(q)],unit=[1,...z(d)],mp=(x,p)=>((x%p)+p)%p,comp=v=>v.map((a,p)=>a.map((x,j)=>mp((j===0?1:0)-x,p+2)));
 const phys=[],materials=[],clone=new Map(vars.map(t=>[t,[]])),mat=v=>{materials.push(v);return materials.length-1;};
 for(const row of rows)for(let i=0;i<3;i++)phys.push(row.map(t=>{const v=mat(charts.map(C=>C.L.get(t)));clone.get(t).push(v);return v;}));
 for(const [t,C]of clone){const v=charts.map(C=>C.L.get(t)),e=C.length/3;for(let j=0;j<e;j++)for(let k=0;k<2;k++){
  const T=k?[C[3*j],C[3*((j+1)%e)+1],C[3*((j+1)%e)+2]]:C.slice(3*j,3*j+3),p=mat(Z),u=mat(comp(v));for(const w of T)phys.push([w,p,u]);}}
 const N=phys.length;if(N!==21*M||materials.length!==N||phys.some(r=>new Set(r).size!==3)||new Set(phys.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size!==N)throw Error("proper");
 const degree=z(N),owners=Array.from({length:N},()=>[]);for(let r=0;r<N;r++)for(const v of phys[r]){degree[v]++;owners[v].push(r);}if(degree.some(v=>v!==3))throw Error("cubic");const seen=new Set([0]),stack=[0];while(stack.length){const r=stack.pop();for(const v of phys[r])for(const s of owners[v])if(!seen.has(s)){seen.add(s);stack.push(s);}}if(seen.size!==N)throw Error("connected");
 for(let p=0;p<2;p++)for(const row of phys)for(let j=0;j<q;j++)if(mp(row.reduce((s,v)=>s+materials[v][p][j],0),p+2)!==(j===0?1:0))throw Error("actual row identity");
 const labels=[],freq=[],lookup=new Map(),ml=[];
 for(const [a,b]of materials){const f=a[0],mask=a.slice(1).reduce((s,x,j)=>s+x*2**j,0),chi=b.map((x,j)=>mod((f?-1:1)*((j===0?1:0)-2*x)));
  if(!lookup.has(mask)){lookup.set(mask,labels.length);labels.push(chi);freq.push(mask);}const i=lookup.get(mask);if(key(labels[i])!==key(chi))throw Error("GF2/GF3 alias inconsistency");ml.push([i,f]);}
 const Q=basis(labels);if(Q.length!==q)throw Error("actual Q rank");
 const F=[...new Set(freq.flatMap(a=>freq.map(b=>a^b)))].sort((a,b)=>a-b),fi=new Map(F.map((a,i)=>[a,i])),zeroid=lookup.get(0);
 // Sparse original row relations in actual normalized dictionary, verified
 // full degree-one relation rank; translate each sparse independent basis row.
 const rRows=[],RB=new Map();
 function insertSparse(v,B){
  v=new Map(v);while(v.size){let p=Infinity;for(const i of v.keys())if(i<p)p=i;const a=v.get(p);if(B.has(p)){for(const [j,x]of B.get(p)){const c=mod((v.get(j)??0)-a*x);if(c)v.set(j,c);else v.delete(j);}}else{if(a===2)for(const [i,x]of v)v.set(i,mod(2*x));B.set(p,v);return true;}}
  return false;
 }
 function comb(v,j,a){const c=mod((v.get(j)??0)+a);if(c)v.set(j,c);else v.delete(j);}
 const rowKeys=new Set();
 for(const row of phys){const v=new Map([[zeroid,2]]);for(const id of row){const [t,f]=ml[id];comb(v,t,f?2:1);}if(!v.size)continue;
  const k=[...v].sort((a,b)=>a[0]-b[0]).map(a=>a.join(":")).join("|");if(rowKeys.has(k))continue;rowKeys.add(k);
  if([...v].reduce((a,[i,x])=>add(a,scale(labels[i],x)),z(q)).some(Boolean))throw Error("row relation semantics");
  if(insertSparse(v,RB))rRows.push(v);
 }
 if(RB.size!==labels.length-q)throw Error("row relation completion "+RB.size+" vs "+(labels.length-q));
 const R=new Map();let translate=0;for(const v of rRows)for(const t of freq){const r=new Map();for(const [i,a]of v)comb(r,fi.get(freq[i]^t),a);insertSparse(r,R);translate++;}
 const piv=[...R.keys()].sort((a,b)=>a-b),free=Array.from({length:F.length},(_,i)=>i).filter(i=>!R.has(i)),freeIndex=new Map(free.map((x,i)=>[x,i])),fsCache=new Map();
 function fs(a){if(!fsCache.has(a)){const v=new Map([[fi.get(a),1]]);for(const p of piv)if(v.has(p)){const x=v.get(p);for(const [j,y]of R.get(p))comb(v,j,-x*y);}const out=z(free.length);for(const [j,x]of v){const k=freeIndex.get(j);if(k===undefined)throw Error("quotient reduction");out[k]=x;}fsCache.set(a,out);}return fsCache.get(a);}
 const QB=[],Qi=[];for(let i=0;i<labels.length;i++)if(!inSpan(labels[i],basis(QB))){QB.push(labels[i]);Qi.push(i);}
 const sigs=Qi.map(i=>fs(freq[i])),SB=basis(sigs);if(SB.length!==q)throw Error("actual injection");
 // Cache coordinate conversion via precomputed basis inverse for repeated dense
 // product checks. Coordinate routine is exact and independent of raw source.
 const PP=Qi.map(i=>Qi.map(j=>fs(freq[i]^freq[j]))),cc=new Map(),mv=new Map();
 function C(v){const k=key(v);if(!cc.has(k)){const a=coords(v,QB);if(!a)throw Error("Q coord");cc.set(k,a);}return cc.get(k);}
 function ps(v,w){const k=[key(v),key(w)].sort().join("|");if(!mv.has(k)){const a=C(v),b=C(w),t=z(free.length);for(let i=0;i<q;i++)for(let j=0;j<q;j++)if(a[i]&&b[j])for(let k=0;k<t.length;k++)if(PP[i][j][k])t[k]=mod(t[k]+a[i]*b[j]*PP[i][j][k]);mv.set(k,t);}return mv.get(k);}

 const classes=new Map();let candidatePairs=0;
 for(let a=0;a<labels.length;a++)for(let b=a+1;b<labels.length;b++){
  if(basis([unit,labels[a],labels[b]]).length!==3)continue;const h=freq[a]^freq[b],p=fs(h),r=reduce(p,SB),j=pivot(r);if(j<0)continue;
  const alpha=r[j],key0=key(scale(r,alpha)),u=basis([unit,labels[a],labels[b]]),P=scale(p,alpha);
  if(!classes.has(key0))classes.set(key0,[]);classes.get(key0).push({a,b,h,u,P});candidatePairs++;
 }

 const scopes=[...classes.values()].flat().map((a,id)=>({...a,id,hres:reduce(a.P,SB)}));

 // Actual heavy rank-one owner line classification (K=unit), dedup equal
 // row spaces; rank2 row can belong to only one distinct scope.
 const tauHeavy=6,rowSpace=phys.map(row=>basis([unit,...row.map(v=>labels[ml[v][0]])])),lineKey=new Map(),lineMass=new Map(),rowLine=Array(N).fill(null),isK=rowSpace.map(U=>U.length===1);
 function lkey(v){v=reduce(v,[unit]);const j=pivot(v);return key(scale(v,v[j]));}
 for(let i=0;i<N;i++)if(rowSpace[i].length===2){const v=rowSpace[i].find(a=>!inSpan(a,[unit])),k=lkey(v);rowLine[i]=k;lineMass.set(k,(lineMass.get(k)??0)+1);}
 const Krows=isK.filter(Boolean).length,heavy=[...lineMass].filter(([k,w])=>w>tauHeavy).map(([k])=>k).sort(),HV=new Set(heavy);
 const r2=rowSpace.filter(U=>U.length===3).length;if(rowSpace.some(U=>U.length>3))throw Error("actual rank >2");
 // Fixed GF3^8 arithmetic: primitive log tables and constant-time trit mask add.
 function makeField(h){
  const Q=3**h,nd=(1<<h)-1,digits=(a,n)=>Array.from({length:n},(_,i)=>Math.floor(a/3**i)%3),enc=a=>a.reduce((s,x,i)=>s+x*3**i,0),trim=a=>{while(a.length&&a.at(-1)===0)a.pop();return a;};
  function rem(A,B){A=trim(A.slice());for(let i=A.length-1;i>=B.length-1;i--){const t=A[i];if(t)for(let j=0;j<B.length;j++)A[i-B.length+1+j]=mod(A[i-B.length+1+j]-t*B[j]);}return trim(A);}
  let p=null;outer:for(let a=1;a<Q;a++){const A=[...digits(a,h),1];if(!A[0])continue;for(let d=1;d<=Math.floor(h/2);d++)for(let v=0;v<3**d;v++){const D=[...digits(v,d),1];if(D[0]&&!rem(A,D).length)continue outer;}p=A;break;}
  if(!p)throw Error("field construction");
  const V=Array.from({length:Q},(_,i)=>digits(i,h)),A1=V.map(a=>a.reduce((m,x,i)=>m|(x===1?1<<i:0),0)),A2=V.map(a=>a.reduce((m,x,i)=>m|(x===2?1<<i:0),0)),P=Array.from({length:1<<h},(_,a)=>Array.from({length:h},(_,i)=>a>>i&1?3**i:0).reduce((x,y)=>x+y,0));
  function plus(a,b){const a1=A1[a],a2=A2[a],a0=nd^(a1|a2),b1=A1[b],b2=A2[b],b0=nd^(b1|b2),c1=(a0&b1)|(a1&b0)|(a2&b2),c2=(a0&b2)|(a2&b0)|(a1&b1);return P[c1]+2*P[c2];}
  const neg=V.map((_,a)=>P[A2[a]]+2*P[A1[a]]);
  function baseMul(a,b){const A=V[a],B=V[b],c=z(2*h-1);for(let i=0;i<h;i++)if(A[i])for(let j=0;j<h;j++)if(B[j])c[i+j]=mod(c[i+j]+A[i]*B[j]);return enc(rem(c,p));}
  function pow0(a,n){let b=1;while(n){if(n%2)b=baseMul(b,a);a=baseMul(a,a);n=Math.floor(n/2);}return b;}
  const factors=[];let n=Q-1;for(let i=2;i<=n;i++)if(n%i===0){factors.push(i);while(n%i===0)n/=i;}let g=2;while(g<Q&&!factors.every(p=>pow0(g,(Q-1)/p)!==1))g++;if(g===Q)throw Error("primitive");
  const log=Array(Q).fill(-1),ex=Array(2*(Q-1));let x=1;for(let i=0;i<Q-1;i++){if(log[x]>=0)throw Error("order");log[x]=i;ex[i]=ex[i+Q-1]=x;x=baseMul(x,g);}if(x!==1||log.slice(1).some(x=>x<0))throw Error("primitive table");
  const mul=(a,b)=>!a||!b?0:ex[log[a]+log[b]],inv=a=>{if(!a)throw Error("inverse0");return ex[Q-1-log[a]];},sub=(a,b)=>plus(a,neg[b]),power=(a,n)=>n===0?1:a===0?0:ex[log[a]*n%(Q-1)];
  for(let i=1;i<Q;i++)if(mul(i,inv(i))!==1)throw Error("inverse verify");
  function ins(B,v){v=v.slice();for(const [p,a]of B){const t=v[p];if(t)for(let j=p;j<v.length;j++)v[j]=sub(v[j],mul(t,a[j]));}let j=v.findIndex(x=>x);if(j<0)return null;v=v.map(x=>mul(x,inv(v[j])));return [...B,[j,v]].sort((a,b)=>a[0]-b[0]);}
  function pf(M){M=M.map(r=>r.slice());let ans=1;for(let i=0;i<M.length;i+=2){let j=i+1;while(j<M.length&&!M[i][j])j++;if(j===M.length)return 0;
   if(j!==i+1){[M[j],M[i+1]]=[M[i+1],M[j]];for(const r of M)[r[j],r[i+1]]=[r[i+1],r[j]];ans=neg[ans];}
   const a=M[i][i+1],b=inv(a);ans=mul(ans,a);
   for(let j=i+2;j<M.length;j++)for(let k=j+1;k<M.length;k++){const c=sub(mul(M[i+1][j],M[i][k]),mul(M[i][j],M[i+1][k]));M[j][k]=plus(M[j][k],mul(b,c));M[k][j]=neg[M[j][k]];}
  }return ans;}
  return {h,Q,p,g,plus,neg,sub,mul,inv,power,ins,pf};
 }
 const Fq=makeField(8),{plus:ap,neg:an,sub:as,mul:am,inv:ai,power:pow,ins,pf}=Fq;
 // Fixed reproducible values for finite controls; theorem uses independent
 // field uniforms for the initial coefficients only. Extraction fixes them.
 let seed=0x32ab4511;function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return 1+seed%(Fq.Q-1);}
 // Tiny independent PF sign/field identity verification (dimension4 formula).
 for(let j=0;j<32;j++){const a=Array.from({length:6},()=>random()),[b,c,d,e,f,g]=a,M=[[0,b,c,d],[an[b],0,e,f],[an[c],an[e],0,g],[an[d],an[f],an[g],0]],p=ap(as(am(b,g),am(c,f)),am(d,e));if(pf(M)!==p)throw Error("Pf sign");}
 function interpolation(D){
  const L=[];for(let i=0;i<=D;i++){let p=[1],den=1;for(let j=0;j<=D;j++)if(j!==i){const B=z(p.length+1);for(let t=0;t<p.length;t++){B[t]=as(B[t],am(p[t],j));B[t+1]=ap(B[t+1],p[t]);}p=B;den=am(den,as(i,j));}L.push(p.map(a=>am(a,ai(den))));}
  return L;
 }
 function solveLinear(E,n){let B=E.map(a=>a.slice()),k=0,P=[];for(let i=0;i<n;i++){let j=B.findIndex((a,t)=>t>=k&&a[i]);if(j<0)continue;[B[k],B[j]]=[B[j],B[k]];if(B[k][i]===2)B[k]=scale(B[k],2);for(let t=0;t<B.length;t++)if(t!==k&&B[t][i])B[t]=sub(B[t],scale(B[k],B[t][i]));P.push(i);k++;}if(B.some(a=>a.slice(0,n).every(x=>!x)&&a[n]))return null;let v=z(n);P.forEach((a,j)=>v[a]=B[j][n]);return v;}
 // Candidate context acquisition in first3 nontrivial residue classes, all
 // compatible rank1 scopes from a fixed seed section, no physical target input.
 const contexts=[];let classesUsed=0;
 for(const T0 of classes.values()){
  if(T0.length<2)continue;if(classesUsed++===3)break;
  const T=[],unique=new Set();for(const a of T0){const b=scopes.find(b=>b.a===a.a&&b.b===a.b),k=bkey(b.u);if(!unique.has(k)){unique.add(k);T.push(b);}}if(T.length<2)continue;const H=T[0].hres,s0=T[0].P,eq=T.map(a=>{const v=coords(sub(a.P,s0),sigs);if(!v)throw Error("residual");const d=lin(QB,v);return nullspace(a.u,q).map(l=>[...l,dot(l,d)]);}),seen=new Set();let count=0;
  for(let m=1;m<1<<T.length;m++){
   const J=T.flatMap((a,j)=>m>>j&1?[j]:[]);if(J.length>3)continue;const t=solveLinear(J.flatMap(j=>eq[j]),q);if(!t)continue;
   const C=T.flatMap((a,j)=>eq[j].every(l=>dot(l.slice(0,-1),t)===l.at(-1))?[j]:[]);if(C.length<2||C.length>5)continue;
   const k=C.join(",");if(seen.has(k))continue;seen.add(k);
   contexts.push({T:C.map(j=>T[j]),H,s:add(s0,lin(sigs,coords(t,QB))),sourceClass:classesUsed-1,seed:J,sourceSize:T.length});if(++count===2)break;
  }
 }
 const out=[];let pfCalls=0,missing=0,allSupport=0;
 function gcdN(a,b){while(b){let t=a%b;a=b;b=t;}return a;}
 function experiment(C){
  const T=C.T,m=T.length,own=T.map(({u})=>phys.flatMap((row,t)=>!isK[t]&&row.every(v=>inSpan(labels[ml[v][0]],u))?[t]:[])),HC=[...new Set(own.flatMap(R=>R.flatMap(t=>rowLine[t]&&HV.has(rowLine[t])?[rowLine[t]]:[])))].sort(),h=HC.length;
  if(h>6)return {sourceClass:C.sourceClass,m,status:"heavy-color-cap",h};
  const color=own.map(R=>R.reduce((s,t)=>rowLine[t]&&HV.has(rowLine[t])?s|(1<<HC.indexOf(rowLine[t])):s,0)),light=own.map(R=>R.filter(t=>!rowLine[t]||!HV.has(rowLine[t])).length),gcd=light.reduce(gcdN,0)||1,wt=light.map(a=>a/gcd),degree=wt.reduce((a,b)=>a+b,0),L=interpolation(degree),maskValue=Array.from({length:1<<h},(_,s)=>HC.reduce((a,k,j)=>a+((s>>j)&1?lineMass.get(k):0),0)),cap=1,M=2*m,cols=T.flatMap(({u})=>basis(u.map(v=>reduce(v,[unit])))),S=Array.from({length:1<<m},(_,a)=>T.flatMap((_,j)=>a>>j&1?[j]:[]));
  const score=S.map(J=>J.reduce((a,j)=>a+light[j],0)+maskValue[J.reduce((a,j)=>a|color[j],0)]),actual=S.map(J=>new Set(J.flatMap(j=>own[j])).size),delta=S.map(J=>2*J.length-basis(J.flatMap(j=>cols.slice(2*j,2*j+2))).length);
  const optimumScore=Math.max(...S.map((_,s)=>delta[s]<=cap?score[s]:-1)),optimumUnion=Math.max(...S.map((_,s)=>delta[s]<=cap?actual[s]:-1)),additive=S.map(J=>J.reduce((a,j)=>a+own[j].length,0)),bestAdd=Math.max(...S.map((_,s)=>delta[s]<=cap?additive[s]:-1));
  const addUnion=Math.max(...S.map((_,s)=>delta[s]<=cap&&additive[s]===bestAdd?actual[s]:-1));
  if(S.some((J,i)=>delta[i]<=cap&&(score[i]<actual[i]||score[i]-actual[i]>4*cap*tauHeavy)))throw Error("heavy light bound");
  const maskFor=J=>J.reduce((a,j)=>a|color[j],0),costFor=J=>J.reduce((a,j)=>a+wt[j],0),allMask=(1<<m)-1,Hcount=1<<h;
  let chosen=null,allMiss=0,exactSupport=0,parameters=0,represented=Array(1<<m).fill(false),maxD=0,maxDummy=0;
  function repr(t){const A=cols.map((v,j)=>[...v,...Array.from({length:cap},(_,i)=>pow(am(pow(Fq.g,i),t),j))]);const rowbasis=[],rows=[];for(let i=0;i<A[0].length;i++){const b=ins(rowbasis,A.map(v=>v[i]));if(b){rowbasis.splice(0,rowbasis.length,...b);rows.push(i);}}
   const d0=rows.length,D=d0+d0%2,real=A.map(v=>[...rows.map(i=>v[i]),...(d0%2?[0]:[])]),pairs=T.map((_,j)=>({u:real[2*j],v:real[2*j+1],mask:color[j],w:wt[j],id:j}));for(let i=0;i<D;i++)for(let j=i+1;j<D;j++){const u=z(D),v=z(D);u[i]=1;v[j]=1;pairs.push({u,v,mask:0,w:0,id:-1});}
   for(const P of pairs){P.outer=[];for(let i=0;i<D;i++)for(let j=i+1;j<D;j++){const a=as(am(P.u[i],P.v[j]),am(P.v[i],P.u[j]));if(a)P.outer.push([i,j,a]);}}
   return {D,real,pairs,d0};
  }
  function fingerprint(R,enabled,target=null,cost=null,fixedX=null,required=null){
   const x=fixedX??R.pairs.map(()=>random());if(x.length!==R.pairs.length||x.some(v=>!v))throw Error("fixed coefficient factors");
   if(target!==null&&required===null)required=target;
   const optional=target===null?0:target^required;
   const masks=target===null?Array.from({length:Hcount},(_,i)=>i):Array.from({length:Hcount},(_,i)=>i).filter(i=>(i&target)===i&&(i&optional)===optional);
   const coeff=Array.from({length:Hcount},()=>z(degree+1));
   for(const s of masks){const a=z(degree+1),pairs=R.pairs.map((P,j)=>({P,x:x[j]})).filter(({P})=>(P.id<0||enabled>>P.id&1)&&(P.mask&s)===P.mask);
    for(let z0=0;z0<=degree;z0++){
     const G=Array.from({length:R.D},()=>z(R.D));for(const {P,x}of pairs){const c=am(x,pow(z0,P.w));for(const [i,j,t]of P.outer)G[i][j]=ap(G[i][j],am(c,t));}
     for(let i=0;i<R.D;i++)for(let j=i+1;j<R.D;j++)G[j][i]=an[G[i][j]];
     a[z0]=pf(G);pfCalls++;
    }
    if(cost===null){for(let i=0;i<a.length;i++)for(let j=0;j<=degree;j++)coeff[s][j]=ap(coeff[s][j],am(a[i],L[i][j]));}
    else{for(let i=0;i<a.length;i++)coeff[s][cost]=ap(coeff[s][cost],am(a[i],L[i][cost]));}
   }
   if(target!==null){let c=0;for(const s of masks){let v=target^s,p=0;while(v){v&=v-1;p^=1;}c=p?as(c,coeff[s][cost]):ap(c,coeff[s][cost]);}return c;}
   for(let i=0;i<h;i++)for(let m=0;m<Hcount;m++)if(m>>i&1)for(let d=0;d<=degree;d++)coeff[m][d]=as(coeff[m][d],coeff[m^(1<<i)][d]);
   return {coeff,x};
  }
  for(let t=0;t<=cap*(M-1);t++){
   parameters++;const R=repr(t);maxD=Math.max(maxD,R.D);maxDummy=Math.max(maxDummy,R.pairs.length-m);
   const support=Array.from({length:Hcount},()=>Array(degree+1).fill(false));for(let a=0;a<S.length;a++){let B=[];for(const j of S[a]){B=ins(B,R.real[2*j]);if(B)B=ins(B,R.real[2*j+1]);if(!B)break;}if(B){represented[a]=true;support[maskFor(S[a])][costFor(S[a])]=true;}}
   const FP=fingerprint(R,allMask),D=FP.coeff;
   for(let s=0;s<Hcount;s++)for(let w=0;w<=degree;w++){
    if(support[s][w]){exactSupport++;if(!D[s][w])allMiss++;}
    if(D[s][w]&&!support[s][w])throw Error("fingerprint false positive");
    if(D[s][w]){const v=w*gcd+maskValue[s];if(!chosen||v>chosen.score)chosen={t,mask:s,cost:w,score:v,R,x:FP.x.slice(),value:D[s][w]};}
   }
  }
  if(represented.some((v,i)=>v!==(delta[i]<=cap)))throw Error("folded support verification");
  missing+=allMiss;allSupport+=exactSupport;
  if(!chosen)return {sourceClass:C.sourceClass,m,h,status:"PIT-empty",allMiss,exactSupport};

  // Exact coefficient-guided contraction with the SAME initial x values.
  // No fresh evaluation randomness after selecting a nonzero coefficient.
  function outer(u,v){const E=[];for(let i=0;i<u.length;i++)for(let j=i+1;j<u.length;j++){const a=as(am(u[i],v[j]),am(v[i],u[j]));if(a)E.push([i,j,a]);}return E;}
  function contract(R,forced){
   const {u,v}=forced,D=R.D;let i=-1,j=-1,d=0;
   outer:for(let a=0;a<D;a++)for(let b=a+1;b<D;b++){const x=as(am(u[a],v[b]),am(u[b],v[a]));if(x){i=a;j=b;d=x;break outer;}}
   if(!d)throw Error("forced dependent pair");
   const I=Array.from({length:D},(_,a)=>a).filter(a=>a!==i&&a!==j),inv=ai(d);
   const proj=w=>{const a=am(inv,as(am(w[i],v[j]),am(w[j],v[i]))),b=am(inv,as(am(u[i],w[j]),am(u[j],w[i])));return I.map(k=>as(as(w[k],am(a,u[k])),am(b,v[k])));};
   if(proj(u).some(Boolean)||proj(v).some(Boolean))throw Error("projection forced axes");
   const pairs=R.pairs.filter(a=>a!==forced).map(P=>{const u=proj(P.u),v=proj(P.v);return {...P,u,v,outer:outer(u,v)};});
   const scalar=(i+j-1)%2?an[d]:d;
   return {R:{D:D-2,pairs},scalar,pivots:[i,j],minor:d};
  }
  let R={D:chosen.R.D,pairs:chosen.R.pairs.map((p,i)=>({...p,x:chosen.x[i]}))},cur=chosen.value,Fmask=0,remCost=chosen.cost,deletion=0,contractions=0,forced=[],contractLog=[];
  function value(R,cost,required){if(cost<0)return 0;return fingerprint(R,allMask,chosen.mask,cost,R.pairs.map(p=>p.x),required);}
  if(value(R,remCost,chosen.mask)!==cur)throw Error("initial fixed coefficient replay");
  while(R.D>0){
   if(!R.pairs.length||!cur)throw Error("extraction invariant");
   const p=R.pairs[0],minus={D:R.D,pairs:R.pairs.slice(1)},required=chosen.mask&~Fmask,without=value(minus,remCost,required);
   if(without){R=minus;cur=without;deletion++;continue;}
   if((p.mask&chosen.mask)!==p.mask||p.w>remCost)throw Error("forced incompatible label");
   const old=cur,v=contract(R,p);R=v.R;Fmask|=p.mask;remCost-=p.w;cur=value(R,remCost,chosen.mask&~Fmask);
   if(!cur||am(am(v.scalar,p.x),cur)!==old)throw Error("contraction coefficient scalar identity");
   if(p.id>=0)forced.push(p.id);contractions++;contractLog.push({id:p.id,minor:v.minor,pivots:v.pivots,scalar:v.scalar,old,now:cur,remCost,missing:chosen.mask&~Fmask});
  }
  if(remCost!==0||Fmask!==chosen.mask||cur!==1)throw Error("empty residual coefficient");
  const enabled=forced.reduce((s,j)=>s|(1<<j),0),J=S[enabled];let B=[];for(const j of J){B=ins(B,chosen.R.real[2*j]);if(B)B=ins(B,chosen.R.real[2*j+1]);if(!B)break;}
  if(!B||maskFor(J)!==chosen.mask||costFor(J)!==chosen.cost||delta[enabled]>cap)throw Error("deterministic real witness");
  if(score[enabled]!==chosen.score||actual[enabled]<chosen.score-4*cap*tauHeavy)throw Error("actual selected score/loss");
  // Exact actual overlap-consistent legal backfill, no supplied target.
  const selected=J.map(j=>T[j]),U=selected.map(a=>a.u),LJ=U.map(U=>{const B=[unit],l=[];for(const a of U)if(!inSpan(a,basis(B))){B.push(a);l.push(a);}return l;}),CL=LJ.flat(),ker=nullspace(Array.from({length:q-1},(_,i)=>CL.map(v=>v[i+1])),CL.length),rhs=ker.map(a=>{const v=lin(CL,a);if(v.slice(1).some(Boolean))throw Error("K kernel");return v[0];});
  const retained=new Set(phys.flatMap((_,t)=>isK[t]?[t]:[])),ownsel=J.map(j=>{const a=[];for(const t of own[j])if(!retained.has(t)){retained.add(t);a.push(t);}return a;});
  const P=U.map(U=>U.flatMap(a=>U.map(b=>{const X=ps(a,b),h=reduce(X,SB);let z=-1;for(let i=0;i<3;i++)if(key(h)===key(scale(C.H,i)))z=i;if(z<0)throw Error("common h");const y=coords(sub(X,scale(C.s,z)),sigs),c=coords(lin(QB,y),U);if(!c)throw Error("common section actual");return {z,c};})));
  const read=(c,f)=>c===0?-1:(c===2?1:0)^f;let back=null;
  for(let eta=0;eta<3;eta++){
   const menus=U.map((U,j)=>all(U.length).filter(l=>dot(l,coords(unit,U))===1&&P[j].every(({z,c},t)=>mod(dot(l,c)+eta*z)===mod(l[Math.floor(t/U.length)]*l[t%U.length]))&&ownsel[j].every(t=>{const x=phys[t].map(v=>{const [id,f]=ml[v];return read(dot(l,coords(labels[id],U)),f);});return x.every(a=>a>=0)&&x.reduce((a,b)=>a+b,0)===1;})));
   if(menus.some(L=>!L.length))continue;
   const modes=menus.map((L,j)=>L.map(l=>{const w=LJ[j].map(a=>dot(l,coords(a,U[j])));return ker.map(a=>mod(a[2*j]*w[0]+a[2*j+1]*w[1]));}));
   let dp=new Map([[key(z(ker.length)),{a:z(ker.length),b:[]}]]);for(const L of modes){const nx=new Map();for(const {a,b}of dp.values())for(let j=0;j<L.length;j++){const v=add(a,L[j]);if(!nx.has(key(v)))nx.set(key(v),{a:v,b:[...b,j]});}dp=nx;}
   if(!dp.has(key(rhs)))continue;const state=dp.get(key(rhs)).b,DB=[unit],val=[1];
   for(let j=0;j<U.length;j++)for(const l of LJ[j])if(!inSpan(l,basis(DB))){DB.push(l);val.push(dot(menus[j][state[j]],coords(l,U[j])));}
   for(const v of labels)if(!inSpan(v,basis(DB))){DB.push(v);val.push(0);}
   for(let j=0;j<U.length;j++)for(let i=0;i<U[j].length;i++)if(dot(val,coords(U[j][i],DB))!==menus[j][state[j]][i])throw Error("overlap");
   const x=ml.map(([i,f])=>read(dot(val,coords(labels[i],DB)),f));let clamp=0;for(let i=0;i<N;i++)if(x[i]<0){if(owners[i].some(t=>retained.has(t)))throw Error("retained bin");x[i]=0;clamp++;}
   let fail=0;for(let i=0;i<N;i++)if(phys[i].reduce((s,v)=>s+x[v],0)!==1){if(retained.has(i))throw Error("retained row");fail++;}
   let W=x.reduce((a,b)=>a+b,0),drop=0;for(let i=0;i<N&&W>N/3;i++)if(x[i]){x[i]=0;W--;drop++;}
   const D=phys.filter(r=>r.reduce((a,b)=>a+x[b],0)%2===0).length,paid=N-retained.size;if(D>2*paid||W>N/3||fail>paid)throw Error("physical pay");const result={eta,W,D,paid,clamp,fail,drop,rows:N};if(!back||D<back.D)back=result;
  }
  if(!back)throw Error("known YES lost");
  return {sourceClass:C.sourceClass,sourceSize:C.sourceSize,seed:C.seed,m,h,packets:T.map(a=>a.id),heavyMass:HC.map(k=>lineMass.get(k)),light,gcd,degree,parameters,maxD,maxDummy,exactSupport,allMiss,additiveOpt:bestAdd,bestUnionAmongAdditive:addUnion,optimumUnion,optimumScore,score:chosen.score,selected:J,selectionAt:chosen.t,mask:chosen.mask,cost:chosen.cost,actualUnion:actual[enabled],delta:delta[enabled],deletion,contractions,contractLog,covered:retained.size,backfill:back,status:"verified"};
 }
 for(const C of contexts)out.push(experiment(C));
 return {n,N,Krows,rank1Rows:rowLine.filter(Boolean).length,rank2Rows:r2,heavyThreshold:tauHeavy,heavyLines:heavy.length,contexts:contexts.length,field:{Q:Fq.Q,h:Fq.h,p:Fq.p,g:Fq.g},pfCalls,exactSupport:allSupport,misses:missing,results:out};
}
return run(4);
}
console.log(JSON.stringify(run(),null,2));
