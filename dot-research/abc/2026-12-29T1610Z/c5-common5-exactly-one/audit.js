// Run: node audit.js input.json
const fs=require('fs');
function sphereCatalog(P){
const n=P.length, all=(1<<n)-1, norm=p=>p.reduce((a,x)=>a+x*x,0n), choose=(n,k)=>{let A=[];function f(i,a){if(a.length===k){A.push(a.slice());return}for(let j=i;j<=n-(k-a.length);j++){a.push(j);f(j+1,a);a.pop()}}f(0,[]);return A}, bit=a=>a.reduce((m,i)=>m|(1<<i),0),pc=m=>{let r=0;while(m){m&=m-1;r++}return r},det3=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]); P=P.map(x=>x.map(BigInt));
const norms=P.map(norm), tr=new Set(),pa=new Set(), hull=new Set(), stats={orient:0,pow:0,zeroD:0,zeroP:0};
for(const Q of choose(n,4)){
 let [i,j,k,l]=Q, U=Q.slice(1).map(q=>P[q].map((x,t)=>x-P[i][t])), rhs=Q.slice(1).map(q=>norms[q]-norms[i]), D=det3(...U);stats.orient++;if(!D){stats.zeroD++;continue}
 let C=[0,1,2].map(t=>det3(...U.map((u,j)=>u.map((x,s)=>s===t?rhs[j]:x)))), neg=0, M=bit(Q);
 for(let q=0;q<n;q++)if(!(M&(1<<q))){const power=(norms[q]-norms[i])*D-C.reduce((a,x,t)=>a+x*(P[q][t]-P[i][t]),0n);stats.pow++;if(!power)stats.zeroP++;else if(power*D<0n)neg|=1<<q;}
 for(let x=M; ; x=(x-1)&M){let r=pc(neg|x);if(r===3)tr.add(neg|x);if(r===2)pa.add(neg|x);if(!x)break;}
}
for (const Q of choose(n,3)){let [i,j,k]=Q,U=P[j].map((x,t)=>x-P[i][t]),V=P[k].map((x,t)=>x-P[i][t]),s=0,ok=true;for(let l=0;l<n;l++)if(!Q.includes(l)){let D=det3(U,V,P[l].map((x,t)=>x-P[i][t]));if(!D){ok=false;break;}let z=D>0n?1:-1;if(s&&s!==z){ok=false;break} s=z}if(ok)Q.forEach(i=>hull.add(i));}
let triples=[...tr].sort((a,b)=>a-b),pairs=[...pa].sort((a,b)=>a-b),safe=[],h=[0,0,0,0,0];let H=bit([...hull]);for(let Q of choose(n,5)){let M=bit(Q);if(!triples.some(t=>(M&t)===t)){safe.push(M);h[pc(M&H)]++}}
return {stats,pairs,triples,safe,h,hull:[...hull].sort((a,b)=>a-b)};
}
function common5Audit(item,C){
 const P=item.P.map(p=>p.map(BigInt)),n=P.length,pc=m=>{let p=0;for(;m;m&=m-1)p++;return p},bit=A=>A.reduce((m,i)=>m|(1<<i),0),ids=M=>Array.from({length:n},(_,i)=>i).filter(i=>M&(1<<i)),choose=(n,k)=>{let R=[];function rec(i,A){if(A.length===k){R.push(A.slice());return}for(let j=i;j<=n-(k-A.length);j++){A.push(j);rec(j+1,A);A.pop()}}rec(0,[]);return R},det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),sub=(a,b)=>a.map((x,i)=>x-b[i]),ori=A=>det(sub(A[1],A[0]),sub(A[2],A[0]),sub(A[3],A[0])),tri=new Set(C.triples),pairs=new Set(C.pairs),G=Array.from({length:n},(_,i)=>C.pairs.filter(t=>t&(1<<i)).reduce((r,t)=>r|(t^(1<<i)),0)),H=G.map((t,i)=>((1<<n)-1)^(t|(1<<i))),sep=[],full5=[],common=[];
 function inside(T,y){let Q=T.map(i=>P[i]),D=ori(Q);return Q.every((_,j)=>ori(Q.map((q,i)=>i===j?P[y]:q))*D>0n)}
 let fullTets=new Map();for(let T of choose(n,4)){let M=bit(T);if(!T.every(i=>tri.has(M^(1<<i))))continue;let I=[];for(let y=0;y<n;y++)if(!(M&(1<<y))&&inside(T,y))I.push(y);fullTets.set(M,I);
 if(I.length>0&&I.length<n-4){let O=ids(((1<<n)-1)^M^bit(I)),bad=C.triples.filter(t=>!(t&M)&&(t&bit(I))&&(t&bit(O)));if(bad.length)throw Error("cross tetra-face trace");let safe=C.safe.find(t=>!(t&M)&&(t&bit(I))&&(t&bit(O)));if(safe===undefined)throw Error("missing separator safe5");sep.push({T:M,inside:bit(I),outside:bit(O),safe});}}
 for(let S of choose(n,5)){let M=bit(S);if(C.triples.filter(t=>(t&M)===t).length!==10)continue;let missing=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){let t=bit([S[i],S[j]]);if(!pairs.has(t))missing.push(t)}if(missing.length>1)throw Error("two absent pairs in full5");
 let W=S.map((_,i)=>((i%2)?-1n:1n)*ori(S.filter((_,j)=>j!==i).map(j=>P[j]))),pos=bit(S.filter((_,i)=>W[i]>0n)),neg=M^pos;if(W.some(x=>!x))throw Error("GP");
 let singleton=pc(pos)===1?pos:pc(neg)===1?neg:0,insideLabel=null,separator=null,outer=false,radonPair=null;
 if(singleton){insideLabel=Math.log2(singleton);let T=M^singleton,II=fullTets.get(T);if(!II?.includes(insideLabel))throw Error("Radon interior mismatch");if(II.length<n-4){separator=sep.find(s=>s.T===T)?.safe;if(separator===undefined)throw Error("interior separator witness")}else{outer=true;if(!C.safe.length)throw Error("outer full row safe5 missing")}}
 else{radonPair=pc(pos)===2?pos:neg;if(pc(radonPair)!==2||missing.length!==1||missing[0]!==radonPair)throw Error("convex full5 Radon pair missing")}
 full5.push({S:M,missing,insideLabel,radonPair,separator,outerFullRow:outer});
 }
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let S=H[i]&H[j];if(pc(S)!==5)continue;let truePairs=C.pairs.filter(t=>(t&S)===t).length;if(truePairs!==10)continue;let f=full5.find(s=>s.S===S),safe=null,missing=null;
 if(!f){let A=ids(S);for(let a=0;a<5;a++)for(let b=a+1;b<5;b++)for(let c=b+1;c<5;c++){let T=bit([A[a],A[b],A[c]]);if(!tri.has(T)&&missing===null){missing=T;safe=T|(1<<i)|(1<<j);if(!C.safe.includes(safe))throw Error("common5 mandatory obstruction safe5 missing");}}}
 else {safe=f.separator??C.safe[0];if(safe===undefined)throw Error("full common clique no safe5");}
 common.push({i,j,S,pairComplete:true,fullTriples:!!f,missing,safe});
 }
 return {key:item.key,stats:C.stats,pairs:C.pairs.length,triples:C.triples.length,safe:C.safe.length,tetraSeparators:sep,full5,common5PairComplete:common};
}
const data=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));let out=[];for(let item of data){let C=sphereCatalog(item.P);if(C.stats.zeroD||C.stats.zeroP)throw Error("non GP");out.push(common5Audit(item,C))}console.log(JSON.stringify(out));