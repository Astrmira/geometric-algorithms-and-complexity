'use strict';const ck=b=>{if(!b)throw Error('assert')};
function audit(rows){
 let T=[];
 for(let a of [-1,0,1])for(let b of [-1,0,1]){
  let rr=rows.filter(z=>(a<0||a===(z&1))&&(b<0||b===(z>>1)));if(!rr.length||T.some(x=>x.rows.join()===rr.join()))continue;
  let fa=rr.every(z=>(z&1)===(rr[0]&1)),fb=rr.every(z=>(z>>1)===(rr[0]>>1)),mn=[fa,fb];
  if(rows.length===3&&fa&&fb){if(rr[0]===1)mn[1]=false;if(rr[0]===2)mn[0]=false}
  T.push({rows:rr,mn});
 }
 const pop=x=>{let y=0;while(x){x&=x-1;y++}return y};
 function sub(G){let ALL=(1<<G.length)-1;
   function rec(S,P){if(P.length===5)return P;if(pop(S)<5-P.length)return null;
    while(S){let b=S&-S,i=31-Math.clz32(b);S^=b;let r=rec(S&G[i],[...P,i]);if(r)return r}return null}
   let cl=rec(ALL,[]);if(cl)return {kind:5,L:cl};
   for(let i=0;i<G.length;i++)for(let j=i+1;j<G.length;j++)for(let k=j+1;k<G.length;k++){
     let S=G[i]&G[j]&G[k];if(pop(S)>=3){let A=[];for(let a=0;A.length<3;a++)if(S>>a&1)A.push(a);return {kind:33,L:[i,j,k,...A]}}}
   return null;
 }
 function verify(G,B,kind){let set=new Set,n=G.length;for(let C of B){ck(C.length);for(let v of C){ck(v>=0&&v<n&&!set.has(v));set.add(v)}
    let S=new Set([C[0]]);while(true){let size=S.size;for(let v of C)if([...S].some(w=>(G[v]>>w)&1))S.add(v);if(S.size===size)break}ck(S.size===C.length)}
   for(let i=0;i<B.length;i++)for(let j=0;j<i;j++)if(kind===5||i>=3&&j<3)ck(B[i].some(u=>B[j].some(v=>G[u]>>v&1)));
 }
 function graph(p){
   let n=p.length+2,g=Array(n).fill(0);
   function edge(i,j){g[i]|=1<<j;g[j]|=1<<i}
   for(let i=0;i<p.length;i++){let a=T[p[i]];for(let d=0;d<2;d++)if(a.mn[d])edge(i,n-2+d);for(let j=0;j<i;j++)if(a.rows.some(z=>T[p[j]].rows.includes(z)))edge(i,j)}
   if(rows.length===3)edge(n-2,n-1);return g;
 }
 function contract(g,i,j){
  let L=Array.from({length:g.length},(_,v)=>[v]).filter(v=>v[0]!==j);L[i].push(j);let h=Array(L.length).fill(0);
  for(let a=0;a<h.length;a++)for(let b=0;b<a;b++)if(L[a].some(u=>L[b].some(v=>g[u]>>v&1))){h[a]|=1<<b;h[b]|=1<<a}
  return {L,h};
 }
 let z={types:T.length,hist:0,rowK5:0,subK5:0,subK33:0,contract1:0,minorBranchSets:0,minorEdges:0,nontrivialContractions:0};
 function attest(g,B,kind){verify(g,B,kind);z.minorBranchSets+=B.length;z.minorEdges+=kind===5?10:9;z.nontrivialContractions+=B.filter(x=>x.length>1).length}
 function check(c){
  z.hist++;let p=c.flatMap((n,i)=>Array(n).fill(i)),g=graph(p);
  for(let v of rows){let L=p.flatMap((i,j)=>T[i].rows.includes(v)?[j]:[]);if(L.length>=5){z.rowK5++;attest(g,L.slice(0,5).map(a=>[a]),5);return}}
  let w=sub(g);if(w){z[w.kind===5?'subK5':'subK33']++;attest(g,w.L.map(a=>[a]),w.kind);return}
  for(let i=0;i<g.length;i++)for(let j=i+1;j<g.length;j++)if(g[i]>>j&1){let {L,h}=contract(g,i,j);let x=sub(h);if(x){z.contract1++;attest(g,x.L.map(v=>L[v]),x.kind);return}}
  throw Error('surviving stock: '+JSON.stringify(c));
 }
 function gen(c,left){if(c.length===T.length-1){check([...c,left]);return}for(let i=0;i<=left;i++)gen([...c,i],left-i)}gen([],10);
 ck(z.hist===z.rowK5+z.subK5+z.subK33+z.contract1);
 return z;
}
console.log(JSON.stringify({three:audit([0,1,2]),four:audit([0,1,2,3])}));