
function macroBankFixed(P){
 let ns=P.map(a=>dot(a,a)),faces=new Set,edges=new Set,tets=0,checks=0,T=[];
 for(let F of C(P.length,4)){let p=P[F[0]],u=vsub(P[F[1]],p),v=vsub(P[F[2]],p),w=vsub(P[F[3]],p),A=cross(v,w),B=cross(w,u),Z=cross(u,v),d=dot(u,A);assert(d!==0n,'macro four GP');let L=Array.from({length:3},(_,j)=>A[j]*(ns[F[1]]-ns[F[0]])+B[j]*(ns[F[2]]-ns[F[0]])+Z[j]*(ns[F[3]]-ns[F[0]])),k=d*ns[F[0]]-dot(L,p),out=true;for(let i=0;i<P.length;i++){let h=sg(d)*sg(d*ns[i]-dot(L,P[i])-k);checks++;if(!F.includes(i)){assert(h!==0,'macro five GP');if(h<0)out=false;}}if(out){T.push(mask(F));tets++;for(let J of C(4,3))faces.add(mask(J.map(i=>F[i])));for(let J of C(4,2))edges.add(mask(J.map(i=>F[i])));}}
 return {P,faces:[...faces].sort((a,b)=>a-b),edges:[...edges].sort((a,b)=>a-b),tets,checks,T};}
