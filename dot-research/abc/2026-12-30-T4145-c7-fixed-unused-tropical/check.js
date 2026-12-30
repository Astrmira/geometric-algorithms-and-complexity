
const Z=-Infinity;function M(d,v=Z){return Array.from({length:d},()=>Array(d).fill(v))}
function eye(d){let a=M(d);for(let i=0;i<d;i++)a[i][i]=0;return a}
function add(A,B){return A.map((r,i)=>r.map((x,j)=>Math.max(x,B[i][j])))}
function mul(A,B){let d=A.length,R=M(d);for(let i=0;i<d;i++)for(let k=0;k<d;k++)if(A[i][k]!==Z)for(let j=0;j<d;j++)if(B[k][j]!==Z)R[i][j]=Math.max(R[i][j],A[i][k]+B[k][j]);return R}
function mv(A,v){return A.map(r=>Math.max(...r.map((x,i)=>x+v[i])))}
function row(a,v){return Math.max(...a.map((x,i)=>x+v[i]))}
function flat(A){let d=A.length,out=[];for(let j=0;j<d;j++)for(let i=0;i<d;i++)out.push(A[i][j]);return out}
function unflat(v,d,s){let A=M(d);for(let j=0;j<d;j++)for(let i=0;i<d;i++)A[i][j]=v[s+i+d*j];return A}
function block(A,B){let a=A.length,b=B.length,R=M(2*a+b*a);return R} // unused
const base={d:1,empty:[0],single:[0],C:[[0]],B:v=>[[v[0]]],D:v=>[[v[0]]],
  eval:p=>[0]};
function extend(old){
 let d=old.d,e=2*d+d*d,I=eye(d);
 function mat(v){return add(old.B(v),mul(old.C,old.D(v)).map(r=>r.map(x=>1+x)))}
 // Coefficients of the tropical-linear matrix M(v) are evaluations at unit basis vectors.
 let coeff=[];for(let k=0;k<d;k++){let v=Array(d).fill(Z);v[k]=0;coeff.push(mat(v))}
 let C=M(e);
 for(let i=0;i<d;i++)for(let j=0;j<d;j++){C[i][j]=old.C[i][j];C[d+i][j]=old.C[i][j]}
 for(let i=0;i<d;i++)C[d+i][d+i]=-1;
 for(let j=0;j<d;j++)for(let i=0;i<d;i++){let r=2*d+j*d+i;C[r][r]=0;for(let k=0;k<d;k++)C[r][k]=coeff[k][i][j]}
 function lift(A,T){
  let R=M(e);for(let i=0;i<d;i++)for(let j=0;j<d;j++)R[i][j]=A[i][j];
  for(let col=-1;col<d;col++){let off=col===-1?d:2*d+col*d;for(let i=0;i<d;i++)for(let j=0;j<d;j++)R[off+i][off+j]=T[i][j]}
  return R
 }
 function B(v){let p=v.slice(0,d),E=unflat(v,d,2*d),T=add(E,mat(p));return lift(old.B(p),T)}
 function D(v){let p=v.slice(0,d),E=unflat(v,d,2*d);return lift(old.D(p),E)}
 let empty=old.empty.concat(old.empty,flat(I)),single=old.single.concat(old.single,flat(add(I,mat(old.empty))));
 // independent evaluator: direct block recursion exploits previous-dimension matrices.
 const memo=new Map;
 function evaluate(p){
  if(p.length===0)return empty;if(p.length===1)return single;
  let key=p.join(',');if(memo.has(key))return memo.get(key);let k=p.indexOf(0),L=p.slice(0,k).map(x=>x-1),R=p.slice(k+1).map(x=>x-k-1),a=evaluate(L),b=evaluate(R);
  let av=a.slice(0,d),aq=a.slice(d,2*d),ae=unflat(a,d,2*d),bv=b.slice(0,d),bq=b.slice(d,2*d),be=unflat(b,d,2*d);
  let T=add(ae,mat(av)),newp=R.length?mv(old.B(av),bv):mv(old.C,av),
      newq=R.length?mv(T,bq):mv(old.C,av).map((z,i)=>Math.max(z,aq[i]-1)),
      newe=mul(T,be);
  let out=newp.concat(newq,flat(newe));memo.set(key,out);return out
 }
 return {d:e,empty,single,C,B,D,eval:evaluate}
}
let states=[base],rows=[null];
for(let u=1;u<=3;u++){
 let prev=states[u-1],v=extend(prev),d=prev.d,a=Array(v.d).fill(Z);
 if(u===1)a[d]=-2;
 else{
  const ar=rows[u-1];
  for(let k=0;k<d;k++){let e=Array(d).fill(Z);e[k]=0;a[d+k]=row(ar,mv(prev.D(e),prev.single))}
 }
 states.push(v);rows.push(a);
}
// Direct original survivor DP (not using any formula).
const fm=new Map();function old(p,i){let x=p[i],D=new Set(p.slice(i+1).filter(z=>z<x));return p.filter((z,j)=>j!==i&&!D.has(z)).concat(x).map(z=>z-Array.from(D).filter(v=>v<z).length)}
function F(p,u){let key=p.join(',')+';'+u;if(fm.has(key))return fm.get(key);let best=u?1+F(p.concat(p.length),u-1):0;for(let i=0;i<p.length-1;i++)best=Math.max(best,1+F(old(p,i),u));fm.set(key,best);return best}
let A=[[[]]];function perms(n){if(n===0)return[[]];if(A[n])return A[n];let a=[];for(let l=0;l<n;l++)for(let L of perms(l))for(let R of perms(n-1-l))a.push(L.map(x=>x+1).concat(0,R.map(x=>x+l+1)));return A[n]=a}
let counts=[0,0,0],transfer=0,root=0;
for(let n=0;n<=7;n++)for(let p of perms(n)){
 for(let u=1;u<=3;u++){let v=states[u].eval(p),f=2*n+3*u+row(rows[u],v);if(f!==F(p,u))throw Error(JSON.stringify({p,u,f,want:F(p,u)}));counts[u-1]++}
 if(n<=5){
  let q=[0],v=states[3],a=v.eval(p),b=v.eval(q),w=v.eval(p.concat(q.map(x=>x+n)));
  if(mv(v.D(a),b).some((z,i)=>z!==w[i]))throw Error('transfer');transfer++;
  if(p.length>=2){let k=p.indexOf(0),L=p.slice(0,k).map(x=>x-1),R=p.slice(k+1).map(x=>x-k-1),a=v.eval(L),b=v.eval(R),r=R.length?mv(v.B(a),b):mv(v.C,a);
   if(r.some((z,i)=>z!==v.eval(p)[i]))throw Error('root');root++}
 }
}
console.log(JSON.stringify({dimensions:states.map(v=>v.d),counts,transfer,root,originalStates:fm.size,match:true}));
