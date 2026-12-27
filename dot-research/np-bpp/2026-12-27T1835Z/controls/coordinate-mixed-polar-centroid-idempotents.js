'use strict';
// Synthetic coordinate-mixed direct sums of m nondegenerate 4-dimensional alternating forms.
function bilinear(x,y,m){let z=0;for(let g=0;g<m;g++){const a=(x>>(4*g))&15,b=(y>>(4*g))&15;const t=((a&1)&((b>>1)&1))^(((a>>1)&1)&(b&1))^(((a>>2)&1)&((b>>3)&1))^(((a>>3)&1)&((b>>2)&1));z|=t<<g}return z}
function control(m){let d=4*m,P=Array.from({length:d},(_,i)=>1<<i),Q=Array.from({length:m},(_,i)=>1<<i);
 for(let i=0;i<d;i++)P[i]^=P[(i+1)%d];for(let i=d-1;i>=0;i--)P[i]^=P[(i+3)%d];
 for(let i=0;i<m;i++)Q[i]^=Q[(i+1)%m]; // invertible elementary basis updates
 const transform=z=>Q.reduce((a,c,i)=>a^(((z>>i)&1)?c:0),0);
 const B=P.map(x=>P.map(y=>transform(bilinear(x,y,m))));const vars=d*d+m*m,rows=[];
 const ai=(u,v)=>1n<<BigInt(u*d+v),ci=(q,t)=>1n<<BigInt(d*d+q*m+t);
 for(let i=0;i<d;i++)for(let j=0;j<d;j++)for(let q=0;q<m;q++){
  let a=0n,b=0n,c=0n;for(let u=0;u<d;u++){if(B[u][j]&(1<<q))a^=ai(u,i);if(B[i][u]&(1<<q))b^=ai(u,j)}
  for(let t=0;t<m;t++)if(B[i][j]&(1<<t))c^=ci(q,t);rows.push(a^c,b^c)
 }
 let rank=0,piv=[];for(let j=0;j<vars;j++){const bit=1n<<BigInt(j);let k=rank;while(k<rows.length&&!(rows[k]&bit))k++;if(k===rows.length)continue;[rows[k],rows[rank]]=[rows[rank],rows[k]];for(let i=0;i<rows.length;i++)if(i!==rank&&(rows[i]&bit))rows[i]^=rows[rank];piv.push(j);rank++}
 const free=Array.from({length:vars},(_,i)=>i).filter(i=>!piv.includes(i)),basis=free.map(j=>{let v=1n<<BigInt(j);for(let i=0;i<piv.length;i++)if(rows[i]&v)v^=1n<<BigInt(piv[i]);return v});
 if(free.length!==m)throw Error("centroid dimension");
 function idempotent(word,n,shift){const a=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>Number((word>>BigInt(shift+i*n+j))&1n)));for(let i=0;i<n;i++)for(let j=0;j<n;j++){let x=0;for(let k=0;k<n;k++)x^=a[i][k]&a[k][j];if(x!==a[i][j])return false}return true}
 let idempotents=0;for(let z=0;z<2**m;z++){const word=basis.reduce((a,v,i)=>a^(((z>>i)&1)?v:0n),0n);if(idempotent(word,d,0)&&idempotent(word,m,d*d))idempotents++}
 if(idempotents!==2**m)throw Error("non-idempotent centroid");
 return {m,inputDimension:d,outputDimension:m,unknowns:vars,linearEquations:2*d*d*m,rank,centroidDimension:free.length,idempotents,allPass:true}
}
const out=[2,3,4].map(control);if(typeof console!=="undefined")console.log(JSON.stringify(out,null,2));out;
