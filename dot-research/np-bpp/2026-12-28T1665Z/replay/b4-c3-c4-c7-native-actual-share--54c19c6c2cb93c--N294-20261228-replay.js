// Standalone fixed analytic paired-path carrier; no raw.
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

function intersection(U,V){
 const cols=[...U,...V],K=nullspace(Array.from({length:U[0].length},(_,i)=>cols.map(v=>v[i])),cols.length);
 return basis(K.map(a=>lin(U,a.slice(0,U.length))));
}
function run(n){
 const d=n+1,q=d+1,unit=[1,...z(d)],zero=z(q),logical=new Map(),rows=[],A=[],B=[];
 const plus=(a,b)=>a.map((x,i)=>x+b[i]),minus=(a,b)=>a.map((x,i)=>x-b[i]),comp=a=>minus(unit,a);
 function put(k,a){if(logical.has(k))throw Error("dup");logical.set(k,a);return k;}
 for(let i=0;i<n;i++){let a=z(q);a[i+1]=1;let b=a.slice();b[n+1]=i%2?-1:1;A.push(put("A"+i,a));B.push(put("B"+i,b));}
 for(let i=0;i<n-1;i++){const t=put("D"+i,comp(plus(logical.get(A[i]),logical.get(A[i+1]))));rows.push([A[i],A[i+1],t],[B[i],B[i+1],t]);}
 const M=rows.length,phys=[],materials=[],clones=new Map([...logical.keys()].map(t=>[t,[]])),mat=v=>{materials.push(v);return materials.length-1;};
 for(const row of rows)for(let k=0;k<3;k++)phys.push(row.map(t=>{const v=mat(logical.get(t));clones.get(t).push(v);return v;}));
 for(const [t,C]of clones){const v=logical.get(t),e=C.length/3;for(let j=0;j<e;j++)for(let k=0;k<2;k++){const T=k?[C[3*j],C[3*((j+1)%e)+1],C[3*((j+1)%e)+2]]:C.slice(3*j,3*j+3),p=mat(zero),w=mat(comp(v));for(const c of T)phys.push([c,p,w]);}}
 const N=phys.length;if(N!==21*M||materials.length!==N||new Set(phys.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size!==N||phys.some(r=>new Set(r).size!==3))throw Error("proper");
 const degree=z(N),owners=Array.from({length:N},()=>[]);for(let r=0;r<N;r++)for(const v of phys[r]){degree[v]++;owners[v].push(r);}if(degree.some(x=>x!==3))throw Error("cubic");
 const see=new Set([0]),st=[0];while(st.length){const r=st.pop();for(const v of phys[r])for(const s of owners[v])if(!see.has(s)){see.add(s);st.push(s);}}if(see.size!==N)throw Error("connected");
 for(const p of [2,3])for(const row of phys)for(let j=0;j<q;j++)if((((row.reduce((s,v)=>s+materials[v][j],0))%p)+p)%p!==(j===0?1:0))throw Error("field identities");
 // Actual chart-only dictionary, no known block input to acquisition.
 const labels=[],freq=[],lookup=new Map(),ml=[];
 for(const v of materials){const f=((v[0]%2)+2)%2,mask=v.slice(1).reduce((s,x,i)=>s+(((x%2)+2)%2)*2**i,0),chi=v.map((x,i)=>mod((f?-1:1)*((i===0?1:0)-2*x)));
  if(!lookup.has(mask)){lookup.set(mask,labels.length);freq.push(mask);labels.push(chi);}const t=lookup.get(mask);if(key(labels[t])!==key(chi))throw Error("alias");ml.push([t,f]);}
 const Q=basis(labels);if(Q.length!==q||labels.length!==3*n)throw Error("Q/labels");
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
 // Common virtual pair-frequency candidates. No supplied n or path to the test.
 const groups=new Map();for(let i=0;i<freq.length;i++)for(let j=i+1;j<freq.length;j++){const h=freq[i]^freq[j];if(lookup.has(h))continue;if(!groups.has(h))groups.set(h,[]);groups.get(h).push([i,j]);}
 const cand=[...groups].sort((a,b)=>b[1].length-a[1].length||a[0]-b[0]);let chosen=null,tested=0,fail={};
 for(const [h,pairs]of cand){tested++;function no(k){fail[k]=(fail[k]??0)+1;return null;}
  const r=fs(h);if(inSpan(r,SB)){no("not-virtual");continue;}
  const U=pairs.map(([i,j])=>basis([unit,labels[i],labels[j]]));if(U.some(u=>u.length!==3)){no("rank");continue;}
  let H=U[0];for(let j=1;j<U.length;j++)H=intersection(H,U[j]);
  if(H.length<1||U.some(u=>u.length-H.length!==1)){no("common");continue;}
  const DB=H.slice(),idx=[];let fail0=false;
  for(const V of U){const e=V.find(v=>!inSpan(v,basis(DB)));if(!e){fail0=true;break;}idx.push(DB.length);DB.push(e);}
  if(fail0||DB.length!==q||basis(DB).length!==q){no("span");continue;}
  const P=[];let valid=true;
  for(const V of U){const prod=[];for(const a of V)for(const b of V){const v=ps(a,b);let co=null,tau=-1;for(let t=0;t<3;t++){const x=coords(sub(v,scale(r,t)),sigs);if(x){const xq=lin(QB,x),c=coords(xq,V);if(c){co=c;tau=t;break;}}}if(!co){valid=false;break;}prod.push({co,tau});}if(!valid)break;P.push(prod);}
  if(!valid){no("common-section");continue;}
  chosen={h,pairs,U,H,DB,idx,P,r};break;
 }
 if(!chosen)throw Error("no common virtual bank");
 const {h,pairs,U,H,DB,idx,P}=chosen,nb=U.length;
 if(nb!==n||h!==2**n||H.length!==2)throw Error("independent analytic acquired identity");
 const coordinate=labels.map(v=>coords(v,DB)),sup=coordinate.map(a=>idx.flatMap((j,i)=>a[j]?[i]:[]));
 const scopeHist=[0,0,0],rowScopes=phys.map(row=>{const J=[...new Set(row.flatMap(v=>sup[ml[v][0]]))].sort((a,b)=>a-b);if(J.length>2)throw Error("arity");scopeHist[J.length]++;return J;});
 const pk=(i,j)=>i<j?i+","+j:j+","+i,edges=new Map(),adj=U.map(()=>[]);
 for(const J of rowScopes)if(J.length===2){const [i,j]=J,k=pk(i,j);if(!edges.has(k)){edges.set(k,[i,j]);adj[i].push(j);adj[j].push(i);}}
 if(edges.size!==nb-1)throw Error("path edges");
 const ord=[],seen=new Set();let cur=adj.findIndex(a=>a.length===1),prev=-1;
 while(cur!==undefined&&cur>=0){ord.push(cur);seen.add(cur);const a=adj[cur].filter(i=>i!==prev);if(a.length>1)throw Error("path");prev=cur;cur=a[0];}
 if(ord.length!==nb||seen.size!==nb)throw Error("path connected");
 const one=U.map(V=>coords(unit,V)),data=[],backfills=[],phaseCounts=[];
 let rowChecks=0,allCount=0n;
 for(let eta=0;eta<3;eta++){
  // Each U has exact product residual alpha*virtual, evaluated uniformly at eta.
  const eigen=U.map((V,j)=>all(V.length).filter(l=>dot(l,one[j])===1&&P[j].every(({co,tau},t)=>dot(l,co)+tau*eta>=0&&mod(dot(l,co)+tau*eta)===mod(l[Math.floor(t/V.length)]*l[t%V.length]))));
  const hProfiles=all(H.length).filter(l=>dot(l,coords(unit,H))===1),branch=[];
  for(const g of hProfiles){
   const modes=eigen.map((E,j)=>E.filter(l=>H.every((v,i)=>dot(l,coords(v,U[j]))===g[i])).map(l=>dot(l,coords(DB[idx[j]],U[j]))));
   if(modes.some(m=>!m.length)){branch.push({g,modes:modes.map(m=>m.length),count:"0"});continue;}
   const unary=modes.map(m=>m.map(()=>true)),pairTable=new Map([...edges].map(([k,[i,j]])=>[k,Array.from({length:modes[i].length},()=>Array(modes[j].length).fill(true))]));
   const states=z(nb);
   function bit(v){const [t,f]=ml[v],a=coordinate[t];let x=dot(a.slice(0,H.length),g);for(const j of sup[t])x=mod(x+a[idx[j]]*modes[j][states[j]]);return x===0?-1:(x===2?1:0)^f;}
   let good=true;
   for(let r=0;r<phys.length;r++){
    const row=phys[r],J=rowScopes[r],ok=()=>{rowChecks++;const x=row.map(bit);return x.every(a=>a>=0)&&x.reduce((a,b)=>a+b,0)===1;};
    if(!J.length){{const pass=ok();good&&=pass;}}
    else if(J.length===1){let i=J[0];for(let a=0;a<modes[i].length;a++){states[i]=a;{const pass=ok();unary[i][a]&&=pass;}}}
    else{const [i,j]=J,T=pairTable.get(pk(i,j));for(let a=0;a<modes[i].length;a++)for(let b=0;b<modes[j].length;b++){states[i]=a;states[j]=b;{const pass=ok();T[a][b]&&=pass;}}}
   }
   if(!good){branch.push({g,modes:modes.map(m=>m.length),count:"0"});continue;}
   const D=[],bk=[],allow=(i,a,j,b)=>i<j?pairTable.get(pk(i,j))[a][b]:pairTable.get(pk(i,j))[b][a];
   for(let t=0;t<nb;t++){let i=ord[t];D[t]=modes[i].map(()=>0n);bk[t]=[];for(let a=0;a<modes[i].length;a++)if(unary[i][a]){
    if(!t){D[t][a]=1n;continue;}for(let b=0;b<modes[ord[t-1]].length;b++)if(D[t-1][b]&&allow(ord[t-1],b,i,a)){D[t][a]+=D[t-1][b];bk[t][a]=b;}
   }}
   const count=D.at(-1).reduce((a,b)=>a+b,0n);allCount+=count;branch.push({g,modes:modes.map(m=>m.length),count:String(count)});
   if(count){let a=D.at(-1).findIndex(v=>v>0n);for(let t=nb-1;t>=0;t--){states[ord[t]]=a;a=bk[t][a];}const word=materials.map((_,i)=>bit(i));if(word.some(a=>a<0)||word.reduce((a,b)=>a+b,0)!==N/3||phys.some(row=>row.reduce((s,i)=>s+word[i],0)!==1))throw Error("original backfill");backfills.push({eta,g,W:N/3,D:0,rows:N});}
  }
  data.push({eta,eigen:eigen.map(E=>E.length),branch});
 }
 let f0=1n,f1=2n;for(let i=1;i<n;i++)[f0,f1]=[f1,f0+f1];
 if(allCount!==f1+2n)throw Error("independent-set count");
 let brute2=0,brute3=null;for(const a of all(d,2)){const u=[1,...a],x=materials.map(v=>((v.reduce((s,c,i)=>s+c*u[i],0)%2)+2)%2);if(phys.every(r=>r.reduce((s,i)=>s+x[i],0)===1))brute2++;}
 if(n<=7){brute3=0;for(const a of all(d)){const u=[1,...a],x=materials.map(v=>dot(v,u));if(x.every(v=>v!==2)&&phys.every(r=>r.reduce((s,i)=>s+x[i],0)===1))brute3++;}}
 if(BigInt(brute2)!==allCount||(brute3!==null&&brute3!==brute2))throw Error("brute count");
 const excess=F.length-R.length-q;if(excess<(n-1)*(n-2)/2)throw Error("excess lower");
 return {n,N,logicalRows:M,Qdim:q,labels:labels.length,freq:F.length,translatedRank:R.length,productExcess:excess,missingPairGroups:groups.size,tested,fail,sharedFrequency:h,scopeCount:nb,commonLinearRank:H.length,localExcess:1,commonVirtualRank:1,scopeHist,pathOrder:ord,eigenBranches:data,exactCount:String(allCount),brute2,brute3,backfills,rowChecks};
}
return [run(4),run(7),run(8)];
}
console.log(JSON.stringify(run(),null,2));
