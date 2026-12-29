"use strict";
const result=(()=>{
const t=4,N=1<<t,all=(1<<N)-1,masks=[];
for(let p=0;p<2*t;p++){let m=0;for(let s=0;s<N;s++)if(((s>>(p>>1))&1)===(p&1))m|=1<<s;masks.push(m);}
let clauses=[];for(let a=0;a<2*t;a++)for(let b=a+1;b<2*t;b++)if((a>>1)!==(b>>1))clauses.push({a,b,forbid:masks[a]&masks[b]});
function pop(x){let n=0;while(x){x&=x-1;n++;}return n;}
let out={banks:0,largeBanks:0,maximum:0,examples:[],ge7:[],packCalls:0};
for(let B=1;B<=all;B++){
 if(masks.some(m=>(B&m)===0))continue;
 let z=all;for(let x of clauses)if(!(B&x.forbid))z&=~x.forbid;if(z!==B)continue;
 out.banks++;let n=pop(B);if(n<7)continue;out.largeBanks++;
 let words=[],seen=new Set();for(let a=0;a<2*t;a++){let m=B&masks[a];if(!seen.has(m)){seen.add(m);words.push({a,b:null,m});}}for(let a=0;a<2*t;a++)for(let b=a+1;b<2*t;b++)if((a>>1)!==(b>>1)){
  let m=B&masks[a]&masks[b];if(!m||m===(B&masks[a])||m===(B&masks[b])||seen.has(m))continue;seen.add(m);words.push({a,b,m});
 }
 let by=Array.from({length:N},()=>[]);for(let i=0;i<words.length;i++)for(let j=0;j<N;j++)if(words[i].m>>j&1)by[j].push(i);
 let memo=new Map([[0,0]]),choice=new Map();function rec(M){if(memo.has(M))return memo.get(M);out.packCalls++;let j=31-Math.clz32(M&-M),best=rec(M^(1<<j)),k=-1;for(let i of by[j]){let w=words[i].m;if((w&M)===w){let z=1+rec(M^w);if(z>best){best=z;k=i;}}}memo.set(M,best);choice.set(M,k);return best;}
 let k=rec(B),W=[];for(let M=B;M;){let i=choice.get(M);if(i===-1||i===undefined){let j=31-Math.clz32(M&-M);M^=1<<j;}else{W.push(words[i]);M^=words[i].m;}}
 if(k>out.maximum){out.maximum=k;out.examples=[{B,n,k,W}];}else if(k===out.maximum&&out.examples.length<10)out.examples.push({B,n,k,W});if(k>=7)out.ge7.push({B,n,k,W});
}
return out;
})();console.log(JSON.stringify(result));