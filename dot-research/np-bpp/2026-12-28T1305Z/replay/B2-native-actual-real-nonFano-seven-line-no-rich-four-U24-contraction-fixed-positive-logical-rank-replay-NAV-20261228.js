// Fixed analytic logical carrier, no raw compiler/lift.
console.log((()=>{
function det(a){let n=a.length;if(n===1)return BigInt(a[0][0]);let z=0n;for(let j=0;j<n;j++)z+=(j%2?-1n:1n)*BigInt(a[0][j])*det(a.slice(1).map(r=>r.filter((_,k)=>k!==j)));return z}
const V=[[1,0,0],[0,1,0],[0,0,1],[1,1,0],[1,0,1],[0,1,1],[1,1,1]];
const dep=[];let maxPlane=0;for(let i=0;i<7;i++)for(let j=i+1;j<7;j++){let plane=[];for(let k=0;k<7;k++)if(det([V[i],V[j],V[k]])===0n)plane.push(k+1);maxPlane=Math.max(maxPlane,plane.length);if(plane.length===3&&!dep.some(a=>a.join()==plane.join()))dep.push(plane)}
const minor=det([V[3],V[4],V[5]]);
const q4=v=>[v[1]-v[0],v[2]],q1=v=>[v[1],v[2]];
let four=[V[1],V[2],V[4],V[5]].map(q4),allPair= four.every((v,i)=>four.every((w,j)=>i===j||v[0]*w[1]-v[1]*w[0]!==0));
let after1=[...new Set(V.map(q1).filter(v=>v.some(x=>x)).map(v=>v.join(",")))];
const rows=[[0,1,7],[0,2,8],[1,2,9],[0,5,10],[1,4,10],[2,3,10],[3,7,11],[4,8,11],[5,9,11],[6,10,11],[14,11,12],[14,12,13],[14,13,11]];
const bits=[...Array(7).fill(0),...Array(4).fill(1),0,0,0,1],deg=Array(15).fill(0);for(let r of rows)for(let i of r)deg[i]++;
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function rankZ(rows,n){let A=rows.map(row=>{let v=Array(n).fill(0n);for(const i of row)v[i]++;return v});let k=0;for(let j=0;j<n&&k<A.length;j++){let p=A.findIndex((r,i)=>i>=k&&r[j]!==0n);if(p<0)continue;[A[k],A[p]]=[A[p],A[k]];for(let i=k+1;i<A.length;i++)if(A[i][j]){let a=A[k][j],b=A[i][j];A[i]=A[i].map((x,l)=>a*x-b*A[k][l]);let g=A[i].reduce(gcd,0n);if(g>1n)A[i]=A[i].map(x=>x/g)}k++}return k}
function rank2(rows,n){let A=rows.map(r=>r.reduce((s,j)=>s^(1n<<BigInt(j)),0n));let k=0;for(let j=0;j<n&&k<A.length;j++){const e=1n<<BigInt(j);let p=A.findIndex((x,i)=>i>=k&&(x&e)!==0n);if(p<0)continue;[A[k],A[p]]=[A[p],A[k]];for(let i=k+1;i<A.length;i++)if(A[i]&e)A[i]^=A[k];k++}return k}
const result={planes:dep,maxPlane,minor:Number(minor),fourContractE4:four,fourNoParallel:allPair,contractE1Simple:after1,rows:rows.length,labels:15,distinct:new Set(rows.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size,allExact:rows.every(r=>new Set(r).size===3&&r.reduce((s,i)=>s+bits[i],0)===1),rankR:rankZ(rows,15),rankGF2:rank2(rows,15),pinnedRankR:rankZ([...rows,[11],[14]],15),pinnedRankGF2:rank2([...rows,[11],[14]],15),degreeMin:Math.min(...deg),degreeMax:Math.max(...deg),N0:21*rows.length};
if(dep.length!==6||maxPlane!==3||minor!==-2n||!allPair||after1.length!==3||result.rankR!==11||result.rankGF2!==11||result.pinnedRankR!==12||result.pinnedRankGF2!==12||!result.allExact||result.distinct!==13)throw Error(JSON.stringify(result));return result;})());
