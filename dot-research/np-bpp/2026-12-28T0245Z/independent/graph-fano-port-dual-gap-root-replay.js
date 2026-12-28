"use strict";
const R=[[1,2,3],[1,4,5],[1,6,7],[2,4,6],[2,5,7],[3,4,7],[3,5,6]];
function d(w,b){const bit=i=>(w>>(i-1))&1;const cc=R.map((r,j)=>r.reduce((s,i)=>s+(j===0&&i===1?b:bit(i)),0));return cc.filter(x=>x%2===0).length;}
function pop(x){let n=0;while(x){x&=x-1;n++;}return n;}
const T=Array.from({length:2},()=>Array.from({length:2},()=>Array(8).fill(null)));
for(let x=0;x<128;x++)for(let b=0;b<2;b++){const a=x&1,w=pop(x),v=d(x,b);if(T[a][b][w]===null||T[a][b][w]>v)T[a][b][w]=v;}
let tests=0;for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(let w=0;w<8;w++){const v=T[a][b][w];if(v===null)continue;if(3*v<5*(3-w)+a-b)throw Error("dual bound");tests++;}
const words=[8,3,8,3,42,42,42,42,42],weight=words.reduce((s,x)=>s+pop(x),0),D=words.reduce((s,x,j)=>s+d(x,words[(j+1)%words.length]&1),0);if(weight!==21||D!==10)throw Error("attainment");
console.log(JSON.stringify({T,entries:tests,localProfiles:256,attainment:{m:9,N:63,weight,D}}));