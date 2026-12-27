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

function physicalDiagnostic(raw,g,basis,others,sha){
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
function size(v){let n=0;while(v){v&=v-1n;n++}return n}
const orig=rdata.map(r=>size(r.sm));let pinmask=0n,prefix=[];
for(let k=1;k<=8;k++){let best=-1,bs=-1,rs=0;for(let j=0;j<d;j++){const bit=1n<<BigInt(j);if(pinmask&bit)continue;let gain=0,rescue=0;for(const r of rdata){let z=r.sm&~pinmask;if((z&bit)&&size(z)>2){gain++;if(size(z)===3)rescue++;}} if(gain>bs){best=j;bs=gain;rs=rescue}}
 pinmask|=1n<<BigInt(best);let ds=rdata.map(r=>Math.max(0,size(r.sm&~pinmask)-2));prefix.push({h:k,j:best,marginal_deficit:bs,rescued_at_step:rs,remaining_deficit:ds.reduce((a,b)=>a+b,0),remaining_paid:ds.filter(x=>x>0).length});}
const inc=Array.from({length:N},()=>[]);for(let i=0;i<rows.length;i++)for(let v of rows[i])inc[v].push(i);
function solve(pins,mask){
 let pm=0n,pv=0n;for(let k=0;k<pins.length;k++){pm|=1n<<BigInt(pins[k]);if(mask&(1<<k))pv|=1n<<BigInt(pins[k])}
 let ret=[],paid=[],clauses=[],constantConf=[],supportHist={};
 for(let r of rdata){let js=bits(r.sm&~pm),b=js.length;supportHist[b]=(supportHist[b]||0)+1;if(b>2){paid.push(r.rid);continue}ret.push(r.rid);
 for(let k=0;k<(1<<b);k++){let z=pv;for(let j=0;j<b;j++)if(k&(1<<j))z|=1n<<BigInt(js[j]);let cnt=r.a.reduce((a,[c,o])=>a+(par(c&z)^o),0);if(cnt!==1){const cl=js.map((j,t)=>2*j+(1^((k>>t)&1)));if(!cl.length)constantConf.push(r.rid);else clauses.push({c:cl,rid:r.rid});}}
 }
 let info={mask,clauses:clauses.length,constantConf:constantConf.length,paid:paid.length,retained:ret.length,supportHist};
 if(constantConf.length)return {...info,feasible:false,reason:'constant'};
 let adj=Array.from({length:2*d},()=>[]),rev=Array.from({length:2*d},()=>[]);
 function arc(a,b){adj[a].push(b);rev[b].push(a)}
 for(let {c}of clauses){if(c.length===1)arc(c[0]^1,c[0]);else{arc(c[0]^1,c[1]);arc(c[1]^1,c[0])}}
 let seen=new Uint8Array(2*d),order=[];function dfs(v){if(seen[v])return;seen[v]=1;for(let u of adj[v])dfs(u);order.push(v)}
 for(let i=0;i<2*d;i++)dfs(i);let cmp=new Int32Array(2*d).fill(-1),cc=0;
 function dfs2(v){if(cmp[v]>=0)return;cmp[v]=cc;for(let u of rev[v])dfs2(u)}
 for(let v of order.reverse())if(cmp[v]<0){dfs2(v);cc++}
 let conflicts=[];for(let i=0;i<d;i++)if(cmp[2*i]===cmp[2*i+1])conflicts.push(i);
 if(conflicts.length)return {...info,feasible:false,reason:'SCC',conflictCount:conflicts.length,first:conflicts[0]};
 let vals=Array.from({length:d},(_,i)=>cmp[2*i+1]>cmp[2*i]?1:0);for(let k=0;k<pins.length;k++)vals[pins[k]]=(mask>>k)&1;
 ck(clauses.every(({c})=>c.some(l=>vals[l>>1]===(l&1))),'retained bin');
 let z=vals.reduce((m,b,j)=>b?m|(1n<<BigInt(j)):m,0n);
 const giant=giantIDs.filter(v=>{let [c,o]=ro.get(v);return par(c&z)^o});
 let sel=new Uint8Array(N);for(let v of [...giant,...others]){ck(sel[v]===0,'selected overlap');sel[v]=1}
 let W=sel.reduce((a,b)=>a+b,0),initial_W=W,rc=rows.map(rr=>rr.reduce((a,v)=>a+sel[v],0)),initial_hist=[0,0,0,0];for(let k of rc)initial_hist[k]++;
 ck(initial_hist[0]===0&&initial_hist[2]===0,'odd backfill');ck(ret.every(i=>rc[i]===1),'retained physical');
 let removed=[],trim_score_hist=[0,0,0,0];
 // Buckets implement exact same max count3 / smallest actual ID rule.
 // For independent replay use simple scan, which has same deterministic order.
 while(W>N/3){let best=-1,bs=-1;for(let v of giant)if(sel[v]){let s=inc[v].filter(i=>rc[i]===3).length;if(s>bs){bs=s;best=v;if(s===3)break}}
 ck(best>=0,'trim impossible');sel[best]=0;W--;removed.push(best);trim_score_hist[bs]++;for(let i of inc[best])rc[i]--;}
 let final_hist=[0,0,0,0];for(let i=0;i<rows.length;i++){let s=rows[i].reduce((a,v)=>a+sel[v],0);ck(s===rc[i],'trim recount');final_hist[s]++}
 let final=Array.from({length:N},(_,i)=>i).filter(i=>sel[i]);
 let result={...info,feasible:true,giant_W:giant.length,initial_W,initial_hist,trim_count:removed.length,trim_score_hist,final_W:W,final_hist,D:final_hist[0]+final_hist[2],Q:final_hist[0]+final_hist[2]+final_hist[3],selected_sha256:sha(JSON.stringify(final)),removed_sha256:sha(JSON.stringify(removed)),basis_bits:z.toString(16)};
 return {result,giant,removed,final};
}
return {prefix,solve,orig};
}

