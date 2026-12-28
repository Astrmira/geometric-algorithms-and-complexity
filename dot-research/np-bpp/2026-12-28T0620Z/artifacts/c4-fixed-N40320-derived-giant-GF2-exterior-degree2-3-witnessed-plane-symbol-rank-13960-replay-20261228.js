// Read-only replay from EXISTING decoded derived giant CNF/small-table JSON.
// No raw inventory, optimizer, or stock generation. Usage: node replay.js decoded.json
const fs=require('fs'), crypto=require('crypto');
const raw=fs.readFileSync(process.argv[2]);
if(raw.length!==301299||crypto.createHash('sha256').update(raw).digest('hex')!=='6df0298459654b98593094cddc8931561bdf34696095eedf288952b0f665b408')throw Error('derived source hash');
const g=JSON.parse(raw).giant,rn=g.root_normals.map(BigInt),n=243,d=115;
if(rn.length!==n||g.clauses_with_actual_provenance.length!==640)throw Error('length');
const groups=new Map();
for(const [clause,prov,mask] of g.clauses_with_actual_provenance){
 const ids=clause.map(z=>Math.abs(z)-1);
 if(ids.length!==3||ids[0]<0||ids[0]>=ids[1]||ids[1]>=ids[2]||ids[2]>=n||
    (rn[ids[0]]^rn[ids[1]]^rn[ids[2]])!==0n||
    clause.reduce((m,z,i)=>m+((z<0)?1<<i:0),0)!==mask)throw Error('actual plane clause');
 const key=ids.join(',');
 if(!groups.has(key))groups.set(key,{ids,masks:new Set(),prov});
 groups.get(key).masks.add(mask);
}
const p=[...groups.values()];
if(p.length!==128)throw Error('plane group count');
for(const row of p){
 const s=row.masks;
 if(s.size!==5||![1,2,4,7].every(x=>s.has(x))||[0,3,5,6].filter(x=>s.has(x)).length!==1)throw Error('actual even forbidden scope');
}
// Deterministic private-line peel of witnessed row triples (first current row with a private label,
// smallest private label in that row; no basis optimization).
let remaining=p.map((r,i)=>({ids:r.ids.slice(),i})),peeled=[],removed=new Set();
while(remaining.length){
 const deg=Array(n).fill(0);
 for(const r of remaining)for(const i of r.ids)deg[i]++;
 const j=remaining.findIndex(r=>r.ids.some(i=>deg[i]===1));
 if(j<0)throw Error('private peel stalled');
 const r=remaining.splice(j,1)[0],a=r.ids.find(i=>deg[i]===1),others=r.ids.filter(i=>i!==a);
 peeled.push({a,others,i:r.i});removed.add(a);
}
const free=Array.from({length:n},(_,i)=>i).filter(i=>!removed.has(i));
if(free.length!==d)throw Error('free count');
const coord=Array(n).fill(null);
free.forEach((id,i)=>coord[id]=1n<<BigInt(i));
for(const {a,others} of peeled.slice().reverse())coord[a]=coord[others[0]]^coord[others[1]];
for(let i=0;i<n;i++){
 let x=0n;
 for(let j=0;j<d;j++)if((coord[i]>>BigInt(j))&1n)x^=rn[free[j]];
 if(x!==rn[i])throw Error('normal reconstruction');
}
const Gaussian=new Map();
for(const x0 of free.map(i=>rn[i])){
 let x=x0;
 while(x){const b=x.toString(2).length-1;if(Gaussian.has(b))x^=Gaussian.get(b);else{Gaussian.set(b,x);break;}}
}
if(Gaussian.size!==d)throw Error('free independence');
const support=x=>{let a=[];for(let i=0;i<d;i++)if((x>>BigInt(i))&1n)a.push(i);return a};
const S=coord.map(support);
function wedge2(a,b){
 const set=new Set();
 for(const i of a)for(const j of b)if(i!==j){
   const v=Math.min(i,j)*d+Math.max(i,j);
   if(set.has(v))set.delete(v);else set.add(v);
 }
 return [...set].sort((x,y)=>x-y);
}
function wedge3(B,k){
 const out=[];
 for(const v of B){const i=Math.floor(v/d),j=v%d;if(i!==k&&j!==k){
   const a=[i,j,k].sort((x,y)=>x-y);out.push(a[0]*d*d+a[1]*d+a[2]);
 }}
 return out.sort((x,y)=>x-y);
}
function xor(a,b){
 let c=[],i=0,j=0;
 while(i<a.length&&j<b.length){const x=a[i],y=b[j];if(x===y){i++;j++}else if(x<y)c.push(a[i++]);else c.push(b[j++]);}
 while(i<a.length)c.push(a[i++]);while(j<b.length)c.push(b[j++]);return c;
}
function rankGen(gen){
 const piv=new Map();let inputs=0,nonzero=0,steps=0,max=0,nnz=0;
 for(let row of gen){
  inputs++;if(row.length)nonzero++;
  while(row.length){const col=row[0],b=piv.get(col);
   if(!b){piv.set(col,row);nnz+=row.length;max=Math.max(max,row.length);break;}
   row=xor(row,b);steps++;
  }
 }
 return {rank:piv.size,inputs,nonzero,steps,max,nnz};
}
const Bs=p.map(r=>wedge2(S[r.ids[0]],S[r.ids[1]]));
for(let j=0;j<p.length;j++){
 const r=p[j];
 if(JSON.stringify(Bs[j])!==JSON.stringify(wedge2(S[r.ids[1]],S[r.ids[2]])))throw Error('row plane bivector');
}
const r2=rankGen(Bs);
function* rows3(){for(const B of Bs)for(let k=0;k<d;k++)yield wedge3(B,k);}
const r3=rankGen(rows3());
const hist=xs=>Object.fromEntries([...new Set(xs)].sort((a,b)=>a-b).map(x=>[x,xs.filter(y=>y===x).length]));
const result={n,d,rows:p.length,freeBasis:free,normalSupportHist:hist(S.map(x=>x.length)),bivectorSupportHist:hist(Bs.map(x=>x.length)),r2,r3,s2:d*(d-1)/2-r2.rank,s3:d*(d-1)*(d-2)/6-r3.rank};
if(r2.rank!==128||r3.rank!==13960||result.s2!==6427||result.s3!==232945)throw Error('unexpected result');
console.log(JSON.stringify(result,null,2));
