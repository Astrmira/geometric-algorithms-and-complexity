// Fixed analytic 23-line panel/hyperedge control; no raw.
console.log((()=>{
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function rank(rows){let A=rows.map(v=>v.map(BigInt)),n=A[0].length,k=0;for(let j=0;j<n&&k<A.length;j++){let p=A.findIndex((r,i)=>i>=k&&r[j]!==0n);if(p<0)continue;[A[k],A[p]]=[A[p],A[k]];for(let i=k+1;i<A.length;i++)if(A[i][j]){let a=A[k][j],b=A[i][j];A[i]=A[i].map((v,l)=>a*v-b*A[k][l]);let g=A[i].reduce(gcd,0n);if(g>1n)A[i]=A[i].map(v=>v/g)}k++}return k}
let V=[];for(let j=0;j<3;j++)for(let s=1;s<8;s++)V.push(Array.from({length:9},(_,i)=>+(Math.floor(i/3)===j&&((s>>(i%3))&1)!==0)));
V.push([...Array(6).fill(1),...Array(3).fill(0)],Array(9).fill(1));
let panels=new Set(),max=0,count=0;for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++)for(let k=j+1;k<V.length;k++){const A=[V[i],V[j],V[k]];if(rank(A)!==3)continue;count++;const P=V.map((v,l)=>rank([...A,v])===3?l+1:0).filter(x=>x);max=Math.max(max,P.length);if(P.length===7)panels.add(P.join(","))}
let truth=[];for(let s=0;s<8;s++){let bits=[0,1,2].map(i=>(s>>i)&1),q2=bits[0]+bits[1],q3=q2+bits[2],valid=q2<=1&&q3<=1,AMO=bits.reduce((a,b)=>a+b,0)<=1;if(valid!==AMO)throw Error("truth");if(valid)truth.push(bits.join(""))}
let result={lines:V.length,independentTriples:count,maxFlatLines:max,fullSeven:[...panels].sort(),allowed:truth.sort()};if(panels.size!==3||max!==7||truth.length!==4)throw Error(JSON.stringify(result));return result;})());
