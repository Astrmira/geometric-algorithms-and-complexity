// Deterministic actual analytic carrier: h=5, no target labels in ownership/closure evaluation.
// Can run with node. No dependency.
const h=5;
let N=0,R=[],O=[],kind=[],major=[];
function variable(k,sign){const v=++N; kind[v]=k; major[v]=sign; return v}
function row(ls,o,k){if(!ls.includes(o))throw Error("nonincident owner");R.push(ls);O.push(o);}
const a=Array.from({length:h},()=>variable("seed",-1));
const privateOld=[];
function priv(){const x=variable("private",-1);privateOld.push(x);return x}
for(const x of a)row([x,priv(),priv()],x,"bad");
// A deterministic full binary tree by recursive balanced split.
function andTree(xs){if(xs.length===1)return xs[0];const k=Math.floor(xs.length/2);
 const l=andTree(xs.slice(0,k)),r=andTree(xs.slice(k)),c=variable("and",1); row([-l,-r,c],c,"and");return c;}
const root=andTree(a), leaves=[];
function broadcast(parent,k){if(k===1){leaves.push(parent);return;}
 const l=variable("copy",1),r=variable("copy",1);
 row([-parent,l,priv()],l,"copy");row([-parent,r,priv()],r,"copy");
 const z=Math.floor(k/2);broadcast(l,z);broadcast(r,k-z);}
broadcast(root,h); if(leaves.length!==h)throw Error("leaves");
for(let i=0;i<h;i++)row([-a[i],leaves[i],priv()],-a[i],"critical");
priv();priv();
const n0=N,m0=R.length;
const plus=Array(N+1).fill(0),neg=Array(N+1).fill(0);
for(const ls of R)for(const x of ls)(x>0?plus:neg)[Math.abs(x)]++;
const privateSet=new Set(privateOld),padOldUsed=new Set(),freshUsed=[],freshFree=[];
for(let v=1;v<=n0;v++)for(const s of [1,-1]){
 const d=(s===major[v]?3:2)-(s===1?plus[v]:neg[v]);if(d<0)throw Error("degree");
 for(let i=0;i<d;i++){
   const f=variable("filler",-1),g=variable("filler",-1);
   if(s<0&&privateSet.has(v)&&!padOldUsed.has(v)){row([s*v,-f,-g],-v,"pad");padOldUsed.add(v);freshFree.push(f,g);}
   else{row([s*v,-f,-g],-f,"pad");freshUsed.push(f);freshFree.push(g);}
 }
}
const q=R.length-m0;
function fill(u,v,w,nused){
 row([u,v,-w],-w,"fill1");row([-u,v,w],nused>=1?v:-u,"fill2");
 row([u,-v,-w],nused>=2?u:-v,"fill3");row([-u,-v,w],w,"fill4");
}
while(freshUsed.length>=2)fill(freshUsed.shift(),freshUsed.shift(),freshFree.shift(),2);
if(freshUsed.length)fill(freshUsed.shift(),freshFree.shift(),freshFree.shift(),1);
while(freshFree.length)fill(freshFree.shift(),freshFree.shift(),freshFree.shift(),0);
if(N!==69*h-15||R.length!==115*h-25||n0!==9*h-3||m0!==5*h-3||q!==30*h-6)throw Error("counts");
const signCounts=Array.from({length:N+1},()=>[0,0]), tokens=new Set(),scopes=new Set();
for(let r=0;r<R.length;r++){
 let ls=R[r],o=O[r],key=ls.slice().sort((a,b)=>a-b).join(",");
 if(ls.length!==3||new Set(ls.map(Math.abs)).size!==3||scopes.has(key)||tokens.has(o)||!ls.includes(o))throw Error("physical chart");
 scopes.add(key);tokens.add(o);
 for(let l of ls)signCounts[Math.abs(l)][l>0?0:1]++;
}
for(let v=1;v<=N;v++)if(signCounts[v][major[v]>0?0:1]!==3||signCounts[v][major[v]>0?1:0]!==2||!tokens.has(v*major[v]))throw Error("balanced/majority");
const seedRows=[],rules=[];
for(let r=0;r<R.length;r++){let ls=R[r],o=O[r];if(ls.every(l=>l>0))seedRows.push(r);else if(o>0)rules.push([o,ls.filter(l=>l<0).map(l=>-l)]);}
if(seedRows.length!==h||seedRows.some((r,i)=>O[r]!==a[i]))throw Error("bad seed IDs");
function closure(mask){
 const F=new Set(a.filter((_,i)=>mask>>i&1));
 for(;;){let k=F.size;for(const [head,body] of rules)if(body.every(v=>F.has(v)))F.add(head);if(k===F.size)break}return F;
}
const full=closure((1<<h)-1),support=new Map(a.map((v,i)=>[v,1<<i]));
for(;;){let k=support.size;for(const [v,W] of rules)if(!support.has(v)&&W.every(u=>support.has(u)))support.set(v,W.reduce((z,u)=>z|support.get(u),0));if(k===support.size)break;}
if(support.size!==full.size)throw Error("support derivation");
let poly=new Map();
function add(t,c){poly.set(t,(poly.get(t)||0)+c)}
for(let ls of R){
 let oldtrue=ls.filter(l=>l<0).map(l=>-l),oldfalse=ls.filter(l=>l>0);
 for(let b=0;b<1<<oldfalse.length;b++){
   let V=[...oldtrue,...oldfalse.filter((_,i)=>b>>i&1)];
   if(V.some(v=>!support.has(v)))continue;
   let s=V.reduce((a,v)=>a|support.get(v),0),par=b.toString(2).replace(/0/g,"").length%2;
   add(s,par?-1:1);
 }
}
let terms=[...poly].filter(([s,c])=>c!==0).sort((a,b)=>a[0]-b[0]);
let d=[],totalChecks=0;
for(let y=0;y<1<<h;y++){
 const F=closure(y),P=new Set([...support].filter(([v,s])=>(s&y)===s).map(([v])=>v));
 if(F.size!==P.size||[...F].some(v=>!P.has(v)))throw Error("support mismatch");
 const D=R.reduce((z,ls)=>z+(ls.every(l=>l>0?!F.has(l):F.has(-l))?1:0),0);totalChecks+=R.length;
 const evalPoly=terms.reduce((z,[S,c])=>z+((S&y)===S?c:0),0);
 if(D!==evalPoly||D!==(y===(1<<h)-1?0:h))throw Error("actual defect mismatch");
 d.push(D);
}
console.log(JSON.stringify({h,n0,m0,q,N,M:R.length,allSeedClosure:full.size,rules:rules.length,
terms,Dproper:[...new Set(d.slice(0,-1))],Dall:d.at(-1),totalChecks,seedSubsets:d.length,actualRows:R,owners:O,majority:major.slice(1)},null,2));
