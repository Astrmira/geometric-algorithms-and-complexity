
function valid(w){let A=[...new Set(w)];for(let i=1;i<w.length;i++)if(w[i]===w[i-1])return false;for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){let r=0,p='';for(let x of w)if((x===A[i]||x===A[j])&&x!==p){r++;p=x}if(r>4)return false}return true}
let count=0,eq=0,large=0,linkEdges=0;
function test(w){
 let A=[...new Set(w)],G=new Map(A.map(x=>[x,new Set()])),first={},last={};for(let i=0;i<w.length;i++){if(first[w[i]]===undefined)first[w[i]]=i;last[w[i]]=i;if(i){G.get(w[i]).add(w[i-1]);G.get(w[i-1]).add(w[i])}}
 let E=[...G.values()].reduce((s,g)=>s+g.size,0)/2;
 if(w.length!==E+2*A.length-1)return false;
 let a=w[0],N=[...G.get(a)],lastA=last[a],NG=new Map(N.map(x=>[x,[...G.get(x)].filter(y=>G.get(a).has(y))]));
 for(let x of N){if(first[x]===0||w[first[x]-1]!==a)throw Error('first neighbor');
  let pr=[...w.slice(0,lastA)].flatMap((z,i)=>z===x?[i]:[]);
  if(!pr.length||[...w.slice(pr[0],pr.at(-1)+1)].includes(a))throw Error('gap');
 }
 let seen=new Set();for(let v of N){if(seen.has(v))continue;let q=[v];seen.add(v);let s=0,e=0;while(q.length){let x=q.pop();s++;e+=NG.get(x).length;for(let y of NG.get(x))if(!seen.has(y)){seen.add(y);q.push(y)}}if(e/2!==s-1)throw Error('cycle '+w);linkEdges+=e/2}
 return true;
}
function rec(w,n,L){if(w.length){count++;if(test(w))eq++}if(w.length===L)return;let A=[...new Set(w)];for(let c of A.concat(A.length<n?[String.fromCharCode(65+A.length)]:[])){if(valid(w+c))rec(w+c,n,L)}}
rec('',5,12)
let S=JSON.parse(process.argv[2]??process.argv[1]);for(let w of S){if(!valid(w)||!test(w))throw Error('large equality');large++}
console.log(JSON.stringify({smallWords:count,equalityWords:eq,largeEqualityWords:large,linkEdgesChecked:linkEdges,match:true}));
