// Exact compact parity extension of actual variable-cardinality profiles, even delta exchange and KKR chain semantics.
// Strict frustrated/no-generalized soft physical K4 controls; finite exhaustive port decisions (not a KKR implementation).
"use strict";
const pop=x=>{let n=0;while(x){n+=x&1;x>>>=1;}return n;};
function isBase(R,a){if(!R.length)return false;const S=new Set(R),r=pop(R[0]);if(R.some(x=>pop(x)!==r)||S.size!==R.length)return false;
 for(const x of R)for(const y of R)for(let i=0;i<a;i++)if((x>>i&1)&&!(y>>i&1)){let ok=false;for(let j=0;j<a;j++)if((y>>j&1)&&!(x>>j&1)&&S.has(x^(1<<i)^(1<<j))){ok=true;break;}if(!ok)return false;}return true;
}
function xorSolve(n,E){let adj=Array.from({length:n},()=>[]),x=Array(n).fill(-1),c=Array(n).fill(-1),nC=0;for(let[u,v,s]of E){adj[u].push([v,s]);adj[v].push([u,s]);}
 for(let i=0;i<n;i++)if(x[i]<0){x[i]=0;c[i]=nC;let q=[i];for(let j=0;j<q.length;j++){let u=q[j];for(let[v,s]of adj[u]){const b=x[u]^s;if(x[v]<0){x[v]=b;c[v]=nC;q.push(v);}else if(x[v]!==b)return null;}}nC++;}
 return {x,c,nC};}
function recognize(R,a){if(!R.length)return null;let E=[];for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++){let d=R[i]^R[j];if(pop(d)!==2)continue;let bits=[];for(let h=0;h<a;h++)if(d>>h&1)bits.push(h);let[u,v]=bits;E.push([u,v,1^(R[i]>>u&1)^(R[i]>>v&1)]);}
 let sol=xorSolve(a,E);if(!sol)return null;let g=sol.x.reduce((s,x,i)=>s+(x<<i),0),B=R.map(x=>x^g);if(!isBase(B,a))return null;return {g,B,components:sol.c,nC:sol.nC,E};}

function fact(n){let r=1;for(let i=2;i<=n;i++)r*=i;return r;}
function trueEdges(R,a){let edges=new Map,M=fact(a),W=Array(a).fill(0);function visit(h){if(h===a){let mx=-Infinity,S=[];for(let x of R){let s=W.reduce((t,w,j)=>t+w*(x>>j&1),0);if(s>mx){mx=s;S=[];}if(s===mx)S.push(x);}if(S.length===2){S.sort((a,b)=>a-b);edges.set(S.join(),S);}return;}for(let i=-M;i<=M;i++){W[h]=i;visit(h+1);}}visit(0);return [...edges.values()];}
function generalized(R,a){if(!R.length)return null;let E=trueEdges(R,a),X=[];for(let[x,y]of E){let d=x^y;if(pop(d)>2)return null;if(pop(d)===2){let q=[];for(let j=0;j<a;j++)if(d>>j&1)q.push(j);X.push([q[0],q[1],1^(x>>q[0]&1)^(x>>q[1]&1)]);}}let s=xorSolve(a,X);if(!s)return null;return {g:s.x.reduce((u,x,j)=>u+(x<<j),0),components:s.c,nC:s.nC,edges:E.length};}
function dummyBases(R,a,g){let B=[];for(let x of R){let z=x^g;for(let y=0;y<(1<<a);y++)if(pop(y)+pop(z)===a)B.push(z|(y<<a));}return B;}

function evenDelta(R,a,strong=false){if(!R.length||R.some(x=>(pop(x)&1)!==(pop(R[0])&1)))return false;let S=new Set(R);for(let x of R)for(let y of R){let d=x^y;for(let i=0;i<a;i++)if(d>>i&1){let ok=false;for(let j=0;j<a;j++)if(j!==i&&(d>>j&1)){let z=(1<<i)|(1<<j);if(S.has(x^z)&&(!strong||S.has(y^z))){ok=true;break;}}if(!ok)return false;}}return true;}
const lift=(R,a)=>R.map(x=>x+((pop(x)&1)<<a));
const tiny=[];for(let a=0;a<=3;a++){let Q=1<<a,gc=0,ec=0,extra=0;for(let m=0;m<(1<<Q);m++){let R=Array.from({length:Q},(_,x)=>x).filter(x=>m>>x&1),g=Boolean(generalized(R,a)),e=evenDelta(lift(R,a),a+1);if(g&&!e||e!==evenDelta(lift(R,a),a+1,true))throw Error("parity lift");gc+=g?1:0;ec+=e?1:0;extra+=e&&!g?1:0;}tiny.push({a,relations:1<<Q,generalized:gc,liftEvenDelta:ec,strictExtra:extra});}
const E=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],pPlant=[1,2,3,4,5,6],ports=Array.from({length:4},()=>[]);E.forEach(([u,v],e)=>{ports[u].push(e);ports[v].push(e);});
function build(parityVertex){let rows=[],nv=6,copies=0;for(let v=0;v<4;v++){let L=ports[v],K=1+L.filter(e=>E[e][1]===v).reduce((s,e)=>s+pPlant[e],0);
 for(let x=0;x<8;x++){let bad=v===parityVertex?pop(x)%2!==0:pop(x)>2,cost=K+L.reduce((s,e,j)=>s+(E[e][0]===v?1:-1)*pPlant[e]*(x>>j&1),0)+5*Number(bad),lit=L.map((e,j)=>x>>j&1?-(e+1):e+1);if(cost<1)throw Error("cost");for(let i=0;i<cost;i++){let z=++nv,w=++nv;rows.push([lit[0],lit[1],z],[-z,lit[2],w],[-z,lit[2],-w]);copies++;}}}return {rows,nv,copies};}
