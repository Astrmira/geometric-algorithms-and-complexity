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

function exactTrim(raw,preselected,{widthCap=12,operationCap=100000000}={}){
 const N=raw.N,R=raw.rows,sel=new Uint8Array(N);for(let v of preselected){if(sel[v])throw Error('duplicate');sel[v]=1}
 const W=preselected.length,s=W-N/3;if(!Number.isInteger(s)||s<0)throw Error('illegal trim count');
 const before=[0,0,0,0],bad=[];for(let j=0;j<N;j++){let k=R[j].reduce((a,v)=>a+sel[v],0);before[k]++;if(k===3)bad.push(j)}
 if(before[0]||before[2]||3*s!==2*bad.length)throw Error('not ordinary odd word');
 const inc=new Map();for(let r of bad)for(let v of R[r]){if(!inc.has(v))inc.set(v,[]);inc.get(v).push(r)}
 let seen=new Set(),comps=[];for(let r of bad){if(seen.has(r))continue;let Q=[r],vs=new Set();seen.add(r);for(let i=0;i<Q.length;i++)for(let v of R[Q[i]]){vs.add(v);for(let j of inc.get(v))if(!seen.has(j)){Q.push(j);seen.add(j)}}comps.push({rows:Q.sort((a,b)=>a-b),vs:[...vs].sort((a,b)=>a-b)})}
 comps.sort((a,b)=>a.rows[0]-b.rows[0]);const weight=bad.length+1, neg=-1000000000;
 function empty(k){return {a:new Int32Array(k).fill(neg),b:Array(k).fill(0n)}}
 function unit(score=0){return {a:Int32Array.of(score),b:[0n]}}
 let ops=0;function conv(A,B){let C=empty(Math.min(s+1,A.a.length+B.a.length-1));for(let i=0;i<A.a.length;i++)if(A.a[i]>neg){for(let j=0;j<B.a.length&&i+j<C.a.length;j++)if(B.a[j]>neg){if(++ops>operationCap)throw Error('UNKNOWN operation cap');let q=A.a[i]+B.a[j],w=A.b[i]|B.b[j];if(q>C.a[i+j]||q===C.a[i+j]&&w<C.b[i+j]){C.a[i+j]=q;C.b[i+j]=w}}}return C}
 let infos=[],profiles=[];
 for(let c of comps){const ix=new Map(c.vs.map((v,i)=>[v,i])),n=c.vs.length;
  let factors=c.rows.map(r=>{let scope=R[r].map(v=>ix.get(v)).sort((a,b)=>a-b);return {scope,t:Array.from({length:8},(_,m)=>{let t=(m&1)+((m>>1)&1)+((m>>2)&1);return unit(t>=2?weight:t===0?-1:0)})}});
  let adj=new Map(c.vs.map((v,i)=>[i,new Set()]));for(let f of factors)for(let v of f.scope)for(let u of f.scope)if(v!==u)adj.get(v).add(u);
  let order=[],width=0;
  while(adj.size){let best=null,bs=null;for(let [v,S]of adj){let A=[...S],miss=0;for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)if(!adj.get(A[i]).has(A[j]))miss++;let q=[miss,S.size,v];if(!bs||q[0]<bs[0]||q[0]===bs[0]&&(q[1]<bs[1]||q[1]===bs[1]&&q[2]<bs[2])){best=v;bs=q}}
   let S=[...adj.get(best)].sort((a,b)=>a-b);width=Math.max(width,S.length);if(width>widthCap)throw Error('UNKNOWN width cap');
   order.push({v:c.vs[best],S:S.map(i=>c.vs[i])});
   const use=factors.filter(f=>f.scope.includes(best));factors=factors.filter(f=>!f.scope.includes(best));
   let U=[best,...S],out={scope:S,t:Array(1<<S.length)};
   for(let m=0;m<out.t.length;m++){
    let C=empty(1);for(let b=0;b<2;b++){
     let mask=(m<<1)|b,A=unit();for(let f of use){let t=0;for(let j=0;j<f.scope.length;j++)t|=((mask>>U.indexOf(f.scope[j]))&1)<<j;A=conv(A,f.t[t])}
     let len=Math.min(s+1,A.a.length+b);if(len>C.a.length){let Q=empty(len);Q.a.set(C.a);for(let i=0;i<C.b.length;i++)Q.b[i]=C.b[i];C=Q}
     for(let k=0;k<A.a.length&&k+b<C.a.length;k++)if(A.a[k]>neg){let q=A.a[k],w=A.b[k]|(b?1n<<BigInt(best):0n),t=k+b;if(q>C.a[t]||q===C.a[t]&&w<C.b[t]){C.a[t]=q;C.b[t]=w}}
    }out.t[m]=C;}
   factors.push(out);for(let v of S){adj.get(v).delete(best);for(let u of S)if(u!==v)adj.get(v).add(u)}adj.delete(best);
  }
  let P=unit();for(let f of factors){if(f.scope.length)throw Error('residual factor');P=conv(P,f.t[0])}
  // Verify every component profile witness against original physical rows.
  let hist=[];for(let k=0;k<P.a.length;k++)if(P.a[k]>neg){let w=P.b[k],nr=0;for(let j=0;j<n;j++)if(w&(1n<<BigInt(j)))nr++;if(nr!==k)throw Error('profile count');
   let double=0,zero=0;for(let r of c.rows){let t=R[r].reduce((a,v)=>a+Number((w>>BigInt(ix.get(v)))&1n),0);double+=Number(t>=2);zero+=Number(t===0)}if(weight*double-zero!==P.a[k])throw Error('profile objective');hist.push({k,value:P.a[k],double,zero,mask:w.toString(16)});
  }
  infos.push({rows:c.rows,vs:c.vs,width,order,profile:hist});profiles.push(P);
 }
 // Component knapsack. Store actual per-component selected counts as witnesses.
 let global=Array(s+1).fill(neg);global[0]=0;let prev=[];
 for(let i=0;i<profiles.length;i++){let P=profiles[i],next=Array(s+1).fill(neg),choice=Array(s+1).fill(-1);for(let t=0;t<=s;t++)if(global[t]>neg)for(let k=0;k<P.a.length&&t+k<=s;k++)if(P.a[k]>neg){if(++ops>operationCap)throw Error('UNKNOWN operation cap');let q=global[t]+P.a[k];if(q>next[t+k]){next[t+k]=q;choice[t+k]=k}}
  global=next;prev.push(choice);}
 const inactive=preselected.filter(v=>!inc.has(v)).sort((a,b)=>a-b);let tbest=-1,best=neg;for(let t=0;t<=s;t++)if(s-t<=inactive.length&&global[t]>best){best=global[t];tbest=t}
 if(tbest<0)throw Error('budget impossible');let left=tbest,counts=Array(comps.length);for(let i=comps.length-1;i>=0;i--){let k=prev[i][left];if(k<0)throw Error('DP backfill');counts[i]=k;left-=k}
 let removed=[];for(let i=0;i<comps.length;i++){let c=comps[i],w=profiles[i].b[counts[i]];for(let j=0;j<c.vs.length;j++)if(w&(1n<<BigInt(j)))removed.push(c.vs[j])}
 removed.push(...inactive.slice(0,s-tbest));removed.sort((a,b)=>a-b);let chosen=new Set(removed);if(chosen.size!==s||removed.some(v=>!sel[v]))throw Error('removed legal');for(let v of removed)sel[v]=0;
 let hist=[0,0,0,0],double=0,zero=0;for(let r of R){let c=r.reduce((a,v)=>a+sel[v],0);hist[c]++}for(let i of bad){let t=R[i].reduce((a,v)=>a+Number(chosen.has(v)),0);double+=Number(t>=2);zero+=Number(t===0)}
 let D=hist[0]+hist[2],Q=D+hist[3];if(D!==2*bad.length-2*double||Q!==D+zero||weight*double-zero!==best)throw Error('objective identity');
 let final=Array.from({length:N},(_,i)=>i).filter(i=>sel[i]);return {W,s,before,bad:bad.length,incident:inc.size,components:infos,ops,objective:best,double,zero,counts,inactive_fill:s-tbest,final_W:final.length,hist,D,Q,removed,final};
}

