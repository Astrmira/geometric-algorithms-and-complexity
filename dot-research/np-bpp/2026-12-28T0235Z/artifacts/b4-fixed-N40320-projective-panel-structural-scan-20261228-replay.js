
function sha256(input){
 const K=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
 let raw=typeof input==="string"?Array.from(input,c=>c.charCodeAt(0)):Array.from(input),n=raw.length;raw.push(128);while(raw.length%64!==56)raw.push(0);let bits=BigInt(n)*8n;for(let i=7;i>=0;i--)raw.push(Number((bits>>BigInt(8*i))&255n));
 let H=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
 const rr=(x,n)=>(x>>>n)|(x<<(32-n));
 for(let p=0;p<raw.length;p+=64){const w=Array(64).fill(0);for(let i=0;i<16;i++)w[i]=(raw[p+4*i]<<24)|(raw[p+4*i+1]<<16)|(raw[p+4*i+2]<<8)|raw[p+4*i+3];for(let i=16;i<64;i++){const a=w[i-15],b=w[i-2];w[i]=(w[i-16]+(rr(a,7)^rr(a,18)^(a>>>3))+w[i-7]+(rr(b,17)^rr(b,19)^(b>>>10)))|0}let [a,b,c,d,e,f,g,h]=H;for(let i=0;i<64;i++){const t1=(h+(rr(e,6)^rr(e,11)^rr(e,25))+((e&f)^((~e)&g))+K[i]+w[i])|0,t2=((rr(a,2)^rr(a,13)^rr(a,22))+((a&b)^(a&c)^(b&c)))|0;h=g;g=f;f=e;e=(d+t1)|0;d=c;c=b;b=a;a=(t1+t2)|0}H=H.map((z,i)=>(z+[a,b,c,d,e,f,g,h][i])|0)}
 return H.map(x=>(x>>>0).toString(16).padStart(8,"0")).join("")
}
function decode64(s){const A="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",out=[];let x=0,b=0;for(const c of s){if(c==="=")break;const v=A.indexOf(c);if(v<0)continue;x=(x<<6)|v;b+=6;if(b>=8){b-=8;out.push((x>>>b)&255)}}return new Uint8Array(out)}
function unzipZlib(data){
 if((data[0]&15)!==8||((data[0]<<8)+data[1])%31!==0||(data[1]&32))throw Error("zlib header");
 let pos=16,out=[];
 const raw=n=>{let z=0;for(let i=0;i<n;i++){if(pos>=data.length*8)throw Error("EOF");z|=((data[pos>>3]>>(pos&7))&1)<<i;pos++}return z};
 function tree(L){let max=Math.max(...L),cnt=Array(max+1).fill(0),next=Array(max+1).fill(0),M=Array.from({length:max+1},()=>new Map());for(let l of L)if(l)cnt[l]++;let code=0;for(let i=1;i<=max;i++){code=(code+(cnt[i-1]||0))<<1;next[i]=code}for(let i=0;i<L.length;i++)if(L[i])M[L[i]].set(next[L[i]]++,i);return {M,max}}
 function sym(T){let code=0;for(let i=1;i<=T.max;i++){code=(code<<1)|raw(1);if(T.M[i].has(code))return T.M[i].get(code)}throw Error("bad huffman "+pos)}
 const LB=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],LE=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0];
 const DB=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],DE=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13];
 let final=0;
 while(!final){final=raw(1);const type=raw(2);if(type===0){pos=(pos+7)&~7;const l=raw(16),n=raw(16);if((l^n)!==65535)throw Error("stored");for(let i=0;i<l;i++)out.push(raw(8));continue}
 let lit,dist;
 if(type===1){lit=tree(Array.from({length:288},(_,i)=>i<144?8:i<256?9:i<280?7:8));dist=tree(Array(32).fill(5))}
 else if(type===2){const hlit=raw(5)+257,hdist=raw(5)+1,hcl=raw(4)+4,ord=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],C=Array(19).fill(0);for(let i=0;i<hcl;i++)C[ord[i]]=raw(3);const T=tree(C),L=[];while(L.length<hlit+hdist){let q=sym(T);if(q<16)L.push(q);else{let count=q===16?raw(2)+3:q===17?raw(3)+3:raw(7)+11,v=q===16?L[L.length-1]:0;for(let j=0;j<count;j++)L.push(v)}}if(L.length!==hlit+hdist)throw Error("dynamic length");lit=tree(L.slice(0,hlit));dist=tree(L.slice(hlit))}
 else throw Error("type");
 while(true){let q=sym(lit);if(q<256)out.push(q);else if(q===256)break;else{let k=q-257,len=LB[k]+raw(LE[k]),j=sym(dist),d=DB[j]+raw(DE[j]);if(d>out.length)throw Error("distance");for(let i=0;i<len;i++)out.push(out[out.length-d])}}
 }
 return new Uint8Array(out)
}
function ascii(U){let s="";for(let i=0;i<U.length;i+=16384)s+=String.fromCharCode(...U.slice(i,i+16384));return s}


