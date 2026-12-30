'use strict';const assert=require('assert/strict');let pc=Array(512).fill(0);for(let i=1;i<512;i++)pc[i]=pc[i>>1]+(i&1);const n=9,t=5,W=[0,1,2,3,2,1,0,4,5],minDeg=W.map(c=>1),cap=45;
let cross=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++)cross.push([(1<<a)|(1<<c),(1<<b)|(1<<d)]);
let bad=Array.from({length:512},()=>new Uint8Array(512)),disallowed=Array.from({length:512},()=>new Uint8Array(512));for(let a=0;a<512;a++)for(let b=0;b<512;b++){let f=0;for(let[X,Y]of cross)if(((a&X)===X&&(b&Y)===Y)||((a&Y)===Y&&(b&X)===X)){f=1;break;}bad[a][b]=f;disallowed[a][b]=f?1:0;}
let T={columns:0,distinct:0,budget:0,options:0,nodes:0,contactReject:0,budgetReject:0,leaves:0,stocksWithLeaves:0,maxLeaves:0,first:null,examples:[]},col=Array(t),pc5=pc.slice(0,32);
function test(){
 T.columns++;let row=Array(6).fill(0);for(let j=0;j<t;j++)for(let r=1;r<6;r++)if(col[j]>>(r-1)&1)row[r]|=1<<j;if(new Set(row).size!==6)return;T.distinct++;
 let opt=row.map((x,c)=>{let L=[];for(let m=1;m<1<<t;m++){if(row.every((y,d)=>d===c||((x^y)&m)!==0)&&Array.from({length:t},(_,j)=>j).every(j=>!(m>>j&1)||row.some((y,d)=>d!==c&&((x^y)&(m^(1<<j)))===0)))L.push(m);}return L.sort((a,b)=>pc5[a]-pc5[b]||a-b);});if(opt.some(L=>!L.length))return;
 let mn=W.reduce((s,c)=>s+pc5[opt[c][0]],0);if(mn>cap)return;T.budget++;
 let idx=Array.from({length:n},(_,i)=>i).sort((a,b)=>opt[W[a]].length-opt[W[b]].length||minDeg[b]-minDeg[a]),L=idx.map(i=>opt[W[i]]),remain=Array(n+1).fill(0);for(let i=n-1;i>=0;i--)remain[i]=remain[i+1]+pc5[L[i][0]];T.options+=L.reduce((s,x)=>s+x.length,0);
 let A=Array(t).fill(0),P=Array(t).fill(0),Q=Array(t).fill(0),choice=Array(n),leaves=0;
 function dfs(i,d){T.nodes++;if(d+remain[i]>cap){T.budgetReject++;return;}if(i===n){T.leaves++;leaves++;let record={col:col.slice(),row:row.slice(),choice:choice.slice(),A:A.slice(),P:P.slice(),Q:Q.slice()};if(!T.first)T.first=record;T.examples.push(record);console.log(JSON.stringify(T));process.exit(0);}let v=idx[i],c=W[v],x=row[c],s=1<<v;
  for(let m of L[i]){let add=pc5[m];if(d+add+remain[i+1]>cap)break;let good=true,J=[];for(let j=0;j<t;j++)if(m>>j&1){J.push(j);A[j]|=s;if(x>>j&1)P[j]|=s;else Q[j]|=s;}
   for(let j of J)for(let k=0;k<t;k++)if(j!==k&&disallowed[A[j]][A[k]])good=false;
   if(good){choice[v]=m;dfs(i+1,d+add);}else T.contactReject++;
   for(let j of J){A[j]^=s;if(x>>j&1)P[j]^=s;else Q[j]^=s;}
  }
 }
 dfs(0,0);if(leaves){T.stocksWithLeaves++;T.maxLeaves=Math.max(T.maxLeaves,leaves);}
}
function gen(i,a){if(i===t){test();return;}for(let j=a;j<32;j++){col[i]=j;gen(i+1,j);}}
gen(0,0);console.log(JSON.stringify(T));