// Standalone predeclared analytic actual GF3 owner phase Gauss Rayleigh replay.
// Pure ECMAScript BigInt; no external data, no raw files, no libraries.
function runGram(){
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
const results=[],grams=[];
for(const S of specs){
 const X=make(S),d=X.ch.d,R=gram(X,d),small=d<=3;let hist={},checks=0,exact=0;
 if(small)for(let t=0;t<3**d;t++){const v=dec(t,d),P=physical(S,X,v);hist[P.q]=(hist[P.q]??0)+1;checks+=S.n;if(P.q===0)exact++;}
 if(small){
  const H=R.H.map(r=>r.map(()=>0n)),G=H.map(r=>r.slice());for(let t=0;t<3**d;t++){const v=dec(t,d),p=physical(S,X,v),row=[1n],d1=v.length;
    for(const q of X.dict){const a=mod(q.p[0]+v.reduce((s,x,i)=>s+x*q.p[1+i]+x*v.reduce((t,z,j)=>t+z*q.p[1+d1+i*d1+j],0),0));row.push(BigInt(a===1),BigInt(a===2));}
    for(let i=0;i<row.length;i++)for(let j=0;j<row.length;j++){H[i][j]+=row[i]*row[j];G[i][j]+=BigInt(p.q)*row[i]*row[j];}
  }if(R.H.some((r,i)=>r.some((v,j)=>v!==H[i][j]||R.G[i][j]!==G[i][j])))throw Error("full brute Gram");
 }
 results.push({name:S.name,n:S.n,d,dict:X.dict.length,weight:X.dict.reduce((a,b)=>a+b.w,0),constCost:X.constCost,...R.stats,small,smallHist:hist,smallOriginalRows:checks,smallZero:exact,H00:R.H[0][0].toString(),G00:R.G[0][0].toString()});
 grams.push({H:R.H,G:R.G});
}
return {results,grams};

}
function runNeg(grams,results){
const abs=a=>a<0n?-a:a;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t;}return a;}
function rat(a,b=1n){if(b<0n){a=-a;b=-b;}if(b===0n)throw Error("den");let g=gcd(a,b);return [a/g,b/g];}
const add=(x,y)=>rat(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),neg=x=>[-x[0],x[1]],sub=(x,y)=>add(x,neg(y));
const mul=(x,y)=>rat(x[0]*y[0],x[1]*y[1]),div=(x,y)=>rat(x[0]*y[1],x[1]*y[0]),str=x=>x[0]+"/"+x[1],lt=(x,y)=>x[0]*y[1]<y[0]*x[1];
function negDirection(A){
 let n=A.length,Q=A.map(r=>r.map(x=>rat(x))),B=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>rat(i===j?1n:0n)));
 while(Q.length){
  let j=Q.findIndex((r,i)=>r[i][0]<0n);if(j>=0)return B[j];
  j=Q.findIndex((r,i)=>r[i][0]>0n);
  if(j<0){for(let i=0;i<Q.length;i++)for(let k=i+1;k<Q.length;k++)if(Q[i][k][0])return B[i].map((x,l)=>Q[i][k][0]>0n?sub(x,B[k][l]):add(x,B[k][l]));return null;}
  if(j){[Q[0],Q[j]]=[Q[j],Q[0]];for(const r of Q)[r[0],r[j]]=[r[j],r[0]];[B[0],B[j]]=[B[j],B[0]];}
  const P=Q[0][0],a=Q[0].map(x=>div(x,P));
  B=B.slice(1).map((v,i)=>v.map((x,k)=>sub(x,mul(a[i+1],B[0][k]))));
  Q=Q.slice(1).map((r,i)=>r.slice(1).map((x,k)=>sub(x,mul(a[i+1],Q[0][k+1]))));
 }
 return null;
}

