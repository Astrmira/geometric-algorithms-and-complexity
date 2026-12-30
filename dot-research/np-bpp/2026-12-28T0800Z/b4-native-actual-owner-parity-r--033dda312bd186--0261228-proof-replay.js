// Exact finite Euler module controls for ill-scaled owner transport.
// Rational symmetric projector descriptors use common denominator (den^2+1) etc.
function assert(x,m){if(!x)throw Error(m)}
function rank(A,p){let B=A.map(r=>r.map(x=>(x%p+p)%p)),r=0,d=B[0].length,M=x=>(x%p+p)%p;for(let j=0;j<d&&r<B.length;j++){let k=r;while(k<B.length&&!B[k][j])k++;if(k===B.length)continue;[B[r],B[k]]=[B[k],B[r]];let a=1;while(M(a*B[r][j])!==1)a++;for(let q=j;q<d;q++)B[r][q]=M(a*B[r][q]);for(let i=r+1;i<B.length;i++)if(B[i][j]){let a=B[i][j];for(let q=j;q<d;q++)B[i][q]=M(B[i][q]-a*B[r][q])}r++}return r}
function make(m,offsets,den){const l=offsets.length,w=3*l,N=m*w,D=m+1,arcs=Array.from({length:m*l},(_,i)=>({from:Math.floor(i/l),to:(Math.floor(i/l)+offsets[i%l]+m)%m,id:i})),out=Array.from({length:m},(_,i)=>arcs.filter(a=>a.from===i).map(a=>a.id));
 let stack=[{vertex:0,edge:-1}],circuit=[],used=0;while(stack.length){let top=stack.at(-1);if(out[top.vertex].length){let a=arcs[out[top.vertex].pop()];stack.push({vertex:a.to,edge:a.id});used++}else{let q=stack.pop();if(q.edge>=0)circuit.push(q.edge);}}circuit.reverse();assert(used===m*l&&circuit.length===m*l,'Euler');
 let f=Array(m*l);for(let j=0;j<circuit.length;j++){let a=circuit[j],b=circuit[(j+1)%circuit.length];assert(arcs[a].to===arcs[b].from&&a!==b,'proper successor');f[a]=b}
 const R=[],V=[];for(let s=0;s<m*l;s++){let i=Math.floor(s/l),j=s%l,A=3*s,B=A+1,C=A+2;R.push([A,B,C],[A,3*(i*l+(j+1)%l)+1,C],[3*f[s],B,C]);for(let t=0;t<3;t++){let v=Array(D).fill(0);if(t===0)v[0]=1;else if(t===1)v[i+1]=den;else{v[0]=-1;v[i+1]=-den}V.push(v);}}
 let inc=Array.from({length:N},()=>[]),A=Array.from({length:N},()=>Array(N).fill(0)),S=new Set();
 for(let q=0;q<N;q++){let row=R[q];assert(new Set(row).size===3,'proper');let key=row.slice().sort((a,b)=>a-b).join(',');assert(!S.has(key),'distinct');S.add(key);for(let i of row){inc[i].push(q);A[q][i]=1;}for(let j=0;j<D;j++)assert(row.reduce((s,i)=>s+V[i][j],0)===0,'sum');}
 assert(inc.every(r=>r.length===3),'cubic');let ranks=[2,101].map(p=>rank(A,p));assert(ranks.every(r=>r===N-D),'exact rank');
 const rowEdges=[];for(let rs of inc)for(let a=0;a<3;a++)for(let b=a+1;b<3;b++)rowEdges.push([rs[a],rs[b]]);
 let deg=Array(N).fill(0),adj=Array.from({length:N},()=>[]);for(let [a,b] of rowEdges){deg[a]++;deg[b]++;adj[a].push(b);adj[b].push(a)}assert(deg.every(x=>x===6),'6regular');
 let visited=new Set([0]),q=[0];while(q.length){let a=q.shift();for(let b of adj[a])if(!visited.has(b)){visited.add(b);q.push(b)}}assert(visited.size===N,'connected');
 // Normalize raw projector exactly via common denominator Q=1+den^2 (A,B axes integral).
 const Q=BigInt(1+den*den),P=V.map((v,i)=>{let n=v.reduce((s,x)=>s+x*x,0),flat=[];for(let a of v)for(let b of v)flat.push(BigInt(a*b)*Q/BigInt(n));return flat;});
 const M=R.map(row=>P[row[0]].map((x,j)=>x+P[row[1]][j]+P[row[2]][j]));
 assert(M.every(p=>p.reduce((s,x,j)=>s+(j%(D+1)===0?x:0n),0n)===3n*Q),'trace');
 const meanNumer=M[0].map((_,j)=>M.reduce((s,p)=>s+p[j],0n)),NN=BigInt(N);
 let varianceNumer=0n;for(let p of M)for(let j=0;j<p.length;j++)varianceNumer+=(NN*p[j]-meanNumer[j])**2n;
 let edgeNumer=0n;for(let [a,b] of rowEdges)for(let j=0;j<M[a].length;j++)edgeNumer+=(M[a][j]-M[b][j])**2n;
 // Every actual row span is e0 plus local e_i. Tail for normalized B and C outside-plane exact.
 const leakNumer=[];for(let r=0;r<N;r++){let module=Math.floor(r/w),s=0n;for(let i=0;i<N;i++)for(let j=0;j<D;j++)if(j!==0&&j!==module+1)s+=P[i][j*(D+1)];leakNumer.push(s)}
 let best=leakNumer.reduce((a,b)=>a<b?a:b);
 assert(best===BigInt((m-1)*l)*(Q+BigInt(den*den)),'actual tail');
 return {m,l,N,D,den,ranks,arcs,perm:f,rowEdges:rowEdges.length,variance:varianceNumer+'/'+(NN*NN*Q*Q),edgeEnergy:edgeNumer+'/'+(Q*Q),actualRowPlaneLeak:best+'/'+Q,anyPlaneLeakLower:l*(m-2),pairMismatchUpper:4*m*l+'/'+den,ratioSquared:1+den*den,exactAWord:R.every(row=>row.filter(i=>i%3===0).length===1)};
}
return [make(3,[1,2],8),make(5,[1,2],64)];