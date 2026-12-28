/* Same already frozen local template, no rank/permutation retuning.
Usage: node this.js c7-actual-funnel-L1-N585-fixed-S3-local-template-and-result-20261228.json c7-actual-funnel-L1-fixed-local-512-port-menu-private-pinned-exact-result-20261228.json */
"use strict";
const fs=require("fs"),assert=require("assert");
const T=JSON.parse(fs.readFileSync(process.argv[2],"utf8")).template, expected=JSON.parse(fs.readFileSync(process.argv[3],"utf8")),P=65521;
const mod=x=>{x%=P;return x<0?x+P:x};function pow(a,n){let b=1;while(n){if(n&1)b=mod(b*a);a=mod(a*a);n=Math.floor(n/2)}return b}
const privateLabels=T.labels.filter(x=>T.kind[x]!=="port"),ports=T.ports,n=privateLabels.length,m=T.rows.length+1;
const pi=new Map(privateLabels.map((x,i)=>[x,i])),zi=new Map(ports.map((x,i)=>[x,i]));
const rows=T.rows.map((r,i)=>{const a=new Float64Array(n+m);a[n+i]=1;for(let x of r)if(pi.has(x))a[pi.get(x)]++;return a});
const pRow=new Float64Array(n+m);pRow[pi.get("ext0")]=1;pRow[n+m-1]=1;rows.push(pRow);
let rank=0;
for(let j=0;j<n;j++){let i=rank;while(i<m&&!rows[i][j])i++;if(i===m)continue;[rows[i],rows[rank]]=[rows[rank],rows[i]];let f=pow(rows[rank][j],P-2);for(let c=j;c<n+m;c++)rows[rank][c]=mod(rows[rank][c]*f);for(let r=0;r<m;r++){if(r===rank)continue;let q=rows[r][j];if(!q)continue;rows[r][j]=0;for(let c=j+1;c<n+m;c++)rows[r][c]=mod(rows[r][c]-q*rows[rank][c]);}rank++}
assert(rank===n);
let consistent=0,binary=0,physicalChecks=0;const good=[];
for(let mask=0;mask<512;mask++)for(let b=0;b<2;b++){
const z=Array.from({length:9},(_,i)=>(mask>>i)&1),rhs=T.rows.map(r=>1-r.reduce((s,x)=>s+(zi.has(x)?z[zi.get(x)]:0),0));rhs.push(b);
let sol=rows.map(r=>mod(rhs.reduce((s,x,i)=>s+r[n+i]*x,0)));if(!sol.slice(n).every(x=>x===0))continue;consistent++;
let u=sol.slice(0,n);if(!u.every(x=>x===0||x===1))continue;binary++;
const valid=T.rows.every(r=>{physicalChecks++;return r.reduce((s,x)=>s+(pi.has(x)?u[pi.get(x)]:z[zi.get(x)]),0)===1});assert(valid);
good.push({mask,b,port:z,private:u});
}
const result={rank,consistent,binary,physicalChecks,ports,privateLabels,good};assert.deepStrictEqual(result,expected);console.log(JSON.stringify({rank,consistent,binary,physicalChecks,good:good.map(g=>({mask:g.mask,b:g.b,port:g.port}))}));
