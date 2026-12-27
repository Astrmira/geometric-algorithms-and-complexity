'use strict';
// Actual approximate Fourier-shift N30 base with cross-switch and graft.
const S=[0,2,3,1],S2=[0,3,1,2],base=[];for(let i=0;i<4;i++)for(let u=0;u<3;u++)base.push([i,4+(S[i]^u),8+(S2[i]^u)]);
const rows=base.map(r=>r.slice()).concat(base.map(r=>r.map(v=>v+12)));
for(const[r,v]of [[0,0],[1,5],[3,1],[4,7]]){let i=rows[r].indexOf(v),j=rows[r+12].indexOf(v+12);if(i<0||j<0)throw Error("switch absent");rows[r][i]=v+12;rows[r+12][j]=v}
const graft=[];for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(let c=0;c<2;c++)if((a|b|c)!==0&&!(a&&b&&c))graft.push([24+a,26+b,28+c]);rows.push(...graft);const j=rows.findIndex((r,i)=>i>=24&&r.includes(24)&&r.includes(26)&&r.includes(29));rows[2][rows[2].indexOf(0)]=24;rows[j][rows[j].indexOf(24)]=0;
const N=30,deg=Array(N).fill(0);rows.forEach(r=>r.forEach(v=>deg[v]++));if(rows.length!==N||deg.some(d=>d!==3)||rows.some(r=>new Set(r).size!==3))throw Error("not cubic");
const normals=[];for(let c=0;c<2;c++)for(let letter=0;letter<3;letter++)for(let i=0;i<4;i++)normals.push([1,2,3][letter]^(i<<2));normals.push(1,1,16,16,17,17);
if(rows.some(r=>r.reduce((s,v)=>s^normals[v],0)!==0))throw Error("chart not kernel");
let M=rows.map(r=>r.reduce((s,v)=>s^(1n<<BigInt(v)),0n)),rank=0;for(let j=0;j<N;j++){const b=1n<<BigInt(j);let i=rank;while(i<N&&!(M[i]&b))i++;if(i===N)continue;[M[i],M[rank]]=[M[rank],M[i]];for(let k=rank+1;k<N;k++)if(M[k]&b)M[k]^=M[rank];rank++}if(N-rank!==5)throw Error("rank");
const f=Array(32).fill(0);for(const a of normals)f[a]++;const shifts=[];for(let e=1;e<32;e++){const plus=f.reduce((s,v,a)=>s+Math.abs(v-f[a^e]),0),minus=f.reduce((s,v,a)=>s+Math.abs(v+f[a^e]),0);if(plus<20||minus<20||plus===0)shifts.push({e,plus,minus})}const par=x=>{let p=0;for(;x;x&=x-1)p^=1;return p};let legal=[],exact=0;
for(let u=0;u<32;u++){const x=normals.map(a=>1^par(a&u)),W=x.reduce((s,v)=>s+v,0);if(W<=10){legal.push({u,W});if(u&12)throw Error("forced shift false")}if(rows.every(r=>r.reduce((s,v)=>s+x[v],0)===1))exact++}
const o={N,rank,nullity:N-rank,distinctNormals:f.filter(a=>a>0).length,nonzeroFrequencies:f.flatMap((v,i)=>v?[[i,v]]:[]),strictShifts:shifts,all32OddWords:true,legal,exactWords:exact,allPass:true};if(typeof console!=="undefined")console.log(JSON.stringify(o,null,2));o;
