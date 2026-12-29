function control(){
 let seed=0x1ad2073;function rnd(k){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%k}
 const mod=(x,p)=>(x%p+p)%p,choices=(p,n)=>{let v=[[]];for(let j=0;j<n;j++)v=v.flatMap(a=>Array.from({length:p},(_,i)=>a.concat(i)));return v};
 function add(A,w,p){let v=w.map(z=>mod(z,p));for(let i=0;i<v.length;i++)if(v[i]){let u=A.get(i);if(u){let c=v[i];for(let j=i;j<v.length;j++)v[j]=mod(v[j]-c*u[j],p)}else{if(v[i]===2)v=v.map(z=>mod(2*z,p));A.set(i,v);return true}}return false}
 function red(A,w,p){let v=w.map(z=>mod(z,p));for(let i=0;i<v.length;i++)if(v[i]&&A.has(i)){let c=v[i],u=A.get(i);for(let j=i;j<v.length;j++)v[j]=mod(v[j]-c*u[j],p)}return v}
 function canonical(A,p){let rows=[...A.entries()].sort((a,b)=>b[0]-a[0]);let o=new Map();for(let [i,v]of rows)o.set(i,red(o,v,p));return [...o.entries()].sort((a,b)=>a[0]-b[0]).map(x=>x[1].join("")).join(".")}
 function nullspace(A,n,p){let out=[];for(let i=0;i<n;i++)if(!A.has(i)){let v=Array(n).fill(0);v[i]=1;for(let k=n-1;k>=0;k--)if(A.has(k)){let w=A.get(k);v[k]=mod(-w.reduce((s,x,j)=>s+(j>k?x*v[j]:0),0),p)}out.push(v)}return out}
 const dot=(a,b,p)=>mod(a.reduce((s,x,i)=>s+x*b[i],0),p),apply=(D,h,p)=>D.map(a=>dot(a,h,p));
 function solve(eq,d,p){let A=new Map;for(let row of eq)add(A,row,p);if(A.has(d))return null;let x=Array(d+1).fill(0);x[d]=p-1;for(let i=d-1;i>=0;i--)if(A.has(i)){let r=A.get(i);x[i]=mod(-r.reduce((s,z,j)=>s+(j>i?z*x[j]:0),0),p)}
   let homogeneous=new Map;for(let r of A.values())add(homogeneous,r.slice(0,d),p);return{base:x.slice(0,d),dirs:nullspace(homogeneous,d,p)}}
 let cases=0,nodes=0,brute=0,coreCalls=0,strict=0,positive=0,negative=0,greedySteps=0,rankChecks=0,details=[];
 function run(p,d,l,D,E,k,name){
  let hs=choices(p,d),lines=choices(p,l).filter(x=>x.some(Boolean)&&x.find(Boolean)===1),maps=D.map(A=>A.map(x=>x.slice()));
  function feasible(H,e,I){let ns=nullspace(H,l,p),eq=[e.concat(1)];for(let i of I)for(let q of ns){let v=Array.from({length:d},(_,j)=>mod(q.reduce((s,x,k)=>s+x*maps[i][k][j],0),p));eq.push(v.concat(0))}coreCalls++;return solve(eq,d,p)}
  let allI=maps.map((_,i)=>i);
  function unresolved(H){return E.find(e=>!feasible(H,e,allI))||null}
  function independent(H){return E.every(e=>hs.some(h=>dot(e,h,p)!==0&&maps.every(A=>!red(H,apply(A,h,p),p).some(Boolean))))}
  function core(H,e){let I=allI.slice();for(let i of allI){let J=I.filter(x=>x!==i);if(!feasible(H,e,J))I=J}if(!I.length||feasible(H,e,I))throw Error("core");for(let i of I)if(!feasible(H,e,I.filter(x=>x!==i)))throw Error("not minimal");let A=solve([e.concat(1)],d,p);let images=[];for(let i of I){let B=new Map;for(let h of [A.base,...A.dirs])add(B,red(H,apply(maps[i],h,p),p),p);images.push(B)}return images}
  const seen=new Set;
  function search(H){nodes++;let key=canonical(H,p);if(seen.has(key))return null;seen.add(key);let e=unresolved(H);if(!e){if(!independent(H))throw Error("false");return H}if(H.size===k)return null;let B=core(H,e);for(let S of B){let b=[...S.values()];for(let c of choices(p,b.length)){let v=Array(l).fill(0);for(let i=0;i<b.length;i++)for(let j=0;j<l;j++)v[j]=mod(v[j]+c[i]*b[i][j],p);if(!v.some(Boolean)||v.find(Boolean)!==1)continue;let X=new Map(H);if(!add(X,v,p))throw Error("rank");let r=search(X);if(r)return r}}return null}
  let got=search(new Map),by=[new Map],want=null,visited=new Set([""]);
  for(let r=0;r<=k;r++){let next=[];for(let H of by){brute++;if(independent(H)){want=H;break}if(r===k)continue;for(let v of lines){let A=new Map(H);if(add(A,v,p)){let z=canonical(A,p);if(!visited.has(z)){visited.add(z);next.push(A)}}}}if(want)break;by=next}
  if(Boolean(got)!==Boolean(want))throw Error("exact");
  if(want){positive++;let H=new Map,prev=0;function interdim(H){let A=new Map(H);for(let v of want.values())add(A,v,p);return H.size+want.size-A.size}
   for(let i=0;i<=want.size;i++){let e=unresolved(H);if(!e){if(!independent(H))throw Error("greedy false");break}let old=H.size,c=core(H,e);for(let B of c)for(let v of B.values())add(H,v,p);let r=interdim(H);rankChecks++;if(r<=prev||H.size===old)throw Error("progress");prev=r;greedySteps++;if(i===want.size)throw Error("too many")}
  }else negative++;
  cases++;if(name){let base=Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>Number(i===j)));let dict=base.map(h=>{let H=new Map;for(let A of D)add(H,apply(A,h,p),p);return H.size});details.push({name,found:!!got,minRank:want?.size,basisRowRanks:dict})}
 }
 run(3,2,3,[[[1,0],[0,1],[0,0]],[[1,0],[0,1],[1,1]]],[[1,0]],1,"cancellation rank1 vs basis rank2");
 for(let t=0;t<100;t++){let p=t%2?2:3,d=2+rnd(3),l=2+rnd(3),maps=Array.from({length:2+rnd(2)},()=>Array.from({length:l},()=>Array.from({length:d},()=>rnd(p)))),E=Array.from({length:1+rnd(3)},()=>{let e;do{e=Array.from({length:d},()=>rnd(p))}while(!e.some(Boolean));return e});run(p,d,l,maps,E,1+rnd(Math.min(l,2)),null)}
 return{cases,nodes,brute,coreCalls,positive,negative,greedySteps,rankChecks,details}
}if(typeof require!=="undefined")console.log(JSON.stringify(control(),null,2));