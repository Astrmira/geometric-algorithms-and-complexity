
'use strict';
const assert=require('node:assert/strict');
let seed=0x31a0bd27;function rn(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}function sh(a){for(let i=a.length-1;i>0;i--){let j=rn(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
const key=(a,b)=>a<b?a+','+b:b+','+a,eq=(a,b)=>a.size===b.size&&[...a].every(v=>b.has(v));
function perms(L,cb){let A=L.slice();function rec(i){if(i===A.length){return cb(A.slice());}for(let j=i;j<A.length;j++){[A[i],A[j]]=[A[j],A[i]];let stop=rec(i+1);[A[i],A[j]]=[A[j],A[i]];if(stop)return true;}return false;}return rec(0);}
const stats={stocks:0,rawComps:0,prunedComps:0,removedPairs:0,closureChecks:0,closedSets:0,slotClosure:0,selfStocks:0,diskPositive:0,wheelPositive:0,originalWheelPositive:0,rotationLeavesDisk:0,rotationLeavesWheel:0,rawOutsideOnly:0,hostBags:0,hostEdges:0,repeatedStocks:0,identityDarts:0,identityNoncrossChecks:0,slotDuplicateComparisons:0};
function projection(n,t,E,ids=null){let old=ids||Array.from({length:n},(_,i)=>i),oldN=Math.max(...old)+1,N=n+2*t,G=Array.from({length:N},()=>[]),mate=x=>n+((x-n)^1);for(let[a,b]of E){if(b>=n)G[a].push(mate(b));if(a>=n)G[b].push(mate(a));}
 let conflict=new Set,reach=[];
 for(let a=0;a<oldN;a++){let Q=old.map((v,i)=>v===a?i:-1).filter(i=>i>=0),S=new Set(Q);for(let u of Q)for(let v of G[u])if(!S.has(v)){S.add(v);Q.push(v);}reach.push(S);for(let[x,y]of E){if(S.has(x)&&y<n)conflict.add(key(a,old[y]));if(S.has(y)&&x<n)conflict.add(key(a,old[x]));}}
 return{conflict,reach,G,old,oldN,N};}
function closedControl(P){let{old,oldN,N,G,reach}=P;assert(N<=15);for(let a=0;a<oldN;a++){let src=0;for(let i=0;i<old.length;i++)if(old[i]===a)src|=1<<i;let ans=(1<<N)-1;for(let m=0;m<1<<N;m++)if((m&src)===src){let good=true;for(let i=0;i<N&&good;i++)if(m>>i&1)for(let j of G[i])if(!(m>>j&1)){good=false;break;}if(good){stats.closedSets++;ans&=m;}}assert.equal(ans,[...reach[a]].reduce((m,i)=>m|1<<i,0));stats.closureChecks++;}}
function prune(n,t,E,threshold){let N=n+2*t,adj=Array.from({length:N},()=>[]),seen=new Set,V=[];for(let a=n;a<N;a+=2){adj[a].push(a+1);adj[a+1].push(a);}for(let[a,b]of E)if(a>=n&&b>=n){adj[a].push(b);adj[b].push(a);}
 for(let a=n;a<N;a++)if(!seen.has(a)){let Q=[a],S=new Set(Q);seen.add(a);for(let u of Q)for(let w of adj[u])if(!seen.has(w)){seen.add(w);S.add(w);Q.push(w);}let L=new Set;for(let[x,y]of E){if(x<n&&S.has(y))L.add(x);if(y<n&&S.has(x))L.add(y);}if(L.size>=threshold)V.push(...Q);}
 V.sort((a,b)=>a-b);let map=new Map(Array.from({length:n},(_,i)=>[i,i]));V.forEach((v,j)=>map.set(v,n+j));return{t:V.length/2,E:E.filter(e=>e.every(v=>map.has(v))).map(e=>e.map(v=>map.get(v)))};}
function graph(n,t,comp,wheel){let N=n+2*t+n+(wheel?1:0),dummy=Array.from({length:n},(_,i)=>n+2*t+i),rim=[];for(let i=0;i<n;i++)rim.push(i,dummy[i]);let q=wheel?N-1:null,edges=new Set,adj=Array.from({length:N},()=>[]);function add(a,b){let k=key(a,b);assert(!edges.has(k));edges.add(k);adj[a].push(b);adj[b].push(a);}
 for(let i=0;i<rim.length;i++){add(rim[i],rim[(i+1)%rim.length]);if(wheel)add(q,rim[i]);}for(let j=0;j<t;j++)add(n+2*j,n+2*j+1);for(let[a,b]of comp)add(a,b);return{N,n,t,dummy,rim,q,edges,adj};}
function sphere(R,E){let darts=new Set,F=0,sum=0;for(let a=0;a<R.length;a++){assert(new Set(R[a]).size===R[a].length);sum+=R[a].length;for(let b of R[a])assert(E.has(key(a,b))&&R[b].includes(a));}assert.equal(sum,E.size*2);
 for(let a=0;a<R.length;a++)for(let b of R[a])if(!darts.has(a+','+b)){let u=a,v=b;F++;do{assert(!darts.has(u+','+v));darts.add(u+','+v);let L=R[v],i=L.indexOf(u);[u,v]=[v,L[(i+L.length-1)%L.length]];}while(u!==a||v!==b);}
 return R.length-E.size+F===2;}
function embed(n,t,E,wheel){let B=prune(n,t,E,1);t=B.t;E=B.E;let G=graph(n,t,E,wheel),R=G.adj.map(()=>[]),q=G.q;for(let i=0;i<n;i++){let d=G.dummy[i],next=(i+1)%n;R[d]=wheel?[next,i,q]:[next,i];}
 if(wheel)R[q]=G.rim.slice().reverse();let vars=Array.from({length:n+t*2},(_,i)=>i);
 // Exhaustively enumerate physical comparison rotations while fixing the rim/wheel orientation.
 function rec(k){if(k===vars.length){if(wheel)stats.rotationLeavesWheel++;else stats.rotationLeavesDisk++;return sphere(R,G.edges);}
  let a=vars[k];if(a<n){let next=G.dummy[a],prev=G.dummy[(a+n-1)%n],L=G.adj[a].filter(v=>v!==next&&v!==prev&&v!==q);return perms(L,P=>{if(!wheel){R[a]=[next,...P,prev];return rec(k+1);}for(let i=0;i<=P.length;i++)for(let j=i;j<=P.length;j++){R[a]=[next,...P.slice(0,i),prev,...P.slice(i,j),q,...P.slice(j)];if(rec(k+1))return true;}return false;});}
  let L=G.adj[a];assert(L.length>0);return perms(L.slice(1),P=>{R[a]=[L[0],...P];return rec(k+1);});
 }
 return rec(0);}
function hostWidth(n,t,H,K){let N=n+2*t+n+1,q=N-1,R=[];for(let i=0;i<n;i++)R.push(i,n+2*t+i);let B=new Set([...K,q,...Array.from({length:2*t},(_,i)=>n+i)]),bags=R.map((a,i)=>new Set([...B,R[0],a,R[(i+1)%R.length]]));let E=[];for(let i=0;i<R.length;i++){E.push([R[i],R[(i+1)%R.length]],[q,R[i]]);}for(let i=n;i<n+2*t;i++){for(let a=0;a<n;a++)E.push([a,i]);for(let j=i+1;j<n+2*t;j++)E.push([i,j]);}E.push(...H);assert(E.every(e=>bags.some(B=>e.every(a=>B.has(a)))));for(let a=0;a<N;a++){let L=bags.map((B,i)=>B.has(a)?i:-1).filter(i=>i>=0);assert(L.length&&L.at(-1)-L[0]+1===L.length);}assert(Math.max(...bags.map(B=>B.size))-1<=2*t+K.size+3);stats.hostBags+=bags.length;stats.hostEdges+=E.length;}
function test(n,t,E){stats.stocks++;stats.rawComps+=E.length;let P=projection(n,t,E);closedControl(P);if([...P.conflict].some(k=>{let[a,b]=k.split(',');return a===b;})){stats.selfStocks++;return;}
 let B=prune(n,t,E,2),PP=projection(n,B.t,B.E);let strip=X=>new Set([...X].filter(k=>{let[a,b]=k.split(',');return a!==b;}));assert(eq(strip(P.conflict),strip(PP.conflict)));stats.prunedComps+=B.E.length;stats.removedPairs+=t-B.t;
 let x=embed(n,B.t,B.E,false),y=embed(n,B.t,B.E,true);assert.equal(x,y,JSON.stringify({n,t,E,B,x,y}));stats.diskPositive+=+x;stats.wheelPositive+=+y;
 if(stats.stocks%7===0){let z=embed(n,t,E,true);stats.originalWheelPositive+=+z;if(z){assert(x);stats.rawOutsideOnly+=+!embed(n,t,E,false);}}
 let H=[...strip(P.conflict)].map(k=>k.split(',').map(Number)),K=new Set;for(let[a,b]of H)K.add(a);hostWidth(n,t,H,K);
}
for(let n=2;n<=4;n++)for(let t=1;t<=2;t++)for(let z=0;z<70;z++){let U=[];for(let a=0;a<n+2*t;a++)for(let b=a+1;b<n+2*t;b++)if(!(a>=n&&b>=n&&((a-n)>>1)===((b-n)>>1)))U.push([a,b]);sh(U);let E=U.slice(0,2+rn(4));test(n,t,E);}
test(4,0,[[0,2],[1,3]]);test(4,0,[[0,1],[2,3]]);test(4,1,[[0,4],[1,4],[2,5],[3,5]]);test(4,1,[[0,4],[2,4],[1,5],[3,5]]);
function contour(G){let a=0,b=G[a][0],u=a,v=b,L=[];do{L.push(u);let R=G[v],k=R.indexOf(u),w=R[(k+R.length-1)%R.length];[u,v]=[v,w];}while(u!==a||v!==b);return L;}
const cross=(e,f)=>{let[a,b]=e,[c,d]=f;if(a>b)[a,b]=[b,a];if(c>d)[c,d]=[d,c];return a<c&&c<b&&b<d||c<a&&a<d&&d<b;};
for(let z=0;z<300;z++){let r=3+rn(6),G=Array.from({length:r},()=>[]);for(let a=1;a<r;a++){let b=rn(a);G[a].push(b);G[b].push(a);}G=G.map(sh);let C=contour(G),n=C.length,occ=Array.from({length:r},()=>[]);C.forEach((v,i)=>occ[v].push(i));
 for(let a=0;a<r;a++)for(let b=0;b<a;b++)for(let i=0;i<occ[a].length;i++)for(let j=0;j<i;j++)for(let k=0;k<occ[b].length;k++)for(let l=0;l<k;l++){assert(!cross([occ[a][i],occ[a][j]],[occ[b][k],occ[b][l]]));stats.identityNoncrossChecks++;}
 // Actual plane identity-stars and rim, with distinct repeated slots on rim and root identity in the exterior disk.
 let R=Array.from({length:n+r},()=>[]),E=new Set;for(let a=0;a<n;a++){let b=(a+1)%n,c=(a+n-1)%n,id=n+C[a];E.add(key(a,b));E.add(key(a,id));R[a]=[b,c,id];}for(let a=0;a<r;a++)R[n+a]=occ[a].slice().reverse();assert(sphere(R,E));stats.identityDarts+=2*E.size;
 let t=1+rn(2),U=[];for(let a=0;a<n;a++)for(let b=n;b<n+2*t;b++)U.push([a,b]);for(let a=n;a<n+2*t;a++)for(let b=a+1;b<n+2*t;b++)if(((a-n)>>1)!==((b-n)>>1))U.push([a,b]);sh(U);let W=U.slice(0,2+rn(7)),P=projection(n,t,W,C);if(P.N<=15)closedControl(P);let V=[],S=new Set;for(let[a,b]of W){let e=[a<n?C[a]:r+a-n,b<n?C[b]:r+b-n],k=key(...e);if(S.has(k)){stats.slotDuplicateComparisons++;continue;}S.add(k);V.push(e);}let Q=projection(r,t,V);assert(eq(P.conflict,Q.conflict));stats.slotClosure++;stats.repeatedStocks++;
}
console.log(JSON.stringify(stats));
