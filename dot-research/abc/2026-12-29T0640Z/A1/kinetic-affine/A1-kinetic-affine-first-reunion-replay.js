"use strict";
// Standalone Node, exact rational crossings for the small integer controls below.
// Every product certified here remains below 2^53; no numerical tolerance.
const must=(p,m)=>{if(!p)throw Error(m)};
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function rat(a,b){if(b<0){a=-a;b=-b}let d=gcd(a,b);return [a/d,b/d]}
const cmp=(x,y)=>Math.sign(x[0]*y[1]-y[0]*x[1]), key=x=>x.join("/"), mid=(x,y)=>rat(x[0]*y[1]+y[0]*x[1],2*x[1]*y[1]);
function rootForest(n){
 const left=new Int32Array(n).fill(-1),right=new Int32Array(n).fill(-1),p=new Int32Array(n).fill(-1);
 const auxroot=x=>p[x]<0||(left[p[x]]!==x&&right[p[x]]!==x);
 function rot(x){let y=p[x],z=p[y],a=right[y]===x,b=a?left[x]:right[x];
  if(!auxroot(y)){if(left[z]===y)left[z]=x;else right[z]=x}p[x]=z;
  if(a){left[x]=y;right[y]=b}else{right[x]=y;left[y]=b}p[y]=x;if(b>=0)p[b]=y;
 }
 function splay(x){while(!auxroot(x)){let y=p[x];if(!auxroot(y)){if((left[p[y]]===y)===(left[y]===x))rot(y);else rot(x)}rot(x)}}
 function access(x){let old=-1;for(let y=x;y>=0;y=p[y]){splay(y);right[y]=old;old=y} splay(x)}
 return {root(x){access(x);while(left[x]>=0)x=left[x];splay(x);return x},
   link(x,y){access(x);must(left[x]<0,"link nonroot");p[x]=y},
   cut(x){access(x);const h=left[x];must(h>=0,"cut at root");left[x]=-1;p[h]=-1}}
}
function local(v,H,a,b,prio,strict){
 let rk=j=>strict&&j===v?-1:prio[j];
 let line=H.slice().sort((x,y)=>a[y]-a[x]||b[x]-b[y]||rk(x)-rk(y));
 line=line.filter((x,j)=>j===0||a[x]!==a[line[j-1]]);
 const C=[],T=[];for(const j of line){let q;while(C.length){const k=C.at(-1);q=rat(b[j]-b[k],a[k]-a[j]);if(C.length===1||cmp(q,T.at(-1))>=0)break;C.pop();T.pop()}if(C.length)T.push(q);C.push(j)}
 const E=[];for(let z=0;z<T.length;){let j=z+1;while(j<T.length&&cmp(T[z],T[j])===0)j++;let tie=C[z];for(let k=z+1;k<=j;k++)if(rk(C[k])<rk(tie))tie=C[k];E.push([T[z],tie,C[j]]);z=j}
 return [C[0],E]
}
function direct(G,a,b,z,P,strict){
 let vl=a.map((q,i)=>q*P[0]+b[i]*P[1]);
 return G.map((adj,i)=>{let w=i;for(let j of adj)if(vl[j]<vl[w]||vl[j]===vl[w]&&z[j]<z[w])w=j;
 return strict&&vl[w]===vl[i]?i:w})
}
function walk(f,x,X){const seen=new Set();while(f[x]!==x&&(!X||!X.has(x))){must(!seen.has(x),"cycle");seen.add(x);x=f[x]}return x}
function path(f,s){let p=[s];while(f[p.at(-1)]!==p.at(-1)){must(p.length<=f.length,"path cycle");p.push(f[p.at(-1)])}return p}
let seed=176341;function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>9)%n}
const data={banks:0,localEnvelopeChanges:0,coincidentMultiStateBatches:0,globalEventSamples:0,hiddenOrTieChanges:0,allPairDirectSamples:0,forestVsDirectRootChecks:0,pointerChecks:0,prefixChecks:0,affinePhysicalControl:false,automaticSplitAndReunionChecks:0,splitNontrivial:0,actualReunions:0,sameTerminalAfterSplit:0};
for(let rep=0;rep<125;rep++){
 let n=4+rep%13,G=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>j).filter(j=>j!==i&&rng(5)<2)),a=G.map(()=>rng(15)-7),b=G.map(()=>rng(19)-9),z=G.map((_,i)=>i),X=new Set(G.map((_,i)=>i).filter(()=>!rng(5)));for(let j=n-1;j>0;j--){let k=rng(j+1);[z[k],z[j]]=[z[j],z[k]]}
 if(rep%9===0)b.fill(1);const strict=rep%2===0, ev=new Map(),f=Array(n),full=new Map(),states=new Map();
 for(let v=0;v<n;v++){const [ini,E]=local(v,[v,...G[v]],a,b,z,strict);f[v]=ini;for(const [t,at,after] of E){let q=key(t);if(!ev.has(q))ev.set(q,{t,U:[]});ev.get(q).U.push([v,at,after]);data.localEnvelopeChanges++}}
 for(let i=0;i<n;i++)for(let j=0;j<i;j++)if(a[i]!==a[j]){let t=rat(b[j]-b[i],a[i]-a[j]);full.set(key(t),t)}
 const events=[...ev.values()].sort((x,y)=>cmp(x.t,y.t)),all=[...full.values()].sort(cmp);
 const F=rootForest(n),FX=rootForest(n);for(let v=0;v<n;v++)if(f[v]!==v){F.link(v,f[v]);if(!X.has(v))FX.link(v,f[v])}
 const pref=[0],nom=direct(G,a,b,z,[0,1],strict);while(pref.length<=4&&nom[pref.at(-1)]!==pref.at(-1))pref.push(nom[pref.at(-1)]);
 const Rpath=path(nom,0),Rset=new Set(Rpath),common=rootForest(n),absorbing=rootForest(n);
 for(let v=0;v<n;v++)if(f[v]!==v){if(f[v]===nom[v])common.link(v,f[v]);if(!Rset.has(v))absorbing.link(v,f[v])}
 const need=new Map(pref.slice(0,-1).map((u,k)=>[u,pref[k+1]]));let mismatch=[...need].filter(([v,t])=>f[v]!==t).length;
 function batch(U,index){
  const changes=U.filter(r=>f[r[0]]!==r[index]);
  for(const [v] of changes){if(f[v]!==v){F.cut(v);if(!X.has(v))FX.cut(v);if(f[v]===nom[v])common.cut(v);if(!Rset.has(v))absorbing.cut(v)}if(need.has(v)&&f[v]!==need.get(v))mismatch--}
  for(const row of changes){let v=row[0],w=row[index];if(w!==v){F.link(v,w);if(!X.has(v))FX.link(v,w);if(w===nom[v])common.link(v,w);if(!Rset.has(v))absorbing.link(v,w)}f[v]=w;if(need.has(v)&&w!==need.get(v))mismatch++}
 }
 function save(k){let u=common.root(0),changed=f[u]!==nom[u],w=changed&&f[u]!==u?absorbing.root(f[u]):-1;states.set(k,{split:changed?u:-1,rejoin:Rset.has(w)?w:-1,f:f.slice(),end:f.map((_,v)=>F.root(v)),avoid:f.map((_,v)=>FX.root(v)),mismatch})}
 save("init");for(const {t,U} of events){if(U.length>1)data.coincidentMultiStateBatches++;
  batch(U,1);save(key(t)+":eq");batch(U,2);save(key(t)+":right");data.globalEventSamples+=2;
 }
 function ck(t,ix){let scan=direct(G,a,b,z,t,strict),st=states.get(ix);for(let i=0;i<n;i++){must(scan[i]===st.f[i],"pointer");data.pointerChecks++;
  must(walk(scan,i)===st.end[i]&&walk(scan,i,X)===st.avoid[i],"two forests");data.forestVsDirectRootChecks+=2}
  let real=path(scan,0),l=0;while(l<real.length&&l<Rpath.length&&real[l]===Rpath[l])l++;
  let diff=l===real.length&&l===Rpath.length?-1:real[l-1],w=diff<0?-1:(real.slice(l).find(j=>Rset.has(j))??-1);
  must(diff===st.split&&w===st.rejoin,"automatic first difference and first reunion");data.automaticSplitAndReunionChecks++;if(diff>=0){data.splitNontrivial++;if(w>=0)data.actualReunions++;if(real.at(-1)===Rpath.at(-1))data.sameTerminalAfterSplit++}
  must([...need].filter(([u,w])=>scan[u]!==w).length===st.mismatch,"prefix counter");data.prefixChecks++;data.allPairDirectSamples++
 }
 let ind="init";if(!all.length)ck([0,1],ind);else{
  ck(rat(all[0][0]-all[0][1],all[0][1]),ind);
  for(let k=0;k<all.length;k++){let t=all[k],u=key(t),event=ev.has(u);
   ck(t,event?u+":eq":ind);if(event){if(ev.get(u).U.some(r=>r[1]!==r[2]))data.hiddenOrTieChanges++;ind=u+":right"}
   ck(k+1<all.length?mid(t,all[k+1]):rat(t[0]+t[1],t[1]),ind);
  }
 }data.banks++;
}
const geo=[[0,6],[1,0],[-1,0],[0,2]],G=geo.map((_,i)=>geo.map((_,j)=>j).filter(j=>j!==i));
const a=geo.map(([x])=>-2*x),b=geo.map(([x,y])=>x*x+y*y),z=[0,1,2,3];
for(let k=-16;k<=16;k++){const w=walk(direct(G,a,b,z,[k,8],true),0);must(w===1||w===2,"physical never selects upper-site")}
const box=[36,9,9,4];must(walk(direct(G,[0,0,0,0],box,z,[0,1],true),0)===3,"interval false alarm");data.affinePhysicalControl=true;
console.log(JSON.stringify(data,null,2));