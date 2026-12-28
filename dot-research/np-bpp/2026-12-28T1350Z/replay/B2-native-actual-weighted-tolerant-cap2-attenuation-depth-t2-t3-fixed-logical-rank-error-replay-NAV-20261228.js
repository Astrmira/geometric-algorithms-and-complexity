// Fixed logical attenuation controls t=2,3; physical counts analytic, no raw compiler/lift.
console.log((()=>{
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function rankZ(rows,n){let A=rows.map(row=>{let v=Array(n).fill(0n);for(const i of row)v[i]++;return v});let k=0;for(let j=0;j<n&&k<A.length;j++){let p=A.findIndex((r,i)=>i>=k&&r[j]!==0n);if(p<0)continue;[A[k],A[p]]=[A[p],A[k]];for(let i=k+1;i<A.length;i++)if(A[i][j]){let a=A[k][j],b=A[i][j];A[i]=A[i].map((v,l)=>a*v-b*A[k][l]);let g=A[i].reduce(gcd,0n);if(g>1n)A[i]=A[i].map(v=>v/g)}k++}return k}
function rank2(rows,n){let A=rows.map(r=>r.reduce((s,j)=>s^(1n<<BigInt(j)),0n));let k=0;for(let j=0;j<n&&k<A.length;j++){const e=1n<<BigInt(j);let p=A.findIndex((x,i)=>i>=k&&(x&e)!==0n);if(p<0)continue;[A[k],A[p]]=[A[p],A[k]];for(let i=k+1;i<A.length;i++)if(A[i]&e)A[i]^=A[k];k++}return k}
function run(t){let m=3**t,D=3n**BigInt(t),V=[],B=[],R=[],names=[],range=[];const add=(name,v,b,r=0n)=>{let i=V.length;V.push(v);B.push(b);names.push(name);range.push(r);return i};let f=add("f",0n,0),g=add("g",0n,0),h=add("h",0n,0),p=add("P",D,1);R.push([p,f,g],[p,g,h],[p,h,f]);
let a=add("a",0n,0),ab=add("abar",D,1),b=add("b",0n,0),bb=add("bbar",D,1),c=add("c",D,0),cb=add("cbar",0n,1);R.push([a,ab,f],[b,bb,f],[c,cb,f]);
let v=add("v",0n,0),vb=add("vbar",D,1);R.push([a,b,vb],[v,vb,f]);
let zbar=cb,last;
for(let i=1;i<=t;i++){let r=3n**BigInt(t-i),pi=add("p"+i,r,0,r),qi=add("q"+i,r,0,r),bp=add("barp"+i,D-r,1,r),si=add("s"+i,2n*r,0,2n*r),bs=add("bars"+i,D-2n*r,1,2n*r);R.push([pi,bp,f],[qi,bp,f],[pi,qi,bs],[si,bs,f],[si,pi,zbar]);zbar=bp;last=pi}
let high=[];for(let j=0;j<m;j++){let u=add("u"+j,1n,0,1n),bu=add("baru"+j,D-1n,1,1n);R.push([v,last,bu],[u,bu,f]);high.push(u,bu)}
let n=V.length,deg=Array(n).fill(0);for(let row of R)for(let i of row)deg[i]++;
let rounded=V.map(x=>+(2n*x>=D)),bad=[],q=[0,0,0,0];for(let row of R){let j=row.reduce((s,i)=>s+rounded[i],0);q[j]++;if(j!==1)bad.push(row.map(i=>names[i]))}
let Bnum=3n*range.reduce((z,r,i)=>z+r*BigInt(deg[i]),0n);let Bhnum=3n*high.reduce((z,i)=>z+range[i]*BigInt(deg[i]),0n);let result={t,m,logicalLabels:n,logicalRows:R.length,distinct:new Set(R.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size,exactReference:R.every(r=>r.reduce((z,i)=>z+B[i],0)===1&&new Set(r).size===3),realRank:rankZ(R,n),gf2Rank:rank2(R,n),pinRankR:rankZ([...R,[f],[p]],n),pinRankGF2:rank2([...R,[f],[p]],n),trueRealRows:R.every(r=>r.reduce((z,i)=>z+V[i],0n)===D),roundedLogicalCounts:q,bad,highOwnerRows:R.filter(r=>r.some(i=>high.includes(i))).length,Bnumerator:String(Bnum),Bdenominator:String(2n*D),BhighNumerator:String(Bhnum),N0:21*R.length,compiledW:7*R.length-1,compiledD:3};
if(n!==12+5*t+2*m||R.length!==8+5*t+2*m||result.realRank!==R.length||result.gf2Rank!==R.length||result.pinRankR!==R.length+1||result.pinRankGF2!==R.length+1||!result.exactReference||!result.trueRealRows||bad.length!==1||q[0]!==1||result.highOwnerRows!==2*m||Bnum>24n*D+12n*BigInt(m))throw Error(JSON.stringify(result));return result}
return [run(2),run(3)];})());
