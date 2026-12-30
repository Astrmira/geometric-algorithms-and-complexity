
const assert=(x,m)=>{if(!x)throw Error(m)},sg=x=>x>0n?1:x<0n?-1:0,cmp=(a,b)=>sg(a[0]*b[1]-b[0]*a[1]),rat=(a,b)=>b<0n?[-a,-b]:[a,b];
function replay(stock){
 let P=stock.lines.map(x=>x.map(BigInt)),n=P.length,events=Array.from({length:n},()=>[]),ranks=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  let a=P[i],b=P[j],x=rat(b[1]-a[1],a[0]-b[0]),y=a[0]*x[0]+a[1]*x[1],less=0,tie=0;
  for(let p of P){let z=p[0]*x[0]+p[1]*x[1]-y;ranks++;if(z<0n)less++;else if(!z)tie++;}assert(tie===2,'triple tie');
  let key=i+','+j,r=less+1;events[i].push({j,x,D:b[0]>a[0],r,key});events[j].push({j:i,x,D:a[0]>b[0],r,key});
 }
 let hull=new Set,orig=[];for(let i=0;i<n;i++){let E=events[i].sort((a,b)=>cmp(a.x,b.x)),d0=E.filter(e=>e.D).length,d=d0,min=d,v=Array(8).fill(0),g=Array(8).fill(0);for(let j=0;j<8;j++)if(d<=j)v[j]++;
  for(let k=0;k<E.length;k++){let e=E[k],old=d;d+=e.D?-1:1;min=Math.min(min,d);assert(e.r===Math.max(old,d),'rank/depth');if(e.D&&d<8){v[d]++;if(k&&!E[k-1].D)g[d]++;}}
  if(min===0)hull.add(i);orig.push({d0,min,v,g});
 }
 let res=[];
 for(let K=2;K<=Math.min(8,n);K++){
  let loads=Array(K).fill(0),as=Array(K).fill(0),gs=Array(K).fill(0),markChecks=0,lowChecks=0,pathChecks=0,seen=new Set;
  for(let i=0;i<n;i++){
   let E=events[i],downs=E.filter(x=>x.D),ups=E.filter(x=>!x.D),keep=new Set([...downs.slice(-K),...ups.slice(0,K)]),T=Array.from({length:Math.max(0,K-downs.length)},()=>({D:true,artificial:true})).concat(E.filter(e=>keep.has(e)),Array.from({length:Math.max(0,K-ups.length)},()=>({D:false,artificial:true})));
   assert(T.length===2*K,'path length');let path=T.map(e=>e.D?'D':'U').join(''),d=K,v=Array(K).fill(0),g=Array(K).fill(0),state=[K],r=[];
   for(let j=0;j<T.length;j++){let old=d;d+=T[j].D?-1:1;state.push(d);r.push(Math.max(old,d));if(T[j].D&&d<K){v[d]++;if(j&&!T[j-1].D)g[d]++;}}
   assert(v.every((x,j)=>x===orig[i].v[j])&&g.every((x,j)=>x===orig[i].g[j]),'component truncation');
   assert(2*v[K-1]+v[K-2]-g[K-1]<=K+1,'direct single rank charge');
   for(let j=0;j<K;j++){as[j]+=v[j];gs[j]+=g[j];}
   if(hull.has(i)){assert(path==='D'.repeat(K)+'U'.repeat(K),'top1 path');continue;}
   assert(!state.includes(0),'non-top1 artificial zero');let mk=T.map((e,j)=>!e.artificial&&hull.has(e.j)?j:-1).filter(j=>j>=0),Dmark=mk.filter(j=>T[j].D).pop()??-1,Umark=mk.find(j=>!T[j].D)??-1;
   for(let j=0;j<state.length;j++)if(state[j]<K){assert(Dmark>=j||(Umark>=0&&Umark<j),'marked low state uncovered');lowChecks++}
   for(let j of [Dmark,Umark])if(j>=0&&r[j]<=K){assert(!T[j].artificial&&T[j].r===r[j],'marked low rank real');assert(!seen.has(T[j].key),'same crossing twice');seen.add(T[j].key);loads[r[j]-1]++;markChecks++;}
   pathChecks++;
  }
  assert(loads.every(x=>x<=2*hull.size),'mark capacity');for(let j=1;j<K;j++)assert(gs[j]<=as[j-1]&&2*as[j]<=(j+2)*n,'simple-gap/single-rank upper');
  res.push({K,as,gs,loads,markChecks,lowChecks,pathChecks});
 }
 return {label:stock.label,n,ranks,hull:hull.size,res}
}

const fs=require('fs'),stocks=process.argv.slice(2).flatMap(f=>JSON.parse(fs.readFileSync(f,'utf8')));console.log(JSON.stringify(stocks.map(replay),null,2));
