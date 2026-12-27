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

function repairPhysicalDiagnostic(raw,g,basis,others,sha){
const N=raw.N,rows=raw.rows,d=basis.length;
function ck(a,s){if(!a)throw Error(s)}
const normals=[0n,...g.root_normals.map(BigInt)];
const bm=new Map();function piv(v){return v.toString(2).length-1}
for(let j=0;j<d;j++){let v=BigInt(basis[j]),c=1n<<BigInt(j);while(v&&bm.has(piv(v))){let q=bm.get(piv(v));v^=q[0];c^=q[1]}ck(v!==0n,'basis independence');bm.set(piv(v),[v,c])}
function enc(v){let c=0n;while(v){let q=bm.get(piv(v));ck(q,'basis span');v^=q[0];c^=q[1]}return c}
function par(z){let c=0;while(z){z&=z-1n;c^=1}return c}
const ro=new Map(g.physical_giant_readouts.map(([v,i,b])=>[v,[enc(normals[i]),b]]));
const giantIDs=[...ro.keys()].sort((a,b)=>a-b);
const rdata=g.physical_giant_rows.map(rid=>{
 let a=rows[rid].map(v=>ro.get(v));if(a.some(x=>!x)){const h=a.filter(x=>!x).length;let zz=a.filter(Boolean);ck(h===1&&zz[0][0]===zz[1][0]&&(zz[0][1]^zz[1][1])===1,'missing readout');a=a.map(x=>x??[0n,0]);}
 ck((a[0][0]^a[1][0]^a[2][0])===0n&&(a[0][1]^a[1][1]^a[2][1])===1,'odd row');
 const sm=a.reduce((m,[c,b])=>m|c,0n);return {rid,a,sm};
});
function bits(v){const a=[];for(let j=0;j<d;j++)if(v&(1n<<BigInt(j)))a.push(j);return a}
const inc=Array.from({length:N},()=>[]);for(let i=0;i<rows.length;i++)for(let v of rows[i])inc[v].push(i);
function scc(clauses){
 let adj=Array.from({length:2*d},()=>[]),rev=Array.from({length:2*d},()=>[]);
 function arc(a,b){adj[a].push(b);rev[b].push(a)}
 for(let {c}of clauses){if(c.length===1)arc(c[0]^1,c[0]);else{ck(c.length===2,'binary only');arc(c[0]^1,c[1]);arc(c[1]^1,c[0])}}
 let seen=new Uint8Array(2*d),order=[];function dfs(v){if(seen[v])return;seen[v]=1;for(let u of adj[v])dfs(u);order.push(v)}
 for(let i=0;i<2*d;i++)dfs(i);let cmp=new Int32Array(2*d).fill(-1),cc=0;
 function dfs2(v){if(cmp[v]>=0)return;cmp[v]=cc;for(let u of rev[v])dfs2(u)}
 for(let v of order.reverse())if(cmp[v]<0){dfs2(v);cc++}
 let bad=new Map();for(let i=0;i<d;i++)if(cmp[2*i]===cmp[2*i+1]){let c=cmp[2*i];if(!bad.has(c))bad.set(c,[]);bad.get(c).push(i)}
 for(let v=0;v<2*d;v++)if(bad.has(cmp[v]))ck(cmp[v]===cmp[v^1],'self-dual SCC');
 return {cmp,bad};
}
function repair(pins,mask,doTrim=false){
 let pm=0n,pv=0n;for(let k=0;k<pins.length;k++){pm|=1n<<BigInt(pins[k]);if(mask&(1<<k))pv|=1n<<BigInt(pins[k])}
 let ret=[],outer=[],clauses=[],constant=[],tables=[];
 for(let r of rdata){let js=bits(r.sm&~pm),b=js.length;if(b>2){outer.push(r.rid);continue}ret.push(r.rid);let bad=[];
 for(let k=0;k<(1<<b);k++){let z=pv;for(let j=0;j<b;j++)if(k&(1<<j))z|=1n<<BigInt(js[j]);let cnt=r.a.reduce((a,[c,o])=>a+(par(c&z)^o),0);if(cnt!==1){bad.push(k);const cl=js.map((j,t)=>2*j+(1^((k>>t)&1)));if(!cl.length)constant.push(r.rid);else clauses.push({c:cl,rid:r.rid});}}
 if(b&&bad.length)tables.push({rid:r.rid,js,bad});
 }
 let {cmp,bad}=scc(clauses),local=new Map([...bad.keys()].map(c=>[c,[]]));for(let t of tables){let c=cmp[2*t.js[0]];if(bad.has(c)&&t.js.every(j=>cmp[2*j]===c&&cmp[2*j+1]===c))local.get(c).push(t)}
 // Internal arc iff its two literals are in same self-dual SCC, so a row cannot straddle different bad SCC ownership.
 for(let {c,rid}of clauses){for(let i=0;i<c.length;i++){let a=c[i],b=c.length===1?c[i]:c[1-i],cc=cmp[a^1];if(cc===cmp[b]&&bad.has(cc))ck(local.get(cc).some(t=>t.rid===rid),'internal ownership');}}
 let groups=[],paid=new Set(constant);
 for(let [c,vs]of bad){let ts=local.get(c),k=vs.length;if(k>12)return {metrics:{mask,status:'UNKNOWN',outer:outer.length,constant:constant.length,largest_core:k}};
 let opt=Infinity,best=-1,fail=[];for(let state=0;state<1<<k;state++){let f=[];for(let t of ts){let x=0;for(let j=0;j<t.js.length;j++)x|=((state>>vs.indexOf(t.js[j]))&1)<<j;if(t.bad.includes(x))f.push(t.rid)}if(f.length<opt){opt=f.length;best=state;fail=f}}
 for(let r of fail){ck(!paid.has(r),'disjoint physical row groups');paid.add(r)}
 groups.push({vars:vs,internal_rows:ts.length,min_paid:opt,state:best});
 }
 const remaining=clauses.filter(q=>!paid.has(q.rid)),s=scc(remaining);ck(s.bad.size===0,'paid restoration');
 let vals=Array.from({length:d},(_,i)=>s.cmp[2*i+1]>s.cmp[2*i]?1:0);for(let k=0;k<pins.length;k++)vals[pins[k]]=(mask>>k)&1;
 ck(remaining.every(({c})=>c.some(l=>vals[l>>1]===(l&1))),'retained bin');
 let z=vals.reduce((m,b,j)=>b?m|(1n<<BigInt(j)):m,0n);
 let hit=new Set(ret),badActual=[];
 for(let r of rdata)if(hit.has(r.rid)){let count=r.a.reduce((a,[c,o])=>a+(par(c&z)^o),0);if(count!==1)badActual.push(r.rid)}
 ck(badActual.length===paid.size&&badActual.every(r=>paid.has(r)),'physical optimum');
 const metrics={mask,status:'FEASIBLE',outer:outer.length,retained:ret.length,constant:constant.length,groups,internal_paid:paid.size-constant.length,repaired_paid:paid.size,total_paid:outer.length+paid.size,retained_failure_count:badActual.length,remaining_clauses:remaining.length,original_clauses:clauses.length};
 if(!doTrim)return {metrics};
 const giant=giantIDs.filter(v=>{let [c,o]=ro.get(v);return par(c&z)^o});
 let sel=new Uint8Array(N);for(let v of [...giant,...others]){ck(sel[v]===0,'selected overlap');sel[v]=1}
 let W=sel.reduce((a,b)=>a+b,0),initial_W=W,rc=rows.map(rr=>rr.reduce((a,v)=>a+sel[v],0)),initial_hist=[0,0,0,0];for(let k of rc)initial_hist[k]++;
 ck(initial_hist[0]===0&&initial_hist[2]===0,'odd backfill');ck(ret.every(i=>paid.has(i)||rc[i]===1),'retained physical');
 let removed=[],trim_score_hist=[0,0,0,0];while(W>N/3){let best=-1,bs=-1;for(let v of giant)if(sel[v]){let s=inc[v].filter(i=>rc[i]===3).length;if(s>bs){bs=s;best=v;if(s===3)break}}
 ck(best>=0,'trim impossible');sel[best]=0;W--;removed.push(best);trim_score_hist[bs]++;for(let i of inc[best])rc[i]--;}
 let final_hist=[0,0,0,0];for(let i=0;i<rows.length;i++){let s=rows[i].reduce((a,v)=>a+sel[v],0);ck(s===rc[i],'trim recount');final_hist[s]++}
 let final=Array.from({length:N},(_,i)=>i).filter(i=>sel[i]);
 Object.assign(metrics,{giant_W:giant.length,initial_W,initial_hist,trim_count:removed.length,trim_score_hist,final_W:W,final_hist,D:final_hist[0]+final_hist[2],Q:final_hist[0]+final_hist[2]+final_hist[3],selected_sha256:sha(JSON.stringify(final)),removed_sha256:sha(JSON.stringify(removed)),basis_bits:z.toString(16)});
 return {metrics,giant,removed,final,paid:[...paid].sort((a,b)=>a-b),outer};
}
return {repair};
}

