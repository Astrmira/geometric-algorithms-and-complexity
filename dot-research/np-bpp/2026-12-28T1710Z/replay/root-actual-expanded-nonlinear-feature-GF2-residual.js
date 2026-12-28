function nonlinearFeatureResidualGF2(input,rare=[],sampleCount=2048){
 const {n,rows,seed}=input,counts=Array.from({length:n},()=>[0,0]);for(const row of rows)for(const[v,s]of row)counts[v][s]++;
 const gauge=counts.map(x=>x[0]<x[1]?0:1),R=[],C=[],H=[],F=[];
 for(let ri=0;ri<rows.length;ri++){let p=[],m=[];for(let[v,s]of rows[ri])(s===gauge[v]?p:m).push(v);if(p.length===3)R.push({p,ri});else if(p.length===2)C.push({p,h:m[0],ri});else if(p.length===1)H.push({v:p[0],t:m,ri});else F.push({r:m,ri})}
 const sizes=R.map(()=>3).concat(C.map(()=>2)),G=sizes.length,baseMode=Array(G).fill(0),rules=[],def=Array.from({length:n},()=>[]);
 R.forEach(({p,ri},g)=>p.forEach((v,o)=>{def[v].push(rules.length);rules.push({v,g,o,t:[],ri})}));C.forEach(({p,h,ri},j)=>p.forEach((v,o)=>{def[v].push(rules.length);rules.push({v,g:R.length+j,o,t:[h],ri})}));H.forEach(({v,t,ri})=>{def[v].push(rules.length);rules.push({v,t,ri})});
 const names=[...Array.from({length:n},(_,v)=>"activation:"+v),...F.map(f=>"owner:"+f.ri)];
 let baseWidth=names.length;const triggerStart=names.length;rules.forEach((r,i)=>names.push("trigger:"+i+":row:"+r.ri+":head:"+r.v));const overlapStart=names.length,over=[];for(let i=0;i<n;i++)if(def[i].length===2){over.push(def[i]);names.push("incomingOverlap:"+i)}
 const pairStart=names.length,ownerPairs=[];for(let f of F)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){ownerPairs.push([f.r[i],f.r[j]]);names.push("ownerPair:"+f.ri+":"+i+":"+j)}
 const causeStart=names.length;rules.forEach((r,i)=>names.push("firstDeriveCause:"+i+":head:"+r.v));const W=names.length,maskRange=(a,b)=>((1n<<BigInt(b-a))-1n)<<BigInt(a),baseMask=maskRange(0,baseWidth),panels={literal:baseMask,triggerOverlap:baseMask|maskRange(triggerStart,pairStart),ownerPairs:baseMask|maskRange(pairStart,causeStart),firstCause:baseMask|maskRange(causeStart,W),all:maskRange(0,W)};
 let actualChecks=0,evals=0;
 function f(mode){let x=new Uint8Array(n),cause=new Int32Array(n);cause.fill(-1);let change=true;const fire=r=>(r.g===undefined||mode[r.g]===r.o)&&r.t.every(v=>x[v]);while(change){change=false;for(let i=0;i<rules.length;i++){let r=rules[i];if(!x[r.v]&&fire(r)){x[r.v]=1;cause[r.v]=i;change=true}}}
 let bad=F.map(f=>Number(f.r.every(v=>x[v]))),q=0;for(let row of rows){actualChecks++;if(row.every(([v,s])=>x[v]!==Number(s===gauge[v])))q++}if(q!==bad.reduce((a,v)=>a+v,0))throw Error("actual owner counts");
 let triggers=rules.map(r=>Number(fire(r))),feat=[...x,...bad,...triggers,...over.map(r=>triggers[r[0]]&triggers[r[1]]),...ownerPairs.map(([a,b])=>x[a]&x[b]),...rules.map((r,i)=>Number(cause[r.v]===i))];if(feat.length!==W)throw Error("feature width");let z=0n;for(let i=0;i<W;i++)if(feat[i])z|=1n<<BigInt(i);evals++;return z}
 const rankState=()=>new Map(),piv=v=>v.toString(2).length-1;function add(B,v){while(v){let p=piv(v),w=B.get(p);if(w===undefined){B.set(p,v);return true;}v^=w;}return false}
 let banks={};for(const [k,m]of Object.entries(panels))banks[k]={m,res:rankState(),coeffAll:[],childCoeffs:[],raw:rankState(),witness:[]};
 let b=f(baseMode),single=[],pairs=[];
 function raw(v){for(let a of Object.values(banks))add(a.raw,(v^b)&a.m)}
 function coeff(z,child){for(let a of Object.values(banks)){let v=z&a.m;if(v){a.coeffAll.push(v);if(child)a.childCoeffs.push(v)}}}
 for(let i=0;i<G;i++){let s=[0n];for(let a=1;a<sizes[i];a++){let p=baseMode.slice();p[i]=a;let v=f(p);raw(v);let c=v^b;s.push(c);coeff(c,i>=R.length)}single.push(s)}
 for(let i=0;i<G;i++)for(let j=i+1;j<G;j++){let t=Array.from({length:sizes[i]},()=>Array(sizes[j]).fill(0n));for(let a=1;a<sizes[i];a++)for(let c=1;c<sizes[j];c++){let p=baseMode.slice();p[i]=a;p[j]=c;let v=f(p);raw(v);let x=v^b^single[i][a]^single[j][c];t[a][c]=x;coeff(x,i>=R.length||j>=R.length)}pairs.push({i,j,t})}
 const edits=evals;let state=(seed^0x1ac4d3b7)>>>0;function rand(p){state^=state<<13;state^=state>>>17;state^=state<<5;return(state>>>0)%p}
 function sample(p,tag){let z=f(p);raw(z);let pred=b;for(let i=0;i<G;i++)pred^=single[i][p[i]];for(let {i,j,t}of pairs)if(p[i]&&p[j])pred^=t[p[i]][p[j]];let q=z^pred;for(let [k,a]of Object.entries(banks))if(add(a.res,q&a.m))a.witness.push({tag,policy:p,residual:(q&a.m).toString(16)})}
 let checkpoints=[];for(let k=0;k<sampleCount;k++){sample(sizes.map(rand),{kind:"sample",k});if([127,255,511,1023,1535,2047].includes(k))checkpoints.push({k:k+1,ranks:Object.fromEntries(Object.entries(banks).map(([k,v])=>[k,v.res.size]))})}for(let j=0;j<rare.length;j++)sample(rare[j],{kind:"rare",j});
 const pop=x=>{let c=0;while(x){x&=x-1n;c++}return c};let result={};for(let [k,a]of Object.entries(banks)){let R=new Map(a.res),C=new Map(a.res),non=a.coeffAll,child=a.childCoeffs;for(let v of non)add(R,v);for(let v of child)add(C,v);if(R.size!==a.raw.size)throw Error("variation rank mismatch");result[k]={dimension:pop(a.m),variationRank:a.raw.size,residualRank:a.res.size,nonconstantFitDim:R.size-a.res.size,childDependentFitDim:C.size-a.res.size,constantOrZeroDim:pop(a.m)-R.size,pivotWitnesses:a.witness}}
 return {seed,n,negativeOwners:F.map(f=>f.ri),groups:G,edits,sampleCount,rareCount:rare.length,evals,actualChecks,W,names,panels:Object.fromEntries(Object.entries(panels).map(([k,v])=>[k,v.toString(16)])),checkpoints,result};
}
if(typeof require!=="undefined"){const fs=require("fs"),s=JSON.parse(fs.readFileSync(process.argv[2],"utf8")).sources,r=JSON.parse(fs.readFileSync(process.argv[3],"utf8"));console.log(JSON.stringify(s.map((u,i)=>nonlinearFeatureResidualGF2(u,r[i])),null,2))}
