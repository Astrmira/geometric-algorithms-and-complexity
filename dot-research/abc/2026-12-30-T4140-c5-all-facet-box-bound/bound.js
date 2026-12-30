
function allFacetBound(B,R,F,oneGroup=null){
 const five=F.safe5.filter(f=>f.ts.every(t=>!F.base.has(t))),pop=x=>{let n=0;while(x){x&=x-1n;n++}return n;},rows=[];
 const dom=A=>{let a=[...new Set(A)].map(v=>({v,n:pop(v)})).sort((a,b)=>b.n-a.n);let b=[];for(let r of a){if(!b.some(q=>(q.v&r.v)===r.v))b.push(r);}return b.map(r=>r.v);};
 assert(F.facets.length===8&&F.base.size===96&&five.length===960,'all eight cube facets and L-free five masks');
 for(let f of F.facets){let T=new Map;for(let t of B.traces)T.set(t.m,mask(t.J.map(j=>f.labels[j])));let kinds=new Set;for(let r of R.rows){let V=r.tr.map(t=>T.get(t)).filter(t=>!F.base.has(t));let a=0n;for(let [i,g] of five.entries())if(g.ts.some(t=>V.includes(t)))a|=1n<<BigInt(i);kinds.add(a);}rows.push([...kinds]);}
 let U=rows.map(a=>a.reduce((z,x)=>z|x,0n)),grp=new Map;for(let i=0;i<five.length;i++){let z=U.reduce((q,u,j)=>q|((u>>BigInt(i)&1n)?1<<j:0),0);if(!grp.has(z))grp.set(z,[]);grp.get(z).push(i);}
 let gs=[...grp].sort((a,b)=>a[0]-b[0]);assert(gs.length===16&&gs.every(([m,a])=>a.length===60&&[0,1,2,3].every(k=>pc(m&(3<<2*k))===1)),'one choice each opposite facet pair');
 // Verify transitive sign-flip symmetry on whole five-mask groups, including their exact labels.
 let m0=oneGroup===null?gs[0][0]:oneGroup,ids=grp.get(m0),base=new Set(ids.map(i=>five[i].m)),relabel=(m,z)=>{let b=0;for(let i=0;i<16;i++)if(m>>i&1)b|=1<<(i^z);return b;},sym=[];
 for(let z=0;z<16;z++){let m=m0;for(let k=0;k<4;k++)if(z>>k&1)m^=3<<2*k;let target=new Set(grp.get(m).map(i=>five[i].m));assert([...base].every(a=>target.has(relabel(a,z)))&&target.size===base.size,'group sign symmetry');sym.push(m);}
 assert(new Set(sym).size===16,'transitive groups');
 let fs=Array.from({length:8},(_,i)=>i).filter(i=>m0>>i&1),A=fs.map(j=>dom(rows[j].map(r=>ids.reduce((z,i,k)=>z|(r>>BigInt(i)&1n?1n<<BigInt(k):0n),0n))));
 let L=dom(A[0].flatMap(a=>A[1].map(b=>a|b))),max1=Math.max(...A[0].map(pop)),max2=Math.max(...L.map(pop)),max3=0;for(let a of L)for(let b of A[2])max3=Math.max(max3,pop(a|b));let R2=dom(A[2].flatMap(a=>A[3].map(b=>a|b))),full=(1n<<60n)-1n,tests=0,exact59=null;
 for(let a of L)for(let b of R2){let c=a|b;tests++;assert(c!==full,'no full group union across any four independent facets');if(!exact59&&pop(c)===59)exact59=[String(a),String(b)];}
 assert(exact59,'a 59-coverage group control');
 let maxByFacets=[0,max1,max2,max3,59],bounds=[];for(let e=0;e<4;e++){let b=0;for(let m=0;m<16;m++)b+=60-maxByFacets[4-pc(m&((1<<e)-1))];bounds.push(b);}
 return {maxByFacets,bounds,fives:five.length,base:F.base.size,facets:F.facets.length,rows:rows.map(a=>a.length),groups:gs.map(([m,a])=>[m,a.length]),sym,representative:m0,local:A.map(a=>a.length),pairs:[L.length,R2.length],tests,max:59,exact59,guaranteed:16};
}
