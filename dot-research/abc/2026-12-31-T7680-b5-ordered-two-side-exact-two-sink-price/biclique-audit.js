'use strict';function ck(b){if(!b)throw Error('assert')}
function strong(A){let m=A.length,n=A[0].length;for(let i=0;i<m;i++)for(let k=i+1;k<m;k++)for(let j=0;j<n;j++)for(let l=0;l<j;l++)if(A[i][j]&&A[k][l]&&(!A[i][l]||!A[k][j]))return false;return true}
let stats={stocks:0,edges:0,coverRectangles:0,chainPairs:0,recursiveStates:0,maxHeight:0};
for(let m=1;m<=4;m++)for(let n=1;n<=4;n++)for(let mask=0;mask<2**(m*n);mask++){
 let A=Array.from({length:m},(_,i)=>Array.from({length:n},(_,j)=>mask>>(i*n+j)&1));if(!strong(A))continue;let E=A.flatMap((r,i)=>r.flatMap((x,j)=>x?[[i,j]]:[])),N=E.length,H=Array(N).fill(1);
 const lt=(u,v)=>{let [i,j]=E[u],[k,l]=E[v];return i<k&&j<l&&(!A[i][l]||!A[k][j])};
 for(let i=0;i<N;i++)for(let j=0;j<i;j++)if(lt(j,i)){H[i]=Math.max(H[i],H[j]+1);stats.chainPairs++}
 for(let a=0;a<N;a++)for(let b=0;b<N;b++)for(let c=0;c<N;c++)if(lt(a,b)&&lt(b,c))ck(lt(a,c));
 let h=N?Math.max(...H):0,rects=new Set;
 for(let rows=1;rows<1<<m;rows++){
  let cols=(1<<n)-1;for(let i=0;i<m;i++)if(rows>>i&1)for(let j=0;j<n;j++)if(!A[i][j])cols&=~(1<<j);
  if(!cols)continue;let M=0;for(let e=0;e<N;e++){let [i,j]=E[e];if(rows>>i&1&&cols>>j&1)M|=1<<e}rects.add(M);
 }
 let L=[...rects],memo=new Map([[0,0]]);
 function solve(S){if(memo.has(S))return memo.get(S);let first=S&-S,a=99;for(let C of L)if(C&first)a=Math.min(a,1+solve(S&~C));memo.set(S,a);return a}
 ck(solve((1<<N)-1)===h);for(let v=1;v<=h;v++){let B=E.filter((_,i)=>H[i]===v);for(let [i,j]of B)for(let [k,l]of B)ck(A[i][l]&&A[k][j])}
 stats.stocks++;stats.edges+=N;stats.coverRectangles+=L.length;stats.recursiveStates+=memo.size;stats.maxHeight=Math.max(stats.maxHeight,h);
}
console.log(JSON.stringify(stats));