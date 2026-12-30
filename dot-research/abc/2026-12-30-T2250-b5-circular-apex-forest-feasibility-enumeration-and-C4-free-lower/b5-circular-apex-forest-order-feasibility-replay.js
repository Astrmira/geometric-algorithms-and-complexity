
'use strict';
const assert=require('node:assert/strict'),key=(a,b)=>a<b?a+','+b:b+','+a;
let seed=0x41a07352;function rn(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
const S={rawGraphs:0,forestGraphs:0,admissible:0,localReject:0,fiveReject:0,positiveStocks:0,randomStocks:0,paid:0,crossingPairs:0,uncrossedChords:0,centerGroups:0,multiSwitchChords:0,maxSwitchesOnChord:0,maxN:0,maxPaid:0,rotationDarts:0,projectionChecks:0,bankChecks:0,bankStates:0,small:{}};
function make(m,F){let n=m+1,E=new Set(F.map(e=>key(...e))),A=Array.from({length:n},()=>[]);for(let[a,b]of F){A[a].push(b);A[b].push(a);}return {n,F,E,A,edge:(a,b)=>a!==b&&(!a||!b||E.has(key(a,b)))};}
function isForest(m,F){let P=Array.from({length:m+1},(_,i)=>i),find=a=>{while(a!==P[a])a=P[a];return a;};for(let[a,b]of F){let x=find(a),y=find(b);if(x===y)return false;P[y]=x;}return true;}
function admiss(G){for(let[a,b]of G.F){if(a>b)[a,b]=[b,a];let parent=0;for(let w=a+1;w<b;w++){if(G.A[w].length!==1)return false;let v=G.A[w][0];if(v!==a&&v!==b)return false;if(parent&&parent!==v)return false;parent=v;}}return true;}
function local(G){let n=G.n,edge=G.edge;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++)if(edge(a,c)&&edge(b,d)&&!((edge(a,b)&&edge(c,d))||(edge(a,d)&&edge(b,c))))return false;return true;}
function five(G){let n=G.n,edge=G.edge;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)for(let l=k+1;l<n;l++)for(let m=l+1;m<n;m++){let P=[i,j,k,l,m];for(let rev of [0,1])for(let q=0;q<5;q++){let[a,s,b,c,d]=Array.from({length:5},(_,z)=>P[(q+(rev?-z:z)+5)%5]);if(edge(a,b)&&edge(s,c)&&edge(s,d)&&!edge(a,c)&&!edge(b,d))return true;}}return false;}
const point=i=>[BigInt(i),BigInt(i)*BigInt(i)],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],cross=(a,b)=>a[0]*b[1]-a[1]*b[0];
function param(a,b,c,d){let A=point(a),B=point(b),C=point(c),D=point(d),x=sub(B,A),y=sub(D,C),p=cross(sub(C,A),y),q=cross(x,y);if(q<0n){p=-p;q=-q;}assert(p>0n&&p<q);return [p,q];}
function angle(a,b){let x=a.dir,y=b.dir,half=(v)=>v[1]>0n||v[1]===0n&&v[0]>=0n?0:1,h=half(x)-half(y);if(h)return h;let z=cross(x,y);if(z)return z>0n?-1:1;return (a.tie||0)-(b.tie||0);}
function build(G){
 const n=G.n;S.positiveStocks++;S.maxN=Math.max(S.maxN,n);
 if(n===2){assert(G.edge(0,1));S.paid++;S.uncrossedChords++;S.rotationDarts+=6;S.projectionChecks+=3;return;}
 const C=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(G.edge(a,b))C.push({u:a,v:b,group:-1,seq:[],id:C.length,ends:new Map});
 const X=[];for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++){
  let a=C[i],b=C[j],crossing=a.u<b.u&&b.u<a.v&&a.v<b.v||b.u<a.u&&a.u<b.v&&b.v<a.v;if(!crossing)continue;
  let ap=a.u===0?a:b,fo=a.u===0?b:a;assert(ap.u===0&&fo.u!==0);let w=ap.v;assert.equal(G.A[w].length,1);let s=G.A[w][0];assert(fo.u===s||fo.v===s);
  for(let c of [a,b]){if(c.group<0)c.group=s;else assert.equal(c.group,s);}
  X.push({i:I(i),j:I(j),id:X.length,ports:[]});function I(i){return i;}
 }
 for(let c of C)if(c.group>=0){let A=new Set([0,c.group]);assert(A.has(c.u)!==A.has(c.v));if(!A.has(c.u))[c.u,c.v]=[c.v,c.u];assert(G.A[c.group].includes(c.v));}
 for(let x of X){let a=C[x.i],b=C[x.j];a.seq.push({x,frac:param(a.u,a.v,b.u,b.v)});b.seq.push({x,frac:param(b.u,b.v,a.u,a.v)});}
 for(let c of C)c.seq.sort((a,b)=>{let[x,y]=a.frac,[u,v]=b.frac,z=x*v-u*y;assert(z!==0n);return z<0n?-1:1;});
 S.crossingPairs+=X.length;S.centerGroups+=new Set(C.filter(c=>c.group>=0).map(c=>c.group)).size;S.uncrossedChords+=C.filter(c=>!c.seq.length).length;S.multiSwitchChords+=C.filter(c=>c.seq.length>1).length;S.maxSwitchesOnChord=Math.max(S.maxSwitchesOnChord,...C.map(c=>c.seq.length));
 let next=n+2*X.length,M=X.map(x=>[n+2*x.id,n+2*x.id+1]),comp=[],rot=Array.from({length:next},()=>[]);
 function pair(){let a=next++,b=next++;M.push([a,b]);rot.push([],[]);return[a,b];}
 for(let c of C){
  if(!c.seq.length){let[a,b]=pair();comp.push([c.u,a],[b,c.v]);rot[a]=[c.u,b];rot[b]=[a,c.v];c.ends.set(c.u,a);c.ends.set(c.v,b);}
  else {let first=n+2*c.seq[0].x.id,last=n+2*c.seq.at(-1).x.id+1;c.ends.set(c.u,first);c.ends.set(c.v,last);comp.push([c.u,first],[last,c.v]);
   for(let i=0;i<c.seq.length;i++){let x=c.seq[i].x,a=n+2*x.id,b=a+1,prev=i===0?c.u:n+2*c.seq[i-1].x.id+1,post=i===c.seq.length-1?c.v:n+2*c.seq[i+1].x.id;
    if(i<c.seq.length-1)comp.push([b,post]);x.ports.push({p:a,v:prev,dir:sub(point(c.u),point(c.v))},{p:b,v:post,dir:sub(point(c.v),point(c.u))});}
  }
 }
 for(let x of X){let a=n+2*x.id,b=a+1,L=x.ports.sort(angle);assert.equal(L.length,4);let i=L.findIndex((d,i)=>d.p===a&&L[(i+1)%4].p===a);assert(i>=0);L=L.slice(i).concat(L.slice(0,i));assert(L[2].p===b&&L[3].p===b);rot[a]=[L[0].v,L[1].v,b];rot[b]=[L[2].v,L[3].v,a];}
 let rim=Array.from({length:n},(_,i)=>i);for(let a=0;a<n;a++){
  let prev=(a+n-1)%n,post=(a+1)%n,Q=[{v:prev,dir:sub(point(prev),point(a)),tie:1},{v:post,dir:sub(point(post),point(a)),tie:-1}];
  for(let c of C)if(c.ends.has(a)){let b=c.u===a?c.v:c.u;Q.push({v:c.ends.get(a),dir:sub(point(b),point(a)),tie:0});}
  rot[a]=Q.sort(angle).map(x=>x.v);
 }
 const N=next,t=M.length,E=new Set(rim.map((a,i)=>key(a,rim[(i+1)%n])));for(let e of M.concat(comp)){assert(!E.has(key(...e)),JSON.stringify({e}));E.add(key(...e));}
 let darts=new Set,F=[];for(let a=0;a<N;a++){assert.equal(new Set(rot[a]).size,rot[a].length);for(let b of rot[a])assert(E.has(key(a,b))&&rot[b].includes(a));}
 for(let a=0;a<N;a++)for(let b of rot[a])if(!darts.has(a+','+b)){let u=a,v=b,L=[];do{assert(!darts.has(u+','+v));darts.add(u+','+v);L.push(u);let A=rot[v],i=A.indexOf(u);assert(i>=0);[u,v]=[v,A[(i+1)%A.length]];}while(u!==a||v!==b);F.push(L);}
 assert.equal(darts.size,2*E.size);assert.equal(N-E.size+F.length,2,JSON.stringify({n,N,t,F}));
 let ex=F.find(L=>L.length===n&&L.every(x=>x<n));assert(ex);for(let i=0;i<n;i++)assert.equal(ex[(i+1)%n],(ex[i]+1)%n); // CCW rotation uses positive rim in exterior walk
 S.rotationDarts+=darts.size;S.paid+=t;S.maxPaid=Math.max(S.maxPaid,t);
 let adj=Array.from({length:N},()=>[]),mate=p=>n+((p-n)^1);for(let[a,b]of comp){adj[a].push(b);adj[b].push(a);}
 for(let a=0;a<n;a++){let Q=[],V=new Set;for(let p of adj[a])if(!V.has(mate(p))){V.add(mate(p));Q.push(mate(p));}for(let i=0;i<Q.length;i++)for(let p of adj[Q[i]])if(p>=n&&!V.has(mate(p))){V.add(mate(p));Q.push(mate(p));}for(let b=a;b<n;b++){assert.equal(adj[b].some(p=>V.has(p)),G.edge(a,b),JSON.stringify({n,a,b,F:G.F}));S.projectionChecks++;}}
 if(t<=10){let W=adj.slice(0,n),D=comp.filter(e=>e.every(x=>x>=n)),T=W.map(()=>[]),neg=(s,p)=>((s>>((p-n)>>1))&1)===((p-n)&1);
  for(let s=0;s<1<<t;s++)if(D.every(([a,b])=>neg(s,a)||neg(s,b))){S.bankStates++;for(let a=0;a<n;a++)if(W[a].every(p=>neg(s,p)))T[a].push(s);}assert(T.every(L=>L.length));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)assert.equal(!T[a].some(s=>T[b].includes(s)),G.edge(a,b));S.bankChecks++;
 }
}
for(let m=1;m<=6;m++){let all=[];for(let a=1;a<=m;a++)for(let b=a+1;b<=m;b++)all.push([a,b]);let C={raw:0,forest:0,local:0,five:0,ok:0};for(let mask=0;mask<1<<all.length;mask++){S.rawGraphs++;C.raw++;let F=all.filter((e,i)=>mask>>i&1);if(!isForest(m,F))continue;S.forestGraphs++;C.forest++;let G=make(m,F),ok=admiss(G),L=local(G),H=five(G);if(!L){S.localReject++;C.local++;}else if(H){S.fiveReject++;C.five++;}assert.equal(ok,L&&!H,JSON.stringify({m,F,L,H}));if(ok){S.admissible++;C.ok++;build(G);}}S.small[m]=C;}
function randomStock(h){let order=[],E=[],next=0,add=()=>next++,s=Array.from({length:h},add);function leaves(owner,k){let A=Array.from({length:k},add);for(let a of A)E.push([owner,a]);return A;}order.push(...leaves(s[0],1+rn(4)));for(let i=0;i<h;i++){order.push(s[i]);if(i+1<h){E.push([s[i],s[i+1]]);order.push(...leaves(s[i+rn(2)],rn(5)));}}order.push(...leaves(s.at(-1),1+rn(5)));if(rn(2))order.reverse();let M=new Map(order.map((a,i)=>[a,i+1]));return{m:order.length,F:E.map(e=>e.map(a=>M.get(a)))};}
for(let i=0;i<100;i++){let m=0,F=[];for(let j=0,k=1+rn(3);j<k;j++){let X=randomStock(1+rn(14));F.push(...X.F.map(e=>e.map(a=>a+m)));m+=X.m;m+=rn(2);}let G=make(m,F);assert(admiss(G));S.randomStocks++;build(G);}
assert(S.multiSwitchChords&&S.randomStocks&&S.fiveReject);console.log(JSON.stringify(S));
