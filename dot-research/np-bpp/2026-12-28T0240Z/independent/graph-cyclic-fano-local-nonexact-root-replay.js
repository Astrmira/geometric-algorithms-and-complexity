"use strict";
const N=21,lines=[];for(let a=1;a<=7;a++)for(let b=a+1;b<=7;b++){let c=a^b;if(c>b)lines.push([a,b,c]);}
lines.sort((a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2]);
const rows=[];for(let i=0;i<3;i++)for(let j=0;j<7;j++){const r=lines[j].map(a=>7*i+a-1);if(j===0)r[0]=7*((i+1)%3)+lines[0][0]-1;rows.push(r);}
const R=rows.map(r=>r.reduce((s,x)=>s|(1<<x),0));
function parity(x){x^=x>>>16;x^=x>>>8;x^=x>>>4;x&=15;return (0x6996>>>x)&1;}
function rank(a){const b=[];for(let x of a){while(x){let j=31-Math.clz32(x);if(b[j])x^=b[j];else{b[j]=x;break}}}return b.filter(Boolean).length;}
const classes=[];for(let c=0;c<3;c++){const rs=rows.slice(7*c,7*c+7),vs=[...new Set(rs.flat())].sort((a,b)=>a-b);let min=7,exact=0;for(let w=0;w<1<<vs.length;w++){const counts=rs.map(r=>r.reduce((s,x)=>s+((w>>>vs.indexOf(x))&1),0)),q=counts.filter(x=>x!==1).length;min=Math.min(min,q);exact+=q===0?1:0;}if(exact||min!==1)throw Error("local obstruction");classes.push({c,vars:vs.length,words:1<<vs.length,minQ:min,exact});}
const odd=[];for(let x=0;x<1<<N;x++){if(R.every(r=>parity(x&r)))odd.push(x);}
const one=(1<<N)-1,K=[];for(const x of odd){const y=x^one;if(rank(K.concat(y))>K.length)K.push(y);}
const P=R.map(r=>{let q=0,h=0;for(let i=0;i<K.length;i++)for(let j=i+1;j<K.length;j++,h++)if(parity(r&K[i]&K[j]))q|=1<<h;return q;});
for(let c=0;c<3;c++)if(P.slice(7*c,7*c+7).reduce((s,x)=>s^x,0))throw Error("polar sum");let fails=0;for(const x of odd){for(let c=0;c<3;c++){const q=R.slice(7*c,7*c+7).filter(r=>(x&r)===r).length; if(!(q&1))throw Error("constant polar consequence");fails++;}}
console.log(JSON.stringify({N,rank:rank(R),d:K.length,odd:odd.length,distinctPolars:new Set(P).size,polarRank:rank(P),classes,localOddChecks:fails}));