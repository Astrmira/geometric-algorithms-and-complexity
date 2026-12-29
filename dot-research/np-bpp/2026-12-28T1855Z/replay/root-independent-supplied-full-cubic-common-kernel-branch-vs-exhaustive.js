// Independent exact supplied symmetric cubic common-kernel branch search.
let sd=7292026;function rnd(n){sd=(Math.imul(sd,1664525)+1013904223)>>>0;return sd%n}
function vec(v,p,n){return Array.from({length:n},(_,i)=>Math.floor(v/p**i)%p)}
function enc(a,p){return a.reduce((v,x,i)=>v+x*p**i,0)}
function add(a,b,p,n,k=1){let A=vec(a,p,n),B=vec(b,p,n);return enc(A.map((x,i)=>(x+k*B[i])%p),p)}
function dot(a,b,p,n){let A=vec(a,p,n),B=vec(b,p,n);return A.reduce((z,x,i)=>z+x*B[i],0)%p}
function plus(S,x,p,n){let B=new Set();for(let a of S)for(let k=0;k<p;k++)B.add(add(a,x,p,n,k));return B}
function basis(V,p,n){let S=new Set([0]),B=[];for(let x of V)if(!S.has(x)){B.push(x);S=plus(S,x,p,n)}return B}
function span(B,p,n){let S=new Set([0]);for(let x of B)S=plus(S,x,p,n);return S}
function lines(S,p,n){let B=new Set();for(let x of S)if(x){let a=vec(x,p,n),v=a.find(x=>x!==0),b=1;while(v*b%p!==1)b++;B.add(enc(a.map(x=>x*b%p),p))}return [...B]}
function key(S){return [...S].sort((a,b)=>a-b).join(',')}
function allSpaces(p,n){let A=[new Set([0])],seen=new Set(['0']);for(let i=0;i<A.length;i++)for(let x=1;x<p**n;x++)if(!A[i].has(x)){let S=plus(A[i],x,p,n),k=key(S);if(!seen.has(k)){seen.add(k);A.push(S)}}return A}
function ev(T,x,y,z,p,n){let X=vec(x,p,n),Y=vec(y,p,n),Z=vec(z,p,n),s=0;for(let i=0;i<n;i++)if(X[i])for(let j=0;j<n;j++)if(Y[j])for(let k=0;k<n;k++)if(Z[k])s+=X[i]*Y[j]*Z[k]*T[(i*n+j)*n+k];return s%p}
function restrict(T,B,p,n){let U=[];for(let x of B)for(let y of B)for(let z of B)U.push(ev(T,x,y,z,p,n));return U}
let out={banks:0,subspaces:0,branchNodes:0,smallSupport:0,largeSupport:0,loRankMatrices:0,yes:0,no:0};
function solve(Ts,p,n,k){out.branchNodes++;let T=Ts.find(T=>T.some(Boolean));if(!T)return true;if(k===0)return false;let cols=[];for(let j=0;j<n;j++)for(let l=0;l<n;l++)cols.push(enc(Array.from({length:n},(_,i)=>T[(i*n+j)*n+l]),p));let S=basis(cols,p,n),C=new Set();
if(S.length<=k){out.smallSupport++;for(let h of lines(span(S,p,n),p,n))C.add(h)}
else{out.largeSupport++;let U=[],images=new Set(); // choose independent slices by exact rank of flattened rows
function rankRows(rows){let B=rows.map(a=>a.slice()),r=0;if(!B.length)return 0;for(let j=0;j<B[0].length&&r<B.length;j++){let i=r;while(i<B.length&&!B[i][j])i++;if(i===B.length)continue;[B[i],B[r]]=[B[r],B[i]];let b=1;while(B[r][j]*b%p!==1)b++;for(let l=j;l<B[r].length;l++)B[r][l]=B[r][l]*b%p;for(let a=r+1;a<B.length;a++)if(B[a][j]){let t=p-B[a][j];for(let l=j;l<B[a].length;l++)B[a][l]=(B[a][l]+t*B[r][l])%p}r++}return r}
let rr=[];for(let i=0;i<n&&U.length<k+1;i++){let a=T.slice(i*n*n,(i+1)*n*n);if(rankRows([...rr,a])>rr.length){rr.push(a);U.push(p**i)}}
for(let v of lines(span(U,p,n),p,n)){let rows=[];for(let i=0;i<n;i++)rows.push(enc(Array.from({length:n},(_,j)=>ev(T,v,p**i,p**j,p,n)),p));let B=basis(rows,p,n);if(B.length&&B.length<=2*k){out.loRankMatrices++;for(let h of lines(span(B,p,n),p,n))C.add(h)}}}
for(let h of C){let U=basis(Array.from({length:p**n},(_,i)=>i).filter(v=>dot(h,v,p,n)===0),p,n);if(solve(Ts.map(T=>restrict(T,U,p,n)),p,n-1,k-1))return true}return false}
for(let [p,n,reps] of [[2,4,24],[2,5,24],[3,3,24],[3,4,18]]){let spaces=allSpaces(p,n);for(let t=0;t<reps;t++){let k=rnd(Math.min(n,3)),Ts=[],count=1+rnd(2);
for(let a=0;a<count;a++){let T=Array(n*n*n).fill(0);if(t%2===0){let L=Array.from({length:k},()=>Array.from({length:n},()=>rnd(p))),B=L.map(()=>{let b=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++)for(let j=i;j<n;j++)b[i][j]=b[j][i]=rnd(p);return b});for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let l=0;l<n;l++)T[(i*n+j)*n+l]=L.reduce((v,h,b)=>(v+h[i]*B[b][j][l]+h[j]*B[b][i][l]+h[l]*B[b][i][j])%p,0);
}else{let M=new Map();for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let l=0;l<n;l++){let h=[i,j,l].sort((a,b)=>a-b).join(',');if(!M.has(h))M.set(h,rnd(p));T[(i*n+j)*n+l]=M.get(h)}}Ts.push(T);}
let brute=false;for(let W of spaces)if(W.size>=p**(n-k)){out.subspaces++;let B=basis(W,p,n);if(Ts.every(T=>restrict(T,B,p,n).every(x=>!x))){brute=true;break}}let ans=solve(Ts,p,n,k);if(ans!==brute)throw Error('search');if(ans)out.yes++;else out.no++;out.banks++;}}

console.log(JSON.stringify(out,null,2));
