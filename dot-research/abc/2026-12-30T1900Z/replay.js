// Exact integer controls of one-short neighborly sublevels. Node-compatible.
function C(n,k){if(k<0||k>n)return 0;let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a}
function* comb(n,k,st=0,a=[]){if(!k){yield a;return}for(let i=st;i<=n-k;i++)yield*comb(n,k-1,i+1,[...a,i])}
function mask(a){let m=0;for(const i of a)m|=1<<i;return m}
function bits(x){let a=[];while(x){let b=x&-x;a.push(31-Math.clz32(b));x^=b}return a}
function pc(x){let a=0;while(x){x&=x-1;a++}return a}
function det(M){let N=M.map(r=>r.map(BigInt)),n=N.length,sg=1n,d=1n;if(!n)return 1n;for(let k=0;k<n-1;k++){let j=k;while(j<n&&!N[j][k])j++;if(j===n)return 0n;if(j!==k){[N[k],N[j]]=[N[j],N[k]];sg=-sg}for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)N[i][j]=(N[i][j]*N[k][k]-N[i][k]*N[k][j])/d;d=N[k][k];for(let i=k+1;i<n;i++)N[i][k]=0n}return sg*N[n-1][n-1]}

function robustTarget(P0,flips,support){
let P=P0.map(p=>p.map(BigInt)),n=P.length,U=P.map(p=>[1n,...p]),V=U.map((r,i)=>[...r,P[i].reduce((s,x)=>s+x*x,0n)]),flip=new Set(flips.map(mask)),abs=x=>x<0n?-x:x,gauge=[2,6,10,15],labels=new Set(support.flat()),free=bits([...labels].reduce((s,i)=>s|(1<<i),0)).filter(i=>!gauge.includes(i));
function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function l1(a){return a.reduce((s,x)=>s+abs(x),0n)}
function err(A){let p=A.map(i=>P[i]),d=p.slice(1).map(v=>v.map((x,j)=>x-p[0][j]));let c1=2n*(l1(cross(d[0],d[1]))+l1(cross(d[0],d[2]))+l1(cross(d[1],d[2]))),c2=8n*d.reduce((s,x)=>s+l1(x),0n);return [c1,c2,48n]}
let cols=[],errors=[],sSigns=[];
for(let K of support){let z=mask(K),sg=(det(K.map(i=>V[i]))>0n?1n:-1n)*(flip.has(z)?-1n:1n),a=Array(n).fill(0n),b=Array.from({length:n},()=>[0n,0n,0n]);for(let j=0;j<5;j++){let T=K.filter((_,i)=>i!==j);a[K[j]]=sg*(j%2?-1n:1n)*det(T.map(i=>U[i]));b[K[j]]=err(T)}cols.push(a);errors.push(b);sSigns.push(Number(sg))}
let A=free.map(i=>cols.map(a=>a[i])),m=cols.length,d=A.length;if(d!==11||m!==12)throw Error('rank shape');let coef=Array.from({length:m},(_,j)=>det(A.map(r=>r.filter((_,i)=>i!==j)))*(j%2?-1n:1n));if(coef[0]<0n)coef=coef.map(x=>-x);if(coef.some(x=>x<=0n))throw Error('nonpositive cofactor');let zero=Array.from({length:n},(_,i)=>cols.reduce((s,a,j)=>s+a[i]*coef[j],0n));if(zero.some(x=>x))throw Error('Farkas zero');
let bounds=[],invChecks=0;
for(let j=0;j<m;j++){let B=A.map(r=>r.filter((_,i)=>i!==j)),d0=abs(det(B)),E=free.map(i=>{let v=[0n,0n,0n];for(let k=0;k<m;k++)if(k!==j)for(let q=0;q<3;q++)v[q]+=errors[k][i][q];return v});
for(let i=0;i<d;i++){let p=[0n,0n,0n];for(let l=0;l<d;l++){let a=abs(det(B.filter((_,r)=>r!==l).map(r=>r.filter((_,k)=>k!==i))));for(let q=0;q<3;q++)p[q]+=a*E[l][q];invChecks++}bounds.push({j,i,d:d0,p})}}
bounds.push({j:-1,i:-1,d:abs(det(gauge.map(i=>U[i]))),p:err(gauge)});
function check(r,D=1n){let worst=null;for(let b of bounds){let [a1,a2,a3]=b.p,L=a1*r*D*D+a2*r*r*D+a3*r*r*r,R=b.d*D*D*D;if(L>=R)return {ok:false,fail:[b.j,b.i]};if(!worst||L*worst[1]>worst[0]*R)worst=[L,R,b.j,b.i]}return {ok:true,worst}}
let D=1000000n,lo=0n,hi=1n;while(check(hi,D).ok)hi*=2n;while(hi-lo>1n){let r=(lo+hi)/2n;if(check(r,D).ok)lo=r;else hi=r}
let M=P.reduce((m,p)=>p.reduce((s,x)=>abs(x)>s?abs(x):s,m),1n),C=check(lo,D);return {gauge,free,coeff:coef.map(String),zero:zero.map(String),support,sSigns,rank:d,invChecks,bounds:bounds.map(b=>({j:b.j,i:b.i,d:String(b.d),p:b.p.map(String)})),radius:{num:String(lo),den:String(D),normalized:Number(lo)/Number(D)/Number(M),nextFail:check(hi,D).fail,worst:C.worst.map(String),baseScale:String(M)}}
}

