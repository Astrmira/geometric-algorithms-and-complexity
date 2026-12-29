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

function exactJointBank(Praw,Braw,sphereCatalog){
const P=Praw.map(p=>p.map(BigInt)),n=P.length,V=Array.from({length:n},(_,i)=>i),ch=(V,k)=>{let r=[];function f(i,S){if(S.length===k){r.push(S.slice());return}for(let j=i;j<=V.length-(k-S.length);j++){S.push(V[j]);f(j+1,S);S.pop()}}f(0,[]);return r},bit=q=>q.reduce((s,i)=>s|1<<i,0),pc=q=>{let c=0;for(;q;q&=q-1)c++;return c},norm=p=>p.reduce((s,x)=>s+x*x,0n),ori=(a,b,c,d)=>{let ax=b[0]-a[0],ay=b[1]-a[1],az=b[2]-a[2],bx=c[0]-a[0],by=c[1]-a[1],bz=c[2]-a[2],cx=d[0]-a[0],cy=d[1]-a[1],cz=d[2]-a[2];return ax*(by*cz-bz*cy)-ay*(bx*cz-bz*cx)+az*(bx*cy-by*cx)},Q5=ch(V,5),qm=Q5.map(bit),subs=Q5.map(Q=>Q.map((_,i)=>Q.filter((_,j)=>i!==j))),N=P.map(norm),Tr=ch(V,3).map(bit),F=ch(V,5).map(q=>ch(q,3).map(bit)),parts=V.map(j=>Q5.map((q,i)=>q.includes(j)?i:-1).filter(i=>i>=0)),stats={baseCircuits:0,singleCircuits:0,pairCircuits:0,invalidSingle:0,invalidPair:0,allPairs:0,validPairs:0,validSingles:0,directSphereChecks:0,directOrient:0,directPowers:0,mismatch:0,improvement:0},cnt=new Int16Array(1<<n),B=new Int16Array(1<<n);
function sc(i,X,NN,key){stats[key]++;let Q=Q5[i],L=subs[i].map((A,j)=>(j%2?-1n:1n)*ori(X[A[0]],X[A[1]],X[A[2]],X[A[3]])),g=L.reduce((s,x,j)=>s+x*NN[Q[j]],0n);if(L.some(x=>!x)||!g)return-1;return bit(Q.filter((_,j)=>L[j]*g>0n))}
function mark(A,i,S,delta){if(S<0)throw Error("bad sign");let k=pc(S);if(k===3)A[S]+=delta;else if(k===2)for(let v=0;v<n;v++)if(!(qm[i]&(1<<v)))A[S|1<<v]+=delta}
function calc(C){let h=0,t=0;for(let q of Tr){if(C[q]<0)throw Error("negative blockers");if(!C[q])t++}for(let W of F)if(W.every(q=>C[q]>0))h++;return{holes:h,triples:t}}
const old=Q5.map((_,i)=>sc(i,P,N,"baseCircuits"));old.forEach((s,i)=>mark(cnt,i,s,1));let base=calc(cnt),best={...base,change:null},cand=Braw.map((A,j)=>A.map((a,id)=>{let X=P.slice(),NN=N.slice(),z=a.z.map(BigInt);X[j]=z;NN[j]=norm(z);let Z=new Int32Array(Q5.length).fill(-2),C=new Int16Array(1<<n);
 for(let i of parts[j]){let s=sc(i,X,NN,"singleCircuits");if(s<0){stats.invalidSingle++;return null}Z[i]=s;if(s!==old[i]){mark(C,i,old[i],-1);mark(C,i,s,1)}}
 let d=Tr.filter(t=>C[t]).map(t=>[t,C[t]]);B.set(cnt);for(let[t,v]of d)B[t]+=v;let H=calc(B);stats.validSingles++;return{j,id,z,NN:NN[j],Z,d,H}
}).filter(Boolean));
let hist={},direct=[],bestStock=Praw;const controlEvery=79;
for(let j=0;j<n;j++)for(let k=j+1;k<n;k++){let overlap=parts[j].filter(i=>Q5[i].includes(k));for(let a of cand[j])for(let b of cand[k]){
 stats.allPairs++;B.set(cnt);for(let [t,v]of a.d)B[t]+=v;for(let [t,v]of b.d)B[t]+=v;let X=P.slice(),NN=N.slice();X[j]=a.z;X[k]=b.z;NN[j]=a.NN;NN[k]=b.NN;let ok=true;
 for(let i of overlap){let s=sc(i,X,NN,"pairCircuits");if(s<0){ok=false;break}if(a.Z[i]===old[i]&&b.Z[i]===old[i]&&s===old[i])continue;mark(B,i,a.Z[i],-1);mark(B,i,b.Z[i],-1);mark(B,i,old[i],1);mark(B,i,s,1)}
 if(!ok){stats.invalidPair++;continue}stats.validPairs++;let r=calc(B),key=""+r.holes;hist[key]=(hist[key]||0)+1;
 if(r.holes<best.holes||r.holes===best.holes&&r.triples>best.triples){best={...r,change:[j,a.id,k,b.id]};bestStock=X.map(p=>p.map(String));stats.improvement++;}
 if(stats.validPairs%controlEvery===0){let y=sphereCatalog(X.map(p=>p.map(String)));stats.directSphereChecks++;stats.directOrient+=y.stats.orient;stats.directPowers+=y.stats.pow;if(y.stats.zeroD||y.stats.zeroP||y.safe.length!==r.holes||y.triples.length!==r.triples)throw Error("independent pair count mismatch");direct.push({change:[j,a.id,k,b.id],...r})}
}if(stats.allPairs%512===0)notify({tested:stats.allPairs,best,invalid:stats.invalidPair})}
let y=sphereCatalog(bestStock);if(y.safe.length!==best.holes||y.triples.length!==best.triples||y.stats.zeroD||y.stats.zeroP)throw Error("best geometry");return{stats,base,best,bestStock,baseCatalogue:{pairs:y.pairs.length,triples:y.triples.length,safe:y.safe},hist,direct,validSingleStockCounts:cand.map(A=>A.map(a=>({id:a.id,...a.H})))}
}
const notify=()=>{}; const fs=require('fs'),I=JSON.parse(fs.readFileSync(process.argv[2]||'input.json','utf8'));console.log(JSON.stringify(exactJointBank(I.P,I.B,sphereCatalog),null,2));