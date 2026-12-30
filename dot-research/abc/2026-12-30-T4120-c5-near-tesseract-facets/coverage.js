
function coverageCatalog(B,R,F){
 let base=[...F.base].sort((a,b)=>a-b);assert(base.length===96,'all L corners');
 let L=new Set;for(let i=0;i<16;i++)for(let [a,b] of C(4,2))L.add(mask([i,i^(1<<a),i^(1<<b)]));assert(base.every(t=>L.has(t))&&L.size===base.length,'L exact');
 let five=F.safe5.filter(f=>f.ts.every(t=>!F.base.has(t))),pop=x=>{let n=0;while(x){x&=x-1n;n++}return n;},rows=[];
 for(let f of F.facets){let T=new Map;for(let t of B.traces)T.set(t.m,mask(t.J.map(j=>f.labels[j])));let kinds=new Set;
 for(let r of R.rows){let V=r.tr.map(t=>T.get(t)).filter(t=>!F.base.has(t));let a=0n;for(let [i,g] of five.entries())if(g.ts.some(t=>V.includes(t)))a|=1n<<BigInt(i);kinds.add(a);}
 rows.push([...kinds]);}
 let U=rows.map(a=>a.reduce((z,x)=>z|x,0n)),G=((1n<<BigInt(five.length))-1n)^U[0],grp=new Map;
 for(let i=0;i<five.length;i++){let z=U.reduce((q,u,j)=>q|((u>>BigInt(i)&1n)?1<<j:0),0);if(!grp.has(z))grp.set(z,[]);grp.get(z).push(i);}
 let groupResults=[];
 for(let [m,idx] of [...grp.entries()].sort((a,b)=>a[0]-b[0])){if(m&1)continue;let fs=Array.from({length:7},(_,i)=>i).filter(i=>m>>i&1);assert(fs.length===3,'three possible facets');let A=fs.map(j=>{let a=[...new Set(rows[j].map(r=>idx.reduce((z,i,k)=>z|(r>>BigInt(i)&1n?1n<<BigInt(k):0n),0n)))];let b=a.sort((p,q)=>pop(q)-pop(p)).filter((p,i)=>!a.slice(0,i).some(q=>(p&q)===p));return b;});let max=0,maxCount=0,tests=0;for(let a of A[0])for(let b of A[1])for(let c of A[2]){let d=pop(a|b|c);tests++;if(d>max){max=d;maxCount=0;}if(d===max)maxCount++;}
 groupResults.push({m,facets:fs,size:idx.length,rows:A.map(a=>a.length),max,maxCount,tests,guaranteed:idx.length-max});}
 return {base:base.length,fives:five.length,rows:rows.map(a=>a.length),union:U.map(pop),restricted:pop(G),restrictedMax:rows.map(a=>Math.max(...a.map(r=>pop(r&G)))),groups:[...grp].sort((a,b)=>a[0]-b[0]).map(([m,a])=>[m,a.length]),groupResults,guaranteed:groupResults.reduce((s,r)=>s+r.guaranteed,0)};
}
function exactModel(H,B,F){H=H.map(r=>r.map(BigInt));let T=new Set(F.base),states=[];for(let f of F.facets){let E=B.rows.map(r=>r.J.reduce((s,j,i)=>s+BigInt(r.q[i])*H[f.labels[j]][f.axis],0n));assert(E.every(x=>x!==0n),'generic tangent circuits');states.push(E.map(String));for(let t of f.traces)if(t.constraints.every(([i,s])=>BigInt(s)*E[i]>0n))T.add(t.m);}
 return {T:[...T].sort((a,b)=>a-b),safe:F.safe5.filter(f=>f.ts.every(t=>!T.has(t))).map(f=>f.m),states};}
