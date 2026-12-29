"use strict";
function ck(x,m){if(!x)throw Error(m);}
const key=(a,b)=>a<b?a+","+b:b+","+a;
function bank(N){let p=(l,i,s)=>2*(l*N+i)+s, E=[],ty=new Map(),C=[],S=[],M=[];
 let add=(a,b,v)=>{ck(!ty.has(key(a,b)),"dup edge");ty.set(key(a,b),v);E.push([a,b]);if(v==="H")C.push([a>>1,b>>1]);else if(v==="S")S.push([a,b]);else M.push([a,b]);};
 for(let l=0;l<2;l++)for(let i=0;i<N;i++){
  add(p(l,i,0),p(l,i,1),"M");
  if(i+1<N)add(p(l,i,0),p(l,i+1,1),"S");
  for(let k of [1,2])if(i+k<N)add(p(l,i,1),p(1-l,i+k,0),"H");
 }
 let F=[];for(let l=0;l<2;l++)for(let i=0;i+2<N;i++){
  F.push([p(l,i,1),p(1-l,i+2,0),p(l,i+1,1),p(l,i,0)]);
  F.push([p(l,i+2,1),p(l,i+2,0),p(1-l,i,1),p(l,i+1,0)]);
 }
 F.push([p(0,0,1),p(0,0,0),p(0,1,1),p(0,1,0),p(1,0,1),p(1,0,0),p(1,1,1),p(1,1,0)]);
 F.push([p(0,N-2,0),p(0,N-2,1),p(1,N-1,0),p(1,N-1,1),p(1,N-2,0),p(1,N-2,1),p(0,N-1,0),p(0,N-1,1)]);
 return {p,E,ty,C,S,M,F};
}
const stats={sphereBanks:0,faceDarts:0,vertexLinks:0,quadFaces:0,longFaces:0,coreTwocutChecks:0,allFourCycleCandidates:0,signBanks:0,signStates:0,descentStates:0,cutStates:0,extremalWordChecks:0,singletonContactCoFaces:0,budgetBoundChecks:0,rows:[]};
for(let N=2;N<=32;N++){
 let {p,E,ty,C,S,M,F}=bank(N),V=4*N,dd=new Set(),links=Array.from({length:V},()=>new Map());
 for(let f of F){
  if(f.length===4){stats.quadFaces++;ck(f.some((x,i)=>ty.get(key(x,f[(i+1)%4]))==="M"),"matchingless quad");}
  else{ck(f.length===8,"face length");stats.longFaces++;}
  for(let i=0;i<f.length;i++){
   let x=f[i],y=f[(i+1)%f.length],z=f[(i+f.length-1)%f.length];
   ck(ty.has(key(x,y))&&!dd.has(x+">"+y),"dart coverage");dd.add(x+">"+y);
   ck(!links[x].has(z),"dup vertex predecessor");links[x].set(z,y);stats.faceDarts++;
  }
 }
 ck(dd.size===2*E.length&&V-E.length+F.length===2,"Euler");
 for(let x=0;x<V;x++){let l=links[x],start=l.keys().next().value,y=start,seen=new Set();do{ck(l.has(y)&&!seen.has(y),"link");seen.add(y);y=l.get(y);}while(y!==start);ck(seen.size===l.size,"link cycle");stats.vertexLinks++;}
 stats.sphereBanks++;
 let G=Array.from({length:V},()=>new Set());for(let[a,b]of E){G[a].add(b);G[b].add(a);}
 for(let u=1;u<V;u+=2)for(let v=u+2;v<V;v+=2){let c=[...G[u]].filter(x=>G[v].has(x));for(let i=0;i<c.length;i++)for(let j=i+1;j<c.length;j++){stats.allFourCycleCandidates++;ck([[u,c[i]],[v,c[i]],[u,c[j]],[v,c[j]]].some(([a,b])=>ty.get(key(a,b))==="M"),"nonmatching fourcycle");}}
 if(N>=4&&N<=24){
  let rem=new Set([p(0,0,0),p(1,0,0),p(0,N-1,1),p(1,N-1,1)]);
  for(let x of rem){let a=[...G[x]];ck(a.length===2,"end degree");for(let y of a)G[y].delete(x);ck(!G[a[0]].has(a[1]),"parallel core edge");G[a[0]].add(a[1]);G[a[1]].add(a[0]);}
  let core=Array.from({length:V},(_,i)=>i).filter(x=>!rem.has(x));
  for(let i=0;i<core.length;i++)for(let j=i+1;j<core.length;j++){
   let L=new Set(core.filter(x=>x!==core[i]&&x!==core[j])),q=[L.values().next().value];L.delete(q[0]);for(let z=0;z<q.length;z++)for(let y of G[q[z]])if(L.delete(y))q.push(y);ck(!L.size,"core two-cut");stats.coreTwocutChecks++;
  }
 }
 if(N>=4){ck(Math.floor((7*N+5)/2)<=4*N,"capacity arithmetic");stats.budgetBoundChecks++;}
 if(N<=8){
  let W=[],W0=[],desc=Array(2*(N-1)).fill(0);
  for(let x=0;x<1<<(2*N);x++)if(C.every(([i,j])=>!(x>>i&1)||x>>j&1)){
   W.push(x);let d=0;for(let l=0;l<2;l++)for(let i=0;i<N-1;i++)if((x>>(l*N+i)&1)&&!(x>>(l*N+i+1)&1)){d++;desc[l*(N-1)+i]++;}
   ck(d<=1,"descent traces overlap");if(!d)W0.push(x);
  }
  ck(W.length===5*N-1&&W0.length===3*N+1&&desc.every(x=>x===1),"bank count");
  stats.signBanks++;stats.signStates+=W.length;stats.cutStates+=W0.length;stats.descentStates+=desc.length;
  let co=0,distribution={};
  for(let x of W0){
   let req=[];for(let i=0;i<2*N;i++)if(W.includes(x^(1<<i)))req.push(2*i+1-(x>>i&1)); // physical pole contact opposite to bit's positive pole
   let tr=W.filter(y=>req.every(a=>((y>>(a>>1))&1)!==(a&1)));
   ck(tr.length===1&&tr[0]===x,"extreme requirements do not specify unique filter");stats.extremalWordChecks++;
   distribution[req.length]=(distribution[req.length]??0)+1;
   if(F.some(f=>req.every(a=>f.includes(a))))co++;
  }
  ck(distribution[2]===2&&distribution[3]===4&&distribution[4]===(3*N-5),"singleton support distribution");
  if(N>=4)ck(co<=8,"more than eight physical singleton candidates");
  stats.singletonContactCoFaces+=co;stats.rows.push({N,bank:W.length,cut:W0.length,descent:desc.length,cofacialSingletons:co,distribution});
 }
}
console.log(JSON.stringify(stats,null,2));