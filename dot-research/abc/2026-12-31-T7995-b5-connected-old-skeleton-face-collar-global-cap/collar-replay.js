'use strict';const ck=(b,m)=>{if(!b)throw Error(m||'assert')};
function make(core,branches,dup){
 let A=Array.from({length:core},(_,i)=>'a'+i),old=new Set(A),baseE=new Set,newE=[],paid=[],W=[],F=[],outer=[],inner=[...A],owner=[];
 const key=(a,b)=>a<b?a+'|'+b:b+'|'+a,ued=new Set;
 function edge(a,b){let e=key(a,b);ck(!ued.has(e));ued.add(e)}
 function baseline(a,b){edge(a,b);baseE.add(key(a,b));W.push([a,b])}
 for(let i=0;i<core;i++)baseline(A[i],A[(i+1)%core]);
 for(let i=core-1;i>=0;i--){outer.push(A[i]);if(i===0)for(let j=0;j<branches;j++){let u='v'+j,w='w'+j;old.add(u);old.add(w);baseline(A[i],u);baseline(u,w);outer.push(u,w,u,A[i])}}
 F.push(inner,outer);
 function cutAt(f,i,j,path){
  ck(f.includes(f[i])&&f.includes(f[j])&&i!==j&&f[i]!==f[j]);let a=[],b=[];for(let p=i;;p=(p+1)%f.length){a.push(f[p]);if(p===j)break}for(let p=j;;p=(p+1)%f.length){b.push(f[p]);if(p===i)break}
  a.push(...[...path].reverse());b.push(...path);let k=F.indexOf(f);ck(k>=0);F.splice(k,1,a,b);return [a,b];
 }
 function add(f,i,j,fac,required=true){let a=f[i],b=f[j],k=paid.length,x='x'+k,X='X'+k;cutAt(f,i,j,[X,x]);edge(a,X);edge(X,x);edge(x,b);paid.push([x,X]);W.push([a,X],[x,b]);owner.push({a,b,fac,i,j});
  if(required)newE.push([a,b]);
 }
 // For each pendant branch use the specific repeated a0 corner preceding v_j, not an
 // arbitrary occurrence of a0 in the exterior facial walk. Cut that true wedge.
 for(let j=0;j<branches;j++){
  let v='v'+j,w='w'+j,f=F.find(f=>f.some((a,i)=>a==='a0'&&f[(i+1)%f.length]===v&&f[(i+2)%f.length]===w));ck(f);
  let i=f.findIndex((a,i)=>a==='a0'&&f[(i+1)%f.length]===v&&f[(i+2)%f.length]===w);ck(i>=0);
  add(f,i,(i+2)%f.length,'outer',true)
 }
 // Diagonal in the original interior face (nonadjacent core old sites).
 add(inner,1,3,'inner',true);
 // Optional duplicated demand exterior, using an occurrence in the still-free outer arc a3,a2,a1.
 if(dup){let f=F.find(f=>f.some((a,i)=>a==='a3'&&f[(i+1)%f.length]==='a2'&&f[(i+2)%f.length]==='a1'));ck(f);
  let i=f.findIndex((a,i)=>a==='a3'&&f[(i+1)%f.length]==='a2'&&f[(i+2)%f.length]==='a1');add(f,i,(i+2)%f.length,'outer',false)}
 // physical signed arcs with old positives only sources, formal old negatives sinks
 const mate=new Map;for(let a of old){mate.set(a,'bar_'+a);mate.set('bar_'+a,a)}for(let [a,b]of paid){mate.set(a,b);mate.set(b,a)}
 let Out=new Map;function arc(a,b){let L=Out.get(a)||[];L.push(b);Out.set(a,L)}
 for(let [a,b]of W){arc(a,mate.get(b));arc(b,mate.get(a))}
 let target=new Set([...baseE,...newE.map(([a,b])=>key(a,b))]),reach=0;
 for(let a of old){let S=new Set([a]),Q=[a];for(let i=0;i<Q.length;i++)for(let b of Out.get(Q[i])||[])if(!S.has(b)){S.add(b);Q.push(b)}
  for(let b of old){let want=a!==b&&target.has(key(a,b));ck(S.has(mate.get(b))===want);reach+=+want}}
 // actual physical rotation from repeated boundary walk occurrence cuts
 let R=new Map,darts=0;for(let f of F)for(let i=0;i<f.length;i++){let p=f[(i+f.length-1)%f.length],a=f[i],b=f[(i+1)%f.length];ck(ued.has(key(a,b)));if(!R.has(a))R.set(a,new Map);let M=R.get(a);ck(!M.has(p));M.set(p,b);darts++}
 for(let [a,M]of R){let p=M.keys().next().value,b=p,S=new Set;do{ck(M.has(b)&&!S.has(b));S.add(b);b=M.get(b)}while(b!==p);ck(S.size===M.size)}
 ck(darts===2*ued.size&&R.size-ued.size+F.length===2);
 let V=new Set;for(let {a,b,fac}of owner)if(fac==='outer'&&a==='a0')V.add(b);ck(V.size===branches);
 return {core,branches,dup,old:old.size,base:baseE.size,D:newE.length,t:paid.length,reach:reach/2,darts};
}
let stats={stocks:0,old:0,D:0,paid:0,darts:0,sharedBoundaryCorners:0,saved:0,max:null};
for(let core=4;core<=12;core++)for(let b of [1,2,3,4,8,16,32]){
 let A=make(core,b,true),B=make(core,b,false);ck(A.D===B.D&&A.reach===B.reach&&A.t===B.t+1);stats.saved++;for(let x of [A,B]){stats.stocks++;stats.old+=x.old;stats.D+=x.D;stats.paid+=x.t;stats.darts+=x.darts;stats.sharedBoundaryCorners+=b;stats.max=x}}
console.log(JSON.stringify(stats));