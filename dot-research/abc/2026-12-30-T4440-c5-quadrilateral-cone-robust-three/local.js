
function directRays4(A){let seen=new Set,det3=(a,b,c,d,e,f,g,h,i)=>a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g);
 assert(A.every(r=>r.length===4),'4D normal rows');for(let [i,j,k]of C(A.length,3)){let a=A[i],b=A[j],c=A[k],r=[det3(a[1],a[2],a[3],b[1],b[2],b[3],c[1],c[2],c[3]),-det3(a[0],a[2],a[3],b[0],b[2],b[3],c[0],c[2],c[3]),det3(a[0],a[1],a[3],b[0],b[1],b[3],c[0],c[1],c[3]),-det3(a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2])];if(r.every(x=>!x))continue;let g=r.reduce(gcd,0n),w=r.map(x=>x/g);assert(dot(w,a)===0n&&dot(w,b)===0n&&dot(w,c)===0n,'direct null ray');seen.add(w.join());seen.add(w.map(x=>-x).join());}
 return seen;}
function checkRaySet(A,R){assert([...C(A.length,4)].some(J=>determinant(J.map(i=>A[i]))!==0n),'rank4 normal arrangement');let S=directRays4(A);assert(S.size===R.length&&R.every(r=>S.has(r.join())),'independent exact all ray-set match');}

function circuitRows(R){
 let n=R.length,out=[];for(let k=2;k<=5;k++)for(let J of C(n,k)){let q=null;for(let I of C(4,k-1)){let a=J.map((_,j)=>BigInt(j%2?-1:1)*determinant(J.filter((_,i)=>i!==j).map(i=>I.map(k=>R[i][k]))));if(a.some(x=>!x)||![0,1,2,3].every(k=>a.reduce((z,x,i)=>z+x*R[J[i]][k],0n)===0n))continue;if(a[0]<0n)a=a.map(x=>-x);let d=a.reduce(gcd,0n);q=a.map(x=>x/d);break;}if(q){let pos=mask(J.filter((_,i)=>q[i]>0n)),neg=mask(J.filter((_,i)=>q[i]<0n));out.push({J,q,pos,neg,M:pos|neg});}}return out;
}
function arrangementRays(A){
 let d=A[0].length,seen=new Map;
 for(let J of C(A.length,d-1)){let r=Array.from({length:d},(_,i)=>BigInt(i%2?-1:1)*determinant(J.map(j=>A[j].filter((_,k)=>k!==i))));if(r.every(x=>!x))continue;let g=r.reduce(gcd,0n);if(r.find(x=>x)<0n)g=-g;r=r.map(x=>x/g);let k=r.join();if(!seen.has(k))seen.set(k,r);}
 return [...seen.values()].flatMap(r=>[r,r.map(x=>-x)]);
}
function weakPlaneLocal(B){
 let out=[];
 for(let p of B.planes){let R=p.R.slice(0,8).map(r=>r.map(BigInt)),C0=circuitRows(R),U=arrangementRays(R),free=new Set;checkRaySet(R,U);
 for(let x of U){let s=R.map(r=>sg(dot(r,x)));for(let T of C(8,3)){let m=mask(T);if(s.every((z,i)=>z===0||Boolean(m>>i&1)===(z>0)))free.add(m);}}
 let J=[2,3,6,7],A=C0.map(c=>J.map(j=>c.q[c.J.indexOf(j)]||0n)),bases=arrangementRays(A),targets=[...C(8,3)].map(J=>{let m=mask(J);return {m,actual:mask(J.map(i=>p.lab[i])),constraints:C0.map((r,i)=>{let a=m&r.M;return a===r.pos?[i,1]:a===r.neg?[i,-1]:null;}).filter(x=>x)};}),patterns=new Map,hist={};checkRaySet(A,bases);
 for(let x of bases){let E=A.map(r=>sg(dot(r,x))),T=targets.filter(t=>free.has(t.m)||t.constraints.every(([i,s])=>s*E[i]>=0)).map(t=>t.actual),key=T.join();if(!patterns.has(key))patterns.set(key,{x:x.map(String),T,m:T.length});}
 let freeActual=targets.filter(t=>free.has(t.m)).map(t=>t.actual),a=[...patterns.values()];for(let r of a)hist[r.m]=(hist[r.m]||0)+1;
 out.push({ij:[p.i,p.j],circuits:C0.length,unweightedRays:U.length,weightedRays:bases.length,free:freeActual,patterns:a,hist});
 }return out;
}
