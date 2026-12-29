'use strict';
let cases=0,signs=0,nullChecks=0;
function assert(x){if(!x)throw Error('control failed')}
for(let n=2;n<=48;n++){
 const N=BigInt(n),D=100n*N*N,rad=Array.from({length:n},(_,i)=>D+BigInt(i));
 assert(4n*(N-1n)*(N-1n)*(N*N/4n)<D*D); // deliberately stronger squared spread bound
 function check(g,expect){for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j){let [p,q]=g(i,j),z=2n*rad[j]*p-rad[i]*q;assert(expect(i,j)?z>0n:z<0n);signs++}cases++}
 for(let k=1;k<=n;k++){
  let group=i=>i<k-1?i:k-1;
  check((i,j)=>group(i)===group(j)?[1n,1n]:[1n,2n],(i,j)=>group(i)===group(j)||i<j);
  assert(new Set(Array.from({length:n},(_,i)=>group(i))).size===k);
 }
 for(let both of [true,false]){
  let g=(i,j)=>i===j?[1n,1n]:i<2&&j<2?(both?[1n,1n]:[-1n,N-1n]):[1n,2n];
  check(g,(i,j)=>i<2&&j<2?both:i<j);
  let vec=Array.from({length:n},(_,i)=>both?(i===0?1n:i===1?-1n:0n):(i<2?N-1n:-2n));
  for(let i=0;i<n;i++){let v=0n;for(let j=0;j<n;j++){let[p,q]=g(i,j);v+=p*vec[j]*(2n*(N-1n)/q)}assert(v===0n);nullChecks++}
 }
}
console.log(JSON.stringify({cases,strictOrderedSigns:signs,nullChecks}));
