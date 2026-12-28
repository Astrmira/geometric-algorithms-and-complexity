// Exhaustive independent control of normalized affine two-plane queries on D(k), k=0..3.
function par(x){let s=0;while(x){x&=x-1;s^=1}return s}
function rank(xs){let b=new Map;for(let x of xs){while(x){let j=31-Math.clz32(x);if(b.has(j))x^=b.get(j);else{b.set(j,x);break}}}return b.size}
let results=[];
for(let k=0;k<=3;k++){
 let d=2+2*k,D=[];
 for(let u=1;u<4;u++)for(let z=0;z<(1<<k);z++){let a=u;for(let j=0;j<k;j++)if(z>>j&1)a|=u<<(2+2*j);D.push(a)}
 let candidates=0,affineFibers=0,full=0;
 for(let a=1;a<1<<d;a++)for(let b=a+1;b<1<<d;b++){
  if((a^b)<b)continue; // canonical basis for each two-dimensional linear row space
  for(let c=0;c<4;c++){
   full++;let buckets=[[],[],[],[]];
   for(const p of D)buckets[(par(a&p)|(par(b&p)<<1))^c].push(p);
   if(buckets[0].length||buckets.slice(1).some(x=>x.length!=(1<<k)))continue;
   candidates++;
   if(buckets.slice(1).every(x=>rank(x.map(v=>v^x[0]))===k))affineFibers++;
  }
 }
 if(candidates!==1+14*((1<<k)-1)||affineFibers!==(k===1?15:1))throw Error("count");
 results.push({k,ambient:d,domain:D.length,full,candidates,affineFibers});
}
console.log(JSON.stringify(results,null,2));
