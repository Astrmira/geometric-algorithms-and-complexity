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
function portalAudit(P,C){
 const n=P.length,Q=P.map(p=>p.map(BigInt)),pc=m=>{let p=0;for(;m;m&=m-1)p++;return p},det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),diff=(a,b)=>a.map((u,i)=>u-b[i]),orient=A=>det(diff(A[1],A[0]),diff(A[2],A[0]),diff(A[3],A[0])),H=Q.slice(0,4),D=orient(H),sign=D>0n?1n:-1n,bary=p=>H.map((_,i)=>orient(H.map((h,j)=>i===j?p:h))*sign),L=Q.map(bary),pair=new Set(C.pairs),tri=new Set(C.triples);
 const two=C.triples.filter(t=>pc(t&15)===2),edges=[3,5,9,6,10,12],rows=[],checks={fiveRows:0,concentrationFailures:0,crossPairs:0,crossTriples:0,oppositePairs:0,oppositeTriples:0,portalPairs:0,portalBlockedPairs:0,portalBlockedTriples:0,sameTypePairs:0}; 
 if(C.hull.join()!=="0,1,2,3")throw Error("unexpected hull");
 for(let x=4;x<n;x++){let X=two.filter(t=>t&(1<<x)).map(t=>t&15);if(X.length!==5)continue;checks.fiveRows++;let e=edges.find(t=>!X.includes(t)),C0=15^e,iso=[0,1,2,3].filter(i=>e&(1<<i)),merge=[0,1,2,3].filter(i=>C0&(1<<i)),s=new Map(),c=new Map();
 for(let y=4;y<n;y++)if(y!==x){let order=[0,1,2,3].sort((i,j)=>{let a=L[y][i]*L[x][j]-L[y][j]*L[x][i];if(!a&&i!==j)throw Error("not GP");return a<0n?-1:a>0n?1:0});s.set(y,order[0]);c.set(y,e&(1<<order[0])?order[0]:4)}
 let sizes=[0,0,0];for(let j of c.values())sizes[j===4?2:iso.indexOf(j)]++;const exc=sizes[0]+sizes[1];let safeForm=0;
 if(exc>=2){for(let T of C.safe){if(T&(1<<x))continue;let h=T&15;if(!h)safeForm++;else if(pc(h)===1&&e&h){let i=Math.log2(h),a=[...s].filter(([y,j])=>j===i&&(T&(1<<y))).length;if(a>=3)safeForm++}}
 if(!safeForm)throw Error("concentration theorem control fails");checks.concentrationFailures++}
 const noPair=(y,z,key)=>{checks[key]++;if(pair.has((1<<y)|(1<<z)))throw Error("prohibited pair")},noInteriorTriples=(y,z,key)=>{for(let w=4;w<n;w++)if(w!==x&&w!==y&&w!==z){checks[key]++;if(tri.has((1<<y)|(1<<z)|(1<<w)))throw Error("prohibited triple")}};
 for(let [y,i] of s){if(e&(1<<i)){noPair(y,i,"oppositePairs");for(let z of s.keys())if(z!==y){checks.oppositeTriples++;if(tri.has((1<<i)|(1<<y)|(1<<z)))throw Error("isolated opposite triple")}}
 for(let [z,j] of s)if(z>y){if(c.get(y)!==c.get(z)){noPair(y,z,"crossPairs");noInteriorTriples(y,z,"crossTriples")}
 else if(c.get(y)===4&&i!==j){checks.portalPairs++;let Y=y,Z=z;if(i!==merge[0]){Y=z;Z=y}let u=merge[0],v=merge[1],a=L[Y][u]*L[x][v]-L[Y][v]*L[x][u],b=L[Z][u]*L[x][v]-L[Z][v]*L[x][u];if(a>=0n||b<=0n)throw Error("portal orientation");let F=[0,1,2,3].map(j=>b*L[Y][j]-a*L[Z][j]);let blocked=iso.some(j=>F[u]*L[x][j]>=F[j]*L[x][u]);if(blocked){noPair(y,z,"portalBlockedPairs");noInteriorTriples(y,z,"portalBlockedTriples")}}}}
 rows.push({x,e,sizes,exc,safeForm});
 }
 for(let x of rows)for(let y of rows)if(x.x<y.x&&x.e===y.e){checks.sameTypePairs++;let e=x.e,ord=[0,1,2,3].sort((i,j)=>{let a=L[y.x][i]*L[x.x][j]-L[y.x][j]*L[x.x][i];return a<0n?-1:a>0n?1:0}),lo=(1<<ord[0])|(1<<ord[1]),hi=15^lo;if(e!==lo&&e!==hi)throw Error("same type intersection");
 const [a,b]=[0,1,2,3].filter(i=>e&(1<<i)),[c,d]=[0,1,2,3].filter(i=>!(e&(1<<i)));
 let R=L[y.x][a]*L[y.x][b]*L[x.x][c]*L[x.x][d]-L[x.x][a]*L[x.x][b]*L[y.x][c]*L[y.x][d];if((e===hi&&R<=0n)||(e===lo&&R>=0n))throw Error("ratio direction");}
 return {rows,checks,safe:C.safe.length,pairs:C.pairs.length,triples:C.triples.length};
}
function componentAudit(P,C){
 const n=P.length,Q=P.map(p=>p.map(BigInt)),pc=m=>{let p=0;for(;m;m&=m-1)p++;return p},det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),diff=(a,b)=>a.map((u,i)=>u-b[i]),orient=A=>det(diff(A[1],A[0]),diff(A[2],A[0]),diff(A[3],A[0])),H=Q.slice(0,4),D=orient(H),sign=D>0n?1n:-1n,bary=p=>H.map((_,i)=>orient(H.map((h,j)=>i===j?p:h))*sign),L=Q.map(bary),pair=new Set(C.pairs),tri=new Set(C.triples),degrees=Array.from({length:n},(_,i)=>C.pairs.filter(t=>t&(1<<i)).length);
 if(C.hull.join()!=="0,1,2,3")throw Error("unexpected hull");
 const two=C.triples.filter(t=>pc(t&15)===2),edges=[3,5,9,6,10,12],rows=[],counts={disconnected:0,crossPairs:0,crossTriples:0,oppositePairs:0,oppositeTriples:0,concentrationViolation:0,singletonMinority:0,nonSingletonMinority:0,noFullDegreeBoundViolations:0};
 for(let x=4;x<n;x++){let E=two.filter(t=>t&(1<<x)).map(t=>t&15),m=E.length,miss=edges.filter(t=>!E.includes(t)),F=[0,1,2,3],root=i=>F[i]===i?i:root(F[i]);for(let e of miss){let [a,b]=[0,1,2,3].filter(i=>!(e&(1<<i)));F[root(a)]=root(b)}let comp=[0,1,2,3].map(root),classes=[...new Set(comp)],width=classes.map(r=>comp.filter(u=>u===r).length);
 if(classes.length===1)continue;counts.disconnected++;let s=new Map(),c=new Map(),sizes=classes.map(()=>0);
 for(let y=4;y<n;y++)if(y!==x){let order=[0,1,2,3].sort((i,j)=>{let a=L[y][i]*L[x][j]-L[y][j]*L[x][i];if(!a&&i!==j)throw Error("not GP");return a<0n?-1:a>0n?1:0});s.set(y,order[0]);let k=classes.indexOf(comp[order[0]]);c.set(y,k);sizes[k]++}
 for(let [y,i] of s){let k=c.get(y);if(width[k]===1){counts.oppositePairs++;if(pair.has((1<<y)|(1<<i)))throw Error("opposite pair");for(let z of s.keys())if(z!==y){counts.oppositeTriples++;if(tri.has((1<<y)|(1<<z)|(1<<i)))throw Error("opposite triple")}}
 for(let [z,j] of s)if(z>y&&c.get(z)!==k){counts.crossPairs++;if(pair.has((1<<y)|(1<<z)))throw Error("cross pair");for(let [w] of s)if(w!==z&&w!==y){counts.crossTriples++;if(tri.has((1<<y)|(1<<z)|(1<<w)))throw Error("cross triple")}}}
 let major=Math.max(...sizes),big=sizes.indexOf(major),minor=null,safeForm=0;if(major<10||width[big]===1){counts.concentrationViolation++;for(let t of C.safe){if(t&(1<<x))continue;let h=t&15;if(!h)safeForm++;else if(pc(h)===1){let i=Math.log2(h),cl=classes.indexOf(comp[i]);if(width[cl]===1&&[...s].filter(([y,j])=>j===i&&(t&(1<<y))).length>=3)safeForm++}}if(!safeForm)throw Error("safe concentration exclusion missing")}
 if(major===10){minor=[...c].find(([y,j])=>j!==big)[0];let k=c.get(minor);if(width[k]===1){counts.singletonMinority++;if(degrees[minor]>4)throw Error("singleton degree bound")}else{counts.nonSingletonMinority++;if(degrees[minor]>5)throw Error("minority degree bound");if(degrees[minor]===5&&[0,1,2,3,x].some(i=>!pair.has((1<<i)|(1<<minor))))throw Error("minority neighbor pattern")}}
 rows.push({x,m,miss,compWidth:width,compSizes:sizes,major,minor,minorDegree:minor===null?null:degrees[minor],safeForm});}
 let minDegree=Math.min(...degrees),M2=two.length,fiveN=Array.from({length:12},(_,j)=>two.filter(t=>t&(1<<(4+j))).length).filter(m=>m===5).length;
 // No-safe-five with min degree at least five is the intended theorem's hypothesis;
 // every exact control has a safe five, so no such hypothetical event is claimed.
 if(C.safe.length===0&&(minDegree<5||M2>54||fiveN>6))throw Error("necessary no-safe-five bounds");
 return {M2,minDegree,fiveN,counts,rows,safe:C.safe.length,exactPairs:C.pairs.length,exactTriples:C.triples.length};
}
const data=JSON.parse(fs.readFileSync(process.argv[2],'utf8')); const out=[];
for(let item of data){let C=sphereCatalog(item.P);if(C.stats.zeroD||C.stats.zeroP)throw Error("not GP");out.push({key:item.key,stats:C.stats,portal:portalAudit(item.P,C),components:componentAudit(item.P,C)})}console.log(JSON.stringify(out,null,2));