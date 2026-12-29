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

function dLiftControl(order,sign,sphereCatalog){
let n=order.length,V=Array.from({length:n},(_,i)=>i),ch=(V,k)=>{let r=[];function f(i,S){if(S.length===k){r.push(S.slice());return}for(let j=i;j<=V.length-(k-S.length);j++){S.push(V[j]);f(j+1,S);S.pop()}}f(0,[]);return r},bit=q=>q.reduce((s,i)=>s|1<<i,0),sub=(a,b)=>a.map((x,i)=>x-b[i]),det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),ori=(a,b,c,d)=>det(sub(b,a),sub(c,a),sub(d,a)),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),Nbase=1n<<32n,P=order.map((t,i)=>{let x=BigInt(t+1);return[x,x*x,BigInt(sign[i])*Nbase**BigInt(i+1)]}),norm=P.map(p=>dot(p,p)),stats={prefixPlanes:0,prefixSpheres:0,triplesNoGNoNext:0,initialRank:0};
for(let j=3;j<n;j++){let O=V.slice(0,j);for(let Q of ch(O,3)){let [a,b,c]=Q,U=sub(P[b],P[a]),W=sub(P[c],P[a]),D=U[0]*W[1]-U[1]*W[0],z=ori(P[a],P[b],P[c],P[j]);stats.prefixPlanes++;if(!D||!z||(z*D>0n)!==(sign[j]>0))throw Error("bad lex height sign")}for(let Q of ch(O,4)){let a=Q[0],U=Q.slice(1).map(i=>sub(P[i],P[a])),D=det(...U),rhs=Q.slice(1).map(i=>norm[i]-norm[a]);if(!D)throw Error("prefix rank");let C=[0,1,2].map(k=>det(...U.map((u,i)=>u.map((x,j)=>j===k?rhs[i]:x)))),pow=(norm[j]-norm[a])*D-dot(C,sub(P[j],P[a]));stats.prefixSpheres++;if(pow*D<=0n)throw Error("not strict outside sphere")}}
let G=new Set(ch(V.slice(0,4),2).map(bit));for(let j=4;j<n;j++){let O=V.slice(0,j).sort((a,b)=>order[a]-order[b]),p=O.findIndex(i=>order[i]>order[j]);if(p<0)p=0;let a=O[(p+j-1)%j],b=O[p];G.add(bit([j,a]));G.add(bit([j,b]))}
let H=new Set(G),next=Array(n).fill(-1),last=new Map();for(let j of V){if(last.has(sign[j])){let i=last.get(sign[j]);next[i]=j;H.add(bit([i,j]));}last.set(sign[j],j)}
let colors=[];for(let j of V){let used=new Set(V.slice(0,j).filter(i=>H.has(bit([i,j]))).map(i=>colors[i])),c=[0,1,2,3].find(i=>!used.has(i));if(c===undefined)throw Error("greedy bound");colors.push(c)}
let classes=Array.from({length:4},(_,c)=>V.filter(i=>colors[i]===c)),W=classes.find(A=>A.length>=5)?.slice(0,5);if(!W&&n>=15){let j=n-1,p=next.indexOf(j),A=classes.find(A=>A.length===4&&!A.includes(j)&&!A.includes(p));if(!A)throw Error("color counting");W=A.concat([j])}
let C=sphereCatalog(P.map(p=>p.map(String))),tr=new Set(C.triples),dt=new Set(C.tets.flatMap(m=>ch(V.filter(i=>m&1<<i),3).map(bit)));if(C.stats.zeroD||C.stats.zeroP||C.pairs.length!==n*(n-1)/2||tr.size!==dt.size||[...tr].some(t=>!dt.has(t)))throw Error("Delaunay tri mismatch");
for(let [i,j,k]of ch(V,3))if(!G.has(bit([i,j]))&&next[j]!==k){stats.triplesNoGNoNext++;if(tr.has(bit([i,j,k])))throw Error("nonG nonsuccessor cap")}
if(W&&!C.safe.includes(bit(W)))throw Error("not actual safe witness");
return{n,order,sign,P:P.map(p=>p.map(String)),stats,G:[...G],H:[...H],colors,classes,W,pairs:C.pairs.length,triples:C.triples.length,safe:C.safe,sphereStats:C.stats,hull:C.hull}
}
function dLiftSignedAudit(order,sign,Praw,centerCatalog){
const n=order.length,V=Array.from({length:n},(_,i)=>i),ch=(V,k)=>{let r=[];function f(i,S){if(S.length===k){r.push(S.slice());return}for(let j=i;j<=V.length-(k-S.length);j++){S.push(V[j]);f(j+1,S);S.pop()}}f(0,[]);return r},bit=q=>q.reduce((s,i)=>s|1<<i,0),ori2=(a,b,c)=>{let x=(order[b]-order[a]+n)%n,y=(order[c]-order[a]+n)%n;return x<y?1:-1},P=Praw.map(p=>p.map(BigInt)),X=P.map(p=>p.concat([p.reduce((s,x)=>s+x*x,0n),1n])),D=new Map(),stats={det5:0,six:0,residual:0,balanced:0};
function det(A){A=A.map(r=>r.slice());let s=1n,b=1n;for(let k=0;k<A.length-1;k++){let i=k;while(i<A.length&&!A[i][k])i++;if(i===A.length)return 0n;if(i!==k){[A[i],A[k]]=[A[k],A[i]];s=-s}let p=A[k][k];for(let i=k+1;i<A.length;i++)for(let j=k+1;j<A.length;j++){let q=p*A[i][j]-A[i][k]*A[k][j];if(q%b)throw Error("bad");A[i][j]=q/b}for(let i=k+1;i<A.length;i++)A[i][k]=0n;b=p}return s*A[A.length-1][A.length-1]}
for(let Q of ch(V,5)){let d=det(Q.map(i=>X[i])),s=sign[Q[3]]*ori2(Q[0],Q[1],Q[2]);stats.det5++;if(!d||(d>0n)!==(s>0))throw Error("symbolic lift sign mismatch");D.set(bit(Q),d)}
let missing=new Set();for(let Q of ch(V,6)){let M=bit(Q),L=Q.map((i,j)=>(j%2?-1n:1n)*D.get(M^(1<<i))),A=Q.filter((_,i)=>L[i]>0n);stats.six++;if(A.length!==3)throw Error("not 3+3");stats.balanced++;for(let k=0;k<5;k++){stats.residual++;if(L.reduce((s,x,i)=>s+x*X[Q[i]][k],0n))throw Error("residual")}let [a,b,c,d,e,f]=Q,m=0,h=sign[e],t=sign[d],o=ori2(a,b,c);if(h*ori2(b,c,d)>0)m|=1<<a;if(-h*ori2(a,c,d)>0)m|=1<<b;if(h*ori2(a,b,d)>0)m|=1<<c;if(-h*o>0)m|=1<<d;if(t*o>0)m|=1<<e;else m|=1<<f;if(m!==bit(A))throw Error("symbolic circuit");missing.add(m);missing.add(M^m)}
let tr=ch(V,3).map(bit).filter(t=>!missing.has(t)),safe=ch(V,5).filter(q=>ch(q,3).map(bit).every(t=>missing.has(t))).map(bit),C=centerCatalog(Praw);if(tr.length!==C.triples.length||tr.some(t=>!C.triples.includes(t))||safe.length!==C.safe.length||safe.some(t=>!C.safe.includes(t)))throw Error("catalog mismatch");
let universal=ch(V,2).map(bit).filter(m=>V.filter(i=>!(m&1<<i)).every(i=>tr.includes(m|1<<i)));return{stats,tr,safe,universal,center:C.stats}
}
function prefixSafe(order,sign,m){
let n=order.length,V=Array.from({length:m},(_,i)=>i),bit=q=>q.reduce((s,i)=>s|1<<i,0),ch=(V,k)=>{let r=[];function f(i,S){if(S.length===k){r.push(S.slice());return}for(let j=i;j<=V.length-(k-S.length);j++){S.push(V[j]);f(j+1,S);S.pop()}}f(0,[]);return r},G=new Set(ch(V.slice(0,4),2).map(bit));for(let j=4;j<m;j++){let A=V.slice(0,j).sort((a,b)=>order[a]-order[b]),p=A.findIndex(i=>order[i]>order[j]);if(p<0)p=0;G.add(bit([j,A[(p+j-1)%j]]));G.add(bit([j,A[p]]))}
let H=new Set(G),next=Array(m).fill(-1),last=new Map();for(let j of V){if(last.has(sign[j])){let i=last.get(sign[j]);next[i]=j;H.add(bit([i,j]));}last.set(sign[j],j)}
let colors=[];for(let j of V){let used=new Set(V.slice(0,j).filter(i=>H.has(bit([i,j]))).map(i=>colors[i])),c=[0,1,2,3].find(i=>!used.has(i));if(c===undefined)throw Error("greedy");colors.push(c)}
let classes=Array.from({length:4},(_,c)=>V.filter(i=>colors[i]===c)),W=classes.find(A=>A.length>=5)?.slice(0,5);if(!W){let j=m-1,p=next.indexOf(j),A=classes.find(A=>A.length===4&&!A.includes(j)&&!A.includes(p));if(!A)throw Error("color counting");W=A.concat([j])}
let witnesses=[],ori=(a,b,c)=>{let x=(order[b]-order[a]+n)%n,y=(order[c]-order[a]+n)%n;return x<y?1:-1};
for(let [i,j,k]of ch(W,3)){if(G.has(bit([i,j]))||next[j]===k)throw Error("bad witness");if(k>=n-1)continue;let gap=(order[j]-order[i]+n)%n,arc=a=>{let t=(order[a]-order[i]+n)%n;return t>0&&t<gap},A=V.slice(0,j).filter(a=>a!==i&&arc(a)),B=V.slice(0,j).filter(a=>a!==i&&!arc(a));if(!A.length||!B.length)throw Error("missing arc");let p=A[0],q=B[0],l=sign[k]!==sign[j]?n-1:next[j];if(l<0||l===k||l<=j)throw Error("missing last complement");
 let Q=[i,j,k,p,q,l].sort((a,b)=>a-b),a=Q[0],b=Q[1],c=Q[2],d=Q[3],e=Q[4],f=Q[5],s=sign[e],t=sign[d],o=ori(a,b,c),M=0;if(s*ori(b,c,d)>0)M|=1<<a;if(-s*ori(a,c,d)>0)M|=1<<b;if(s*ori(a,b,d)>0)M|=1<<c;if(-s*o>0)M|=1<<d;if(t*o>0)M|=1<<e;else M|=1<<f;let T=bit([i,j,k]),U=bit(Q);if(M!==T&&(M^U)!==T)throw Error("wrong signed side");witnesses.push({T,Q,U,side:T,p,q,l});
}
return{m,G:[...G],H:[...H],classes,W,witnesses}
}

