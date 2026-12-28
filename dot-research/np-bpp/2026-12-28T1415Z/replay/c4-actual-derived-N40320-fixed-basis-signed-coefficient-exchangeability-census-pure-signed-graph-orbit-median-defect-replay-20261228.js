'use strict';
// No raw inventory. One fixed existing derived physical type dictionary.
function census(j){
 const nrm=[...new Set(j.types.map(x=>x[0]))].map(BigInt).filter(v=>v!==0n).sort((a,b)=>a<b?-1:a>b?1:0);
 const lead=v=>v.toString(2).length-1,piv=new Map(),B=[];
 function reduce(v){let c=0n;while(v){const p=lead(v),z=piv.get(p);if(!z)break;v^=z[0];c^=z[1]}return [v,c]}
 for(const h of nrm){const [r,c]=reduce(h);if(r){const bit=1n<<BigInt(B.length);piv.set(lead(r),[r,c^bit]);B.push(h)}}
 const d=B.length;let n=0,C2=0;const A=new Map();
 for(const [h0,o,m] of j.types){n+=m;const h=BigInt(h0);if(h===0n){C2+=2*o*m;continue}C2+=m;const [r,v]=reduce(h);if(r)throw Error('basis');A.set(v,(A.get(v)||0)-(o?-1:1)*m)}
 for(const [h,c] of A)if(c===0)A.delete(h);
 const keys=[...A],bs=B.map((_,i)=>1n<<BigInt(i));
 let checked=0,n0=0,n1=0,both=0,min0=Infinity,min1=Infinity;const edges=[],hist=new Map();
 for(let i=0;i<d;i++)for(let k=i+1;k<d;k++){
  const x=bs[i]|bs[k];let e0=0,e1=0;
  for(const [h,c] of keys){
   const q=h&x;if(q===0n||q===x)continue;
   const z=A.get(h^x);if(z===undefined){e0+=2*Math.abs(c);e1+=2*Math.abs(c)}
   else {e0+=Math.abs(c-z);e1+=Math.abs(c+z)}
  }
  checked++;if(e0===0){n0++;edges.push([i,k,0])}if(e1===0){n1++;edges.push([i,k,1])}if(e0===0&&e1===0)both++;
  if(e0>0)min0=Math.min(min0,e0);if(e1>0)min1=Math.min(min1,e1);
  const z=Math.min(e0,e1);hist.set(z,(hist.get(z)||0)+1)
 }
 const comp=components(d,edges);let orbit=1n;
 for(const c of comp)orbit*=BigInt(c.frustrated?2:c.labels.length+1);
 const piv2=new Map();for(let v of A.keys()){while(v&&piv2.has(lead(v)))v^=piv2.get(lead(v));if(v)piv2.set(lead(v),v)}
 const used=[...A.keys()].reduce((a,b)=>a|b,0n),pop=n=>n.toString(2).split('1').length-1;
 let invisible=0;const details=[];
 for(const c of comp){let mask=0n;for(const i of c.labels)mask|=bs[i];let whole=0,partial=0,absent=0;
  for(const h of A.keys()){if((h&mask)===mask)whole++;else if(h&mask)partial++;else absent++}
  if(whole===0&&partial===0){invisible+=c.labels.length;orbit/=BigInt(c.frustrated?2:c.labels.length+1)}
  details.push({size:c.labels.length,frustrated:c.frustrated,whole,partial,absent});
 }
 const data={n,declaredRank:j.rank,d,types:j.types.length,nrm:nrm.length,net:A.size,C2,checked,n0,n1,both,min0,min1,
  components:details.reduce((o,a)=>(o[a.size+'/'+a.frustrated]=(o[a.size+'/'+a.frustrated]||0)+1,o),{}),
  netRank:piv2.size,netUsedCoordinates:pop(used),invisible,orbitAfterInvisible:orbit.toString(),orbitLog2:Math.log2(Number(orbit)),
  minDefect2Histogram:[...hist].sort((a,b)=>a[0]-b[0]),nonSingletons:details.filter(c=>c.size>1)};
 return data;
}
function components(d,edges){
 const adj=Array.from({length:d},()=>[]);for(const [i,k,e] of edges){adj[i].push([k,e]);adj[k].push([i,e])}
 const seen=new Map(),comp=[];
 for(let i=0;i<d;i++){if(seen.has(i))continue;seen.set(i,0);const labels=[i];let frustrated=false;
  for(let p=0;p<labels.length;p++){const u=labels[p],s=seen.get(u);for(const [v,e] of adj[u]){const t=s^e;
   if(!seen.has(v)){seen.set(v,t);labels.push(v)}else if(seen.get(v)!==t)frustrated=true}}
  comp.push({labels,frustrated,gauge:labels.map(i=>seen.get(i))});
 }
 return comp;
}
function graphOrbitTest(){
 const d=4,pairs=[];for(let i=0;i<d;i++)for(let j=i+1;j<d;j++)pairs.push([i,j]);
 let graphs=0,orbits=0,words=0;
 for(let spec=0;spec<4**pairs.length;spec++){
  let z=spec;const edges=[];for(const [i,j]of pairs){const m=z%4;z=Math.floor(z/4);if(m&1)edges.push([i,j,0]);if(m&2)edges.push([i,j,1])}
  const comp=components(d,edges);let expected=1;for(const c of comp)expected*=c.frustrated?2:c.labels.length+1;
  const signature=w=>comp.map(c=>{let n=0;for(let i=0;i<c.labels.length;i++)n+=((w>>c.labels[i])&1)^c.gauge[i];return c.frustrated?n%2:n}).join(',');
  const unseen=new Set(Array.from({length:1<<d},(_,i)=>i)),sigs=new Set();
  while(unseen.size){const start=unseen.values().next().value,sig=signature(start),Q=[start];unseen.delete(start);sigs.add(sig);
   for(let t=0;t<Q.length;t++)for(const [i,j,s]of edges){const w=Q[t],a=(w>>i)&1,b=(w>>j)&1,v=(a^b^s)?w^(1<<i)^(1<<j):w;
    if(signature(v)!==sig)throw Error('signature drift');if(unseen.delete(v))Q.push(v)}
   for(let w=0;w<1<<d;w++)if((signature(w)===sig)!==Q.includes(w))throw Error('orbit mismatch');
   orbits++;words+=Q.length;
  }
  if(sigs.size!==expected)throw Error('macrostate count');graphs++;
 }
 return {graphs,orbits,words};
}
function medianTest(){
 const d=3,M=1<<d;let dictionaries=0,configurations=0;
 const cons=Array.from({length:3},(_,i)=>[i]);
 function pop(x){let n=0;for(;x;x>>=1)n+=x&1;return n}
 function swap(h,i,j){return ((h>>i)&1)!==((h>>j)&1)?h^(1<<i)^(1<<j):h}
 for(let t=0;t<3**(M-1);t++){
  let z=t,c=Array(M).fill(0);for(let h=1;h<M;h++){c[h]=z%3-1;z=Math.floor(z/3)}dictionaries++;
  for(const [part,fr] of [[[[0,1,2]],[false]],[[[0,1,2]],[true]],[[[0,1],[2]],[false,false]],[[[0,1],[2]],[true,false]]]){
   const good=new Map();let forced=0;
   for(let h=1;h<M;h++){let sig=[],ok=true;for(let q=0;q<part.length;q++){let w=part[q].reduce((s,i)=>s+((h>>i)&1),0);
    if(fr[q]&&w!==0&&w!==part[q].length)ok=false;sig.push(w)}
    if(!ok){forced+=Math.abs(c[h]);continue}sig=sig.join(',');if(!good.has(sig))good.set(sig,[]);good.get(sig).push(c[h])}
   let eta=forced,avgErr=forced;for(let a of good.values()){a=a.slice().sort((x,y)=>x-y);const med=a[Math.floor(a.length/2)],avg=a.reduce((s,x)=>s+x,0)/a.length;
    const e=a.reduce((s,x)=>s+Math.abs(x-med),0);eta+=e;avgErr+=a.reduce((s,x)=>s+Math.abs(x-avg),0);
    for(let v=-1;v<=1;v++)if(a.reduce((s,x)=>s+Math.abs(x-v),0)<e)throw Error('median not optimal')
   }
   let bound=0;for(let q=0;q<part.length;q++){const p=part[q];for(let i=1;i<p.length;i++){for(let j=0;j<i;j++){let e=0;for(let h=1;h<M;h++)e+=Math.abs(c[h]-c[swap(h,p[i],p[j])]);bound+=e/(i+1)}
    if(fr[q]){let e=0;for(let h=1;h<M;h++)if(pop(h&((1<<p[0])|(1<<p[i])))===1)e+=2*Math.abs(c[h]);bound+=e/2}}}
   if(eta>avgErr+1e-8||avgErr>bound+1e-8)throw Error('defect inequality');
   configurations++;
  }
 }
 return {dictionaries,configurations};
}
if(typeof module!=='undefined')module.exports={census,graphOrbitTest,medianTest};
if(typeof require!=='undefined'&&require.main===module){
 const fs=require('node:fs'),j=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
 console.log(JSON.stringify({actual:census(j),pure:{orbit:graphOrbitTest(),median:medianTest()}},null,2));
}
