const fs=require("fs"),J=p=>JSON.parse(fs.readFileSync(p,"utf8"));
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
function sphereCatalog(P){
const n=P.length, all=(1<<n)-1, norm=p=>p.reduce((a,x)=>a+x*x,0n), choose=(n,k)=>{let A=[];function f(i,a){if(a.length===k){A.push(a.slice());return}for(let j=i;j<=n-(k-a.length);j++){a.push(j);f(j+1,a);a.pop()}}f(0,[]);return A}, bit=a=>a.reduce((m,i)=>m|(1<<i),0),pc=m=>{let r=0;while(m){m&=m-1;r++}return r},det3=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]); P=P.map(x=>x.map(BigInt));
const norms=P.map(norm), tr=new Set(),pa=new Set(),tets=[], hull=new Set(), stats={orient:0,pow:0,zeroD:0,zeroP:0};
for(const Q of choose(n,4)){
 let [i,j,k,l]=Q, U=Q.slice(1).map(q=>P[q].map((x,t)=>x-P[i][t])), rhs=Q.slice(1).map(q=>norms[q]-norms[i]), D=det3(...U);stats.orient++;if(!D){stats.zeroD++;continue}
 let C=[0,1,2].map(t=>det3(...U.map((u,j)=>u.map((x,s)=>s===t?rhs[j]:x)))), neg=0, M=bit(Q);
 for(let q=0;q<n;q++)if(!(M&(1<<q))){const power=(norms[q]-norms[i])*D-C.reduce((a,x,t)=>a+x*(P[q][t]-P[i][t]),0n);stats.pow++;if(!power)stats.zeroP++;else if(power*D<0n)neg|=1<<q;}
 if(neg===0)tets.push(M);for(let x=M; ; x=(x-1)&M){let r=pc(neg|x);if(r===3)tr.add(neg|x);if(r===2)pa.add(neg|x);if(!x)break;}
}
for (const Q of choose(n,3)){let [i,j,k]=Q,U=P[j].map((x,t)=>x-P[i][t]),V=P[k].map((x,t)=>x-P[i][t]),s=0,ok=true;for(let l=0;l<n;l++)if(!Q.includes(l)){let D=det3(U,V,P[l].map((x,t)=>x-P[i][t]));if(!D){ok=false;break;}let z=D>0n?1:-1;if(s&&s!==z){ok=false;break} s=z}if(ok)Q.forEach(i=>hull.add(i));}
let triples=[...tr].sort((a,b)=>a-b),pairs=[...pa].sort((a,b)=>a-b),safe=[],h=[0,0,0,0,0];let H=bit([...hull]);for(let Q of choose(n,5)){let M=bit(Q);if(!triples.some(t=>(M&t)===t)){safe.push(M);h[pc(M&H)]++}}
return {stats,pairs,triples,safe,h,tets,hull:[...hull].sort((a,b)=>a-b)};
}

