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
const H=crypto.createHash('sha256')
for(let n=2;n<=6;n++){
 let {visits,leaves,max}=enumerate(n),sandwiches=0,firstLast=0,distinctDonor=0,internalAdj=0
 for(let w of max){
  let maxBy=new Map(),pairs=new Set()
  for(let i=1;i<w.length-1;i++)if(w[i-1]===w[i+1]){
   let x=w[i],h=w[i-1];sandwiches++
   if(w.indexOf(x)!==i&&w.lastIndexOf(x)!==i)throw Error('interior sandwich')
   firstLast++
   let p=x+h;if(pairs.has(p))throw Error('repeat donor')
   pairs.add(p);distinctDonor++
   maxBy.set(x,(maxBy.get(x)||0)+1)
   if(maxBy.get(x)>2)throw Error('too many')
  }
  for(let i=0;i<w.length-1;i++){
   let x=w[i],y=w[i+1]
   if(w.indexOf(x)===i||w.lastIndexOf(x)===i||w.indexOf(y)===i+1||w.lastIndexOf(y)===i+1)continue
   internalAdj++
   if(!(w.indexOf(y)<w.indexOf(x)&&w.lastIndexOf(y)<w.lastIndexOf(x)))throw Error('first/last order')
  }
 }
 let d={n,maximal_words:max.length,visits,append_maximal_leaves:leaves,sandwiches,firstLast,distinctDonor,internalAdj}
 let s=JSON.stringify(d);H.update(s);console.log(s)
}
console.log(JSON.stringify({sha256:H.digest('hex')}))
