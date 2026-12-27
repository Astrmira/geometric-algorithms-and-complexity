'use strict';
// Noncommuting local 3-form module. x,y in GF2²; actual allowed patterns except 111.
function f(x,y){const a=x&1,b=x>>1,c=y&1,d=y>>1;return ((a&c)^(b&d))|((a&d)<<1)|((b&c)<<2)}
const hist=Array(8).fill(0);for(let x=0;x<4;x++)for(let y=0;y<4;y++)hist[f(x,y)]++;
if(hist[7]!==0||hist.slice(0,7).some(x=>!x))throw Error("wrong menu");
const offsets=[0,1,2,3,4,5,6],profiles=[];for(let t=0;t<8;t++){const z=offsets.map(a=>a^t);profiles.push({offset:t,feasible:z.every(a=>hist[a]>0),words:z.reduce((p,a)=>p*hist[a],1)})}
if(profiles.filter(x=>x.feasible).length!==1)throw Error("global menu not unique");
const A=[[0,1],[0,0]],B=[[0,0],[1,0]],mul=(A,B)=>A.map((r,i)=>B[0].map((_,j)=>r.reduce((s,a,k)=>s^(a&B[k][j]),0)));
const AB=mul(A,B),BA=mul(B,A);if(JSON.stringify(AB)===JSON.stringify(BA))throw Error("commuting");
const out={localMenuCounts:hist,affineChartProfiles:profiles,AB,BA,allPass:true};if(typeof console!=="undefined")console.log(JSON.stringify(out,null,2));out;