if(N!==40320||rows.length!==N)throw Error('stock size');
const frozen=js('b4-fixed-N40320-post-lattice-weighted-basis-coordinate-paid-rank2-legal-trim-20261227-result.json'),basis=frozen.basis;
const sr=js('nav-fixed-N40320-root-independent-small-and-fixed-selected-manifest-20261227.json'),others=[];
for(const p of sr.parts){const b=read(p.name);if(sha(b)!==p.sha256)throw Error('selected chunk checksum');const a=JSON.parse(b.toString('utf8'));if(a.length!==p.count)throw Error('selected chunk count');others.push(...a)}
const obj=repairPhysicalDiagnostic(raw,g,basis,others,s=>sha(Buffer.from(s))),stem='b4-fixed-N40320-frozen-basis-existing-h4-h8-physical-SCC-exact-paid-restoration-20261227';
const pre=js('b4-fixed-N40320-frozen-basis-greedy-coordinate-prefix-h2-h4-h8-20261227-result.json');
function ck(a,s){if(!a)throw Error(s)}
let result=[];
for(let h of [4,8]){let q=js(stem+'-h'+h+'-result.json'),pins=pre.prefix.slice(0,h).map(x=>x.j),saved=[];
 ck(JSON.stringify(pins)===JSON.stringify(q.pins),'fixed prefix');
 for(let p of q.metric_parts){let b=read(p.name);ck(sha(b)===p.sha256,'saved metrics hash');let a=JSON.parse(b.toString('utf8'));ck(a.length===p.count,'saved metrics count');saved.push(...a)}
 let counts={},cores={},unknown=0,best=null,metrics=[];
 for(let mask=0;mask<1<<h;mask++){let a=obj.repair(pins,mask).metrics;ck(JSON.stringify(a)===JSON.stringify(saved[mask]),'mask metrics '+h+','+mask);metrics.push(a);if(a.status==='UNKNOWN'){unknown++;continue;}counts[a.total_paid]=(counts[a.total_paid]??0)+1;for(let r of a.groups)cores[r.vars.length]=(cores[r.vars.length]??0)+1;if(!best||a.total_paid<best.total_paid)best=a;}
 ck(JSON.stringify(counts)===JSON.stringify(q.counts)&&JSON.stringify(cores)===JSON.stringify(q.cores)&&unknown===q.unknown,'summary');
 if(best){let z=obj.repair(pins,best.mask,true);ck(JSON.stringify(z.metrics)===JSON.stringify(q.best),'best replay');let m=js(stem+'-h'+h+'-best-final-legal-manifest.json'),arr=[];for(let p of m.parts){let b=read(p.name);ck(sha(b)===p.sha256,'word hash');arr.push(...JSON.parse(b.toString('utf8')))}ck(sha(Buffer.from(JSON.stringify(arr)))===m.sha256,'whole word hash');ck(JSON.stringify(z.final)===JSON.stringify(arr),'word replay');ck(JSON.stringify(z.removed)===JSON.stringify(js(stem+'-h'+h+'-best-trim-removed.json')),'trim replay');best=z.metrics}
 result.push({h,pins,counts,cores,unknown,best});
}
console.log(JSON.stringify(result,null,2));
