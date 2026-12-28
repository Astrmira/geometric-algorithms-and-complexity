// Fixed N40320 existing derived artifacts only. No raw stock, optimizer, or alternate chart.
// Usage: node this-file.js DIRECTORY_CONTAINING_FROZEN_NAV_MANIFESTS_AND_CHUNKS
const fs=require("node:fs"), path=require("node:path"), crypto=require("node:crypto"), zlib=require("node:zlib");
const dir=process.argv[2];if(!dir)throw Error("directory required");
const read=n=>fs.readFileSync(path.join(dir,n)),sha=x=>crypto.createHash("sha256").update(x).digest("hex");
function checkedText(name,expected){let a=read(name);if(sha(a)===expected)return a.toString("utf8");let t=a.toString("utf8").trim();if(sha(t)!==expected)throw Error("checksum mismatch "+name);return t}
const M=JSON.parse(read("nav-fixed-N40320-post-chart-independent-readout-manifest-20261227.json"));
let types=[],map=[];
for(const e of M.type_parts){let a=JSON.parse(checkedText(e.name,e.sha256));if(a.length!==e.count)throw Error("type count");types.push(...a)}
for(const e of M.map_parts){let a=JSON.parse(checkedText(e.name,e.sha256));if(a.length!==e.count)throw Error("map count");map.push(...a)}
if(types.length!==632||map.length!==40320)throw Error("manifest count");
let weights=Array(types.length).fill(0);for(const i of map){if(!Number.isInteger(i)||i<0||i>=types.length)throw Error("map id");weights[i]++}
const signs=new Map();for(let i=0;i<types.length;i++){const [n,a]=types[i];let h=BigInt(n);signs.set(h,(signs.get(h)||0)+weights[i]*(a?-1:1))}
let ground=[...signs.keys()].filter(x=>x!==0n);
function rank(S){let b=new Map;for(let z of S){while(z){let p=z.toString(2).length-1;if(b.has(p))z^=b.get(p);else{b.set(p,z);break}}}return b.size}
const piv=new Map,bs=[],ex=[];
for(let z of ground){let e=0n;while(z){let p=z.toString(2).length-1;if(piv.has(p)){let a=piv.get(p);z^=a.z;e^=a.e}else{let h=1n<<BigInt(bs.length);bs.push(z);piv.set(p,{z,e:e^h});e=h;break}}ex.push(e)}
const ds=Array.from({length:bs.length},(_,i)=>i);function find(i){while(ds[i]!==i){ds[i]=ds[ds[i]];i=ds[i]}return i}function bits(p){let b=[];while(p){let z=p&-p;b.push(z.toString(2).length-1);p^=z}return b}
for(const e of ex){let b=bits(e);if(!b.length)throw Error("zero expression");for(let j=1;j<b.length;j++)ds[find(b[j])]=find(b[0])}
let comps=new Map;ground.forEach((x,i)=>{let r=find(bits(ex[i])[0]);if(!comps.has(r))comps.set(r,[]);comps.get(r).push(x)});
function sumset(S){let L=[0n,...S],B=new Set(L);for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++)B.add(L[i]^L[j]);return B}
function hist(a){let H=new Map;for(const x of a){let k=JSON.stringify(x);H.set(k,(H.get(k)||0)+1)}return [...H].map(([k,count])=>({...JSON.parse(k),count}))}
let W=ground.filter(x=>signs.get(x)!==0),allStats={types:types.length,normals:ground.length+1,rank:bs.length,components:comps.size,deg2:sumset(ground).size,jump:sumset(ground).size-ground.length-1,signedW:W.length,signedRank:rank(W),signedDeg2:sumset(W).size,componentHist:hist([...comps.values()].map(S=>{let V=S.filter(x=>signs.get(x)!==0);return{n:S.length,rank:rank(S),deg1:S.length+1,deg2:sumset(S).size,jump:sumset(S).size-S.length-1,signedW:V.length,signedRank:rank(V),signedDeg2:sumset(V).size}}))};
const Pm=JSON.parse(read("nav-fixed-N40320-post-lattice-CNF-provenance-mapping-small-tables-manifest-20261227.json"));
let z="";for(const e of Pm.entries){let t=checkedText(e.name,e.sha256);if(t.length!==e.chars)throw Error("derived chunk length");z+=t}
const zip=Buffer.from(z,"base64");if(zip.length!==Pm.zlib_bytes||sha(zip)!==Pm.zlib_sha256)throw Error("zip SHA");
const buf=zlib.inflateSync(zip);if(buf.length!==Pm.bytes||sha(buf)!==Pm.sha256||sha(buf)!=="6df0298459654b98593094cddc8931561bdf34696095eedf288952b0f665b408")throw Error("decoded SHA");
const dec=JSON.parse(buf),G=dec.giant,ns=G.root_normals.map(BigInt);
if(ns.length!==243)throw Error("giant count");
let groups=new Map;
for(const [ls,row,mask] of G.clauses_with_actual_provenance){let ids=ls.map(x=>Math.abs(x)-1),signmask=ls.reduce((k,x,i)=>k|((x<0?1:0)<<i),0);if(signmask!==mask||ids.length!==3||ids.some((x,i)=>x<0||x>=ns.length||(i&&x<=ids[i-1]))||(ns[ids[0]]^ns[ids[1]]^ns[ids[2]])!==0n)throw Error("invalid actual clause");let k=ids.join(",");if(!groups.has(k))groups.set(k,[]);groups.get(k).push({ids,row,mask})}
let P=[];for(const a of groups.values()){let even=a.filter(x=>[0,3,5,6].includes(x.mask));if(a.length!==5||new Set(a.map(x=>x.mask)).size!==5||even.length!==1)throw Error("not one witnessed physical row hard pattern");let {ids,row,mask}=even[0],sig=ids.map((_,i)=>(mask>>i&1)?-1:1);for(const x of [0,3,5,6]){let v=1+sig.reduce((s,c,i)=>s+c*((x>>i&1)?-1:1),0);if(v!==(x===mask?4:0))throw Error("row formula")};P.push({ids,sig,row})}
if(P.length!==128)throw Error("plane count");
let adj=Array.from({length:ns.length},()=>[]);P.forEach((p,j)=>p.ids.forEach(i=>adj[i].push(j)));
let active=Array(P.length).fill(true),events=[],pivots=new Set;
for(;;){let found=null;for(let j=0;j<P.length;j++)if(active[j]){let v=P[j].ids.find(i=>adj[i].filter(k=>active[k]).length===1);if(v!==undefined){found=[j,v];break}}if(!found)break;active[found[0]]=false;events.push(found);pivots.add(found[1])}
if(events.length!==P.length)throw Error("not full peel");
let free=ns.map((_,i)=>i).filter(i=>!pivots.has(i)),idx=new Map(free.map((i,j)=>[i,j+1]));const repr=Array(ns.length).fill(null);
for(const i of free)repr[i]=new Map([[idx.get(i),1]]);
for(let j=events.length-1;j>=0;j--){let [r,v]=events[j],p=P[r],k=p.ids.indexOf(v),s=p.sig[k],m=new Map([[0,-s]]);for(let i=0;i<3;i++)if(i!==k){let z=repr[p.ids[i]];if(!z)throw Error("peel restore");for(const [x,c]of z){let val=(m.get(x)||0)-s*p.sig[i]*c;if(val)m.set(x,val);else m.delete(x)}}repr[v]=m}
for(const p of P){let m=new Map([[0,1]]);for(let i=0;i<3;i++)for(const [x,c]of repr[p.ids[i]]){let val=(m.get(x)||0)+p.sig[i]*c;if(val)m.set(x,val);else m.delete(x)}if(m.size)throw Error("row not killed")}
let all=[0n,...ns],lin=[new Map(),...repr.map(m=>new Map([...m].filter(([i])=>i>0)))],pairs=new Map,rels=[];
for(let i=0;i<all.length;i++)for(let j=i;j<all.length;j++){let z=all[i]^all[j];if(!pairs.has(z))pairs.set(z,[i,j]);else rels.push([i,j,...pairs.get(z)])}
function mon(i,j){if(i>j)[i,j]=[j,i];return (i-1)*free.length-((i-1)*i/2)+(j-1)}
function prod(a,b,s,m){for(const [i,x]of lin[a])for(const[j,y]of lin[b]){let k=mon(i,j),v=(m.get(k)||0)+s*x*y;if(v)m.set(k,v);else m.delete(k)}}
let rows=[];for(const [a,b,c,d]of rels){let m=new Map;prod(a,b,1,m);prod(c,d,-1,m);if(m.size)rows.push([...m])}
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t}return a}
let R=new Map,maxNNZ=0,total=0,dep=0,steps=0,maxBits=0,pivHist={};
for(const row of rows){let m=new Map(row.map(([i,c])=>[i,BigInt(c)]));while(m.size){let k=Math.min(...m.keys()),c=m.get(k);if(!R.has(k)){let g=0n;for(const v of m.values())g=gcd(g,v);if(c<0n)g=-g;for(const[x,a]of m)m.set(x,a/g);maxNNZ=Math.max(maxNNZ,m.size);total+=m.size;let p=m.get(k).toString();pivHist[p]=(pivHist[p]||0)+1;for(const v of m.values())maxBits=Math.max(maxBits,(v<0n?-v:v).toString(2).length);R.set(k,m);break}let b=R.get(k),p=b.get(k);for(const[x,a]of m)m.set(x,a*p);for(const[x,a]of b){let v=(m.get(x)||0n)-c*a;if(v)m.set(x,v);else m.delete(x)}if(m.has(k))throw Error("pivot");if(m.size){let g=0n;for(const v of m.values())g=gcd(g,v);if(g!==1n)for(const[x,a]of m)m.set(x,a/g)}steps++}if(!m.size)dep++}
let giantStats={planeCount:P.length,D1:all.length,D2:pairs.size,R1Rank:P.length,free:free.length,kernel:rels.length,nonzeroKernelRows:rows.length,totalNNZ:rows.reduce((s,m)=>s+m.length,0),maxRowNNZ:Math.max(...rows.map(m=>m.length)),kernelRank:R.size,reducedNNZ:total,maxNNZ,maxBits,pivHist,steps,dep,ambient:free.length*(free.length+1)/2-R.size};
function charParity(x){let v=0;while(x){v^=1;x&=x-1}return v}
function smallRank(A,p=101){let a=A.map(r=>r.map(x=>(x+p)%p)),n=a.length,m=a[0]?.length||0,t=0;function inv(x){for(let y=1;y<p;y++)if(x*y%p===1)return y;throw Error("inv")}for(let j=0;j<m&&t<n;j++){let i=t;while(i<n&&!a[i][j])i++;if(i===n)continue;[a[t],a[i]]=[a[i],a[t]];let b=inv(a[t][j]);for(let l=j;l<m;l++)a[t][l]=a[t][l]*b%p;for(i=t+1;i<n;i++){let c=a[i][j];if(!c)continue;for(let l=j;l<m;l++){a[i][l]=(a[i][l]-c*a[t][l])%p;if(a[i][l]<0)a[i][l]+=p}}t++}return t}
let st=[];
for(const c of dec.small){let b=c.basis_normals.map(BigInt),mp=new Map;for(let m=0;m<1<<b.length;m++){let x=0n;for(let i=0;i<b.length;i++)if(m>>i&1)x^=b[i];mp.set(x,m)}let match=[...comps.values()].filter(S=>S.some(x=>mp.has(x)));if(match.length!==1||!match[0].every(x=>mp.has(x)))throw Error("small matroid comp");let S=[0,...match[0].map(x=>mp.get(x))],D=new Set;for(const a of S)for(const b of S)D.add(a^b);let zero=c.truth_table_z_Q_W.filter(a=>a[1]===0).map(a=>a[0]);let r1=smallRank(zero.map(z=>S.map(f=>charParity(z&f)?-1:1))),r2=smallRank(zero.map(z=>[...D].map(f=>charParity(z&f)?-1:1)));if(r1!==zero.length||r2!==zero.length)throw Error("rational rank not certified by full row modular rank");st.push({dim:c.dim,zero:zero.length,S:S.length,D:D.size,r1,r2})}
let pa=st.reduce((t,x)=>t+x.r1-1,0),pb=st.reduce((t,x)=>t+x.r2-1,0),cross=(pa*pa-st.reduce((t,x)=>t+(x.r1-1)**2,0))/2;
const smallStats={hist:hist(st),productD1Rank:1+pa,productD2Rank:1+pb+cross,productJump:pb-pa+cross};
console.log(JSON.stringify({verifiedDerivedSHA:sha(buf),allStats,giantStats,smallStats},null,2));
