/* Pure-poset mixed-contact structure; exact small posets and path-width controls. */
const ck=(x,m)=>{if(!x)throw Error(m)},pc=x=>{let c=0;while(x){x&=x-1;c++}return c};
function posets(n){
 let a=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j)a.push([i,j]);
 let seen=new Set(),out=[];
 for(let m=0;m<1<<a.length;m++){let R=Array.from({length:n},(_,i)=>1<<i);for(let k=0;k<a.length;k++)if(m&(1<<k)){let [i,j]=a[k];R[i]|=1<<j}
  for(let k=0;k<n;k++)for(let i=0;i<n;i++)if(R[i]&(1<<k))R[i]|=R[k];
  if(R.some((s,i)=>R.some((q,j)=>i!==j&&(s&(1<<j))&&(q&(1<<i)))))continue;
  let key=R.join(',');if(!seen.has(key)){seen.add(key);out.push(R)}
 }
 return out
}
function worlds(R,n){let W=0;for(let x=0;x<1<<n;x++)if(R.every((s,i)=>!(x&(1<<i))||((x&s)===s)))W|=1<<x;return W}
function patterns(n,W){let P=[];for(let p=0;p<3**n;p++){let z=p,yes=0,no=0;for(let i=0;i<n;i++){let d=z%3;z=Math.floor(z/3);if(d===1)yes|=1<<i;else if(d===0)no|=1<<i}
 let S=0;for(let x=0;x<1<<n;x++)if((W&(1<<x))&&(x&yes)===yes&&!(x&no))S|=1<<x;if(S)P.push({yes,no,S})}return P}
let total={posets:0,families:0,pathFamilies:0,cycleFamilies:0,remainingTraceChecks:0,boxPairChecks:0,comparableReductions:0,cycleReductions:0};
for(let n=1;n<=4;n++)for(let R of posets(n)){
 total.posets++;let W=worlds(R,n),P=patterns(n,W),mixed=P.filter(q=>pc(q.yes)===1&&pc(q.no)===1).map(q=>({...q,p:31-Math.clz32(q.yes),q:31-Math.clz32(q.no)}));
 function check(F,U){
  total.families++;let out=Array(n).fill(-1),inc=Array(n).fill(-1);
  for(let z of F){ck(out[z.p]===-1&&inc[z.q]===-1,'distinct literal endpoints');out[z.p]=z.q;inc[z.q]=z.p}
  if(F.some(z=>R[z.q]&(1<<z.p))){
   // A comparable mixed cut may be removed and the two coordinates identified.
   for(let z of F)if(R[z.q]&(1<<z.p)){let residual=0;for(let x=0;x<1<<n;x++)if((W&(1<<x))&&(((x>>z.p)^(x>>z.q))&1)===0)residual|=1<<x;
    for(let y of F)if(y!==z)ck((y.S&residual)===y.S,'comparable removal trace');total.comparableReductions++}
   return
  }
  let seen=new Set(),paths=[];
  for(let i=0;i<n;i++)if(inc[i]===-1){let P=[],v=i;while(v>=0){ck(!seen.has(v),'path repeats');seen.add(v);P.push(v);v=out[v]}paths.push(P)}
  let hasCycle=false;
  for(let i=0;i<n;i++)if(!seen.has(i)){
   let P=[],v=i;do{seen.add(v);P.push(v);v=out[v]}while(v!==i);ck(P.length===2||P.length===3,'long mixed cycle impossible');
   hasCycle=true;
   let Ucycle=0,CS=F.filter(z=>P.includes(z.p));for(let z of CS)Ucycle|=z.S;
   for(let x=0;x<1<<n;x++)if((W&(1<<x))&&!(Ucycle&(1<<x)))ck(P.every(v=>((x>>v)&1)===((x>>P[0])&1)),'cycle residual equality');
   for(let z of F)if(!CS.includes(z))ck(!(z.S&Ucycle),'remaining cycle trace disjoint');total.cycleReductions++
  }
  if(hasCycle){total.cycleFamilies++;return}
  total.pathFamilies++;
  for(let P of paths)for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){
   if(j-i>=3)ck(R[P[i]]&(1<<P[j]),'far path comparability');
   if(P.length>=4&&j-i===2)ck(!(R[P[j]]&(1<<P[i])),'backward gap two impossible')
  }
  let rem=P.filter(z=>!(z.S&U)),boxes=[];
  for(let z of rem){
   let B=[];for(let path of paths){let cuts=new Set(),state=path.map(v=>{let s=0;for(let x=0;x<1<<n;x++)if(z.S&(1<<x))s|=1<<((x>>v)&1);return s===1?0:s===2?1:2});
    let h=state.findIndex(v=>v!==0);if(h<0)h=state.length;for(let i=h+1;i<state.length;i++)ck(state[i]===1,'forced cut suffix');
    for(let x=0;x<1<<n;x++)if(z.S&(1<<x)){let a=path.map(v=>(x>>v)&1);ck(a.every((v,i)=>i===0||a[i-1]<=v),'remaining path monotone');cuts.add(a.filter(v=>v===0).length)}
    let C=[...cuts].sort((a,b)=>a-b);ck(C.length<=2&&(C.length===1||C[1]===C[0]+1),'adjacent-cut projection');B.push(C)
   }
   boxes.push({S:z.S,B});total.remainingTraceChecks++
  }
  for(let i=0;i<boxes.length;i++)for(let j=i+1;j<boxes.length;j++)if(!(boxes[i].S&boxes[j].S)){
   ck(boxes[i].B.some((C,k)=>C.every(v=>!boxes[j].B[k].includes(v))),'disjoint full cut boxes');total.boxPairChecks++
  }
 }
 function rec(start,U,F){check(F,U);for(let i=start;i<mixed.length;i++)if(!(U&mixed[i].S))rec(i+1,U|mixed[i].S,F.concat(mixed[i]))}
 rec(0,0,[])
}
// Explicit thick-threshold poset on a directed support path: all forward
// comparisons of distance >=3. Its allowed words are enumerated without 2^k.
let thick=[];
for(let k=3;k<=64;k++){
 let W=[];
 for(let cut=0;cut<=k;cut++)W.push('0'.repeat(cut)+'1'.repeat(k-cut));
 for(let i=0;i<k;i++)for(let j=i+1;j<k&&j<=i+2;j++)for(let mid=0;mid<2**(j-i-1);mid++){
  let z=j-i-1?String(mid):'';W.push('0'.repeat(i)+'1'+z+'0'+'1'.repeat(k-j-1))
 }
 ck(new Set(W).size===W.length&&W.length===4*k-4,'thick cut count');
 let desc=Array(k-1).fill(0),mono=0;
 for(let x of W){let D=[];for(let i=0;i<k;i++){if(i+1<k&&x[i]==='1'&&x[i+1]==='0')D.push(i);for(let j=i+3;j<k;j++)ck(!(x[i]==='1'&&x[j]==='0'),'far poset order')}
  ck(D.length<=1,'unique path descent');if(!D.length)mono++;else desc[D[0]]++
 }
 ck(mono===k+1&&desc.every(v=>v>0),'cut remainder');
 thick.push({k,allowed:W.length,descentLabels:k-1,remainingMono:mono,maxDisjointWithAllDescents:mono+k-1})
}
console.log(JSON.stringify({total,thick},null,2));