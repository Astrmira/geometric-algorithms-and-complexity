function delCatalog(P,active){
 const bit=A=>A.reduce((m,i)=>m|(1<<i),0),ids=M=>Array.from({length:P.length},(_,i)=>i).filter(i=>M&(1<<i)),pc=m=>{let c=0;for(;m;m&=m-1)c++;return c},diff=(a,b)=>a.map((x,i)=>x-b[i]),det3=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),det4=rows=>rows.reduce((s,R,i)=>s+((i%2)?1n:-1n)*R[3]*det3(...rows.filter((_,j)=>j!==i).map(r=>r.slice(0,3))),0n);
 P=P.map(p=>p.map(BigInt));let L=P.map(p=>[...p,p.reduce((s,x)=>s+x*x,0n)]),sets=Array.from({length:5},()=>new Set()),stat={orient:0,power:0,zero:0},A=ids(active),n=A.length;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)for(let l=k+1;l<n;l++){
 let q=[A[i],A[j],A[k],A[l]],M=bit(q),R=q.slice(1).map(a=>diff(L[a],L[q[0]])),D=det3(...R.map(r=>r.slice(0,3)));stat.orient++;if(!D)throw Error("nongp orientation");let inside=0;
 for(let h of A)if(!(M&(1<<h))){let p=det4([...R,diff(L[h],L[q[0]])]);stat.power++;if(!p)throw Error("nongp sphere");if(p*D<0n)inside|=1<<h}
 if(pc(inside)>4)continue;for(let s=M;;s=(s-1)&M){let t=s|inside,c=pc(t);if(c>=2&&c<=4)sets[c].add(t);if(!s)break;}
 }return {pairs:sets[2],triples:sets[3],quads:sets[4],stat};
}function deletionAudit(I){
 const bit=A=>A.reduce((m,i)=>m|(1<<i),0),choose=(A,k)=>{let S=[];function rec(i,T){if(T.length===k){S.push(bit(T));return}for(let j=i;j<=A.length-(k-T.length);j++){T.push(A[j]);rec(j+1,T);T.pop()}}rec(0,[]);return S},pc=m=>{let c=0;for(;m;m&=m-1)c++;return c},reports=[];
 for(let item of I){let P=item.P,n=P.length,A=Array.from({length:n},(_,i)=>i),M=(1<<n)-1,C=delCatalog(P,M),T=choose(A,3),F=choose(A,5),Del=A.map(i=>delCatalog(P,M^(1<<i))),stats={key:item.key,n,pairs:C.pairs.size,triples:C.triples.size,quads:C.quads.size,missingByPairs:{},deletionComparisons:0,quadEquivComparisons:0,orientation:C.stat.orient,powers:C.stat.power,origSafe:0,deleteSafeCounts:Array(n).fill(0),directDeleteSafeCounts:Array(n).fill(0),survivingSafeFiveHist:Array(n-4).fill(0),target:null};
 let unlock=new Map();for(let t of T){let p=choose(A.filter(i=>t&(1<<i)),2).filter(m=>C.pairs.has(m)).length;
 if(C.triples.has(t))continue;
 let X=0;for(let i of A)if(!(t&(1<<i))){let d=Del[i].triples.has(t),q=C.quads.has(t|(1<<i));stats.quadEquivComparisons++;if(d!==q)throw Error("unlock quads mismatch");if(d)X|=1<<i}
 let c=pc(X),bound=(p===0||p===3)?2:3;if(c>bound)throw Error("unlock bound");stats.missingByPairs[p]??=[0,0,0,0];stats.missingByPairs[p][c]++;unlock.set(t,X);
 if(item.target&&t===bit(item.target))stats.target={mask:t,pairCount:p,unlock:X,count:c};
 }
 for(let i of A){let D=Del[i];stats.orientation+=D.stat.orient;stats.powers+=D.stat.power;for(let t of T)if(!(t&(1<<i))){let z=C.triples.has(t)||!!(unlock.get(t)&(1<<i));stats.deletionComparisons++;if(z!==D.triples.has(t))throw Error("deletion mismatch")}}
 for(let S of F){let tr=T.filter(t=>(S&t)===t),safe=!tr.some(t=>C.triples.has(t)),U=0;if(safe){stats.origSafe++;for(let t of tr)U|=unlock.get(t)||0;let remain=(M^S)&~U;stats.survivingSafeFiveHist[pc(remain)]++;for(let i of A)if(remain&(1<<i))stats.deleteSafeCounts[i]++}
 for(let i of A)if(!(S&(1<<i))&&!tr.some(t=>Del[i].triples.has(t)))stats.directDeleteSafeCounts[i]++;
 }
 if(stats.directDeleteSafeCounts.join()!==stats.deleteSafeCounts.join())throw Error("safe deletion mismatch");reports.push(stats);
 }
 return reports;
}
const fs=require('fs');console.log(JSON.stringify(deletionAudit(JSON.parse(fs.readFileSync(process.argv[2],'utf8'))),null,2));
