// Fixed abstract actual semantic relation closure replay; no raw native inventory.
const D=[0,63,52,11,56,38,21],sym=new Set(D.slice(0,4));
const op=(f,a,b,c)=>{let j=(a<<2)|(b<<1)|c;return j===0?0:j===7?1:(f>>(j-1))&1};
function all(n){let z=[[]];for(let j=0;j<n;j++)z=z.flatMap(a=>D.map(b=>[...a,b]));return z}
function preserve(R,p){let S=new Set(R.map(z=>z.join("")));for(let a of R)for(let b of R)for(let c of R){let w=p.map((f,i)=>op(f,a[i],b[i],c[i]));if(!S.has(w.join("")))return false}return true}
function fibers(f,C){let j=[],k=[];for(let i=0;i<f.ids.length;i++)(C.has(f.ids[i])?j:k).push(i);let map=new Map;for(let r of f.R){let key=j.map(i=>r[i]).join(""),z=k.map(i=>r[i]);if(!map.has(key))map.set(key,[]);map.get(key).push(z)}return [...map.values()].map(R=>({ids:k.map(i=>f.ids[i]),R}))}
function closure(n,bank,mask){let C=new Set(Array.from({length:n},(_,i)=>i).filter(i=>mask>>i&1)),I=Array.from({length:n},(_,i)=>i).filter(i=>!C.has(i));let F=bank.flatMap(f=>fibers(f,C)),cl=mask;
for(let p of all(I.length)){let P=new Map(I.map((x,j)=>[x,p[j]]));if(F.every(f=>preserve(f.R,f.ids.map(i=>P.get(i)))))for(let j=0;j<p.length;j++)if(sym.has(p[j]))cl|=1<<I[j]}
return cl}
const ex=[[1,0,0],[0,1,0],[0,0,1]],bank=[{ids:[0,1,2],R:ex},{ids:[0,3,4],R:ex}];
let cl=Object.fromEntries([0,1,2,8,10].map(C=>[C,closure(5,bank,C)]));
if(JSON.stringify(cl)!==JSON.stringify({0:0,1:31,2:2,8:8,10:31}))throw Error("two-row closure");
const R=ex.flatMap(a=>[0,1].filter(x=>!a[0]||x).map(x=>[...a,x])),joint=[{ids:[0,1,2,3],R}];
let cj=Object.fromEntries([0,8,1,9].map(C=>[C,closure(4,joint,C)]));
if(JSON.stringify(cj)!==JSON.stringify({0:8,1:15,8:8,9:15}))throw Error("joint closure");
console.log(JSON.stringify({cl,cj,joint:R}));
