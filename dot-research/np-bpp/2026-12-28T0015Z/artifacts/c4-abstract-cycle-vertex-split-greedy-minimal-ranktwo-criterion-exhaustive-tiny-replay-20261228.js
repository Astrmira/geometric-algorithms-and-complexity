// Pure finite binary graph/partition replay; no raw stock.
// Node.js, no dependencies. Enumerates actual halfedge groups and successful safe splits.
// Expected rank2 matches 9064 with zero differences; greedy examples min/max 1/2,5/6.
"use strict";
function span(rows) {
  let s=[0]; for(const r of rows) if(!s.includes(r)) s=s.concat(s.map(x=>x^r));
  return s.sort((a,b)=>a-b);
}
function pop(x){let q=0;for(;x;x&=x-1)q++;return q;}
function row(mask,m){let r=0;for(let i=0;i<2*m;i++)if((mask>>i)&1)r^=1<<(i>>1);return r;}
function groups(E,n){
  const g=Array(n).fill(0);
  for(let i=0;i<E.length;i++){g[E[i][0]]|=1<<(2*i);g[E[i][1]]|=1<<(2*i+1);}
  return g.filter(x=>x).sort((a,b)=>a-b);
}
function superSpaces(W,m){
  const all=[W],seen=new Set([W.join()]);
  for(let i=0;i<all.length;i++){
    const R=all[i];
    for(let x=1;x<(1<<m);x++)if(!R.includes(x)){
      const T=R.concat(R.map(y=>y^x)).sort((a,b)=>a-b),key=T.join();
      if(!seen.has(key)){seen.add(key);all.push(T);}
    }
  }
  return all;
}
function nextPartitions(G,W,Rset,m){
  const out=[];
  for(let j=0;j<G.length;j++){
    const A=G[j],lb=A&-A;
    for(let s=(A-1)&A;s;s=(s-1)&A){
      if(!(s&lb))continue; // one side per unordered division
      const v=row(s,m);
      if(!Rset.has(v)||W.has(v))continue;
      out.push(G.filter((_,i)=>i!==j).concat([s,A^s]).sort((a,b)=>a-b));
    }
  }
  return out;
}
function greedy(g,R,m,early=false){
  const q=[g],seen=new Set([g.join()]),Rset=new Set(R);
  let min=Infinity,max=-1,term=0,bad=null,good=null;
  for(let k=0;k<q.length;k++){
    const G=q[k],W=new Set(span(G.map(x=>row(x,m))));
    if(early&&W.size===R.length)return true;
    const succ=nextPartitions(G,W,Rset,m);
    if(!succ.length){
      term++;const rr=Math.log2(W.size);
      if(rr<min){min=rr;bad=G}
      if(rr>max){max=rr;good=G}
    }
    for(const P of succ){const key=P.join();if(!seen.has(key)){seen.add(key);q.push(P)}}
  }
  if(early)return max===Math.log2(R.length);
  return {min,max,term,states:q.length,bad,good};
}
function connected(E,n){
  const seen=new Set([0]);let changed=true;
  while(changed){changed=false;for(const [a,b] of E){
    if(seen.has(a)&&!seen.has(b)){seen.add(b);changed=true}
    if(seen.has(b)&&!seen.has(a)){seen.add(a);changed=true}
  }}
  return seen.size===n;
}
function* combinations(L,k,j=0,p=[]){
  if(p.length===k){yield p.slice();return;}
  for(let i=j;i<=L.length-(k-p.length);i++){p.push(L[i]);yield*combinations(L,k,i+1,p);p.pop();}
}
function* multicomb(L,k,j=0,p=[]){
  if(p.length===k){yield p.slice();return;}
  for(let i=j;i<L.length;i++){p.push(L[i]);yield*multicomb(L,k,i,p);p.pop();}
}
function endpointPairs(n,multi){
  const L=[];for(let a=0;a<n;a++)for(let b=multi?a:a+1;b<n;b++)L.push([a,b]);return L;
}
const greedyTally=[];
for(let m=1;m<=6;m++){
  let graphs=0,ref=0,states=0,term=0,fail=0;
  for(let n=2;n<=m+1;n++)for(const E of combinations(endpointPairs(n,false),m)){
    if(!connected(E,n))continue;graphs++;
    const g=groups(E,n),W=span(g.map(x=>row(x,m)));
    if(m-Math.log2(W.length)<2)continue;
    for(const R of superSpaces(W,m)){
      if(Math.log2(R.length/W.length)<2)continue;
      ref++;const z=greedy(g,R,m);
      states+=z.states;term+=z.term;if(z.min<z.max)fail++;
    }
  }
  greedyTally.push({m,graphs,ref,states,term,fail});
}
const Rloop=span([1,6]);
const testloop=greedy(groups([[0,0],[0,0],[0,0]],1),Rloop,3);
const E7=[[0,1],[1,2],[2,0],[0,3],[3,4],[4,0],[1,3]];
const R7=Array.from({length:128},(_,i)=>i).filter(x=>!(pop(x&63)&1));
const test7=greedy(groups(E7,5),R7,7);
function colorInfo(E,label,n){
  const Es=E.filter((e,i)=>label(i)),V=new Set(Es.flat()),deg=Array(n).fill(0);
  for(const [a,b] of Es){deg[a]++;deg[b]++;}
  let c=0,left=new Set(V);
  while(left.size){
    c++;const S=new Set([left.values().next().value]);let change=true;
    while(change){change=false;for(const [a,b] of Es){
      if(S.has(a)&&!S.has(b)){S.add(b);change=true}
      if(S.has(b)&&!S.has(a)){S.add(a);change=true}
    }}
    for(const x of S)left.delete(x);
  }
  return {c,V,deg};
}
function criterion(E,n,z,w){
  const cs=[1,2,3].map(C=>colorInfo(E,i=>(((z>>i)&1)+2*((w>>i)&1))===C,n));
  const non=cs.filter(x=>x.V.size);
  if(non.length===2)return non.every(x=>x.c===1);
  if(non.length!==3||cs.some(x=>x.c!==1))return false;
  const odd=cs[0].deg.filter(d=>d%2).length;
  if(odd===2)return true;
  if(odd!==0)return false;
  return [...cs[0].V].some(v=>cs[1].V.has(v)&&cs[2].V.has(v));
}
const rank2Tally=[],mismatch=[];
for(const mode of ["simple","multi"]){
  const limit=mode==="simple"?7:5;
  for(let m=1;m<=limit;m++){
    let graphs=0,cases=0,pass=0,fail=0;
    for(let n=mode==="simple"?2:1;n<=m-1;n++){
      const L=endpointPairs(n,mode==="multi");
      const gen=mode==="simple"?combinations(L,m):multicomb(L,m);
      for(const E of gen){
        if(!connected(E,n))continue;graphs++;
        const g=groups(E,n),W=g.map(x=>row(x,m)),K=[];
        for(let z=1;z<(1<<m);z++)if(W.every(b=>!(pop(z&b)&1)))K.push(z);
        const seen=new Set();
        for(let a=0;a<K.length;a++)for(let b=a+1;b<K.length;b++){
          const z=K[a],w=K[b],key=[z,w,z^w].sort((a,b)=>a-b).join();
          if(seen.has(key))continue;seen.add(key);cases++;
          const R=[];for(let x=0;x<(1<<m);x++)if(!(pop(x&z)&1)&&!(pop(x&w)&1))R.push(x);
          const actual=greedy(g,R,m,true),pred=criterion(E,n,z,w);
          if(actual!==pred){fail++;mismatch.push({mode,m,n,E,z,w,pred,actual});}else pass++;
        }
      }
    }
    rank2Tally.push({mode,m,graphs,cases,pass,fail});
  }
}
const result={greedyTally,testloop,E7,test7,rank2Tally,mismatch};
console.log(JSON.stringify(result,null,2));
if(greedyTally.some(d=>d.fail)||testloop.min!==1||testloop.max!==2||test7.min!==5||test7.max!==6||mismatch.length||rank2Tally.reduce((s,x)=>s+x.cases,0)!==9064)throw Error("unexpected exact combinatorial result");
