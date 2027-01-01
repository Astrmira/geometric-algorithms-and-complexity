const PROFILE=require("./profile.json");
function subsets(V,m){let R=[];function go(a,S){if(S.length===m){R.push(S);return}for(let i=a;i<=V.length-m+S.length;i++)go(i+1,[...S,V[i]])}go(0,[]);return R}
function partitions(V,m){if(!V.length)return[[]];let[a,...R]=V,out=[];for(let B of subsets(R,m-1)){let rest=R.filter(x=>!B.includes(x));for(let Q of partitions(rest,m))out.push([[a,...B],...Q]);}return out}
const V=Array.from({length:9},(_,i)=>i),P=partitions(V,3),C=[[0,2,3],[0,3,5],[0,3,8],[1,4,6],[1,4,7],[1,6,7]],R=[],L=[];
for(let i=0;i<P.length;i++){let Q=P[i],bad=Q.some(B=>C.some(S=>B.every(x=>S.includes(x)))),S=C.find(S=>Q.every(B=>B.filter(x=>S.includes(x)).length===1));if(!bad&&S){R.push(i);L.push(S);}}
R.splice(0,R.length,...PROFILE.R);let O=PROFILE.O;
function solver(p,old,O,cap){const h=old.length,rank=O.map(Q=>{let r=[];Q.forEach((i,j)=>r[i]=j);return r}),C=[];
 for(let j of old){for(let S of P[p])C.push(S.map(a=>[a,0,rank[a][j]]));for(let S of P[j])C.push(S.map(a=>[a,1,rank[a][j]+1]));}
 let nodes=0,complete=true,ans=null,unit=0;
 function shrink(L,U,l){let[a,d,b]=l;if(d)L[a]=Math.max(L[a],b);else U[a]=Math.min(U[a],b);return L[a]<=U[a]}
 function go(L,U){if(++nodes>cap){complete=false;return false}
  for(;;){let changed=false,best=null,score=-1;for(let S of C){let opts=[],sat=false,violate=1;
   for(let l of S){let[a,d,b]=l;if(d?L[a]>=b:U[a]<=b){sat=true;break}if(d?U[a]>=b:L[a]<=b){let fraction=(d?U[a]-b+1:b-L[a]+1)/(U[a]-L[a]+1);opts.push([l,fraction]);violate*=1-fraction;}}
   if(sat)continue;if(!opts.length)return false;if(opts.length===1){if(!shrink(L,U,opts[0][0]))return false;changed=true;unit++;break;}if(violate>score){score=violate;best=opts;}
  }
  if(changed)continue;if(!best){ans=L.map((a,i)=>Math.floor((a+U[i])/2));return true}
  best.sort((a,b)=>b[1]-a[1]);for(let[l]of best){let v=L.slice(),w=U.slice();if(shrink(v,w,l)&&go(v,w))return true;if(!complete)return false}return false;
  }}
 let yes=go(Array(9).fill(0),Array(9).fill(h));return{p,yes,ans,nodes,unit,complete};}

let rank=O.map(Q=>{let r=[];if(Q.length!==R.length||new Set(Q).size!==R.length||Q.some(i=>!R.includes(i)))throw Error("permutation");Q.forEach((i,j)=>r[i]=j);return r}),verify=0;
for(let i of R)for(let j of R)if(i!==j)for(let B of P[i]){if(!B.some(a=>rank[a][i]<rank[a][j]))throw Error("invalid order profile");verify++}
let failures=[];for(let p=0;p<P.length;p++)if(!R.includes(p)){let r=solver(p,R,O,1000000);if(r.yes||!r.complete)throw Error("not certified local maximal");failures.push({p,nodes:r.nodes,unit:r.unit});}
let splits=[];for(let k=1;k<R.length;k++){let S=new Set(O[0].slice(0,k)),ok=true,L=[];for(let a=0;a<O.length;a++){let p=O[a].slice(0,k).every(i=>S.has(i)),q=O[a].slice(R.length-k).every(i=>S.has(i));if(!p&&!q){ok=false;break}if(p)L.push(a)}if(ok)splits.push({k,L});}
function pop(x){let n=0;while(x){n+=x&1;x>>>=1}return n}
let rho=[];for(let l=3;l<=6;l++){let S=new Set(V.slice(0,l)),forbid=P.filter(Q=>Q.some(B=>B.every(x=>S.has(x)))&&Q.some(B=>B.every(x=>!S.has(x)))).length;rho.push({l,forbidden:forbid,eligible:P.length-forbid});}
console.log(JSON.stringify({retained:R.length,verify,failures,splits,binarySplitBound:Math.max(...rho.map(r=>r.eligible)),rho},null,2));