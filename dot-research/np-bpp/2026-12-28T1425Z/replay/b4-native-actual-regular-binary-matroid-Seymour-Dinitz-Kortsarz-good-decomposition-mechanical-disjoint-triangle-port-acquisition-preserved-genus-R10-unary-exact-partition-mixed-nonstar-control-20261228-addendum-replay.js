"use strict";
function pc(x){let p=0;for(;x;x&=x-1)p++;return p}
function cycle(E,x){let b=0;E.forEach(([u,v],j)=>{if(x>>j&1)b^=(1<<u)^(1<<v)});return !b}
function cut(E,a){let z=0;E.forEach(([u,v],j)=>{if(((a>>u)^(a>>v))&1)z|=1<<j});return z}
function complete(n,s=0){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i+s,j+s]);return E}
let T1=[[0,1],[0,2],[1,2]],E1=[...T1,...complete(5).filter(([u,v])=>!(u<3&&v<3))];
let T2=[[0,4],[1,5],[2,6]],E2=[...T2,...complete(4),...complete(4,4)];
let K1=Array.from({length:1<<E1.length},(_,m)=>m).filter(m=>cycle(E1,m)),K2=[...new Set(Array.from({length:256},(_,a)=>cut(E2,a)))];
function w(m,n,offset){let p=1n;for(let j=0;j<n;j++){let i=j+offset;p*=BigInt((m>>j&1)?1+(2*i)%5:1+i%3)}return p}
function msg(K,n,off){let m=Array(8).fill(0n);for(let z of K)m[z&7]+=w(z>>3,n,off);return m}
let M1=msg(K1,E1.length-3,0),M2=msg(K2,E2.length-3,E1.length-3),Z=M1.reduce((a,x,j)=>a+x*M2[j],0n);
if(M1.some((x,j)=>x!==M1[j^7])||M2.some((x,j)=>x!==M2[j^7]))throw Error("support111");
let fibers=new Map();for(let a of K1)for(let b of K2)if((a&7)===(b&7)){let x=(a>>3)+((b>>3)<<(E1.length-3));fibers.set(x,(fibers.get(x)||0)+1)}
if(fibers.size!==512||[...fibers.values()].some(n=>n!==2))throw Error("fibers");
let ext=0n;for(let x of fibers.keys())ext+=w(x,E1.length+E2.length-6,0);if(Z!==2n*ext)throw Error("partition");
let shortened1=K1.filter(x=>x<8),shortened2=K2.filter(x=>x<8);
let result={graphicVertices:5,graphicEdges:E1.length,cographicGraphVertices:8,cographicGraphEdges:E2.length,cycleWords:K1.length,cutWords:K2.length,shortened1,shortened2,portIsNonstar:T2.every(e=>!T2.every(f=>f.includes(e[0]))&&!T2.every(f=>f.includes(e[1]))),actualExteriorCoordinates:E1.length+E2.length-6,projectedWords:fibers.size,multiplicity:2,leftMessage:M1.map(String),rightMessage:M2.map(String),tuplePartition:String(Z),projectedPartition:String(ext)};
JSON.stringify(result,null,2)