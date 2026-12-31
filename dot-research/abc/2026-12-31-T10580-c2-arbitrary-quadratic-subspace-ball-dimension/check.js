"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let maxerrs=[Z,Z,Z,Z];function errRatio(i,e,t){let q=div(abs(e),sq(t)); if(lt(maxerrs[i],q))maxerrs[i]=q;}

let counter={assertions:0,quadraticSubspaceBanks:0,noncommutingWControls:0,sourceBoundaryRankLabels:0,allStrictShatterPatterns:0,genuinePositiveDefiniteRepresentatives:0,actualOrdinarySpherePatterns:0,actualStrictSourceSigns:0,actualThinPowerIdentities:0,actualStrictSphereSigns:0,ambientDimensionChecks:0};
function ck(ok,m){counter.assertions++;if(!ok)throw Error(m);}
function qck(a,b,m){ck(eq(a,b),m);}
const abs=a=>a[0]<0n?neg(a):a,le=(a,b)=>a[0]*b[1]<=b[0]*a[1],lt=(a,b)=>a[0]*b[1]<b[0]*a[1];
function rref(A,n){A=A.map(r=>r.slice());let piv=[],r=0;for(let j=0;j<n&&r<A.length;j++){let k=r;while(k<A.length&&!A[k][j][0])k++;if(k===A.length)continue;[A[r],A[k]]=[A[k],A[r]];let t=A[r][j];A[r]=A[r].map(x=>div(x,t));for(let i=0;i<A.length;i++)if(i!==r&&A[i][j][0])A[i]=minus(A[i],scale(A[r],A[i][j]));piv.push(j);r++;}return {A,piv};}
function rank(A,n){return rref(A,n).piv.length;}
function solve(A,b){let n=A.length,R=rref(A.map((r,i)=>cat(r,[b[i]])),n);ck(R.piv.length===n,"full B rank normalized ellipsoid");return R.A.map(r=>r[n]);}
const mv=(A,x)=>A.map(r=>dot(r,x)),tr=A=>A[0].map((_,i)=>A.map(r=>r[i])),mm=(A,B)=>A.map(r=>tr(B).map(s=>dot(r,s)));
function M(m,diag,cross){let R=Array.from({length:m},()=>zeros(m));for(let [i,v] of diag)R[i][i]=F(v);for(let [i,j,v] of cross)R[i][j]=R[j][i]=F(v,2);return R;}
function stereo(t){let n=norm(t),D=add(O,n);return cat(scale(t,div(T,D)),[div(sub(O,n),D)]);}
function grid(m,vals){let out=[];function rec(a){if(a.length===m){out.push(a);return;}for(let x of vals)rec(a.concat([x]));}rec([]);return out;}
let cases=[
 [3,[]],
 [3,[M(3,[[0,1],[1,-1]],[])]],
 [3,[M(3,[[0,1],[1,-1]],[]),M(3,[],[[0,1,2],[0,2,1]])]],
 [3,[M(3,[[0,1],[1,-1]],[]),M(3,[],[[0,1,2],[0,2,1]]),M(3,[[1,-1],[2,1]],[[1,2,1]])]],
 [4,[M(4,[[0,1],[1,1],[2,-1],[3,-1]],[]),M(4,[],[[0,2,1],[1,3,-1]]),M(4,[],[[0,3,1],[1,2,1]])]]
];
for(let [m,W0] of cases){
 let k=W0.length+1,d=m+k-1,L=m+k,evalQ=p=>W0.map(Q=>dot(p,mv(Q,p))),B=p=>[O,...p,...evalQ(p)];
 for(let Q of W0)qck(Q.reduce((s,r,i)=>add(s,r[i]),Z),Z,"trace-free complement basis");
 if(W0.length>1){let comm=mm(W0[0],W0[1]),rev=mm(W0[1],W0[0]);if(comm.some((r,i)=>r.some((v,j)=>!eq(v,rev[i][j]))))counter.noncommutingWControls++;}
 let pool=[];for(let i=0;i<m;i++){pool.push(unit(m,i));pool.push(scale(unit(m,i),neg(O)));}
 pool.push(...grid(m-1,[F(-2),F(-1),Z,F(1,3),F(2,3),O,T]).map(stereo));
 let P=[];for(let p of pool)if(rank(P.concat([p]).map(B),L)>P.length){P.push(p);if(P.length===L)break;}
 ck(P.length===L,"m+k boundary labels with exact independent source evaluations");for(let p of P)qck(norm(p),O,"true allowed unit sphere boundary");counter.sourceBoundaryRankLabels+=P.length;
 // Tiny perturbation all 2^(m+k) shatter patterns. True thin ambient d=m+k-1.
 let delta=F(1,10n**8n),t=F(1,10n**7n),X=P.map(p=>cat(p,scale(evalQ(p),t)));ck(X.every(p=>p.length===d),"actual minimal ambient dimension");counter.ambientDimensionChecks++;
 let B0=P.map(B);
 for(let mask=0;mask<(1<<L);mask++){
  let signs=P.map((_,i)=>(mask>>i)&1?-1:1),q=solve(B0,signs.map(s=>sub(mul(F(s),delta),O))),
      coeff=q.slice(m+1),gradient=q.slice(1,m+1),c=q[0],H=Array.from({length:m},(_,i)=>unit(m,i));
  for(let j=0;j<W0.length;j++)for(let i=0;i<m;i++)for(let l=0;l<m;l++)H[i][l]=add(H[i][l],mul(coeff[j],W0[j][i][l]));
  for(let i=0;i<m;i++){
   let perturb=H[i].reduce((s,h,l)=>add(s,abs(sub(h,i===l?O:Z))),Z);ck(le(perturb,F(1,4)),"true positive definite by symmetric row-sum bound");
   ck(le(abs(gradient[i]),F(1,4*m)),"small source linear perturbation");
  }
  ck(lt(F(-3,2),c)&&lt(c,F(-1,2)),"genuine compact ellipsoid near unit sphere");counter.genuinePositiveDefiniteRepresentatives++;
  let ell=cat(gradient,coeff.map(v=>div(v,t))),center=scale(ell,neg(F(1,2))),r2=sub(norm(center),c);
  ck(r2[0]>0n,"genuine actual ordinary sphere radius");counter.actualOrdinarySpherePatterns++;
  for(let i=0;i<P.length;i++){
   let src=add(norm(P[i]),dot(q,B(P[i]))),phys=sub(norm(minus(X[i],center)),r2);
   qck(src,mul(F(signs[i]),delta),"all strict source shattering signs exact");counter.actualStrictSourceSigns++;
   qck(phys,add(src,mul(sq(t),norm(evalQ(P[i])))),"actual arbitrary W thin sphere identity");counter.actualThinPowerIdentities++;
   ck((phys[0]<0n)===(signs[i]<0),"actual ordinary minimal-ambient ball exact shatter sign");counter.actualStrictSphereSigns++;
  }
  counter.allStrictShatterPatterns++;
 }
 counter.quadraticSubspaceBanks++;
}
console.log(JSON.stringify(counter,null,2));
