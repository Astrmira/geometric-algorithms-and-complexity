'use strict';
// Actual portable stock replay. Run: node this.js <repo-ready directory>
// No chart/weight/basis retuning. Uses NAV verified post-lattice giant mapping and
// root independently verified small/fixed selected lists. No hidden source labels.
const fs=require('fs'), path=require('path'), zlib=require('zlib'), crypto=require('crypto');
const dir=process.argv[2]||'.';
const read=n=>fs.readFileSync(path.join(dir,n));
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const js=n=>JSON.parse(read(n).toString('utf8'));
function inflate(man){
  let chunks=man.entries.map(e=>{
    let b=read(e.name), s=b.toString('ascii');
    if(s.length!==e.chars||sha(b)!==e.sha256) throw Error('chunk mismatch '+e.name);
    return s;
  });
  let z=Buffer.from(chunks.join(''),'base64');
  if(z.length!==man.zlib_bytes||sha(z)!==man.zlib_sha256)throw Error('compressed hash');
  let b=zlib.inflateSync(z);
  if(b.length!==man.bytes||sha(b)!==man.sha256)throw Error('decoded hash');
  return JSON.parse(b.toString('utf8'));
}
const gm=js('nav-fixed-N40320-post-lattice-CNF-provenance-mapping-small-tables-manifest-20261227.json');
const rm=js('nav-fixed-N40320-portable-raw-and-raw-derived-chart-manifest-20261227.json');
const g=inflate(gm).giant,raw=inflate(rm.files.find(f=>f.stem==='raw-original')),N=raw.N,rows=raw.rows;
if(N!==40320||rows.length!==N)throw Error('unexpected raw size');
const degree=new Uint8Array(N),rowsets=new Set(),pairsets=new Set();
for(let row of rows){if(row.length!==3||new Set(row).size!==3)throw Error('raw proper');let s=row.slice().sort((a,b)=>a-b).join(',');if(rowsets.has(s))throw Error('duplicate raw row');rowsets.add(s);for(let v of row){if(v<0||v>=N)throw Error('material ID');degree[v]++}
  for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let a=Math.min(row[i],row[j]),b=Math.max(row[i],row[j]),p=a+','+b;if(pairsets.has(p))throw Error('repeated raw pair');pairsets.add(p);}
}
if(degree.some(x=>x!==3))throw Error('raw degree');
const normals=[0n,...g.root_normals.map(x=>BigInt(x))];
const readouts=new Map(g.physical_giant_readouts.map(([v,i,b])=>[v,[normals[i],b]]));
const fixed=new Map();
for(let rid of g.physical_giant_rows){let a=rows[rid].map(v=>readouts.get(v));if(a.some(x=>!x)){let holes=a.map((x,i)=>!x?i:-1).filter(i=>i>=0);if(holes.length!==1)throw Error('hole count');let zz=a.filter(Boolean);if(zz[0][0]!==zz[1][0]||(zz[0][1]^zz[1][1])!==1)throw Error('noncomplement hole');fixed.set(rows[rid][holes[0]],[0n,0]);}}
// A missing third readout is physically fixed zero by the verified odd chart row
// equation and the other two actual complementary readouts.
function span(vs){let s=[0n];for(let v of vs)if(!s.includes(v))s=s.concat(s.map(x=>x^v));return s}
function localBasis(vs){let b=[],s=[0n];for(let v of vs)if(!s.includes(v)){b.push(v);s=s.concat(s.map(x=>x^v))}return [b,s]}
function rowTable(a,b,s){let vals=[];for(let mask=0;mask<(1<<b.length);mask++){let k=0;for(let [v,off]of a){let code=s.indexOf(v);if(code<0)throw Error('span');let bit=off,z=code&mask;while(z){bit^=1;z&=z-1}k+=bit}vals.push(k)}return vals}
let W=new Map(),data=[],counts={};
for(let rid of g.physical_giant_rows){let a=rows[rid].map(v=>readouts.get(v)??fixed.get(v));if(a.some(x=>!x))throw Error('unmapped row');let ns=a.map(x=>x[0]);if((ns[0]^ns[1]^ns[2])!==0n||(a[0][1]^a[1][1]^a[2][1])!==1)throw Error('odd chart row');
 let [b,s]=localBasis(ns),t=rowTable(a,b,s);let live=t.some(k=>k!==1),key='rank'+b.length+'_'+(live?'live':'taut');counts[key]=(counts[key]||0)+1;if(live){for(let v of s)if(v)W.set(v,(W.get(v)||0)+1);data.push({rid,a,s,rank:b.length})}
}
// Unit physical weights. Greedy maximum-weight basis, ties increasing actual
// BigInt normal value. Extend using existing actual normal roots, not phantom axes.
let ground=[...new Set([...W.keys(),...normals.slice(1)])].sort((a,b)=>(W.get(b)||0)-(W.get(a)||0)||(a<b?-1:a>b?1:0));
function piv(v){return v.toString(2).length-1}
let bm=new Map(),basis=[];
for(let x of ground){let v=x,coef=1n<<BigInt(basis.length);while(v&&bm.has(piv(v))){let p=bm.get(piv(v));v^=p[0];coef^=p[1]}if(v){bm.set(piv(v),[v,coef]);basis.push(x)}}
function encode(v){let coef=0n;while(v){let p=bm.get(piv(v));if(!p)throw Error('outside basis');v^=p[0];coef^=p[1]}return coef}
let idx=new Map(basis.map((v,i)=>[v,i])),d=basis.length,deficit=0,paid=[],ret=[],clauses=[],constant=[],hist={};
for(let r of data){let b=r.s.filter(v=>idx.has(v)),miss=r.rank-b.length;deficit+=miss;let key='rank'+r.rank+'_kept'+b.length;hist[key]=(hist[key]||0)+1;if(miss){paid.push(r.rid);continue}ret.push(r.rid);
 let t=rowTable(r.a,b,span(b));for(let mask=0;mask<t.length;mask++)if(t[mask]!==1){let c=b.map((v,j)=>2*idx.get(v)+(1^((mask>>j)&1)));if(!c.length){constant.push(r.rid);continue}clauses.push({c,rid:r.rid})}}
