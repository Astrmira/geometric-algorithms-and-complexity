function testMixedHull(){
let s=0x93a8d57;function rnd(k){s^=s<<13;s^=s>>>17;s^=s<<5;return(s>>>0)%k}
let cases=0,sat=0,unsat=0,totalModels=0,closures=0,independentChecks=0,ranks={};
const truth=(x,i)=>((x>>(i>>1))&1)===(i%2===0?1:0);
function mod(z,p){return (z%p+p)%p}
function basis(points,p){let B=new Map();for(let w of points){let x=w.map(z=>mod(z,p));for(let i=0;i<x.length;i++)if(x[i]){let k=B.get(i);if(k){let c=x[i];for(let j=i;j<x.length;j++)x[j]=mod(x[j]-c*k[j],p)}else{let c=x[i]===1?1:p===3?2:1;for(let j=i;j<x.length;j++)x[j]=mod(c*x[j],p);B.set(i,x);break}}}return B}
function inspan(B,x,p){x=x.map(z=>mod(z,p));for(let i=0;i<x.length;i++)if(x[i]){let k=B.get(i);if(!k)return false;let c=x[i];for(let j=i;j<x.length;j++)x[j]=mod(x[j]-c*k[j],p)}return true}
for(let z=0;z<1200;z++){
 const t=rnd(4),b=1+rnd(4),n=2*t+b, L=2*n;
 let f=[];for(let j=0;j<t;j++)f.push([4*j+1,4*j+3]);const m=rnd(2*n+1);for(let j=0;j<m;j++)f.push([rnd(L),rnd(L)]);
 const legal=x=>f.every(([i,j])=>truth(x,i)||truth(x,j)),M=Array.from({length:1<<n},(_,x)=>x).filter(legal);cases++;if(!M.length){unsat++;continue}sat++;totalModels+=M.length;let x0=M[0],g=Array.from({length:n},()=>[]),bad=[];
 for(let [i,j]of f){const a=truth(x0,i),c=truth(x0,j),u=i>>1,v=j>>1;if(a&&c)bad.push([u,v]);else if(a)g[u].push(v);else if(c)g[v].push(u);else throw Error("bad baseline")}
 function principal(i){let todo=[i],x=0;while(todo.length){const u=todo.pop();if(x&(1<<u))continue;x|=1<<u;todo.push(...g[u])}return bad.every(([a,b])=>!((x&(1<<a))&&(x&(1<<b))))?x:null}
 let P=[];for(let i=0;i<n;i++){let x=principal(i);if(x!==null){let y=x^x0;if(!legal(y))throw Error("invalid");P.push(y);closures++}}
 function project(x,p){let v=[];if(p===2)for(let i=2*t;i<n;i++)v.push((x>>i)&1);else for(let i=0;i<t;i++)v.push(((x>>(2*i))&1)+2*((x>>(2*i+1))&1));return v}
 for(let p of [2,3]){let v=project(x0,p),diff=x=>project(x,p).map((w,i)=>mod(w-v[i],p)),A=basis(M.map(diff),p),C=basis(P.map(diff),p);if(A.size!==C.size)throw Error("rank");for(let y of M){independentChecks++;if(!inspan(C,diff(y),p))throw Error("missed")}ranks[p]=(ranks[p]||0)+C.size}
}
return{cases,sat,unsat,totalModels,closures,independentChecks,ranks}
}if(typeof require!=="undefined")console.log(JSON.stringify(testMixedHull(),null,2));