
function fastSupportLayers(raw,ks=[2,3]){
 let P=raw.map(p=>p.map(BigInt)),n=P.length,ns=P.map(p=>dot(p,p)),S=new Map(ks.map(k=>[k,new Map])),checks=0,affine=0,positives=0,powers=0;
 for(let F of C(n,4)){let [i,j,k,l]=F,u=vsub(P[j],P[i]),v=vsub(P[k],P[i]),w=vsub(P[l],P[i]),A=cross(v,w),B=cross(w,u),Z=cross(u,v),d=dot(u,A);assert(d!==0n,'true stock affine GP');affine++;let L=A.map((a,h)=>a*(ns[j]-ns[i])+B[h]*(ns[k]-ns[i])+Z[h]*(ns[l]-ns[i])),C0=d*ns[i]-dot(L,P[i]);if(d<0n){d=-d;L=L.map(x=>-x);C0=-C0;}
 let I=0;for(let j=0;j<n;j++){let z=dot(L,P[j])+C0-d*ns[j];checks++;if(F.includes(j))assert(z===0n,'sphere contact');else assert(z!==0n,'true no fifth cospherical');if(z>0n)I|=1<<j;}
 for(let k of ks){let h=k-pc(I);if(h<0||h>4)continue;for(let J of C(4,h)){let t=I|mask(J.map(j=>F[j]));if(!S.get(k).has(t))S.get(k).set(t,{F,L,C0,d});}}
 }
 let result={affine,checks,layers:{}};for(let [k,M] of S){let pp=0,rmin=null;for(let [t,{F,L,C0,d}] of M){let A=F.map(i=>[...P[i],1n]),den=determinant(A),rhs=F.map(i=>t>>i&1?1n:-1n),q=Array.from({length:4},(_,j)=>BigInt(sg(den))*determinant(A.map((a,i)=>a.map((v,l)=>l===j?rhs[i]:v))));for(let [i,j] of F.entries())assert(dot(q,[...P[j],1n])===rhs[i]*abs(den),'strict contact perturbation');
 let m=1n+P.map(p=>abs(dot(q,[...p,1n]))).reduce((a,b)=>a>b?a:b),D=m*d,G=L.map((v,j)=>m*v+q[j]),H=m*C0+q[3],r=dot(G,G)+4n*D*H;assert(r>0n,'positive exact lifted ordinary sphere radius');for(let i=0;i<n;i++){let dist=P[i].map((p,j)=>2n*D*p-G[j]).reduce((s,a)=>s+a*a,0n),s=sg(r-dist);assert(s===(t>>i&1?1:-1),'exact integer actual sphere power after contact perturbation');powers++;pp++;}}
 result.layers[k]={T:[...M.keys()].sort((a,b)=>a-b),powers:pp,negatives:[...C(n,k)].length-M.size};}
 return result;}
