
function sliceControl(P,U,all){
 let out=[],tests=0,rayTests=0,jTotal=0,vTotal=0,uTotal=0;
 for(let i=0;i<P.length;i++){let d=vsub(U[i][1],U[i][0]),h=2n*dot(P[i],d),ns=P.map(p=>dot(p,p)),R=P.map((p,j)=>({j,n:vsub(p,P[i]),h:ns[j]-ns[i]})).filter(r=>r.j!==i),V=[],K=[],facets=new Set;
 for(let I of C(R.length,2)){let a=R[I[0]],b=R[I[1]],A=cross(a.n,b.n),B=cross(b.n,d),Z=cross(d,a.n),D=dot(d,A);assert(D!==0n,'slice not parallel to triangle Voronoi edge');let x=A.map((v,j)=>Q(v*h+B[j]*a.h+Z[j]*b.h,D)),ok=true;for(let r of R){let v=cmp(sum(x.map((q,k)=>sc(q,r.n[k]))),Q(r.h));tests++;if(v>0)ok=false;if(!I.includes(R.indexOf(r)))assert(v!==0,'plane misses all macro Voronoi vertices');}if(ok){V.push({I,x});facets.add(a.j);facets.add(b.j);}}
 for(let r of R){let u=cross(d,r.n);assert(u.some(x=>x!==0n),'slice not parallel to facet');for(let s of [-1n,1n]){let x=u.map(v=>s*v),ok=true;for(let q of R){rayTests++;if(dot(q.n,x)>0n)ok=false;}if(ok)K.push(x);}}
 let unbounded=K.length>0?1:0;assert(V.length>0&&V.length===facets.size-unbounded,'Euler polygon section vertices vs facets');if(unbounded)assert(K.length===2,'two boundary recession directions counted by active facet');let trueFacet=[];for(let a=0;a<P.length;a++)if(a!==i){let m0=(1<<(2*a))|(1<<(2*a+1))|(1<<(2*i)),m1=m0|(1<<(2*i+1));m1^=1<<(2*i);if(all.pred.has(m0)&&all.pred.has(m1))trueFacet.push(a);}assert(JSON.stringify([...facets].sort((a,b)=>a-b))===JSON.stringify(trueFacet),'pair double signs match actual polygon facets');
 out.push({i,J:facets.size,V:V.length,unbounded,facets:[...facets].sort((a,b)=>a-b)});jTotal+=facets.size;vTotal+=V.length;uTotal+=unbounded;}
 return {out,tests,rayTests,jTotal,vTotal,uTotal};}