if(N!==40320||rows.length!==N)throw Error('stock size');
const frozen=js('b4-fixed-N40320-post-lattice-weighted-basis-coordinate-paid-rank2-legal-trim-20261227-result.json'),basis=frozen.basis;
const sr=js('nav-fixed-N40320-root-independent-small-and-fixed-selected-manifest-20261227.json'),others=[];
for(const p of sr.parts){const b=read(p.name);if(sha(b)!==p.sha256)throw Error('selected chunk checksum');const a=JSON.parse(b.toString('utf8'));if(a.length!==p.count)throw Error('selected chunk count');others.push(...a)}
const obj=physicalDiagnostic(raw,g,basis,others,s=>sha(Buffer.from(s)));
const j1=js('b4-fixed-N40320-frozen-basis-j1-two-sign-coordinate-pin-20261227-result.json');
const pre=js('b4-fixed-N40320-frozen-basis-greedy-coordinate-prefix-h2-h4-h8-20261227-result.json');
if(JSON.stringify(obj.prefix)!==JSON.stringify(pre.prefix))throw Error('predeclared greedy order changed');
function verify(a,b,ks){for(let k of ks)if(a[k]!==b[k])throw Error('metric '+k+' mismatch: '+a[k]+' vs '+b[k]);}
let jsign=[];
for(let b=0;b<2;b++){let a=obj.solve([1],b).result;verify(a,j1[b],['clauses','feasible','selected_sha256','removed_sha256','final_W']);if(a.D!==j1[b].parity_D)throw Error('j1 D');jsign.push(a);}
let groups=[];
for(let q of pre.results){let metrics=[],best=null;for(let mask=0;mask<(1<<q.h);mask++){let z=obj.solve(q.pins,mask),a=z.result??z,b=q.metrics[mask];verify(a,b,['clauses','constantConf','feasible','reason','conflictCount','first','D','selected_sha256','removed_sha256']);metrics.push(a);if(a.feasible&&(!best||a.D<best.result.D))best=z;}groups.push({h:q.h,pins:q.pins,metrics,best:best?.result??null});}
console.log(JSON.stringify({prefix:obj.prefix,j1:jsign,groups},null,2));
