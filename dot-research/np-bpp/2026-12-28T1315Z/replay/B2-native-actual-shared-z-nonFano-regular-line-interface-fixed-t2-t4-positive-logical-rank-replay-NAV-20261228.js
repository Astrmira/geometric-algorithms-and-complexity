// Fixed logical controls t=2,4, no raw compiler/lift.
console.log((()=>{
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function rankZ(rows,n){let A=rows.map(row=>{let v=Array(n).fill(0n);for(const i of row)v[i]++;return v});let k=0;for(let j=0;j<n&&k<A.length;j++){let p=A.findIndex((r,i)=>i>=k&&r[j]!==0n);if(p<0)continue;[A[k],A[p]]=[A[p],A[k]];for(let i=k+1;i<A.length;i++)if(A[i][j]){let a=A[k][j],b=A[i][j];A[i]=A[i].map((x,l)=>a*x-b*A[k][l]);let g=A[i].reduce(gcd,0n);if(g>1n)A[i]=A[i].map(x=>x/g)}k++}return k}
function rank2(rows,n){let A=rows.map(r=>r.reduce((s,j)=>s^(1n<<BigInt(j)),0n));let k=0;for(let j=0;j<n&&k<A.length;j++){const e=1n<<BigInt(j);let p=A.findIndex((x,i)=>i>=k&&(x&e)!==0n);if(p<0)continue;[A[k],A[p]]=[A[p],A[k]];for(let i=k+1;i<A.length;i++)if(A[i]&e)A[i]^=A[k];k++}return k}
function run(t){let n=2*t+1,R=[],V=[],bits=[],names=[];let zero=()=>Array(n).fill(0),axis=i=>zero().map((_,j)=>+(j===i)),neg=a=>a.map(x=>-x),sum=(a,b)=>a.map((x,i)=>x+b[i]);
const add=(name,v,b)=>{let i=V.length;V.push(v);bits.push(b);names.push(name);return i};
let f=add("f",zero(),0),g=add("g",zero(),0),h=add("h",zero(),0),p=add("P",zero(),1),z=add("z",axis(0),1),zb=add("zbar",neg(axis(0)),0);
R.push([p,f,g],[p,g,h],[p,h,f],[z,zb,f]);let projected=[];
for(let j=0;j<t;j++){let a=axis(1+2*j),c=axis(2+2*j),b=sum(axis(0),neg(a)),vs=[a,b,c,sum(a,c),sum(b,c),sum(axis(0),c)],vv=[1,0,0,1,0,0];let ids=[],bars=[];for(let k=0;k<6;k++){ids[k]=add("j"+j+"_"+k,vs[k],vv[k]);if(k<5){bars[k]=add("barj"+j+"_"+k,neg(vs[k]),1-vv[k]);R.push([ids[k],bars[k],f])}}
let [x1,x2,x3,x5,x6,x7]=ids,[b1,b2,b3,b5,b6]=bars;R.push([x1,x2,zb],[x1,x3,b5],[x2,x3,b6],[b1,b6,x7],[b2,b5,x7],[b3,zb,x7]);
projected.push(ids.map(i=>[V[i][1+2*j],V[i][2+2*j]]));
}
let m=V.length,deg=Array(m).fill(0);for(let r of R)for(let i of r)deg[i]++;
let projFour=projected.every(V=>{let W=[V[0],V[2],V[3],V[4]];return W.every((v,i)=>W.every((w,j)=>i===j||v[0]*w[1]-v[1]*w[0]!==0))});
let result={t,labels:m,rows:R.length,distinct:new Set(R.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size,exact:R.every(r=>r.length===3&&new Set(r).size===3&&r.reduce((a,i)=>a+bits[i],0)===1),rankR:rankZ(R,m),rankGF2:rank2(R,m),pinnedRankR:rankZ([...R,[f],[p]],m),pinnedRankGF2:rank2([...R,[f],[p]],m),normalIdentities:R.every(r=>zero().every((_,j)=>r.reduce((a,i)=>a+V[i][j],0)===0)),projFour,degreeMin:Math.min(...deg),degreeMax:Math.max(...deg),N0:21*R.length};
if(m!==11*t+6||R.length!==11*t+4||result.rankR!==9*t+4||result.rankGF2!==9*t+4||result.pinnedRankR!==9*t+5||result.pinnedRankGF2!==9*t+5||!result.exact||!result.normalIdentities||!projFour||result.distinct!==R.length)throw Error(JSON.stringify(result));return result}
return [run(2),run(4)];})());
