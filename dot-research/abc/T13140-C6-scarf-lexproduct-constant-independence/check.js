
// Lex-coordinate product of generic four-order antichains:
 // exact Scarf/contact first-split checks and fixed-suffix independence.
function assert(ok,msg){if(!ok)throw Error(msg)}
function* comb(n,k,st=0,pre=[]){if(!k){yield pre;return}for(let i=st;i<=n-k;i++)yield*comb(n,k-1,i+1,[...pre,i])}
let seed=639923;function R(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function perm(n){let a=Array.from({length:n},(_,i)=>i);for(let j=n-1;j>0;j--){let k=R(j+1);[a[j],a[k]]=[a[k],a[j]]}return a}
function ranks(A){let n=A.length,d=A[0].length,B=Array.from({length:n},()=>Array(d));for(let j=0;j<d;j++){let p=A.map((_,i)=>i).sort((a,b)=>A[a][j]-A[b][j]);for(let i=0;i<n;i++){if(i)assert(A[p[i-1]][j]!==A[p[i]][j],"tie");B[p[i]][j]=i}}return B}
const le=(a,b)=>a.every((x,i)=>x<=b[i]);function words(sizes){return sizes.reduce((A,n)=>A.flatMap(x=>Array.from({length:n},(_,i)=>[...x,i])),[[]])}
function mod(n,t){if(t===0){let A=[];while(A.length<n){let p=Array.from({length:3},()=>R(10007));p.push(-p.reduce((a,b)=>a+b,0));if(A.every(q=>q.every((x,i)=>x!==p[i])))A.push(p)}return ranks(A)}
 let a=perm(n),b=perm(n),c=perm(n);if(t===1)return Array.from({length:n},(_,i)=>[a[i],n-1-a[i],b[i],n-1-b[i]]);
 if(t===2)return Array.from({length:n},(_,i)=>[a[i],n-1-a[i],b[i],c[i]]);
 return Array.from({length:n},(_,i)=>[a[i],a[i],n-1-a[i],b[i]])
}
function rankWords(mods,W){return W.map(w=>[0,1,2,3].map(c=>w.reduce((s,v,i)=>s*mods[i].length+mods[i][v][c],0)+1))}
function minPair(A,J){return A.map((_,i)=>i).filter(i=>A.every((q,j)=>i===j||!J.every(c=>q[c]<=A[i][c])))}
function det(A){A=A.map(r=>r.slice());let n=A.length,s=1n,p=1n;for(let k=0;k<n-1;k++){let i=k;while(i<n&&!A[i][k])i++;if(i===n)return 0n;if(i!==k){[A[i],A[k]]=[A[k],A[i]];s=-s}let q=A[k][k];for(i=k+1;i<n;i++){for(let j=k+1;j<n;j++){let v=A[i][j]*q-A[i][k]*A[k][j];assert(v%p===0n,"Bareiss");A[i][j]=v/p}A[i][k]=0n}p=q}return s*A[n-1][n-1]}
function sf(A,I){let U=[0,1,2,3].map(c=>Math.max(...I.map(i=>A[i][c])));if(I.some(i=>!A[i].some((x,c)=>x===U[c])))return false;return A.every((p,i)=>I.includes(i)||!le(p,U))}
function same(a,b){return String(a)===String(b)}
let counts={banks:0,totalWords:0,suffixAlphabet:0,forbiddenWords:0,retained:0,pairMinProductChecks:0,pairMinWordChecks:0,singletonSuffixChecks:0,adjacencyChecks:0,scarfCandidates:0,scarfFacets:0,firstSplitGroups:0,firstSplitOutsideChecks:0,singletonGroups:0,pairGroups:0,selectedCandidates:0,selectedFacetDetChecks:0},banks=[];
const configs=[[2,2,2,2,2],[3,2,4,2],[3,3,3,2],[4,4,4],[5,3,2,3],[2,2,2,3,3,2],[6,5,4],[2,2,2,2,2,2,2,2],[3,4,5,2,2],[7,4,3],[2,2,3,2,2,2]];
for(const sizes of configs)for(let type=0;type<4;type++){
 const S=mods=>mods.reduce((a,b)=>a*b.length,1),mods=sizes.map((n,i)=>mod(n,type===0?0:type===1?1:type===2?2:R(4))),L=mods.length,W=words(sizes),N=W.length,A=rankWords(mods,W);
 assert(A.every((p,i)=>A.every((q,j)=>i===j||!le(p,q))),"lex antichain");
 let r=L,B=1;while(r>0&&B<11)B*=sizes[--r];assert(B>=11&&B<=10*Math.max(...sizes),"suffix size");const sufMods=mods.slice(r),SW=words(sizes.slice(r)),forb=new Set();
 for(let c=0;c<4;c++)forb.add(sufMods.map(m=>m.findIndex(p=>p[c]===0)).join(":"))
 for(const J of comb(4,2)){const M=sufMods.map(m=>minPair(m,J)),v=M.reduce((s,m)=>s*m.length,1);if(v===1)forb.add(M.map(x=>x[0]).join(":"))}
 const s=SW.find(x=>!forb.has(x.join(":")));assert(s,"suffix");
 const keep=W.map((w,i)=>i).filter(i=>same(W[i].slice(r),s));assert(keep.length===N/B,"density");
 // For every remaining-product level check the exact Cartesian minima property
 // and the no-adjacency/no-singleton-minimum guarantee of the fixed suffix.
 for(let h=0;h<=r;h++){const MS=mods.slice(h),Q=words(sizes.slice(h)),A0=rankWords(MS,Q),V=Q.map((w,i)=>i).filter(i=>same(Q[i].slice(r-h),s));assert(V.length>=1,"suffix select")
 for(let c=0;c<4;c++){assert(V.every(i=>A0[i][c]!==1),"no sole min");counts.singletonSuffixChecks+=V.length}
 for(const J of comb(4,2)){let m=MS.map(a=>minPair(a,J)),mp=minPair(A0,J),pred=Q.map((w,i)=>i).filter(i=>Q[i].every((v,l)=>m[l].includes(v)));assert(same(mp,pred),"product Pareto minima");counts.pairMinProductChecks++;counts.pairMinWordChecks+=Q.length;
 const order=mp.sort((i,j)=>A0[i][J[0]]-A0[j][J[0]]),sel=new Set(V);for(let j=1;j<order.length;j++){assert(!(sel.has(order[j-1])&&sel.has(order[j])),"fixed suffix consecutive");counts.adjacencyChecks++}
 }
 }
 // Full original Scarf census on small products, including actual selected groups
 // and all outside words inside each parent.
 let total=0,full=N<=64;if(full)for(const I of comb(N,4)){counts.scarfCandidates++;if(!sf(A,I))continue;counts.scarfFacets++;total++;
 let h=0;while(I.every(i=>W[i][h]===W[I[0]][h]))h++;
 let group=new Map();for(let i of I){let d=W[i][h];if(!group.has(d))group.set(d,[]);group.get(d).push(i)}
 const maxes=[0,1,2,3].map(c=>Math.max(...I.map(i=>mods[h][W[i][h]][c])));
 for(const [d,Y] of group){const J=[0,1,2,3].filter(c=>mods[h][d][c]===maxes[c]);assert(Y.length===J.length&&J.length>0,"contact capacity");counts.firstSplitGroups++;
 const pre=W[Y[0]].slice(0,h+1),U=J.map(c=>Math.max(...Y.map(i=>A[i][c]))),block=W.map((w,i)=>i).filter(i=>same(W[i].slice(0,h+1),pre));
 for(let z of block){assert(Y.includes(z)||!J.every((c,l)=>A[z][c]<=U[l]),"parent-contained outside");counts.firstSplitOutsideChecks++}
 if(J.length===1){const c=J[0];assert(Y[0]===block.reduce((a,b)=>A[a][c]<A[b][c]?a:b),"sole min");counts.singletonGroups++}
 if(J.length===2){let M=block.filter(i=>block.every(j=>i===j||!J.every(c=>A[j][c]<=A[i][c]))).sort((a,b)=>A[a][J[0]]-A[b][J[0]]);assert(M.includes(Y[0])&&M.includes(Y[1])&&Math.abs(M.indexOf(Y[0])-M.indexOf(Y[1]))===1,"consecutive minima");counts.pairGroups++}
 }
 }
 // Direct exact Scarf tests and all-candidate convex determinant tests for selected suffix.
 const AX=A.concat(Array.from({length:4},(_,c)=>Array.from({length:4},(_,j)=>j===c?N+1:0))),H=AX.map(p=>[1n,...p.map(x=>8n**BigInt(x))]);
 for(const q of comb(keep.length,4)){let I=q.map(i=>keep[i]);counts.selectedCandidates++;assert(!sf(A,I),"independence");let B0=I.map(i=>H[i]),S0=0,fac=true;
 for(let i=0;i<AX.length;i++)if(!I.includes(i)){let z=det([...B0,H[i]]);counts.selectedFacetDetChecks++;if(!z){fac=false;break}let v=z<0n?-1:1;if(S0&&S0!==v){fac=false;break}S0=v}
 assert(!fac,"actual geometry")
 }
 counts.banks++;counts.totalWords+=N;counts.suffixAlphabet+=B;counts.forbiddenWords+=forb.size;counts.retained+=keep.length;
 banks.push({sizes,type,N,r,suffixSize:B,forbidden:forb.size,suffix:s,retained:keep.length,fullScarfCensus:full?total:null})
}
console.log(JSON.stringify({counts,banks},null,2))
