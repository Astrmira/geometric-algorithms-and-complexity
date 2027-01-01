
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
function packet(mode){let S=[],L=[];for(let n of(mode==="small"?[5,8,10]:[5,6,8,10]))for(let c of[.5,1,4])for(let w of[false,true])for(let i=0;i<(mode==="small"?2:12);i++)S.push(small(n,Math.max(1,Math.round(c*n)),w,(0x38ba13+n*37+Math.round(c*100)+i*1397+Number(w)*751)>>>0));
 for(let n of(mode==="small"?[100,500]:[100,500,1200]))for(let c of[1,4])for(let w of[false,true])for(let i=0;i<(mode==="small"?1:3);i++)L.push(large(n,c,w,(0xbe4917+n*101+i*817+Math.round(c*100)+Number(w)*73)>>>0,true));
 let P=[];for(let w of[false,true])for(let c of[1,4])P.push(large(mode==="small"?10000:200000,c,w,(0xa651e1+Math.round(c*100)+Number(w)*1189)>>>0,false));
 let x=1,rows=[];for(let R=1;R<=12;R++){let xp=x;x=1-Math.exp(-12*x*x);let v=1-(1+12*xp*xp)*Math.exp(-12*xp*xp),e=4*x**3;rows.push({R,x,v,e,free:1-v-4+e})}
 return{small:{cases:S.length,kernels:S.reduce((a,x)=>a+x.kernels,0),componentChecks:S.reduce((a,x)=>a+x.componentChecks,0),repChecks:S.reduce((a,x)=>a+x.repChecks,0),maxCoreNu:Math.max(...S.map(x=>x.coreNu)),examples:S.slice(0,3)},large:L,peelCensus:P,theory:rows}
}
console.log(JSON.stringify(packet(process.argv[2]||"small"),null,2))
