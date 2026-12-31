function* comb(A,k,start=0,I=[]){if(!k){yield I;return}for(let i=start;i<=A.length-k;i++)yield* comb(A,k-1,i+1,[...I,A[i]])}
function lines(n){let L=[];function rec(w,has){if(w.length===n){if(!has)return;L.push([0,1,2,3].map(t=>w.reduce((s,x)=>s*4+(x===4?t:x),0)));return}for(let t=0;t<=4;t++)rec([...w,t],has||t===4)}rec([],false);return L}
function produce(n,maxk=n){let L=lines(n),words=Array.from({length:4**n},(_,i)=>Array.from({length:n},(_,j)=>(i>>(2*(n-1-j)))&3)),keys=new Map,clauses=new Map,cache=new Map,raw=0,taut=0,ignored=0,ids=[];
 function chi(q){let key0=q.join(",");if(cache.has(key0))return cache.get(key0);let C=[],seen=new Set;for(let j=0;j<n;j++){let a=q.map(i=>words[i][j]);if(a.every(x=>x===a[0]))continue;let p=a.reduce((s,x)=>4*s+x,0);if(!seen.has(p)){seen.add(p);C.push(p)}}if(C.length>maxk){cache.set(key0,-1);return -1}let k=C.join(",");if(!keys.has(k)){keys.set(k,keys.size+1);ids.push(k)}let z=keys.get(k);cache.set(key0,z);return z}
 let line=chi(L[0]),nraw=0;
 for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){let A=L[i],B=L[j],U=[...new Set([...A,...B])].sort((a,b)=>a-b);
  for(let Q of comb(U,5)){let vars=Q.map((_,k)=>chi(Q.filter((_,j)=>j!==k)));if(vars.some(x=>x<0)){ignored++;continue}let shared=Q.find(q=>A.includes(q)&&B.includes(q));
   for(let sp of shared===undefined?[1]:[1,-1]){let sig=Q.map((q,k)=>(A.includes(q)&&B.includes(q)?sp:A.includes(q)?1:-1)*(k%2?-1:1));for(let flip of [1,-1]){raw++;let c=[],bad=false;for(let k=0;k<5;k++){let z=-flip*sig[k]*vars[k];if(c.includes(-z)){bad=true;break}if(!c.includes(z))c.push(z)}if(bad){taut++;continue}c.sort((a,b)=>Math.abs(a)-Math.abs(b)||a-b);let key=c.join(",");if(!clauses.has(key))clauses.set(key,{c,i,j,Q,sp,flip})}}
  }
 }
 let C=[...clauses.values()],hist={};for(let {c} of C)hist[c.length]=(hist[c.length]||0)+1;
 let val=new Int8Array(keys.size+1),assigned=[];val[line]=1;assigned.push(line);let conflict=null,rounds=0;
 while(!conflict){rounds++;let change=false;for(let q of C){let sat=false,u=[];for(let v of q.c){let w=val[Math.abs(v)];if(w===0)u.push(v);else if(w===(v>0?1:-1)){sat=true;break}}if(sat)continue;if(!u.length){conflict=q;break}if(u.length===1){let v=u[0];val[Math.abs(v)]=v>0?1:-1;assigned.push(v);change=true}}if(!change)break}
 let rem={};if(!conflict)for(let q of C){if(q.c.some(v=>val[Math.abs(v)]===(v>0?1:-1)))continue;let n=q.c.filter(v=>!val[Math.abs(v)]).length;rem[n]=(rem[n]||0)+1}
 return {n,maxk,lines:L.length,keys:keys.size,cache:cache.size,raw,taut,ignored,clauses:C.length,hist,line,assigned:assigned.length,rounds,conflict,remaining:rem,ids,values:[...val],C}
}
for(let [n,k] of [[2,2],[3,2],[3,3],[4,2]]){let z=produce(n,k);globalThis.out({n,k,...z,ids:undefined,values:undefined,C:undefined});if(n===3&&k===2)globalThis.ctrl(z)}
