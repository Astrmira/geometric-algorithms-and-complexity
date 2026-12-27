'use strict';
// Synthetic coordinate-mixed coupled commutator polar pencil. F_{128}=F2[t]/(t^7+t+1).
const q=128,h=7,poly=131;
function mul(a,b){let c=0;while(b){if(b&1)c^=a;b>>=1;a<<=1;if(a&q)a^=poly}return c}
function inv(a){if(!a)throw Error("zero field");for(let b=1;b<q;b++)if(mul(a,b)===1)return b;throw Error("not field")}
for(let x=1;x<q;x++)inv(x);
function mm(A,B){return A.map(r=>B[0].map((_,j)=>r.reduce((s,a,k)=>s^mul(a,B[k][j]),0)))}
function inverse(A){let n=A.length,M=A.map((r,i)=>r.concat(Array.from({length:n},(_,j)=>+(i===j))));for(let j=0;j<n;j++){let i=j;while(i<n&&!M[i][j])i++;if(i===n)throw Error("singular");[M[j],M[i]]=[M[i],M[j]];let s=inv(M[j][j]);M[j]=M[j].map(x=>mul(s,x));for(let k=0;k<n;k++)if(k!==j&&M[k][j]){let u=M[k][j];M[k]=M[k].map((a,l)=>a^mul(u,M[j][l]))}}return M.map(r=>r.slice(n))}
function binaryNull(rows,d){let a=rows.slice(),r=0,piv=[];for(let j=0;j<d;j++){let i=r;while(i<a.length&&!(a[i]&(1<<j)))i++;if(i===a.length)continue;[a[r],a[i]]=[a[i],a[r]];for(let k=0;k<a.length;k++)if(k!==r&&(a[k]&(1<<j)))a[k]^=a[r];piv.push(j);r++}return {rank:r,basis:Array.from({length:d},(_,i)=>i).filter(i=>!piv.includes(i)).map(j=>{let z=1<<j;for(let i=0;i<r;i++)if(a[i]&z)z^=1<<piv[i];return z})}}
function control(m){const d=2*m,k=m-1,G=Array.from({length:m},(_,i)=>i<k?1<<i:(1<<k)-1),P=Array.from({length:d},(_,i)=>1<<i);for(let i=0;i<d;i++)P[i]^=P[(i+1)%d];for(let i=d-1;i>=0;i--)P[i]^=P[(i+3)%d];
 const B=P.map(x=>P.map(y=>{let z=0;for(let i=0;i<m;i++){const a=(x>>(2*i))&3,b=(y>>(2*i))&3;if(((a&1)&(b>>1))^((a>>1)&(b&1)))z^=G[i]}return z}));
 let noBinary=0;for(let s=0;s<1<<k;s++){if(G.some(g=>{let z=g&s,p=0;while(z){z&=z-1;p^=1}return p===0}))noBinary++}if(noBinary!==1<<k)throw Error("binary scalar exists");
 const coeff=Array.from({length:k},(_,i)=>i+1),dot=g=>coeff.reduce((s,a,i)=>s^(((g>>i)&1)?a:0),0),l=G.map(dot);if(l.some(x=>!x))throw Error("bad extension combination");
 const B0=B.map(r=>r.map(dot)),B0inv=inverse(B0),Ts=Array.from({length:k},(_,i)=>mm(B0inv,B.map(r=>r.map(v=>(v>>i)&1))));
 let all=[],dims=[];for(let i=0;i<m;i++){const prof=Array.from({length:k},(_,j)=>(G[i]>>j)&1?inv(l[i]):0),rows=[];
  for(let j=0;j<k;j++)for(let r=0;r<d;r++)for(let bit=0;bit<h;bit++){let u=0;for(let c=0;c<d;c++){const v=Ts[j][r][c]^(r===c?prof[j]:0);if((v>>bit)&1)u|=1<<c}rows.push(u)}
  const sol=binaryNull(rows,d);dims.push(sol.basis.length);all.push(...sol.basis)
 }
 for(let i=0;i<k;i++)for(let j=0;j<k;j++)if(JSON.stringify(mm(Ts[i],Ts[j]))!==JSON.stringify(mm(Ts[j],Ts[i])))throw Error("not commuting");
 if(dims.some(x=>x!==2)||binaryNull(all,d).rank!==d)throw Error("bad descent");
 return {m,inputDimension:d,outputDimension:k,binaryScalarCombinationsAllSingular:noBinary,extension:q,extensionBlockFactors:l,descendedDimensions:dims,allDescendedSpanRank:d,allPass:true}
}
const out=[5,9].map(control);if(typeof console!=="undefined")console.log(JSON.stringify(out,null,2));out;
