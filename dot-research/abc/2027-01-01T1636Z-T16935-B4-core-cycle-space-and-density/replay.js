
"use strict";
function rng(seed){let x=seed>>>0;return n=>{x^=x<<13;x^=x>>>17;x^=x<<5;x>>>=0;return n===undefined?x/4294967296:Math.floor(x/4294967296*n)}}
function assert(x,m){if(!x)throw Error(m)}
function stock(n,m,w,seed){let R=rng(seed),L=Array.from({length:n},()=>+(R(25)<13)),W=[0,4225,325,3925],A=[];for(let t=0;t<m;){let i=R(n),j=R(n),k=R(n);if(i===j||i===k||j===k)continue;if(w&&R(4225)>=W[L[i]+L[j]+L[k]])continue;A.push([i,j,k]);t++}return A}
function basis(){let M=new Map;return{insert:x=>{while(x){let bit=x&-x,e=M.get(bit);if(!e){M.set(bit,x);return true}x^=e}return false},rank:()=>M.size}}
function rank(A){let B=basis();for(let e of A)B.insert(e.reduce((s,v)=>s^(1n<<BigInt(v)),0n));return B.rank()}
function peel(A,n,Rmax=Infinity){let V=new Uint8Array(n).fill(1),E=A.slice(),removedRows=0,removedV=0,rounds=[];
 for(let r=0;r<Rmax;r++){let D=new Int32Array(n);for(let e of E)for(let v of e)D[v]++;let W=[];for(let v=0;v<n;v++)if(V[v]&&D[v]<=1){V[v]=0;W.push(v)}if(!W.length)break;let E2=[];for(let e of E)if(e.every(v=>V[v]))E2.push(e);else assert(e.some(v=>D[v]===1),"removed slot no private leaf");let b=E.length-E2.length;removedRows+=b;removedV+=W.length;rounds.push({v:W.length,e:b,freed:W.length-b});E=E2}
 return{V,E,removedRows,removedV,rounds,nR:n-removedV,mR:E.length}
}
function kernel(mask,A){for(let e of A)if(e.reduce((a,v)=>a^((mask>>v)&1),0))return false;return true}
function decompose(mask,A,n){let adj=Array.from({length:n},()=>[]);for(let e of A){let U=e.filter(v=>(mask>>v)&1);assert(U.length===0||U.length===2,"non-even");if(U.length){adj[U[0]].push(U[1]);adj[U[1]].push(U[0])}}
 let seen=new Uint8Array(n),T=[],C=[];for(let v=0;v<n;v++)if((mask>>v)&1&&!seen[v]){let Q=[v],s=0,E=0;seen[v]=1;for(let i=0;i<Q.length;i++){let u=Q[i];s|=1<<u;E+=adj[u].length;for(let w of adj[u])if(!seen[w]){seen[w]=1;Q.push(w)}}assert(E%2===0&&E/2>=Q.length-1,"component cycle rank");let x={mask:s,size:Q.length,edges:E/2};assert(kernel(s,A),"component not kernel");(E/2===Q.length-1?T:C).push(x)}
 return{T,C}}