function parse(rows,nv){let occ=Array.from({length:nv+1},()=>[]);for(let i=0;i<rows.length;i++){if(new Set(rows[i].map(Math.abs)).size!==3)throw Error("proper");for(let l of rows[i])occ[Math.abs(l)].push(i);}
 let vis=new Set,adj=Array.from({length:rows.length},()=>[]);for(let v=1;v<=nv;v++){let L=occ[v];if(L.length>3)vis.add(v);else{if(L.length!==2&&L.length!==3)throw Error("degree");for(let i of L)for(let j of L)if(i!==j)adj[i].push(j);}}
 let seen=new Set,groups=new Map,gadgets=[],assigns=0;for(let i=0;i<rows.length;i++)if(!seen.has(i)){let Q=[i];seen.add(i);for(let h=0;h<Q.length;h++)for(let j of adj[Q[h]])if(!seen.has(j)){seen.add(j);Q.push(j);}
 if(Q.length!==3)throw Error("gadget");let scope=[...new Set(Q.flatMap(i=>rows[i].map(Math.abs).filter(v=>vis.has(v))))].sort((a,b)=>a-b),priv=[...new Set(Q.flatMap(i=>rows[i].map(Math.abs).filter(v=>!vis.has(v))))].sort((a,b)=>a-b);if(scope.length!==3||priv.length!==2)throw Error("scope");
 let costs=[];for(let x=0;x<8;x++){let best=3;for(let z=0;z<4;z++){let bad=Q.filter(i=>!rows[i].some(l=>{let v=Math.abs(l),b=vis.has(v)?x>>scope.indexOf(v)&1:z>>priv.indexOf(v)&1;return Boolean(b)===(l>0);})).length;best=Math.min(best,bad);assigns++;}costs.push(best);}
 if(costs.filter(x=>x===0).length!==7||costs.filter(x=>x===1).length!==1)throw Error("unit");let key=scope.join(),G=groups.get(key)||{scope,C:Array(8).fill(0)};costs.forEach((c,x)=>G.C[x]+=c);groups.set(key,G);gadgets.push({Q,scope,priv});}
 let B=[...groups.values()],endpoints=new Map;for(let v=0;v<B.length;v++)for(let j=0;j<3;j++){let e=B[v].scope[j],L=endpoints.get(e)||[];L.push({v,j});endpoints.set(e,L);}
 for(let[e,L]of endpoints){if(L.length!==2)throw Error("edge");L[0].sgn=1;L[1].sgn=-1;}
 for(let v=0;v<B.length;v++){let G=B[v];G.sgn=G.scope.map(e=>endpoints.get(e).find(a=>a.v===v).sgn);}
 return {vis,B,endpoints,gadgets,assigns};}
