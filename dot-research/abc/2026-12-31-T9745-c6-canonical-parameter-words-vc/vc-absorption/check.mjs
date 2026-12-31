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
function absorb(z){
 let keys=new Map(z.ids.map((k,i)=>[k,i+1])),ids=[null,...z.ids],parent=[0,...z.ids.map((_,i)=>i+1)],par=[0,...z.ids.map(()=>0)],sizes=[0,...z.ids.map(()=>1)],relations=0,merged=0,contradiction=null;
 function get(k){if(!keys.has(k)){let i=ids.length;keys.set(k,i);ids.push(k);parent.push(i);par.push(0);sizes.push(1)}return keys.get(k)}
 function find(i){if(parent[i]===i)return [i,0];let [q,s]=find(parent[i]);par[i]^=s;parent[i]=q;return [q,par[i]]}
 function unite(i,j,p){relations++;let [a,s]=find(i),[b,t]=find(j);let x=s^t^p;if(a===b){if(x)contradiction={i,j,p};return}if(sizes[a]<sizes[b]){parent[a]=b;par[a]=x;sizes[b]+=sizes[a]}else {parent[b]=a;par[b]=x;sizes[a]+=sizes[b]}merged++}
 const decode=x=>[x>>6&3,x>>4&3,x>>2&3,x&3],encode=a=>a.reduce((s,x)=>4*s+x,0);
 for(let i=1;i<ids.length;i++){let C=ids[i].split(",").map(Number),cols=C.map(decode);
  for(let t=1;t<C.length;t++)for(let r=0;r<4;r++){let a=cols[t][r];for(let b=0;b<4;b++)if(a!==b){let ok=false;for(let c=0;c<4;c++){let f=[c,c,c,c],g=f.slice();f[r]=a;g[r]=b;if((a===c||C.slice(0,t).includes(encode(f)))&&(b===c||C.slice(0,t).includes(encode(g)))){ok=true;break}}if(!ok)continue;
    let D=cols.map(x=>x.slice());D[t][r]=b;let words=[0,1,2,3].map(r=>D.reduce((s,x)=>4*s+x[r],0));if(new Set(words).size<4)continue;let perm=[0,1,2,3].sort((r,s)=>words[r]-words[s]),p=0;for(let u=0;u<4;u++)for(let v=u+1;v<4;v++)p^=+(perm[u]>perm[v]);let E=[],seen=new Set;for(let x of D){let y=perm.map(r=>x[r]);if(y.every(a=>a===y[0]))continue;let k=encode(y);if(!seen.has(k)){seen.add(k);E.push(k)}}let j=get(E.join(","));unite(i,j,p)
  }}if(i>5000000)throw Error("too big")
 }
 let C=[],seen=new Set,hist={},taut=0;for(let q of z.C){let c=[],bad=false;for(let v of q.c){let [i,p]=find(Math.abs(v)),k=(v>0?1:-1)*(p?-1:1)*i;if(c.includes(-k)){bad=true;break}if(!c.includes(k))c.push(k)}if(bad){taut++;continue}c.sort((a,b)=>Math.abs(a)-Math.abs(b)||a-b);let k=c.join(",");if(!seen.has(k)){seen.add(k);hist[c.length]=(hist[c.length]||0)+1;C.push(c)}}
 let val=new Int8Array(ids.length),[l,pp]=find(z.line);val[l]=pp?-1:1;let assigned=1,rounds=0,con=null;
 while(!con){rounds++;let change=false;for(let q of C){let sat=false,u=[];for(let v of q){let w=val[Math.abs(v)];if(w===0)u.push(v);else if(w===(v>0?1:-1)){sat=true;break}}if(sat)continue;if(!u.length){con=q;break}if(u.length===1){let v=u[0];val[Math.abs(v)]=v>0?1:-1;assigned++;change=true}}if(!change)break}
 let rem={};if(!con)for(let q of C){if(q.some(v=>val[Math.abs(v)]===(v>0?1:-1)))continue;let k=q.filter(v=>!val[Math.abs(v)]).length;rem[k]=(rem[k]||0)+1}
 let summary={n:z.n,maxk:z.maxk,initial:z.keys,total:ids.length-1,relations,merged,classes:ids.length-1-merged,contradiction,taut,clauses:C.length,hist,assigned,rounds,con,remaining:rem};
 return {summary,C,ids,val:[...val],parent,par}
}
for(let [n,k] of [[2,2],[3,3]]){let z=produce(n,k),r=absorb(z);globalThis.out(r.summary);globalThis.ctrl(r)}
