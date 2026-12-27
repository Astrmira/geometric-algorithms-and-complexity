'use strict';
// Actual signed NAE Fano owner graph determinant soft witness partition at t=0,1/3,1.
const lines=[];for(let a=1;a<=7;a++)for(let b=a+1;b<=7;b++){const r=[a-1,b-1,(a^b)-1].sort((x,y)=>x-y);if(!lines.some(z=>z.join(",")===r.join(",")))lines.push(r)}
function det(A){let n=A.length,M=A.map(r=>r.slice()),sign=1n,prev=1n;for(let k=0;k<n-1;k++){let i=k;while(i<n&&M[i][k]===0n)i++;if(i===n)return 0n;if(i!==k){[M[i],M[k]]=[M[k],M[i]];sign=-sign}const p=M[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){const a=M[i][j]*p-M[i][k]*M[k][j];if(a%prev!==0n)throw Error("nonexact Bareiss");M[i][j]=a/prev}for(let i=k+1;i<n;i++)M[i][k]=0n;prev=p}return sign*M[n-1][n-1]}
function test(flip){const F=lines.map((r,j)=>r.map((v,k)=>[v,flip&&j===0&&k===0?0:1])),owner=Array(7).fill(-1);function aug(f,s){for(const[v]of F[f])if(!s[v]){s[v]=1;if(owner[v]<0||aug(owner[v],s)){owner[v]=f;return true}}return false}for(let i=0;i<7;i++)if(!aug(i,Array(7).fill(0)))throw Error("Hall");const owned=Array(7);owner.forEach((f,v)=>owned[f]=v);
 const arcs=F.map((r,i)=>{const a=r.find(([v])=>v===owned[i])[1];return r.filter(([v])=>v!==owned[i]).map(([v,b])=>[owner[v],1^a^b])});
 let cycles=0;for(let s=0;s<7;s++){function dfs(v,seen,len){for(const[w]of arcs[v]){if(w===s){if((len+1)%2===0)throw Error("not τ=-1 signable");cycles++}else if(w>s&&!(seen&(1<<w)))dfs(w,seen|(1<<w),len+1)}}dfs(s,1<<s,0)}
 const out=[];for(const[p,d]of [[0n,1n],[1n,3n],[1n,1n]]){const A=Array.from({length:7},(_,i)=>Array.from({length:7},(_,j)=>i===j?2n*d+2n*p:0n));for(let i=0;i<7;i++)for(const[j,c]of arcs[i])A[i][j]+=c?-d:d;
 let sum=0n;for(let w=0;w<128;w++){let prod=1n;const x=v=>(w>>v)&1;for(let i=0;i<7;i++){const v=owned[i],a=F[i].find(([u])=>u===v)[1],truth=+(x(v)===a),opp=F[i].filter(([u])=>u!==v).reduce((s,[u,b])=>s+Number(+(x(u)===b)!==truth),0);prod*=p+d*BigInt(opp)}sum+=prod}
 const value=det(A);if(value!==sum)throw Error("det mismatch");out.push({t:String(p)+"/"+String(d),exactNumerator:String(sum),denominator:String(d**7n),determinantNumerator:String(value),allPass:true})}
 return {signedYES:flip,ownerCycleCount:cycles,signing:"tau=-1 all arcs",all128TruthWords:true,controls:out,allPass:true}}
const o=[test(false),test(true)];if(typeof console!=="undefined")console.log(JSON.stringify(o,null,2));o;
