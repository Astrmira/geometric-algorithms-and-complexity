'use strict';
// Actual paired-torus cubic non-linear base, no high-girth assertion.
const m=4,M=m*m,N=3*M,id=(p,q)=>((p+m)%m)*m+((q+m)%m),rows=[],owner=[],incident=Array.from({length:N},()=>[]);
for(let p=0;p<m;p++)for(let q=0;q<m;q++){const i=id(p,q);for(const row of [[i,M+i,2*M+id(p,q-1)],[i,M+i,2*M+i],[i,M+id(p-1,q),2*M+i]]){const j=rows.length;rows.push(row);owner.push(i);for(const v of row)incident[v].push(j)}}
if(incident.some(a=>a.length!==3))throw Error("not cubic");
const rowmat=rows.map(row=>row.reduce((s,v)=>s^(1n<<BigInt(v)),0n));let rank=0;for(let j=0;j<N;j++){const b=1n<<BigInt(j);let i=rank;while(i<N&&!(rowmat[i]&b))i++;if(i===N)continue;[rowmat[i],rowmat[rank]]=[rowmat[rank],rowmat[i]];for(let k=rank+1;k<N;k++)if(rowmat[k]&b)rowmat[k]^=rowmat[rank];rank++}
const table=Array.from({length:N},()=>new Set());let exact=0;
for(let b=0;b<1<<m;b++)for(let c=0;c<1<<m;c++){const x=Array(N);for(let p=0;p<m;p++)for(let q=0;q<m;q++){const i=id(p,q),bv=(b>>q)&1,cv=(c>>p)&1;x[i]=1^bv^cv;x[M+i]=bv;x[2*M+i]=cv}
 const choice=rows.map(row=>{const y=row.filter(v=>x[v]);if(y.length%2!==1)throw Error("not odd chart");return y.length===1?Math.floor(y[0]/M):-1});if(choice.every(z=>z>=0))exact++;
 for(let v=0;v<N;v++){const js=incident[v],cs=js.map(j=>choice[j]);if(cs.every(z=>z>=0)){const by=new Map();for(let i=0;i<js.length;i++){if(by.has(owner[js[i]])&&by.get(owner[js[i]])!==cs[i])throw Error("cluster permutation");by.set(owner[js[i]],cs[i])}table[v].add([...by.values()].join(","))}}
}
if(N-rank!==2*m||exact!==2**(m+1)-1)throw Error("count");
if(table.some((s,v)=>s.size!==(v<M?3:5)))throw Error("local table sizes");
const majority=(a,b,c)=>a===b||a===c?a:b===c?b:0;let checks=0;
for(let v=M;v<N;v++){const R=[...table[v]].map(s=>s.split(",").map(Number));for(const a of R)for(const b of R)for(const c of R){if(!table[v].has(a.map((x,i)=>majority(x,b[i],c[i])).join(",")))throw Error("majority closure");checks++}}
const o={m,M,N,rank,nullity:N-rank,chartWords:2**(2*m),exactWords:exact,localCounts:table.map(t=>t.size),majorityChecks:checks,allPass:true};if(typeof console!=="undefined")console.log(JSON.stringify(o,null,2));o;
