
'use strict';
const assert=require('node:assert/strict'),key=(a,b)=>a<b?a+','+b:b+','+a;
let seed=0x81bc7e23;function rn(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
const S={stocks:0,g0:0,gPositive:0,mixed:0,globalSubdivisions:0,cyclicPrefixDetours:0,cyclicPrefixUnions:0,discardedCycleEdges:0,componentControls:0,originalProjectionChecks:0,localProjectionChecks:0,singletonProjectionChecks:0,prefixRoutes:0,purePrefixRoutes:0,privateOnlyRoutes:0,globalThenPrivate:0,unassignedBeforePrivate:0,maxPrefixPairs:0,prefixTreeVertices:0,contractEdges:0,duplicateExits:0,directExits:0,hiddenExits:0,rotationDarts:0,fanTransfers:0,fanEdges:0,compositionUpper:0,upperContracts:0,maxOriginalN:0,maxPaid:0};
function oldDemand(groups,a,b){if(a===b)return false;if(!a||!b)return true;let X=groups.find(g=>g.A.includes(a)||g.B.includes(a)),Y=groups.find(g=>g.A.includes(b)||g.B.includes(b));return X===Y&&X.B.length>0&&(X.A.includes(a)!==X.A.includes(b));}
function rimKeys(n){return new Set(Array.from({length:n},(_,i)=>key(i,(i+1)%n)));}
function after(L,x){let i=L.indexOf(x);assert(i>=0);return L.slice(i+1).concat(L.slice(0,i));}
function interior(L,prev,next){let A=after(L,prev),i=A.indexOf(next);assert(i>=0);let F=A.slice(0,i);assert.equal(F.length,L.length-2);return F;}
function local(a,b){
 if(b===0){assert.equal(a,1);return {n:2,N:4,M:[[2,3]],comp:[[0,2],[1,3]],fan:[[2],[3]],rot:[null,null,[0,3],[2,1]]};}
 let n=a+b+1,N=n,rim=Array.from({length:n},(_,i)=>i),F=[rim.slice()],E=rimKeys(n),M=[],comp=[];
 function add(x,y,match){assert(!E.has(key(x,y)));E.add(key(x,y));(match?M:comp).push([x,y]);}
 function put(L,...P){let i=F.indexOf(L);assert(i>=0);F.splice(i,1,...P);}
 function pair(L,u){let i=L.indexOf(u);assert(i>=0&&L.lastIndexOf(u)===i);let p=N++,q=N++;add(u,p,false);add(p,q,true);let K=L.slice(0,i).concat([u,p,q,p],L.slice(i));put(L,K);return {p,q,L:K};}
 function split(L,x,y){let i=L.indexOf(x),j=L.indexOf(y);assert(i>=0&&j>=0&&L.lastIndexOf(x)===i&&L.lastIndexOf(y)===j);if(i>j)[i,j]=[j,i];let A=L.slice(i,j+1),B=L.slice(j).concat(L.slice(0,i+1));assert(A.length>=3&&B.length>=3);add(x,y,false);put(L,A,B);return [A,B];}
 let P=pair(F[0],1),Q=pair(P.L,P.q),[D,E0]=split(Q.L,Q.q,n-1),wrap=[D,E0].find(L=>L.includes(0));let K=split(wrap,0,P.q).find(L=>L.includes(Q.p));split(K,0,Q.p);
 for(let i=2;i<=a;i++){let L=F.find(L=>L.includes(P.p)&&L.includes(i));assert(L);split(L,P.p,i);}
 for(let i=n-2;i>a;i--){let L=F.find(L=>L.includes(Q.q)&&L.includes(i));assert(L);split(L,Q.q,i);}
 const R=Array.from({length:N},()=>new Map);for(let L of F.concat([rim.slice().reverse()]))for(let i=0;i<L.length;i++){let u=L[i],v=L[(i+1)%L.length],w=L[(i+2)%L.length];assert(!R[v].has(u));R[v].set(u,w);}
 let rot=R.map(M=>{let u=[...M.keys()][0],v=u,A=[];do{A.push(v);v=M.get(v);}while(v!==u);assert.equal(A.length,M.size);return A;});
 return {n,N,M,comp,rot,fan:rot.slice(0,n).map((L,i)=>interior(L,(i+n-1)%n,(i+1)%n))};
}
function composite(sizes){
 let n=1+sizes.reduce((s,[a,b])=>s+a+b,0),N=n,R=new Map,M=[],comp=[],groups=[],apexFans=[],offset=1;
 for(let j=0;j<sizes.length;j++){let[a,b]=sizes[j],L=local(a,b),mp=x=>x===0?0:x<L.n?offset+x-1:N+x-L.n;let A=Array.from({length:a},(_,i)=>offset+i),B=Array.from({length:b},(_,i)=>offset+a+i);groups.push({A,B});
  for(let e of L.M)M.push(e.map(mp));for(let e of L.comp)comp.push(e.map(mp));
  let z=L.fan[0].map(mp);apexFans.push(z);
  for(let i=1;i<L.n;i++){let u=mp(i);R.set(u,[(u+n-1)%n,...L.fan[i].map(mp),(u+1)%n]);}
  for(let i=L.n;i<L.N;i++)R.set(mp(i),L.rot[i].map(mp));
  N+=L.N-L.n;offset+=a+b;
 }
 R.set(0,[n-1,...apexFans.slice().reverse().flat(),1]);return{n,N,M,comp,R,groups,apexFans};
}
function check(g){
 let {R,n}=g,E=rimKeys(n);for(let e of g.M.concat(g.comp)){assert(!E.has(key(...e)));E.add(key(...e));}
 checkEdges(R,n,E);
}
function checkEdges(R,n,E){
 let D=new Set,F=[];for(let[a,L]of R){assert(L.length&&new Set(L).size===L.length);for(let b of L)assert(R.get(b).includes(a)&&E.has(key(a,b)));}
 for(let[a,L]of R)for(let b of L)if(!D.has(a+','+b)){let u=a,v=b,P=[];do{assert(!D.has(u+','+v));D.add(u+','+v);P.push(u);let A=R.get(v),i=A.indexOf(u);assert(i>=0);[u,v]=[v,A[(i+1)%A.length]];}while(u!==a||v!==b);F.push(P);}
 assert.equal(D.size,2*E.size);assert.equal(R.size-E.size+F.length,2);let out=F.find(L=>L.length===n&&L.every(x=>x<n));assert(out);for(let i=0;i<n;i++)assert.equal(out[(i+1)%n],(out[i]+n-1)%n);S.rotationDarts+=D.size;
}
function splitFan(g,set){
 let R=g.R,n=g.n,L=R.get(0),F=interior(L,n-1,1),ids=F.map((x,i)=>set.has(x)?i:-1).filter(i=>i>=0);assert(ids.length===set.size&&ids.length>0&&ids.at(-1)-ids[0]+1===ids.length);
 let p=g.N++,q=g.N++,A=F.slice(ids[0],ids.at(-1)+1);assert(A.every(x=>set.has(x)));
 R.set(0,[n-1,...F.slice(0,ids[0]),p,...F.slice(ids.at(-1)+1),1]);R.set(p,[0,q]);R.set(q,[p,...A]);for(let x of A){let D=R.get(x),j=D.indexOf(0);assert(j>=0);D[j]=q;}
 g.comp=g.comp.map(([a,b])=>a===0&&set.has(b)?[q,b]:b===0&&set.has(a)?[a,q]:[a,b]);g.comp.push([0,p]);g.M.push([p,q]);S.fanTransfers++;S.fanEdges+=A.length;return[p,q];
}
function subdiv(g,u,v){let k=g.comp.findIndex(e=>key(...e)===key(u,v));assert(k>=0);g.comp.splice(k,1);let r=g.N++,s=g.N++;g.comp.push([u,r],[s,v]);g.M.push([r,s]);for(let[a,b,c]of [[u,v,r],[v,u,s]]){let L=g.R.get(a),j=L.indexOf(b);assert(j>=0);L[j]=c;}g.R.set(r,[u,s]);g.R.set(s,[r,v]);S.globalSubdivisions++;return[r,s];}

function addParallelPrefix(g,u,v){assert(g.comp.some(e=>key(...e)===key(u,v)));let A=g.R.get(u),B=g.R.get(v),i=A.indexOf(v),j=B.indexOf(u);assert(i>=0&&j>=0);let r=g.N++,s=g.N++;A.splice(i,0,r);B.splice(j+1,0,s);g.R.set(r,[u,s]);g.R.set(s,[r,v]);g.M.push([r,s]);g.comp.push([u,r],[s,v]);g.detour={u,v,r,s};S.cyclicPrefixDetours++;}

function setup(g){
 let A=new Map([...g.R.keys()].map(x=>[x,[]])),mate=new Map,ci=new Map;
 for(let i=0;i<g.M.length;i++){let[a,b]=g.M[i];mate.set(a,b);mate.set(b,a);ci.set(a,i);ci.set(b,i);}
 for(let[a,b]of g.comp){A.get(a).push(b);A.get(b).push(a);}return{A,mate,ci};
}
function route(g,X,a,b){let{A,mate}=X,Q=[],V=new Set;for(let p of A.get(a))if(p>=g.n&&!V.has(mate.get(p))){let q=mate.get(p);V.add(q);Q.push([a,p,q]);}
 for(let i=0;i<Q.length;i++){let L=Q[i],u=L.at(-1);if(A.get(u).includes(b))return L.concat(b);for(let p of A.get(u))if(p>=g.n&&!V.has(mate.get(p))){let q=mate.get(p);V.add(q);Q.push(L.concat(p,q));}}return null;}
function project(g,old,field){let X=setup(g);for(let a of old)for(let b of old)if(a<=b){let trace=!!route(g,X,a,b)||a!==b&&X.A.get(a).includes(b);assert.equal(trace,oldDemand(g.groups,a,b),JSON.stringify({a,b,groups:g.groups}));S[field]++;}}
function privateOwners(g,X){
 let F=new Map;for(let a=0;a<g.n;a++){let Q=X.A.get(a).filter(x=>x>=g.n),V=new Set(Q);for(let i=0;i<Q.length;i++){let p=Q[i],q=X.mate.get(p);assert(!V.has(q));for(let v of X.A.get(q))if(v>=g.n&&!V.has(v)){V.add(v);Q.push(v);}}F.set(a,V);}
 let owner=g.M.map(([a,b])=>{let P=[],Q=[];for(let x=1;x<g.n;x++){if(F.get(x).has(a))P.push(x);if(F.get(x).has(b))Q.push(x);}if(!P.length||!Q.length)return -1;let c=g.groups.findIndex(C=>C.A.includes(P[0])||C.B.includes(P[0]));assert(P.concat(Q).every(x=>g.groups[c].A.includes(x)||g.groups[c].B.includes(x)));return c;});return owner;
}
function contract(R,u,v){let A=after(R.get(u),v),B=after(R.get(v),u);assert.equal(new Set(A.concat(B)).size,A.length+B.length);for(let x of B){let L=R.get(x),i=L.indexOf(v);assert(i>=0&&!L.includes(u));L[i]=u;}R.set(u,A.concat(B));R.delete(v);}
function localize(g,c,own){
 let old=[0,...g.groups[c].A,...g.groups[c].B],OS=new Set(old),X=setup(g),P=new Set(g.M.flatMap((e,i)=>own[i]===c?e:[])),M=g.M.filter((e,i)=>own[i]===c),comp=g.comp.filter(([a,b])=>P.has(a)&&P.has(b)||P.has(a)&&OS.has(b)||P.has(b)&&OS.has(a)),prefix=new Map([[0,new Set]]),exits=new Map(comp.filter(e=>e.includes(0)).map(([a,b])=>[a===0?b:a,[0,a===0?b:a]]));
 for(let a of old.slice(1)){let L=route(g,X,0,a);assert(L);if(g.detour&&a%2===0&&L[1]===g.detour.v)L=[0,g.detour.r,g.detour.s,...L.slice(1)];let Pairs=[];for(let j=1;j<L.length-1;j+=2){assert.equal(X.mate.get(L[j]),L[j+1]);Pairs.push(own[X.ci.get(L[j])]);}let first=Pairs.indexOf(c);if(first<0)first=Pairs.length;assert(Pairs.slice(0,first).every(x=>x===-1)&&Pairs.slice(first).every(x=>x===c));S.prefixRoutes++;S.maxPrefixPairs=Math.max(S.maxPrefixPairs,first);S.unassignedBeforePrivate+=first;if(first===0)S.privateOnlyRoutes++;else if(first===Pairs.length)S.purePrefixRoutes++;else S.globalThenPrivate++;
  for(let j=0;j<2*first;j++){let u=L[j],v=L[j+1];assert((u===0||u>=g.n)&&v>=g.n&&!P.has(u)&&!P.has(v));if(!prefix.has(u))prefix.set(u,new Set);if(!prefix.has(v))prefix.set(v,new Set);prefix.get(u).add(v);prefix.get(v).add(u);}
  let u=L[2*first],v=L[2*first+1];if(exits.has(v))S.duplicateExits++;else exits.set(v,[u,v]);
 }
 let par=new Map([[0,-1]]),Q=[0],tree=[];for(let i=0;i<Q.length;i++)for(let b of prefix.get(Q[i]))if(!par.has(b)){par.set(b,Q[i]);Q.push(b);tree.push([Q[i],b]);}assert.equal(Q.length,prefix.size);S.prefixTreeVertices+=Q.length-1;let extra=[...prefix.values()].reduce((s,L)=>s+L.size,0)/2-tree.length;assert(extra>=0);S.discardedCycleEdges+=extra;S.cyclicPrefixUnions+=+(extra>0);
 let K=rimKeys(g.n);for(let e of M.concat(comp,tree,[...exits.values()]))K.add(key(...e));let R=new Map;for(let[a,L]of g.R){let A=L.filter(b=>K.has(key(a,b)));if(A.length)R.set(a,A);}checkEdges(R,g.n,K);
 for(let i=Q.length-1;i>0;i--){contract(R,par.get(Q[i]),Q[i]);S.contractEdges++;}
 let E=new Map;for(let e of comp.concat([...exits.values()])){let[a,b]=e.map(x=>prefix.has(x)?0:x);assert(a!==b);E.set(key(a,b),[a,b]);}comp=[...E.values()];
 let H={n:g.n,N:g.N,M:M.slice(),comp,R,groups:g.groups};check(H);project(H,old,'localProjectionChecks');for(let[a,b]of comp)if(a===0||b===0){let v=a===0?b:a;if(v<g.n)S.directExits++;else S.hiddenExits++;}
 let fan=interior(R.get(0),g.n-1,1),pp=splitFan(H,new Set(fan));check(H);project(H,old,'singletonProjectionChecks');assert.equal(H.M.length,M.length+1);assert.equal(H.comp.filter(e=>e.includes(0)).length,1);S.componentControls++;
}
function test(g){
 check(g);project(g,Array.from({length:g.n},(_,i)=>i),'originalProjectionChecks');let own=privateOwners(g,setup(g)),z=own.filter(x=>x===-1).length;S.stocks++;S.g0+=+(z===0);S.gPositive+=+(z>0);S.maxOriginalN=Math.max(S.maxOriginalN,g.n);S.maxPaid=Math.max(S.maxPaid,g.M.length);
 let ordinary=0,shared=1;for(let C of g.groups){let a=C.A.length,b=C.B.length;if(!b){ordinary++;}else{ordinary+=2;shared+=2;}}// All nontrivial groups below have two long blocks, so singleton optimum=3; isolated singleton optimum=1.
 assert(g.M.length>=Math.min(ordinary,shared));if(z)assert(g.M.length>=shared);else assert(g.M.length>=ordinary);
 for(let c=0;c<g.groups.length;c++)localize(g,c,own);
}
function upper(sizes){
 let g=composite(sizes),pairs=[];
 for(let i=0;i<sizes.length;i++){let[a,b]=sizes[i];if(!b){let p=g.apexFans[i][0],M=g.M.find(e=>e.includes(p));pairs.push([p,M.find(x=>x!==p)]);}else pairs.push(splitFan(g,new Set(g.apexFans[i])));}
 check(g);project(g,Array.from({length:g.n},(_,i)=>i),'originalProjectionChecks');let before=g.M.length;
 for(let[p,q]of pairs){assert(g.comp.some(e=>key(...e)===key(0,p)));contract(g.R,0,p);contract(g.R,0,q);g.comp=g.comp.filter(e=>key(...e)!==key(0,p)).map(e=>e.map(x=>x===q?0:x));g.M=g.M.filter(e=>key(...e)!==key(p,q));S.upperContracts+=2;}
 check(g);project(g,Array.from({length:g.n},(_,i)=>i),'originalProjectionChecks');let F=interior(g.R.get(0),g.n-1,1);splitFan(g,new Set(F));check(g);project(g,Array.from({length:g.n},(_,i)=>i),'singletonProjectionChecks');assert.equal(g.M.length,before-sizes.length+1);assert.equal(g.M.length,1+2*sizes.filter(e=>e[1]>0).length);S.compositionUpper++;
}
for(let c=1;c<=6;c++){
 let sizes=Array.from({length:c},()=>[2+rn(3),2+rn(3)]),g=composite(sizes);test(g); // g=0 independent ordinary center ears.
 let mix=sizes.concat(Array.from({length:1+c%3},()=>[1,0]),[[2,3]]),H=composite(mix),all=new Set(H.apexFans.flat()),[p,q]=splitFan(H,all);subdiv(H,0,p);let q0=H.comp.find(e=>e.includes(0))[1];subdiv(H,0,q0);
 let fan=H.comp.filter(e=>e.includes(q)&&!e.includes(0)).map(e=>e.find(x=>x!==q));for(let v of fan){let z=subdiv(H,q,v);if(rn(2))subdiv(H,q,z[0]);}let v0=H.comp.find(e=>e.includes(0)).find(x=>x!==0);addParallelPrefix(H,0,v0);test(H);
 let J=composite(sizes.concat([[1,0],[2,3]])),selected=new Set(J.apexFans.slice(0,Math.max(1,c-1)).flat());splitFan(J,selected);S.mixed++;test(J);
 upper(mix);
}
assert(S.cyclicPrefixUnions&&S.g0&&S.gPositive&&S.directExits&&S.privateOnlyRoutes&&S.globalThenPrivate&&S.maxPrefixPairs>2&&S.compositionUpper);console.log(JSON.stringify(S));
