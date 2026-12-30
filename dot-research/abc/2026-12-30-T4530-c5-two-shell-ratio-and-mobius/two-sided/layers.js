function twoLayerData(uv){
 let P=uv.map(([x,y,d])=>{x=BigInt(x);y=BigInt(y);d=BigInt(d);return [2n*x*d,2n*y*d,x*x+y*y-d*d,x*x+y*y+d*d];});
 assert(P.every(p=>dot(p.slice(0,3),p.slice(0,3))===p[3]*p[3]),'rational unit sphere');let N=P.map((p,i)=>P.map((q,j)=>p.slice(0,3).map((x,k)=>x*q[3]-q[k]*p[3])));return {P,N};
}
function dirCone(rows){let covered=0,all=(1<<rows.length)-1;for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){let x=cross(rows[i],rows[j]);if(!x.some(z=>z!==0n))continue;let pos=0,neg=0;for(let k=0;k<rows.length;k++){let z=dot(rows[k],x);if(z>0n)pos|=1<<k;else if(z<0n)neg|=1<<k;if(pos&&neg)break;}
 if(!neg)covered|=pos;if(!pos)covered|=neg;if(covered===all)return true;
 }return false;}
function targetRows(L,K){let M=mask(K);return K.flatMap(i=>L.N[i].filter((_,j)=>!(M>>j&1)));}
function layerSphereBank(uv){
 let D=twoLayerData(uv),E=[],T=[],F=[],indep=[];for(let K of C(8,2))if(dirCone(targetRows(D,K)))E.push(mask(K));for(let K of C(8,3))if(dirCone(targetRows(D,K)))T.push(mask(K));let e=new Set(E);for(let K of C(8,3))if([...C(3,2)].every(J=>!e.has(mask(J.map(i=>K[i])))))indep.push(mask(K));
 assert([...C(8,4)].every(J=>determinant(J.map(i=>D.P[i]))!==0n),'4 distinct affine lifted sphere GP');for(let K of C(8,3)){let S=Array.from({length:8},(_,i)=>i).filter(i=>!K.includes(i)).map(i=>sg(determinant(K.concat(i).map(j=>D.P[j]))));if(S.every(x=>x===S[0]))F.push(mask(K));}
 let e2=new Set;for(let f of F){let K=Array.from({length:8},(_,i)=>i).filter(i=>f>>i&1);for(let J of C(3,2))e2.add(mask(J.map(i=>K[i])));}
 assert(E.length===e2.size&&E.every(e=>e2.has(e)),'directions vs convex hull edge exact');return {...D,E,T,F,indep};
}
function twoLayerRelax(A,B){let T=new Set(A.T.concat(B.T.map(m=>m<<8))),pair=[],J=Array.from({length:8},(_,i)=>i),K1=J.map(i=>targetRows(A,[i])),K2=J.map(i=>targetRows(B,[i]));
 for(let i of J)for(let j of J)if(dirCone(K1[i].concat(K2[j])))pair.push(1<<i|1<<(8+j));
 for(let e of A.E){let R=targetRows(A,J.filter(i=>e>>i&1));for(let i of J)if(dirCone(R.concat(K2[i])))T.add(e|1<<(8+i));}
 for(let e of B.E){let R=targetRows(B,J.filter(i=>e>>i&1));for(let i of J)if(dirCone(R.concat(K1[i])))T.add(e<<8|1<<i);}
 let safe=[];for(let Q of C(16,5))if([...C(5,3)].every(K=>!T.has(mask(K.map(i=>Q[i])))))safe.push(mask(Q));return {T:[...T].sort((a,b)=>a-b),safe,pair,A:{E:A.E,T:A.T,F:A.F,indep:A.indep},B:{E:B.E,T:B.T,F:B.F,indep:B.indep}};}