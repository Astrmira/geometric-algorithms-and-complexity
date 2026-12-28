function featureEvaluator(input,rec){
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
 return {f,names,sizes,roots:R.length,getChecks:()=>checks};}
function verifyNonlinearGF3(input,rec2,rec3){
 const E=featureEvaluator(input,rec2),{sizes,roots,names}=E,G=sizes.length,W=names.length,base=Array(G).fill(0),mod=x=>(x%3+3)%3,cache=new Map();
 function f(p){let k=p.join("");if(cache.has(k))return cache.get(k);let z=E.f(p),x=new Uint8Array(W);for(let i=0;i<W;i++){x[i]=Number(z&1n);z>>=1n}cache.set(k,x);return x}
 let b=f(base),single=[],pairs=[];
 for(let i=0;i<G;i++){let s=[new Int8Array(W)];for(let a=1;a<sizes[i];a++){let p=base.slice();p[i]=a;s.push(Int8Array.from(f(p),(v,k)=>v-b[k]))}single.push(s)}
 for(let i=0;i<G;i++)for(let j=i+1;j<G;j++){let p=base.slice();p[i]=p[j]=1;let v=f(p),c=Uint8Array.from(v,(x,k)=>mod(x-b[k]-single[i][1][k]-single[j][1][k]));pairs.push({i,j,c})}
 function policy(tag){if(tag.policy)return tag.policy;let p=base.slice();p[tag.i]=tag.a;p[tag.j]=tag.d;return p}
 function residual(p){let x=f(p),r=Int32Array.from(x,(v,k)=>v-b[k]);for(let i=0;i<G;i++)if(p[i])for(let k=0;k<W;k++)r[k]-=single[i][p[i]][k];for(let{i,j,c}of pairs){let t=p[i]*p[j];if(t)for(let k=0;k<W;k++)r[k]-=t*c[k]}return Uint8Array.from(r,mod)}
 const make=()=>({rows:Array(W).fill(null),rank:0});function reduce(B,v){let r=Uint8Array.from(v,mod);for(let j=W-1;j>=0;j--){let c=r[j],a=B.rows[j];if(!c||!a)continue;if(c===1){for(let k=0;k<=j;k++){let t=r[k]-a[k];r[k]=t<0?t+3:t}}else for(let k=0;k<=j;k++){let t=r[k]+a[k];r[k]=t>=3?t-3:t}}return r}
 function add(B,v){let r=reduce(B,v),j=W-1;while(j>=0&&!r[j])j--;if(j<0)return false;if(r[j]===2)for(let k=0;k<=j;k++)if(r[k])r[k]=3-r[k];B.rows[j]=r;B.rank++;return true}
 const B=make();for(let w of rec3.pivotWitnesses){let z=residual(policy(w.tag));if(z.length!==w.residual.length||z.some((v,i)=>v!==w.residual[i]))throw Error("GF3 pivot mismatch");add(B,z)}
 if(B.rank!==rec3.residualRank)throw Error("independent rank mismatch");let all={rows:B.rows.map(x=>x&&x.slice()),rank:B.rank},childChecks=0,childNonzero=0;
 for(let i=0;i<G;i++)for(let a=1;a<sizes[i];a++){let v=single[i][a];add(all,v);if(i>=roots){childChecks++;if(reduce(B,v).some(Boolean))childNonzero++}}
 for(let {i,j,c}of pairs){add(all,c);if(i>=roots||j>=roots){childChecks++;if(reduce(B,c).some(Boolean))childNonzero++}}
 if(childNonzero!==0||all.rank-B.rank!==rec3.nonconstantFitDim)throw Error("coefficient span mismatch");
 return {seed:input.seed,dimension:W,rank:B.rank,nonconstantFitDim:all.rank-B.rank,childChecks,childNonzero,distinctPolicies:cache.size,signedChecks:E.getChecks()};
}
if(typeof require!=="undefined"){const fs=require("fs"),s=JSON.parse(fs.readFileSync(process.argv[2],"utf8")).sources,r=[3,4].map(i=>JSON.parse(fs.readFileSync(process.argv[i],"utf8"))),q=[5,6].map(i=>JSON.parse(fs.readFileSync(process.argv[i],"utf8")));console.log(JSON.stringify(s.map((u,i)=>verifyNonlinearGF3(u,r[i],q[i])),null,2))}
