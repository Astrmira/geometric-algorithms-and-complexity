'use strict';const ck=(b,s)=>{if(!b)throw Error(s||'assert')};
function make(l,m,r){
 let A=Array.from({length:l+m+r},(_,i)=>'a'+i),L=A.slice(0,l),M=A.slice(l,l+m),R=A.slice(l+m),B1='b1',B2='b2';let B=[];if(l+m)B.push(B1);if(r+m)B.push(B2);let order=A.concat(B.slice().reverse());
 let P=[],C=[],adj=new Map,comp=new Map;
 function e(a,b){if(!adj.has(a))adj.set(a,[]);if(!adj.has(b))adj.set(b,[]);ck(!adj.get(a).includes(b));adj.get(a).push(b);adj.get(b).push(a)}
 function pair(p,q){P.push([p,q]);comp.set(p,q);comp.set(q,p);e(p,q)}
 for(let a of order){comp.set(a,'bar_'+a);comp.set('bar_'+a,a)}
 function c(p,q){C.push([p,q]);e(p,q)}
 function star(p,q,S,T){pair(p,q);for(let a of S)c(a,q);for(let b of T)c(p,b)}
 if(!A.length)return {l,m,r,t:0,R:0,darts:0};
 if(!l&&!r)star('x','X',M,[B1,B2]);
 else if(!m){
  if(l)star('x','X',L,[B1]);if(r)star('y','Y',R,[B2]);
 }else if(!r){
  star('x','X',L,[B1]);star('y','Y',M,[B2]);c('y','X');
 }else if(!l){
  star('x','X',R,[B2]);star('y','Y',M,[B1]);c('y','X');
 }else{
  star('x','X',L,[B1]);star('y','Y',R,[B2]);
  if(m===1){c(M[0],'X');c(M[0],'Y')}
  else {pair('z','Z');for(let a of M)c(a,'Z');c('z','X');c('z','Y')}
 }
 let t=P.length,formula=( +(l>0)+ +(m>0)+ +(r>0)===1?1:l&&r&&m>=2?3:2);ck(t===formula);
 // Verify signed directed routes, including complements and all no-transit old sinks.
 let Out=new Map;function arc(a,b){let q=Out.get(a)||[];q.push(b);Out.set(a,q)}
 for(let [a,b]of C){arc(a,comp.get(b));arc(b,comp.get(a))}
 let Rn=0;
 for(let a of order){let S=new Set([a]),Q=[a];for(let i=0;i<Q.length;i++)for(let b of Out.get(Q[i])||[])if(!S.has(b)){S.add(b);Q.push(b)}
   for(let b of order){let expect=(L.includes(a)||M.includes(a))&&b===B1||(R.includes(a)||M.includes(a))&&b===B2||(L.includes(b)||M.includes(b))&&a===B1||(R.includes(b)||M.includes(b))&&a===B2;
   ck(S.has(comp.get(b))===Boolean(expect));Rn+=+expect}
 }
 // Rotation construction: each connected component is a physical tree. Its old labels form a cyclic
 // interval (unless there is just one component). Root at first desired label, order child subtrees by minimum marked ordinal.
 let seen=new Set,rot=new Map,V=new Map;for(let v of adj.keys())if(!seen.has(v)){let Q=[v];seen.add(v);for(let i=0;i<Q.length;i++)for(let w of adj.get(Q[i]))if(!seen.has(w)){seen.add(w);Q.push(w)};let old=order.filter(x=>Q.includes(x)),start=order.find(x=>Q.includes(x)&&!Q.includes(order[(order.indexOf(x)+order.length-1)%order.length]))||old[0],rank=new Map;
  let perm=[];for(let j=0;j<order.length;j++){let x=order[(order.indexOf(start)+j)%order.length];if(Q.includes(x))perm.push(x)}
  perm.forEach((x,i)=>rank.set(x,i));let seq=[];
  function build(v,p){
    let ch=adj.get(v).filter(w=>w!==p).map(w=>({w,min:build(w,v)}));
    ch.sort((a,b)=>a.min-b.min);rot.set(v,p===null?ch.map(x=>x.w):[p,...ch.map(x=>x.w)]);
    return Math.min(rank.has(v)?rank.get(v):1e9,...ch.map(x=>x.min));
  }
  build(start,null);
  let darts=new Set,face=[],p=start,q=rot.get(p)[0],f0=p+'>'+q;do{let k=p+'>'+q;ck(!darts.has(k));darts.add(k);face.push(p);let L=rot.get(q),z=L[(L.indexOf(p)+1)%L.length];p=q;q=z}while(p+'>'+q!==f0);
  let boundary=[...new Set(face.filter(v=>rank.has(v)))];ck(boundary.join()===perm.join(),'boundary order '+[l,m,r]);ck(darts.size===2*(Q.length-1));
  for(let x of Q)V.set(x,start);
 }
 if(new Set(V.values()).size===1){ // Adjoin an actual extra structural boundary cycle to the tree's outside walk.
  let start=order[0],p=start,q=rot.get(p)[0],f0=p+'>'+q,F=[];do{F.push(p);let L=rot.get(q),z=L[(L.indexOf(p)+1)%L.length];p=q;q=z}while(p+'>'+q!==f0);
  let ix=order.map(v=>F.indexOf(v));ck(ix.every((q,i)=>!i||q>ix[i-1]));
  // Insert fresh outer spacers to avoid duplicated physical edges; construct all internal face wedges.
  let faces=[],outer=[];for(let i=0;i<order.length;i++){let j=(i+1)%order.length,g='sp'+i,arc=[];for(let k=ix[i];;k=(k+1)%F.length){arc.push(F[k]);if(k===ix[j])break}faces.push([...arc,g]);outer.push(order[i],g)}
  faces.push(outer);let T={};for(let f of faces)for(let i=0;i<f.length;i++){let p=f[(i+f.length-1)%f.length],v=f[i],q=f[(i+1)%f.length];(T[v]??=new Map);ck(!T[v].has(p));T[v].set(p,q)}
  let d=0;for(let v of Object.keys(T)){let N=T[v],p=N.keys().next().value,q=p,S=new Set;do{ck(!S.has(q)&&N.has(q));S.add(q);q=N.get(q)}while(q!==p);ck(S.size===N.size);d+=S.size}
  ck(Object.keys(T).length-d/2+faces.length===2);
  return {l,m,r,t,R:Rn/2,darts:d};
 }
 // The two disjoint one-pair stars occupy disjoint terminal arcs.
 return {l,m,r,t,R:Rn/2,darts:[...rot.values()].reduce((s,x)=>s+x.length,0)};
}
let A=[];for(let l=0;l<=8;l++)for(let m=0;m<=8;m++)for(let r=0;r<=8;r++)A.push(make(l,m,r));for(let [l,m,r]of [[50,50,50],[1,120,1],[2,128,0],[0,128,4],[99,1,99],[100,0,100]])A.push(make(l,m,r));
console.log(JSON.stringify({stocks:A.length,t0:A.filter(v=>v.t===0).length,t1:A.filter(v=>v.t===1).length,t2:A.filter(v=>v.t===2).length,t3:A.filter(v=>v.t===3).length,demands:A.reduce((s,v)=>s+v.R,0),darts:A.reduce((s,v)=>s+v.darts,0),max:A.at(-4)}));