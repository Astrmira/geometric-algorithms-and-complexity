function verifyNonlinearGF2(input,rec){
 const {n,rows,seed}=input,counts=Array.from({length:n},()=>[0,0]);for(const row of rows)for(const[v,s]of row)counts[v][s]++;
 const gauge=counts.map(x=>x[0]<x[1]?0:1),R=[],C=[],H=[],F=[],rules=[],def=Array.from({length:n},()=>[]);
 for(let ri=0;ri<rows.length;ri++){let p=[],m=[];for(let[v,s]of rows[ri])(s===gauge[v]?p:m).push(v);if(p.length===3)R.push({p,ri});else if(p.length===2)C.push({p,h:m[0],ri});else if(p.length===1)H.push({v:p[0],t:m,ri});else F.push({r:m,ri})}
 const sizes=R.map(()=>3).concat(C.map(()=>2)),G=sizes.length,base=Array(G).fill(0),bit=i=>1n<<BigInt(i),one=(x,i)=>Number(x>>BigInt(i)&1n);
 R.forEach(({p,ri},g)=>p.forEach((v,o)=>{def[v].push(rules.length);rules.push({g,o,v,mask:0n,ri})}));C.forEach(({p,h,ri},j)=>p.forEach((v,o)=>{def[v].push(rules.length);rules.push({g:R.length+j,o,v,mask:bit(h),ri})}));H.forEach(({v,t,ri})=>{def[v].push(rules.length);rules.push({v,mask:t.reduce((a,v)=>a|bit(v),0n),ri})});
 let names=[...Array.from({length:n},(_,v)=>"activation:"+v),...F.map(f=>"owner:"+f.ri)];rules.forEach((r,i)=>names.push("trigger:"+i+":row:"+r.ri+":head:"+r.v));let over=[];for(let i=0;i<n;i++)if(def[i].length===2){over.push(def[i]);names.push("incomingOverlap:"+i)}
 let op=[];for(let f of F)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){op.push([f.r[i],f.r[j]]);names.push("ownerPair:"+f.ri+":"+i+":"+j)}rules.forEach((r,i)=>names.push("firstDeriveCause:"+i+":head:"+r.v));if(names.join("|")!==rec.names.join("|"))throw Error("feature dictionary");
 const cache=new Map();let checks=0;
 function f(p){let key=p.join("");if(cache.has(key))return cache.get(key);let x=0n,priorCause=Array(n).fill(-1);const enabled=r=>r.g===undefined||p[r.g]===r.o;
 for(;;){let before=x;for(let i=0;i<rules.length;i++){let r=rules[i],v=bit(r.v);if(!(x&v)&&enabled(r)&&(x&r.mask)===r.mask){x|=v;priorCause[r.v]=i}}if(x===before)break}
 let y=0n;while(true){let z=y;for(let r of rules)if(enabled(r)&&(y&r.mask)===r.mask)z|=bit(r.v);if(y===z)break;y=z}if(x!==y)throw Error("least order mismatch");
 let a=F.map(f=>Number(f.r.every(v=>one(x,v)))),bad=0;for(const row of rows){checks++;if(row.every(([v,s])=>one(x,v)!==Number(s===gauge[v])))bad++}if(bad!==a.reduce((a,b)=>a+b,0))throw Error("original clause count");let t=rules.map(r=>Number(enabled(r)&&(x&r.mask)===r.mask)),values=[...Array.from({length:n},(_,i)=>one(x,i)),...a,...t,...over.map(r=>t[r[0]]&t[r[1]]),...op.map(([i,j])=>one(x,i)&one(x,j)),...rules.map((r,i)=>Number(priorCause[r.v]===i))];let z=0n;for(let i=0;i<values.length;i++)if(values[i])z|=bit(i);cache.set(key,z);return z}
 const b=f(base),single=sizes.map((k,i)=>Array.from({length:k},(_,a)=>{let p=base.slice();p[i]=a;return f(p)^b})),pairs=[];for(let i=0;i<G;i++)for(let j=i+1;j<G;j++){let t=Array.from({length:sizes[i]},()=>Array(sizes[j]).fill(0n));for(let a=1;a<sizes[i];a++)for(let c=1;c<sizes[j];c++){let p=base.slice();p[i]=a;p[j]=c;t[a][c]=f(p)^b^single[i][a]^single[j][c]}pairs.push({i,j,t})}
 const residualCache=new Map();function residual(p){let k=p.join("");if(residualCache.has(k))return residualCache.get(k);let z=f(p)^b;for(let i=0;i<G;i++)z^=single[i][p[i]];for(let {i,j,t}of pairs)z^=t[p[i]][p[j]];residualCache.set(k,z);return z}
 // Independent low-bit elimination.
 function reduce(B,z){while(z){let k=z&-z;let r=B.get(k);if(r===undefined)break;z^=r}return z}
 function add(B,z){z=reduce(B,z);if(!z)return false;B.set(z&-z,z);return true}
 let summary={};for(let [panel,q]of Object.entries(rec.result)){let mask=BigInt("0x"+rec.panels[panel]),B=new Map();for(let w of q.pivotWitnesses){let z=residual(w.policy)&mask;if(z!==BigInt("0x"+w.residual))throw Error("pivot mismatch");add(B,z)}if(B.size!==q.residualRank)throw Error("rank");let all=new Map(B),childCount=0,childNonzero=0;
 for(let i=0;i<G;i++)for(let a=1;a<sizes[i];a++){let z=single[i][a]&mask;add(all,z);if(i>=R.length){childCount++;if(reduce(B,z))childNonzero++}}
 for(let{i,j,t}of pairs)for(let a=1;a<sizes[i];a++)for(let c=1;c<sizes[j];c++){let z=t[a][c]&mask;add(all,z);if(i>=R.length||j>=R.length){childCount++;if(reduce(B,z))childNonzero++}}
 if(childNonzero!==0||all.size-B.size!==q.nonconstantFitDim)throw Error("coefficient containment");summary[panel]={rank:B.size,nonconstantFitDim:all.size-B.size,childCoefficientsVerified:childCount,nonzeroResidualChild:childNonzero}}
 return {seed,policies:cache.size,signedChecks:checks,summary};
}
if(typeof require!=="undefined"){const fs=require("fs"),s=JSON.parse(fs.readFileSync(process.argv[2],"utf8")).sources,r=[3,4].map(i=>JSON.parse(fs.readFileSync(process.argv[i],"utf8")));console.log(JSON.stringify(s.map((u,i)=>verifyNonlinearGF2(u,r[i])),null,2))}
