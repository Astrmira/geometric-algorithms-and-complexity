function signedCapStructure(Praw){
const P=Praw.map(p=>p.map(BigInt)),n=P.length,V=Array.from({length:n},(_,i)=>i),ch=(V,k)=>{let r=[];function f(i,S){if(S.length===k){r.push(S.slice());return}for(let j=i;j<=V.length-(k-S.length);j++){S.push(V[j]);f(j+1,S);S.pop()}}f(0,[]);return r},bit=q=>q.reduce((s,i)=>s|1<<i,0),pc=m=>{let n=0;for(;m;m&=m-1)n++;return n},sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),d=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),normal=(a,b,c,d0)=>{let u=sub(b,a),v=sub(c,a),w=sub(d0,a);return[0,1,2,3].map(i=>(i%2?-1n:1n)*d(u.filter((_,j)=>i!==j),v.filter((_,j)=>i!==j),w.filter((_,j)=>i!==j)))},facets=[],edges=new Set(),faces=new Set(),pairs=new Set(),triples=new Set(),sing=new Set(),stats={hyp:0,side:0,zero:0};
for(let Q of ch(V,4)){let a=P[Q[0]],v=normal(a,...Q.slice(1).map(i=>P[i])),M=bit(Q),p=0,m=0;stats.hyp++;if(v.every(x=>!x))throw Error("aff rank");for(let i of V)if(!(M&1<<i)){let s=dot(v,sub(P[i],a));stats.side++;if(!s){stats.zero++;throw Error("nongp")}if(s>0n)p|=1<<i;else m|=1<<i;}
 if(!p||!m){facets.push(M);for(let q of ch(Q,2))edges.add(bit(q));for(let q of ch(Q,3))faces.add(bit(q))}
 for(let a of [p,m])if(pc(a)<=3)for(let s=M;;s=(s-1)&M){let t=a|s,k=pc(t);if(k===1)sing.add(t);if(k===2)pairs.add(t);if(k===3)triples.add(t);if(!s)break}
}
if(sing.size!==n||pairs.size!==edges.size||[...pairs].some(t=>!edges.has(t))||[...faces].some(t=>!triples.has(t)))throw Error("pair/face");if(faces.size!==2*edges.size-2*n||facets.length!==edges.size-n)throw Error("Euler");
let M=ch(V,2).map(bit).filter(t=>!edges.has(t)),unlock=new Map(M.map(m=>[m,[]])),W=[];
for(let t of triples)if(!faces.has(t)){let a=M.filter(m=>(m&t)===m);if(a.length!==1)throw Error("nonface nonedge count");W.push(t);unlock.get(a[0]).push(t^a[0])}
let hist={};for(let [m,a]of unlock){if(a.length>4)throw Error("nonedge unlock overflow");hist[a.length]=(hist[a.length]||0)+1}
if(triples.size!==n*(n-3)-2*M.length+W.length)throw Error("count");let safe=ch(V,5).filter(q=>ch(q,3).map(bit).every(t=>!triples.has(t))).map(bit);return{stats,n,facets:facets.length,faces:faces.size,edges:edges.size,missing:M.length,triples:triples.size,wedges:W.length,hist,safe,facetMasks:facets,edgeMasks:[...edges],faceMasks:[...faces],wedgeMasks:W,unlock:[...unlock]}
}
function saturationMatchingAudit(Praw,structure){
const P=Praw.map(p=>p.map(BigInt)),n=P.length,V=Array.from({length:n},(_,i)=>i),X=P.map(p=>p.concat([1n])),ids=m=>V.filter(i=>m&1<<i),facets=new Set(structure.facetMasks),used=new Set(),cores=[],stats={saturated:0,matchedFacets:0,outerPoints:0,barySigns:0,determinants:0};
function det(A){A=A.map(r=>r.slice());let s=1n,b=1n;for(let k=0;k<A.length-1;k++){let j=k;while(j<A.length&&!A[j][k])j++;if(j===A.length)return 0n;if(j!==k){[A[j],A[k]]=[A[k],A[j]];s=-s}let p=A[k][k];for(let i=k+1;i<A.length;i++)for(let j=k+1;j<A.length;j++){let q=p*A[i][j]-A[i][k]*A[k][j];if(q%b)throw Error("nonexact");A[i][j]=q/b}for(let i=k+1;i<A.length;i++)A[i][k]=0n;b=p}return s*A[A.length-1][A.length-1]}
for(let [A,unlock] of structure.unlock)if(unlock.length===3){
 let E=unlock.reduce((m,x)=>m|x,0),C=A|E,c=ids(C),a=ids(A),D=det(c.map(i=>X[i]));stats.determinants++;if(!D||c.length!==5||a.length!==2||A&E)throw Error("bad core");
 let fs=a.map(i=>E|1<<i);for(let f of fs){if(!facets.has(f)||used.has(f))throw Error("not facet matching");used.add(f)}stats.saturated++;stats.matchedFacets+=2;
 for(let j of V)if(!(C&1<<j)){stats.outerPoints++;for(let i=0;i<5;i++){let Q=c.slice();Q[i]=j;let s=det(Q.map(q=>X[q])),want=!!(A&1<<c[i]);stats.determinants++;stats.barySigns++;if(!s||(s*D>0n)!==want)throw Error("wrong outside barycentric sign")}}
 cores.push({A,E,C,facets:fs})
}
let p=stats.saturated,r=structure.missing,N=n*(n-3)/2;if(2*p>structure.facets||structure.wedges>2*r+p||p>r||structure.triples>2*N+p||3*p>N)throw Error("bound");return {stats,cores,r,p,s3:structure.triples,localBound:2*N+p,universal:2*N+Math.floor(N/3)}
}
const fs=require('fs'),I=JSON.parse(fs.readFileSync(process.argv[2]||'input.json','utf8'));const R=I.map(x=>({label:x.label,r:saturationMatchingAudit(x.P,signedCapStructure(x.P))}));console.log(JSON.stringify(R,null,2));