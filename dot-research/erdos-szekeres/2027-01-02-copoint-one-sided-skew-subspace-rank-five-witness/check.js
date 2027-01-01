
const A=(x,m)=>{if(!x)throw Error(m||'assert')},P=[[0,0,0],[10,5,0],[12,10,0],[13,9,0],[30,60,0],[60,30,0]],order=[2,3,4,1,5,0],colors=[0,4,2,5,1,2,0,1,2,0,1,3,4,1,0,5,0,2];
const C=P.map((a,i)=>P.map((b,j)=>i===j?-1:b.map((x,k)=>x-a[k]).indexOf(Math.max(...b.map((x,k)=>x-a[k]))))),n=P.length,g=5,R=[];order.forEach((x,i)=>R[x]=i);
function edge(u,v){let i=u/3|0,j=v/3|0;return i===j?u!==v:u%3!==C[i][j]&&v%3!==C[j][i];}
let S=colors.map((_,u)=>{let i=u/3|0;return [...new Set(colors.map((c,v)=>({c,v})).filter(({v})=>edge(u,v)&&((v/3|0)===i||R[v/3|0]<R[i])).map(q=>q.c))].sort((a,b)=>a-b);});
let M=S.map(Q=>colors.map(c=>Q.reduce((a,t)=>a*BigInt(c-t),1n)));
let checks=0,reverseNonzero=[];
for(let u=0;u<3*n;u++){A(S[u].length<=g-1&&!S[u].includes(colors[u]));A(M[u][u]!==0n);checks+=2;
for(let v=0;v<3*n;v++)if(edge(u,v)){A(colors[u]!==colors[v]);checks++;if((u/3|0)===(v/3|0)||R[u/3|0]>R[v/3|0]){A(M[u][v]===0n);checks++;}else if(M[u][v]!==0n)reverseNonzero.push([u,v,String(M[u][v])]);}}
function det(A0){let n=A0.length,sign=1n,B=A0.map(q=>q.slice()),p=1n;for(let k=0;k<n-1;k++){let i=k;while(i<n&&!B[i][k])i++;if(i===n)return 0n;if(i!==k){[B[i],B[k]]=[B[k],B[i]];sign=-sign;}let q=B[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let t=B[i][j]*q-B[i][k]*B[k][j];A(t%p===0n);B[i][j]=t/p;}for(let i=k+1;i<n;i++)B[i][k]=0n;p=q;}return sign*B[n-1][n-1];}
let compound=order.map(u=>order.map(v=>det(Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>M[3*u+i][3*v+j])))));
for(let i=0;i<n;i++)for(let j=0;j<n;j++){if(i===j)A(compound[i][j]!==0n);if(i>j)A(compound[i][j]===0n);checks++;}
let clique=[1,2,3,6,7].sort((a,b)=>R[a/3|0]-R[b/3|0]||a-b);A(clique.every(u=>clique.every(v=>u===v||edge(u,v))));
let basisMinor=det(clique.map(u=>clique.map(v=>M[u][v])));A(basisMinor!==0n);
let Q={order,colors,forbidden:S,degrees:S.map(q=>q.length),M:M.map(q=>q.map(String)),compound:compound.map(q=>q.map(String)),clique,basisMinor:String(basisMinor),reverseNonzeroCount:reverseNonzero.length,reverseNonzeroExample:reverseNonzero[0],checks};
console.log(JSON.stringify(Q,null,2));
