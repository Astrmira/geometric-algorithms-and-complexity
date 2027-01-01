// Exact two-crossed-pair-clique convex gluing, arbitrary arm lengths.
// Node.js, no dependencies. Integer homogeneous coordinates + exact determinant checks.
const A=(x,msg)=>{if(!x)throw Error(msg)},abs=x=>x<0n?-x:x,max=(a,b)=>a>b?a:b;
const C1=[1n,2n,2n,1n],C2=[2n,1n,1n,2n],core1=[1n,2n,3n,4n],core2=[1n,3n,2n,4n];
const prod=xs=>xs.reduce((a,b)=>a*b,1n);
function comb(n,k){let R=[];function go(a,S){if(S.length===k){R.push(S);return}for(let i=a;i<=n-k+S.length;i++)go(i+1,[...S,i])}go(0,[]);return R}
function det(mat){let M=mat.map(r=>r.slice()),n=M.length,sgn=1n,p=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&M[j][i]===0n)j++;if(j===n)return 0n;if(i!==j){let t=M[i];M[i]=M[j];M[j]=t;sgn=-sgn}let q=M[i][i];for(let a=i+1;a<n;a++)for(let b=i+1;b<n;b++){let t=M[a][b]*q-M[a][i]*M[i][b];A(t%p===0n,"bareiss exact");M[a][b]=t/p}for(let a=i+1;a<n;a++)M[a][i]=0n;p=q;}return sgn*M[n-1][n-1]}
function base(t,core){const U=core.map((r,i)=>{let num=6n*prod(core.filter((_,j)=>j!==i).map(x=>t-x)),den=prod(core.filter((_,j)=>j!==i).map(x=>r-x));A(num%den===0n,"lagrange denominator");return num/den}),W=6n*prod(core.map(x=>t-x));A(U.reduce((s,x)=>s+x,0n)===6n,"barycentric sum");return{U,W}}
function piece(core,C,S,r,start,matching,D){
 let labels=[0,1,2,3,...Array.from({length:2*r},(_,i)=>start+i)];
 let t=[...core,...Array.from({length:2*r},(_,i)=>BigInt(i+5))],map=new Map(labels.map((x,i)=>[x,t[i]]));
 let atoms=[...matching,...Array.from({length:r},(_,i)=>[start+2*i,start+2*i+1])],
 faces=comb(atoms.length,2).map(([i,j])=>[...atoms[i],...atoms[j]].sort((a,b)=>a-b)),
 baseNew=labels.slice(4).map((x,i)=>({label:x,...base(t[i+4],core)}));
 let F=faces.filter(T=>T[3]>=4).map(T=>{let roots=T.map(x=>map.get(x)),q=core.map(x=>prod(roots.map(r=>x-r)));for(let i=0;i<t.length;i++)if(!T.includes(labels[i]))A(prod(roots.map(r=>t[i]-r))>0n,"original cyclic strict signs");return{T,q};});
 return{core,C,S,F,baseNew,labels,faces};
}
function test(r,s,outputBank=false){
 let m=BigInt(4+2*Math.max(r,s)),D=4n*m**4n+1n,S1=[1n,D,D,1n],S2=[D,1n,1n,D];
 let X=piece(core1,C1,S1,r,4,[[0,1],[2,3]],D),Y=piece(core2,C2,S2,s,4+2*r,[[0,2],[1,3]],D),L=1n,anchorDiffChecks=0,crossSymbolic=0;
 // bound lambda > num/den, with integer numerator and positive denominator
 function bound(num,den){A(den>0n,"positive coefficient bound");if(num>=0n)L=max(L,num/den+1n);}
 for(const [P,Q]of [[X,Y],[Y,X]]){
  for(const f of P.F){
   let diff=f.q.reduce((z,q,i)=>z+q*(D/P.S[i])*(Q.C[i]-P.C[i]),0n);
   A(diff>0n,"strict anchor dominance");anchorDiffChecks++;
   for(const p of Q.baseNew){
    let a=6n*D*p.W+6n*f.q.reduce((z,q,i)=>z+q*(D/P.S[i])*Q.S[i]*p.U[i],0n);
    bound(-a,p.W*diff);crossSymbolic++;
   }
  }
  for(const p of P.baseNew){
   A(p.W>0n,"positive old height");
   let sum=p.U.reduce((z,u,i)=>z+P.S[i]*u,0n);
   bound(-sum,p.W);
   for(let i=0;i<4;i++){
    let n=6n*P.S[i]*p.U[i]-P.C[i]*sum;
    bound(24n*abs(n)-6n*sum,6n*p.W);
   }
  }
 }
 let n=4+2*r+2*s,rows=Array(n);
 for(let i=0;i<4;i++){let U=[0n,0n,0n,0n];U[i]=1n;rows[i]=[1n,...U.slice(0,3),0n]}
 for(const P of [X,Y])for(const p of P.baseNew){
  let U=p.U.map((u,i)=>6n*P.S[i]*u+L*p.W*P.C[i]),Z=U.reduce((a,b)=>a+b,0n),W=6n*p.W;
  A(Z>0n&&W>0n,"positive projective denominator");for(let i=0;i<4;i++)A(24n*abs(6n*U[i]-P.C[i]*Z)<6n*Z,"anchor closeness");
  rows[p.label]=[Z,...U.slice(0,3),W];
 }
 let marked=[[0,1,2,3],...X.F.map(f=>f.T),...Y.F.map(f=>f.T)];
 let checks=0;
 function verify(R){for(const T of marked){let d0=0n;for(let j=0;j<n;j++)if(!T.includes(j)){let d=det([...T,j].map(i=>R[i]));if(!d0)d0=d;A(d!==0n&&d*d0>0n,"actual strict convex support");checks++;}}}
 verify(rows);
 let zero=0;for(const T of comb(n,5))if(det(T.map(i=>rows[i]))===0n)zero++;
 // Rational generic perturbation with 4D moment vector at each distinct label.
 // All determinants have integer polynomial coefficients in rho; top coefficient nonzero.
 let Q=1n,R=rows;
 if(zero){
  let B=1n;for(let [i,row] of rows.entries())for(let j=0;j<5;j++){B=max(B,abs(row[j]));if(j)B=max(B,abs(row[0]*BigInt(i+1)**BigInt(j)))}
  let norm=120n*(2n*B)**5n;Q=2n*norm+1n;
  R=rows.map((row,i)=>[Q*row[0],...row.slice(1).map((a,j)=>Q*a+row[0]*BigInt(i+1)**BigInt(j+1))]);
  verify(R);for(const T of comb(n,5))A(det(T.map(i=>R[i]))!==0n,"generic perturb basis");
 }
 const report={r,s,n,marked:marked.length,D:String(D),lambda:String(L),anchorDiffChecks,crossSymbolic,supportChecks:checks,zeroBefore:zero,perturbDenominator:String(Q)};
 if(outputBank)report.rows=R.map(r=>r.map(String));return report;
}
console.log(JSON.stringify([test(1,1),test(2,2,true),test(2,3),test(3,3)],null,2));