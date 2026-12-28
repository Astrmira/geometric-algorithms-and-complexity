function completionAudit(seed=0xf03ca31b,tests=18){
 let st=seed>>>0;function rng(n){st^=st<<13;st^=st>>>17;st^=st<<5;return(st>>>0)%n}
 const mod=(a,p)=>(a%p+p)%p,eye=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>Number(i===j))),dot=(u,v,p)=>mod(u.reduce((s,x,i)=>s+x*v[i],0),p),mv=(A,x,p)=>A.map(r=>dot(r,x,p));
 function rref(A,p){let B=A.map(r=>r.map(x=>mod(x,p))),n=B[0]?.length??0,r=0,piv=[];for(let j=0;j<n;j++){let k=-1;for(let i=r;i<B.length;i++)if(B[i][j]){k=i;break}if(k<0)continue;[B[r],B[k]]=[B[k],B[r]];let c=B[r][j]===1?1:2;B[r]=B[r].map(x=>mod(c*x,p));for(let i=0;i<B.length;i++)if(i!==r&&B[i][j]){let v=B[i][j];B[i]=B[i].map((x,k)=>mod(x-v*B[r][k],p));}piv.push(j);r++}return {B,piv};}
 function rank(A,p){return rref(A,p).piv.length}
 function inverse(M,p){if(!M.length)return [];const n=M.length,A=M.map((r,i)=>r.concat(eye(n)[i])),X=rref(A,p);if(X.piv.slice(0,n).some((j,i)=>j!==i)||X.piv.length!==n)throw Error("singular inverse");return X.B.map(r=>r.slice(n))}
 function complete(B,groups,p){let n=B.length,I=[],J=[],used=new Set(),inv=[];function corr(i,j){if(!I.length)return 0;const v=I.map(k=>B[k][j]),x=mv(inv,v,p);return dot(J.map(k=>B[i][k]),x,p)}
 for(;;){let pick=null;outer:for(let i=0;i<n;i++)if(!used.has(groups[i]))for(let j=0;j<n;j++)if(!used.has(groups[j])&&groups[i]!==groups[j]&&mod(B[i][j]-corr(i,j),p)){pick=[i,j];break outer}if(!pick)break;I.push(pick[0]);J.push(pick[1]);used.add(groups[pick[0]]);used.add(groups[pick[1]]);inv=inverse(I.map(i=>J.map(j=>B[i][j])),p)}
 let W=Array.from({length:n},(_,i)=>i).filter(i=>!used.has(groups[i])),B1=B.map(r=>r.slice());for(let i of W)for(let j of W)B1[i][j]=corr(i,j);
 for(let i of W)for(let j of W)if(i<j&&B1[i][j]!==B1[j][i]){if(groups[i]!==groups[j])throw Error("offblock asym");B1[j][i]=B1[i][j]}
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(groups[i]!==groups[j]&&B1[i][j]!==B[i][j])throw Error("offblock modified");
 const R=rank(B1,p);if(R>(p===2?10:5)*I.length)throw Error("rank bound");return {B1,r:I.length,R,delta:B1.map((a,i)=>a.map((v,j)=>mod(v-B[i][j],p)))};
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
 return {mod,rank,inverse,complete,coordinates,digits,quadratic};
}
function fixedProfileAudit(seed=0x6e4b290d,tests=30){
 const A=completionAudit(seed,0),{mod,rank,complete,coordinates,digits,quadratic}=A;let st=seed^0x72da91ef;function rng(n){st^=st<<13;st^=st>>>17;st^=st<<5;return(st>>>0)%n}
 const zero=n=>Array(n).fill(0),dot=(x,y,p)=>mod(x.reduce((z,v,i)=>z+v*y[i],0),p);
 function combo(q,lambda,p){let n=q[0].B.length,B=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>mod(q.reduce((s,v,k)=>s+lambda[k]*v.B[i][j],0),p))),val=x=>mod(q.reduce((s,v,k)=>s+lambda[k]*v.val(x),0),p);return {B,val}}
 function encode(q,g,p){const C=complete(q.B,g,p),D=C.delta,{K,Vs,map}=coordinates(C.B1,p),R=Vs.length,m=p===2?4:3;
 function corr(x){let z=0;for(let i=0;i<x.length;i++){z+=(p===2?D[i][i]*x[i]:2*D[i][i]*x[i]*x[i]);for(let j=0;j<i;j++)z+=(p===2?2:1)*D[i][j]*x[i]*x[j]}return mod(z,m)}
 const phase=x=>mod((p===2?2:1)*q.val(x)+corr(x),m),P0=phase(zero(q.B.length)),shift=K.map(h=>mod(phase(h)-P0,m));
 function local(x){const u=map.map(r=>dot(r,x,p)),beta=u.slice(K.length),h=mod(K.reduce((z,_,i)=>z+shift[i]*u[i],0)-corr(x),m);return beta.concat(h)}
 function read(s){const v=Array.from({length:q.B.length},(_,j)=>mod(Vs.reduce((z,x,i)=>z+x[j]*s[i],0),p)),a=mod(phase(v)+s[R],m);if(p===2&&a%2)throw Error("bad sign parity");return p===2?a/2:a}
 return {mods:Array(R).fill(p).concat(m),local,read,cut:C.r};
 }
 function groups(a,b){return Array.from({length:a+b},(_,g)=>Array.from({length:g<a?2:3},(_,z)=>{let x=zero(a+2*b),y=zero(a+b);y[g]=z;if(g<a)x[g]=z;else if(z)x[a+2*(g-a)+z-1]=1;return {x,y}}))}
 function program(a,b,Q2,Q3,gs){let G2=Array.from({length:a+2*b},(_,i)=>i<a?i:a+Math.floor((i-a)/2)),G3=Array.from({length:a+b},(_,i)=>i),E=[];for(let [p,Q,g]of [[2,Q2,G2],[3,Q3,G3]]){let L=[];for(let i=1;i<p**Q.length&&L.length<Q.length;i++){let l=digits(i,Q.length,p);if(rank(L.concat([l]),p)>L.length){L.push(l);let e=encode(combo(Q,l,p),g,p);E.push({...e,p,l})}}}
 const mods=E.flatMap(e=>e.mods),loc=gs.map(G=>G.map(o=>E.flatMap(e=>e.local(e.p===2?o.x:o.y))));let offsets=[],n=0;for(let e of E){offsets.push(n);n+=e.mods.length}
 function read(s){return E.map((e,i)=>e.read(s.slice(offsets[i],offsets[i]+e.mods.length)))}
 function target(values2,values3){return E.map(e=>dot(e.l,e.p===2?values2:values3,e.p))}
 function dp(prefix=[]){let D=new Map([[zero(mods.length).join(""),{v:zero(mods.length),n:1n}]]);for(let i=0;i<loc.length;i++){let N=new Map(),z=i<prefix.length?[loc[i][prefix[i]]]:loc[i];for(let {v,n}of D.values())for(let w of z){let u=v.map((x,j)=>mod(x+w[j],mods[j])),key=u.join(""),old=N.get(key);if(old)old.n+=n;else N.set(key,{v:u,n})}D=N}let out=new Map();for(let {v,n}of D.values()){let key=read(v).join("");out.set(key,(out.get(key)||0n)+n)}return {out,states:D.size}}
 return {E,dp,target,loc,mods};
 }
 let r={tests,profiles:0,yes:0,no:0,rare:0,prefixWitnesses:0,prefixQueries:0,reachableSyndromes:0,maxStates:0,activeCombos:0};
 for(let t=0;t<tests;t++){let a=1+rng(3),b=1+rng(2),m2=1+rng(2),m3=1+rng(2),Q2=Array.from({length:m2},()=>quadratic(a+2*b,2)),Q3=Array.from({length:m3},()=>quadratic(a+b,3)),gs=groups(a,b),S=program(a,b,Q2,Q3,gs),D=S.dp(),direct=new Map(),witness=new Map();
 for(let i=0;i<2**a;i++)for(let j=0;j<3**b;j++){let x=digits(i,a,2),z=digits(j,b,3),y=z.flatMap(v=>[Number(v===1),Number(v===2)]),p=Q2.map(q=>q.val(x.concat(y))),q=Q3.map(q=>q.val(x.concat(z))),key=S.target(p,q).join("");direct.set(key,(direct.get(key)||0n)+1n);witness.set(key,{p,q})}
 r.activeCombos+=S.E.length;r.reachableSyndromes+=D.states;r.maxStates=Math.max(r.maxStates,D.states);
 for(let i=0;i<2**m2;i++)for(let j=0;j<3**m3;j++){let key=S.target(digits(i,m2,2),digits(j,m3,3)).join(""),w=D.out.get(key)||0n,v=direct.get(key)||0n;if(w!==v)throw Error("profile DP mismatch");r.profiles++;if(w){r.yes++;if(w===1n)r.rare++}else r.no++}
 // Obtain a concrete witness with exact conditional prefix DP.
 let [key,goal]=[...witness][rng(witness.size)],pre=[];for(let i=0;i<gs.length;i++){let found=false;for(let j=0;j<gs[i].length;j++){r.prefixQueries++;const next=S.dp(pre.concat(j));if((next.out.get(key)||0n)>0n){pre.push(j);found=true;break}}if(!found)throw Error("prefix infeasible")}
 let x=pre.slice(0,a),z=pre.slice(a),y=z.flatMap(v=>[Number(v===1),Number(v===2)]);if(Q2.some((q,i)=>q.val(x.concat(y))!==goal.p[i])||Q3.some((q,i)=>q.val(x.concat(z))!==goal.q[i]))throw Error("prefix actual mismatch");r.prefixWitnesses++;
 }
 // Independent high-cut shared-variable bilinear profile counts: 700 products, each one with prob1/4, both Q2 and Q3 on same bits.
 let C=Array(6).fill(0n);C[0]=1n;for(let i=0;i<700;i++)C=C.map((v,j)=>3n*v+C[(j+5)%6]);if(C.some(x=>x===0n))throw Error("high cut no profile");r.highCutSynthetic={pairCount:700,allSixPositive:true,minCountDigits:C.reduce((m,x)=>x<m?x:m,C[0]).toString().length};
 return r;
}
if(typeof require!=="undefined")console.log(JSON.stringify(fixedProfileAudit(),null,2));