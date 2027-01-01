function run() {
const gcd=(a,b)=>b?gcd(b,a%b):a, lcm=(a,b)=>a/gcd(a,b)*b;
const pc=x=>{let n=0;while(x){x&=x-1;n++}return n};
const bin=(n,k)=>{let x=1;for(let j=1;j<=k;j++)x=x*(n-j+1)/j;return x};
const add=(m,d,b,e,k=1)=>{let key=d+","+b+","+e;m.set(key,(m.get(key)||0)+k)};
const comp=(a,b)=>Array.from(new Set([...a.keys(),...b.keys()])).every(k=>a.get(k)===b.get(k));
function one(q,w){
 let L=1;for(let z of q)for(let a=1;a<=z;a++)L=lcm(L,a);
 let F=[];
 function enums(i,ms,dim,t){if(i===q.length){F.push({ms,dim,t});return}
  for(let m=1;m<1<<q[i];m++){let a=pc(m);enums(i+1,[...ms,m],dim+a-1,t+w[i]*L*(a-1)/a)}
 }
 enums(0,[],0,0);F.sort((a,b)=>a.t-b.t||a.dim-b.dim||a.ms.join(",").localeCompare(b.ms.join(",")));
 let idx=new Map(F.map((f,i)=>[f.ms.join(","),i]));
 let low=new Map(),cols=[],zeros=[],actual=new Map();
 for(let i=0;i<F.length;i++){
  let f=F[i],col=new Set();
  for(let j=0;j<q.length;j++)if(pc(f.ms[j])>1)for(let b=0;b<q[j];b++)if(f.ms[j]&(1<<b)){
   let g=f.ms.slice();g[j]^=1<<b;let k=idx.get(g.join(","));if(!(k<i))throw Error("boundary order");col.add(k)
  }
  while(col.size){let k=Math.max(...col);if(!low.has(k)){low.set(k,i);break}
   for(let j of cols[low.get(k)]){if(col.has(j))col.delete(j);else col.add(j)}
  }
  cols.push(col);if(col.size){let j=Math.max(...col);if(F[j].t<F[i].t)add(actual,F[j].dim,F[j].t,F[i].t)}
  else zeros.push(i)
 }
 for(let i of zeros)if(!low.has(i))add(actual,F[i].dim,F[i].t,"inf");
 let formula=new Map();
 function pick(i,D,B,g,mult){
  if(i===q.length){
   if(!g.length){add(formula,D,B,"inf",mult);return}
   g=g.slice().sort((a,b)=>a-b);let min=g.shift();
   for(let mask=0;mask<1<<g.length;mask++){let b=B,d=D;for(let j=0;j<g.length;j++)if(mask&(1<<j)){b+=g[j];d++}add(formula,d,b,b+min,mult)}return
  }
  pick(i+1,D,B,g,mult);
  for(let k=1;k<q[i];k++)pick(i+1,D+k-1,B+w[i]*L*(k-1)/k,[...g,w[i]*L/(k*(k+1))],mult*bin(q[i]-1,k))
 }
 pick(0,0,0,[],1);
 if(!comp(actual,formula))throw Error("mismatch "+JSON.stringify({q,w,act:[...actual],formula:[...formula]}));
 return {faces:F.length,bars:[...actual.values()].reduce((a,b)=>a+b,0),L,actual:[...actual].sort()}
}
let stocks=0,faces=0,bars=0,hash=0;
for(let d=1;d<=4;d++)for(let mask=0;mask<1<<d;mask++){
 const q=Array.from({length:d},(_,i)=>2+((mask>>i)&1));
 for(let mode=0;mode<4;mode++){
  const w=Array.from({length:d},(_,i)=>mode===0?1:mode===1?i+1:mode===2?2**i:([3,1,4,2][i]));
  const r=one(q,w);stocks++;faces+=r.faces;bars+=r.bars;
 }
}
return {stocks,faces,bars,example:one([3,3],[1,1])}
}
console.log(JSON.stringify(run()));
