'use strict';
const A=(v,m)=>{if(!v)throw Error(m||'assert')};
const sg=x=>x>0n?1:x<0n?-1:0;
function join(P,Q){if(!P.length)return Q;if(!Q.length)return P;let span=(P.at(-1).p[1]>Q.at(-1).p[1]?P.at(-1).p[1]:Q.at(-1).p[1])+1n,rise=BigInt(P.length+Q.length+1)*span;return P.concat(Q.map(({p:[x,y],w})=>({p:[x+BigInt(P.length),y+rise],w}))); }
let memo=new Map;
function block(a,b){let k=a+','+b;if(memo.has(k))return memo.get(k);let P;if(!a||!b)P=[{p:[0n,0n],w:'R'.repeat(a)+'L'.repeat(b)}];else P=join(block(a-1,b).map(x=>({p:x.p,w:'R'+x.w})),block(a,b-1).map(x=>({p:x.p,w:'L'+x.w})));memo.set(k,P);return P;}
function XES(K){let P=[];for(let i=0;i<K;i++)P=join(P,block(i,K-1-i));return P;}
function choose(n,k){if(k<0||k>n)return 0;let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return r;}
function half(x,y){return y>0n||y===0n&&x>=0n?0:1;}
let stats={comparisons:0,pointChecks:0,retainedChecks:0,profileControls:[]};
function local(P){let m=[];for(let i=0;i<P.length;i++){let E=[];for(let j=0;j<P.length;j++)if(i!==j){let x=P[j].p[0]-P[i].p[0],y=P[j].p[1]-P[i].p[1];E.push([y,-x,1],[-y,x,0]);}E.sort((a,b)=>{stats.comparisons++;let d=half(a[0],a[1])-half(b[0],b[1]);if(d)return d;let c=a[0]*b[1]-a[1]*b[0];A(c!==0n);return c>0n?-1:1});for(let j=1;j<E.length;j++){let a=E[j-1],b=E[j];if(half(a[0],a[1])===half(b[0],b[1]))A(a[0]*b[1]!==a[1]*b[0]);}m.push(E.filter((a,j)=>a[2]&&!E[(j+1)%E.length][2]).length);}
return m;}
function Kcalc(P){let n=P.length,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let a=P[i].p,b=P[j].p;E.push([i,j,b[0]-a[0],b[1]-a[1]]);}E.sort((a,b)=>sg(a[3]*b[2]-b[3]*a[2]));function paths(E){let M=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:-99999));for(let [i,j] of E)for(let a=0;a<=i;a++)M[a][j]=Math.max(M[a][j],M[a][i]+1);return M;}let U=paths(E),C=paths(E.reverse()),K=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)K=Math.max(K,U[i][j]+C[i][j]);return K;}
for(let K=2;K<=9;K++){let P=XES(K),m=local(P),count={};A(P.length===2**(K-1)&&new Set(P.map(p=>p.w)).size===P.length);for(let i=0;i<P.length;i++){let w='L'+P[i].w+'R';let t=[...w].filter((a,j)=>j&&a!==w[j-1]).length;A(m[i]===t&&t%2===1);count[t]=(count[t]||0)+1;stats.pointChecks++;}for(let j=1;j<=K;j+=2)A(count[j]===choose(K,j));A(Kcalc(P)===K);
let cutoff=[];for(let r=1;r<=K;r+=2){let Q=P.filter((x,i)=>m[i]<=r),counts=local(Q);A(Q.length===Object.entries(count).filter(([j,v])=>+j<=r).reduce((s,[j,v])=>s+v,0));A(counts.every(t=>t<=r)&&counts.filter(t=>t===1).length===K);if(r<=3||K<=6)A(Kcalc(Q)===K);stats.retainedChecks+=Q.length;cutoff.push([r,Q.length]);}
stats.profileControls.push({K,n:P.length,count,cutoff});}
console.log(JSON.stringify(stats,null,2));