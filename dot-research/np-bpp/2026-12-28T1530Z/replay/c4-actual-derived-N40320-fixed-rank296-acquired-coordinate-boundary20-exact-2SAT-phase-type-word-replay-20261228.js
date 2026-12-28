
// Fixed exact conditional phase solver on the authorized derived rank296 type/row bank
// and separately frozen deterministic acquired coordinate boundary/basis.
function run(TObj,RObj,Census,capMS=90000){
 const t0=Date.now(),norm=TObj.types.map(t=>BigInt(t[0])),off=TObj.types.map(t=>t[1]),mult=TObj.types.map(t=>t[2]),R=RObj.row_types,dim=TObj.rank;
 const H=Census.Hbasis.map(BigInt),Q=Census.terminalBasis.map(BigInt),k=H.length,nq=Q.length;
 if(k!==20||nq!==197||dim!==296)throw Error("wrong fixed acquired chart");
 const msb=x=>x.toString(2).length-1;
 function add(B,x){while(x){let p=msb(x);if(B.has(p))x^=B.get(p);else{B.set(p,x);return true}}return false}
 function parityBig(x){let u=0;while(x){x&=x-1n;u^=1}return u}
 function parity32(x){x^=x>>>16;x^=x>>>8;x^=x>>>4;x&=15;return (0x6996>>>x)&1}
 const full=[...H,...Q],piv=new Map();
 for(const v of full)if(!add(piv,v))throw Error("dependent acquired basis");
 for(const v of norm)if(add(piv,v))full.push(v);
 if(full.length!==dim||piv.size!==dim)throw Error("incomplete actual basis");
 // Map actual normal to coordinates in [boundary, acquired quotient axes, inactive complement].
 const D=new Map();for(let i=0;i<full.length;i++){let x=full[i],c=1n<<BigInt(i);
   while(x){let p=msb(x);if(!D.has(p)){D.set(p,[x,c]);break}let [a,b]=D.get(p);x^=a;c^=b}
   if(!x)throw Error("dependent full basis")
 }
 function coord(v){let x=v,c=0n;while(x){let p=msb(x),d=D.get(p);if(!d)throw Error("outside actual chart");x^=d[0];c^=d[1]}return c}
 const coords=norm.map(coord),maskH=(1n<<BigInt(k))-1n,maskQ=(1n<<BigInt(nq))-1n;
 let events=[],constant=[],always=0,activeMass=0,types=0;
 for(let r=0;r<R.length;r++){
   const [ids,m]=R[r],ns=ids.map(i=>norm[i]),bs=ids.map(i=>off[i]);
   if(ns.reduce((x,y)=>x^y,0n)!==0n||bs.reduce((x,y)=>x^y,0)!==1)throw Error("odd row identity");
   let piv=new Map(),empty=false;for(let i=0;i<3;i++){let v=ns[i],rhs=1^bs[i];while(v){let p=msb(v);if(!piv.has(p)){piv.set(p,[v,rhs]);break}let [a,b]=piv.get(p);v^=a;rhs^=b}if(!v&&rhs){empty=true;break}}
   if(empty){always+=m;continue}
   let hb=ids.map(i=>Number(coords[i]&maskH)),
       qb=ids.map(i=>(coords[i]>>BigInt(k))&maskQ),
       free=ids.map(i=>coords[i]>>BigInt(k+nq));
   if(free.some(x=>x))throw Error("nonempty event depends on inactive complement");
   let ax=[];for(let v of qb){let z=v;while(z){let j=msb(z);if(!ax.includes(j))ax.push(j);z^=1n<<BigInt(j)}}
   ax.sort((a,b)=>a-b);if(ax.length>2)throw Error("not coordinate event");
   let lc=qb.map(v=>ax.reduce((u,j,i)=>u|((Number(v>>BigInt(j)&1n))<<i),0)),table=new Int8Array(8);table.fill(-1);
   for(let pattern=0;pattern<8;pattern++)for(let a=0;a<(1<<ax.length);a++){
     if(lc.every((v,i)=>(parity32(v&a)^((pattern>>i)&1))===(1^bs[i]))){
       if(table[pattern]>=0)throw Error("multiple forbidden local patterns");
       table[pattern]=a;
     }
   }
   let E={r,m,hb,ax,table};if(!ax.length)constant.push(E);else events.push(E);activeMass+=m;types++;
 }
 if(always!==Census.always||activeMass!==12384||always+activeMass!==40320||types!==Census.eventRows)throw Error("event owner coverage");
 function bad(E,h){return E.table[parity32(E.hb[0]&h)|(parity32(E.hb[1]&h)<<1)|(parity32(E.hb[2]&h)<<2)]}
 function sat(clauses){
   let A=Array.from({length:2*nq},()=>[]),B=Array.from({length:2*nq},()=>[]);
   function edge(a,b){A[a].push(b);B[b].push(a)}
   for(let C of clauses){let a=C[0];if(C.length===1)edge(a,a^1);else{let b=C[1];edge(a,b^1);edge(b,a^1)}}
   let seen=new Uint8Array(2*nq),ord=[];
   function f(i){if(seen[i])return;seen[i]=1;for(let j of A[i])f(j);ord.push(i)}
   for(let i=0;i<2*nq;i++)f(i);
   let comp=new Int32Array(2*nq);comp.fill(-1);let c=0;
   function g(i){if(comp[i]>=0)return;comp[i]=c;for(let j of B[i])g(j)}
   for(let k=ord.length-1;k>=0;k--){let i=ord[k];if(comp[i]<0){g(i);c++}}
   let x=new Uint8Array(nq);for(let i=0;i<nq;i++){if(comp[2*i]===comp[2*i+1])return null;x[i]=comp[2*i+1]>comp[2*i]?1:0}
   for(let C of clauses)if(C.every(l=>x[l>>1]===(l&1)))throw Error("SCC model wrong");
   return x
 }
 let tested=0,rejectedConstants=0,unsat=0,satCalls=0,clausesTotal=0,found=null;
 const cap=1<<k;
 for(let h=0;h<cap;h++){
   if(Date.now()-t0>capMS)break;
   tested++;let badConstant=false;for(let E of constant)if(bad(E,h)>=0){badConstant=true;break}
   if(badConstant){rejectedConstants++;continue}
   const clauses=[];
   for(let E of events){let a=bad(E,h);if(a>=0)clauses.push(E.ax.map((v,j)=>2*v+((a>>j)&1)))}
   satCalls++;clausesTotal+=clauses.length;
   let x=sat(clauses);if(x!==null){found={h,x};break}unsat++;
 }
 if(!found)return {status:tested===cap?"EXACT_NO_DERIVED_CHART":"UNKNOWN_CAP",tested,rejectedConstants,unsat,satCalls,clausesTotal,cap,capMS,elapsedMS:Date.now()-t0};
 // Solve full original normal-functional linear system with inactive complement evaluations zero.
 let rhs=full.map((_,i)=>i<k?(found.h>>i&1):i<k+nq?found.x[i-k]:0),B=new Map();
 for(let i=0;i<full.length;i++){let v=full[i],b=rhs[i];while(v){let p=msb(v);if(!B.has(p)){B.set(p,[v,b]);break}let [a,c]=B.get(p);v^=a;b^=c}if(!v&&b)throw Error("basis RHS inconsistent")}
 let z=0n;for(let p of [...B.keys()].sort((a,b)=>a-b)){let [v,b]=B.get(p);if(parityBig(z&v)^b)z|=1n<<BigInt(p)}
 if(full.some((v,i)=>parityBig(z&v)!==rhs[i]))throw Error("bad actual functional");
 let word=norm.map((v,i)=>parityBig(z&v)^off[i]),W=word.reduce((s,x,i)=>s+x*mult[i],0),hist=[0,0,0,0],check=0,counts=Array(norm.length).fill(0);
 for(let [ids,m] of R){let cnt=ids.reduce((s,i)=>s+word[i],0);hist[cnt]+=m;check+=m;ids.forEach(i=>counts[i]+=m)}
 if(hist[1]!==40320||check!==40320||W!==13440||counts.some((x,i)=>x!==3*mult[i]))throw Error("actual type-level exact check failed");
 return {status:"EXACT_YES_DERIVED_TYPE_LEVEL",tested,rejectedConstants,unsat,satCalls,clausesTotal,cap,capMS,elapsedMS:Date.now()-t0,rank:dim,boundaryRank:k,quotientRank:nq,inactiveRank:dim-k-nq,boundaryProfile:found.h,quotientBits:[...found.x].join(""),phaseHex:"0x"+z.toString(16),typeBits:word.join(""),W,hist,verifiedWeightedRows:check,physicalCoverage:40320,constantEvents:constant.length,otherEvents:events.length}
}

if(typeof process!='undefined'){const fs=require('fs'); console.log(JSON.stringify(run(JSON.parse(fs.readFileSync(process.argv[2],'utf8')),JSON.parse(fs.readFileSync(process.argv[3],'utf8')),JSON.parse(fs.readFileSync(process.argv[4],'utf8')))));}
