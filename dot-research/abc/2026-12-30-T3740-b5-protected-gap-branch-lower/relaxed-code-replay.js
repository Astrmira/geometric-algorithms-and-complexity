'use strict';const assert=require('assert/strict'),K=(a,b)=>a<b?a+','+b:b+','+a,pc=x=>{let c=0;for(;x;x&=x-1)c++;return c;};
function run(k,x){let t=k-3,y=k-1-x,W=[0,...Array.from({length:x},(_,i)=>1+i),0,...Array.from({length:y},(_,i)=>1+x+i)],n=W.length,mid=x+1,D=new Set;for(let a=mid;a<n-1;a++)D.add(K(a,a+1));D.add(K(n-1,0));
 let F=W.map((c,a)=>Array.from(new Set(W.filter((d,b)=>d!==c&&!D.has(K(a,b))))));let row=Array(k).fill(0),col=Array(t),T={k,x,y,columns:0,allowedWitness:0,options:0,nodes:0,crossReject:0,leaves:0,first:null};
 let forbid=Array.from({length:k},()=>new Set);for(let a=0;a<n;a++)for(let c of F[a])forbid[W[a]].add(c);
 function test(){T.columns++;for(let i=0;i<k;i++)for(let j of forbid[i])if(row[i]===row[j])return;T.allowedWitness++;let O=W.map((c,a)=>{let L=[];for(let m=1;m<1<<t;m++){if(!F[a].every(d=>((row[c]^row[d])&m)!==0))continue;let minimal=true;for(let j=0;j<t;j++)if(m>>j&1){let mm=m^(1<<j);if(F[a].every(d=>((row[c]^row[d])&mm)!==0))minimal=false;}if(minimal)L.push(m);}assert(L.length>0);return L;});T.options+=O.reduce((s,L)=>s+L.length,0);
 let order=Array.from({length:n},(_,i)=>i).sort((a,b)=>O[a].length-O[b].length),C=Array(n).fill(0);function dfs(h){T.nodes++;if(h===n){T.leaves++;if(!T.first)T.first={row:row.slice(),C:C.slice()};return;}let v=order[h];for(let m of O[v]){C[v]=m;let good=true;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++)if(a===v||b===v||c===v||d===v){let X=C[a]&C[c],Y=C[b]&C[d],U=X|Y;if(X&&Y&&(U&(U-1))!==0){good=false;break;}}if(good)dfs(h+1);else T.crossReject++;C[v]=0;}}
 dfs(0);
 }
 function gen(i,a){if(i===t){test();return;}for(let j=a;j<1<<(k-1);j++){col[i]=j;for(let r=1;r<k;r++)row[r]=(row[r]&~(1<<i))|((j>>(r-1)&1)<<i);gen(i+1,j);}}
 gen(0,0);return T;}
for(let k=4;k<=7;k++)for(let x=1;x<=k-2;x++)console.log(JSON.stringify(run(k,x)));