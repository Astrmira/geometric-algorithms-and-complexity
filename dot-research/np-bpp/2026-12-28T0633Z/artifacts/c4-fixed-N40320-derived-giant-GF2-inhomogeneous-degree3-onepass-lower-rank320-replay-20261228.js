// READ-ONLY replay from same EXISTING decoded derived giant JSON; no raw/optimizer.
// node replay.js decoded.json
const fs=require('fs'),crypto=require('crypto');
const raw=fs.readFileSync(process.argv[2]);
if(raw.length!==301299||crypto.createHash('sha256').update(raw).digest('hex')!=='6df0298459654b98593094cddc8931561bdf34696095eedf288952b0f665b408')throw Error('derived hash');
const giant=JSON.parse(raw).giant,rn=giant.root_normals.map(BigInt),d=115,n=243;
if(rn.length!==n||giant.clauses_with_actual_provenance.length!==640)throw Error('length');
const groups=new Map();
for(const [clause,prov,mask] of giant.clauses_with_actual_provenance){
 const ids=clause.map(z=>Math.abs(z)-1);
 if(ids.length!==3||ids[0]<0||ids[0]>=ids[1]||ids[1]>=ids[2]||ids[2]>=n||
 (rn[ids[0]]^rn[ids[1]]^rn[ids[2]])!==0n||
 clause.reduce((m,z,i)=>m+((z<0)?1<<i:0),0)!==mask)throw Error('actual clause');
 const key=ids.join(',');
 if(!groups.has(key))groups.set(key,{ids,masks:new Set()});
 groups.get(key).masks.add(mask);
}
const p=[...groups.values()];
if(p.length!==128)throw Error('plane groups');
for(const r of p){
 const a=[0,3,5,6].filter(x=>r.masks.has(x));
 if(r.masks.size!==5||![1,2,4,7].every(x=>r.masks.has(x))||a.length!==1)throw Error('even forbidden mask');
 r.forbidden=a[0];
}
let remaining=p.map((r,i)=>({ids:r.ids.slice(),i})),peeled=[],removed=new Set();
while(remaining.length){
 const deg=Array(n).fill(0);for(const r of remaining)for(const i of r.ids)deg[i]++;
 const j=remaining.findIndex(r=>r.ids.some(i=>deg[i]===1));if(j<0)throw Error('peel');
 const r=remaining.splice(j,1)[0],a=r.ids.find(i=>deg[i]===1),others=r.ids.filter(i=>i!==a);
 peeled.push({a,others});removed.add(a);
}
const free=Array.from({length:n},(_,i)=>i).filter(i=>!removed.has(i));
if(free.length!==d)throw Error('free count');
const coord=Array(n);free.forEach((id,i)=>coord[id]=1n<<BigInt(i));
for(const {a,others} of peeled.slice().reverse())coord[a]=coord[others[0]]^coord[others[1]];
for(let i=0;i<n;i++){
 let x=0n;for(let j=0;j<d;j++)if((coord[i]>>BigInt(j))&1n)x^=rn[free[j]];
 if(x!==rn[i])throw Error('normal reconstruction');
}
const gauss=new Map();
for(const a of free){let x=rn[a];while(x){const b=x.toString(2).length-1;
 if(gauss.has(b))x^=gauss.get(b);else{gauss.set(b,x);break;}}}
if(gauss.size!==d)throw Error('free independent');
const degreeCache=new Map([[0n,0]]);
function deg(x){if(degreeCache.has(x))return degreeCache.get(x);let y=x,c=0;while(y){y&=y-1n;c++}degreeCache.set(x,c);return c;}
function cmp(a,b){const z=deg(b)-deg(a);return z||(a>b?-1:a<b?1:0);}
function monTerms(x,a){let s=[];if(a)s.push(0n);for(let i=0;i<d;i++){const m=1n<<BigInt(i);if(x&m)s.push(m)}return s;}
function prod(a,b){const s=new Set();for(const x of a)for(const y of b){const z=x|y;if(s.has(z))s.delete(z);else s.add(z);}return [...s].sort(cmp);}
function mulvar(a,v){const s=new Set();for(const x of a){const z=x|v;if(s.has(z))s.delete(z);else s.add(z);}return [...s].sort(cmp);}
function xor(a,b){let c=[],i=0,j=0;while(i<a.length&&j<b.length){const z=cmp(a[i],b[j]);if(z===0){i++;j++;}else if(z<0)c.push(a[i++]);else c.push(b[j++]);}while(i<a.length)c.push(a[i++]);while(j<b.length)c.push(b[j++]);return c;}
const Q=p.map(r=>{const [a,b]=r.ids,f=r.forbidden;
 return prod(monTerms(coord[a],1^((f>>0)&1)),monTerms(coord[b],1^((f>>1)&1)));});
for(let j=0;j<p.length;j++){const r=p[j],f=r.forbidden;
 const q2=prod(monTerms(coord[r.ids[1]],1^((f>>1)&1)),monTerms(coord[r.ids[2]],1^((f>>2)&1)));
 if(JSON.stringify(Q[j].map(String))!==JSON.stringify(q2.map(String)))throw Error('defect consistency');
}
let piv=new Map(),steps=0,inputs=0,nonzero=0,max=0,nnz=0;
const degRank=[0,0,0,0],degNnz=[0,0,0,0],degMax=[0,0,0,0];
function add(row,id){
 inputs++;if(row.length)nonzero++;let cert=1n<<BigInt(id);
 while(row.length){const lead=row[0],b=piv.get(lead);
  if(!b){piv.set(lead,{row,cert});const g=deg(lead);degRank[g]++;nnz+=row.length;max=Math.max(max,row.length);degNnz[g]+=row.length;degMax[g]=Math.max(degMax[g],row.length);return;}
  row=xor(row,b.row);cert^=b.cert;steps++;
 }
}
for(let j=0;j<Q.length;j++)add(Q[j],j);
const initialRank=piv.size;
for(let j=0;j<Q.length;j++)for(let k=0;k<d;k++)add(mulvar(Q[j],1n<<BigInt(k)),Q.length+j*d+k);
const lin=[...piv].filter(([lead,b])=>deg(lead)<=1).map(([lead,b])=>({lead:lead.toString(16),row:b.row.map(x=>x.toString(16)),cert:b.cert.toString(16)}));
const hist=xs=>Object.fromEntries([...new Set(xs)].sort((a,b)=>a-b).map(x=>[x,xs.filter(y=>y===x).length]));
const res={d,rows:Q.length,inputQSupportHist:hist(Q.map(a=>a.length)),initialRank,inputs,nonzero,rank:piv.size,degRank,degNnz,degMax,nnz,max,steps,linearRows:lin,monomialCache:degreeCache.size,independentNewLower:degRank[0]+degRank[1]+degRank[2]-initialRank};
if(res.initialRank!==128||res.rank!==14280||res.degRank.join(',')!=='0,0,320,13960'||res.linearRows.length)throw Error('unexpected result');
console.log(JSON.stringify(res,null,2));
