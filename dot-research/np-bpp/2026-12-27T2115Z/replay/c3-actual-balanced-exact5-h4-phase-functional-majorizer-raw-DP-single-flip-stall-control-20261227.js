// Fixed h=4 actual proper balanced exact-five source; exact physical rows,
// explicit majority sign-token SDR; baseline-tight functional upper majorizer DP.
const h=4,rows=[],own=[],X=i=>i,A=i=>h+i,B=i=>2*h+i,lit=(i,b=1)=>b*(i+1);
function add(row,o=null){rows.push(row);own.push(o);}
for(let i=0;i<h;i++){
 add([lit(X(i)),lit(X((i+1)%h),-1),lit(A(i))],i===0?lit(A(i)):lit(X(i)));
 add([lit(X(i),-1),lit(X((i+1)%h)),lit(B(i))],lit(X(i),-1));
}
add([lit(X(0)),lit(X(1)),lit(X(2))],lit(X(0)));
const n0=3*h,cnt=Array.from({length:n0},()=>[0,0]);
for(const r of rows)for(const a of r)cnt[Math.abs(a)-1][a>0?0:1]++;
let next=n0;const pads=[],oldPad=new Set();
for(let i=0;i<n0;i++)for(const s of [1,-1]){
 const want=s===1?3:2,got=cnt[i][s===1?0:1];
 for(let z=got;z<want;z++){
  const f=next++,g=next++,o=(i>=h&&i!==A(0)&&s===1&&!oldPad.has(i))?lit(i):null;
  if(o!==null)oldPad.add(i);
  const ri=rows.length;add([lit(i,s),lit(f,-1),lit(g,-1)],o);pads.push({ri,f,g});
 }
}
function assignTriple(vs){
 const [u,v,w]=vs,F=[[lit(u),lit(v),lit(w,-1)],[lit(u,-1),lit(v),lit(w)],[lit(u),lit(v,-1),lit(w,-1)],[lit(u,-1),lit(v,-1),lit(w)]];
 const used=new Set(own.filter(o=>o!==null)),neg=vs.map(i=>lit(i,-1)).filter(o=>!used.has(o));
 let chosen=null;
 function dfs(k,a,taken){
  if(k===4){if(neg.every(o=>taken.has(o))){chosen=a.slice();return true;}return false;}
  for(const o of F[k].slice().sort((x,y)=>Math.abs(x)-Math.abs(y)||x-y)){
   if(!used.has(o)&&!taken.has(o)){taken.add(o);a.push(o);if(dfs(k+1,a,taken))return true;a.pop();taken.delete(o);}
  }
  return false;
 }
 if(!dfs(0,[],new Set()))throw Error('filler matching');
 for(let i=0;i<4;i++)add(F[i],chosen[i]);
}
for(let k=0;k<pads.length;k+=3){
 const pp=pads.slice(k,k+3);
 for(let j=0;j<3;j++)if(own[pp[j].ri]===null)own[pp[j].ri]=lit(j===0?pp[j].f:pp[j].g,-1);
 assignTriple(pp.map(p=>p.f));assignTriple(pp.map(p=>p.g));
}
const n=next,degree=Array.from({length:n},()=>[0,0]),used=new Set(),keys=new Set(),owned=Array.from({length:n},()=>[]);
for(let r=0;r<rows.length;r++){
 const rr=rows[r],key=rr.slice().sort((a,b)=>a-b).join(',');
 if(new Set(rr.map(Math.abs)).size!==3||keys.has(key))throw Error('proper distinct');keys.add(key);
 for(const a of rr)degree[Math.abs(a)-1][a>0?0:1]++;
 const o=own[r];if(!rr.includes(o)||used.has(o))throw Error('owner');used.add(o);owned[Math.abs(o)-1].push(r);
}
for(let i=0;i<n;i++){
 const want=i<n0?[3,2]:[2,3];if(degree[i][0]!==want[0]||degree[i][1]!==want[1])throw Error('balance');
 if(!used.has(lit(i,i<n0?1:-1)))throw Error('majority');
}
const trueL=(a,w)=>a>0?!!w[a-1]:!w[-a-1],rowtrue=(r,w)=>rows[r].some(a=>trueL(a,w));
const D=w=>rows.reduce((s,r,i)=>s+Number(!rowtrue(i,w)),0);
const zero=Array(n).fill(0),before=D(zero),single=[];
for(let i=0;i<n;i++){const w=zero.slice();w[i]=1;single.push(D(w));}
const owed=(i,b)=>owned[i].find(r=>((own[r]>0)?b===0:b===1));
// Select tight successors solely from the baseline, actual smallest-ID true
// witness or smallest alternative; comparator below does not affect this graph.
const succ=Array(n).fill(-1);
for(let i=0;i<n;i++){
 let r=owed(i,0);
 if(r!==undefined){
  const others=rows[r].filter(a=>Math.abs(a)!==i+1).sort((a,b)=>Math.abs(a)-Math.abs(b));
  const a=others.find(a=>trueL(a,zero))??others[0];succ[i]=Math.abs(a)-1;
 }else{
  r=owed(i,1);if(r!==undefined)succ[i]=Math.min(...rows[r].filter(a=>Math.abs(a)!==i+1).map(a=>Math.abs(a)-1));
 }
}
function g(i,b,y){
 const r=owed(i,b);if(r===undefined)return 0;
 const a=rows[r].find(a=>Math.abs(a)-1===succ[i]);
 return Number(!a||((a>0)?y===0:y===1));
}
const G=w=>succ.reduce((s,j,i)=>s+g(i,w[i],j<0?0:w[j]),0);
if(G(zero)!==before)throw Error('tight');
const comp=zero.slice();for(let i=0;i<h;i++)comp[i]=1;comp[A(0)]=1;
if(G(comp)||D(comp))throw Error('comparator');
const indeg=Array(n).fill(0);for(const j of succ)if(j>=0)indeg[j]++;
const acc=Array.from({length:n},()=>[0,0]),arg=Array(n),order=[],answer=Array(n).fill(-1),queue=[];
for(let i=0;i<n;i++)if(indeg[i]===0)queue.push(i);
let val=0;
for(let k=0;k<queue.length;k++){
 const i=queue[k],j=succ[i];order.push(i);
 if(j<0){const r=[acc[i][0]+g(i,0,0),acc[i][1]+g(i,1,0)];answer[i]=r[0]<=r[1]?0:1;val+=r[answer[i]];}
 else{
  arg[i]=[];
  for(let y=0;y<2;y++){const r=[acc[i][0]+g(i,0,y),acc[i][1]+g(i,1,y)];arg[i][y]=r[0]<=r[1]?0:1;acc[j][y]+=r[arg[i][y]];}
  if(--indeg[j]===0)queue.push(j);
 }
}
let cycles=0;
for(let v=0;v<n;v++)if(indeg[v]>0&&answer[v]===-1){
 const C=[v];for(let u=succ[v];u!==v;u=succ[u])C.push(u);cycles++;
 let best=Infinity,bb=null;
 for(let first=0;first<2;first++){
  let dp=[Infinity,Infinity];dp[first]=acc[C[0]][first];const prev=[];
  for(let k=1;k<C.length;k++){
   const d=[Infinity,Infinity];prev[k]=[];
   for(let y=0;y<2;y++)for(let x=0;x<2;x++){
    const z=dp[x]+g(C[k-1],x,y)+acc[C[k]][y];if(z<d[y]){d[y]=z;prev[k][y]=x;}
   }dp=d;
  }
  for(let last=0;last<2;last++){
   const z=dp[last]+g(C[C.length-1],last,first);
   if(z<best){best=z;bb=Array(C.length);bb[C.length-1]=last;for(let k=C.length-1;k>0;k--)bb[k-1]=prev[k][bb[k]];}
  }
 }
 val+=best;for(let k=0;k<C.length;k++)answer[C[k]]=bb[k];
}
for(let k=order.length-1;k>=0;k--){const i=order[k],j=succ[i];if(j>=0)answer[i]=arg[i][answer[j]];}
if(answer.some(x=>x<0)||G(answer)!==val||D(answer)>val)throw Error('DP');
console.log(JSON.stringify({h,n0,coreRows:2*h+1,n,m:rows.length,pads:pads.length,ownerNeg:own.filter(a=>a<0).length,
 majorityValid:true,beforeD:before,beforeG:G(zero),singleMin:Math.min(...single),singleGain:single.filter(x=>x<before).length,
 comparatorG:G(comp),cycles,dpG:val,dpD:D(answer),flips:answer.flatMap((b,i)=>b?[i]:[]),rows,own,succ,answer},null,2));
