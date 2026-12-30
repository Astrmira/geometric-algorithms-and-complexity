const fs=require('fs')
function check(rows){
 let cnt=0
 for(let [w,D,T,C,G] of rows){
  for(let j=0;j<w.length-1;j++){
   let X=w[j],Y=w[j+1]
   if(w.indexOf(Y)>=j+1||w.lastIndexOf(X)<=j)continue
   let p=C[X.charCodeAt(0)-65].map(BigInt),q=C[Y.charCodeAt(0)-65].map(BigInt)
   let a=p[3]-q[3],b=p[2]-q[2],c=p[1]-q[1]
   if(!(a<0n&&b*b-3n*a*c>0n))throw Error(w)
   cnt++
  }
 }
 return cnt
}
let banks=0,eligibleAdj=0
for(let f of process.argv.slice(2)){let rows=JSON.parse(fs.readFileSync(f,'utf8'));banks+=rows.length;eligibleAdj+=check(rows)}
let momentCurve=[]
for(let m of [4,8,16,32,64]){
 let P=Array.from({length:2*m+1},(_,i)=>i-m),pairs=new Set()
 for(let a of P)for(let b of P)if(a!==b){
  let v=2*a*a+a*b+2*b*b;if(v<=0)throw Error('nonnegative norm')
  let bp=-a/2-b
  if(Number.isInteger(bp)&&bp!==a&&bp!==b&&Math.abs(bp)<=m){
   if(v!==2*a*a+a*bp+2*bp*bp)throw Error('norm symmetry')
   pairs.add([Math.min(a,b),Math.max(a,b)].join(','))
  }
 }
 momentCurve.push({N:P.length,negative_norm_bad_colors:pairs.size,total:P.length*(P.length-1)/2})
}
console.log(JSON.stringify({banks,eligibleAdj,momentCurve}))
