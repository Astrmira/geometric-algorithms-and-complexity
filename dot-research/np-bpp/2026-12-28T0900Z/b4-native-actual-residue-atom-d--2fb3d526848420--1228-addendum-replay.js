// Fixed exact arithmetic algebra decomposition controls; logical residue patterns of prior actual parity gates,
// plus abstract prime-power and CRT examples (not new native stocks).
function assert(x,m){if(!x)throw Error(m)}
function mod(x,p){return (x%p+p)%p}
function ker(A,n,p){let B=A.map(r=>r.map(x=>mod(x,p))),rr=0,piv=[];for(let j=0;j<n&&rr<B.length;j++){let k=rr;while(k<B.length&&!B[k][j])k++;if(k===B.length)continue;[B[k],B[rr]]=[B[rr],B[k]];let a=1;while(mod(a*B[rr][j],p)!==1)a++;for(let z=j;z<n;z++)B[rr][z]=mod(a*B[rr][z],p);for(let i=0;i<B.length;i++)if(i!==rr&&B[i][j]){let a=B[i][j];for(let z=j;z<n;z++)B[i][z]=mod(B[i][z]-a*B[rr][z],p)}piv.push(j);rr++}
 return [...Array(n).keys()].filter(j=>!piv.includes(j)).map(j=>{let v=Array(n).fill(0);v[j]=1;piv.forEach((i,r)=>v[i]=mod(-B[r][j],p));return v});}
function classes(V,n){let d=new Map;for(let i=0;i<n;i++){let k=V.map(v=>v[i]).join(',');if(!d.has(k))d.set(k,[]);d.get(k).push(i)}return [...d.values()]}
function primeAlg(A,m,p){let R=ker(A,2*m,p),B=[];for(let r of R)for(let row of A)B.push(Array.from({length:m},(_,i)=>mod(row[2*i]*r[2*i]+row[2*i+1]*r[2*i+1],p)));
 let V=ker(B,m,p),cs=classes(V,m);return{Rrank:R.length,Algrank:V.length,classes:cs,V};}
function gate(m){let natural=[...Array(2*m).keys()],order=natural.slice(1).concat(natural[0]); // deterministic reorder, no paired adjacency
 let A=Array.from({length:3*m},(_,j)=>Array.from({length:4*m},(_,t)=>(t%2===0&&Math.floor(order[Math.floor(t/2)]/2)===Math.floor(j/3))?1:0));
 let res=primeAlg(A,2*m,2);assert(res.classes.length===m&&res.classes.every(c=>c.length===2&&Math.floor(order[c[0]]/2)===Math.floor(order[c[1]]/2)),'automatic gate pairs');
 return {m,atomOrder:order,classes:res.classes,algDimension:res.Algrank,globalResidueOrder:2**m};
}
// Z4 generators (2,0) and (1,0), in atom 0 and atom1; explicitly all raw relations and multipliers.
function p4(){let Q=4,m=2,A=[[2,0,1,0]],relations=[];
 for(let z=0;z<Q**(2*m);z++){let a=[],v=z;for(let i=0;i<2*m;i++){a.push(v%Q);v=Math.floor(v/Q)}if(A.every(r=>mod(r.reduce((s,x,j)=>s+x*a[j],0),Q)===0))relations.push(a)}
 let alg=[];for(let z=0;z<Q**m;z++){let a=[z%Q,Math.floor(z/Q)];if(relations.every(r=>A.every(row=>mod(row.reduce((s,x,j)=>s+x*r[j]*a[Math.floor(j/2)],0),Q)===0)))alg.push(a)}
 let cs=classes(alg.map(a=>a.map(x=>x%2)),m),naive=primeAlg(A.map(a=>a.map(x=>x%2)),m,2).classes;assert(cs.length===1&&naive.length===2,'actual modp image differs');
 // Each exact reduced mask lifts by power e=a*phi(4)=4.
 for(let a of alg){let b=a.map(x=>mod(x**4,Q));assert(b.every(x=>x===0||x===1)&&b[0]===b[1],'power lift');}
 return{Q,A,relationCount:relations.length,algebra:alg,reductionClasses:cs,naiveReducedKernelClasses:naive};}
function crt(){let Q=6,m=3,A=[[3,0,3,0,0,0],[0,0,0,2,2,0]],C2=primeAlg(A.map(a=>a.map(x=>x%2)),m,2).classes,C3=primeAlg(A.map(a=>a.map(x=>x%3)),m,3).classes;
 let par=[0,1,2];function f(i){while(par[i]!==i)i=par[i];return i}for(let C of [C2,C3])for(let c of C)for(let i of c)par[f(i)]=f(c[0]);let joined=classes([par.map((_,i)=>f(i))],m);assert(joined.length===1&&C2.length===2&&C3.length===2,'CRT join');
 return{Q,A,C2,C3,joined};
}
return {gates:[2,4,8].map(gate),primePower:p4(),CRT:crt()};