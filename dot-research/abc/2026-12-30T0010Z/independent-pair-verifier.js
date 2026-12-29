function verifyPairMasks(Araw,D){
let A=Araw.map(p=>p.map(BigInt)),X=D.bank.map(p=>p.map(BigInt)),v=Array.from({length:12},(_,i)=>i),ch=(V,k)=>{let r=[];function f(i,t){if(t.length===k){r.push(t.slice());return}for(let j=i;j<=V.length-(k-t.length);j++){t.push(V[j]);f(j+1,t);t.pop()}}f(0,[]);return r},bit=q=>q.reduce((s,i)=>s|1<<i,0),pc=x=>{let n=0;for(;x;x&=x-1)n++;return n},minus=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],det=(a,b,c)=>dot(a,cross(b,c)),ori=(a,b,c,d)=>det(minus(b,a),minus(c,a),minus(d,a)),nrm=p=>dot(p,p),stats={static:0,singles:0,dynamic:0,negative:0,positive:0,blockedWitnessTriples:0,positiveTripleChecks:0,positiveFiveChecks:0,pairK4:0};
function circ(P,Q,what){stats[what]++;let Z=Q.map(i=>P[i]),L=Z.map((p,i)=>(i%2===0?1n:-1n)*ori(...Z.filter((_,j)=>j!==i))),m=L.reduce((s,x,i)=>s+x*nrm(Z[i]),0n);if(L.some(x=>!x)||!m)throw Error("nongeneric");let S=bit(Q.filter((_,i)=>L[i]*m>0n)),C=bit(Q);return[S,C^S]}
const base=ch(v,5).map(Q=>circ(A,Q,"static")).filter(x=>pc(x[0])<=3),single=X.map(p=>ch(v,4).map(Q=>circ(A.concat([p]),Q.concat([12]),"singles")).filter(x=>pc(x[0])<=3)),swap=m=>(m&4095)|((m&4096)<<1),sing2=single.map(t=>t.map(([s,b])=>[swap(s),swap(b)]));
function bankPair(i,j){return base.concat(single[i],sing2[j],ch(v,3).map(Q=>circ(A.concat([X[i],X[j]]),Q.concat([12,13]),"dynamic")).filter(x=>pc(x[0])<=3))}
const seen=new Set(),adj=X.map(()=>new Set()),key=(i,j)=>i*X.length+j, V=v.concat([12,13]),tris=ch(V,3).map(bit);
for(let [i,j,w] of D.negative){
 if(i>=j||seen.has(key(i,j))||pc(w)!==5||w>=16384)throw Error("bad pair/mask");seen.add(key(i,j));let C=bankPair(i,j),T=tris.filter(t=>(t&w)===t);for(let t of T){if(!C.some(([s,b])=>(s&t)===s&&(b&t)===0))throw Error("unblocked negative "+i+","+j+" "+t);stats.blockedWitnessTriples++}stats.negative++
}
for(let [i,j] of D.pairs){if(i>=j||seen.has(key(i,j)))throw Error("bad positive pair");seen.add(key(i,j));adj[i].add(j);adj[j].add(i);let C=bankPair(i,j),R=new Set();for(let t of tris){if(C.some(([s,b])=>(s&t)===s&&(b&t)===0))R.add(t);stats.positiveTripleChecks++}for(let W of ch(V,5).map(bit)){if(tris.filter(t=>(t&W)===t).every(t=>R.has(t)))throw Error("positive safe five");stats.positiveFiveChecks++}stats.positive++
}
if(seen.size!==X.length*(X.length-1)/2)throw Error("incomplete");
// Independently check no K4 by edge common-neighbor pairs.
for(let i=0;i<X.length;i++)for(let j of adj[i])if(i<j){let cn=[...adj[i]].filter(k=>k>j&&adj[j].has(k));for(let u of cn)for(let w of cn)if(u<w&&adj[u].has(w))stats.pairK4++;}
if(stats.pairK4)throw Error("K4");return stats
}