function small(n,m,w,seed){let A=stock(n,m,w,seed),r=rank(A),nu=n-r,B=basis(),tree=new Map,cycCount=0,kernels=0,componentChecks=0,repChecks=0,D=new Int32Array(n);for(let e of A)for(let v of e)D[v]++;let isolates=D.reduce((a,x)=>a+ +(x===0),0),leafFree=A.reduce((a,e)=>a+Math.max(0,e.reduce((z,v)=>z+ +(D[v]===1),0)-1),0);
 for(let mask=0;mask<(1<<n);mask++)if(kernel(mask,A)){kernels++;let {T,C}=decompose(mask,A,n);for(let x of T){tree.set(x.mask,x.size);B.insert(BigInt(x.mask));componentChecks++}for(let x of C)componentChecks++;let y=C.reduce((a,b)=>a^b.mask,0);assert(kernel(y,A),"cyclic rep");assert(decompose(y,A,n).T.length===0,"tree survived quotient");repChecks++;if(!T.length)cycCount++}
 assert(kernels===(1<<nu),"nullity count");assert((1<<(nu-B.rank()))<=cycCount,"quotient count");let core=peel(A,n),coreRank=rank(core.E),coreNu=core.nR-coreRank;assert(rank(A)===coreRank+core.removedRows,"rank peel");assert(coreNu<=nu-B.rank(),"core quotient");assert(nu>=isolates+leafFree,"leaf lower");let finite=[];
 for(let R=1;R<=Math.min(4,n);R++){let P=peel(A,n,R),rrank=rank(P.E),ur=P.nR-rrank,TB=basis(),large=0;for(let [mask,size]of tree){if(size<=R){for(let v=0;v<n;v++)if((mask>>v)&1)assert(!P.V[v],"small tree not peeled");TB.insert(BigInt(mask))}else large++}
 assert(nu===ur+P.removedV-P.removedRows,"finite rank identity");assert(ur<=nu-B.rank()+large,"finite quotient bound");finite.push({R,n:P.nR,m:P.mR,nu:ur,largeTreeSupports:large})}
 return{n,m,w,seed,nu,kernels,tree:tree.size,treeRank:B.rank(),cycCount,coreNu,isolates,leafFree,componentChecks,repChecks,finite}
}
function large(n,c,w,seed,doRank){let A=stock(n,Math.round(c*n),w,seed),P=peel(A,n),Q=peel(A,n,4),D=new Int32Array(n);for(let e of A)for(let v of e)D[v]++;let isolates=D.reduce((a,x)=>a+ +(x===0),0),leafFree=A.reduce((a,e)=>a+Math.max(0,e.reduce((z,v)=>z+ +(D[v]===1),0)-1),0),r=doRank?rank(A):null,cr=doRank?rank(P.E):null;if(doRank)assert(r===cr+P.removedRows,"large rank drop");return{n,m:A.length,w,c,seed,isolates,leafFree,coreV:P.nR,coreE:P.mR,coreFree:P.removedV-P.removedRows,coreNu:doRank?P.nR-cr:null,nu:doRank?n-r:null,rounds:P.rounds,round4V:Q.nR,round4E:Q.mR}
}

