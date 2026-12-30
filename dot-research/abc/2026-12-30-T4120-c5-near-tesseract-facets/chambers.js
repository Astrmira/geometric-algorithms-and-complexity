
function chamberCatalog(A){
 let d=A[0].length,m=A.length,ans=new Map;
 if(d===1){for(let s of [1n,-1n]){let x=[s],k=A.reduce((z,r,i)=>z|(r[0]*s>0n?1<<i:0),0);assert(A.every(r=>r[0]),'nonzero row d1');ans.set(k,x);}return ans}
 let rays=new Map;
 for(let J of C(m,d-1)){
 let r=Array.from({length:d},(_,i)=>(i%2?-1n:1n)*determinant(J.map(j=>A[j].filter((_,k)=>k!==i))));if(r.every(x=>!x))continue;
 let g=r.reduce(gcd,0n);r=r.map(x=>x/g);let key=r.join();if(r.find(x=>x)<0n){r=r.map(x=>-x);key=r.join()}rays.set(key,r);
 }
 for(let rr of rays.values())for(let s of [1n,-1n]){
 let v=rr.map(x=>x*s),y=A.map(r=>dot(r,v)),Z=y.map((x,i)=>x?null:i).filter(i=>i!==null),N=y.reduce((z,x,i)=>z|(x>0n?1<<i:0),0);
 let I=null;for(let i=0;i<d;i++){let J=Array.from({length:d},(_,j)=>j).filter(j=>j!==i);if([...C(Z.length,d-1)].some(K=>determinant(K.map(k=>J.map(j=>A[Z[k]][j])))!==0n)){I=J;break}}
 assert(I,'zero row rank d-1');
 let rec=chamberCatalog(Z.map(i=>I.map(j=>A[i][j])));
 for(let [M,w] of rec){let key=N;for(let k=0;k<Z.length;k++)if(M>>k&1)key|=1<<Z[k];if(ans.has(key))continue;
 let u=Array(d).fill(0n);I.forEach((i,k)=>u[i]=w[k]);let b=A.map(r=>dot(r,u)),K=1n;for(let i=0;i<m;i++)if(y[i]){let t=b[i]<0n?-b[i]:b[i],t1=y[i]<0n?-y[i]:y[i];let z=t/t1+1n;if(z>K)K=z;}
 let x=v.map((t,i)=>K*t+u[i]);assert(A.every((r,i)=>dot(r,x)!==0n&&(dot(r,x)>0n)==(!!(key>>i&1))),'chamber witness');ans.set(key,x);
 }
 }
 return ans;
}
function weightedCubeChambers(B){
 let J=[3,5,6,7],A=B.rows.map(r=>J.map(j=>BigInt(r.q[r.J.indexOf(j)]||0)));
 let chambers=chamberCatalog(A),rows=[];for(let [s,x] of chambers){let tr=B.traces.filter(t=>t.constraints.every(([i,z])=>Boolean(s>>i&1)===(z>0))).map(t=>t.m);rows.push({s,H:x.map(String),tr});}
 return {A:A.map(r=>r.map(String)),rows:rows.sort((a,b)=>a.s-b.s)};
}
