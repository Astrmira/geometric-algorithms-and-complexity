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

function d3Determining(input,rec,derivatives,samples=1800){
const E=featureEvaluator(input,rec),{sizes,roots,names}=E,G=sizes.length,W=names.length,M=(1n<<BigInt(W))-1n,L=BigInt("0x"+rec.panels.literal),piv=x=>x.toString(2).length-1;
const items=[],byGroup=[];for(let i=0;i<G;i++){byGroup[i]=[-1];for(let a=1;a<sizes[i];a++){byGroup[i][a]=items.length;items.push({i,a})}}const A=items.length,baseMode=Array(G).fill(0),b=E.f(baseMode),zero=[0n,0n,0n],single=[],pair=new Map(),triple=new Map();
function sum3(a,b,M){let [x,y]=a,[u,v]=b,z=M^(x|y),w=M^(u|v);return [(z&u)|(x&w)|(y&v),(z&v)|(y&w)|(x&u)]}
function plus(a,b){let [x,y]=sum3([a[1],a[2]],[b[1],b[2]],M);return [a[0]^b[0],x,y]}function minus(a,b){let [x,y]=sum3([a[1],a[2]],[b[2],b[1]],M);return [a[0]^b[0],x,y]}
function vec(x){return [x,x,0n]}function f(ids){let p=baseMode.slice();for(let j of ids)p[items[j].i]=items[j].a;return vec(E.f(p))}
const B=vec(b);
function id2(i,j){return i*A+j}function id3(i,j,k){return (i*A+j)*A+k}
for(let i=0;i<A;i++)single[i]=minus(f([i]),B);
for(let i=0;i<A;i++)for(let j=i+1;j<A;j++)if(items[i].i!==items[j].i){pair.set(id2(i,j),minus(minus(minus(f([i,j]),B),single[i]),single[j]));}
for(let i=0;i<A;i++)for(let j=i+1;j<A;j++)if(items[i].i!==items[j].i)for(let k=j+1;k<A;k++)if(items[j].i!==items[k].i){let x=minus(minus(minus(minus(f([i,j,k]),B),single[i]),single[j]),single[k]);x=minus(minus(minus(x,pair.get(id2(i,j))),pair.get(id2(i,k))),pair.get(id2(j,k)));triple.set(id3(i,j,k),x);}
let editChecks=E.getChecks(),edits=1+single.length+pair.size+triple.size;
function add2(B,x){while(x){let i=piv(x),w=B.get(i);if(w===undefined){B.set(i,x);return true}x^=w;}return false}
function add3(B,x,y,M){while(x||y){let i=piv(x|y),b=B.get(i);if((y>>BigInt(i))&1n){if(!b){B.set(i,[y,x]);return true;}[x,y]=sum3([x,y],b,M)}else{if(!b){B.set(i,[x,y]);return true;}[x,y]=sum3([x,y],[b[1],b[0]],M)}}return false}
let banks={all:{m:M,b2:new Map(),b3:new Map()},literal:{m:L,b2:new Map(),b3:new Map()}},witnesses=[];
function add(v,tag){let gains=[];for(let [name,b]of Object.entries(banks)){if(add2(b.b2,v[0]&b.m))gains.push("2:"+name);if(add3(b.b3,v[1]&b.m,v[2]&b.m,b.m))gains.push("3:"+name)}if(gains.length&&tag)witnesses.push({tag,gains,residual:v.map(x=>x.toString(16))})}
for(let r of derivatives.witnesses)add([BigInt("0x"+r.derivative2),...r.derivative3.map(x=>BigInt("0x"+x))],null);
let preRanks=Object.fromEntries(Object.entries(banks).map(([k,b])=>[k,[b.b2.size,b.b3.size]]));
function pred(p){let ids=[];for(let i=0;i<G;i++)if(p[i])ids.push(byGroup[i][p[i]]);let v=B;for(let i of ids)v=plus(v,single[i]);for(let a=0;a<ids.length;a++)for(let b=a+1;b<ids.length;b++)v=plus(v,pair.get(id2(ids[a],ids[b])));for(let a=0;a<ids.length;a++)for(let b=a+1;b<ids.length;b++)for(let c=b+1;c<ids.length;c++)v=plus(v,triple.get(id3(ids[a],ids[b],ids[c])));return v}
let sd=(input.seed^0x32897ed1)>>>0;function rand(m){sd^=sd<<13;sd^=sd>>>17;sd^=sd<<5;return(sd>>>0)%m}let prior=rec.result.all.pivotWitnesses.map(x=>x.policy),checkpoints=[];
for(let t=0;t<samples;t++){let p=t<prior.length?prior[t].slice():(rand(2)?sizes.map(rand):prior[rand(prior.length)].slice());if(t>=prior.length&&rand(2))for(let j=0;j<4;j++){let g=rand(G);p[g]=rand(sizes[g]);}let v=minus(vec(E.f(p)),pred(p));add(v,{kind:"determining-residual",t,p});if([127,255,511,767,1023,1279,1535,1799].includes(t))checkpoints.push({sample:t+1,rank:Object.fromEntries(Object.entries(banks).map(([k,b])=>[k,[b.b2.size,b.b3.size]]))})}
let residualRanks=Object.fromEntries(Object.entries(banks).map(([k,b])=>[k,[b.b2.size,b.b3.size]])),childCount=0,totalCoeff=0,childGains=[];
function child(v,ids){totalCoeff++;if(!ids.some(i=>items[i].i>=roots))return;childCount++;let gains=[];for(let [k,b]of Object.entries(banks)){if(add2(b.b2,v[0]&b.m))gains.push("2:"+k);if(add3(b.b3,v[1]&b.m,v[2]&b.m,b.m))gains.push("3:"+k);}if(gains.length)childGains.push({ids,gains,coeff:v.map(x=>x.toString(16))})}
for(let i=0;i<A;i++)child(single[i],[i]);for(let [key,v]of pair){let j=key%A,i=Math.floor(key/A);child(v,[i,j])}for(let [key,v]of triple){let k=key%A,j=Math.floor(key/A)%A,i=Math.floor(key/(A*A));child(v,[i,j,k])}
let afterChild=Object.fromEntries(Object.entries(banks).map(([k,b])=>[k,[b.b2.size,b.b3.size]]));
return {seed:input.seed,groups:G,roots,W,items:A,edits,editChecks,samples,actualSignedClauseChecks:E.getChecks(),preRanks,checkpoints,residualRanks,childCount,totalCoeff,afterChild,remainingChildFitDim:Object.fromEntries(Object.keys(banks).map(k=>[k,afterChild[k].map((x,i)=>x-residualRanks[k][i])])),witnesses,childGains};
}
if(typeof require!=="undefined"){const fs=require("fs"),u=JSON.parse(fs.readFileSync(process.argv[2],"utf8")),der=JSON.parse(fs.readFileSync(process.argv[3],"utf8"));console.log(JSON.stringify(u.sources.map((x,i)=>d3Determining(x,u.recs[i],der[i],1800)),null,2));}