function sameArray(a,b){return a.length===b.length&&a.every((x,i)=>x===b[i])}
function DSU(n){let p=Int32Array.from({length:n},(_,i)=>i),sz=Int32Array.from({length:n},()=>1),c=n;let root=x=>{while(p[x]!==x){p[x]=p[p[x]];x=p[x]}return x};return{root,join:(x,y)=>{x=root(x);y=root(y);if(x===y)return false;if(sz[x]<sz[y])[x,y]=[y,x];p[y]=x;sz[x]+=sz[y];c--;return true},count:()=>c}}
function degree2beta(P,n){let I=Array.from({length:n},()=>[]);for(let t=0;t<P.E.length;t++)for(let v of P.E[t])I[v].push(t);let d=DSU(P.E.length),e=0;for(let v=0;v<n;v++)if(P.V[v]){assert(I[v].length>=2,"not final core");if(I[v].length===2){assert(I[v][0]!==I[v][1],"loop");d.join(...I[v]);e++}}return{edges:e,vertices:P.E.length,components:d.count(),beta:e-P.E.length+d.count()}}
function supportCheck(A,n){let allPseudo=true,count=0,maxExcess=0,examples=0;
 for(let mask=0;mask<(1<<n);mask++)if(kernel(mask,A)){count++;let {C}=decompose(mask,A,n);for(let x of C)if(x.edges>x.size){allPseudo=false;maxExcess=Math.max(maxExcess,x.edges-x.size);examples++}}
 let P=peel(A,n),B=degree2beta(P,n),nu=P.nR-rank(P.E);if(allPseudo)assert(nu===B.beta,"pseudo condition did not imply exact core");return{allPseudo,count,maxExcess,examples,beta:B.beta,coreNu:nu}
}
function peelCheck(A,n,doRank){
 let P=peel(A,n),D=DSU(n),time=new Int32Array(n),V=new Uint8Array(n).fill(1),E=A.slice(),r=0;
 while(true){let deg=new Int32Array(n);for(let e of E)for(let v of e)deg[v]++;let removed=0;r++;for(let v=0;v<n;v++)if(V[v]&&deg[v]<=1){V[v]=0;time[v]=r;removed++}if(!removed){r--;break}E=E.filter(e=>e.every(v=>V[v]))}
 assert(r===P.rounds.length&&sameArray(Array.from(V),Array.from(P.V)),"peel time");
 for(let slot of A){let U=slot.filter(v=>!V[v]);for(let j=1;j<U.length;j++)D.join(U[0],U[j])}
 let comps=new Map;for(let v=0;v<n;v++)if(!V[v]){let a=D.root(v),x=comps.get(a)||{k:0,h:0,last:0};x.k++;x.last=Math.max(x.last,time[v]);comps.set(a,x)}
 for(let e of A){let U=e.filter(v=>!V[v]);if(U.length){let a=D.root(U[0]);assert(U.every(v=>D.root(v)===a),"cross-deleted component");comps.get(a).h++}}
 let maxSize=0,maxSlots=0,maxRound=0;for(let c of comps.values()){assert(c.h<=c.k&&c.last<=c.k,"component peeling bound");maxSize=Math.max(maxSize,c.k);maxSlots=Math.max(maxSlots,c.h);maxRound=Math.max(maxRound,c.last)}
 let B=degree2beta(P,n),nu=doRank?P.nR-rank(P.E):null;return{n,m:A.length,removed:P.removedV,removedSlots:P.removedRows,coreV:P.nR,coreE:P.mR,pieces:comps.size,maxSize,maxSlots,maxRound,rounds:r,beta:B.beta,degree2Edges:B.edges,coreNu:nu}}
function packet(mode){let S=[],P=[],L=[];
 for(let n of(mode==="small"?[5,8]:[5,6,8,10]))for(let c of[.5,1,4])for(let w of[false,true])for(let i=0;i<(mode==="small"?3:12);i++){let A=stock(n,Math.max(1,Math.round(c*n)),w,(0x38ba13+n*37+Math.round(c*100)+i*1397+Number(w)*751)>>>0);S.push(supportCheck(A,n));P.push(peelCheck(A,n,true))}
 // isolated pair cycles, a cycle with a tree attached via outside slot, and a complex support graph; purely matrix controls
 let explicit=[{n:4,A:[[0,1,2],[0,1,3]]},{n:6,A:[[0,1,3],[1,2,4],[2,0,5]]},{n:6,A:[[0,1,3],[1,2,4],[2,0,5],[0,1,4]]},{n:5,A:[[0,1,4],[1,2,4],[2,3,4],[3,0,4]]},{n:7,A:[[0,1,3],[1,2,4],[2,0,5],[3,4,5],[3,4,6],[3,5,6],[4,5,6]]},{n:6,A:[[0,1,2],[0,1,3],[2,3,4],[2,3,5],[2,4,5],[3,4,5]]}].map(x=>({n:x.n,A:x.A,...supportCheck(x.A,x.n),peel:peelCheck(x.A,x.n,true)}));
 for(let n of(mode==="small"?[1000,10000]:[1000,10000,200000]))for(let c of[1,4])for(let w of[false,true]){let A=stock(n,Math.round(c*n),w,(0xbe4917+n*101+Math.round(c*100)+Number(w)*73)>>>0);L.push({c,w,...peelCheck(A,n,n<=1000)})}
 return{small:{cases:S.length,pseudo:S.filter(x=>x.allPseudo).length,complex:S.filter(x=>!x.allPseudo).length,kernelVectors:S.reduce((a,x)=>a+x.count,0),complexExamples:S.reduce((a,x)=>a+x.examples,0),maxPeeledComponent:Math.max(...P.map(x=>x.maxSize))},explicit,large:L}
}
console.log(JSON.stringify(packet(process.argv[2]||"small"),null,2))
