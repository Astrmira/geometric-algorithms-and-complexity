"use strict";
const ok=(v,m)=>{if(!v)throw Error(m)};
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t}return a||1n;}
function rank(M){if(!M.length)return 0;let A=M.map(r=>r.slice()),n=A.length,p=A[0].length,k=0;for(let j=0;j<p&&k<n;j++){let i=k;while(i<n&&!A[i][j])i++;if(i===n)continue;[A[k],A[i]]=[A[i],A[k]];for(let l=k+1;l<n;l++){if(!A[l][j])continue;let a=A[k][j],b=A[l][j];A[l]=A[l].map((x,u)=>a*x-b*A[k][u]);let g=A[l].reduce((s,x)=>x?(s?gcd(s,x):abs(x)):s,0n);if(g>1n)A[l]=A[l].map(x=>x/g)}k++}return k}
function det(M){let n=M.length,A=M.map(r=>r.slice()),prev=1n,sign=1n;for(let k=0;k<n-1;k++){let i=k;while(i<n&&!A[i][k])i++;if(i===n)return 0n;if(i!==k){[A[k],A[i]]=[A[i],A[k]];sign=-sign}let p=A[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let x=A[i][j]*p-A[i][k]*A[k][j];ok(x%prev===0n,"exact Bareiss");A[i][j]=x/prev}for(let i=k+1;i<n;i++)A[i][k]=0n;prev=p}return sign*A[n-1][n-1]}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
function mon(r){let o=[];for(let i=0;i<r.length;i++)for(let j=i;j<r.length;j++)o.push(r[i]*r[j]);return o}
let rows=[];for(let a of [1n,2n,3n])for(let x=-2n;x<=2n;x++)for(let y=-2n;y<=2n;y++){let r=[a*a,-2n*a*a*x,1n,-2n*y,a*a*x*x+y*y-a];rows.push({a,x,y,r})}
let selected=[],Q=[];for(let R of rows){let m=mon(R.r);if(rank(Q.concat([m]))>Q.length){selected.push(R);Q.push(m)}if(Q.length===15)break}
let d=det(Q);ok(Q.length===15&&d!==0n,"no nonzero homogeneous quadric");let R=selected.map(z=>z.r),feat=[];for(let s=-1n;s<=1n;s++)for(let t=-1n;t<=1n;t++)feat.push([s*s,s,t*t,t,1n]);
let M=R.map(r=>feat.map(f=>dot(r,f)));ok(rank(R)===5&&rank(feat)===5&&rank(M)===5,"exact score rank");
let J=[],F=[];for(let j=0;j<feat.length;j++)if(rank(F.concat([feat[j]]))>F.length){J.push(j);F.push(feat[j]);if(F.length===5)break}
let test=R.map(r=>J.map(j=>dot(r,feat[j]))),HH=test.map(mon),hdet=det(HH);ok(hdet!==0n,"selected score-column quadric full rank");
let Bmax=test.reduce((m,r)=>r.reduce((u,x)=>abs(x)>u?abs(x):u,m),0n),fac=1n;for(let i=1n;i<=15n;i++)fac*=i;
let denom=2n*fac*15n*((Bmax+1n)**28n)*(2n*Bmax+1n),num=abs(hdet);
if(num>denom){num=1n;denom=1n}
let qr=rank(rows.map(x=>mon(x.r)));ok(qr===15,"entire bank rank15");
let signs=0;for(let z of rows)for(let s=-1n;s<=1n;s++)for(let t=-1n;t<=1n;t++){let v=dot(z.r,[s*s,s,t*t,t,1n]);let real=z.a*z.a*(s-z.x)**2n+(t-z.y)**2n-z.a;ok(v===real,"constant area ellipse score exact");signs++}
console.log(JSON.parse(JSON.stringify({complete:true,originalEllipseRows:rows.length,selectedMinimalQuadraticRankRows:selected.map(r=>({A:r.a,x:r.x,y:r.y,scaledRow:r.r})),quadraticRank:qr,selectedQuadraticDeterminant:d,queryRank:rank(feat),selectedScoreRank:rank(M),actualIdealEllipseScoreChecks:signs,scoreColumnIndices:J,selectedScoreMonomialDeterminant:hdet,maxAbsoluteSelectedScore:Bmax,robustAbsErrorRadiusNumerator:num,robustAbsErrorRadiusDenominator:denom},(_,x)=>typeof x==="bigint"?x.toString():x)));
