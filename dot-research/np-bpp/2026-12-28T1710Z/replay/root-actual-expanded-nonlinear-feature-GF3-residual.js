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
function nonlinearGF3(input,rec,rare=[],sampleCount=2048){
 const E=featureEvaluator(input,rec),{sizes,roots,names}=E,G=sizes.length,W=names.length,base=Array(G).fill(0),mod=x=>(x%3+3)%3;
 let evals=0;function f(p){evals++;let z=E.f(p),a=new Uint8Array(W);for(let i=0;i<W;i++){a[i]=Number(z&1n);z>>=1n}return a}
 function basis(){return {B:Array(W).fill(null),r:0,w:[]}}
 function add(S,v,tag,record=false){let x=Uint8Array.from(v,mod);for(let j=0;j<W;j++){let c=x[j];if(!c)continue;let b=S.B[j];if(b){if(c===1){for(let k=j;k<W;k++){let t=x[k]-b[k];x[k]=t<0?t+3:t}}else{for(let k=j;k<W;k++){let t=x[k]+b[k];x[k]=t>=3?t-3:t}}}else{if(c===2)for(let k=j;k<W;k++)if(x[k])x[k]=3-x[k];S.B[j]=x;S.r++;if(record)S.w.push({tag,residual:Array.from(v,mod)});return true}}return false}
 const b=f(base),single=[],pairs=[],res=basis(),coeffs=[],childCoeffs=[];
 function coeff(v,child){coeffs.push(v);if(child)childCoeffs.push(v)}
 for(let i=0;i<G;i++){let s=[new Int8Array(W)];for(let a=1;a<sizes[i];a++){let p=base.slice();p[i]=a;let x=f(p),z=Int8Array.from(x,(v,k)=>v-b[k]);s.push(z);coeff(z,i>=roots)}single.push(s)}
 for(let i=0;i<G;i++)for(let j=i+1;j<G;j++){let c=new Uint8Array(W);for(let a=1;a<sizes[i];a++)for(let d=1;d<sizes[j];d++){let p=base.slice();p[i]=a;p[j]=d;let x=f(p),v=Int8Array.from(x,(z,k)=>z-b[k]-single[i][a][k]-single[j][d][k]);if(a===1&&d===1){c=Uint8Array.from(v,mod);coeff(c,i>=roots||j>=roots)}else add(res,Int8Array.from(v,(x,k)=>x-c[k]*a*d),{kind:"pair",i,j,a,d},true)}pairs.push({i,j,c})}
 let afterEdits=res.r,edits=evals,state=(input.seed^0xb091fe75)>>>0;function rng(n){state^=state<<13;state^=state>>>17;state^=state<<5;return(state>>>0)%n}
 function sample(p,tag){let v=f(p),x=Int32Array.from(b);for(let i=0;i<G;i++)if(p[i])for(let k=0;k<W;k++)x[k]+=single[i][p[i]][k];for(let{i,j,c}of pairs){let t=p[i]*p[j];if(t)for(let k=0;k<W;k++)x[k]+=c[k]*t}add(res,Array.from(v,(z,k)=>z-x[k]),{...tag,policy:p},true)}
 let checkpoints=[];for(let k=0;k<sampleCount;k++){sample(sizes.map(rng),{kind:"sample",k});if([127,255,511,1023,1535,2047].includes(k))checkpoints.push({k:k+1,rank:res.r})}for(let i=0;i<rare.length;i++)sample(rare[i],{kind:"rare",i});
 const clone=S=>({B:S.B.map(x=>x&&x.slice()),r:S.r,w:[]}),all=clone(res),child=clone(res);for(let x of coeffs)add(all,x);for(let x of childCoeffs)add(child,x);
 return {seed:input.seed,dimension:W,edits,evals,signedChecks:E.getChecks(),afterEdits,checkpoints,residualRank:res.r,nonconstantFitDim:all.r-res.r,childDependentFitDim:child.r-res.r,constantOrZeroDim:W-all.r,pivotWitnesses:res.w,names};
}
if(typeof require!=="undefined"){const fs=require("fs"),s=JSON.parse(fs.readFileSync(process.argv[2],"utf8")).sources,r=[3,4].map(i=>JSON.parse(fs.readFileSync(process.argv[i],"utf8"))),w=JSON.parse(fs.readFileSync(process.argv[5],"utf8"));console.log(JSON.stringify(s.map((u,i)=>nonlinearGF3(u,r[i],w[i])),null,2))}
