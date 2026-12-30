
function determinant(A){A=A.map(r=>r.map(BigInt));let n=A.length,s=1n,d=1n;for(let k=0;k<n-1;k++){let j=k;while(j<n&&!A[j][k])j++;if(j===n)return 0n;if(j!==k){[A[j],A[k]]=[A[k],A[j]];s=-s;}let p=A[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let z=A[i][j]*p-A[i][k]*A[k][j];assert(z%d===0n,'Bareiss exact division');A[i][j]=z/d;}for(let i=k+1;i<n;i++)A[i][k]=0n;d=p;}return s*A[n-1][n-1];}