function structuredRobust(P0,flips,support){
let P=P0.map(p=>p.map(BigInt)),n=P.length,U=P.map(p=>[1n,...p]),V=U.map((r,i)=>[...r,P[i].reduce((s,x)=>s+x*x,0n)]),flip=new Set(flips.map(mask)),abs=x=>x<0n?-x:x,gauge=[2,6,10,15],labels=new Set(support.flat()),free=bits([...labels].reduce((s,i)=>s|(1<<i),0)).filter(i=>!gauge.includes(i)),par=[[0,1,2,1],[0,2,1,-1],[1,0,2,-1],[1,2,0,1],[2,0,1,1],[2,1,0,-1]],cache=new Map,polyTerms=0;
function add(M,key,a){if(!a)return;let x=(M.get(key)||0n)+a;if(x)M.set(key,x);else M.delete(key)}
function affinePoly(A){let key=mask(A);if(cache.has(key))return cache.get(key);let rows=A.slice(1),base=A[0],M=new Map;
for(let [x,y,z,sg] of par){let cols=[x,y,z],E=rows.map((i,j)=>[[[],P[i][cols[j]]-P[base][cols[j]]],[[3*i+cols[j]],1n],[[3*base+cols[j]],-1n]]);for(let a of E[0])for(let b of E[1])for(let c of E[2]){let J=[...a[0],...b[0],...c[0]].sort((u,v)=>u-v);add(M,J.join(','),BigInt(sg)*a[1]*b[1]*c[1]);}}
let expected=det(A.map(i=>U[i]));if(M.get('')!==expected)throw Error('polynomial constant');M.delete('');polyTerms+=M.size;cache.set(key,M);return M}
let cols=[],poly=[];
for(let K of support){let z=mask(K),sg=(det(K.map(i=>V[i]))>0n?1n:-1n)*(flip.has(z)?-1n:1n),a=Array(n).fill(0n),b=Array.from({length:n},()=>new Map);for(let j=0;j<5;j++){let T=K.filter((_,i)=>i!==j),s=sg*(j%2?-1n:1n);a[K[j]]=s*det(T.map(i=>U[i]));b[K[j]]=new Map([...affinePoly(T)].map(([key,value])=>[key,s*value]))}cols.push(a);poly.push(b)}
let A=free.map(i=>cols.map(a=>a[i])),m=cols.length,d=A.length,coef=Array.from({length:m},(_,j)=>det(A.map(r=>r.filter((_,i)=>i!==j)))*(j%2?-1n:1n));if(coef[0]<0n)coef=coef.map(x=>-x);if(coef.some(x=>x<=0n))throw Error('cofactor');
let bounds=[],mult=0;
for(let j=0;j<m;j++){let ids=Array.from({length:m},(_,k)=>k).filter(k=>k!==j),B=A.map(r=>r.filter((_,i)=>i!==j)),d0=abs(det(B));
for(let i=0;i<d;i++){let adj=Array.from({length:d},(_,l)=>det(B.filter((_,r)=>r!==l).map(r=>r.filter((_,k)=>k!==i)))*((i+l)%2?-1n:1n)),p=[0n,0n,0n];
for(let k=0;k<d;k++){let M=new Map;for(let l=0;l<d;l++)if(adj[l])for(let [key,v] of poly[ids[k]][free[l]]){add(M,key,adj[l]*v);mult++}for(let [key,v] of M){let degree=key.split(',').length;p[degree-1]+=abs(v)}}bounds.push({j,i,d:d0,p})}}
let p=[0n,0n,0n];for(let [key,v] of affinePoly(gauge))p[key.split(',').length-1]+=abs(v);bounds.push({j:-1,i:-1,d:abs(det(gauge.map(i=>U[i]))),p});
function check(r,D=1n){let worst=null;for(let b of bounds){let [a1,a2,a3]=b.p,L=a1*r*D*D+a2*r*r*D+a3*r*r*r,R=b.d*D*D*D;if(L>=R)return {ok:false,fail:[b.j,b.i]};if(!worst||L*worst[1]>worst[0]*R)worst=[L,R,b.j,b.i]}return {ok:true,worst}}
let D=1000000n,lo=0n,hi=1n;while(check(hi,D).ok)hi*=2n;while(hi-lo>1n){let r=(lo+hi)/2n;if(check(r,D).ok)lo=r;else hi=r}
let M=P.reduce((m,p)=>p.reduce((s,x)=>abs(x)>s?abs(x):s,m),1n),C=check(lo,D);return {polyTerms,affinePolynomials:cache.size,mult,bounds:bounds.map(b=>({j:b.j,i:b.i,d:String(b.d),p:b.p.map(String)})),radius:{num:String(lo),den:String(D),normalized:Number(lo)/Number(D)/Number(M),nextFail:check(hi,D).fail,worst:C.worst.map(String),baseScale:String(M)}}
}

