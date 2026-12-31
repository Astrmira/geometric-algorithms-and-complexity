const fs=require('fs');const oldCan=JSON.parse(fs.readFileSync(process.argv[2],'utf8')).C;const notify=v=>console.error(JSON.stringify(v));
'use strict';const ck=b=>{if(!b)throw Error('assert')};
function es(n){let A=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)A.push([i,j]);return A}
const E=es(8),F=es(9),I=new Map(E.map((e,i)=>[e.join(','),i])),J=new Map(F.map((e,i)=>[e.join(','),i])),b8=(a,b)=>1<<I.get([Math.min(a,b),Math.max(a,b)].join(',')),b9=(a,b)=>2**J.get([Math.min(a,b),Math.max(a,b)].join(','));
function tabs(map,k,float=false){let T=float?Float64Array:Uint32Array,L=new T(1<<k),R=new T(1<<k);for(let i=1;i<1<<k;i++){let b=i&-i,j=31-Math.clz32(b);L[i]=L[i^b]+(map[j]||0);R[i]=R[i^b]+(map[j+k]||0)}return [L,R]}
let p8=[];for(let s of [1,-1])for(let off=0;off<8;off++)p8.push(tabs(E.map(([a,b])=>b8((s*a+off+8)%8,(s*b+off+8)%8)),14));
 let oldBit=new Uint32Array(1<<23),old=new Uint32Array(1545936),count=0;for(let x of oldCan){let S=new Set;for(let T of p8)S.add(T[0][x&16383]+T[1][x>>>14]);for(let y of S){ck(!(oldBit[y>>>5]>>>(y&31)&1));oldBit[y>>>5]|=1<<(y&31);old[count++]=y}}
ck(count===old.length);notify({expanded:count});
const K=1<<18,cut=K-1;
let D=[];for(let d=0;d<8;d++)D.push(tabs(F.map(([a,b])=>a===d||b===d?0:b8(a-(a>d),b-(b>d))),18));
let P=[];for(let s of [1,-1])for(let off=0;off<9;off++)P.push(tabs(F.map(([a,b])=>b9((s*a+off+9)%9,(s*b+off+9)%9)),18,true));
let embed=tabs(E.map(([a,b])=>b9(a,b)),14,true),add=Array.from({length:256},(_,z)=>Array.from({length:8},(_,i)=>i).filter(i=>z>>i&1).reduce((s,i)=>s+b9(i,8),0)),stats={previous:count,extensions:count*256,after:0,canonical:0,C:[]};
let low=D.map(T=>T[0]),high=D.map(T=>T[1]),PL=P.map(T=>T[0]),PH=P.map(T=>T[1]);
for(let k=0;k<old.length;k++){
 let y=old[k],x=embed[0][y&16383]+embed[1][y>>>14];
 for(let j=0;j<256;j++){let z=x+add[j],l=z&cut,h=(z/K)|0,good=true;
   for(let i=0;i<8;i++){let w=low[i][l]+high[i][h];if(!(oldBit[w>>>5]>>>(w&31)&1)){good=false;break}}
   if(!good)continue;stats.after++;
   let ok=true;for(let i=1;i<18;i++)if(PL[i][l]+PH[i][h]<z){ok=false;break}
   if(ok){stats.C.push(z);stats.canonical++}
 }
 if((k&262143)===262143)notify({processed:k+1,surviving:stats.after,canonical:stats.canonical});
}
console.log(JSON.stringify(stats));