function control(){
 let st=0x7315602;function rnd(k){st^=st<<13;st^=st>>>17;st^=st<<5;return(st>>>0)%k}const mod=(x,p)=>(x%p+p)%p;
 function choices(qs){let a=[[]];for(let q of qs)a=a.flatMap(x=>Array.from({length:q},(_,i)=>x.concat(i)));return a}
 function add(A,v,p){v=v.map(x=>mod(x,p));for(let i=0;i<v.length;i++)if(v[i]){let w=A.get(i);if(w){let c=v[i];for(let j=i;j<v.length;j++)v[j]=mod(v[j]-c*w[j],p)}else{if(v[i]===2)v=v.map(x=>mod(2*x,p));A.set(i,v);return}}}
 function kern(A,n,p){let b=[],free=[];for(let i=0;i<n;i++)if(!A.has(i)){let x=Array(n).fill(0);x[i]=1;for(let j=n-1;j>=0;j--)if(A.has(j)){let w=A.get(j);x[j]=mod(-w.reduce((s,z,k)=>s+(k>j?z*x[k]:0),0),p)}b.push(x);free.push(i)}return {b,free}}
 const dot=(x,y,p)=>mod(x.reduce((z,v,i)=>z+v*y[i],0),p),comb=(n,r)=>{let a=[];function f(i,L){if(L.length===r){a.push(L);return}for(let j=i;j<n;j++)f(j+1,L.concat(j))}f(0,[]);return a};
 function sub(A,I,J){return I.map(i=>J.map(j=>A[i][j]))}
 function mul(A,B,p){return A.map(r=>Array.from({length:B[0].length},(_,j)=>mod(r.reduce((s,z,i)=>s+z*B[i][j],0),p)))}
 function inv(A,p){let n=A.length,X=A.map((r,i)=>r.concat(Array.from({length:n},(_,j)=>Number(i===j))));for(let j=0;j<n;j++){let i=X.findIndex((r,i)=>i>=j&&r[j]);if(i<0)return null;[X[i],X[j]]=[X[j],X[i]];if(X[j][j]===2)X[j]=X[j].map(x=>mod(2*x,p));for(let i=0;i<n;i++)if(i!==j&&X[i][j]){let c=X[i][j];X[i]=X[i].map((x,k)=>mod(x-c*X[j][k],p))}}return X.map(r=>r.slice(n))}
 function matrixSum(B,c,p){return B[0].map((r,i)=>r.map((_,j)=>mod(B.reduce((s,A,k)=>s+c[k]*A[i][j],0),p)))}
 let cases=0,pivotTests=0,crossChecks=0,isotropic=0,profileChecks=0,oddCorrections=0,defects=0,results=[];
 function run(p,q,Bfull,R,name,forced){let group=[],coords=[];for(let g=0;g<q.length;g++){coords.push([]);for(let i=0;i<q[g]-1;i++){coords[g].push(group.length);group.push(g)}}let n=group.length,m=Bfull.length,Bs=Bfull.map(A=>A.map((r,i)=>r.map((z,j)=>group[i]===group[j]?0:z))),P=null,pairs=comb(n,R);
  if(forced){let A=Bs[0],I=forced[0],J=forced[1],X=inv(sub(A,I,J),p);if(!X)throw Error('forced pivot');P={A,I,J,X};}else outer:for(let c of choices(Array(m).fill(p))){if(!c.some(Boolean))continue;let A=matrixSum(Bs,c,p);for(let I of pairs)for(let J of pairs){if(I.some(i=>J.some(j=>group[i]===group[j])))continue;pivotTests++;let X=inv(sub(A,I,J),p);if(X){P={A,I,J,X};break outer}}}
  if(!P)return false;let {A,I,J,X}=P,excluded=new Set(I.concat(J).map(i=>group[i])),W=group.map((_,i)=>i).filter(i=>!excluded.has(group[i]));
  let C=Bs.map(B=>{let G=mul(mul(sub(B,W,J),X,p),sub(A,I,W),p),H=mul(mul(sub(A,W,J),X,p),sub(B,I,W),p),K=mul(mul(mul(mul(sub(A,W,J),X,p),sub(B,I,J),p),X,p),sub(A,I,W),p);return G.map((r,i)=>r.map((z,j)=>mod(z+H[i][j]-K[i][j],p)))});
  for(let k=0;k<m;k++)for(let i=0;i<W.length;i++)for(let j=0;j<W.length;j++)if(group[W[i]]!==group[W[j]]){crossChecks++;if(C[k][i][j]!==Bs[k][W[i]][W[j]])throw Error("Schur cross")}
  let remove=new Set;for(let A of C)for(let i=0;i<W.length;i++)for(let j=0;j<W.length;j++)if(A[i][j]!==A[j][i]){if(p===2)remove.add(group[W[i]])}
  if(remove.size>2*R)throw Error("defect bound");defects+=remove.size;
  let keep=W.map((_,i)=>i).filter(i=>!remove.has(group[W[i]]));W=keep.map(i=>W[i]);C=C.map(A=>keep.map(i=>keep.map(j=>p===2?A[i][j]:mod(2*(A[i][j]+A[j][i]),p))));
  if(!W.length)return false;
  let H=new Map;for(let r of sub(A,I.concat(J),W))add(H,r,p);let K=kern(H,W.length,p);
  for(let A of C)for(let u of K.b)for(let v of K.b){isotropic++;if(dot(u,A.map(r=>dot(r,v,p)),p))throw Error("U not common isotropic")}
  let remaining=[...new Set(W.map(i=>group[i]))],qq=remaining.map(g=>q[g]),local=remaining.map(g=>W.map((v,i)=>group[v]===g?i:-1).filter(i=>i>=0));
  const legal=c=>{let x=Array(W.length).fill(0);for(let g=0;g<c.length;g++)if(c[g])x[local[g][c[g]-1]]=1;return x};
  function qorig(B,x){let z=0;for(let i=0;i<W.length;i++)for(let j=i+1;j<W.length;j++)z+=B[W[i]][W[j]]*x[i]*x[j];return mod(z,p)}
  function Pval(k,x){let z=0,mat=C[k];if(p===2){let old=qorig(Bs[k],x);z=2*old;for(let i=0;i<W.length;i++){z+=mat[i][i]*x[i];for(let j=i+1;j<W.length;j++)if(group[W[i]]===group[W[j]])z+=2*mat[i][j]*x[i]*x[j]}return mod(z,4)}for(let i=0;i<W.length;i++){z+=2*mat[i][i]*x[i]*x[i];for(let j=i+1;j<W.length;j++)z+=mat[i][j]*x[i]*x[j]}return mod(z,p)}
  let size=qq.reduce((a,b)=>a*b,1),policies=size<=6561?choices(qq):Array.from({length:512},()=>qq.map(q=>rnd(q))),fiber=new Map;let M=p===2?4:3;
  for(let c of policies){let x=legal(c),key=[...H.values()].map(r=>dot(r,x,p)).join("");let cell=fiber.get(key);if(!cell){cell={x,base:C.map((_,k)=>Pval(k,x)),dir:C.map((_,k)=>K.b.map(w=>mod(Pval(k,x.map((v,i)=>mod(v+w[i],p)))-Pval(k,x),M)))};if(p===2&&cell.dir.some(a=>a.some(z=>z%2)))throw Error("nonclassical additivity");fiber.set(key,cell)}
   for(let k=0;k<m;k++){let w=x.map((v,i)=>mod(v-cell.x[i],p)),z=mod(cell.base[k]+cell.dir[k].reduce((s,a,j)=>s+a*w[K.free[j]],0),M);profileChecks++;if(z!==Pval(k,x))throw Error("fiber");
    // Verify within-group correction formula on actual legal group modes.
    let corr=0;for(let i=0;i<W.length;i++){corr+=(p===2?C[k][i][i]:2*C[k][i][i])*x[i];for(let j=i+1;j<W.length;j++)if(group[W[i]]===group[W[j]])corr+=(p===2?2:1)*C[k][i][j]*x[i]*x[j]}
    if(mod(z-corr,M)!==mod((p===2?2:1)*qorig(Bs[k],x),M))throw Error("legal correction");
   }
  }
  if(p===2)oddCorrections+=C.reduce((s,A)=>s+A.filter((r,i)=>r[i]!==0).length,0);cases++;if(name)results.push({name,p,n,R,remaining:W.length,codim:H.size,removed:excluded.size+remove.size,profiles:policies.length,fibers:fiber.size,diag:p===2?C.map(A=>A.filter((r,i)=>r[i]).length):[]});return true;
 }
 for(let g of [6,8,12]){let q=Array(g).fill(2),n=g,A=Array.from({length:n},()=>Array(n).fill(1));run(2,q,[A],1,"F2 binomial weight "+g)}
 for(let p of [2,3])for(let g of [6,8,10]){let q=Array(g).fill(3),n=2*g,u=Array.from({length:n},(_,i)=>Number(i%2===0)),v=Array.from({length:n},(_,i)=>Number(i%2===1));let B=[u.map((x,i)=>v.map((y,j)=>mod(x*y+v[i]*u[j],p)))];run(p,q,B,2,"canonical high-rank common factor "+g)}
 for(let t=0;t<40;t++){let p=t%2?2:3,g=5+rnd(3),q=Array.from({length:g},()=>2+rnd(2)),n=q.reduce((s,z)=>s+z-1,0),u=Array.from({length:n},()=>rnd(p)),vs=Array.from({length:2},()=>Array.from({length:n},()=>rnd(p))),B=vs.map(v=>u.map((x,i)=>v.map((y,j)=>mod(x*y+v[i]*u[j],p))));run(p,q,B,2,null)}
 let q=[3,3,3,2,2,2,2],n=10,A=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<2;i++){A[i][2+i]=A[2+i][i]=1;A[i][4+i]=A[4+i][i]=1}A[4][3]=A[3][4]=1;for(let i=6;i<10;i++)for(let j=i+1;j<10;j++)A[i][j]=A[j][i]=1;run(2,q,[A],3,"nonsymmetric tangent defect plus mod4 tail",[[0,1,6],[2,3,7]]);
return{cases,pivotTests,crossChecks,isotropic,profileChecks,oddCorrections,defects,results}
}if(typeof require!=="undefined")console.log(JSON.stringify(control(),null,2));