function physicalRequired(P){
P=P.map(p=>p.map(BigInt));let n=16,U=P.map(p=>[1n,...p]),nrm=P.map(p=>p.reduce((s,x)=>s+x*x,0n)),V=U.map((p,i)=>[...p,nrm[i]]),T=[...comb(n,4)],F=[...comb(n,5)].map(mask),full=(1<<n)-1,contact=new Map,traces=new Map,stats={affine4:0,lifted5:0,contactZero:0,powerSigns:0,strictWitnesses:0,strictMembership:0,contactExpansions:0};
let M4=new Map,M5=new Map;for(let A of T){let d=det(A.map(i=>U[i]));if(!d)throw Error('affine degeneracy');M4.set(mask(A),d>0n?1:-1);stats.affine4++}
for(let A of comb(n,5)){let d=det(A.map(i=>V[i]));if(!d)throw Error('cospherical degeneracy');M5.set(mask(A),d>0n?1:-1);stats.lifted5++}
function solve(A,rhs){let M=A.map(i=>U[i]),d=det(M),u=Array.from({length:4},(_,j)=>det(M.map((r,i)=>r.map((x,k)=>k===j?rhs[i]:x))));return {d,u}}
function dot(a,b){return a.reduce((s,x,j)=>s+x*b[j],0n)}const abs=x=>x<0n?-x:x;
for(let A of T){let t=mask(A),{d,u}=solve(A,A.map(i=>-nrm[i])),sg=d>0n?1n:-1n,q=U.map((r,i)=>sg*(d*nrm[i]+dot(u,r))),I=0;
for(let i=0;i<n;i++){if(t&(1<<i)){if(q[i])throw Error('contact residual');stats.contactZero++}else{let ell=A.filter(j=>j<i).length,pred=M5.get(t|(1<<i))*M4.get(t)*(ell%2?-1:1);if(!q[i]||(q[i]>0n?1:-1)!==pred)throw Error('physical power sign');stats.powerSigns++;if(q[i]<0n)I|=1<<i}}
contact.set(t,I);let k=pc(I);if(k>3)continue;
for(let J of comb(4,3-k)){stats.contactExpansions++;let S=I|mask(J.map(j=>A[j]));if(traces.has(S))continue;
let rhs=A.map(i=>S&(1<<i)?-1n:1n),w=solve(A,rhs);if(w.d!==d)throw Error('witness denominator');let h=U.map(r=>sg*dot(w.u,r)),scale=1n;
for(let i=0;i<n;i++)if(q[i]){let a=abs(h[i])/abs(q[i])+1n;if(a>scale)scale=a}
for(let i=0;i<n;i++){let a=scale*q[i]+h[i];if(!a||(a<0n)!==Boolean(S&(1<<i)))throw Error('strict witness');stats.strictMembership++}stats.strictWitnesses++;traces.set(S,{T:A,I,scale:String(scale)})}}
let safe=F.filter(z=>{let Q=bits(z);return [...comb(5,3)].every(S=>!traces.has(mask(S.map(i=>Q[i]))))}),targets=new Set,needed=new Map;
for(let z of safe){let Q=bits(z);for(let S of comb(5,3))targets.add(mask(S.map(j=>Q[j])))}
for(let S of targets)for(let [t,I] of contact){let x=I^(S&~t),y=(full^t)^x;
for(let q=0;q<2;q++){let z=q?y:x,k=pc(z)+q;if(k>3)continue;if(!k)throw Error('origin trace');let M=bits(z).map(i=>t|(1<<i));if(q)M.push(t|(1<<16));M.sort((a,b)=>a-b);let key=M.join(',');if(!needed.has(key))needed.set(key,M)}}
let req=[...needed.values()],hist={};for(let A of req)hist[A.length]=(hist[A.length]||0)+1;
return {stats,safe,targets:[...targets],traces:[...traces],required:req,hist}
}

