// Exact analytic semantic owner-policy law control; not arbitrary raw auxiliary counts.
// Fixed t=4,7,10, and full exposed truth enumeration for t=4.
const st=[[0,0],[0,1],[1,0],[1,1]];
const M=st.map(([L,a])=>st.map(([b,R])=>{
  const l=L^a,r=R^b;
  return BigInt(a===b?2*(1+l)*(1+r):4+3*l+3*r+2*l*r);
}));
const mul=v=>st.map((_,j)=>v.reduce((s,x,i)=>s+x*M[i][j],0n));
const out=[];
for(const t of [4,7,10]){
  let v=[0n,0n,1n,1n],u=[0n,0n,1n,0n];
  for(let j=0;j<t;j++){v=mul(v);u=mul(u);}
  out.push({t,Z:String(v[0]+v[2]),goalFalse:String(u[0]),n:638*t+193,m:(638*t+193)*5/3});
}
let bruteZ=0n,bruteFalse=0n,countPos=0;
const t=4;
for(let w=0;w<(1<<(3*t));w++){
  const a=Array.from({length:t},(_,i)=>(w>>(3*i))&1),
        b=Array.from({length:t},(_,i)=>(w>>(3*i+1))&1),
        c=Array.from({length:t},(_,i)=>(w>>(3*i+2))&1);
  let z=1n;
  for(let i=0;i<t;i++){
    const L=i?b[i-1]:1,R=i<t-1?a[i+1]:0;
    z*=BigInt((Number(a[i]!==b[i])+Number(a[i]!==c[i])+Number(a[i]!==L))*
              (Number(b[i]!==a[i])+Number(b[i]!==c[i])+Number(b[i]!==R))*
              (Number(c[i]!==a[i])+Number(c[i]!==b[i])));
  }
  bruteZ+=z; if(z>0)countPos++;
  if(!a[0]&&!b[t-1])bruteFalse+=z;
}
if(String(bruteZ)!==out[0].Z || String(bruteFalse)!==out[0].goalFalse)throw new Error('mismatch');
const result={M:M.map(r=>r.map(String)),out,bruteZ:String(bruteZ),bruteFalse:String(bruteFalse),countPos};
console.log(JSON.stringify(result,null,2));
