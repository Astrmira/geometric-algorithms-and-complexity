// Fixed complete local delta-matroid classification of all ternary forbidden pairs/triples.
function pop(x){let s=0;while(x){s+=x&1;x>>=1}return s}
function delta(M,even=false){for(let x of M)for(let y of M){let d=x^y;for(let e=0;e<3;e++)if(d>>e&1){let ok=false;for(let f=0;f<3;f++)if(d>>f&1&&(!even||e!==f)){let q=x^(1<<e|1<<f);if(M.includes(q))ok=true}if(!ok)return false}}return !even||M.every(x=>pop(x)%2===pop(M[0])%2)}
let pair=0,pairPass=0,triple=0,triplePass=0,constTrip=0,mismatch=0,coverMismatch=0,failed=[];
function test(F){let M=Array.from({length:8},(_,i)=>i).filter(i=>!F.includes(i)),d=delta(M),constant=[0,1,2].some(e=>F.every(x=>(x>>e&1)===(F[0]>>e&1)));if(F.length===2){pair++;if(d)pairPass++;if(!d)mismatch++}else{triple++;if(d)triplePass++;if(constant)constTrip++;if(d===constant)mismatch++;if(!d)failed.push(F)}if(d){for(let a of M){let R=M.filter(x=>pop(x)%2===pop(a)%2);if(!delta(R,true))coverMismatch++}}}
for(let i=0;i<8;i++)for(let j=i+1;j<8;j++){test([i,j]);for(let k=j+1;k<8;k++)test([i,j,k])}
console.log(JSON.stringify({pair,pairPass,triple,triplePass,constTrip,mismatch,coverMismatch,failed},null,2));