const fs=require('fs')
function ds(w,s=3){if([...w].some((c,i)=>i&&c===w[i-1]))return false;let A=[...new Set(w)];for(let i=0;i<A.length;i++)for(let j=0;j<i;j++){let l='',r=0;for(let c of w)if((c===A[i]||c===A[j])&&l!==c){r++;l=c}if(r>s+1)return false}return true}
function can(w){let M=new Map();return [...w].map(c=>{if(!M.has(c))M.set(c,String.fromCharCode(65+M.size));return M.get(c)}).join('')}
let memo=new Map(),visits=0
function old(w){
 w=can(w);if(memo.has(w))return memo.get(w);memo.set(w,false);visits++
 // Include direct <=2 occurrences, two DS2 blocks, and four partial permutations.
 if([...new Set(w)].every(a=>w.split(a).length<=3)){memo.set(w,true);return true}
 for(let i=0;i<=w.length;i++)if(ds(w.slice(0,i),2)&&ds(w.slice(i),2)){memo.set(w,true);return true}
 let k=1,s=new Set();for(let c of w){if(s.has(c)){k++;s=new Set()}s.add(c)}
 if(k<=4){memo.set(w,true);return true}
 // Proper recursive disjoint/single shared anchor gluing.
 for(let i=1;i<w.length;i++){
  let L=w.slice(0,i),R=w.slice(i),X=[...new Set(L)].filter(c=>R.includes(c));
  if(X.length>1)continue
  if(X.length){let x=X[0];if(L.at(-1)!==x)L+=x;if(R[0]!==x)R=x+R}
  if(L.length>=w.length||R.length>=w.length||!ds(L)||!ds(R))continue
  if(old(L)&&old(R)){memo.set(w,true);return true}
 }
 return false
}
let rows=fs.readFileSync(process.argv[2],'utf8').trim().split(/\n/).map(JSON.parse).filter(d=>d.word)
for(let d of rows){if(!ds(d.word)||old(d.word))throw Error(d.word)}
console.log(JSON.stringify({DS3_family_words:rows.length,prior_grammar_supported:0,recursive_states:visits}))
