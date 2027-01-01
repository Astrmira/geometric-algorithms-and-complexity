"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));





let assertions=0,cases=0,masks=0,vertices=0,strictChambers=0,physicalPowers=0,degeneratePatterns=0;
const ck=p=>{assertions++;if(!p)throw Error("failed")},abs=a=>a[0]<0n?neg(a):a,lt=(a,b)=>a[0]*b[1]<b[0]*a[1];
function comb(n,k){let out=[];function rec(i,a){if(a.length===k){out.push(a.slice());return}for(let j=i;j<=n-(k-a.length);j++){a.push(j);rec(j+1,a);a.pop()}}rec(0,[]);return out;}
function solve(A,B){let M=A.map((r,i)=>[...r,B[i]]),n=A.length;for(let j=0;j<n;j++){let k=j;while(k<n&&!M[k][j][0])k++;ck(k<n);[M[j],M[k]]=[M[k],M[j]];let v=M[j][j];M[j]=M[j].map(x=>div(x,v));for(let i=0;i<n;i++)if(i!==j){let t=M[i][j];M[i]=minus(M[i],scale(M[j],t));}}return M.map(r=>r[n]);}
function det(A){let M=A.map(r=>r.slice()),n=A.length,d=O;for(let j=0;j<n;j++){let k=j;while(k<n&&!M[k][j][0])k++;if(k===n)return Z;if(k!==j){[M[j],M[k]]=[M[k],M[j]];d=neg(d)}let v=M[j][j];d=mul(d,v);for(let i=j+1;i<n;i++)M[i]=minus(M[i],scale(M[j],div(M[i][j],v)));}return d;}
function inputs(P){const N=P.length,d=P[0].length,n=d+1,U=P.map(p=>[O,...p]),H=P.map(norm);return {N,d,n,U,H,P}}
const maskAt=(res)=>res.reduce((m,r,i)=>m|Number(r[0]<0n)<<i,0);
function physical(D,a){let c=a.slice(1).map(x=>div(x,T)),r2=add(norm(c),a[0]),res=D.P.map(p=>sub(norm(minus(p,c)),r2));let m=maskAt(res);if(m)ck(r2[0]>0n);for(let i=0;i<D.N;i++){ck(eq(res[i],sub(D.H[i],dot(D.U[i],a))));ck(res[i][0]!==0n);physicalPowers++;}return m}
function circuit(D){const n=D.n,N=D.N;for(const J of comb(N,n))ck(det(J.map(j=>D.U[j]))[0]>0n);return comb(N,n+1).map(J=>({J,sg:Math.sign(Number(det(J.map(j=>[...D.U[j],D.H[j]]))[0]))}));}
function allowed(mask,cs){return cs.every(({J,sg})=>{for(let i=1;i<J.length;i++)if((mask>>J[i]&1)===(mask>>J[i-1]&1))return true;return sg===(mask>>J.at(-1)&1?-1:1)})}
const curve=(t,l)=>[add(t,sq(t)),sq(t),add(pow(t,3),mul(l,pow(t,4)))];
const stocks=[{label:"odd-positive",P:Array.from({length:8},(_,i)=>curve(F(20+2*i,10000),F(1,2)))},{label:"odd-negative",P:Array.from({length:8},(_,i)=>curve(F(20+2*i,10000),F(2)))},{label:"even-mixed",P:[-9,-7,-4,-1,2,5,8,10].map(j=>Array.from({length:4},(_,i)=>pow(F(j,10),i+1)))}];
let results=[];
for(const {label,P} of stocks){
 const D=inputs(P),cs=circuit(D);ck(cs.every(c=>c.sg!==0));
 const actual=new Set();
 for(const J of comb(D.N,D.n)){
  let a=solve(J.map(j=>D.U[j]),J.map(j=>D.H[j])),res=D.U.map((u,i)=>sub(D.H[i],dot(u,a)));
  ck(J.every(j=>!res[j][0]));ck(res.every((r,i)=>J.includes(i)||r[0]!==0n));vertices++;
  for(let s=0;s<1<<D.n;s++){
   let dir=solve(J.map(j=>D.U[j]),J.map((j,i)=>F(s>>i&1?1:-1))),t=O;
   for(let i=0;i<D.N;i++)if(!J.includes(i)){
    let q=abs(dot(D.U[i],dir));
    if(q[0]){let z=div(abs(res[i]),mul(T,q));if(lt(z,t))t=z}
   }
   let sol=plus(a,scale(dir,t)),v=D.U.map((u,i)=>sub(D.H[i],dot(u,sol))),m=maskAt(v);
   for(let j=0;j<J.length;j++)ck((v[J[j]][0]<0n)===Boolean(s>>j&1));
   if(!actual.has(m)){ck(physical(D,sol)===m);actual.add(m);strictChambers++}
  }
 }
 for(let mask=0;mask<1<<D.N;mask++){ck(actual.has(mask)===allowed(mask,cs));masks++}
 results.push({label,signs:[cs.filter(c=>c.sg<0).length,cs.filter(c=>c.sg>0).length],traces:actual.size});cases++;
}
// Rational spherical stock, exact h=1, use independent affine cut interpolation for <=d changes.
let gamma=t=>{const a=t,b=sq(t),den=add(O,add(sq(a),sq(b)));return [div(mul(T,a),den),div(mul(T,b),den),div(sub(O,add(sq(a),sq(b))),den)]};
const ts=Array.from({length:8},(_,i)=>F(10+i,100)),raw=ts.map(gamma);
let orient=det(raw.slice(0,4).map(p=>[O,...p]))[0]<0n?-1:1;
function orientP(p){return [...p.slice(0,2),mul(F(orient),p[2])]}
let D=inputs(raw.map(orientP)),cs=circuit(D);ck(cs.every(c=>c.sg===0));ck(D.H.every(x=>eq(x,O)));
for(let mask=0;mask<1<<D.N;mask++){
let changes=[];for(let j=1;j<D.N;j++)if((mask>>j&1)!==(mask>>(j-1)&1))changes.push(div(add(ts[j-1],ts[j]),T));
let valid=changes.length<=D.d;ck(allowed(mask,cs)===valid);
if(valid){
// pad unused cuts strictly before all actual labels
 let cuts=[];for(let j=0;j<D.d-changes.length;j++)cuts.push(F(92+j,1000));cuts.push(...changes);
 let test=ts.at(-1),A=cuts.map(t=>[O,...orientP(gamma(t))]);A.push([O,...orientP(gamma(test))]);
 let v=solve(A,[Z,Z,Z,F(mask>>(D.N-1)&1?-1:1)]),a=minus([O,Z,Z,Z],v);
 ck(physical(D,a)===mask);degeneratePatterns++;
}
}
results.push({label:"sphere-degenerate",traces:degeneratePatterns});cases++;
process.stdout.write(JSON.stringify({assertions,cases,masks,vertices,strictChambers,physicalPowers,degeneratePatterns,results})+"\n");