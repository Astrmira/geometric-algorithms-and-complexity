function completionAudit(seed=0xf03ca31b,tests=10){
 let st=seed>>>0;function rng(n){st^=st<<13;st^=st>>>17;st^=st<<5;return(st>>>0)%n}
 const mod=(a,p)=>(a%p+p)%p,eye=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>Number(i===j))),dot=(u,v,p)=>mod(u.reduce((s,x,i)=>s+x*v[i],0),p),mv=(A,x,p)=>A.map(r=>dot(r,x,p));
 function rref(A,p){let B=A.map(r=>r.map(x=>mod(x,p))),n=B[0]?.length??0,r=0,piv=[];for(let j=0;j<n;j++){let k=-1;for(let i=r;i<B.length;i++)if(B[i][j]){k=i;break}if(k<0)continue;[B[r],B[k]]=[B[k],B[r]];let c=B[r][j]===1?1:2;B[r]=B[r].map(x=>mod(c*x,p));for(let i=0;i<B.length;i++)if(i!==r&&B[i][j]){let v=B[i][j];B[i]=B[i].map((x,k)=>mod(x-v*B[r][k],p));}piv.push(j);r++}return {B,piv};}
 function rank(A,p){return rref(A,p).piv.length}
 function inverse(M,p){if(!M.length)return [];const n=M.length,A=M.map((r,i)=>r.concat(eye(n)[i])),X=rref(A,p);if(X.piv.slice(0,n).some((j,i)=>j!==i)||X.piv.length!==n)throw Error("singular inverse");return X.B.map(r=>r.slice(n))}
 function complete(B,groups,p){let n=B.length,I=[],J=[],used=new Set(),inv=[];function corr(i,j){if(!I.length)return 0;const v=I.map(k=>B[k][j]),x=mv(inv,v,p);return dot(J.map(k=>B[i][k]),x,p)}
 for(;;){let pick=null;outer:for(let i=0;i<n;i++)if(!used.has(groups[i]))for(let j=0;j<n;j++)if(!used.has(groups[j])&&groups[i]!==groups[j]&&mod(B[i][j]-corr(i,j),p)){pick=[i,j];break outer}if(!pick)break;I.push(pick[0]);J.push(pick[1]);used.add(groups[pick[0]]);used.add(groups[pick[1]]);inv=inverse(I.map(i=>J.map(j=>B[i][j])),p)}
 let W=Array.from({length:n},(_,i)=>i).filter(i=>!used.has(groups[i])),B1=B.map(r=>r.slice());for(let i of W)for(let j of W)B1[i][j]=corr(i,j);
 for(let i of W)for(let j of W)if(i<j&&B1[i][j]!==B1[j][i]){if(groups[i]!==groups[j])throw Error("offblock asym");if(p===2)B1[j][i]=B1[i][j];else B1[i][j]=B1[j][i]=mod(2*(B1[i][j]+B1[j][i]),p)}
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(groups[i]!==groups[j]&&B1[i][j]!==B[i][j])throw Error("offblock modified");
 const R=rank(B1,p);if(R>10*I.length)throw Error("rank bound");return {B1,r:I.length,R,delta:B1.map((a,i)=>a.map((v,j)=>mod(v-B[i][j],p)))};
 }
 function quadratic(n,p){const c=rng(p),lin=Array.from({length:n},()=>rng(p)),sd=Array.from({length:n},()=>p===3?rng(p):0),B=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++){B[i][i]=mod(2*sd[i],p);for(let j=0;j<i;j++)B[i][j]=B[j][i]=rng(p)}
 const val=x=>{let z=c;for(let i=0;i<n;i++){z+=lin[i]*x[i]+sd[i]*x[i]*x[i];for(let j=0;j<i;j++)z+=B[i][j]*x[i]*x[j]}return mod(z,p)};return {B,val};}
 function coordinates(B,p){const n=B.length,{B:rr,piv}=rref(B,p),free=Array.from({length:n},(_,i)=>i).filter(i=>!piv.includes(i)),K=free.map(j=>{let v=Array(n).fill(0);v[j]=1;for(let k=0;k<piv.length;k++)v[piv[k]]=mod(-rr[k][j],p);return v});
 let Vs=[],rows=K.slice();for(let i=0;i<n&&rows.length<n;i++){let e=eye(n)[i];if(rank(rows.concat([e]),p)>rows.length){Vs.push(e);rows.push(e)}}const map=inverse(eye(n).map((_,i)=>rows.map(r=>r[i])),p);return {K,Vs,map};}
 const digits=(x,n,p)=>Array.from({length:n},()=>{let a=x%p;x=Math.floor(x/p);return a});
 const mulphase=(a,b)=>{let c=[0n,0n,0n,0n];for(let j=0;j<4;j++)for(let k=0;k<4;k++)if(a[j]&&b[k]){let i=(j&1)+(k&1),w=(j>>1)+(k>>1),s=i===2?-1n:1n;i%=2;let v=a[j]*b[k]*s;if(w===2){c[i]-=v;c[i+2]-=v;}else c[i+2*w]+=v}return c}
 function root(i,w){let a=[0n,0n,0n,0n],s=mod(i,4)>=2?-1n:1n,j=mod(i,2);w=mod(w,3);if(w===2){a[j]=-s;a[j+2]=-s}else a[j+2*w]=s;return a}
 const plus=(a,b)=>a.map((x,i)=>x+b[i]),zero=()=>[0n,0n,0n,0n];
 function expansion(q,comp,groups,p){let n=q.B.length,m=p===2?4:3,B=comp.B1,D=comp.delta;
 function corr(x){let s=0;for(let i=0;i<n;i++){s+=(p===2?D[i][i]*x[i]:2*D[i][i]*x[i]*x[i]);for(let j=0;j<i;j++)s+=(p===2?2:1)*D[i][j]*x[i]*x[j]}return mod(s,m)}
 const P=x=>mod((p===2?2:1)*q.val(x)+corr(x),m),{K,Vs,map}=coordinates(B,p),R=Vs.length,L=p**R,P0=P(Array(n).fill(0)),shift=K.map(x=>mod(P(x)-P0,m));if(p===2&&shift.some(a=>a%2))throw Error("odd radical");
 // Explicit kernel/radical identity on basis vectors.
 for(let i=0;i<K.length;i++)if(mv(B,K[i],p).some(Boolean))throw Error("kernel");
 const lin=Array.from({length:n},(_,j)=>mod(K.reduce((v,_,i)=>v+shift[i]*map[i][j],0),m)),vectors=Array.from({length:L},(_,i)=>digits(i,R,p)),vals=vectors.map(v=>P(Array.from({length:n},(_,j)=>mod(Vs.reduce((z,w,i)=>z+w[j]*v[i],0),p))));
 let terms=[];for(let a of vectors){let c=zero();for(let i=0;i<L;i++){let z=mod(vals[i]-(p===2?2:1)*dot(a,vectors[i],p),m);c=plus(c,p===2?root(z,0):root(0,z))}if(c.every(z=>z===0n))continue;const coeff=lin.map((z,j)=>mod(z+(p===2?2:1)*a.reduce((s,t,i)=>s+t*map[K.length+i][j],0),m));terms.push({c,coeff})}
 // Exhaustively check phase Fourier expansion for ambient dimension <=8, independent of mixed legal sums.
 let ambient=0; if(n<=8){for(let i=0;i<p**n;i++){let x=digits(i,n,p),s=zero();for(let t of terms){let z=mod(t.coeff.reduce((a,v,j)=>a+v*x[j],0),m);s=plus(s,mulphase(t.c,p===2?root(z,0):root(0,z)))}let expected=(p===2?root(P(x),0):root(0,P(x))).map(v=>v*BigInt(L));if(s.some((a,i)=>a!==expected[i]))throw Error("ambient expansion mismatch");ambient++}}
 return {R,L,terms,corr,ambient};
 }
 let total={tests,policies:0,ambientChecks:0,termPairs:0,completionCases:0,maxCut2:0,maxCut3:0,largeLowRank:[],controls:[]};
 for(let t=0;t<tests;t++){
 const a=1+rng(2),b=1+(a===1?rng(2):0),n2=a+2*b,n3=n2,G2=Array.from({length:n2},(_,i)=>i<a?i:a+Math.floor((i-a)/2)),G3=G2.slice(),q2=quadratic(n2,2),q3=quadratic(n3,3),C2=complete(q2.B,G2,2),C3=complete(q3.B,G3,3),E2=expansion(q2,C2,G2,2),E3=expansion(q3,C3,G3,3);
 let local=Array.from({length:a+b},(_,g)=>Array.from({length:g<a?2:3},(_,z)=>{let x=Array(n2).fill(0),y=Array(n3).fill(0);if(g<a){x[g]=z;y[g]=z}else if(z){x[a+2*(g-a)+z-1]=1;y[a+2*(g-a)+z-1]=1}return {x,y,d2:E2.corr(x),d3:E3.corr(y)}}));
 let mix=zero();for(let u of E2.terms)for(let v of E3.terms){let z=mulphase(u.c,v.c);for(let opts of local){let s=zero();for(let o of opts){let i=mod(u.coeff.reduce((s,t,j)=>s+t*o.x[j],0)-o.d2,4),w=mod(v.coeff.reduce((s,t,j)=>s+t*o.y[j],0)-o.d3,3);s=plus(s,root(i,w))}z=mulphase(z,s)}mix=plus(mix,z);total.termPairs++}
 const X=2**a,Z=3**b;let direct=zero();for(let i=0;i<X;i++)for(let j=0;j<Z;j++){let x=digits(i,a,2),z=digits(j,b,3),y=z.flatMap(v=>[Number(v===1),Number(v===2)]);direct=plus(direct,root(2*q2.val(x.concat(y)),q3.val(x.concat(y))));total.policies++}
 let den=BigInt(E2.L)*BigInt(E3.L);if(mix.some((v,i)=>v!==direct[i]*den))throw Error("mixed exact completion mismatch");
 total.ambientChecks+=E2.ambient+E3.ambient;total.completionCases+=2;total.maxCut2=Math.max(total.maxCut2,C2.r);total.maxCut3=Math.max(total.maxCut3,C3.r);total.controls.push({a,b,cuts:[C2.r,C3.r],completed:[C2.R,C3.R],termCounts:[E2.terms.length,E3.terms.length]});
 }
 // Large low-global-cross-rank structural completion: off-group product of two low-rank factors, arbitrary local blocks.
 for(const [p,d]of [[2,64],[2,128],[3,64],[3,128]]){
 let n=2*d,G=Array.from({length:n},(_,i)=>i>>1),L=Array.from({length:n},()=>Array.from({length:3},()=>rng(p))),B=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>dot(L[i],L[j],p)));
 for(let i=0;i<n;i++)for(let j=0;j<=i;j++)if(G[i]===G[j]){let z=p===2&&i===j?0:rng(p);B[i][j]=B[j][i]=z}
 const C=complete(B,G,p);if(C.r>3)throw Error("rank3 offblock");total.largeLowRank.push({p,n,originalRank:rank(B,p),greedyCut:C.r,completionRank:C.R});
 }
 return total;
}
if(typeof require!=="undefined")console.log(JSON.stringify(completionAudit(),null,2));