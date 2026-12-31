"use strict";
const ok=(v,m)=>{if(!v)throw Error(m)};
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t}return a||1n;}
function rank(M){if(!M.length)return 0;let A=M.map(r=>r.slice()),n=A.length,p=A[0].length,k=0;for(let j=0;j<p&&k<n;j++){let i=k;while(i<n&&!A[i][j])i++;if(i===n)continue;[A[k],A[i]]=[A[i],A[k]];for(let l=k+1;l<n;l++){if(!A[l][j])continue;let a=A[k][j],b=A[l][j];A[l]=A[l].map((x,u)=>a*x-b*A[k][u]);let g=A[l].reduce((s,x)=>x?(s?gcd(s,x):abs(x)):s,0n);if(g>1n)A[l]=A[l].map(x=>x/g)}k++}return k}
function det(M){let n=M.length,A=M.map(r=>r.slice()),prev=1n,sign=1n;for(let k=0;k<n-1;k++){let i=k;while(i<n&&!A[i][k])i++;if(i===n)return 0n;if(i!==k){[A[k],A[i]]=[A[i],A[k]];sign=-sign}let p=A[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let x=A[i][j]*p-A[i][k]*A[k][j];ok(x%prev===0n,"exact Bareiss");A[i][j]=x/prev}for(let i=k+1;i<n;i++)A[i][k]=0n;prev=p}return sign*A[n-1][n-1]}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
function mon(r){let o=[];for(let i=0;i<r.length;i++)for(let j=i;j<r.length;j++)o.push(r[i]*r[j]);return o}

let rows=[];for(let a of [1n,2n])for(let x=-2n;x<=2n;x++)for(let y=-2n;y<=2n;y++){let r=[a*a,-2n*a*a*x,1n,-2n*y,a*a*x*x+y*y-a];rows.push({a,x,y,r})}
let selected=[],H=[];for(let R of rows){let m=mon(R.r);if(rank(H.concat([m]))>H.length){selected.push(R);H.push(m)}}
let r=rank(H);ok(r===14&&rank(rows.map(x=>mon(x.r)))===14,"unique quadric direction");
let quad=[1n,0n,-5n,0n,0n,0n,0n,0n,0n,4n,0n,0n,0n,0n,0n]; // mon order (0,0),(0,1),(0,2),...,(2,2) index 9.
ok(rows.every(z=>dot(mon(z.r),quad)===0n),"rank-two product quadric");
let Q=[[2n,0n,-5n,0n,0n],[0n,0n,0n,0n,0n],[-5n,0n,8n,0n,0n],[0n,0n,0n,0n,0n],[0n,0n,0n,0n,0n]];
ok(rank(Q)===2,"rank-two only");
let R=selected.map(z=>z.r),V=[];for(let s=-1n;s<=1n;s++)for(let t=-1n;t<=1n;t++)V.push([s*s,s,t*t,t,1n]);let M=R.map(z=>V.map(f=>dot(z,f)));ok(rank(R)===5&&rank(V)===5&&rank(M)===5,"exact two aspect score rank");
let trueSigns=0,singleMatches=0;
for(let x=-2n;x<=2n;x++)for(let y=-2n;y<=2n;y++)for(let s=-1n;s<=1n;s++)for(let t=-1n;t<=1n;t++){
 // A=B=1 fixed; exact true planar 3D sphere power equals minus ellipse score
 let p=[x,y,0n],c=[s,t,0n],score=(s-x)**2n+(t-y)**2n-1n,pow=1n-p.reduce((z,a,i)=>z+(a-c[i])**2n,0n);
 ok(pow===-score,"actual exact one aspect ball powers");singleMatches++;
}
console.log(JSON.parse(JSON.stringify({complete:true,actualIdealEllipseRows:rows.length,selected14QuadraticRows:selected.map(z=>({A:z.a,x:z.x,y:z.y,r:z.r})),quadraticEvaluationRank:r,quadricNullspaceDimension:15-r,uniqueQuadricCoeff:quad,uniqueQuadricMatrixRank:rank(Q),rowRank:rank(R),queryRank:rank(V),scoreRank:rank(M),oneAspectActualBallPowerMatches:singleMatches},(_,x)=>typeof x==="bigint"?x.toString():x)));