const pop=x=>{let n=0;while(x){x&=x-1;n++}return n};
const B=vs=>{const piv=new Map(),basis=[];for(const v of vs){let x=v;while(x){const k=x.toString(2).length-1;if(piv.has(k))x^=piv.get(k);else{piv.set(k,x);basis.push(v);break}}}return basis};
const sort=(a,b)=>a<b?-1:a>b?1:0,key=xs=>xs.map(String).join(",");
function span(vs){let S=[0n];for(const v of B(vs))S=[...S,...S.map(x=>x^v)];return S.sort(sort)}
function scan(D){
 const L=D.giant.root_normals.map(BigInt),S=new Set(L.map(String)),tri=[];
 if(!L.every((v,i)=>i===0||L[i-1]<v))throw Error("strict input ordering");
 for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j],c=a^b;if(c>b&&S.has(String(c)))tri.push([a,b,c])}
 const full=new Map();
 for(const T of tri)for(const c of L){if(T.includes(c))continue;const ext=[c,c^T[0],c^T[1],c^T[2]];if(ext.every(x=>S.has(String(x)))){const A=[...T,...ext].sort(sort);full.set(key(A),A)}}
 // Fixed deterministic fallback singleton basis; not selected by trying alternatives.
 const basis=[],piv=new Map();
 for(const v of L){let x=v,r=1n<<BigInt(basis.length);while(x){const k=x.toString(2).length-1;if(piv.has(k)){const p=piv.get(k);x^=p.x;r^=p.r}else{basis.push(v);piv.set(k,{x,r});break}}}
 const rep=L.map(v=>{let x=v,r=0n;while(x){const k=x.toString(2).length-1,p=piv.get(k);x^=p.x;r^=p.r}return r});
 const supportHist={normal:{},clauseType:{}};
 const count=x=>{let a=x,n=0;while(a){a&=a-1n;n++}return n};
 for(const x of rep){const k=count(x);supportHist.normal[k]=(supportHist.normal[k]||0)+1}
 const planes=new Map();
 for(const [cl] of D.giant.clauses_with_actual_provenance){
  const A=cl.map(i=>L[Math.abs(i)-1]).sort(sort);
  if(A.length!==3||A.some(v=>typeof v!=="bigint"||!v)||A[0]===A[1]||A[1]===A[2]||(A[0]^A[1]^A[2])!==0n)throw Error("not actual plane");
  planes.set(key(A),A);
  const z=cl.reduce((s,v)=>s|rep[Math.abs(v)-1],0n),k=count(z);supportHist.clauseType[k]=(supportHist.clauseType[k]||0)+1
 }
 const P=[...planes.values()],candidates=new Map();
 for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)if(P[i].some(x=>P[j].includes(x))){const A=span([...P[i],...P[j]]).filter(Boolean);if(A.length!==7)throw Error("rank3");candidates.set(key(A),A)}
 const hist={},qual=[];
 for(const A of candidates.values()){
  const actual=P.filter(B=>B.every(x=>A.includes(x))).length,lines=A.filter(x=>S.has(String(x))).length,h=actual+":"+lines;hist[h]=(hist[h]||0)+1;if(actual>=4)qual.push(A)
 }
 const smallHist={},small=[];
 for(let j=0;j<D.small.length;j++){
  const c=D.small[j],d=c.dim,T=c.truth_table_z_Q_W;
  if(T.length!==1<<d||!T.every((r,i)=>r[0]===i))throw Error("truth table order");
  const w=[],q=[];
  for(let a=1;a<1<<d;a++){
   if(T.reduce((s,[z,Q,W])=>s+((pop(a&z)&1)?-W:W),0))w.push(a);
   if(T.reduce((s,[z,Q,W])=>s+((pop(a&z)&1)?-Q:Q),0))q.push(a);
  }
  const u=[...new Set([...w,...q])].sort((a,b)=>a-b),k=d+":"+w.length+":"+q.length+":"+u.length;
  smallHist[k]=(smallHist[k]||0)+1;small.push({component:j,dim:d,w,q,union:u,fullCertified:u.length===(1<<d)-1})
 }
 return {giant:{normals:L.length,rank:basis.length,allAlgebraicTriangles:tri.length,completePanels:full.size,actualClauseTypes:D.giant.clauses_with_actual_provenance.length,actualHomogeneousRowPlanes:P.length,candidateRank3Spans:candidates.size,actualPlaneLineHistogram:hist,threshold4Qualifying:qual.length,singletonFallbackSupportHist:supportHist},small:{hist:smallHist,details:small}}
}

if(typeof require==="function"){
 const fs=require("fs"),path=require("path"),M=JSON.parse(fs.readFileSync(process.argv[2],"utf8"));
 if(M.sha256!=="6df0298459654b98593094cddc8931561bdf34696095eedf288952b0f665b408")throw Error("fixed manifest");
 let s="";for(const e of M.entries){const t=fs.readFileSync(path.join(path.dirname(process.argv[2]),e.name),"utf8");if(t.length!==e.chars||sha256(t)!==e.sha256)throw Error("chunk hash");s+=t}
 const U=decode64(s);if(U.length!==M.zlib_bytes||sha256(U)!==M.zlib_sha256)throw Error("zlib hash");
 const V=unzipZlib(U);if(V.length!==M.bytes||sha256(V)!==M.sha256)throw Error("raw hash");
 console.log(JSON.stringify({manifestSHA:M.sha256,...scan(JSON.parse(ascii(V)))},null,2));
}
