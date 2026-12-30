const crypto=require('crypto')
function ds(w,s=3){
 if([...w].some((c,i)=>i&&c===w[i-1]))return false
 let A=[...new Set(w)]
 for(let i=0;i<A.length;i++)for(let j=0;j<i;j++){let l='',r=0;for(let c of w)if((c===A[i]||c===A[j])&&l!==c){l=c;r++}if(r>s+1)return false}
 return true
}
function maximal(w,n){
 for(let i=0;i<=w.length;i++)for(let j=0;j<n;j++){let c=String(j);if(c!==w[i]&&c!==w[i-1]&&ds(w.slice(0,i)+c+w.slice(i)))return false}return true
}
function enumerate(n){
 let visits=0,leaves=0,max=[]
 const N=n*n,R=new Uint8Array(N),L=new Int8Array(N);L.fill(-1)
 function rec(w,k,last){
  visits++
  let children=0
  for(let c=0;c<=Math.min(k,n-1);c++){
   if(c===last)continue
   let changes=[],ok=true
   for(let a=0;a<k;a++)if(a!==c){
    let i=Math.min(a,c)*n+Math.max(a,c),r=R[i],l=L[i]
    let nn=c===k?2:r+(l!==c?1:0)
    if(nn>4){ok=false;break}
    changes.push([i,r,l,nn])
   }
   if(!ok)continue
   for(let [i,r,l,nn] of changes){R[i]=nn;L[i]=c}
   children++;rec(w+c,k+(c===k?1:0),c)
   for(let [i,r,l,nn] of changes){R[i]=r;L[i]=l}
  }
  if(children===0&&k===n){leaves++;if(maximal(w,n))max.push(w)}
 }
 rec('',0,-1);return {visits,leaves,max}
}
function canonical(w){let A=new Map();return [...w].map(c=>{if(!A.has(c))A.set(c,String(A.size));return A.get(c)}).join('')}
function compress(w){return [...w].filter((c,i)=>!i||c!==w[i-1]).join('')}
const memo=new Map()
function direct(w){
 let A=[...new Set(w)]
 if(A.every(a=>w.split(a).length<=3))return 1
 for(let i=0;i<=w.length;i++)if(ds(w.slice(0,i),2)&&ds(w.slice(i),2))return 2
 let k=1,seen=new Set()
 for(let c of w){if(seen.has(c)){k++;seen=new Set()}seen.add(c)}
 if(k<=4)return 3
 return 0
}
function cover(w){
 w=canonical(compress(w));if(memo.has(w))return memo.get(w)
 let D=direct(w);if(D){memo.set(w,D);return D}
 for(let a of new Set(w)){
  let G=w.split(a),occ=new Map()
  for(let i=0;i<G.length;i++)for(let c of G[i]){
   if(!occ.has(c))occ.set(c,[])
   occ.get(c).push(i)
  }
  let shared=new Set([...occ].filter(([c,v])=>new Set(v).size>1).map(x=>x[0]))
  if([...shared].some(c=>occ.get(c).length!==2))continue
  if(G.every(g=>cover([...g].filter(c=>!shared.has(c)).join('')))){
   memo.set(w,4);return 4
  }
 }
 // disjoint-alphabet gluing as a known sufficient clause
 for(let i=1;i<w.length;i++){
  let a=w.slice(0,i),b=w.slice(i)
  if(![...new Set(a)].some(c=>b.includes(c))&&cover(a)&&cover(b)){memo.set(w,5);return 5}
 }
 memo.set(w,0);return 0
}
let H=crypto.createHash('sha256')
for(let n=3;n<=6;n++){
 let {visits,leaves,max}=enumerate(n),counts={},bad=[]
 for(let w of max){let c=cover(w);counts[c]=(counts[c]||0)+1;if(!c)bad.push(w)}
 let d={n,visits,append_maximal_leaves:leaves,maximal:max.length,counts,bad_sample:bad.slice(0,8),bad_min_length:bad.length?Math.min(...bad.map(w=>w.length)):null}
 let s=JSON.stringify(d);H.update(s);console.log(s)
}
console.log(JSON.stringify({sha256:H.digest('hex')}))
