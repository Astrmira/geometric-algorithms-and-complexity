function delCatalog(P,active){
 const bit=A=>A.reduce((m,i)=>m|(1<<i),0),ids=M=>Array.from({length:P.length},(_,i)=>i).filter(i=>M&(1<<i)),pc=m=>{let c=0;for(;m;m&=m-1)c++;return c},diff=(a,b)=>a.map((x,i)=>x-b[i]),det3=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),det4=rows=>rows.reduce((s,R,i)=>s+((i%2)?1n:-1n)*R[3]*det3(...rows.filter((_,j)=>j!==i).map(r=>r.slice(0,3))),0n);
 P=P.map(p=>p.map(BigInt));let L=P.map(p=>[...p,p.reduce((s,x)=>s+x*x,0n)]),sets=Array.from({length:5},()=>new Set()),stat={orient:0,power:0,zero:0},A=ids(active),n=A.length;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)for(let l=k+1;l<n;l++){
 let q=[A[i],A[j],A[k],A[l]],M=bit(q),R=q.slice(1).map(a=>diff(L[a],L[q[0]])),D=det3(...R.map(r=>r.slice(0,3)));stat.orient++;if(!D)throw Error("nongp orientation");let inside=0;
 for(let h of A)if(!(M&(1<<h))){let p=det4([...R,diff(L[h],L[q[0]])]);stat.power++;if(!p)throw Error("nongp sphere");if(p*D<0n)inside|=1<<h}
 if(pc(inside)>4)continue;for(let s=M;;s=(s-1)&M){let t=s|inside,c=pc(t);if(c>=2&&c<=4)sets[c].add(t);if(!s)break;}
 }return {pairs:sets[2],triples:sets[3],quads:sets[4],stat};
}function circuitAudit(I){
 const bit=A=>A.reduce((m,i)=>m|(1<<i),0),choose=(A,k)=>{let L=[];function f(i,S){if(S.length===k){L.push(S.slice());return}for(let j=i;j<=A.length-(k-S.length);j++){S.push(A[j]);f(j+1,S);S.pop()}}f(0,[]);return L},pc=m=>{let c=0;for(;m;m&=m-1)c++;return c},diff=(a,b)=>a.map((x,i)=>x-b[i]),det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),ori=(a,b,c,d)=>det(diff(b,a),diff(c,a),diff(d,a)),out=[];
 for(let item of I){let P=item.P.map(p=>p.map(BigInt)),n=P.length,V=Array.from({length:n},(_,i)=>i),all=(1<<n)-1,N=P.map(p=>p.reduce((s,x)=>s+x*x,0n)),families=new Map(),stat={key:item.key,circuits:0,allTraceComparisons:0,allDeletionTripleComparisons:0,missingByPairs:{},target:null,fourTraceUnlockComparisons:0};
 for(let Q of choose(V,5)){let c=Q.map((_,i)=>(i%2?-1n:1n)*ori(...Q.filter((_,j)=>i!==j).map(j=>P[j])));if(c.some(x=>!x))throw Error("nongp orient");if(c.reduce((s,x)=>s+x,0n)!==0n||[0,1,2].some(k=>c.reduce((s,x,i)=>s+x*P[Q[i]][k],0n)!==0n))throw Error("cofactor relation");
 let h=c.reduce((s,x,i)=>s+x*N[Q[i]],0n);if(!h)throw Error("nongp lift");let a=0,b=0;for(let i=0;i<5;i++){if(c[i]*h>0n)a|=1<<Q[i];else b|=1<<Q[i]}if(pc(a)<2)throw Error("Jensen");families.has(a)||families.set(a,[]);families.get(a).push(b);stat.circuits++}
 function blockers(t){let B=[];for(let s=t;s;s=(s-1)&t){if(pc(s)<2)continue;for(let b of families.get(s)||[])if(!(b&t))B.push(b)}return B}
 let C=delCatalog(item.P,all),triples=choose(V,3).map(bit);
 for(let k=2;k<=4;k++)for(let T of choose(V,k).map(bit)){let missing=blockers(T).length>0,truth=(k===2?C.pairs:k===3?C.triples:C.quads).has(T);stat.allTraceComparisons++;if(missing===truth)throw Error("circuit trace mismatch")}
 let del=A=>delCatalog(item.P,all^(1<<A)),D=V.map(del);
 for(let t of triples){let B=blockers(t),U=B.reduce((m,b)=>m&b,all^t);if(B.length){let K=V.filter(i=>t&(1<<i)),p=choose(K,2).map(bit).filter(q=>C.pairs.has(q)).length,count=pc(U);stat.missingByPairs[p]??=[0,0,0,0];stat.missingByPairs[p][count]++;if(count>(p===0||p===3?2:3))throw Error("sharp bound failure");if(item.target&&t===bit(item.target))stat.target={pairCount:p,unlock:U,blockers:B};}
 for(let i of V)if(!(t&(1<<i))){let z=B.length===0||!!(U&(1<<i));stat.allDeletionTripleComparisons++;if(z!==D[i].triples.has(t))throw Error("circuit deletion mismatch");if(B.length){stat.fourTraceUnlockComparisons++;if(z!==C.quads.has(t|(1<<i)))throw Error("circuit4 mismatch");}}
 }
 out.push(stat);
 }
 return out;
}
const fs=require('fs');console.log(JSON.stringify(circuitAudit(JSON.parse(fs.readFileSync(process.argv[2],'utf8'))),null,2));
