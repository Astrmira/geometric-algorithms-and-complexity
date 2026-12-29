/* Exact two monotone chain clique capacity; sphere certificates and strip-compression controls. */
const ck=(x,m)=>{if(!x)throw Error(m)},und=(a,b)=>a<b?a+','+b:b+','+a;
function lower(a,b){
 let cells=[];for(let i=0;i<=a;i++)for(let j=0;j<=b;j++)if(i===0||i===a||j===0||j===b)cells.push([i,j]);
 const n=cells.length,t=a+b;ck(n===2*t,'boundary cell count');
 const id=new Map(cells.map(([i,j],k)=>[i+','+j,k])),at=(i,j)=>id.get(i+','+j),pole=(k,s)=>n+2*k+s;
 const PA=Array.from({length:2*a},(_,i)=>pole(i>>1,1-(i&1))),PB=Array.from({length:2*b},(_,i)=>pole(a+(i>>1),1-(i&1)));
 let matching=[],hidden=[],contacts=[];
 for(let k=0;k<t;k++)matching.push([pole(k,0),pole(k,1)]);
 for(let i=0;i+1<a;i++)hidden.push([pole(i,0),pole(i+1,1)]);
 for(let j=0;j+1<b;j++)hidden.push([pole(a+j,0),pole(a+j+1,1)]);
 for(let k=0;k<n;k++){let [i,j]=cells[k];if(i>0)contacts.push([k,pole(i-1,0)]);if(i<a)contacts.push([k,pole(i,1)]);if(j>0)contacts.push([k,pole(a+j-1,0)]);if(j<b)contacts.push([k,pole(a+j,1)])}
 ck(contacts.length===6*t-4,'contact cost');
 let F=[];
 function side(path,h,olds,rev){
  let m=path.length/2,faces=[];
  for(let i=0;i<m;i++)faces.push([olds[i],path[2*i],path[2*i+1],olds[i+1],h]);
  for(let i=1;i<m;i++)faces.push([path[2*i-1],path[2*i],olds[i]]);
  for(let f of faces)F.push(rev?f.slice().reverse():f)
 }
 // First disk: A spine, B extreme hubs; second disk: B spine, A extreme hubs.
 side(PA,PB[0],Array.from({length:a+1},(_,i)=>at(i,0)),false);
 side(PA,PB.at(-1),Array.from({length:a+1},(_,i)=>at(i,b)),true);
 side(PB,PA[0],Array.from({length:b+1},(_,j)=>at(0,j)),false);
 side(PB,PA.at(-1),Array.from({length:b+1},(_,j)=>at(a,j)),true);
 const E=new Set(matching.concat(hidden,contacts).map(([x,y])=>und(x,y))),darts=new Set(),V=n+2*t;
 for(let f of F)for(let i=0;i<f.length;i++){let x=f[i],y=f[(i+1)%f.length],k=x+','+y;ck(E.has(und(x,y))&&!darts.has(k),'sphere edge dart');darts.add(k)}
 ck(darts.size===2*E.size&&V-E.size+F.length===2,'sphere Euler');
 for(let v=0;v<V;v++){let R=new Map();for(let f of F)for(let i=0;i<f.length;i++)if(f[i]===v){let x=f[(i+f.length-1)%f.length],y=f[(i+1)%f.length];ck(!R.has(x),'repeat vertex corner');R.set(x,y)}
  let deg=matching.concat(hidden,contacts).filter(e=>e.includes(v)).length;ck(R.size===deg,'vertex incidence');let s=R.keys().next().value,x=s,c=0;do{ck(R.has(x)&&c<R.size,'broken link');x=R.get(x);c++}while(x!==s);ck(c===R.size,'single vertex link')
 }
 // Exact physical signed reaches, matching edges impose opposite poles only.
 const cmp=p=>p<n?p+V:p<V?n+((p-n)^1):p-V,G=Array.from({length:V+n},()=>[]);
 for(let [x,y] of hidden.concat(contacts)){G[x].push(cmp(y));G[y].push(cmp(x))}
 let ordered=0;
 for(let i=0;i<n;i++){let S=new Set([i]),Q=[i];for(let j=0;j<Q.length;j++)for(let v of G[Q[j]])if(!S.has(v)){S.add(v);Q.push(v)}
  ck(!S.has(V+i),'old self reach');for(let j=0;j<n;j++)if(j!==i){ck(S.has(V+j),'missing old clique edge');ordered++}
 }
 return {a,b,n,t,V,matching,hidden,contacts,F}
}

