// Fixed logical analytic carrier replay, no raw compiler/lift generated.
console.log((()=>{
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function rankZ(rows,n){let A=rows.map(r=>Array.from({length:n},(_,j)=>BigInt(r.filter(i=>i===j).length)));let k=0;for(let j=0;j<n&&k<A.length;j++){let p=A.findIndex((r,i)=>i>=k&&r[j]!==0n);if(p<0)continue;[A[k],A[p]]=[A[p],A[k]];for(let i=k+1;i<A.length;i++)if(A[i][j]){let a=A[k][j],b=A[i][j];A[i]=A[i].map((x,l)=>a*x-b*A[k][l]);let g=A[i].reduce(gcd,0n);if(g>1n)A[i]=A[i].map(x=>x/g)}k++}return k}
function rank2(rows,n){let A=rows.map(r=>r.reduce((s,j)=>s^(1n<<BigInt(j)),0n));let k=0;for(let j=0;j<n&&k<A.length;j++){const e=1n<<BigInt(j);let p=A.findIndex((x,i)=>i>=k&&(x&e)!==0n);if(p<0)continue;[A[k],A[p]]=[A[p],A[k]];for(let i=k+1;i<A.length;i++)if(A[i]&e)A[i]^=A[k];k++}return k}
let id=(s,i,j)=>9*s+3*i+j, U=[1,0,1], c=[1,-2,4], old=[], bits=Array(27), V=Array(27);
for(let i=0;i<3;i++)for(let j=0;j<3;j++){bits[id(0,i,j)]=U[i];bits[id(1,i,j)]=U[i];bits[id(2,i,j)]=1-U[j];V[id(0,i,j)]=[c[i],c[j],0];V[id(1,i,j)]=[0,-c[i],c[j]];V[id(2,i,j)]=[-c[j],0,-c[i]]}
for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++)old.push([id(0,i,j),id(1,j,k),id(2,k,i)]);
for(let s=0;s<3;s++)for(let i=0;i<2;i++)for(let j=0;j<2;j++)old.push([id(s,i,j),id(s,i,j+1),id(s,i+1,j)]);
let pos=[], counts=[0,0,0,0], f=54,g=55,h=56,p=57;
for(let row of old){let q=row.reduce((z,j)=>z+bits[j],0);counts[q]++;if(q!==1&&q!==2)throw Error("bad signed control");pos.push(row.map(j=>q===1?j:j+27))}
for(let i=0;i<27;i++)pos.push([i,i+27,f]);pos.push([p,f,g],[p,g,h],[p,h,f]);
let pb=[...bits,...bits.map(x=>1-x),0,0,0,1], deg=Array(58).fill(0);for(let row of pos)for(let i of row)deg[i]++;
let uniqPos=new Set(pos.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size;
let uniqOld=new Set(old.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size;
let normalOld=old.every(row=>[0,1,2].every(j=>row.reduce((s,i)=>s+V[i][j],0)===0));
let normalPos=[...V,...V.map(v=>v.map(x=>-x)),[0,0,0],[0,0,0],[0,0,0],[0,0,0]];
let normalPin=pos.every(row=>[0,1,2].every(j=>row.reduce((s,i)=>s+normalPos[i][j],0)===0));
let proj=V.map(v=>{let j=v.findIndex(x=>x!==0);let g=v.reduce((z,x)=>Number(gcd(BigInt(z),BigInt(x))),0), sign=v[j]<0?-1:1;return v.map(x=>x/g*sign).join(",")});
let planeCounts=[0,1,2].map(s=>new Set(proj.slice(9*s,9*s+9)).size);
let pinned=[...pos,[f],[p]];
let result={oldRows:old.length,oldDistinct:uniqOld,oldCounts:counts,oldRankR:rankZ(old,27),oldRankGF2:rank2(old,27),normalOld,positiveRows:pos.length,positiveDistinct:uniqPos,positiveArity:pos.every(r=>r.length===3&&new Set(r).size===3),allExact:pos.every(r=>r.reduce((s,i)=>s+pb[i],0)===1),degreeMin:Math.min(...deg),degreeMax:Math.max(...deg),degreeSum:deg.reduce((a,b)=>a+b,0),positiveRankR:rankZ(pos,58),positiveRankGF2:rank2(pos,58),rankPinnedR:rankZ(pinned,58),rankPinnedGF2:rank2(pinned,58),normalPin,planeCounts,noPureAxes:V.every(v=>v.filter(x=>x).length===2),compiledN0:21*pos.length};
if(JSON.stringify(result)!==JSON.stringify({oldRows:39,oldDistinct:39,oldCounts:[0,15,24,0],oldRankR:24,oldRankGF2:24,normalOld:true,positiveRows:69,positiveDistinct:69,positiveArity:true,allExact:true,degreeMin:1,degreeMax:29,degreeSum:207,positiveRankR:54,positiveRankGF2:54,rankPinnedR:55,rankPinnedGF2:55,normalPin:true,planeCounts:[5,5,5],noPureAxes:true,compiledN0:1449}))throw Error(JSON.stringify(result));
return result;})());
