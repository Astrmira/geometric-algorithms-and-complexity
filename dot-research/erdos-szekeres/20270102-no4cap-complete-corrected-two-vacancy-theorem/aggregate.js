const fs=require('fs');
function aggregate(sources){
let seen=new Set(),exact=new Set(),stats={raw:0,eligible:0,unique:0,exactUnique:0,categories:{},covered:0,uncovered:0,maxD:0,equalities:0,sources:{},uncoveredExamples:[]},src;
const assert=(v,s)=>{if(!v)throw Error(src+': '+s)};
function capture(P,E,t,D,R,V){
stats.raw++;let a=stats.sources[src]??={raw:0,eligible:0,uniqueNew:0};a.raw++;
const n1=t.filter(x=>x===1).length;if(n1<2*D)return;
stats.eligible++;a.eligible++;if(typeof R==='function')R=R();if(typeof V==='function')V=V();let n=P.length,sg='';
for(let i=0;i<n;i++){assert(i===0||P[i-1][0]<P[i][0],'x');assert(E[i]>=R.u[i]&&D+t[i]-E[i]>=R.v[i]&&R.v[i]<=2,'ranks');assert(t[i]>=1&&Number.isInteger(t[i]),'fee');assert(V.lam[i]>=0&&V.lam[i]>=E[i]-t[i]&&V.lam[i]<=V.e[i]&&V.e[i]<=E[i],'backward');for(let j=i+1;j<n;j++){assert(E[j]-E[i]+t[i]>=R.U[i][j]+R.C[i][j]-1,'pair');for(let k=j+1;k<n;k++){let z=(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[j][1]-P[i][1])*(P[k][0]-P[i][0]);assert(z!==0n,'GP');sg+=z>0n?'1':'0'}}}
let k=JSON.stringify([n,D,E,t,sg]),ex=JSON.stringify([D,E,t,P.map(p=>p.map(String))]);exact.add(ex);if(seen.has(k))return;seen.add(k);stats.unique++;a.uniqueNew++;stats.maxD=Math.max(stats.maxD,D);let T=Math.max(...t),unit=1n<<BigInt(T),mass=t.reduce((s,x)=>s+(unit>>BigInt(x)),0n);assert(mass<=BigInt(D+1)*unit,'mass');if(mass===BigInt(D+1)*unit)stats.equalities++;
let rows=Array.from({length:D},()=>[]),tail=[];for(let i=0;i<n;i++)if(V.lam[i]<D)rows[V.lam[i]].push(i);else tail.push(i);
let f=rows.map(row=>row.filter(i=>t[i]===1).length),ft=tail.filter(i=>t[i]===1).length;assert(f.every(x=>x<=2)&&ft<=2,'capacity');let label='',covered=true;
function type(y){let h=rows[y].find(i=>V.e[i]===y),p=rows[y].find(i=>V.e[i]===y+1&&t[i]===1);return h!==undefined&&p!==undefined?'guarded':h===undefined?'missing-zero':'missing-p'}
if(n1===2*D+2)label='saturated';
else if(n1===2*D+1)label=ft===1?'one-tail':'one-regular-'+type(f.indexOf(1));
else if(ft===0)label='two-tail';
else if(ft===1)label='one-tail-one-regular-'+type(f.indexOf(1));
else if(f.includes(0))label='one-row-two';
else{let ds=f.flatMap((x,y)=>x===1?[y]:[]);assert(ds.length===2,'defects');let [x,y]=ds;label=(y===x+1?'adjacent':'separated')+'-'+type(x)+'-'+type(y);if(label==='adjacent-missing-p-missing-p'){let high=t.some((fee,i)=>fee>1&&V.lam[i]<x);let hx=rows[x].find(i=>V.e[i]===x),hy=rows[y].find(i=>V.e[i]===y);if(!high)label+='-no-prior';else if(E[hx]===x+1&&E[hy]===y)label+='-early-tight-late-weak';else{label+='-unresolved';covered=false;if(stats.uncoveredExamples.length<5)stats.uncoveredExamples.push({P:P.map(p=>p.map(String)),E,t,D,lambda:V.lam,e:V.e,a:x,b:y,source:src})}}}
stats.categories[label]=(stats.categories[label]||0)+1;stats[covered?'covered':'uncovered']++;
}
for(let [name,s] of Object.entries(sources)){src=name;if(s.includes('function check(P,E,t,D')){s=s.replace(/function check\(P,E,t,D([^)]*)\)\{/,'function check(P,E,t,D$1){capture(P,E,t,D,()=>ranks(P),()=>states(P,E,t,D));')}else if(name.endsWith('/sharp.js'))s=s.replace('R=ranks(P),V=states(P,E,t,D);for','R=ranks(P),V=states(P,E,t,D);capture(P,E,t,D,R,V);for');else if(name.includes('clean-interior-delete-counterfamily')||name.includes('full-extra-delete-counterfamily'))s=s.replace('V=states(P,E,t,D),n=P.length;','V=states(P,E,t,D),n=P.length;capture(P,E,t,D,R,V);');else throw Error('unsupported '+name);
new Function('capture','console','process',s)(capture,{log:()=>{}},{argv:[]})}
stats.exactUnique=exact.size;return stats;
}
const sources={};for(const name of ["es-no4cap-full-run-half-debt/verify.js","es-no4cap-full-run-half-debt/sharp.js","es-no4cap-two-defects-one-tail/verify.js","es-no4cap-two-separated-regular-defects-partial/verify.js","es-no4cap-concentrated-nofee1-block/verify.js","es-no4cap-multiple-defect-block-carry-certificate/verify.js","es-no4cap-type-definition-correction-audit/verify.js","es-no4cap-fee1-saturation-runs/verify.js","es-no4cap-double-defect-one-row/verify.js","es-no4cap-clean-interior-delete-counterfamily/verify.js","es-no4cap-full-extra-delete-counterfamily/verify.js","es-no4cap-weak-clean-pair-cut/verify.js","es-no4cap-budget-separation/verify.js","es-no4cap-anchored-residue-ledger/verify.js","es-no4cap-column-interval-hall/verify.js","es-no4cap-tight-anchor-gap-sharp/verify.js","es-no4cap-native-row-penultimate-barrier/verify.js","es-no4cap-early-attained-barrier-complete/verify.js"])sources[name]=fs.readFileSync(name,'utf8');
console.log(JSON.stringify(aggregate(sources),null,2));