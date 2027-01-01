"use strict";

function algebraControl(){
 let states=0,closed=0,nontrivial=0,bothOdd=0,bothEven=0;for(let b=0;b<=11;b++)for(let z=0;z<3**b;z++){let q=z,L=[],R=[];for(let i=0;i<b;i++){let x=q%3;q=Math.floor(q/3);if(x===1)L.push(i);if(x===2)R.push(i)}states++;let W=L.concat(R.slice().reverse()),S=[];for(let x of W){if(S.at(-1)===x)S.pop();else S.push(x)}if(W.length%2===0){closed++;if(W.length){nontrivial++;if(L.length%2)bothOdd++;else bothEven++;if(!S.length)throw Error('bowtie reduced word unexpectedly zero')}}}
 let quartetOrders=0,quadChecks=0,systems=0;const cross=(a,b,c,d)=>((Math.min(a,b)<c&&c<Math.max(a,b))!==(Math.min(a,b)<d&&d<Math.max(a,b)));
 function enumerate(A,f){if(!A.length){f([]);return}for(let j=0;j<A.length;j++){let x=A[j];enumerate(A.slice(0,j).concat(A.slice(j+1)),L=>f([x,...L]))}}
 for(let n=4;n<=8;n++)for(let p=2;p<=n-2;p++){let M=new Map;systems++;enumerate(Array.from({length:n-1},(_,i)=>i+1),A=>{if(A[0]>A.at(-1))return;let W=[0,...A],P=new Map(W.map((x,i)=>[x,i])),Q=[];
  for(let a=0;a<p;a++)for(let b=a+1;b<p;b++)for(let c=p;c<n;c++)for(let d=c+1;d<n;d++){Q.push(+cross(P.get(a),P.get(c),P.get(b),P.get(d)),+cross(P.get(a),P.get(d),P.get(b),P.get(c)));quadChecks+=2}
  let k=Q.join('');if(M.has(k)&&M.get(k)!==W.join())throw Error('mixed quartet order collision');M.set(k,W.join());quartetOrders++;
 })}
 return{states,closed,nontrivial,bothOdd,bothEven,systems,quartetOrders,quadChecks}
}

console.log(JSON.stringify(algebraControl()));