function metricCert(P,F,S){P=P.map(v=>v.map(BigInt));let U=P.map(p=>[1n,...p]),V=U.map((r,i)=>[...r,P[i].reduce((s,x)=>s+x*x,0n)]),flip=new Set(F.map(mask)),mon=P.map(([x,y,z])=>[x*x,y*y,z*z,2n*x*y,2n*x*z,2n*y*z]),rows=S.map(K=>{let s=(det(K.map(i=>V[i]))>0n?1n:-1n)*(flip.has(mask(K))?-1n:1n),l=K.map((i,j)=>det(K.filter(k=>k!==i).map(k=>U[k]))*(j%2?-1n:1n));return Array.from({length:6},(_,j)=>s*l.reduce((a,b,i)=>a+b*mon[K[i]][j],0n))}),A=Array.from({length:6},(_,i)=>rows.map(r=>r[i])),coef=rows.map((_,j)=>det(A.map(r=>r.filter((_,k)=>j!==k)))*(j%2?-1n:1n));if(coef[0]<0n)coef=coef.map(x=>-x);let zero=A.map(r=>r.reduce((s,x,i)=>s+x*coef[i],0n));if(coef.some(x=>x<=0n)||zero.some(x=>x))throw Error('metric Farkas');return {support:S,rows:rows.map(r=>r.map(String)),coef:coef.map(String),zero:zero.map(String),rank:6}}
function partialCheck(P,Q,F,which){P=P.map(p=>p.map(BigInt));Q=Q.map(p=>p.map(BigInt));let U=P.map(p=>[1n,...p]),V=U.map((r,i)=>[...r,P[i].reduce((s,x)=>s+x*x,0n)]),A=Q.map(p=>[1n,...p]),B=A.map((r,i)=>[...r,Q[i].reduce((s,x)=>s+x*x,0n)]),flip=new Set(which.map(i=>mask(F[i])));
for(let K of comb(16,4)){let a=det(K.map(i=>U[i])),b=det(K.map(i=>A[i]));if(!a||!b||(a>0n)!==(b>0n))throw Error('partial affine')}
for(let K of comb(16,5)){let a=det(K.map(i=>V[i])),b=det(K.map(i=>B[i]));if(!a||!b||((a>0n)===(b>0n))===flip.has(mask(K)))throw Error('partial lift')}
let C=physicalRequired(Q.map(p=>p.map(String)));if(C.traces.length!==209||C.safe.length!==13||!C.safe.includes(35075)||C.safe.includes(8788))throw Error('partial trace');return {which,triples:C.traces.length,safe:C.safe,stats:C.stats}
}

const I=JSON.parse(require('fs').readFileSync(process.argv[2]||'input.json','utf8')),metric=metricCert(I.P,I.target,I.metricSupport),weighted=robustTarget(I.P,I.target,I.weightedSupport),structured=structuredRobust(I.P,I.target,I.weightedSupport),partial=partialCheck(I.P,I.partial.P,I.target,I.partial.which);
if(weighted.radius.num!=='5182665'||structured.radius.num!=='34590480'||structured.affinePolynomials!==59)throw Error('robustness counts');console.log(JSON.stringify({metric,weighted,structured,partial},null,2));
