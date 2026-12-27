'use strict';
// Synthetic GF2×GF4 holonomy sectors, each value sector modeled GF4.
function mul(a,b){let c=0;while(b){if(b&1)c^=a;b>>=1;a<<=1;if(a&4)a^=7}return c}
const inv=a=>[1,2,3].find(b=>mul(a,b)===1);
function rank(rows,n){let A=rows.map(r=>r.slice()),r=0;for(let j=0;j<n;j++){let i=r;while(i<A.length&&!A[i][j])i++;if(i===A.length)continue;[A[i],A[r]]=[A[r],A[i]];let v=inv(A[r][j]);A[r]=A[r].map(x=>mul(v,x));for(let i=r+1;i<A.length;i++)if(A[i][j]){let c=A[i][j];A[i]=A[i].map((x,k)=>x^mul(c,A[r][k]))}r++}return r}
function test(L){const n=2*L,e=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j))),add=(a,b,s=1)=>a.map((x,i)=>x^mul(s,b[i]));const factors=[],A=[],B=[];
 for(let b=0;b<L;b++){factors.push([e[2*b],e[2*b]],[e[2*b+1],e[2*b+1]],[add(e[2*b],e[2*b+1]),add(e[2*b],e[2*b+1])]);A.push(e[2*b],add(e[2*b],e[2*b+1]));B.push(e[2*b+1])}
 factors.push([add(e[0],e[1]),add(e[0],e[1],2)]);B.push(add(e[0],e[1],2));for(let b=0;b<L-1;b++){const r=add(e[2*b+1],e[2*b+2]);factors.push([r,r]);B.push(r)}
 if(rank(A,n)!==n||rank(B,n)!==n||factors.length!==4*L)throw Error("not matroid partition");const x=Array.from({length:n},(_,i)=>i%2?0:1),y=Array.from({length:n},(_,i)=>i%2?1:i===0?3:0),evalf=(z,a)=>a.reduce((s,v,i)=>s^mul(v,z[i]),0);if(A.some(a=>evalf(x,a)!==1)||B.some(a=>evalf(y,a)!==1)||factors.some(([a,b])=>!evalf(x,a)&&!evalf(y,b)))throw Error("backfill");
 return {L,actualFactors:factors.length,valueVariables:n,firstSectorRank:rank(A,n),secondSectorRank:rank(B,n),allAssignedNonzero:true,allFactorsNonzero:true,allPass:true}
}
const o=[1,2,4,8].map(test);if(typeof console!=="undefined")console.log(JSON.stringify(o,null,2));o;
