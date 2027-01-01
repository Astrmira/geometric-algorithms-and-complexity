
"use strict";
function ck(x,m=""){if(!x)throw Error(m)}
function det(A){let a=A.map(r=>r.map(BigInt)),n=a.length,s=1n,p0=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&!a[j][i])j++;if(j===n)return 0n;if(j!==i){[a[i],a[j]]=[a[j],a[i]];s=-s}let p=a[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)a[j][k]=(a[j][k]*p-a[j][i]*a[i][k])/p0;for(let j=i+1;j<n;j++)a[j][i]=0n;p0=p}return s*a[n-1][n-1]}
function comb(A,k){let out=[];function rec(i,b){if(b.length===k){out.push(b.slice());return}for(let j=i;j<=A.length-k+b.length;j++){b.push(A[j]);rec(j+1,b);b.pop()}}rec(0,[]);return out}
function range(n){return Array.from({length:n},(_,i)=>i)}
function sign(z){return z<0n?-1:z>0n?1:0}
function key(a){return a.join(",")}
function parity(x){return x%2?-1:1}

function checkStock(H,group){let n=H.length,d=H[0].length-1,S=range(n),m=new Map(),ct={bases:0,withinBases:0,facetSideTests:0,facets:0,withinFacetTests:0},within={};for(let I of comb(S,d+1)){let sg=sign(det(I.map(i=>H[i])));ck(sg!==0,"full GP");m.set(key(I),sg);ct.bases++;if(I.every(i=>group[i]===group[I[0]])){let g=group[I[0]];if(within[g]!==undefined)ck(within[g]===sg,"homogeneous interval");else within[g]=sg;ct.withinBases++}}
let ro={},col=[];for(let g of group){if(ro[g]===undefined)ro[g]=0;col.push(2*g+(ro[g]++%2))}
let facets=[];for(let F of comb(S,d)){let sg=0,good=true;for(let j of S)if(!F.includes(j)){let I=[...F,j].sort((a,b)=>a-b),v=m.get(key(I))*parity(F.filter(i=>i>j).length);ct.facetSideTests++;if(sg&&sg!==v)good=false;else sg=v}if(good){facets.push(F);ct.facets++;ck(new Set(F.map(i=>col[i])).size>1,"weak coloring");if(F.every(i=>group[i]===group[F[0]])){let G=S.filter(i=>group[i]===group[F[0]]),ix=F.map(i=>G.indexOf(i)),ok=ix.some((v,j)=>j&&v===ix[j-1]+1);ck(ok,"cyclic facet adjacency");ct.withinFacetTests++}}}
return {n,d,groups:ro,withinSigns:within,counts:ct,colors:new Set(col).size,largestColor:Math.max(...[...new Set(col)].map(g=>col.filter(c=>c===g).length))}}
function polyBank(){let q=7000n,H=[],group=[],tlist=[];for(let [lo,hi] of [[-3,-2],[-2,-1],[-1,1],[1,2],[2,3]]){let g=group.length/6;for(let i=0;i<6;i++){let x=BigInt(lo)*q+BigInt(i+1)*BigInt(hi-lo)*1000n+BigInt((17*(H.length+1)**2)%199);let t=x,den=q**8n,y=3n*t**8n-70n*t**6n*q**2n+840n*t**4n*q**4n;ck(BigInt(lo)*q<x&&x<BigInt(hi)*q);H.push([den,t*q**7n,t*t*q**6n,t**3n*q**5n,y]);group.push(g);tlist.push(String(x))}}
let r=checkStock(H,group);r.sampleDen=String(q);r.sampleNumerators=tlist;return r}
function sphereBank(){let q=10000n,H=[],group=[],tlist=[];for(let [lo,hi] of [[-19000,-3000],[-2300,2300],[3000,19000]]){let g=group.length/6;for(let i=0;i<6;i++){let t=BigInt(lo+Math.floor((i+1)*(hi-lo)/7)+(17*(H.length+1)**2)%43);ck((15n*t*t>q*q)===(g!==1));let D=q**3n,P=[t*q*q,t*t*q,t*t*t-t*q*q],h=P.reduce((s,x)=>s+x*x,0n),row=[D*D+h,...P.map(x=>2n*D*x),h-D*D];ck(row[0]*row[0]===row.slice(1).reduce((s,x)=>s+x*x,0n));H.push(row);group.push(g);tlist.push(String(t))}}
let r=checkStock(H,group);r.sampleDen=String(q);r.sampleNumerators=tlist;r.sphereChecks=H.length;return r}

console.log(JSON.stringify([polyBank(),sphereBank()],null,2));
