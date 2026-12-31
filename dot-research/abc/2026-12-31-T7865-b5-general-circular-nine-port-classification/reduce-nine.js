const fs=require('fs');const oldCan=JSON.parse(fs.readFileSync(process.argv[2],'utf8')).C,can=JSON.parse(fs.readFileSync(process.argv[3],'utf8')).C;const notify=v=>console.error(JSON.stringify(v));
'use strict';const ck=b=>{if(!b)throw Error('assert')};
function edges(n){let A=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)A.push([i,j]);return A}
let E=edges(9),F=edges(8),I=new Map(F.map((e,i)=>[e.join(','),i])),b8=(a,b)=>1<<I.get([Math.min(a,b),Math.max(a,b)].join(','));
const ALL=511,lo=(1<<18)-1,K=1<<18;
function tables(map){let L=new Uint32Array(1<<14),R=new Uint32Array(1<<14);for(let i=1;i<1<<14;i++){let b=i&-i,j=31-Math.clz32(b);L[i]=L[i^b]+map[j];R[i]=R[i^b]+map[j+14]}return [L,R]}
let perms=[];for(let s of [1,-1])for(let off=0;off<8;off++)perms.push(tables(F.map(([a,b])=>b8((s*a+off+8)%8,(s*b+off+8)%8))));let table=new Uint32Array(1<<23),count=0;
for(let x of oldCan){let S=new Set(perms.map(T=>T[0][x&16383]+T[1][x>>>14]));for(let y of S){ck(!(table[y>>>5]>>>(y&31)&1));table[y>>>5]|=1<<(y&31);count++}}
ck(count===1545936);
let ints=[];for(let l=2;l<=7;l++)for(let a=0;a<9;a++){let M=0;for(let i=0;i<l;i++)M|=1<<((a+i)%9);ints.push(M)}
let seps=[];for(let a=0;a<9;a++)for(let b=a+2;b<9;b++){if(a===0&&b===8)continue;let L=((1<<b)-1)^((1<<(a+1))-1),R=ALL^(L|(1<<a)|(1<<b));seps.push({a,b,L,R})}
function pop(x){let n=0;while(x){x&=x-1;n++}return n}
function list(x){let A=[];while(x){let b=x&-x;A.push(31-Math.clz32(b));x^=b}return A}
function checkChildren(adj,V){for(let U of V){let A=list(U);ck(A.length<=8&&A.length>0);let m=0;for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)if(adj[A[i]]>>A[j]&1)m|=b8(i,j);ck(table[m>>>5]>>>(m&31)&1)}}
function reduce(adj){
 for(let a=0;a<9;a++){let d=pop(adj[a]);if(!d){checkChildren(adj,[ALL^(1<<a)]);return 'isolate'}
  if(d===1){let b=31-Math.clz32(adj[a]);if(Math.abs(a-b)===1||Math.abs(a-b)===8){checkChildren(adj,[ALL^(1<<a)]);return 'leaf'}
    let p=Math.min(a,b),q=Math.max(a,b),L=((1<<q)-1)^((1<<(p+1))-1),R=ALL^(L|(1<<a)|(1<<b));ck(list(L).every(x=>!(adj[x]&R)));checkChildren(adj,[L|(1<<b),R|(1<<b)]);return 'leafSplit'}}
 for(let M of ints){
   let Z=ALL^M,common=-1,ok=true;for(let t of list(M)){let a=adj[t]&Z;if(common<0)common=a;else if(common!==a){ok=false;break}}
   if(ok){if(common){let u=common&-common,v=M&-M;checkChildren(adj,[Z|v,M|u])}else checkChildren(adj,[Z,M]);return 'module'}
 }
 for(let s of seps)if(list(s.L).every(a=>!(adj[a]&s.R))){checkChildren(adj,[s.L|(1<<s.a)|(1<<s.b),s.R|(1<<s.a)|(1<<s.b)]);return 'separator'}
 return 'prime';
}
let stats={all:can.length,isolate:0,leaf:0,leafSplit:0,module:0,separator:0,prime:0,P:[]};
for(let k=0;k<can.length;k++){
 let x=can[k],adj=Array(9).fill(0),L=x&lo,R=(x/K)|0;
 for(let [z,off]of [[L,0],[R,18]])while(z){let b=z&-z,i=31-Math.clz32(b)+off;z^=b;let [a,c]=E[i];adj[a]|=1<<c;adj[c]|=1<<a}
 let r=reduce(adj);stats[r]++;if(r==='prime')stats.P.push(x);
 if((k&262143)===262143)notify({...stats,P:stats.P.length});
}
console.log(JSON.stringify(stats));