const result=(()=>{/* Arbitrary weighted downward cap -> shared-site 3D K=3 physical transfer. */
let stats={asserts:0,centeredMomentBanks:0,centeredWitnesses:0,centeredCombinationChecks:0,exactLPBanks:0,lpPrimalSystems:0,lpDualSystems:0,originContained:0,openHalfspace:0,scaleBanks:0,scaleComparisons:0,trueTies:0};const assert=(x,m)=>{stats.asserts++;if(!x)throw Error(m||"assert")},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a},R=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sgn=a=>a[0]<0n?-1:a[0]>0n?1:0,cmp=(a,b)=>sgn(sub(a,b)),zero=R(0),one=R(1),two=R(2),V=(x,y)=>[R(x),R(y)],va=(a,b)=>a.map((x,i)=>add(x,b[i])),vs=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,s)=>a.map(x=>mul(x,s)),dot=(a,b)=>add(mul(a[0],b[0]),mul(a[1],b[1])),norm=a=>dot(a,a),d2=(p,q)=>norm(vs(p,q)),cr=(a,b)=>sub(mul(a[0],b[1]),mul(a[1],b[0])),ori=(a,b,c)=>sgn(cr(vs(b,a),vs(c,a))),ser=a=>a.map(String),coord=p=>p.map(a=>a.map(String)),keyP=p=>p.map(a=>a.join("/")).join(",");

