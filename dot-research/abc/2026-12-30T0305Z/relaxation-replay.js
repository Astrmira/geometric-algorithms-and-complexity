function halfspace4Catalog(Praw){
const P=Praw.map(p=>p.map(BigInt)),n=P.length,V=Array.from({length:n},(_,i)=>i),ch=(V,k)=>{let r=[];function f(i,S){if(S.length===k){r.push(S.slice());return}for(let j=i;j<=V.length-(k-S.length);j++){S.push(V[j]);f(j+1,S);S.pop()}}f(0,[]);return r},bit=q=>q.reduce((s,i)=>s|1<<i,0),pc=m=>{let n=0;for(;m;m&=m-1)n++;return n},sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),normal=(a,b,c,d)=>{let u=sub(b,a),v=sub(c,a),w=sub(d,a);return [0,1,2,3].map(i=>(i%2?-1n:1n)*det(u.filter((_,j)=>i!==j),v.filter((_,j)=>i!==j),w.filter((_,j)=>i!==j)))},tr=new Set(),single=new Set(),stats={hyperplanes:0,sideTests:0,zeros:0},all=(1<<n)-1;
for(let Q of ch(V,4)){let a=P[Q[0]],c=normal(a,...Q.slice(1).map(i=>P[i])),m=bit(Q),p=0,z=0;stats.hyperplanes++;if(c.every(x=>!x))throw Error("nonrank");for(let j of V)if(!(m&1<<j)){let s=dot(c,sub(P[j],a));stats.sideTests++;if(!s){stats.zeros++;throw Error("nongp")}if(s>0n)p|=1<<j;else z|=1<<j}
for(let t of [p,z])for(let s=m;;s=(s-1)&m){if(pc(t|s)===3)tr.add(t|s);if(pc(t|s)===1)single.add(t|s);if(!s)break}}
let safe=ch(V,5).filter(q=>ch(q,3).map(bit).every(t=>!tr.has(t))).map(bit);return{stats,triples:[...tr].sort((a,b)=>a-b),safe,single:[...single].sort((a,b)=>a-b)}
}
function signedCapCircuit(Praw){
const P=Praw.map(p=>p.map(BigInt)),n=P.length,V=Array.from({length:n},(_,i)=>i),ch=(V,k)=>{let r=[];function f(i,S){if(S.length===k){r.push(S.slice());return}for(let j=i;j<=V.length-(k-S.length);j++){S.push(V[j]);f(j+1,S);S.pop()}}f(0,[]);return r},bit=q=>q.reduce((s,i)=>s|1<<i,0),pc=m=>{let n=0;for(;m;m&=m-1)n++;return n},X=P.map(p=>p.concat([1n])),Q5=ch(V,5),Q6=ch(V,6),T=ch(V,3).map(bit),F=ch(V,5).map(q=>({w:bit(q),t:ch(q,3).map(bit)})),D=new Map(),blocked=new Map(),stats={fiveDet:0,sixCircuits:0,zero:0,signType:{},residualChecks:0,witnessTriples:0};
function det(A){A=A.map(r=>r.slice());let z=1n,den=1n,n=A.length;for(let k=0;k<n-1;k++){let i=k;while(i<n&&!A[i][k])i++;if(i===n)return 0n;if(i!==k){[A[k],A[i]]=[A[i],A[k]];z=-z}let p=A[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let x=A[i][j]*p-A[i][k]*A[k][j];if(x%den)throw Error("nonexact Bareiss");A[i][j]=x/den}for(let i=k+1;i<n;i++)A[i][k]=0n;den=p}return z*A[n-1][n-1]}
for(let Q of Q5){let d=det(Q.map(i=>X[i]));stats.fiveDet++;if(!d){stats.zero++;throw Error("lift nongp")}D.set(bit(Q),d)}
for(let Q of Q6){let M=bit(Q),L=Q.map((i,j)=>(j%2?-1n:1n)*D.get(M^(1<<i))),S=bit(Q.filter((_,i)=>L[i]>0n)),B=M^S;stats.sixCircuits++;for(let k=0;k<5;k++){let r=L.reduce((s,l,i)=>s+l*X[Q[i]][k],0n);if(r)throw Error("bad circuit");stats.residualChecks++}
let key=[pc(S),pc(B)].sort((a,b)=>a-b).join(",");stats.signType[key]=(stats.signType[key]||0)+1;
for(let s of [S,B]){let k=pc(s);if(k===1)throw Error("paraboloid singleton");if(k===3)blocked.set(s,[M,s]);else if(k===2)for(let j of V)if(!(M&1<<j))blocked.set(s|(1<<j),[M,s]);}}
let triples=T.filter(t=>!blocked.has(t)),safe=F.filter(q=>q.t.every(t=>blocked.has(t))),witnesses=new Map();for(let f of safe)for(let t of f.t)witnesses.set(t,blocked.get(t));stats.witnessTriples=witnesses.size;
return{stats,triples,safe:safe.map(q=>q.w),witnesses:[...witnesses].sort((a,b)=>a[0]-b[0])}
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

const fs=require('fs'),I=JSON.parse(fs.readFileSync(process.argv[2]||'relaxation.json','utf8'));let a=halfspace4Catalog(I.P),b=signedCapCircuit(I.P),c=sphereCatalog(I.radial.P);if(a.single.length!==16||a.triples.length!==b.triples.length||!a.triples.every(t=>b.triples.includes(t))||a.safe.length!==b.safe.length||!a.safe.every(t=>b.safe.includes(t)))throw Error('mismatch');console.log(JSON.stringify({a,b,c},null,2));