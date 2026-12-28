// Strict positive-defect actual soft odd-cycle control, exact factor-side labeling mismatch optimization.
// Both parity endpoint targets, true physical recourse, no KKR implementation (independent tiny enumeration).
"use strict";
const n=5,rows=[],ports=Array.from({length:n},(_,i)=>[(i+n-1)%n+1,i+1].sort((a,b)=>a-b));let nv=n;
for(let i=0;i<n;i++)for(let x of [0,3]){let lit=ports[i].map((e,j)=>x>>j&1?-e:e),z=++nv;rows.push([lit[0],lit[1],z],[lit[0],lit[1],-z]);}
let occ=Array.from({length:nv+1},()=>[]);rows.forEach((R,i)=>{if(new Set(R.map(Math.abs)).size!==3)throw Error("proper");R.forEach(l=>occ[Math.abs(l)].push(i));});let vis=new Set,groups=new Map,gadgets=[],truthChecks=0;for(let i=1;i<=nv;i++){let Q=occ[i];if(Q.length===8){vis.add(i);continue;}if(Q.length!==2)throw Error("private");}
for(let z=1;z<=nv;z++)if(!vis.has(z)){let Q=occ[z],scope=[...new Set(Q.flatMap(i=>rows[i].map(Math.abs).filter(v=>vis.has(v))))].sort((a,b)=>a-b);if(scope.length!==2)throw Error("scope");let C=[];for(let x=0;x<4;x++){let best=2;for(let b=0;b<2;b++){let bad=Q.filter(i=>!rows[i].some(l=>{let v=Math.abs(l),t=v===z?b:x>>scope.indexOf(v)&1;return Boolean(t)===(l>0);})).length;best=Math.min(best,bad);truthChecks++;}C.push(best);}
if(C.filter(c=>c===1).length!==1||C.filter(c=>c===0).length!==3)throw Error("unit");let key=scope.join(),G=groups.get(key)||{scope,C:[0,0,0,0]};C.forEach((c,i)=>G.C[i]+=c);groups.set(key,G);gadgets.push({z,Q,scope});}
let B=[...groups.values()],endpoint=new Map;for(let v=0;v<B.length;v++){let G=B[v];G.T=[0,1,2,3].filter(x=>G.C[x]===0);if(G.C.join()!=="1,0,0,1"||G.T.join()!=="1,2")throw Error("cost");for(let j=0;j<2;j++){let e=G.scope[j],L=endpoint.get(e)||[];L.push({v,j});endpoint.set(e,L);}}
if(B.length!==n||[...endpoint.values()].some(L=>L.length!==2))throw Error("chart");
// LP witnesses: per-region fair mix on 01/10 gives every incidence mean 1/2; every cost nonnegative, zero dual valid.
let best=Infinity,actualOpts=0;for(let x=0;x<(1<<n);x++){let c=B.reduce((s,G)=>s+G.C[G.scope.reduce((u,e,j)=>u+(x>>(e-1)&1?1<<j:0),0)],0);if(c<best){best=c;actualOpts=0;}if(c===best)actualOpts++;}
let pop=x=>{let s=0;while(x){s+=x&1;x>>>=1;}return s;};
let kappa=Math.max(...B.flatMap(G=>G.C.flatMap((s,x)=>s?[Math.min(...G.T.map(y=>pop(x^y)))/s]:[]))),M=Math.max(...B.flatMap(G=>G.C.flatMap((s,x)=>[Math.abs(s-G.C[x^1]),Math.abs(s-G.C[x^2])])));
let bStar=Infinity;for(let m=0;m<(1<<n);m++){let x=B.map((G,i)=>G.T[m>>i&1]);let c=[...endpoint.values()].filter(([a,b])=>(x[a.v]>>a.j&1)!==(x[b.v]>>b.j&1)).length;bStar=Math.min(bStar,c);}
function evenDelta(R,a){let S=new Set(R);if(!R.length||R.some(x=>(pop(x)&1)!==(pop(R[0])&1)))return false;for(let x of R)for(let y of R){let d=x^y;for(let i=0;i<a;i++)if(d>>i&1&&!Array.from({length:a},(_,j)=>j).some(j=>j!==i&&(d>>j&1)&&S.has(x^(1<<i)^(1<<j))))return false;}return true;}
let next=0,localIds=B.map(()=>Array.from({length:3},()=>next++)),carry=Array.from({length:n+1},()=>next++),out=[];
for(let target=0;target<2;target++){let F=[];for(let v=0;v<n;v++)F.push({scope:localIds[v],R:B[v].T.map(x=>x|4)});
 for(let L of endpoint.values()){let[a,b]=L;F.push({scope:[localIds[a.v][a.j],localIds[b.v][b.j]],R:[0,3]});}
 for(let v=0;v<n;v++)F.push({scope:[carry[v],localIds[v][2],carry[v+1]],R:[0,3,5,6]});F.push({scope:[carry[0]],R:[0]},{scope:[carry[n]],R:[target]});
 let occ=Array.from({length:next},()=>[]);for(let i=0;i<F.length;i++){if(!evenDelta(F[i].R,F[i].scope.length))throw Error("even");F[i].scope.forEach((v,j)=>occ[v].push([i,j]));}
 if(occ.some(L=>L.length!==2))throw Error("degree2");let best=Infinity,pick=null,count=0,bits=Array(F.length);
 function dfs(i){if(i!==F.length){for(let x of F[i].R){bits[i]=x;dfs(i+1);}return;}let c=0;for(let[[a,j],[b,k]]of occ)if((bits[a]>>j&1)!==(bits[b]>>k&1))c++;if(c<best){best=c;pick=bits.slice();}count++;}
 dfs(0);let local=pick.slice(0,n).map(x=>x&3),physical=[...endpoint.values()].filter(([a,b])=>(local[a.v]>>a.j&1)!==(local[b.v]>>b.j&1)).length;out.push({target,best,physical,count,local});}
const chosen=out[0].best<out[1].best?out[0]:out[1];if(chosen.best!==bStar||chosen.physical!==bStar)throw Error("optimum");let word=Array(nv+1).fill(-1);for(let[e,L]of endpoint){let[a]=L;word[e]=chosen.local[a.v]>>a.j&1;}
for(let {z,Q}of gadgets){let c0=Q.filter(i=>!rows[i].some(l=>Boolean(Math.abs(l)===z?0:word[Math.abs(l)])===(l>0))).length,c1=Q.filter(i=>!rows[i].some(l=>Boolean(Math.abs(l)===z?1:word[Math.abs(l)])===(l>0))).length;word[z]=c0<=c1?0:1;}
let bad=rows.filter(R=>!R.some(l=>Boolean(word[Math.abs(l)])===(l>0))).length;if(bad!==best||bad!==M*bStar||best!==bStar/kappa)throw Error("recourse");
console.log(JSON.stringify({raw:{n,rows:rows.length,vars:nv,truthChecks,visible:vis.size},LP:0,trueOpt:best,actualOpts,kappa,M,bStar,edgeCSPVars:next,factors:3*n+2,targetResults:out,physicalWord:word.slice(1,n+1).join(""),actualBad:bad,checks:rows.length},null,2));
