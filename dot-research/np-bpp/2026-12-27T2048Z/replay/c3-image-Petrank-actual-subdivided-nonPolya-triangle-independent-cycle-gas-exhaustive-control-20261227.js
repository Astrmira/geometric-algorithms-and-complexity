// Fixed L=2,3 actual subdivided bidirected triangle owner graphs.
// All independent option policies enumerated; ordinary acyclic determinant via Bareiss.
function detBareiss(A){
  A=A.map(r=>r.slice());let prev=1n,sign=1n;
  for(let k=0;k<A.length-1;k++){
    let p=k;while(p<A.length&&A[p][k]===0n)p++;
    if(p===A.length)return 0n;
    if(p!==k){[A[k],A[p]]=[A[p],A[k]];sign=-sign;}
    const x=A[k][k];
    for(let i=k+1;i<A.length;i++){
      for(let j=k+1;j<A.length;j++)A[i][j]=(A[i][j]*x-A[i][k]*A[k][j])/prev;
      A[i][k]=0n;
    }prev=x;
  }
  return sign*A[A.length-1][A.length-1];
}
const res=[];
for(const L of [2,3]){
  const opts=[[],[],[]];let next=3;
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j){
    const chain=[i];for(let z=1;z<L;z++){chain.push(next++);opts.push([]);}
    chain.push(j);for(let z=0;z<chain.length-1;z++)opts[chain[z]].push(chain[z+1]);
  }
  let f=0;for(let i=3;i<opts.length;i++){opts[i].push(-1-f);f++;}
  const n=opts.length,A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?2n:0n));
  for(let i=0;i<n;i++)for(let j of opts[i])if(j>=0)A[i][j]-=1n;
  const d=detBareiss(A),counts={zero:0,even:0,odd:0,tilt:0,maxC:0};
  for(let mask=0;mask<(1<<n);mask++){
    const dest=opts.map((o,i)=>o[(mask>>i)&1]),visited=new Uint8Array(n);let c=0,bad=false;
    for(let i=0;i<n;i++)if(!visited[i]){
      let u=i;const path=[],seen=new Map();
      while(u>=0&&!visited[u]&&!seen.has(u)){seen.set(u,path.length);path.push(u);u=dest[u];}
      if(u>=0&&seen.has(u)){c++;if((path.length-seen.get(u))%2)bad=true;}
      for(const v of path)visited[v]=1;
    }
    if(!c)counts.zero++;else if(bad)counts.odd++;else counts.even++;
    if(!bad)counts.tilt+=2**c;counts.maxC=Math.max(counts.maxC,c);
  }
  if(BigInt(counts.zero)!==d)throw Error('acyclic determinant mismatch');
  res.push({L,n,f,total:1<<n,detNumer:String(d),counts,trueZ:String(BigInt(counts.tilt)*(1n<<BigInt(f)))});
}
console.log(JSON.stringify(res,null,2));
