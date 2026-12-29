
function auditProfile(N,target=5){
 const total=N.reduce((s,x)=>s+x,0),L=N.length,W=new Uint8Array(total),st=new Uint8Array(L),S=new Uint8Array(total*L);
 const choose=(A,k,fn)=>{let cur=[];function f(s){if(cur.length===k){fn([...cur]);return}for(let i=s;i<=A.length-(k-cur.length);i++){cur.push(A[i]);f(i+1);cur.pop()}}f(0)};
 const candidates=[];
 function collect(r,used,B){
  if(r===L){if(used===target)candidates.push(B.map(mask=>Uint8Array.from(mask)));return}
  let n=N[r],labels=Array.from({length:n},(_,i)=>i);
  for(let k=0;k<=Math.min(n,target-used);k++)choose(labels,k,A=>{
   if(n>1&&A.some(i=>A.includes((i+1)%n)))return;
   let mask=Array(n).fill(0);for(let i of A)mask[i]=1;
   collect(r+1,used+k,[...B,mask]);
  });
 }
 collect(0,0,[]);
 let count=0,fails=0,min=null,hist={},firstFail=null;
 function check(){
  st.fill(0);
  for(let j=0;j<total;j++){let r=W[j];st[r]=(st[r]+1)%N[r];for(let k=0;k<L;k++)S[L*j+k]=st[k]}
  let good=0;
  for(const C of candidates){let valid=true;for(let j=0;j<S.length;j+=L){let d=0;for(let k=0;k<L;k++)d+=C[k][S[j+k]];if(d>2){valid=false;break}}if(valid)good++}
  count++;if(min===null||good<min)min=good;hist[good]=(hist[good]||0)+1;if(!good){fails++;if(firstFail===null)firstFail=Array.from(W).join("")}
 }
 function place(r,positions,prevMin){
  if(r===L){check();return}
  choose(positions,N[r],A=>{
   if(r>1&&N[r]===N[r-1]&&A[0]<=prevMin)return;
   for(let i of A)W[i]=r;
   place(r+1,positions.filter(i=>!A.includes(i)),A[0]);
  });
 }
 if(candidates.length){let rest=Array.from({length:total-1},(_,i)=>i+1);
  choose(rest,N[0]-1,A=>{W[0]=0;for(let i of A)W[i]=0;place(1,rest.filter(i=>!A.includes(i)),-1)});
 }
 return {N,choices:candidates.length,count,failCount:fails,min,firstFail,freq:hist};
}

function audit(R){
 const assert=(x,s)=>{if(!x)throw Error(s)},actual=[];
 for(const X of R.partitions){
  let counts={one:0,two:0,three:0,residual:0},residual=[],total=0;
  for(let a=X.N;a>=1;a--)for(let b=a;b>=0;b--)for(let c=b;c>=0;c--)for(let d=c;d>=0;d--)if(a+b+c+d===X.N){
   total++;let k=Math.floor(a/2),l=Math.floor(b/2),type=a-Math.ceil(a/3)>=5?"one":k+l>=5?"two":c>=2&&k+l>=4&&(1+Math.floor((a+b)/c))*k*l<a*b?"three":"residual";counts[type]++;if(type==="residual")residual.push([a,b,c,d].filter(x=>x>0))
  }
  assert(total===X.partitions&&JSON.stringify(counts)===JSON.stringify(X.counts)&&JSON.stringify(residual)===JSON.stringify(X.residual),"partition replay mismatch");
 }
 const freqEq=(a,b)=>Object.entries(a).every(([k,v])=>b[k]===v)&&Object.entries(b).every(([k,v])=>a[k]===v);
 for(const C of [...R.census14,...R.census13,...R.census12]){
  let X=auditProfile(C.N);
  assert(X.count===C.count&&X.choices===C.choices&&X.failCount===C.failCount&&X.min===C.min&&freqEq(X.freq,C.freq),"word replay mismatch "+C.N);
  actual.push({N:X.N,choices:X.choices,count:X.count,min:X.min,failCount:X.failCount});
 }
 const rings=R.real.rings,offset=[],bounds=[];let n=0;
 for(let [r,L0] of rings.entries()){
  offset.push(n);n+=L0.length;let L=[...L0].sort((a,b)=>a-b);
  for(let i=0;i<L.length;i++){let next=i+1<L.length?L[i+1]:L[0]+24;bounds.push({r,a:((L[i]+next)/2)%24})}
 }
 bounds.sort((a,b)=>a.a-b.a);assert(bounds.every((p,i)=>p.a===2*i),"unexpected real boundary spacing");
 let word=bounds.map(p=>p.r).join("");assert(word==="010203010203","wrong real failure word");
 const distance=(x,y)=>{let d=Math.abs(x-y);return Math.min(d,24-d)};
 const state=[];
 for(let i=0;i<12;i++){
  let S=[];for(let j=0;j<rings.length;j++){let L=rings[j].map((x,k)=>[distance(x,2*i+1),offset[j]+k]);L.sort((a,b)=>a[0]-b[0]);assert(L.every((p,k)=>k===0||L[k-1][0]<p[0]),"rank tie at open state");S.push(L.map(p=>p[1]))}
  state.push(S)
 }
 assert(JSON.stringify(state)===JSON.stringify(R.real.states),"different rank states");
 let hist={},min=100,total=0,indepChoices=0,indepSafe=0;
 const pop=m=>{let n=0;while(m){n+=m&1;m>>=1}return n};
 for(let m=0;m<1<<12;m++)if(pop(m)===5){
  let max=0;
  for(let S of state){let d=0;for(let L of S)for(let j of L){if(m&(1<<j))d++;else break}if(d>max)max=d}
  hist[max]=(hist[max]||0)+1;min=Math.min(min,max);total++;
  let indep=true;for(let [r,L] of rings.entries())for(let i=0;i<L.length;i++)if((m&(1<<(offset[r]+i)))&&(m&(1<<(offset[r]+(i+1)%L.length))))indep=false;
  if(indep){indepChoices++;if(max<=2)indepSafe++}
 }
 assert(total===R.real.choices&&min===R.real.min&&freqEq(hist,R.real.prefixHistogram)&&indepSafe===0,"prefix method replay mismatch");
 return {actual,real:{word,total,min,hist,indepChoices,indepSafe}};
}
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(audit(JSON.parse(require("fs").readFileSync(process.argv[2]||"results.json","utf8"))),null,2));