function signedCenter(P){
const n=P.length, all=(1<<n)-1, norm=p=>p.reduce((a,x)=>a+x*x,0n), choose=(n,k)=>{let A=[];function f(i,a){if(a.length===k){A.push(a.slice());return}for(let j=i;j<=n-(k-a.length);j++){a.push(j);f(j+1,a);a.pop()}}f(0,[]);return A}, bit=a=>a.reduce((m,i)=>m|(1<<i),0),pc=m=>{let r=0;while(m){m&=m-1;r++}return r},det3=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]); P=P.map(x=>x.map(BigInt));
const norms=P.map(norm), tr=new Set(),pa=new Set(),tets=[], hull=new Set(), stats={orient:0,pow:0,zeroD:0,zeroP:0};
for(const Q of choose(n,4)){
 let [i,j,k,l]=Q, U=Q.slice(1).map(q=>P[q].map((x,t)=>x-P[i][t])), rhs=Q.slice(1).map(q=>norms[q]-norms[i]), D=det3(...U);stats.orient++;if(!D){stats.zeroD++;continue}
 let C=[0,1,2].map(t=>det3(...U.map((u,j)=>u.map((x,s)=>s===t?rhs[j]:x)))), neg=0, M=bit(Q);
 for(let q=0;q<n;q++)if(!(M&(1<<q))){const power=(norms[q]-norms[i])*D-C.reduce((a,x,t)=>a+x*(P[q][t]-P[i][t]),0n);stats.pow++;if(!power)stats.zeroP++;else if(power*D<0n)neg|=1<<q;}
 if(neg===0)tets.push(M);for(let x=M; ; x=(x-1)&M){let r=pc(neg|x);if(r===3)tr.add(neg|x);if(r===n-3)tr.add(all^(neg|x));if(r===2)pa.add(neg|x);if(!x)break;}
}
for (const Q of choose(n,3)){let [i,j,k]=Q,U=P[j].map((x,t)=>x-P[i][t]),V=P[k].map((x,t)=>x-P[i][t]),s=0,ok=true;for(let l=0;l<n;l++)if(!Q.includes(l)){let D=det3(U,V,P[l].map((x,t)=>x-P[i][t]));if(!D){ok=false;break;}let z=D>0n?1:-1;if(s&&s!==z){ok=false;break} s=z}if(ok)Q.forEach(i=>hull.add(i));}
let triples=[...tr].sort((a,b)=>a-b),pairs=[...pa].sort((a,b)=>a-b),safe=[],h=[0,0,0,0,0];let H=bit([...hull]);for(let Q of choose(n,5)){let M=bit(Q);if(!triples.some(t=>(M&t)===t)){safe.push(M);h[pc(M&H)]++}}
return {stats,pairs,triples,safe,h,tets,hull:[...hull].sort((a,b)=>a-b)};
}


const fs=require('fs'),I=JSON.parse(fs.readFileSync(process.argv[2]||'input.json','utf8'));
let out=I.signatures.map(x=>{let r=dLiftControl(x.order,x.sign,sphereCatalog);r.signed=dLiftSignedAudit(r.order,r.sign,r.P,signedCenter);return r});
let P=out.find(r=>r.n===13).P,z=I.pole.z.map(BigInt),q=BigInt(I.pole.q),D=P.map(p=>p.map((x,i)=>BigInt(x)*q-z[i])),den=D.map(p=>p.reduce((s,x)=>s+x*x,0n)),gcd=(a,b)=>{while(b){let t=a%b;a=b;b=t}return a},L=den.reduce((s,x)=>s/gcd(s,x)*x,1n),Y=D.map((p,i)=>p.map(x=>String(x*(L/den[i])))),C=sphereCatalog(Y);
if(C.stats.zeroD||C.stats.zeroP||C.safe.length||C.triples.length!==122||C.pairs.length!==78)throw Error('inversion mismatch');console.log(JSON.stringify({out,inversion:{lcmBits:L.toString(2).length,C}},null,2));
