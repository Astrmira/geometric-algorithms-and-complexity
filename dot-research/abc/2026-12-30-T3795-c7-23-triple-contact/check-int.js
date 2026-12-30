
const fs=require('fs');
const DATA=JSON.parse(fs.readFileSync(process.argv[2]||'data.json','utf8'));
for (const B of DATA.banks) {
 const D=BigInt(B.D),T=B.times.map(BigInt),C=B.coeff.map(q=>q.map(BigInt));
 let min=null,comparisons=0;
 for(let i=0;i<T.length;i++){
  const u=T[i],p=C.map(q=>q.reduce((s,c,k)=>s+c*u**BigInt(k)*D**BigInt(3-k),0n));
  const a=B.word.charCodeAt(i)-65;
  for(let j=0;j<C.length;j++)if(j!==a){
   const gap=p[a]-p[j];if(gap<=0n)throw Error('strict gap');
   if(min===null||gap<min)min=gap;comparisons++;
  }
 }
 if(String(min)!==B.min_gap)throw Error('minimum mismatch');
 console.log(JSON.stringify({comparisons,min_gap:String(min),word_length:B.word.length,labels:C.length}));
}
