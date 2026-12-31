
{
function matrix(w,t){let n=Math.max(...w)+1;return t.map((s,i)=>{let row=Array(4*(n-1)).fill(0n);for(let j=0,v=1n;j<4;j++,v*=s){if(w[i])row[4*(w[i]-1)+j]=v;if(w[i+1])row[4*(w[i+1]-1)+j]=-v;}return row;});}
function bareiss(L){let m=L.map(a=>a.slice()),n=m.length,p=1n,sign=1n;for(let j=0;j<n-1;j++){let k=j;while(k<n&&!m[k][j])k++;if(k===n)return 0n;if(k!==j){[m[k],m[j]]=[m[j],m[k]];sign=-sign}
 let q=m[j][j];for(let i=j+1;i<n;i++){for(let h=j+1;h<n;h++)m[i][h]=(m[i][h]*q-m[i][j]*m[j][h])/p;m[i][j]=0n;}p=q;}return sign*m[n-1][n-1];}


function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c}return a;}
let L=[];for(let s of ["010202131323","010203032123","012103031323"]){let w=[...s].map(Number),M=matrix(w,Array.from({length:11},(_,i)=>BigInt(i+1))),p=Array.from({length:12},(_,j)=>(j%2?-1n:1n)*bareiss(M.map(row=>row.filter((_,k)=>k!==j)))),sg=p[0]<0n?1n:-1n,z=[0n,...[3,7,11].map(j=>sg*p[j])];if(z.some((q,i)=>i!==w[0]&&q<=z[w[0]])||z.some((q,i)=>i!==w.at(-1)&&q>=z[w.at(-1)]))throw Error("non-strict cubic leading tail");let g=z.reduce((a,b)=>gcd(a,b),0n);L.push([s,z.map(v=>(v/g).toString())]);}console.log(JSON.stringify({stage:"leading tail determinants have degree three",integer_switch_clocks:"1..11",normalized_leading_coefficients:L}));}