let adj=Array.from({length:2*d},()=>[]),rev=Array.from({length:2*d},()=>[]);
function arc(a,b){adj[a].push(b);rev[b].push(a)}
for(let {c}of clauses){if(c.length===1)arc(c[0]^1,c[0]);else if(c.length===2){arc(c[0]^1,c[1]);arc(c[1]^1,c[0])}else throw Error('nonbinary retained')}
let seen=new Uint8Array(2*d),order=[];function dfs(v){if(seen[v])return;seen[v]=1;for(let u of adj[v])dfs(u);order.push(v)}
for(let i=0;i<2*d;i++)dfs(i);let cmp=new Int32Array(2*d).fill(-1),cc=0;
function dfs2(v){if(cmp[v]>=0)return;cmp[v]=cc;for(let u of rev[v])dfs2(u)}
for(let v of order.reverse())if(cmp[v]<0){dfs2(v);cc++}
let conflicts=[];for(let i=0;i<d;i++)if(cmp[2*i]===cmp[2*i+1])conflicts.push(i);
if(conflicts.length||constant.length)throw Error('unexpected infeasible retained');
let vals=Array.from({length:d},(_,i)=>cmp[2*i+1]>cmp[2*i]?1:0);
if(!clauses.every(({c})=>c.some(l=>vals[l>>1]===(l&1))))throw Error('binary assignment');
let zz=0n;for(let i=0;i<d;i++)if(vals[i])zz|=1n<<BigInt(i);
let value=new Map(normals.map(v=>{let c=encode(v)&zz,p=0;while(c){p^=1;c&=c-1n}return [v,p]}));
let phys=new Map([...readouts].map(([v,[u,b]])=>[v,value.get(u)^b]));
let giantHist=[0,0,0,0],rset=new Set(ret),badRet=0;
for(let rid of g.physical_giant_rows){let k=rows[rid].reduce((a,v)=>a+(phys.get(v)??0),0);giantHist[k]++;if(rset.has(rid)&&k!==1)badRet++}
let giant=[...phys].filter(([v,b])=>b).map(([v])=>v);
let sr=js('nav-fixed-N40320-root-independent-small-and-fixed-selected-manifest-20261227.json'),others={small_selected:[],fixed_selected:[]};
for(let e of sr.parts){let b=read(e.name);if(sha(b)!==e.sha256)throw Error('selected part hash');let a=JSON.parse(b.toString('utf8'));if(a.length!==e.count)throw Error('selected part count');others[e.kind].push(...a)}
let sel=new Uint8Array(N);for(let v of [...giant,...others.small_selected,...others.fixed_selected]){if(sel[v])throw Error('selected overlap');sel[v]=1;}
let weight=sel.reduce((a,b)=>a+b,0),initialWeight=weight,rc=rows.map(rr=>rr.reduce((a,v)=>a+sel[v],0)),initial=[0,0,0,0];for(let k of rc)initial[k]++;
if(weight!==15120||initial[1]!==37800||initial[3]!==2520||initial[0]||initial[2])throw Error('unexpected original odd backfill');
let inc=Array.from({length:N},()=>[]);for(let i=0;i<rows.length;i++)for(let v of rows[i])inc[v].push(i);
// Predeclared legal trim: giant only, maximum current count3 incident rows,
// smallest original material ID tie, stop at W=N/3.
let candidates=giant.slice().sort((a,b)=>a-b),removed=[],scoreHist=[0,0,0,0];
while(weight>N/3){let best=-1,bs=-1;for(let v of candidates)if(sel[v]){let s=inc[v].filter(i=>rc[i]===3).length;if(s>bs){bs=s;best=v;if(s===3)break}}
 if(best<0)throw Error('trim impossible');sel[best]=0;weight--;removed.push(best);scoreHist[bs]++;for(let i of inc[best])rc[i]--;
}
let after=[0,0,0,0];for(let i=0;i<rows.length;i++){let k=rows[i].reduce((a,v)=>a+sel[v],0);if(k!==rc[i])throw Error('physical trim mismatch');after[k]++}
let final=Array.from({length:N},(_,i)=>i).filter(i=>sel[i]);
let result={N,raw_unique_pairs:pairsets.size,giant_rows:g.physical_giant_rows.length,giant_materials:g.physical_giant_readouts.length,implied_zero_materials:fixed.size,local_counts:counts,root_count:normals.length-1,rank:d,ground_count:ground.length,basis_reward:basis.reduce((s,x)=>s+(W.get(x)||0),0),coord_hist:hist,total_deficit:deficit,paid_rows:paid.length,retained_live:ret.length,taut_rows:g.physical_giant_rows.length-data.length,clauses:clauses.length,bad_retained:badRet,giant_hist:giantHist,giant_weight:giant.length,small_weight:others.small_selected.length,fixed_weight:others.fixed_selected.length,initial_weight:initialWeight,initial_hist:initial,removed:removed.length,trim_score_hist:scoreHist,final_weight:weight,final_hist:after,parity_D:after[0]+after[2],integer_Q:after[0]+after[2]+after[3],selected_sha256:sha(Buffer.from(JSON.stringify(final))),removed_sha256:sha(Buffer.from(JSON.stringify(removed)))};
console.log(JSON.stringify(result,null,2));
if(process.argv.includes('--write')){fs.writeFileSync('b4_N40320_final_selected.json',JSON.stringify(final));fs.writeFileSync('b4_N40320_removed.json',JSON.stringify(removed));fs.writeFileSync('b4_N40320_paidRows.json',JSON.stringify(paid));fs.writeFileSync('b4_N40320_basis_values.json',JSON.stringify({basis:basis.map(x=>'0x'+x.toString(16)),values:vals}));}
