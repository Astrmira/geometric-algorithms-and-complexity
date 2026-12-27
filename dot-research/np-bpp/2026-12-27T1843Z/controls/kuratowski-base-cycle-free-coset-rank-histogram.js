'use strict';
// Small base-graph projected cycle polar controls, not high-girth source stocks.
function rank(rows,n){let a=rows.slice(),r=0;for(let j=0;j<n;j++){let i=r;while(i<a.length&&!(a[i]&(1<<j)))i++;if(i===a.length)continue;[a[i],a[r]]=[a[r],a[i]];for(let k=r+1;k<a.length;k++)if(a[k]&(1<<j))a[k]^=a[r];r++}return r}
const parity=x=>{let p=0;for(;x;x&=x-1)p^=1;return p};
function control(name,n,E){
 const m=E.length,cycle=[];for(let x=1;x<1<<m;x++){let u=0;for(let i=0;i<m;i++)if(x&(1<<i)){let[a,b]=E[i];u^=(1<<a)^(1<<b)}if(!u&&rank([...cycle,x],m)>cycle.length)cycle.push(x)}
 const d=cycle.length,coords=[];for(let i=0;i<d;i++)for(let j=i+1;j<d;j++)coords.push([i,j]);
 const wedge=(e,f)=>coords.reduce((u,[i,j],k)=>u|(((((cycle[i]>>e)&1)&((cycle[j]>>f)&1))^(((cycle[i]>>f)&1)&((cycle[j]>>e)&1)))<<k),0);
 let A0=0,L=[];for(let e=0;e<m;e++)for(let f=e+1;f<m;f++){const a=E[e],b=E[f],v=wedge(e,f);
  if(a.some(x=>b.includes(x))){if(rank([...L,v],coords.length)>L.length)L.push(v)}else if((a[0]<b[0]&&b[0]<a[1]&&a[1]<b[1])||(b[0]<a[0]&&a[0]<b[1]&&b[1]<a[1]))A0^=v}
 const arank=x=>{const rows=Array(d).fill(0);for(let i=0;i<coords.length;i++)if(x&(1<<i)){const[a,b]=coords[i];rows[a]|=1<<b;rows[b]|=1<<a}return rank(rows,d)};
 let hist0=Array(d+1).fill(0),hist1=Array(d+1).fill(0);for(let t=0;t<1<<L.length;t++){const v=L.reduce((a,x,i)=>a^((t&(1<<i))?x:0),0);hist0[arank(v)]++;hist1[arank(A0^v)]++}
 if(hist1[0]!==0)throw Error("target zero rank possible");
 return {name,cycles:d,alternatingCoordinates:coords.length,freeRank:L.length,targetRank:arank(A0),freeRankHistogram:hist0,cosetRankHistogram:hist1,minTargetRank:hist1.findIndex(x=>x>0),allPass:true}
}
const E5=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)E5.push([i,j]);const E33=[];for(let i=0;i<3;i++)for(let j=3;j<6;j++)E33.push([i,j]);
const o=[control("K5",5,E5),control("K3,3",6,E33)];if(typeof console!=="undefined")console.log(JSON.stringify(o,null,2));o;
