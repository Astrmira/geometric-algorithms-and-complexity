// Pure coverage-mask / bank-placement proofs; no physical inventory.
'use strict';const assert=require('node:assert/strict');
const sub=(x,y)=>(x&y)===x,pop=x=>{let n=0;while(x){x&=x-1;n++}return n},maj=(x,y,z)=>(x&y)|(x&z)|(y&z);
const maxs=F=>F.filter(x=>!F.some(y=>x!==y&&sub(x,y)));
function covered(mask,M){return M.some(m=>sub(mask,m))}
function pairOK(mask,M,n){for(let i=0;i<n;i++)if((mask>>i)&1){if(!covered(1<<i,M))return false;for(let j=i+1;j<n;j++)if(((mask>>j)&1)&&!covered((1<<i)|(1<<j),M))return false;}return true}
let familyChecks=[];
for(let n of [3,4]){let down=0,bij=0,pairs=0,trips=0;for(let g=1;g<(1<<(1<<n));g++){
 let F=Array.from({length:1<<n},(_,i)=>i).filter(i=>g>>i&1);if(F.some(x=>!Array.from({length:1<<n},(_,i)=>i).every(y=>!sub(y,x)||((g>>y)&1))))continue;
 down++;let M=maxs(F),good=true;for(let a of M)for(let b of M)for(let c of M){trips++;if(!covered(maj(a,b,c),M))good=false;}
 let pair=true;for(let x=0;x<(1<<n);x++){pairs++;if(pairOK(x,M,n)!==covered(x,M))pair=false;}
 assert.equal(good,pair);if(good)bij++;
}familyChecks.push({n,down,bij,pairs,trips})}
// Pure actual-style expensive GF3 projections, cheap rank-one ray banks on three leaf terminal star.
function rank(rows,p){let a=rows.map(r=>r.map(x=>((x%p)+p)%p));if(!a.length)return 0;let k=0;for(let j=0;j<a[0].length&&k<a.length;j++){let i=k;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[i],a[k]]=[a[k],a[i]];let v=1;while(a[k][j]*v%p!==1)v++;a[k]=a[k].map(x=>x*v%p);for(let i=k+1;i<a.length;i++)if(a[i][j]){let x=a[i][j];a[i]=a[i].map((v,j)=>(v-x*a[k][j]+p*p)%p)}k++;}return k}
const e=[[1,0,0],[0,1,0],[0,0,1]],owners=[[1,1,0],[0,1,1],[1,0,1]],m=owners.length;
const menus=[];for(let cut=0;cut<3;cut++){let raw=[];for(let bank of e){let mask=0;for(let i=0;i<m;i++){let L=owners[i].map((x,j)=>j===cut?0:x),R=owners[i].map((x,j)=>j===cut?x:0);if(rank([bank,L],3)<=1)mask|=1<<(2*i);if(rank([bank,R],3)<=1)mask|=1<<(2*i+1)}raw.push(mask)}menus.push(maxs([...new Set(raw)]));}
for(let M of menus)for(let a of M)for(let b of M)for(let c of M)assert(covered(maj(a,b,c),M));
// root vertex0, terminal vertices1,2,3.
function requirements(placements,paid,cut){let z=0;placements.forEach((v,i)=>{if(!paid.has(i))z|=1<<(2*i+(v===cut+1?0:1));});return z}
let placements=0,pass=0,pairProofs=0,menuComb=0,bankCompatible=0;
for(let x=0;x<4**m;x++){let z=x,v=[];for(let i=0;i<m;i++){v.push(z%4);z=Math.floor(z/4)}placements++;let A=menus.every((M,e)=>covered(requirements(v,new Set(),e),M)),B=menus.every((M,e)=>pairOK(requirements(v,new Set(),e),M,2*m));assert.equal(A,B);pairProofs++;if(A)pass++;}
for(let a of menus[0])for(let b of menus[1])for(let c of menus[2]){menuComb++;let M=[a,b,c],ok=owners.every((_,i)=>[0,1,2,3].some(v=>M.every((mask,k)=>mask&(1<<(2*i+(v===k+1?0:1))))));if(ok)bankCompatible++}
assert(pass>0&&bankCompatible>0);
// Non-bijunctive cheap rank-one coverage: three ray banks span pairs of three expensive axes.
const non=[3,5,6];assert(!covered(maj(...non),non));assert(pairOK(7,non,3));
// Fixed two physical placement choices; enumerate variable deletion and indicator clause cost.
const opts=[[1,2],[2,3],[1,3]],prices=[2,3,5];let clauses=[],pairCtr=0;
for(let i=0;i<m;i++)for(let a=0;a<2;a++){
 for(let cut=0;cut<3;cut++){let bit=1<<(2*i+(opts[i][a]===cut+1?0:1));if(!covered(bit,menus[cut]))clauses.push([[i,1-a]])}
 for(let j=i+1;j<m;j++)for(let b=0;b<2;b++)for(let cut=0;cut<3;cut++){let must=(1<<(2*i+(opts[i][a]===cut+1?0:1)))|(1<<(2*j+(opts[j][b]===cut+1?0:1)));if(!covered(must,menus[cut]))clauses.push([[i,1-a],[j,1-b]]);pairCtr++}
}
let paidOpt=Infinity,indicatorOpt=Infinity,delChecks=0,indChecks=0;for(let P=0;P<1<<m;P++)for(let A=0;A<1<<m;A++){
 let paid=new Set(Array.from({length:m},(_,i)=>i).filter(i=>P>>i&1)),v=opts.map((a,i)=>a[A>>i&1]),actual=menus.every((M,e)=>covered(requirements(v,paid,e),M)),bool=clauses.every(cl=>cl.some(([i,val])=>paid.has(i)||((A>>i)&1)===val));assert.equal(actual,bool);delChecks++;if(actual)paidOpt=Math.min(paidOpt,[...paid].reduce((s,i)=>s+prices[i],0));}
for(let A=0;A<1<<(2*m);A++){if(!clauses.every(c=>c.some(([i,v])=>A>>(2*i+v)&1)))continue;let cost=0;for(let i=0;i<m;i++)if(((A>>(2*i))&3)===3)cost+=prices[i];indicatorOpt=Math.min(indicatorOpt,cost);indChecks++}
assert.equal(paidOpt,indicatorOpt);
console.log(JSON.stringify({familyChecks,menus,placements,pass,pairProofs,menuComb,bankCompatible,non,paidOpt,indicatorOpt,delChecks,indChecks,pairCtr}));
