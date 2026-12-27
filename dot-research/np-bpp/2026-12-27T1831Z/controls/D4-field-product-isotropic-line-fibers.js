'use strict';
function gfMul(a,b,k,poly){let p=0;while(b){if(b&1)p^=a;b>>=1;a<<=1;if(a&(1<<k))a^=poly}return p}
const out=[];
for(const[k,poly]of [[2,7],[3,11],[4,19],[5,37]]){const q=1<<k;let maxFiber=0,minHits=q,checks=0;for(let target=1;target<q;target++){const roots=[];for(let X=0;X<q;X++)for(let Y=0;Y<q;Y++)if(gfMul(X,Y,k,poly)===target)roots.push([X,Y]);if(roots.length!==q-1)throw Error("field root count");for(let a=0;a<=q;a++){const bins=Array(q).fill(0);for(const[X,Y]of roots)bins[a===q?X:Y^gfMul(a,X,k,poly)]++;maxFiber=Math.max(maxFiber,...bins);const hits=bins.filter(c=>c>0).length;minHits=Math.min(minHits,hits);if(bins.some(c=>c>2)||2*hits<q-1)throw Error("line fiber bound");checks++}}
out.push({k,q,irreduciblePolynomial:poly,nonzeroTargetAndDirectionControls:checks,maxFiber,minHits,minSuccessProbability:minHits/q,allPass:true})}
if(typeof console!=="undefined")console.log(JSON.stringify(out,null,2));out;
