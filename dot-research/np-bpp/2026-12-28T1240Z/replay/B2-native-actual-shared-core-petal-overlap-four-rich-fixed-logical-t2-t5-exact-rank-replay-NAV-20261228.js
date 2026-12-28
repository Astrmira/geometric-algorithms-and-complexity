// Fixed analytic logical controls t=2,5 only, no raw compiler/lift generated.
console.log((()=>{
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function rankZ(rows,n){let A=rows.map(row=>{let v=Array(n).fill(0n);for(const i of row)v[i]++;return v});let k=0;for(let j=0;j<n&&k<A.length;j++){let p=A.findIndex((r,i)=>i>=k&&r[j]!==0n);if(p<0)continue;[A[k],A[p]]=[A[p],A[k]];for(let i=k+1;i<A.length;i++)if(A[i][j]){let a=A[k][j],b=A[i][j];A[i]=A[i].map((x,l)=>a*x-b*A[k][l]);let g=A[i].reduce(gcd,0n);if(g>1n)A[i]=A[i].map(x=>x/g)}k++}return k}
function rank2(rows,n){let A=rows.map(r=>r.reduce((s,j)=>s^(1n<<BigInt(j)),0n));let k=0;for(let j=0;j<n&&k<A.length;j++){const e=1n<<BigInt(j);let p=A.findIndex((x,i)=>i>=k&&(x&e)!==0n);if(p<0)continue;[A[k],A[p]]=[A[p],A[k]];for(let i=k+1;i<A.length;i++)if(A[i]&e)A[i]^=A[k];k++}return k}
function run(t){const n=1+2*t,R=[],names=[],bits=[],V=[];const add=(name,b,v)=>{let i=names.length;names.push(name);bits.push(b);V.push(v);return i}, zero=()=>Array(n).fill(0),axis=i=>zero().map((_,j)=>+(i===j)),neg=a=>a.map(x=>-x),sum=(a,b)=>a.map((x,j)=>x+b[j]);
const F=add("f",0,zero()),G=add("g",0,zero()),H=add("h",0,zero()),P=add("P",1,zero());R.push([P,F,G],[P,G,H],[P,H,F]);
let x=[],xb=[];for(let i=0;i<n;i++){x.push(add("x"+i,0,axis(i)));xb.push(add("Xbar"+i,1,neg(axis(i))));R.push([x[i],xb[i],F])}
let falsePlanes=[],truePlanes=[];
for(let j=0;j<t;j++){let b=1+2*j,c=b+1,edges=[[0,b],[b,c],[c,0]],plus;
for(let [i,k] of edges){let sp=add("plus"+i+"_"+k,1,neg(sum(axis(i),axis(k)))),sm=add("minus"+i+"_"+k,0,sum(neg(axis(i)),axis(k)));R.push([x[i],x[k],sp],[x[i],xb[k],sm]);truePlanes.push([x[i],x[k],sp,sm]);if(i===0)plus=sp}
let barplus=add("barplus"+j,0,neg(V[plus]));R.push([plus,barplus,F]);let u=add("u"+j,0,neg(sum(V[plus],axis(c)))),up=add("up"+j,1,neg(sum(V[barplus],axis(c))));R.push([plus,x[c],u],[barplus,x[c],up]);falsePlanes.push([plus,x[c],u,up]);}
let m=names.length, r_R=rankZ(R,m),r_2=rank2(R,m),p_R=rankZ([...R,[F],[P]],m),p_2=rank2([...R,[F],[P]],m);
let unique=new Set(R.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size,deg=Array(m).fill(0);for(let row of R)for(let i of row)deg[i]++;
let projective=v=>{let j=v.findIndex(x=>x);if(j<0)return "zero";let d=v.reduce((a,x)=>Number(gcd(BigInt(a),BigInt(x))),0);return v.map(x=>x/d*(v[j]<0?-1:1)).join(",")},count=(arr)=>new Set(arr.map(i=>projective(V[i]))).size;
let checks={t,labels:m,rows:R.length,unique,exact:R.every(r=>new Set(r).size===3&&r.reduce((a,i)=>a+bits[i],0)===1),rankR:r_R,rankGF2:r_2,pinnedRankR:p_R,pinnedRankGF2:p_2,normalIdentities:R.every(r=>zero().every((_,j)=>r.reduce((a,i)=>a+V[i][j],0)===0)),trueFour:truePlanes.every(z=>count(z)===4),falseFour:falsePlanes.every(z=>count(z)===4),degreeMin:Math.min(...deg),degreeMax:Math.max(...deg),N0:21*R.length};
if(m!==13*t+6||R.length!==11*t+4||unique!==R.length||!checks.exact||r_R!==R.length||r_2!==R.length||p_R!==R.length+1||p_2!==R.length+1||!checks.normalIdentities||!checks.trueFour||!checks.falseFour)throw Error(JSON.stringify(checks));
return checks}
return [run(2),run(5)];})());
