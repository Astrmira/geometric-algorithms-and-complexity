// Node 18+. Exact evaluation-grid, full-affine-rank and all-active checks, independent of numerical root solvers.
const ok=(x,s)=>{if(!x)throw Error(s)},sg=x=>x>0n?1:x<0n?-1:0;
let seed=7249;const next=()=>seed=(Math.imul(seed,1664525)+1013904223)>>>0;
const dot=(u,v)=>u.reduce((a,x,i)=>a+x*v[i],0n);
const det=A=>A.length===1?A[0][0]:A[0].reduce((s,x,j)=>s+(j%2?-1n:1n)*x*det(A.slice(1).map(r=>r.filter((_,c)=>c!==j))),0n);
const grid=(q,d)=>Array.from({length:q**d},(_,i)=>Array.from({length:d},(_,j)=>BigInt(Math.floor(i/q**(d-j-1))%q)));
const key=q=>q.join(",");
const orderCheck=(G,F)=>{let d=G[0].length;for(let r=0;r<d;r++){let S=G.map((_,i)=>i).sort((a,b)=>sg(F[a][r]-F[b][r]));for(let j=1;j<S.length;j++){let a=S[j-1],b=S[j];if(!(F[a][r]<F[b][r]&&G[a][r]<=G[b][r]))return false;}}return true;};
const peaks=v=>v.filter((x,i)=>(!i||v[i-1]<x)&&(i===v.length-1||v[i+1]<x)).length;
const rank=(A)=>{A=A.map(r=>r.slice());let r=0,c=0;while(r<A.length&&c<A[0].length){let p=A.findIndex((rr,i)=>i>=r&&rr[c]);if(p<0){c++;continue}[A[p],A[r]]=[A[r],A[p]];for(let i=r+1;i<A.length;i++){let t=A[i][c];if(t)A[i]=A[i].map((x,j)=>x*A[r][c]-A[r][j]*t);}r++;c++;if(r===A[0].length)break}return r;};
let signedSegments=0,orders=0,coordinateSorts=0,lexChecks=0,active=0,realizedFullRank=0,grids=0,allActiveFamilies=0,widthSamples=0;
function stress(G,F,q){ok(orderCheck(G,F),"grid refinement");coordinateSorts+=G[0].length;let d=G[0].length;for(let rep=0;rep<40;rep++){let O=G.map((_,i)=>i);for(let i=O.length-1;i>0;i--){let j=next()%(i+1);[O[i],O[j]]=[O[j],O[i]];}
 let w=Math.max(...F[0].map((_,r)=>peaks(O.map(i=>F[i][r]))));let dirs=O.slice(1).map((a,i)=>F[a].map((x,r)=>sg(x-F[O[i]][r])));let lengths=[],last="",len=0,start=0;
 for(let i=0;i<dirs.length;i++){let D=dirs[i],s=key(D);if(s!==last&&len){lengths.push(len);len=0;start=i;}last=s;for(let j=0;j<d;j++)ok((G[O[i+1]][j]-G[O[i]][j])*BigInt(D[j])>=0n,"monotone coordinate");
 const inc=dot(G[O[i+1]].map((x,j)=>x-G[O[i]][j]),D.map(BigInt));ok(inc>=1n,"strict signed sum");len++;}
 if(len)lengths.push(len);ok(lengths.every(x=>x<=d*(q-1))&&lengths.length<=1+d*(2*w-1),"segment bound");ok(O.length<=1+2*d*d*(q-1)*w,"width lower");signedSegments+=lengths.length;orders++;}}
for(let q=2;q<=7;q++){let G=grid(q,4),D=4n*BigInt(q**4),F=G.map((g,i)=>g.map(x=>x*D+BigInt(i)));stress(G,F,q);grids++;ok(rank(F.map(v=>[1n,...v]))===5,"affine rank");realizedFullRank++;
 // Lagrange evaluation scaled by 6; common denom has no sign effect.
 for(let t=-16n;t<=16n;t++){let L=[-(t-1n)*(t-2n)*(t-3n),3n*t*(t-2n)*(t-3n),-3n*t*(t-1n)*(t-3n),t*(t-1n)*(t-2n)];
 let scores=F.map(v=>dot(v,L));if(scores.slice(1).every((x,i)=>x!==scores[i])){ok(peaks(scores)<=q**3,"lex width");lexChecks++;}}}
