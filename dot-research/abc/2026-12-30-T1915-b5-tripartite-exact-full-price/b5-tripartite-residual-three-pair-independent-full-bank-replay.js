
'use strict';
const assert=require('node:assert/strict');
// Independent direct-order exhaustion. No sign/pair or old dihedral quotient;
// no hidden-bank redundancy prune; no chosen color witnesses; no individually
// redundant-word prune. Only contact cap, exact trace graph, and final relative minimality.
const n=8,C=[0,0,1,1,0,0,2,2],neg=(s,v)=>((s>>(v>>1))&1)===(v&1);
const pop=x=>x.toString(2).replace(/0/g,'').length;
let clause=[];for(let a=0;a<6;a++)for(let b=a+1;b<6;b++)if((a>>1)!==(b>>1))clause.push([a,b]);
const order=[0,2,6,1,3,7,4,5],W=Array(n),stats={rawBanks:0,bankAtLeast3:0,nodes:0,contactPrunes:0,colorIntersectionPrunes:0,crossOverlapPrunes:0,exactStocks:0,relativeMinimal:0,alternating:0,gap:0,surviving:0},ledger=[];
function modelMask(E){let M=0;for(let s=0;s<8;s++)if(E.every(([a,b])=>neg(s,a)||neg(s,b)))M|=1<<s;return M;}
function wordTrace(B,w){let M=0;for(let s=0;s<8;s++)if((B>>s&1)&&Array.from({length:6},(_,v)=>v).every(v=>!(w>>v&1)||neg(s,v)))M|=1<<s;return M;}
let fibers=Array.from({length:6},(_,v)=>Array.from({length:8},(_,s)=>s).reduce((m,s)=>m|(neg(s,v)?1<<s:0),0));
function starObstruction(){
 for(let j=0;j<3;j++){
  let p=2*j,L=[];for(let a=0;a<n;a++)if((W[a].w>>p)&3)L.push(a);
  if(L.length>=4){let bits=L.map(a=>+(W[a].w>>(p+1)&1)),trans=bits.reduce((z,b,i)=>z+ +(b!==bits[(i+1)%bits.length]),0);if(trans>2)return 'alternating';}
  if(L.length<2)continue;
  for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(C[a]!==C[b]){
   if(![p,p+1].some(v=>(W[a].T&fibers[v])&&(W[b].T&fibers[v])))continue;
   let common=false;for(let i=0;i<L.length;i++){let x=L[i],y=L[(i+1)%L.length],len=(y-x+n)%n;
    if((a-x+n)%n<=len&&(b-x+n)%n<=len){common=true;break;}}
   if(!common)return 'gap';
  }
 }
 return null;
}
for(let m=0;m<1<<clause.length;m++){
 stats.rawBanks++;let E=clause.filter((_,i)=>m>>i&1),B=modelMask(E);if(pop(B)<3)continue;stats.bankAtLeast3++;
 let words=[],traces=Array(64).fill(0);traces[0]=B;
 for(let a=1;a<64;a++){
  if(Array.from({length:3},(_,i)=>i).some(j=>((a>>(2*j))&3)===3))continue;
  let T=wordTrace(B,a);traces[a]=T;if(T)words.push({w:a,T,d:pop(a)});
 }
 let union=[0,0,0],inter=[B,B,B],before=stats.relativeMinimal,alt=stats.alternating,gap=stats.gap;
 function rec(i,d){
  stats.nodes++;if(i===n){
   stats.exactStocks++;for(let a=0;a<n;a++)for(let v=0;v<6;v++)if(W[a].w>>v&1){let T=traces[W[a].w^(1<<v)];if(W.every((o,b)=>C[a]===C[b]||!(T&o.T)))return;}
   stats.relativeMinimal++;let why=starObstruction();if(why)stats[why]++;else{stats.surviving++;assert(false,JSON.stringify({E,B,W}));}return;
  }
  let a=order[i],c=C[a];for(let w of words){if(d+w.d+n-i-1>12){stats.contactPrunes++;continue;}if(!(inter[c]&w.T)){stats.colorIntersectionPrunes++;continue;}
   if(union.some((v,j)=>j!==c&&(v&w.T))){stats.crossOverlapPrunes++;continue;}
   let oldU=union[c],oldI=inter[c];union[c]|=w.T;inter[c]&=w.T;W[a]=w;rec(i+1,d+w.d);union[c]=oldU;inter[c]=oldI;
  }
 }
 rec(0,0);
 ledger.push({mask:m,B,relativeMinimal:stats.relativeMinimal-before,alternating:stats.alternating-alt,gap:stats.gap-gap});
}
assert.equal(stats.surviving,0);assert.equal(stats.relativeMinimal,stats.alternating+stats.gap);
console.log(JSON.stringify({stats,ledger}));
