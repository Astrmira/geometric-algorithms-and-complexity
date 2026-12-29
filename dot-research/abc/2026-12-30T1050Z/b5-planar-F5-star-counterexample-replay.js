"use strict";
const names=["s1","s2","s3","s4","x2","x3","x4","h"];
const poles=names.flatMap(x=>[x+"-",x+"+"]);
const comp=[];for(let i=2;i<=4;i++)comp.push(["s"+(i-1)+"+","s"+i+"-"],["x"+i+"+","s"+i+"-"],["x"+i+"+","s"+(i-1)+"+"]);
const L=["s1-","x2-","x3-","x4-","s4+"], words=L.map(x=>["h-",x]);
function neg(p,v){let i=names.indexOf(p.slice(0,-1));return !!(v>>i&1)===(p.at(-1)==="-");}
let bank=[];for(let v=0;v<256;v++)if(comp.every(([a,b])=>neg(a,v)||neg(b,v)))bank.push(v);
function ck(x,m){if(!x)throw Error(m)}
ck(poles.every(x=>bank.some(v=>neg(x,v))),"all signed literals feasible");
for(let i=0;i<5;i++)for(let j=0;j<5;j++)if(i!==j)ck(!bank.some(v=>neg(L[i],v)&&neg(L[j],v)),"incompatible source pair");
for(let Q of words){ck(bank.some(v=>Q.every(x=>neg(x,v))),"word feasible");for(let x of Q)ck(bank.some(v=>!neg(x,v)&&Q.filter(y=>y!==x).every(y=>neg(y,v))),"irredundance");}
let M=names.map(x=>[x+"-",x+"+"]),old=words.flatMap((Q,i)=>Q.map(x=>["o"+i,x]));
console.log(JSON.stringify({coordinates:names,matching:M,comparators:comp,oldContactEdges:old,bank,source:Fibres(),oldTrace:words.map(Q=>bank.filter(v=>Q.every(x=>neg(x,v))))},null,2));
function Fibres(){return L.map(x=>({pole:x,states:bank.filter(v=>neg(x,v))}));}
