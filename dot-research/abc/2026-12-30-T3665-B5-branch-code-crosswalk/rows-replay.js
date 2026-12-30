'use strict';const assert=require('assert/strict'),n=9,t=5,W=[0,3,0,1,4,1,2,5,2],cap=45;let pc=x=>{let s=0;for(;x;x&=x-1)s++;return s;};
let T={distinct:0,budget:0,options:0,states:0,rootsTried:0,crossReject:0,complete:0,stockComplete:0,first:null},row=Array(6).fill(0);
function test(){T.distinct++;let opt=row.map((x,c)=>{let L=[];for(let m=1;m<1<<t;m++){let d=pc(m);let S=row.flatMap((y,i)=>(x&m)===(y&m)?[i]:[]);if(S.length===1&&S[0]===c){let minimal=true;for(let j=0;j<t;j++)if(m>>j&1){let mm=m^(1<<j),count=row.filter(y=>(x&mm)===(y&mm)).length;if(count===1)minimal=false;}if(minimal)L.push(m);}}return L.sort((a,b)=>pc(a)-pc(b)||a-b);});if(opt.some(L=>!L.length))return;let rem=Array(n+1).fill(0);for(let i=n-1;i>=0;i--)rem[i]=rem[i+1]+pc(opt[W[i]][0]);if(rem[0]>cap)return;T.budget++;T.options+=W.reduce((s,c)=>s+opt[c].length,0);let choice=Array(n).fill(0),count=0;
 function dfs(v,d){T.states++;if(v===n){T.complete++;count++;if(!T.first)T.first={row:row.slice(),choice:choice.slice()};return;}for(let m of opt[W[v]]){let c=pc(m);if(d+c+rem[v+1]>cap)break;T.rootsTried++;choice[v]=m;let good=true;for(let i=0;i<v;i++)for(let j=i+1;j<v;j++)for(let k=j+1;k<v;k++){let A=choice[i]&choice[k],B=choice[j]&m,U=A|B;if(A&&B&&(U&(U-1))!==0){good=false;break;}}
   if(good)dfs(v+1,d+c);else T.crossReject++;
 }}dfs(0,0);if(count)T.stockComplete++;
}
// Build the rows from highest-significance color bit downwards. Inside every
// current equal-prefix column group, choose a zero prefix and a one suffix.
function rows(c,groups){if(c===0){test();return;}function choose(i,bits,next){if(i===groups.length){if(bits===0||row.slice(c+1).includes(bits))return;row[c]=bits;rows(c-1,next);return;}let[a,b]=groups[i];for(let z=a;z<=b;z++){let mask=0;for(let k=z;k<b;k++)mask|=1<<k;let L=next.slice();if(z>a)L.push([a,z]);if(z<b)L.push([z,b]);choose(i+1,bits|mask,L);}}choose(0,0,[]);}
rows(5,[[0,t]]);console.log(JSON.stringify(T));