for(let q=2;q<=9;q++){let G=grid(q,2),D=4n*BigInt(q*q),AB=G.map((g,i)=>g.map(x=>D*x+BigInt(i)));let F=AB.map(([a,b])=>[a**3n,b**3n]);stress(G,F,q);grids++;
 if(q>=4){ok(rank(AB.map(([a,b])=>[1n,a**3n,a*a*b,a*b*b,b**3n]))===5,"cube rank");realizedFullRank++}
 for(let t=-16n;t<=16n;t++){let a=AB.map(([a,b])=>((1n-t)*a+t*b)**3n);if(a.slice(1).every((x,i)=>x!==a[i])){ok(peaks(a)<=q,"cube lex width");lexChecks++;}}}
const J2=[[-12n,-18n,0n],[-9n,-8n,-8n],[-5n,-2n,-4n]],db=det(J2),adj=J2.map((rr,i)=>rr.map((_,j)=>(-1n)**BigInt(i+j)*det(J2.filter((_,r)=>r!==j).map(r=>r.filter((_,c)=>c!==i)))));
ok(db!==0n,"J invertible");ok(J2.every((R,i)=>adj[0].every((_,j)=>dot(R,adj.map(r=>r[j]))===(i===j?db:0n))),"Jacobian inverse");
for(let q=2;q<=9;q++){let G=grid(q,3),H=64n*BigInt(q**3),den=(db<0n?-db:db)*H,sign=BigInt(sg(db));
 let R=G.map((g,i)=>adj.map((row,j)=>sign*2n*H*dot(row,g)+(j===0?BigInt(i):0n)));ok(new Set(R.map(r=>r[0])).size===G.length,"distinct first increments");let Jd=R.map(r=>J2.map(row=>dot(row,r)));ok(orderCheck(G,Jd),"derivative evaluation order");
 let E,U,F,k=1n;for(;;k*=2n){E=8n*den*k;
 U=R.map(([u,a,b])=>[3n*E+8n*u,E+8n*a,E/8n+8n*b]);
 if(!U.every(([u,a,b])=>u>2n*E&&u<4n*E&&a+2n*b>0n&&a+4n*b>0n&&b!==0n))continue;
 F=U.map(([u,a,b])=>[0n,1n,2n].map(t=>-((E*t-u)**2n)*(a+b*t)));if(orderCheck(G,F))break;}
 stress(G,F,q);allActiveFamilies++;grids++;active+=U.length;ok(new Set(U.map(u=>u[0])).size===U.length,"active parameters");
 for(let i=0;i<U.length;i++){for(let j=0;j<U.length;j++){let u=U[i][0],[v,a,b]=U[j];const power=-((u-v)**2n)*(E*a+b*u);ok(i===j?power===0n:power<0n,"unique active");widthSamples++;}}
 if(q>=4){ok(rank(U.map(([u,a,b])=>[1n,-u*u*a,2n*u*a*E-u*u*b,(2n*u*b-a*E)*E,-b*E*E]))===5,"active affine rank");realizedFullRank++}}
let enumerated=0,minWidth=99;{let G=grid(3,2),D=36n,F=G.map((g,i)=>g.map(x=>(D*x+BigInt(i))**3n)),O=G.map((_,i)=>i);
function perm(k){if(k===O.length){let w=Math.max(...[0,1].map(r=>peaks(O.map(i=>F[i][r]))));minWidth=Math.min(minWidth,w);enumerated++;return;}for(let i=k;i<O.length;i++){[O[k],O[i]]=[O[i],O[k]];perm(k+1);[O[k],O[i]]=[O[i],O[k]];}}perm(0);}
console.log(JSON.stringify({gridFamilies:grids,coordinateSorts,randomExactOrders:orders,signedMonotoneSegments:signedSegments,lexicographicSampleWidthsChecked:lexChecks,fullAffineRankChecks:realizedFullRank,allActiveFamilies,certifiedActiveLabels:active,allActiveScoreSignChecks:widthSamples,smallCubeOrdersExhausted:enumerated,smallCubeMinWidthAtTwoSamples:minWidth},null,2));