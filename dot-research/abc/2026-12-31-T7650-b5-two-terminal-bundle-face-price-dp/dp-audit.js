'use strict';
const ck=x=>{if(!x)throw Error('assert')};
const INF=1e12;
let seed=0x243f6a88;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
function prep(r,edges,b){
 let G=Array.from({length:r},()=>[]),E=new Set;
 function key(i,j){return i<j?i*r+j:j*r+i}
 for(let [i,j]of edges){ck(i!==j&&!E.has(key(i,j)));E.add(key(i,j));G[i].push(j);G[j].push(i)}
 let S=b.map((k,i)=>{let l=[];for(let flip=0;flip<2;flip++)for(let c=0;c<3**k;c++){
  let left=0,right=0;for(let j=0;j<k;j++){let v=Math.floor(c/3**j)%3;if(v!==1)left|=1<<j;if(v!==0)right|=1<<j}
  ck((left|right)===(1<<k)-1);l.push({flip,left,right})}return l});
 let left=S.map((A,i)=>A.map((x)=>rnd(7)+(rnd(19)===0?INF:0))),right=S.map((A,i)=>A.map((x)=>rnd(7)+(rnd(23)===0?INF:0)));
 let tab=new Map;for(let [i,j]of edges)for(let [u,v]of [[i,j],[j,i]]){
    let table=S[u].map((_,a)=>S[v].map((_,b)=>rnd(15)+(rnd(11)===0?INF:0)));
    tab.set(u*r+v,table);
 }
 const price=(i,a,j,b)=>E.has(key(i,j))?tab.get(i*r+j)[a][b]:Math.min(INF,right[i][a]+left[j][b]);
 return {r,G,S,E,key,left,right,price};
}
function dp(P){
 let {r,G,S,left,right,price}=P;if(G.some(x=>x.length>2))return null;let seen=new Set(),comps=[];
 for(let i=0;i<r;i++)if(!seen.has(i)){let todo=[i],L=[];seen.add(i);for(let k=0;k<todo.length;k++){let v=todo[k];L.push(v);for(let w of G[v])if(!seen.has(w)){seen.add(w);todo.push(w)}}
  let cycle=L.every(v=>G[v].length===2);if(cycle&&L.length!==r)return null;let first=cycle?L[0]:L.find(v=>G[v].length<2);let order=[],prev=-1,v=first;
  do{order.push(v);let w=G[v].find(x=>x!==prev);prev=v;v=w}while(v!==undefined&&v!==first);
  ck(order.length===L.length);comps.push({order,cycle});
 }
 function solve(order,cyc){
    let a0=order[0],end=order[order.length-1],best=null;
    for(let init of (cyc?S[a0].map((_,i)=>i):[-1])){
      let vals=S[a0].map((_,i)=>cyc?i===init?0:INF:left[a0][i]),ptr=[];
      for(let k=1;k<order.length;k++){let u=order[k-1],v=order[k],p=[],n=[];
       for(let j=0;j<S[v].length;j++){let m=INF,ix=-1;for(let i=0;i<S[u].length;i++){let q=vals[i]+price(u,i,v,j);if(q<m){m=q;ix=i}}n.push(m);p.push(ix)}vals=n;ptr.push(p)}
      let val=INF,ix=-1;for(let b=0;b<vals.length;b++){let q=vals[b]+(cyc?price(end,b,a0,init):right[end][b]);if(q<val){val=q;ix=b}}
      if(ix<0)continue;let states=[ix];for(let z=ptr.length-1;z>=0;z--){ix=ptr[z][ix];ck(ix>=0);states.push(ix)}states.reverse();
      if(!best||val<best.val)best={val,order,states};
    }
    return best;
 }
 let order=[],states=[],val=0;
 for(let c of comps){let A=solve(c.order,c.cycle),B=solve([...c.order].reverse(),c.cycle),best=!A?B:!B?A:A.val<=B.val?A:B;if(!best)return null;order.push(...best.order);states.push(...best.states);val+=best.val}
 if(val>=INF)return null;
 let check=0;for(let i=0;i<r;i++){let j=(i+1)%r;check+=price(order[i],states[i],order[j],states[j])}ck(check===val);return {val,order,states};
}
function brute(P){
 let {r,G,S,E,key,price}=P,best=INF;
 function orderRec(L,remaining){
  if(remaining.length){for(let v of remaining)orderRec([...L,v],remaining.filter(w=>w!==v));return}
  let covered=new Set(L.map((v,i)=>key(v,L[(i+1)%r])));if([...E].some(e=>!covered.has(e)))return;
  function statesRec(st,val){let k=st.length;if(k===r){best=Math.min(best,val+price(L[r-1],st[r-1],L[0],st[0]));return}
    for(let a=0;a<S[L[k]].length;a++){let v=val+(k?price(L[k-1],st[k-1],L[k],a):0);if(v<best)statesRec([...st,a],v)}}
  statesRec([],0);
 }
 orderRec([0],Array.from({length:r-1},(_,i)=>i+1));return best>=INF?null:best;
}
let stats={stocks:0,finite:0,infeasible:0,stateSum:0,large:0,largeMaxStates:0,checks:0};
for(let r=3;r<=6;r++)for(let rep=0;rep<80;rep++){
 let edges=[],b=Array.from({length:r},()=>rnd(r===6?1:2)),perm=Array.from({length:r},(_,i)=>i);
 for(let j=r-1;j>0;j--){let i=rnd(j+1),x=perm[i];perm[i]=perm[j];perm[j]=x}
 if(rep%5===0){for(let i=0;i<r;i++)edges.push([perm[i],perm[(i+1)%r]])}
 else if(rep%5===1||rep%5===2){for(let i=1;i<r;i++)if(rnd(3))edges.push([perm[i-1],perm[i]])}
 else if(rep%5===3){for(let i=0;i<r;i++)for(let j=i+1;j<r;j++)if(rnd(4)===0)edges.push([i,j])}
 let P=prep(r,edges,b),x=dp(P),y=brute(P);ck((x?x.val:null)===y);
 stats.stocks++;stats[x?'finite':'infeasible']++;stats.stateSum+=P.S.reduce((s,x)=>s+x.length,0);stats.checks+=P.S.reduce((s,x)=>s+x.length,0);
}
for(let r of [8,16,32,64,128])for(let k=0;k<6;k++){
 let b=Array.from({length:r},()=>rnd(4)),edges=[];for(let i=1;i<r;i++)if(k===0||rnd(4))edges.push([i-1,i]);
 if(k===0)edges.push([r-1,0]);let P=prep(r,edges,b),x=dp(P);stats.large++;stats.largeMaxStates=Math.max(stats.largeMaxStates,...P.S.map(x=>x.length));if(x){let E=new Set(x.order.map((v,i)=>P.key(v,x.order[(i+1)%r])));ck([...P.E].every(e=>E.has(e)));stats.checks++}
}
console.log(JSON.stringify(stats));