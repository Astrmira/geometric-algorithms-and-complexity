'use strict';
// Native N45 projected core six actual row/column defect truth tables on 16 valid odd charts.
const D=Array(6).fill(0);for(let s=0;s<16;s++){const u=s&1,v=(s>>1)&1,w=(s>>2)&1,z=(s>>3)&1;const g=[u,v,1^u^v,w,z,1^w^z,1^u^w,1^v^z,1^u^v^w^z];for(let i=0;i<3;i++){if(g[3*i]+g[3*i+1]+g[3*i+2]===3)D[i]|=1<<s;if(g[i]+g[i+3]+g[i+6]===3)D[3+i]|=1<<s}}
const setspan=G=>{let S=new Set([0]);for(const g of G)for(const x of [...S])S.add(x^g);return [...S]};const L=setspan(D),dim=Math.log2(L.length),sr=D.map(s=>Math.log2(new Set(L.map(x=>x&s)).size));
function potential(U){let sum=0,covers=0;const W=setspan(U);for(let r=0;r<6;r++){const S=new Set(W.map(x=>x&D[r]));if(S.has(D[r]))covers++;else sum+=2**(sr[r]-Math.log2(S.size)-1)}return {sum,covers}}
const P=D[0]^D[1]^D[2],U=[D[0],D[1]^D[2]],one=potential([P]),individual=[potential([U[0]]),potential([U[1]])],combo=potential(U);if(one.covers!==6||combo.covers!==6||individual.some(x=>x.covers===6))throw Error("span-cover example");
let B=[],steps=[];while(potential(B).sum){const before=potential(B),all=L.map(p=>[p,potential([...B,p])]),sum=all.reduce((a,[p,v])=>a+v.sum,0);if(sum*2!==before.sum*L.length)throw Error("not exact halving");all.sort((a,b)=>a[1].sum-b[1].sum||a[0]-b[0]);B.push(all[0][0]);steps.push({before,after:all[0][1],uniformExpected:sum/L.length})}
const out={actualSixDefectTruthTables:D,spanDimension:dim,restrictionRanks:sr,singleParity:one,individualMasks:individual,spanOfTwo:combo,greedyHalvingSteps:steps,allPass:true};if(typeof console!=="undefined")console.log(JSON.stringify(out,null,2));out;
