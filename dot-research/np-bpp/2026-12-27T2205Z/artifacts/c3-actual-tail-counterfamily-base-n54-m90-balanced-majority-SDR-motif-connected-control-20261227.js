// Fixed actual base for high-SOURCE-girth cover rare-tail theorem.
// Covers and disjoint fiber motifs proved mathematically; this replay verifies
// the proper balanced source, majority sign-token owners, allzero SAT, connectivity.
const n0=6,rows=[[-1,-2,-3],[1,-4,5]],own=[-1,1],lit=(i,b=1)=>b*(i+1);
const cnt=Array.from({length:n0},()=>[0,0]);
for(const r of rows)for(const a of r)cnt[Math.abs(a)-1][a>0?0:1]++;
let next=n0,pads=[];const oldPad=new Set();
for(let i=0;i<n0;i++)for(const s of [1,-1]){
 for(let z=cnt[i][s===1?0:1];z<(s===1?3:2);z++){
  const f=next++,g=next++,o=(i!==0&&s===1&&!oldPad.has(i))?lit(i):null;
  if(o!==null)oldPad.add(i);
  pads.push({i,ri:rows.length,f,g});rows.push([lit(i,s),lit(f,-1),lit(g,-1)]);own.push(o);
 }
}
const first=[pads.find(p=>p.i===5),pads.find(p=>p.i===0),pads.find(p=>p.i===1)];
pads=[...first,...pads.filter(p=>!first.includes(p))];
function assignTriple(vs){
 const [u,v,w]=vs,F=[[lit(u),lit(v),lit(w,-1)],[lit(u,-1),lit(v),lit(w)],[lit(u),lit(v,-1),lit(w,-1)],[lit(u,-1),lit(v,-1),lit(w)]];
 const used=new Set(own.filter(o=>o!==null)),neg=vs.map(i=>lit(i,-1)).filter(o=>!used.has(o));let chosen=null;
 function dfs(k,a,t){
  if(k===4){if(neg.every(o=>t.has(o))){chosen=a.slice();return true;}return false;}
  for(const o of F[k].slice().sort((x,y)=>Math.abs(x)-Math.abs(y)||x-y)){
   if(!used.has(o)&&!t.has(o)){t.add(o);a.push(o);if(dfs(k+1,a,t))return true;a.pop();t.delete(o);}
  }
  return false;
 }
 if(!dfs(0,[],new Set()))throw Error('filler');
 for(let i=0;i<4;i++){rows.push(F[i]);own.push(chosen[i]);}
}
for(let k=0;k<pads.length;k+=3){
 const pp=pads.slice(k,k+3);for(let j=0;j<3;j++)if(own[pp[j].ri]===null)own[pp[j].ri]=lit(j===0?pp[j].f:pp[j].g,-1);
 assignTriple(pp.map(p=>p.f));assignTriple(pp.map(p=>p.g));
}
const n=next,m=rows.length,degrees=Array.from({length:n},()=>[0,0]),used=new Set(),keys=new Set(),adj=Array.from({length:n+m},()=>[]);
for(let r=0;r<m;r++){
 const R=rows[r],key=R.slice().sort((a,b)=>a-b).join(',');
 if(new Set(R.map(Math.abs)).size!==3||keys.has(key)||!R.some(x=>x<0))throw Error('truth/proper');
 keys.add(key);
 for(const a of R){const i=Math.abs(a)-1;degrees[i][a>0?0:1]++;adj[i].push(n+r);adj[n+r].push(i);}
 if(!R.includes(own[r])||used.has(own[r]))throw Error('owner');used.add(own[r]);
}
for(let i=0;i<n;i++){
 const w=i<n0?[3,2]:[2,3];
 if(degrees[i][0]!==w[0]||degrees[i][1]!==w[1]||!used.has(lit(i,i<n0?1:-1)))throw Error('degree/majority');
}
const seen=new Set([0]),q=[0];for(let k=0;k<q.length;k++)for(const v of adj[q[k]])if(!seen.has(v)){seen.add(v);q.push(v);}
if(seen.size!==n+m)throw Error('not connected');
const tokens=[0,1,2,3].map(i=>rows.flatMap((r,k)=>Math.abs(own[k])===i+1?[own[k]]:[]));
console.log(JSON.stringify({n,m,pads:pads.length,allZeroD:0,connected:true,seen:seen.size,baseMotifOwnerTokens:tokens,cycleRank:3*m-(n+m)+1,rows,own},null,2));
