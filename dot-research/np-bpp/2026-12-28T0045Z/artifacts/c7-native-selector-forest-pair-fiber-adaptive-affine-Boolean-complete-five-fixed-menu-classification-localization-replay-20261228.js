#!/usr/bin/env node
"use strict";
const cases=[
 {name:"independent_bits",n:2,clauses:[],gadget:1,gates:[["a",0],["a",0,1],["a",1],["p",0],["zero"]]},
 {name:"one_clause_three_selector_gates",n:3,clauses:[[[0,1],[1,-1],[2,1]]],gadget:1,gates:[["h",0,0,1],["h",0,1,1],["h",0,2,1],["s",0,1]]},
 {name:"two_opposite_shared",n:5,clauses:[[[0,1],[1,-1],[2,1]],[[0,-1],[3,1],[4,-1]]],gadget:0,gates:[["h",0,0,1],["s",1,0,1],["a",0]]},
 {name:"three_chain_two_remote_pairs",n:7,clauses:[[[0,1],[1,-1],[2,1]],[[2,-1],[3,1],[4,-1]],[[4,1],[5,1],[6,-1]]],gadget:0,gates:[["h",0,0,1],["s",2,0,1]]},
 {name:"three_star_three_shared_gates",n:7,clauses:[[[0,1],[1,1],[2,-1]],[[0,-1],[3,1],[4,1]],[[0,1],[5,-1],[6,1]]],gadget:0,gates:[["h",0,0,1],["h",1,0,1],["h",2,0,1]]}
];
const abs=x=>x<0n?-x:x,gcd=(a,b)=>b===0n?abs(a):gcd(b,a%b);
const frac=(n,d=1n)=>{if(!d)throw Error("den");if(d<0n){n=-n;d=-d;}const g=gcd(n,d);return [n/g,d/g]};
const fs=(a,b)=>frac(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),fm=(a,b)=>frac(a[0]*b[0],a[1]*b[1]),fd=(a,b)=>frac(a[0]*b[1],a[1]*b[0]);
function inverse(A){
 const n=A.length,Z=A.map((r,i)=>[...r.map(x=>frac(BigInt(x))),
   ...Array.from({length:n},(_,j)=>frac(BigInt(i===j?1:0)))]);
 for(let j=0;j<n;j++){
   let k=j;while(k<n&&!Z[k][j][0])k++;if(k===n)throw Error("singular");
   [Z[j],Z[k]]=[Z[k],Z[j]];
   const p=Z[j][j];Z[j]=Z[j].map(x=>fd(x,p));
   for(let i=0;i<n;i++)if(i!==j&&Z[i][j][0]){
     const a=Z[i][j];Z[i]=Z[i].map((x,k)=>fs(x,fm(a,Z[j][k])));
   }
 }
 return Z.map(r=>r.slice(n));
}
const P=1000003,mod=x=>((x%P)+P)%P,pow=(a,b)=>{
 let r=1;while(b){if(b&1)r=r*a%P;a=a*a%P;b=Math.floor(b/2)}return r;};
