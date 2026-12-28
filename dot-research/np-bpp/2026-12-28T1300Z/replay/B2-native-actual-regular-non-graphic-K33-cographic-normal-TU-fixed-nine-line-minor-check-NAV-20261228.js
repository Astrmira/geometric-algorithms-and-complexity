// Fixed 9-line logical normal chart only, no raw compiler/lift.
console.log((()=>{
const V=[[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1],[-1,-1,0,0],[0,0,-1,-1],[-1,0,-1,0],[0,-1,0,-1],[1,1,1,1]];
const A=Array.from({length:4},(_,i)=>V.map(v=>v[i]));
const comb=(n,k)=>{let out=[];function f(p,s){if(s===k){out.push(p.slice());return}for(let j=p.length?p[p.length-1]+1:0;j<=n-(k-s);j++){p.push(j);f(p,s+1);p.pop()}}f([],0);return out};
function det(a){let n=a.length;if(!n)return 1n;if(n===1)return BigInt(a[0][0]);let z=0n;for(let j=0;j<n;j++)z+=(j%2?-1n:1n)*BigInt(a[0][j])*det(a.slice(1).map(r=>r.filter((_,k)=>k!==j)));return z}
let count=0,max=0n,dep=[0,0,0],triples=[];
for(let k=1;k<=4;k++)for(let J of comb(9,k)){let independent=false;for(let I of comb(4,k)){let z=det(I.map(i=>J.map(j=>A[i][j])));count++;if(z<0n)z=-z;if(z>max)max=z;if(z)independent=true}if(k<=3&&!independent){dep[k-1]++;if(k===3)triples.push(J)}}
let rows=[[0,1,4],[2,3,5],[6,7,8],[0,2,6],[1,3,7],[4,5,8]];
let expected=rows.every(J=>[0,1,2,3].every(i=>J.reduce((s,j)=>s+A[i][j],0)===0));
let cut3=[];for(let a=0;a<=3;a++)for(let b=0;b<=3;b++)if(3*(a+b)-2*a*b===3)cut3.push([a,b]);
let result={rank:4,columns:9,minors:count,maxAbs:Number(max),dependentSubsets123:dep,dependentTriples:triples,rowsNormalIdentity:expected,cut3ShoreCounts:cut3,rhs:[1,1,1,1,-1],N0:21*6};
if(max!==1n||count!==714||dep.join(",")!=="0,0,6"||!expected)throw Error(JSON.stringify(result));return result;})());
