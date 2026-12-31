const fs=require('fs');const can=JSON.parse(fs.readFileSync(process.argv[2],'utf8')).C,prime=JSON.parse(fs.readFileSync(process.argv[3],'utf8')).P;
'use strict';const N=9,E=[];for(let a=0;a<N;a++)for(let b=a+1;b<N;b++)E.push([a,b]);let I=new Map(E.map((e,i)=>[e.join(),i])),bit=(a,b)=>2**I.get([Math.min(a,b),Math.max(a,b)].join());
function table(M){let L=new Float64Array(1<<18),R=new Float64Array(1<<18);for(let i=1;i<1<<18;i++){let b=i&-i,j=31-Math.clz32(b);L[i]=L[i^b]+M[j];R[i]=R[i^b]+M[j+18]}return [L,R]}
let P=[];for(let s of [1,-1])for(let i=0;i<N;i++)P.push(table(E.map(([a,b])=>bit((s*a+i+N)%N,(s*b+i+N)%N))));let Prime=new Set(prime),stats={all:0,weighted:0,prime:0,primeWeighted:0,orbitSizes:{}};
for(let x of can){let l=x&((1<<18)-1),h=(x/2**18)|0,S=new Set;for(let T of P){let y=T[0][l]+T[1][h];if(y<x)throw Error('noncanonical');S.add(y)}
 stats.all++;stats.weighted+=S.size;stats.orbitSizes[S.size]=(stats.orbitSizes[S.size]||0)+1;if(Prime.has(x)){stats.prime++;stats.primeWeighted+=S.size}}
console.log(JSON.stringify(stats));