const qform=(A,p)=>A.reduce((s,r,i)=>add(s,r.reduce((t,x,j)=>add(t,mul(rat(x),mul(p[i],p[j]))),rat(0n))),rat(0n));
const out=[];
for(let k=0;k<grams.length;k++){
 const {H,G}=grams[k],n=results[k].n,theta=BigInt(n/3),A=G.map((r,i)=>r.map((x,j)=>x-theta*H[i][j])),p=negDirection(A);
 let v=null,ratio=null;if(p){const a=qform(G,p),b=qform(H,p);if(qform(A,p)[0]>=0n||b[0]<=0n)throw Error("bad negative direction");ratio=str(div(a,b));let l=p.reduce((s,x)=>s*x[1]/gcd(s,x[1]),1n);v=p.map(x=>String(x[0]*(l/x[1])));}
 out.push({theta:String(theta),negative:!!p,ratio,integerVector:v});
}return out;
}
function runCE(grams,neg){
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

// Measured support-factorization acceleration for conditional Gram moments.
// No structural assumption: all remaining active normal supports joined; check
// each polynomial is assigned wholly to one component.
function restrict(p,d,fixed,rem){
 const c0=p[0],l=p.slice(1,1+d),A=Array.from({length:d},(_,i)=>p.slice(1+d+i*d,1+d+(i+1)*d));
 let c=c0;for(const [i,x]of fixed){c+=l[i]*x;for(const [j,y]of fixed)c+=A[i][j]*x*y;}
 return [mod(c),...rem.map(i=>mod(l[i]+2*[...fixed].reduce((a,[j,x])=>a+A[i][j]*x,0))),...rem.flatMap(i=>rem.map(j=>A[i][j]))];
}
function moments(X,p,FIX){
 const d=X.ch.d,rem=Array.from({length:d},(_,i)=>i).filter(i=>!FIX.has(i)),r=rem.length;
 const R=X.dict.map(({p,w},i)=>({p:restrict(p,d,FIX,rem),w,co:[p],i}));let C=BigInt(X.constCost),P=p[0],q=[];
 const parent=Array.from({length:r},(_,i)=>i),find=i=>parent[i]===i?i:parent[i]=find(parent[i]);
 for(const T of R){T.I=compact(T.p,r).I;if(!T.I.length){const a=T.p[0];if(a){C+=BigInt(T.w);P+=p[1+2*T.i+a-1];}continue;}for(const j of T.I)parent[find(j)]=find(T.I[0]);q.push(T);}
 const lists=new Map();for(let i=0;i<r;i++){const a=find(i);if(!lists.has(a))lists.set(a,{I:[],Q:[]});lists.get(a).I.push(i);}
 for(const T of q){const a=find(T.I[0]);if(T.I.some(i=>find(i)!==a))throw Error("comp");lists.get(a).Q.push(T);}
 let M=[1n,P,P*P,C,C*P,C*P*P],stats={maxComp:0,profiles:0,calls:0};
 for(const {I,Q}of lists.values()){
  const dd=I.length;stats.maxComp=Math.max(stats.maxComp,dd);
  if(dd>8)throw Error("unmeasured big component");
  const Xc={constCost:0,dict:Q.map(T=>({p:restrict(T.p,r,new Map(),I),w:T.w}))},a=[0n,...Q.flatMap(T=>[p[1+2*T.i],p[2+2*T.i]])],J=gram(Xc,dd);stats.profiles+=J.stats.profiles;stats.calls+=J.stats.calls;
  const bil=(A,x,y)=>A.reduce((s,r,i)=>s+r.reduce((t,z,j)=>t+x[i]*z*y[j],0n),0n),e=a.map((_,i)=>BigInt(i===0));
  const N=[J.H[0][0],bil(J.H,e,a),bil(J.H,a,a),J.G[0][0],bil(J.G,e,a),bil(J.G,a,a)], [c,v,vv,w,wv,wvv]=M,[c2,v2,vv2,w2,wv2,wvv2]=N;
  M=[c*c2,v*c2+c*v2,vv*c2+2n*v*v2+c*vv2,w*c2+c*w2,wv*c2+w*v2+v*w2+c*wv2,wvv*c2+2n*wv*v2+w*vv2+vv*w2+2n*v*wv2+c*wvv2];
 }
 return {H:M[2],G:M[5],stats};
}
function ceilRatio(G,H){return Number((G+H-1n)/H);}
const out=[];
for(let k=0;k<specs.length;k++){
 const S=specs[k],X=make(S),d=X.ch.d,H=grams[k].H.map(r=>r.map(BigInt)),G=grams[k].G.map(r=>r.map(BigInt)),bil=(A,x)=>A.reduce((s,r,i)=>s+r.reduce((t,z,j)=>t+x[i]*z*x[j],0n),0n);
 const p0=Array(1+2*X.dict.length).fill(0n);p0[0]=1n;
 const p1=[BigInt(2*S.n+1-X.constCost),...X.dict.flatMap(T=>[-BigInt(T.w),-BigInt(T.w)])];
 const modes=[["h0",p0],["h1-fixed-tilt",p1]];
 if(neg[k].negative&&X.dict.length)modes.push(["h1-threshold-negative",neg[k].integerVector.map(BigInt)]);
 const res=[];
 for(const [label,p]of modes){
  let E=bil(H,p),C=bil(G,p);if(E<=0n)throw Error("initial E");
  const init=[C.toString(),E.toString()],fixed=new Map(),blocks=d===19?[[17,18],...Array.from({length:17},(_,i)=>[i])]:Array.from({length:d},(_,i)=>[i]);
  let calls=0,profiles=0,maxComp=0,checks=0;
  for(const B of blocks){
   const children=Array.from({length:3**B.length},(_,i)=>dec(i,B.length)).map(a=>{const F=new Map(fixed);B.forEach((j,k)=>F.set(j,a[k]));const R=moments(X,p,F);calls+=R.stats.calls;profiles+=R.stats.profiles;maxComp=Math.max(maxComp,R.stats.maxComp);return {a,...R};});
   if(children.reduce((s,x)=>s+x.H,0n)!==E||children.reduce((s,x)=>s+x.G,0n)!==C)throw Error("conditional partition "+S.name+label);
   let j=-1;for(let i=0;i<children.length;i++)if(children[i].H>0n&&(j<0||children[i].G*children[j].H<children[j].G*children[i].H))j=i;
   if(j<0)throw Error("no positive child");let R=children[j];if(R.G*E>C*R.H)throw Error("ratio");B.forEach((v,i)=>fixed.set(v,R.a[i]));E=R.H;C=R.G;checks++;
  }
  const v=Array.from({length:d},(_,i)=>fixed.get(i)),P=physical(S,X,v);
  if(C!==BigInt(P.q)*E)throw Error("final ratio mismatch");
  res.push({label,init,initRatio:Number(init[0])/Number(init[1]),final:{q:P.q,M:P.M,W:P.W,D:P.D,del:P.del,exactRows:P.exactRows},phase:v,conditionalBlocks:checks,maxComp,calls,profiles,originalRows:S.n});
 }
 out.push({name:S.name,modes:res});
}
return out;
}
const R=runGram(),neg=runNeg(R.grams,R.results);
const grams=R.grams.map(({H,G})=>({H:H.map(r=>r.map(String)),G:G.map(r=>r.map(String))}));
const ce=runCE(grams,neg);
console.log(JSON.stringify({gram:R.results,threshold:neg,ce},null,2));