function nonmatroidControl(A,B){
const A12=A, X=[0,1,2,69].map(i=>B[i]),n=16,V=Array.from({length:n},(_,i)=>i),choose=(V,k)=>{let a=[];function f(i,S){if(S.length===k){a.push(S.slice());return}for(let j=i;j<=V.length-(k-S.length);j++){S.push(V[j]);f(j+1,S);S.pop()}}f(0,[]);return a},bit=q=>q.reduce((m,i)=>m|1<<i,0),sub=(a,b)=>a.map((x,i)=>x-b[i]),d=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),o=(a,b,c,e)=>d(sub(b,a),sub(c,a),sub(e,a)),pc=m=>{let n=0;for(;m;m&=m-1)n++;return n},P=A.concat(X).map(p=>p.map(BigInt)),N=P.map(p=>p.reduce((s,x)=>s+x*x,0n)),C=[];
let stats={circuit:0,degenerate:0,substations:0,negativeFiveChecks:0,baseMinimum:null};
for(let Q of choose(V,5)){let L=Q.map((_,i)=>(i%2?-1n:1n)*o(...Q.filter((_,j)=>i!==j).map(j=>P[j]))),g=L.reduce((s,x,i)=>s+x*N[Q[i]],0n);stats.circuit++;if(!g||L.some(x=>!x)){stats.degenerate++;continue};let S=bit(Q.filter((_,i)=>L[i]*g>0n)),U=bit(Q),k=pc(S);if(k===3||k===2)C.push([U,S,k===3?[S]:V.filter(i=>!(U&1<<i)).map(i=>S|1<<i)])}
if(stats.degenerate)throw Error("nongp full 16");
const five=choose(V,5).map(q=>[bit(q),choose(q,3).map(bit)]),Neg=[(1<<13)|(1<<15),(1<<14)|(1<<15)],Pos=[(1<<12)|(1<<15),(1<<12)|(1<<13)|(1<<14)],M=new Uint8Array(1<<16);
function witness(U){M.fill(0);for(let [Q,S,T]of C)if((Q&U)===Q)for(let t of T)if((t&U)===t)M[t]=1;for(let [w,L]of five)if((w&U)===w){stats.negativeFiveChecks++;if(L.every(t=>M[t]))return w}return null}
let R=[];for(let k=3;k<=12;k++){let count=0;for(let a of choose(V.slice(0,12),k)){let u=bit(a),w=Neg.map(v=>witness(u|v));stats.substations++;if(w.every(x=>x!==null)){count++;R.push({a,w})}}if(count){stats.baseMinimum=k;break}}
return {stats,R,whole:{Pos:Pos.map(v=>witness(4095|v)),Neg:Neg.map(v=>witness(4095|v))},X,A:A12}
}
function substockCensus(Praw){
 let P=Praw.map(p=>p.map(BigInt)),n=16,V=Array.from({length:n},(_,i)=>i),choose=(A,k)=>{let R=[];function f(i,S){if(S.length===k){R.push(S.slice());return}for(let j=i;j<=A.length-(k-S.length);j++){S.push(A[j]);f(j+1,S);S.pop()}}f(0,[]);return R},bit=A=>A.reduce((m,i)=>m|(1<<i),0),ids=M=>V.filter(i=>M&(1<<i)),pc=M=>ids(M).length,sub=(a,b)=>a.map((x,i)=>x-b[i]),det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),ori=(a,b,c,d)=>det(sub(b,a),sub(c,a),sub(d,a)),N=P.map(p=>p.reduce((s,x)=>s+x*x,0n)),Tri=choose(V,3).map(bit),Five=choose(V,5).map(Q=>({m:bit(Q),T:choose(Q,3).map(bit)})),Cir=[];
 for(let Q of choose(V,5)){let L=Q.map((_,i)=>(i%2?-1n:1n)*ori(...Q.filter((_,j)=>i!==j).map(i=>P[i]))),D=L.reduce((s,x,i)=>s+x*N[Q[i]],0n);if(!D||L.some(x=>!x))throw Error("stock nongp");let S=bit(Q.filter((_,i)=>L[i]*D>0n)),C=bit(Q),k=pc(S);if(k===2||k===3)Cir.push({C,S,T:k===3?[S]:V.filter(i=>!(C&(1<<i))).map(i=>S|(1<<i))})}
 let B=new Uint8Array(65536),H=new Int16Array(65536).fill(-1),R=[],stats={circuits:4368,substocks:0,exactExtremalByN:{},minByN:{},maxByN:{},compatibilityProfiles:{}};
 for(let k=12;k<=16;k++){let cnt=0,mn=1e9,mx=0;for(let Q of choose(V,k)){let U=bit(Q);B.fill(0);for(let c of Cir)if((c.C&U)===c.C)for(let t of c.T)if((t&U)===t)B[t]=1;let safe=0;for(let F of Five)if((F.m&U)===F.m&&F.T.every(t=>B[t]))safe++;H[U]=safe;stats.substocks++;if(!safe)cnt++;mn=Math.min(mn,safe);mx=Math.max(mx,safe)}stats.exactExtremalByN[k]=cnt;stats.minByN[k]=mn;stats.maxByN[k]=mx}
 for(let A of choose(V,12).map(bit)){if(H[A])continue;let W=ids(65535^A),profile=[1,2,3].map(k=>choose(W,k).filter(Q=>H[A|bit(Q)]===0).length),key=profile.join(",");stats.compatibilityProfiles[key]=(stats.compatibilityProfiles[key]||0)+1;R.push({A,out:W,profile,holes13:W.map(v=>H[A|(1<<v)]),holes14:choose(W,2).map(Q=>H[A|bit(Q)]),holes15:choose(W,3).map(Q=>H[A|bit(Q)])})}
 R.sort((a,b)=>b.profile[0]-a.profile[0]||b.profile[1]-a.profile[1]||b.profile[2]-a.profile[2]||a.holes13.reduce((s,x)=>s+x,0)-b.holes13.reduce((s,x)=>s+x,0)||a.holes14.reduce((s,x)=>s+x,0)-b.holes14.reduce((s,x)=>s+x,0));
 return {stats,R:R.slice(0,50)}
}
function censusSphere(P,sphereCatalog){
let n=P.length,V=Array.from({length:n},(_,i)=>i),ch=(V,k)=>{let r=[];function f(i,a){if(a.length===k){r.push(a.slice());return}for(let j=i;j<=V.length-(k-a.length);j++){a.push(V[j]);f(j+1,a);a.pop()}}f(0,[]);return r},bit=a=>a.reduce((m,i)=>m|1<<i,0),H=new Int16Array(1<<n).fill(-1),stats={orient:0,pow:0,zeroD:0,zeroP:0,extremal:{},minimum:{},maximum:{},profiles:{}};
for(let k=12;k<=16;k++){let mn=Infinity,mx=-Infinity,ext=0;for(let Q of ch(V,k)){let C=sphereCatalog(Q.map(i=>P[i])),t=C.safe.length;H[bit(Q)]=t;mn=Math.min(mn,t);mx=Math.max(mx,t);if(!t)ext++;for(let f of ["orient","pow","zeroD","zeroP"])stats[f]+=C.stats[f]}stats.extremal[k]=ext;stats.minimum[k]=mn;stats.maximum[k]=mx;}
for(let A of ch(V,12)){let a=bit(A);if(H[a]!==0)continue;let X=V.filter(i=>!(a&(1<<i))),s=[1,2,3].map(k=>ch(X,k).filter(Q=>H[a|bit(Q)]===0).length).join(",");stats.profiles[s]=(stats.profiles[s]||0)+1}
return stats
}
let Q=J("bank80.json"),R=J("bank100-part1.json");R.negative.push(...J("bank100-part2.json").negative);console.log(JSON.stringify({pair80:verifyPairMasks(Q.A,Q),pair100:verifyPairMasks(R.A,R)}));
let X=[0,1,2,69].map(i=>Q.bank[i]),Y=[0,1,2,3,4,5,6,7,9].map(i=>Q.A[i]);let opts=[[0,3],[0,1,2],[1,3],[2,3]];console.log(JSON.stringify({nonmatroid:opts.map(S=>{let a=sphereCatalog(Y.concat(S.map(i=>X[i])));return {pairs:a.pairs?.length,triples:a.triples?.length,safe:a.safe,stats:a.stats}})}));
let P=J("census-control.json").P;let d=substockCensus(P),c=censusSphere(P,sphereCatalog);console.log(JSON.stringify({directed:d.stats,centers:c}));