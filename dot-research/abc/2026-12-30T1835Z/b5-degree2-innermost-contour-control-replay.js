"use strict";
const output=(()=>{
const ck=(x,m)=>{if(!x)throw Error(m)};
function nc(n){if(!n)return[[]];let R=[];for(let j=1;j<n;j+=2)for(let A of ncMemo(j-1))for(let B of ncMemo(n-j-1))R.push([[0,j],...A.map(([a,b])=>[a+1,b+1]),...B.map(([a,b])=>[a+j+1,b+j+1])]);return R;}
const memo=new Map();function ncMemo(n){if(!memo.has(n))memo.set(n,nc(n));return memo.get(n);}
let rows=[],total={patterns:0,matchings:0,adjacentPairs:0,allAdjacentAtLeafBearing:0,leaflessAdjacent:0};for(let h=2;h<=6;h++){
 let agg={h,patterns:0,matchings:0,adjacentPairs:0,allAdjacentAtLeafBearing:0,leaflessAdjacent:0};
 function rec(counts){if(counts.length<h){for(let k=0;k<=2;k++)rec(counts.concat(k));return;}
 let slots=[],B=[];for(let i=0;i<h;i++){slots.push("A"+i);if(i===0){}B[i]=new Set(["A"+i,"A"+((i+1)%h)]);for(let k=0;k<counts[i];k++){let x="L"+i+":"+k;slots.push(x);B[i].add(x);}}
 let n=slots.length;if(n%2||n>12)return;agg.patterns++;let P=ncMemo(n);
 for(let M of P){agg.matchings++;let seen=new Set(M.flat());ck(M.length*2===n&&seen.size===n,"perfect matching");for(let [a,b]of M)for(let [c,d]of M)if(a!==c&&a!==d&&b!==c&&b!==d)ck(!((a<c&&c<b&&b<d)||(c<a&&a<d&&d<b)),"crossing");let consecutive=M.filter(([a,b])=>b-a===1||b-a===n-1);ck(consecutive.length>0,"no adjacent match");agg.adjacentPairs+=consecutive.length;let zero=false;for(let [a,b]of consecutive){let q=B.findIndex(L=>L.has(slots[a])&&L.has(slots[b]));ck(q>=0,"adjacent no shared B neighbor");if(counts[q]===0)zero=true;}if(zero)agg.leaflessAdjacent++;else agg.allAdjacentAtLeafBearing++;
 }}
 rec([]);rows.push(agg);for(let k of Object.keys(total))total[k]+=agg[k];
}
const example={cycle:["A0","B0","A1","B1","A2","B2","A3","B3"],insideLeaves:{B0:["L0"],B2:["L2"]},insideOrder:["A0","L0","A1","A2","L2","A3"],insideM:[["A0","A3"],["L0","L2"],["A1","A2"]],outsideM:[["B0","B1"],["B2","B3"]],doubleFibres:["B1","B3"]};
let N=new Map(example.cycle.map((x,i)=>[x,new Set([example.cycle[(i+7)%8],example.cycle[(i+1)%8]])]));for(let [q,L]of Object.entries(example.insideLeaves))for(let l of L){N.get(q).add(l);N.set(l,new Set([q]));}for(let [a,b]of example.insideM)if(N.get(a)&&N.get(b)){let U=[...N.get(a)].filter(x=>N.get(b).has(x));for(let q of U)ck(example.doubleFibres.includes(q),"unexpected center");}
return {rows,total,example};
})();console.log(JSON.stringify(output));