function compressAudit(Q){
 let {n,t,V,matching,hidden,contacts,F}=Q;
 let per=Array.from({length:n},()=>[]);for(let [u,v] of contacts)per[u].push(v);
 let removed=new Set(),suppressed=new Set(),comp=new Set(hidden.map(([a,b])=>und(a,b))),match=new Set(matching.map(([a,b])=>und(a,b))),dup=new Set();
 for(let i=0;i<n;i++)if(per[i].length===2&&(((per[i][0]-n)^(per[i][1]-n))&1)){
  removed.add(i);let k=und(...per[i]);ck(!suppressed.has(k)&&!match.has(k),'suppression edge distinct/no matching');suppressed.add(k);if(comp.has(k))dup.add(k)
 }
 let d2=0,sumd=0;for(let i=0;i<n;i++)if(!removed.has(i)){sumd+=per[i].length;if(per[i].length===2)d2++}
 let T2=0,T3=0,triInc=new Map();
 for(let f of F){let q=f.filter(v=>!removed.has(v));
  if(q.length===2){T2++;ck(dup.has(und(...q)),'digon duplicate')}
  else if(q.length===3){T3++;let olds=q.filter(v=>v<n);ck(olds.length===1,'triangles one old');let k=und(...q.filter(v=>v>=n));ck(comp.has(k)&&!match.has(k)&&!suppressed.has(k),'triangle only unoccupied comparison');triInc.set(k,(triInc.get(k)||0)+1)}
  else ck(q.length>=4,'face length')
 }
 ck(T2<=dup.size&&T3<=2*(comp.size-dup.size)&&[...triInc.values()].every(v=>v<=2),'face budgets');
 let V1=V-removed.size,E1=matching.length+hidden.length+removed.size+sumd;
 ck(V1-E1+F.length===2&&E1<=2*V1-4+hidden.length,'multigraph Euler bound');
 ck(d2<=2&&n<=3*t-2,'old bound in checked plane class');
 return {a:Q.a,b:Q.b,mixedSuppressed:removed.size,duplicates:dup.size,triangles:T3,digons:T2,V:V1,E:E1,remainingDegree2:d2}
}
let controls=[];for(let a=1;a<=12;a++)for(let b=1;b<=12;b++)controls.push(compressAudit(lower(a,b)));
// Explicit duplicate-edge control: a single monotone chain with old at
// every gap and both extremes. Suppressing interior mixed olds gives
// a path with one parallel edge on each comparison gap.
function duplicatePath(t){
 let V=2*t+2,E=[],steps=[],F=[];
 const add=(a,b)=>{let k=E.length;E.push([a,b]);return k};
 for(let a=0;a+1<V;a++){
  let e=add(a,a+1),s=e;
  // pole slots are 1..2t; comparison gaps are 2--3,4--5,...,2t-2--2t-1.
  if(a>=2&&a<=2*t-2&&a%2===0){s=add(a,a+1);F.push([[e,a,a+1],[s,a+1,a]])}
  steps.push([e,s,a,a+1])
 }
 let outer=[];for(let [e,s,a,b] of steps)outer.push([s,a,b]);for(let [e,s,a,b] of steps.slice().reverse())outer.push([e,b,a]);F.push(outer);
 let darts=new Set();
 for(let f of F)for(let i=0;i<f.length;i++){let [id,a,b]=f[i],k=id+','+a;ck(und(...E[id])===und(a,b)&&f[(i+1)%f.length][1]===b&&!darts.has(k),'parallel sphere dart');darts.add(k)}
 ck(darts.size===2*E.length&&V-E.length+F.length===2,'parallel Euler');
 for(let v=0;v<V;v++){let R=new Map();for(let f of F)for(let i=0;i<f.length;i++)if(f[i][1]===v){let incoming=f[(i+f.length-1)%f.length][0],outgoing=f[i][0];ck(!R.has(incoming),'parallel corner repeat');R.set(incoming,outgoing)}
  let degree=E.filter(e=>e.includes(v)).length;ck(R.size===degree,'parallel link degree');let s=R.keys().next().value,x=s,c=0;do{ck(R.has(x)&&c<R.size,'parallel link break');x=R.get(x);c++}while(x!==s);ck(c===R.size,'parallel cyclic link')
 }
 let T2=F.filter(f=>f.length===2).length,T3=F.filter(f=>f.length===3).length;
 ck(T2===t-1&&T3===0,'duplicate digons exact');
 return {t,V,E:E.length,faces:F.length,digons:T2,triangles:T3,outerLength:outer.length}
}
let duplicates=[];for(let t=2;t<=32;t++)duplicates.push(duplicatePath(t));
console.log(JSON.stringify({planeCases:controls.length,controls,duplicatePathCases:duplicates.length,duplicates},null,2));