
function allNonzeroFaces(A){
 let d=A[0].length,flatSeen=new Set,faces=new Map,byDimension={},independentByDimension={},witnessCount=0;
 function key(B){if(!B.length)return '0';let J=[...C(d,B.length)].map(I=>determinant(B.map(b=>I.map(i=>b[i]))));if(J.every(x=>!x))return null;let g=J.reduce(gcd,0n);if(J.find(x=>x)<0n)g=-g;return J.map(x=>x/g).join();}
 for(let r=0;r<d;r++)for(let I of C(A.length,r)){let B=I.map(i=>A[i]),k=key(B);if(k===null||flatSeen.has(r+':'+k))continue;flatSeen.add(r+':'+k);let J=r?[...C(d,r)].find(J=>determinant(B.map(b=>J.map(i=>b[i])))!==0n):[],L=Array.from({length:d},(_,j)=>j).filter(j=>!J.includes(j)),D=r?determinant(B.map(b=>J.map(i=>b[i]))):1n;
 let basis=L.map(k=>{let x=Array(d).fill(0n);x[k]=D;for(let [i,j] of J.entries())x[j]=determinant(B.map(b=>J.map((l,y)=>y===i?-b[k]:b[l])));assert(B.every(b=>dot(x,b)===0n),'null basis');return x;});
 let M=A.map(a=>basis.map(x=>dot(x,a))),K=M.map((a,i)=>a.some(x=>x!==0n)?i:-1).filter(i=>i>=0),en=chamberCatalog(K.map(i=>M[i])),count=arrangementCount(K.map(i=>M[i])).regions;assert(en.size===count,'independent restriction region count');independentByDimension[d-r]=(independentByDimension[d-r]||0)+count;
 for(let [k,w] of en){let x=Array.from({length:d},(_,i)=>dot(w,basis.map(b=>b[i]))),sg=A.map(a=>{let z=dot(a,x);return z>0n?1:z<0n?-1:0;});let h=sg.join();assert(sg.some(x=>x),'nonzero direction');assert(K.every(i=>sg[i]!==0)&&K.length===sg.filter(x=>x!==0).length,'exact open face');if(!faces.has(h)){faces.set(h,{sg,x:x.map(String),dim:d-r});byDimension[d-r]=(byDimension[d-r]||0)+1;}witnessCount++;}
 }
 return {faces:[...faces.values()],byDimension,independentByDimension,witnessCount};
}

function weakCoverage(B,A,F){
 let five=F.safe5.filter(f=>f.ts.every(t=>!F.base.has(t))),hist={},rows=[],pop=x=>{let n=0;while(x){x&=x-1n;n++}return n;};
 for(let c of A.faces){c.tr=B.traces.filter(t=>t.constraints.every(([i,s])=>c.sg[i]*s>=0)).map(t=>t.m);hist[c.tr.length]=(hist[c.tr.length]||0)+1;}
 // Use exact generic union to identify support groups (any non-L triple occurring weakly
 // is contained in a facet and is in that facet's generic union; independently verify equality).
 let R=weightedCubeChambers(B),U=[];
 for(let f of F.facets){let T=new Map;for(let t of B.traces)T.set(t.m,mask(t.J.map(j=>f.labels[j])));let weak=new Map;
 function cover(r){let a=0n,V=r.tr.map(t=>T.get(t)).filter(t=>!F.base.has(t));for(let [i,g] of five.entries())if(g.ts.some(t=>V.includes(t)))a|=1n<<BigInt(i);return a;}
 for(let r of A.faces){let b=cover(r);if(!weak.has(b))weak.set(b,r);}
 let w=[...weak.keys()].reduce((z,x)=>z|x,0n),s=R.rows.reduce((z,r)=>z|cover(r),0n);assert(w===s,'weak and generic possible-coverage union exact equality');U.push(w);rows.push(weak);}
 let grp=new Map;for(let i=0;i<five.length;i++){let z=U.reduce((q,u,j)=>q|((u>>BigInt(i)&1n)?1<<j:0),0);if(!grp.has(z))grp.set(z,[]);grp.get(z).push(i);}assert(grp.size===16&&[...grp].every(([m,a])=>a.length===60&&[0,1,2,3].every(k=>pc(m&(3<<2*k))===1)),'16 masks support one facet per axis');
 let reps=[];
 for(let [m,idx] of [...grp].sort((a,b)=>a[0]-b[0])){let fs=Array.from({length:8},(_,i)=>i).filter(i=>m>>i&1),A=fs.map(f=>{let a=new Map;for(let [r,c] of rows[f]){let b=idx.reduce((z,i,k)=>z|(r>>BigInt(i)&1n?1n<<BigInt(k):0n),0n);if(!a.has(b))a.set(b,c);}return a;}),max=A.map(a=>Math.max(...[...a.keys()].map(pop)));assert(max.every(x=>x===54),'single-facet maximum54');reps.push({m,fs,rows:A.map(a=>a.size),max});
 if(m===89){let full=(1n<<60n)-1n,ctrl=null;outer:for(let [a,r] of A[0])for(let [b,s] of A[1])if((a|b)===full){ctrl={m,facets:fs.slice(0,2),a:r.x,b:s.x,cover:[String(a),String(b)]};break outer;}assert(ctrl,'weak independent two-facet can cover all');reps.at(-1).methodCounterexample=ctrl;}
 }
 return {fives:five.length,faces:A.faces.length,byDimension:A.byDimension,independentByDimension:A.independentByDimension,hist,rows:rows.map(r=>r.size),reps,boundE3:12};
}
