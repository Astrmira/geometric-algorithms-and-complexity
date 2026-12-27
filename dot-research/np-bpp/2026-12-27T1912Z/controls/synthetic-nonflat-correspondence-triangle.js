'use strict';
// Synthetic nonflat GL2 connection with a strict correspondence-color control.
const A=[1,2],T=[2,1],apply=(M,x)=>((x&1)?M[0]:0)^((x&2)?M[1]:0),P=[1,2,3];let solutions=[];for(const x of P)for(const y of P)for(const z of P)if(x!==y&&y!==z&&z!==apply(T,x))solutions.push([x,y,z]);
const greedy=[];for(let i=0;i<3;i++){const x=P.find(c=>i===0||i===1?i===0||c!==greedy[0]:c!==greedy[1]&&c!==apply(T,greedy[0]));if(!x)throw Error("greedy failure");greedy.push(x)}if(!solutions.some(a=>a.every((x,i)=>x===greedy[i])))throw Error("bad");
const out={holonomyMatrixColumns:T,identity:A,nonflat:T.some((x,i)=>x!==A[i]),assignments:27,solutions:solutions.length,greedy,allPass:true};if(typeof console!=="undefined")console.log(JSON.stringify(out,null,2));out;
