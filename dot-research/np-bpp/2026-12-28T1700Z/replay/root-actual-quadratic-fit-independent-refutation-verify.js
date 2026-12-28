function verifyActivationRefutations(input,rec){
 const {n,rows,seed}=input,counts=Array.from({length:n},()=>[0,0]);for(const row of rows)for(const[v,s]of row)counts[v][s]++;
 const gauge=counts.map(x=>x[0]<x[1]?0:1),roots=[],child=[],horn=[],negative=[];
 for(let ri=0;ri<rows.length;ri++){let P=[],M=[];for(const [v,s]of rows[ri])(s===gauge[v]?P:M).push(v);if(P.length===3)roots.push(P);else if(P.length===2)child.push({p:P,h:M[0]});else if(P.length===1)horn.push({h:P[0],t:M});else negative.push(M)}
 const sizes=roots.map(()=>3).concat(child.map(()=>2)),G=sizes.length,baseMode=Array(G).fill(0),bit=v=>1n<<BigInt(v),val=(a,v)=>Number((a>>BigInt(v))&1n),C=child.map(x=>({mask:bit(x.h),heads:x.p.map(bit)})),H=horn.map(x=>({mask:x.t.reduce((a,v)=>a|bit(v),0n),head:bit(x.h)})),R=roots.map(r=>r.map(bit)),neg=negative.map(r=>r.reduce((a,v)=>a|bit(v),0n)),mod=(s,p)=>(s%p+p)%p;
 const cache=new Map();let actualRowChecks=0;
 function actual(p){let key=p.join("");if(cache.has(key))return cache.get(key);let x=0n;for(let i=0;i<R.length;i++)x|=R[i][p[i]];while(true){let y=x;for(let i=0;i<C.length;i++)if((x&C[i].mask)===C[i].mask)y|=C[i].heads[p[R.length+i]];for(let a of H)if((x&a.mask)===a.mask)y|=a.head;if(x===y)break;x=y}let d=0;for(let row of rows){actualRowChecks++;if(row.every(([v,s])=>val(x,v)!==Number(s===gauge[v])))d++}if(d!==neg.filter(a=>(a&x)===a).length)throw Error("actual clause count mismatch");cache.set(key,x);return x}
 const base=actual(baseMode);function edit(i,a,j,c){let p=baseMode.slice();p[i]=a;if(j!==undefined)p[j]=c;return actual(p)}
 function diff(v,i,a,j,c,p){return mod(val(edit(i,a,j,c),v)-val(edit(i,a),v)-val(edit(j,c),v)+val(base,v),p)}
 function candidate(v,m,p){let k=val(base,v),S=m.map((a,i)=>a?i:-1).filter(i=>i>=0);for(let i of S)k+=val(edit(i,m[i]),v)-val(base,v);for(let l=0;l<S.length;l++)for(let r=l+1;r<S.length;r++){let i=S[l],j=S[r];k+=p===2?diff(v,i,m[i],j,m[j],2):m[i]*m[j]*diff(v,i,1,j,1,3)}return mod(k,p)}
 let ref2=0,ref3=0,pair=0,sample3=0,surv2=[],surv3=[];
 for(let a of rec.perVariable){const v=a.v;if(a.w2!==null){let p=rec.samplePolicies[a.w2],pred=candidate(v,p,2),y=val(actual(p),v);if(pred===y)throw Error("GF2 witness invalid");ref2++}else surv2.push(v);if(a.pairRefute){const{i,j,a:u,c:w}=a.pairRefute,actualD=diff(v,i,u,j,w,3),pred=mod(u*w*diff(v,i,1,j,1,3),3);if(actualD===pred||actualD!==a.pairRefute.actual||pred!==a.pairRefute.pred)throw Error("pair GF3 invalid");ref3++;pair++}
 else if(a.w3!==null){let p=rec.samplePolicies[a.w3],pred=candidate(v,p,3),y=val(actual(p),v);if(pred===y)throw Error("GF3 witness invalid");ref3++;sample3++}else surv3.push(v)}
 if(ref2!==n-rec.gf2Survive||ref3!==n-rec.gf3Survive)throw Error("count mismatch");
 let exact=[];for(let v of surv2){const occ=[];for(let g=0;g<roots.length;g++)for(let o=0;o<3;o++)if(roots[g][o]===v)occ.push({g,o});if(child.some(x=>x.p.includes(v))||horn.some(x=>x.h===v)||!occ.length)continue;
 // Pure seed variable has exact OR of its at most two root-mode predicates.
 let gs=[...new Set(occ.map(o=>o.g))],table=[];
 for(let z=0;z<gs.reduce((x,g)=>x*sizes[g],1);z++){let k=z,p=baseMode.slice();for(let g of gs){p[g]=k%sizes[g];k=Math.floor(k/sizes[g])}let y=Number(occ.some(t=>p[t.g]===t.o));if(y!==val(actual(p),v)||y!==candidate(v,p,2))throw Error("survivor proof mismatch");table.push(y)}
 exact.push({v,seedTriggers:occ,groups:gs,table})}
 return {seed,refutedGF2:ref2,refutedGF3:ref3,pairRefutedGF3:pair,sampleRefutedGF3:sample3,surv2,surv3,exactPureSeed:exact,distinctActualPolicies:cache.size,actualRowChecks};
}
if(typeof require!=="undefined"){const fs=require("fs"),s=JSON.parse(fs.readFileSync(process.argv[2],"utf8")).sources,r=JSON.parse(fs.readFileSync(process.argv[3],"utf8"));console.log(JSON.stringify(s.map((u,i)=>verifyActivationRefutations(u,r[i])),null,2))}
