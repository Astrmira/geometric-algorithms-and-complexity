// Exact combinatorial controls for common-span even parity.
const crypto=require('crypto')
function generate(k){
 let A=Array.from({length:k},(_,i)=>String(i)),out=[],vis=0;
 function legalExtend(w,c){
  for(let a of A)if(a!==c){let last='',r=0;for(let x of w+c)if((x===a||x===c)&&x!==last){r++;last=x}if(r>3)return false}
  return true
 }
 function rec(w,mask,asc){
  vis++;
  if(asc>k-1)return;
  if(mask===(1<<k)-1&&asc===k-1)out.push(w)
  for(let a of A)if(a!==w.at(-1)&&legalExtend(w,a))
    rec(w+a,mask|(1<<Number(a)),asc+Number(w.length>0&&w.at(-1)<a))
 }
 rec('',0,0);return {out,vis,A}
}
function roots(w,A){
 return A.filter(a=>!A.some(b=>a!==b&&w.indexOf(b)<w.indexOf(a)&&w.lastIndexOf(a)<w.lastIndexOf(b))).sort((a,b)=>w.indexOf(a)-w.indexOf(b))
}
function code(w,A){
 let v=[]
 for(let i=0;i<A.length;i++)for(let j=0;j<i;j++){
  let a=A[j],b=A[i],f=-1,l=-1,r=0;
  for(let x of w)if((x===a||x===b)&&Number(x)!==l){if(f<0)f=Number(x);l=Number(x);r++}
  // Low bits run count, two endpoint values at fixed alphabet rank.
  v.push(r|(f<<2)|(l<<6))
 }
 return v
}
let H=crypto.createHash('sha256')
for(let k=2;k<=6;k++){
 let {out,vis,A}=generate(k),records=[],rootChecks=0
 for(let w of out){
  let rr=roots(w,A)
  if(rr[0]!==w[0]||rr.at(-1)!==w.at(-1))throw Error('root endpoint')
  for(let i=1;i<rr.length;i++)if(rr[i-1]>=rr[i])throw Error('root ascent')
  rootChecks+=rr.length
  records.push({w,rr,code:code(w,A)})
 }
 let compatible=0,pairs=0,ascending=0,middleParity=0
 if(k<=5){
  for(let L of records)for(let R of records){
   pairs++
   let ok=true
   for(let i=0;i<L.code.length;i++){
    let a=L.code[i],b=R.code[i];
    let r=(a&3)+(b&3)-Number((a>>6)===((b>>2)&15))
    if(r>4){ok=false;break}
   }
   if(!ok)continue
   compatible++
   let h=L.w.at(-1),j=R.w[0]
   if(!R.rr.includes(h)||!L.rr.includes(j))throw Error('cross-root')
   if(h<j)ascending++
  }
 }
 if(ascending)throw Error('ascent impossible')
 let s=JSON.stringify({k,max_ascent_words:out.length,dfs_visits:vis,root_checks:rootChecks,all_ordered_pairs:pairs,compatible_DS3_pairs:compatible,ascending_boundary_pairs:ascending})
 H.update(s);console.log(s)
}
console.log(JSON.stringify({sha256:H.digest('hex')}))