const D=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),zero),N=a=>D(a,a),zeroVec=d=>Array.from({length:d},()=>zero),sum=V=>V.reduce(add,zero),range=n=>Array.from({length:n},(_,i)=>i);
function solveR(A,b){let n=A.length,M=A.map((v,i)=>[...v,b[i]]);for(let k=0;k<n;k++){let j=k;while(j<n&&!sgn(M[j][k]))j++;if(j===n)return null;[M[k],M[j]]=[M[j],M[k]];let f=M[k][k];M[k]=M[k].map(x=>div(x,f));for(let j=0;j<n;j++)if(j!==k){let g=M[j][k];if(sgn(g))M[j]=M[j].map((x,i)=>sub(x,mul(g,M[k][i])))}}return M.map(x=>x[n])}
let moments=[],LPbanks=[],scaleBanks=[];
function choose(n,k){let out=[];function f(A,j){if(A.length===k){out.push(A);return}for(let i=j;i<=n-k+A.length;i++)f([...A,i],i+1)}f([],0);return out}
function lp(A,dual){let n=A.length,best=null,bestw=null;for(let k=1;k<=n;k++){let C=choose(n,k);for(let I of C)for(let J of C){if(dual)stats.lpDualSystems++;else stats.lpPrimalSystems++;let w=solveR(J.map(j=>I.map(i=>A[j][i])),I.map(()=>one));if(!w||w.some(v=>sgn(v)<0))continue;let sums=A.map(row=>sum(I.map((i,k)=>mul(row[i],w[k]))));if(sums.some(v=>dual?cmp(v,one)>0:cmp(v,one)<0))continue;let z=sum(w);if(best===null||(dual?cmp(z,best)>0:cmp(z,best)<0)){best=z;bestw=Array(n).fill(zero);I.forEach((i,k)=>bestw[i]=w[k])}}}assert(best!==null);return {best,w:bestw}}
for(let d=2;d<=6;d++)for(let c0 of [0,1,4,11]){
let c=R(c0),l=R(4+d+c0),m=d+1,U=[Array(d).fill(neg(l)),...range(d).map(i=>range(d).map(j=>i===j?l:zero))],lambda=R(1,m),phi=U.map(v=>add(N(v),c)),R0=mul(lambda,sum(phi)),rho=R(3,2),Y=[];
for(let i=0;i<m;i++){let J=range(m).filter(j=>j!==i),p=solveR(J.map(j=>U[j].map(x=>mul(two,x))),J.map(j=>add(mul(rho,phi[j]),one)));assert(p&&cmp(N(p),c)>0);for(let j of J){assert(cmp(mul(two,D(p,U[j])),mul(rho,phi[j]))>0);stats.centeredWitnesses++}Y.push(p)}
function B(v){return U.map((u,j)=>mul(lambda,sub(mul(rho,phi[j]),mul(two,D(u,v)))))}
let bY=Y.map(B),A=bY[0].map((_,j)=>bY.map(v=>v[j])),beta=phi.map(v=>div(mul(lambda,v),R0)),Z=[],actual=Array(m).fill(zero);
for(let i=0;i<m;i++){let T=U.map((_,j)=>i===j?mul(rho,R0):zero),w=solveR(A,T);assert(w&&w.every(x=>sgn(x)>=0)&&!cmp(sum(w),one),'simplex vertex actual convex combination');let z=Y.reduce((s,v,j)=>va(s,scale(v,w[j])),zeroVec(d));assert(B(z).every((x,j)=>!cmp(x,T[j])));Z.push(z);actual=actual.map((x,j)=>add(x,mul(beta[i],w[j])));stats.centeredCombinationChecks++}
let center=Z.reduce((s,v,i)=>va(s,scale(v,beta[i])),zeroVec(d)),centerY=Y.reduce((s,v,i)=>va(s,scale(v,actual[i])),zeroVec(d)),momentZ=sum(Z.map((v,i)=>mul(beta[i],N(v)))),momentY=sum(Y.map((v,i)=>mul(actual[i],N(v))));
assert(center.every(x=>!sgn(x))&&centerY.every(x=>!sgn(x))&&!cmp(sum(actual),one),'actual zero barycenter before and after convex replacement');assert(cmp(momentZ,mul(sub(mul(R(d),rho),one),R0))>=0&&cmp(momentY,momentZ)>=0&&cmp(momentY,sub(R0,c))>0,'concrete contradiction to original squared moment');
stats.centeredMomentBanks++;moments.push({d,c:c0,U:U.map(coord),Y:Y.map(coord),R0:ser(R0),Z:Z.map(coord),momentZ:ser(momentZ),momentY:ser(momentY),convexWeights:actual.map(ser)})
if(d<=4&&c0<=4)for(let centered of [true,false]){
let S=centered?U.concat(Y.slice(0,2)):range(4).map(i=>range(d).map(j=>j===0?R(20+d+c0):R((i*(j+1))%5-2)));
assert(new Set(S.map(keyP)).size===S.length&&S.every(v=>cmp(N(v),c)>0));
let M=S.map(v=>S.map(p=>cmp(mul(two,D(p,v)),add(N(v),c))>0?one:zero)),a=lp(M,false),b=lp(M[0].map((_,i)=>M.map(v=>v[i])),true);assert(!cmp(a.best,b.best),'independent LP primal dual exact equality');if(centered){stats.originContained++;assert(cmp(a.best,R(d,d-1))>=0,'actual origin-containing stock W>=d/(d-1)')}else{stats.openHalfspace++;assert(S.every(v=>sgn(v[0])>0)&&cmp(a.best,R(d,d-1))<0,'actual low-W separated stock')}
stats.exactLPBanks++;LPbanks.push({d,c:c0,centered,S:S.map(coord),W:ser(a.best),primal:a.w.map(ser),dual:b.w.map(ser)})
}}
for(let d=2;d<=5;d++){
let S=[[R(2),...zeroVec(d-1)],[R(1),R(1),...zeroVec(d-2)],...range(d).map(i=>range(d).map(j=>R(i===j?-2:0)))],scaleBy=R(1,64),P=S.map(v=>scale(v,scaleBy));assert(P.every(v=>cmp(N(v),one)<0),'true Poincare coordinates');
let H=P.map(v=>({t0:div(add(one,N(v)),sub(one,N(v))),p:scale(v,div(two,sub(one,N(v))))}));for(let p of H)assert(!cmp(sub(mul(p.t0,p.t0),N(p.p)),one),'actual unit Lorentz hyperboloid');
let K=0;for(let i=0;i<S.length;i++)for(let j=0;j<S.length;j++){let eu=cmp(mul(two,D(S[i],S[j])),N(S[i])),hy=cmp(D(H[i].p,H[j].p),mul(sub(H[i].t0,one),H[j].t0));assert((eu>0)===(hy>0),'actual scaled Euclidean comparison table exact including ties');let V=P.map(p=>scale(p,div(one,N(p))));assert((hy>0)===(cmp(mul(two,D(V[i],V[j])),add(N(V[j]),one))>0),'independent actual shifted inversion equation');stats.scaleComparisons++;if(!eu){stats.trueTies++;K++;assert(hy<0,'tie becomes strict hyperbolic miss')}}
assert(K>0);stats.scaleBanks++;scaleBanks.push({d,sites:S.map(coord),scale:ser(scaleBy),ties:K})}
return {stats,moments,LPbanks,scaleBanks}

})();console.log(JSON.stringify(result));