function check(parityVertex){let {rows,nv,copies}=build(parityVertex),{B,endpoints,gadgets,assigns}=parse(rows,nv);
 let best=Infinity,words=[];for(let x=0;x<64;x++){let pats=B.map(G=>G.scope.reduce((s,e,j)=>s+(x>>(e-1)&1?1<<j:0),0)),c=pats.reduce((s,p,v)=>s+B[v].C[p],0);if(c<best){best=c;words=[];}if(c===best)words.push({x,pats});}
 for(let v=0;v<B.length;v++)B[v].T=[...new Set(words.map(w=>w.pats[v]))].sort((a,b)=>a-b);
 let price=Array(7).fill(null);for(let G of B)for(let x of G.T)for(let y of G.T){let d=x^y;if(pop(d)!==1)continue;let j=0;while(!(d>>j&1))j++;let e=G.scope[j],p=(G.C[x]-G.C[y])/(G.sgn[j]*((x>>j&1)-(y>>j&1)));if(price[e]!==null&&price[e]!==p)throw Error("price");price[e]=p;}
 if(price.slice(1).some(x=>!Number.isInteger(x)))throw Error("prices");let dual=0,minSlack=Infinity,genCount=0,cofs=0;
 for(let G of B){let b=G.T[0],mu=G.C[b]-G.scope.reduce((s,e,j)=>s+G.sgn[j]*price[e]*(b>>j&1),0);dual+=mu;let TT=[];for(let x=0;x<8;x++){let slack=G.C[x]-G.scope.reduce((s,e,j)=>s+G.sgn[j]*price[e]*(x>>j&1),0)-mu;if(slack<0)throw Error("dual");if(slack===0)TT.push(x);else minSlack=Math.min(minSlack,slack);}
 if(TT.join()!==G.T.join())throw Error("universal");G.L=lift(G.T,3);if(!evenDelta(G.L,4)||!evenDelta(G.L,4,true))throw Error("even");G.rec=generalized(G.T,3);if(G.rec){genCount++;G.cofs=cofs;cofs+=G.rec.nC;}}
 if(dual!==best)throw Error("cost");let complement=null;if(genCount===B.length){let X=[];for(let L of endpoints.values()){let[a,b]=L,A=B[a.v],C=B[b.v];X.push([A.cofs+A.rec.components[a.j],C.cofs+C.rec.components[b.j],1^(A.rec.g>>a.j&1)^(C.rec.g>>b.j&1)]);}complement=Boolean(xorSolve(cofs,X));if(complement)throw Error("expected frustration");}
 // Explicit edge-CSP scopes with separate occurrence labels and parity chain.
 let next=0,localIds=B.map(()=>Array.from({length:4},()=>next++)),carry=Array.from({length:B.length+1},()=>next++),factors=[];
 for(let v=0;v<B.length;v++)factors.push({scope:localIds[v],R:new Set(B[v].L)});
 for(let[e,L]of endpoints){let[a,b]=L;factors.push({scope:[localIds[a.v][a.j],localIds[b.v][b.j]],R:new Set([0,3])});}
 for(let v=0;v<B.length;v++)factors.push({scope:[carry[v],localIds[v][3],carry[v+1]],R:new Set([0,3,5,6])});factors.push({scope:[carry[0]],R:new Set([0])},{scope:[carry[B.length]],R:new Set([0])});
 let deg=Array(next).fill(0);for(let F of factors){if(!evenDelta([...F.R],F.scope.length))throw Error("factor relation");F.scope.forEach(i=>deg[i]++);}if(deg.some(x=>x!==2))throw Error("edge-CSP degree");
 let liftCount=0,selected=null;for(let x=0;x<64;x++){let vals=Array(next).fill(0),pats=B.map(G=>G.scope.reduce((s,e,j)=>s+(x>>(e-1)&1?1<<j:0),0)),c=0;
 for(let v=0;v<B.length;v++){let a=pats[v],d=pop(a)&1;for(let j=0;j<3;j++)vals[localIds[v][j]]=a>>j&1;vals[localIds[v][3]]=d;vals[carry[v]]=c;c^=d;}vals[carry[B.length]]=c;
 let ok=factors.every(F=>F.R.has(F.scope.reduce((s,j,h)=>s+(vals[j]<<h),0)));if(ok!==words.some(w=>w.x===x))throw Error("lift profile");if(ok){liftCount++;if(selected===null)selected=x;}}
 let bit=Array(nv+1).fill(-1);for(let i=1;i<=6;i++)bit[i]=selected>>(i-1)&1;for(let{Q,priv}of gadgets){let best=4,sol=0;for(let z=0;z<4;z++){priv.forEach((v,j)=>bit[v]=z>>j&1);let bad=Q.filter(i=>!rows[i].some(l=>Boolean(bit[Math.abs(l)])===(l>0))).length;if(bad<best){best=bad;sol=z;}}priv.forEach((v,j)=>bit[v]=sol>>j&1);}
 let actual=rows.filter(R=>!R.some(l=>Boolean(bit[Math.abs(l)])===(l>0))).length;if(actual!==best||liftCount!==words.length)throw Error("backfill");
 return {parityVertex,rows:rows.length,vars:nv,copies,assigns,best,dual,minSlack,price:price.slice(1),tightSizes:B.map(G=>G.T.length),generalizedMenus:genCount,compatibleComplementGauge:complement,liftedVariables:next,factors:factors.length,allDegree2:true,optimalWords:words.length,liftCount,selectedVisible:bit.slice(1,7).join(""),actualBad:actual,checks:rows.length};
}
console.log(JSON.stringify({tiny,cases:[check(-1),check(0)]},null,2));
