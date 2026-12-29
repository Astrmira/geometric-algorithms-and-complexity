// Polynomial-in-n budget improvement: independent exact audit of quotient and shortening.
// Uses an upper integral B=ceil each residual length sum, avoiding radical comparisons.
"use strict";
const ok=(x,s)=>{if(!x)throw Error(s)},E=(i,j)=>i<j?i+","+j:j+","+i,D=(p,q)=>(p[0]-q[0])**2n+(p[1]-q[1])**2n,cross0=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]),sg=x=>x>0n?1:x<0n?-1:0,ori=(p,q,r)=>sg(cross0(p,q,r)),proper=(a,b,c,d)=>ori(a,b,c)*ori(a,b,d)<0&&ori(c,d,a)*ori(c,d,b)<0;
function ceil(n){let a=0n,b=n+1n;for(;a+1n<b;){let m=(a+b)/2n;if(m*m<n)a=m;else b=m}return n?b:0n}
function hull(S,ids){let p=ids.slice().sort((i,j)=>sg(S[i][0]-S[j][0])||sg(S[i][1]-S[j][1]));function f(A){let H=[];for(let i of A){while(H.length>=2&&ori(S[H.at(-2)],S[H.at(-1)],S[i])<=0)H.pop();H.push(i)}return H.slice(0,-1)}return f(p).concat(f(p.reverse()))}
let seed=347091;function rnd(m){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%m}
let stats={banks:0,rejectedDegenerate:0,zeroResidual:0,coreOnly:0,withOutside:0,longEdges:0,betweenBAnd2B:0,outsideOutsideEdges:0,maximumBranchDepth:0,branchDominationChecks:0,actualShortTransfers:0,unpayedRows:0,visibilityChecks:0,actualVisibleShortRows:0,actualVisibleShortEdgeChecks:0,radicalCrossingPairs:0,radicalDirectedTargetChecks:0,maxVisibleSquaredRatio:'0/1'};
function trial(raw,coreHint=0,prune=true){
 const S=raw.map(p=>p.map(BigInt)),n=S.length,Q=S.map(a=>S.map(b=>D(a,b))),edge=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(!Q[i][j]){stats.rejectedDegenerate++;return}for(let k=j+1;k<n;k++)if(!ori(S[i],S[j],S[k])){stats.rejectedDegenerate++;return}edge.push([i,j])}
 let near=[],F=new Set();for(let i=0;i<n;i++){let p=Array.from({length:n},(_,j)=>j).filter(j=>j!==i).sort((a,b)=>sg(Q[i][a]-Q[i][b]));if(Q[i][p[0]]===Q[i][p[1]]){stats.rejectedDegenerate++;return}near[i]=p[0];F.add(E(i,near[i]))}
 let G=new Set(F);for(let [i,j] of edge)if(!coreHint||i<coreHint&&j<coreHint)G.add(E(i,j));function valid(G){return S.every((_,i)=>S.every((_,t)=>i===t||S.some((_,s)=>s!==i&&G.has(E(i,s))&&Q[t][s]<Q[t][i])))}
 if(!valid(G))G=new Set(edge.map(e=>E(...e)));let shuffled=edge.slice();for(let i=shuffled.length-1;i>0;i--){let j=rnd(i+1);[shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]]}if(prune)for(let [a,b] of shuffled){let e=E(a,b);if(F.has(e)||!G.has(e))continue;G.delete(e);if(!valid(G))G.add(e)}
 let B=0n;for(let [a,b] of edge)if(G.has(E(a,b))&&!F.has(E(a,b)))B+=ceil(Q[a][b]);if(!B){stats.zeroResidual++;return}
 const short=e=>{let [a,b]=e.split(",").map(Number);return Q[a][b]<=B*B},adj=S.map(()=>[]);for(let e of G)if(short(e)){let [a,b]=e.split(",").map(Number);adj[a].push(b);adj[b].push(a)}
 let comps=[],cid=Array(n).fill(-1);for(let i=0;i<n;i++)if(cid[i]<0){let Q=[i];cid[i]=comps.length;for(let a of Q)for(let b of adj[a])if(cid[b]<0){cid[b]=comps.length;Q.push(b)}comps.push(Q)}
 let core=comps.filter(c=>c.length>1);ok(core.length===1&&core[0].length>=3,"unique nontrivial core");let A=core[0],C=new Set(A),H=hull(S,A);if(A.length===n)stats.coreOnly++;else stats.withOutside++;
 let L=[];for(let [a,b] of edge)if(F.has(E(a,b))&&!short(E(a,b))){ok(!C.has(a)||!C.has(b),"long core-core");ok(near[a]===b||near[b]===a,"nearest");ok((near[a]===b)!==(near[b]===a),"one tail");if(near[a]===b)[a,b]=[b,a];ok(!C.has(b),"tail singleton");L.push([a,b]);stats.longEdges++;if(Q[a][b]<=4n*B*B)stats.betweenBAnd2B++}
 ok(L.length===comps.length-1,"quotient tree edge count");
 function chain(z){let p=[z];while(!C.has(z)){z=near[z];ok(!p.includes(z),"rootward nearest orientation");p.push(z)}return p}
 let attach=S.map((_,z)=>chain(z).at(-1));for(let z=0;z<n;z++)if(!C.has(z)){let p=chain(z);stats.maximumBranchDepth=Math.max(stats.maximumBranchDepth,p.length-1);for(let t of A){ok(Q[t][attach[z]]<Q[t][z],"attachment dominates on whole core");stats.branchDominationChecks++}ok(H.some((a,i)=>ori(S[a],S[H[(i+1)%H.length]],S[z])<0),"outside convex hull")}
 function inSub(t,b){return !C.has(t)&&chain(t).includes(b)}
 for(let [a,b] of L){if(!C.has(a)){stats.outsideOutsideEdges++;for(let i=0;i<H.length;i++)ok(!proper(S[a],S[b],S[H[i]],S[H[(i+1)%H.length]]),"outside forced no hull crossing")}
 for(let t=0;t<n;t++){if(inSub(t,b)){for(let x of A)if(x!==a){ok(Q[t][a]<Q[t][x],"subtree attachment progress");stats.branchDominationChecks++}}else{ok(Q[t][a]<Q[t][b],"parent dominates toward other branch");stats.branchDominationChecks++}}
 }
 for(let x of A)for(let t=0;t<n;t++)if(t!==x&&!S.some((_,v)=>v!==x&&F.has(E(x,v))&&Q[t][v]<Q[t][x])){
 stats.unpayedRows++;let helpers=S.map((_,u)=>u).filter(u=>u!==x&&G.has(E(x,u))&&Q[t][u]<Q[t][x]);ok(helpers.length,"G feasible");for(let u of helpers){ok(C.has(u)&&Q[x][u]<=B*B,"initial residual");let v=u,steps=0;for(;;){let e=L.find(([a,b])=>proper(S[x],S[v],S[a],S[b]));if(!e)break;let a=e[0];ok(Q[x][a]<Q[x][v]&&Q[t][a]<Q[t][x]&&C.has(a),"shorter rootward helper");v=a;stats.actualShortTransfers++;ok(++steps<n,"finite descent")}
 stats.visibilityChecks++}
 }
 for(let x of A)for(let y of A)if(x!==y&&Q[x][y]<=B*B)for(let t=0;t<n;t++)if(Q[t][y]<Q[t][x]){let v=y,steps=0;for(;;){let e=L.find(([a,b])=>proper(S[x],S[v],S[a],S[b]));if(!e)break;let a=e[0];ok(Q[x][a]<Q[x][v]&&Q[t][a]<Q[t][x]&&C.has(a),'all cheap improving helper transfers');v=a;stats.actualShortTransfers++;ok(++steps<n,'shorter audit')}stats.visibilityChecks++}
 
 // Exact single-row visible candidate check against every forced segment, no triangulation used in this oracle.
 let forcedPairs=[...F].map(e=>e.split(",").map(Number));
 for(let x of A)for(let t=0;t<n;t++)if(t!==x&&!S.some((_,v)=>v!==x&&F.has(E(x,v))&&Q[t][v]<Q[t][x])){
  let opts=[];for(let v of A)if(v!==x&&Q[t][v]<Q[t][x]&&Q[x][v]<=4n*B*B){stats.actualVisibleShortEdgeChecks++;if(forcedPairs.every(([a,b])=>!proper(S[x],S[v],S[a],S[b])))opts.push(v)}
  ok(opts.length,"row has visible ≤2B helper");let L=opts.reduce((a,v)=>Q[x][v]<a?Q[x][v]:a,Q[x][opts[0]]),[p,q]=stats.maxVisibleSquaredRatio.split("/").map(BigInt);if(L*q>p*B*B)stats.maxVisibleSquaredRatio=String(L)+"/"+String(B*B);stats.actualVisibleShortRows++;
 }
 // Crossing disk private-row alternative, checked on every actual target and an independent fixed query bank.
 let queries=S.concat([[-100n,200n],[500n,-50n],[1700n,3n],[-1200n,-700n]]);function bad([a,b],[u,v]){for(let t of queries){let da=D(S[a],t),db=D(S[b],t),du=D(S[u],t),dv=D(S[v],t);stats.radicalDirectedTargetChecks+=2;if(db<da&&du>=da&&dv>=da||da<db&&du>=db&&dv>=db)return true}return false}
 for(let i=0;i<edge.length;i++)for(let j=0;j<i;j++){let a=edge[i],b=edge[j];if(!proper(S[a[0]],S[a[1]],S[b[0]],S[b[1]]))continue;stats.radicalCrossingPairs++;ok(!(bad(a,b)&&bad(b,a)),"radical crossing alternative")}

 stats.banks++;
}
for(let i=0;i<180;i++){let p=[[0,0],[-100000-rnd(10000),1+rnd(6)],[100000+rnd(10000),1+rnd(6)]];if(i%2)p.push([-3000-rnd(1000),-1-rnd(7)]);if(i%3===0)p.push([50000+rnd(5000),-5-rnd(10)]);let k=p.length,R= [240000,350000,700000,2000000,100000000][i%5];p.push([0,R]);if(i%3===1)p.push([rnd(37)+1,Math.floor(2.2*R)]);if(i%4===1)p.push([rnd(77)-38,Math.floor(3.6*R)]);if(i%5===1)p.push([R,53+rnd(100)]);if(i%6===1)p.push([-R,53+rnd(100)]);trial(p,k,!!(i%2))}
for(let i=0;i<240;i++){let n=5+i%6,S=[];while(S.length<n)S.push([rnd(10000),rnd(10000)]);trial(S)}
console.log(JSON.stringify(stats,null,2));