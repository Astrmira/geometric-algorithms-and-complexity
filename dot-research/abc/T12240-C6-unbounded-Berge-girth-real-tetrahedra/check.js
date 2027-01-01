"use strict";
const A=(x,m)=>{if(!x)throw Error(m)},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c;}return a;};
function R(a,b=1n){let g=gcd(a,b);return [a/g,b/g];}function add(a,b){return R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);}
let stats={walkBounds:[],exposureStates:0,returnChecks:0,leafBanks:[],bergeCycles:0,projectionChecks:0,inducedChecks:0};
// Exact lazy random matching exposure: one coordinate-fiber matching per
// fixed other digits; reveal only traversed pairs, restoring on recursion.
function walkProb(seq,m){
 let K=Math.max(...seq)+1,x=Array(K).fill(0),seen=new Set([x.join(",")]),bank=new Map(),last=Array(K).fill(-1);seq.forEach((a,i)=>last[a]=i);let states=0,checks=0;
 function rec(j){
  if(j===seq.length){A(x.every(a=>!a),"exact coordinate returns");return [1n,1n];}
  states++;let d=seq[j],old=x[d],key=d+"|"+x.filter((_,i)=>i!==d).join(","),M=bank.get(key);if(!M){M=new Map();bank.set(key,M);}
  let known=M.has(old),partners=known?[M.get(old)]:Array.from({length:m},(_,i)=>i).filter(v=>v!==old&&!M.has(v)),count=partners.length;
  A(count>=1,"matching remaining");let out=[0n,1n];
  for(let y of partners){
   if(last[d]===j){checks++;if(y!==0)continue;}
   x[d]=y;let w=x.join(","),end=j===seq.length-1;if(end?!x.every(t=>!t):seen.has(w)){x[d]=old;continue;}
   if(!known){M.set(old,y);M.set(y,old);}else A(false,"no exposed edge can continue a simple cycle length >=3");
   if(!end)seen.add(w);
   let r=rec(j+1);out=add(out,r);
   if(!end)seen.delete(w);if(!known){M.delete(old);M.delete(y);}
   x[d]=old;
  }
  if(!M.size)bank.delete(key);
  return R(out[0],out[1]*BigInt(count));
 }
 let f=rec(0);
 return {num:f[0],den:f[1],states,checks};
}
for(let [m,seq] of [[14,[0,1,0,1]],[20,[0,1,0,1]],[20,[0,1,0,1,0,1]],[20,[0,1,2,0,1,2]],[20,[0,1,2,1,0,2]],[20,[0,1,0,2,1,2]],[20,[0,1,2,3,0,1,2,3]],[20,[0,1,0,1,2,3,2,3]]]){
 let {num,den,states,checks}=walkProb(seq,m),r=new Set(seq).size,g=seq.length,D=BigInt(m-2*g-1)**BigInt(r);A(D>0n&&num*D<=den,"simultaneous coordinate return bound");
 stats.walkBounds.push({m,seq,r,prob:[String(num),String(den)],states,checks});stats.exposureStates+=states;stats.returnChecks+=checks;
}
let seed=888771n;function rand(n){seed=(seed*6364136223846793005n+1442695040888963407n)&((1n<<64n)-1n);return Number(seed%BigInt(n));}
function build(k,m,G){
 let e=G.length,M=m**e,N=k*M,E=[],L=[];
 for(let d=0;d<e;d++){let S=m**(e-d-1),T=m*S,[a,b]=G[d];
  for(let p=0;p<M;p+=T)for(let j=0;j<S;j++){let w=Array.from({length:m},(_,i)=>i);
   for(let z=m-1;z>0;z--){let t=rand(z+1);[w[t],w[z]]=[w[z],w[t]];}
   for(let z=0;z<m;z+=2){let x=p+w[z]*S+j,y=p+w[z+1]*S+j;
    E.push([k*x+a,k*x+b,k*y+a,k*y+b]);L.push([x,y]);
   }
  }
 }
 A(E.length===e*M/2,"leaf regular count");return {k,m,G,M,N,E,L};
}
function cycles(n,E,g,alive=null){
 let adj=Array.from({length:n},()=>[]);E.forEach(([a,b],i)=>{if(alive&&(!alive.has(a)||!alive.has(b)))return;adj[a].push([b,i]);adj[b].push([a,i]);});
 let out=[];
 for(let start=0;start<n;start++){
  if(alive&&!alive.has(start))continue;
  function rec(path){let v=path[path.length-1];for(let [u] of adj[v]){if(u===start&&path.length>=3&&path[1]<path[path.length-1])out.push(path.slice());
    else if(path.length<g&&u>start&&!path.includes(u)){path.push(u);rec(path);path.pop();}}}
  rec([start]);
 }return out;
}
function berge(H,g,alive){
 let edges=H.E.map((v,i)=>({v,i})).filter(({v})=>v.every(x=>alive.has(Math.floor(x/H.k)))),inc=Array.from({length:H.N},()=>[]);
 edges.forEach(({v,i})=>v.forEach(x=>inc[x].push(i)));let total=0,cross=0,local=0;
 // Enumerate based Berge cycles of length <=g; each must project to a
 // nonempty closed trail (cross) or a cycle in G (local).
 for(let start=0;start<H.N;start++){
  if(!alive.has(Math.floor(start/H.k)))continue;
  function rec(vs,es){let v=vs[vs.length-1];for(let i of inc[v]){if(es.includes(i))continue;
   for(let w of H.E[i]){if(w===v)continue;if(w===start&&vs.length>=3){
     let ns=es.concat(i),ls=vs.map(x=>Math.floor(x/H.k)),trail=[];
     for(let j=0;j<ls.length;j++)if(ls[j]!==ls[(j+1)%ls.length]){let ee=ns[j],[a,b]=H.L[ee];A((a===ls[j]&&b===ls[(j+1)%ls.length])||(b===ls[j]&&a===ls[(j+1)%ls.length]),"projected matching step");trail.push(ee);}
     if(trail.length){A(new Set(trail).size===trail.length,"closed trail distinct");cross++;}else{let labs=vs.map(x=>x%H.k);A(new Set(labs).size===labs.length&&labs.every((a,j)=>H.G.some(([u,v])=>u===Math.min(a,labs[(j+1)%labs.length])&&v===Math.max(a,labs[(j+1)%labs.length]))),"local code cycle");local++;}
     total++;stats.projectionChecks++;
    }else if(vs.length<g&&w>start&&!vs.includes(w)){vs.push(w);es.push(i);rec(vs,es);es.pop();vs.pop();}}
  }}
  rec([start],[]);
 }stats.bergeCycles+=total;return {total,cross,local};
}
function indep(H,alive){let V=[];for(let i=0;i<H.N;i++)if(alive.has(Math.floor(i/H.k)))V.push(i);A(V.length<=20,"small exact alpha");let map=new Map(V.map((v,i)=>[v,i])),E=H.E.filter(e=>e.every(v=>map.has(v))).map(e=>e.reduce((s,v)=>s|(1<<map.get(v)),0)),best=0;
 for(let m=0;m<(1<<V.length);m++){if(E.some(e=>(m&e)===e))continue;let n=0,z=m;while(z){z&=z-1;n++;}best=Math.max(best,n);}
 return best;
}
for(let [k,m,G,g] of [[3,2,[[0,1],[1,2]],4],[4,2,[[0,1],[1,2],[2,3]],4],[5,2,[[0,1],[1,2],[2,3],[3,4],[0,4]],4],[3,2,[[0,1],[0,2],[1,2]],4],[4,4,[[0,1],[1,2],[2,3]],4]]){
 let H=build(k,m,G),alive=new Set(Array.from({length:H.M},(_,i)=>i)),old=berge(H,g,alive),C=cycles(H.M,H.L,g),del=new Set(C.map(v=>v[0]));for(let a of del)alive.delete(a);
 A(!cycles(H.M,H.L,g,alive).length,"all selected leaf cycles destroyed");let after=berge(H,g,alive),localHas=cycles(k,G,g).length>0;A(after.cross===0&&(localHas||after.local===0),"Berge short after leaf deletion");
 let deg=Array(H.N).fill(0),kept=H.E.filter(e=>e.every(x=>alive.has(Math.floor(x/k))));for(let E of kept)for(let x of E)deg[x]++;A(kept.length>=H.E.length-G.length*del.size,"average loss budget");
 let alpha=null;if(H.N<=20){let a=indep(H,new Set(Array.from({length:H.M},(_,i)=>i))),b=indep(H,alive);A(b<=a,"induced independence monotonic");alpha=[a,b];stats.inducedChecks++;}
 stats.leafBanks.push({k,m,G,g,leaves:H.M,edges:H.E.length,leafCycles:C.length,deleted:del.size,keptEdges:kept.length,before:old,after,alpha});
}
console.log(JSON.stringify(stats,null,2));