function basis(rows,d){
 let R=[],ids=[];
 for(let i=0;i<rows.length&&ids.length<d;i++){
   let v=rows[i].map(mod);
   for(const [j,w] of R)if(v[j]){const q=v[j];v=v.map((x,k)=>mod(x-q*w[k]));}
   const j=v.findIndex(x=>x!==0);if(j<0)continue;
   const inv=pow(v[j],P-2);v=v.map(x=>x*inv%P);
   R.push([j,v]);R.sort((a,b)=>a[0]-b[0]);ids.push(i);
 }
 if(ids.length!==d)throw Error("span");return ids;
}
const out=[];
for(const C of cases){
 const {n,clauses,gadget,gates}=C,m=clauses.length,b=n+2*m+gadget+1,p=gates.length,d=b+p;
 const zero=()=>Array(b).fill(0),one=()=>{const v=zero();v[0]=1;return v;},
 add=(a,b)=>a.map((x,j)=>x+b[j]),sub=(a,b)=>a.map((x,j)=>x-b[j]),dot=(a,b)=>a.reduce((s,x,j)=>s+x*b[j],0);
 const H=(r,i)=>{const h=zero();if(i<2)h[1+n+2*r+i]=1;else{h[0]=1;h[1+n+2*r]=-1;h[1+n+2*r+1]=-1;}return h;};
 const Lit=(r,i)=>{const [v,sign]=clauses[r][i],l=zero();l[0]=sign===1?0:1;l[v+1]=sign;return l;};
 const F=tag=>{
   const kind=tag[0];if(kind==="zero")return zero();let v=zero(),com=0;
   if(kind==="a"){v[tag[1]+1]=1;com=tag[2]??0;}
   else if(kind==="p"){v[1+n+2*m+tag[1]]=1;com=tag[2]??0;}
   else if(kind==="h"||kind==="s"){
     v=H(tag[1],tag[2]);if(kind==="s")v=sub(Lit(tag[1],tag[2]),v);com=tag[3]??0;
   }else throw Error("tag");
   return com?sub(one(),v):v;
 };
 const G=gates.map(F),ag=[];
 for(let bits=0;bits<(1<<n);bits++){
   const a=Array.from({length:n},(_,i)=>(bits>>i)&1);
   const elig=clauses.map(c=>c.map(([v,s],i)=>(s===1?a[v]:1-a[v])?i:-1).filter(i=>i>=0));
   if(elig.some(e=>!e.length))continue;
   function rec(r,h){
     if(r===m){for(let x=0;x<(1<<gadget);x++)ag.push([1,...a,...h,...Array.from({length:gadget},(_,j)=>(x>>j)&1)]);return;}
     for(const i of elig[r])rec(r+1,[...h,i===0?1:0,i===1?1:0]);
   }
   rec(0,[]);
 }
 const menu=[];
 for(const ar of ag){
   function rec(j,s){if(j===p){menu.push([...ar,...s]);return;}rec(j+1,[...s,0]);if(!dot(G[j],ar))rec(j+1,[...s,1]);}
   rec(0,[]);
 }
 const A=basis(menu,d).map(i=>menu[i]),AI=inverse(A);
 const Di=AI.map(row=>row.reduce((s,x)=>s*x[1]/gcd(s,x[1]),1n)),N=AI.map((r,i)=>r.map(x=>x[0]*Di[i]/x[1]));
 const dn=Di.map(Number),nn=N.map(r=>r.map(Number));
 if(dn.some(x=>!Number.isSafeInteger(x))||nn.some(r=>r.some(x=>!Number.isSafeInteger(x))||
    r.reduce((s,x)=>s+Math.abs(x),0)>1e12))throw Error("integer range");
 const actual=new Set();
 for(let x=0;x<(1<<d);x++){
   const vals=Array.from({length:d},(_,j)=>(x>>j)&1);
   const num=nn.map(row=>dot(row,vals));if(num.some((q,i)=>q%dn[i]))continue;
   const f=num.map((q,i)=>q/dn[i]);
   if(A.some((r,i)=>dot(r,f)!==vals[i]))throw Error("substitute");
   if(menu.every(r=>{const z=dot(r,f);return z===0||z===1}))actual.add(f.join(","));
 }
 const D=new Set();
 const put=v=>{D.add(v.join(","));D.add(sub(one(),v).join(","));};put(zero());
 for(let j=0;j<n+gadget;j++){let v=zero();v[j<n?j+1:1+n+2*m+j-n]=1;put(v);}
 const occ=[];
 for(let r=0;r<m;r++)for(let i=0;i<3;i++){
   const h=H(r,i),s=sub(Lit(r,i),h);put(h);put(s);
   const [v,sign]=clauses[r][i];occ.push({r,v,sign,bits:[h,s]});
 }
 for(let i=0;i<occ.length;i++)for(let j=0;j<i;j++)
   if(occ[i].r!==occ[j].r&&occ[i].v===occ[j].v&&occ[i].sign===-occ[j].sign)
     for(const v of occ[i].bits)for(const w of occ[j].bits)put(add(v,w));
 const predicted=new Set();let localizedFail=[],maxActive=0,maxTouched=0;
 for(const fd of D){
  const f0=fd.split(",").map(Number);
  for(let mode=0;mode<3**p;mode++){
   const types=[];let mm=mode;for(let j=0;j<p;j++){types.push(mm%3);mm=Math.floor(mm/3);}
   const ps=types.map((t,j)=>t?j:-1).filter(j=>j>=0);
   if(!ag.every(ar=>dot(f0,ar)+ps.reduce((s,j)=>s+1-dot(G[j],ar),0)<=1))continue;
   let f=[...f0,...Array(p).fill(0)];
   for(const j of ps){if(types[j]===1)f[b+j]++;else{f[0]++;for(let i=0;i<b;i++)f[i]-=G[j][i];f[b+j]--;}}
   predicted.add(f.join(","));maxActive=Math.max(maxActive,ps.length);
   const T=new Set();
   for(let r=0;r<m;r++)if(f0[1+n+2*r]||f0[1+n+2*r+1])T.add(r);
   for(const j of ps)for(let r=0;r<m;r++)if(G[j][1+n+2*r]||G[j][1+n+2*r+1])T.add(r);
   maxTouched=Math.max(maxTouched,T.size);
   // All actual local root/gadget values, only touched clause selectors eligible.
   for(let x=0;x<(1<<n);x++){
    const a=Array.from({length:n},(_,i)=>(x>>i)&1),tarr=[...T];
    const elig=tarr.map(r=>clauses[r].map(([v,s],i)=>(s===1?a[v]:1-a[v])?i:-1).filter(i=>i>=0));
    if(elig.some(e=>!e.length))continue;
    function rec(q,h){
     if(q===tarr.length){
      for(let gb=0;gb<(1<<gadget);gb++){
       const ar=[1,...a,...h,...Array.from({length:gadget},(_,i)=>(gb>>i)&1)];
       const v=dot(f0,ar),z=v+ps.reduce((s,j)=>s+1-dot(G[j],ar),0);
       if((v!==0&&v!==1)||z>1)localizedFail.push({fd,mode,ar,v,z});
      }
      return;
     }
     const r=tarr[q];for(const i of elig[q]){
       let t=h.slice();t[2*r]=i===0?1:0;t[2*r+1]=i===1?1:0;rec(q+1,t);
     }
    }
    rec(0,Array(2*m).fill(0));
   }
  }
 }
 const extra=[...actual].filter(x=>!predicted.has(x)),missing=[...predicted].filter(x=>!actual.has(x));
 out.push({name:C.name,dim:d-1,aggregateMenu:ag.length,fullMenu:menu.length,affineAssignments:1<<d,
   actual:actual.size,predicted:predicted.size,maxActive,maxTouched,extra,missing,localizedFailures:localizedFail.slice(0,3)});
}
console.log(JSON.stringify(out,null,2));
const expected=[30,94,108,88,160];
if(out.some((x,i)=>x.actual!==expected[i]||x.predicted!==expected[i]||x.extra.length||x.missing.length||x.localizedFailures.length))
 throw Error("unexpected fixed classification");