const rm=js('nav-fixed-N40320-portable-raw-and-raw-derived-chart-manifest-20261227.json'),raw=inflate(rm.files.find(f=>f.stem==='raw-original'));
const stem='b4-fixed-N40320-existing-h8-SCC-odd-word-exact-physical-removal-two-cover-width-DP-20261227';
const prior='b4-fixed-N40320-frozen-basis-existing-h4-h8-physical-SCC-exact-paid-restoration-20261227-h8';
const giant=js(prior+'-best-giant-selected.json'),sr=js('nav-fixed-N40320-root-independent-small-and-fixed-selected-manifest-20261227.json'),other=[];
for(let p of sr.parts){let b=read(p.name);if(sha(b)!==p.sha256)throw Error('nongiant hash');other.push(...JSON.parse(b.toString('utf8')))}
const pre=[...giant,...other],ans=exactTrim(raw,pre,{widthCap:12,operationCap:100000000}),summary=js(stem+'-result.json');
const ck=(a,s)=>{if(!a)throw Error(s)};
for(let k of ['W','s','bad','incident','ops','objective','double','zero','inactive_fill','final_W','D','Q'])ck(ans[k]===summary[k],k);
for(let k of ['before','counts','hist'])ck(JSON.stringify(ans[k])===JSON.stringify(summary[k]),k);
let components=[];for(let p of summary.component_parts){let b=read(p.name);ck(sha(b)===p.sha256,'profile checksum');let arr=JSON.parse(b.toString('utf8'));ck(arr.length===p.count,'profile count');components.push(...arr)}
ck(JSON.stringify(components)===JSON.stringify(ans.components),'all component profiles');
ck(JSON.stringify(js(stem+'-trim-removed-sorted.json'))===JSON.stringify(ans.removed),'removed witness');ck(sha(Buffer.from(JSON.stringify(ans.removed)))===summary.removed_sha256,'removed SHA');
let m=js(stem+'-final-legal-manifest.json'),a=[];for(let p of m.parts){let b=read(p.name);ck(sha(b)===p.sha256,'final part hash');let x=JSON.parse(b.toString('utf8'));ck(x.length===p.count,'final part count');a.push(...x)}
ck(JSON.stringify(a)===JSON.stringify(ans.final),'final selected witness');ck(sha(Buffer.from(JSON.stringify(a)))===m.sha256&&m.sha256===summary.selected_sha256,'whole word hash');
console.log(JSON.stringify(summary,null,2));
