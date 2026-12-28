// Fixed logical chain controls t=2,4, no raw compiler/lift.
console.log((()=>{
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function rankZ(rows,n){let A=rows.map(row=>{let v=Array(n).fill(0n);for(const i of row)v[i]++;return v});let k=0;for(let j=0;j<n&&k<A.length;j++){let p=A.findIndex((r,i)=>i>=k&&r[j]!==0n);if(p<0)continue;[A[k],A[p]]=[A[p],A[k]];for(let i=k+1;i<A.length;i++)if(A[i][j]){let a=A[k][j],b=A[i][j];A[i]=A[i].map((x,l)=>a*x-b*A[k][l]);let g=A[i].reduce(gcd,0n);if(g>1n)A[i]=A[i].map(x=>x/g)}k++}return k}
function rank2(rows,n){let A=rows.map(r=>r.reduce((s,j)=>s^(1n<<BigInt(j)),0n));let k=0;for(let j=0;j<n&&k<A.length;j++){const e=1n<<BigInt(j);let p=A.findIndex((x,i)=>i>=k&&(x&e)!==0n);if(p<0)continue;[A[k],A[p]]=[A[p],A[k]];for(let i=k+1;i<A.length;i++)if(A[i]&e)A[i]^=A[k];k++}return k}
function rankVec(rows,n){let A=rows.map(v=>v.map(BigInt));let k=0;for(let j=0;j<n&&k<A.length;j++){let p=A.findIndex((r,i)=>i>=k&&r[j]!==0n);if(p<0)continue;[A[k],A[p]]=[A[p],A[k]];for(let i=k+1;i<A.length;i++)if(A[i][j]){let a=A[k][j],b=A[i][j];A[i]=A[i].map((x,l)=>a*x-b*A[k][l]);let g=A[i].reduce(gcd,0n);if(g>1n)A[i]=A[i].map(x=>x/g)}k++}return k}
function run(t){let n=2*t+1,R=[],V=[],bits=[],names=[],zero=()=>Array(n).fill(0),ax=i=>zero().map((_,j)=>+(j===i)),neg=a=>a.map(x=>-x),sum=(a,b)=>a.map((x,j)=>x+b[j]);
let add=(name,v,b)=>{let i=V.length;V.push(v);bits.push(b);names.push(name);return i};
let f=add("f",zero(),0),g=add("g",zero(),0),h=add("h",zero(),0),p=add("P",zero(),1);R.push([p,f,g],[p,g,h],[p,h,f]);
let z=Array.from({length:t+1},(_,i)=>add("z"+i,ax(i),0)),w=Array.from({length:t},(_,i)=>add("w"+i,ax(t+1+i),0));
let groups=[];
for(let j=0;j<t;j++){let a=z[j],b=z[j+1],c=w[j],v=[sum(V[a],V[b]),sum(V[a],V[c]),sum(V[b],V[c]),sum(sum(V[a],V[b]),V[c])],ds=[],bs=[];
for(let k=0;k<4;k++){ds.push(add("d"+j+"_"+k,v[k],0));bs.push(add("bar"+j+"_"+k,neg(v[k]),1));R.push([ds[k],bs[k],f])}
R.push([a,b,bs[0]],[a,c,bs[1]],[b,c,bs[2]],[a,ds[2],bs[3]],[b,ds[1],bs[3]],[c,ds[0],bs[3]]);
groups.push([...(j===0?[a,b]:[b]),c,...ds])}
let m=V.length,active=groups.flat(),dim=rankVec(active.map(i=>V[i]),n),maxPlane=0;
for(let i=0;i<active.length;i++)for(let j=i+1;j<active.length;j++){let plane=active.filter(k=>rankVec([V[active[i]],V[active[j]],V[k]],n)===2);maxPlane=Math.max(maxPlane,plane.length)}
let prefixWidths=[];for(let j=1;j<t;j++){let A=groups.slice(0,j).flat(),B=groups.slice(j).flat();prefixWidths.push(rankVec(A.map(i=>V[i]),n)+rankVec(B.map(i=>V[i]),n)-dim)}
let result={t,labels:m,rows:R.length,distinct:new Set(R.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size,exact:R.every(r=>r.reduce((a,i)=>a+bits[i],0)===1&&new Set(r).size===3),rankR:rankZ(R,m),rankGF2:rank2(R,m),pinnedRankR:rankZ([...R,[f],[p]],m),pinnedRankGF2:rank2([...R,[f],[p]],m),normalIdentities:R.every(r=>zero().every((_,j)=>r.reduce((a,i)=>a+V[i][j],0)===0)),activeLines:active.length,activeRank:dim,maxPlane,prefixWidths,blockRankMax:Math.max(...groups.map(g=>rankVec(g.map(i=>V[i]),n))),N0:21*R.length};
if(m!==10*t+5||R.length!==10*t+3||result.rankR!==8*t+3||result.rankGF2!==8*t+3||result.pinnedRankR!==8*t+4||result.pinnedRankGF2!==8*t+4||!result.exact||!result.normalIdentities||maxPlane!==3||prefixWidths.some(x=>x!==1)||result.blockRankMax!==3||dim!==n)throw Error(JSON.stringify(result));return result}
return [run(2),run(4)];})());
