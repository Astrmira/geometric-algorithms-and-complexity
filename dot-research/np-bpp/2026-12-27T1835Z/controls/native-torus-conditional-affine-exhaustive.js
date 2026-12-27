'use strict';
// Native cubic toroidal control, directly enumerate all 2^(M+1) actual homogeneous chart points.
const m=4,M=m*m,N=3*M,rows=[],incident=Array.from({length:N},()=>[]),edge=(p,q)=>((p+m)%m)*m+((q+m)%m);
for(let p=0;p<m;p++)for(let q=0;q<m;q++){const e=edge(p,q);for(const i of [edge(p,q),edge(p+1,q),edge(p,q+1)]){const j=rows.length,row=[i,M+i,2*M+e];rows.push(row);for(const v of row)incident[v].push(j)}}
if(rows.length!==N||incident.some(a=>a.length!==3))throw Error("not cubic");
let a=rows.map(row=>row.reduce((x,v)=>x|(1n<<BigInt(v)),0n));let rank=0;
for(let j=0;j<N;j++){let i=rank;while(i<a.length&&!(a[i]&(1n<<BigInt(j))))i++;if(i===a.length)continue;[a[rank],a[i]]=[a[i],a[rank]];for(let k=rank+1;k<a.length;k++)if(a[k]&(1n<<BigInt(j)))a[k]^=a[rank];rank++}
if(N-rank!==M+1)throw Error("rank");
const local=Array.from({length:N},()=>new Set());let exact=0;
for(let c=0;c<2;c++)for(let mask=0;mask<2**M;mask++){const x=Array(N);for(let i=0;i<M;i++){x[i]=(mask>>i)&1;x[M+i]=1^x[i]^c;x[2*M+i]=c}
 const choice=rows.map(row=>{const y=row.filter(v=>x[v]);if(y.length%2!==1)throw Error("odd");return y.length===1?y[0]:-1});
 if(choice.every(v=>v>=0))exact++;
 for(let v=0;v<N;v++){const tuple=incident[v].map(j=>choice[j]);if(tuple.every(j=>j>=0))local[v].add(tuple.join(","))}
}
if(exact!==2**M+1||local.some((s,v)=>s.size!==(v<2*M?3:9)))throw Error("local table");
// Verify actual merged C-type relation: special label 0, avoid phases 1,2.
const R=[[0,0,0]];for(let u=1;u<=2;u++)for(let v=1;v<=2;v++)for(let w=1;w<=2;w++)R.push([u,v,w]);
const Rset=new Set(R.map(x=>x.join(",")));function mu(a,b,c){const av=[a,b,c].filter(x=>x!==0);if(av.length%2===0)return 0;if(av.length===1)return av[0];return 1+((a-1)^(b-1)^(c-1))}
let checks=0;for(const a of R)for(const b of R)for(const c of R){const d=a.map((x,i)=>mu(x,b[i],c[i]));if(!Rset.has(d.join(",")))throw Error("Maltsev not preserving");checks++}
for(let a=0;a<3;a++)for(let b=0;b<3;b++)if(mu(a,a,b)!==b||mu(a,b,b)!==a)throw Error("not Maltsev");
const out={commonMaltsevChecks:checks,m,M,N,rank,nullity:N-rank,affineChartWords:2**(M+1),exactIntegerWords:exact,localTupleCounts:local.map(s=>s.size),allPass:true};
if(typeof console!=="undefined")console.log(JSON.stringify(out,null,2));out;
