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

function d3DerivativeDiagnostics(input,rec,sampleCount=2500){
const E=featureEvaluator(input,rec),{sizes,roots,names}=E,G=sizes.length,W=names.length,mask=(1n<<BigInt(W))-1n,bit=i=>1n<<BigInt(i),piv=x=>x.toString(2).length-1,modMask=BigInt(rec.panels.literal.startsWith("0x")?rec.panels.literal:"0x"+rec.panels.literal);
const panels=Object.fromEntries(Object.entries(rec.panels).map(([k,v])=>[k,BigInt("0x"+v)]));const gf2=Object.fromEntries(Object.keys(panels).map(k=>[k,new Map()])),gf3=Object.fromEntries(Object.keys(panels).map(k=>[k,new Map()]));
function add2(B,x){while(x){let i=piv(x),w=B.get(i);if(w===undefined){B.set(i,x);return true}x^=w;}return false}
function sum3(a,b,M){let [x,y]=a,[u,v]=b,z=M^(x|y),w=M^(u|v);return [(z&u)|(x&w)|(y&v),(z&v)|(y&w)|(x&u)]}
function add3(B,x,y,M){while(x||y){let i=piv(x|y),b=B.get(i);if((y>>BigInt(i))&1n){if(!b){B.set(i,[y,x]);return true;}[x,y]=sum3([x,y],b,M)}else{if(!b){B.set(i,[x,y]);return true;}[x,y]=sum3([x,y],[b[1],b[0]],M)}}return false}
let sd=(input.seed^0x38c0fa39)>>>0;function rand(m){sd^=sd<<13;sd^=sd>>>17;sd^=sd<<5;return(sd>>>0)%m}
let witnesses=[],checkpoints=[],queries=0;
for(let t=0;t<sampleCount;t++){let p=sizes.map(rand),I=[];while(I.length<4){let i=rand(G);if(!I.includes(i))I.push(i)}I.sort((a,b)=>a-b);let alt=I.map(i=>(p[i]+1+rand(sizes[i]-1))%sizes[i]),xor=0n,tri=[0n,0n];for(let j=0;j<16;j++){let x=p.slice(),neg=0;for(let z=0;z<4;z++)if(j>>z&1){x[I[z]]=alt[z];neg^=1}let v=E.f(x);queries++;xor^=v;tri=sum3(tri,neg?[0n,v]:[v,0n],mask);}
let gains=[];for(let [k,M] of Object.entries(panels)){if(add2(gf2[k],xor&M))gains.push("2:"+k);if(add3(gf3[k],tri[0]&M,tri[1]&M,M))gains.push("3:"+k);}if(gains.length)witnesses.push({t,p,I,alt,gains,derivative2:xor.toString(16),derivative3:tri.map(x=>x.toString(16))});if([127,255,511,1023,1535,2047,2499,4095,7999].includes(t))checkpoints.push({sample:t+1,gf2:Object.fromEntries(Object.entries(gf2).map(([k,v])=>[k,v.size])),gf3:Object.fromEntries(Object.entries(gf3).map(([k,v])=>[k,v.size]))});}
return {seed:input.seed,groups:G,W,roots,queries,actualSignedClauseChecks:E.getChecks(),samples:sampleCount,checkpoints,gf2:Object.fromEntries(Object.entries(gf2).map(([k,v])=>[k,v.size])),gf3:Object.fromEntries(Object.entries(gf3).map(([k,v])=>[k,v.size])),witnesses};}
if(typeof require!=="undefined"){const fs=require("fs"),u=JSON.parse(fs.readFileSync(process.argv[2],"utf8"));console.log(JSON.stringify(u.sources.map((x,i)=>d3DerivativeDiagnostics(x,u.recs[i],2500)),null,2));}
