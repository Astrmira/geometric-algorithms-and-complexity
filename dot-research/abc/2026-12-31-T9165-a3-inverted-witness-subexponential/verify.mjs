// Inversion convex witness local automaton: exact integer/rational controls.
let seed=962513,assertions=0;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}function ck(x,m){assertions++;if(!x)throw Error(m)}
let stats={banks:0,sources:0,subsets:0,truthRows:0,smallHulls:0,originInterior:0,originExtreme:0,originCollinear:0,originExtremeTrue:0,originCollinearTrue:0,originInteriorTrue:0,markerRuns:0,markerAccepts:0,strictConeChecks:0,collinearZeroChecks:0,tripleCache:0,annotationMasks:0,annotationValid:0,cornerChecks:0,gapChecks:0,priceChecks:0};
function cr(a,b){return a[0]*b[1]-a[1]*b[0]}function dot(a,b){return a[0]*b[0]+a[1]*b[1]}function vec(a,b){return[b[0]-a[0],b[1]-a[1]]}function o(a,b,c){return cr(vec(a,b),vec(a,c))}function d(a,b){let q=vec(a,b);return dot(q,q)}function half(a){return a[1]>0||(a[1]===0&&a[0]>=0)?0:1}function ang(a,b){return half(a)-half(b)||-Math.sign(cr(a,b))}function rel(base,a,b){return ang([dot(base,a),cr(base,a)],[dot(base,b),cr(base,b)])}
function hull(ids,cmp,orient){let a=ids.slice().sort(cmp);if(a.length<=2)return a;let L=[],R=[];for(let i of a){while(L.length>1&&orient(L.at(-2),L.at(-1),i)<=0)L.pop();L.push(i)}for(let i of a.slice().reverse()){while(R.length>1&&orient(R.at(-2),R.at(-1),i)<=0)R.pop();R.push(i)}return L.slice(0,-1).concat(R.slice(0,-1))}
function local(P,s,base){let n=P.length,Z=n, W=P.map((v,i)=>{let p=vec(P[s],v);return {p,d:i===s?1:dot(p,p)}});W.push({p:[0,0],d:1});
 let order=P.map((_,i)=>i).filter(i=>i!==s).sort((i,j)=>rel(base,W[i].p,W[j].p)||i-j),cache=new Map();
 function orient(a,b,c){let A=W[a],B=W[b],C=W[c];return cr(A.p,B.p)*C.d+cr(B.p,C.p)*A.d+cr(C.p,A.p)*B.d}
 function compare(a,b){let A=W[a],B=W[b];return A.p[0]*B.d-B.p[0]*A.d||A.p[1]*B.d-B.p[1]*A.d}
 function better(t,v){return 2*dot(W[t].p,W[v].p)>W[v].d}
 function supportDiff(t,a,b){return dot(W[t].p,W[a].p)*W[b].d-dot(W[t].p,W[b].p)*W[a].d}
 function triple(a,b,c){let key=a+","+b+","+c;if(cache.has(key))return cache.get(key);let turn=orient(a,b,c),valid=true;
  if(b!==Z&&turn<=0||b===Z&&turn<0)valid=false;
  else if(b===Z&&turn===0){stats.collinearZeroChecks++}
  else {stats.strictConeChecks++;for(let t of order)if(supportDiff(t,a,b)<=0&&supportDiff(t,c,b)<=0&&!better(t,b)){valid=false;break}}
  cache.set(key,valid);stats.tripleCache++;return valid
 }
 function adjacent(a,b){return a===Z||b===Z||cr(W[a].p,W[b].p)>0}
 function direct(N){return order.every(t=>N.some(v=>d(P[v],P[t])<d(P[s],P[t])))}
 function witnessHull(N){let H=hull([Z,...N],compare,orient),E=H.filter(x=>x!==Z),marker=-1,kind="small";
  if(E.length>=3){
   let j=H.indexOf(Z);if(j>=0){marker=H[(j+1)%H.length];kind="extreme"}
   else {for(let i=0;i<H.length;i++){let a=H[i],b=H[(i+1)%H.length];if(orient(a,b,Z)===0&&dot(W[a].p,W[b].p)<0){marker=b;kind="collinear";break}}if(marker<0)kind="interior"}
  }
  return {E,marker,kind,mode:E.length<=2?"small":"polygon"}
 }
 function machine(mode,marker){let init={first:[],last:[],count:0,mark:false,small:[]};
  function append(z,v){let a=z.last.at(-1);if(a!==undefined&&!adjacent(a,v))return null;if(z.last.length===2&&!triple(z.last[0],z.last[1],v))return null;
  return {...z,first:z.first.length<2?z.first.concat(v):z.first.slice(),last:z.last.concat(v).slice(-2)}}
  function next(z,v,witness){if(!z)return null;if(!witness)return z;
   if(mode==="small"){if(z.small.length===2)return null;return {...z,small:z.small.concat(v)}}
   if(v===marker){if(z.mark)return null;z=append(z,Z);if(!z)return null;z={...z,mark:true}}
   z=append(z,v);if(!z)return null;return {...z,count:Math.min(3,z.count+1)}
  }
  function accept(z){if(!z)return false;if(mode==="small")return direct(z.small);
   if(z.count<3||z.mark!==(marker>=0))return false;
   return adjacent(z.last[1],z.first[0])&&triple(z.last[0],z.last[1],z.first[0])&&triple(z.last[1],z.first[0],z.first[1])
  }
  return{init,next,accept}
 }
 function run(N,mode,marker){let M=machine(mode,marker),z=M.init;for(let v of order)z=M.next(z,v,N.includes(v));return M.accept(z)}
 return{P,s,n,Z,W,order,orient,compare,triple,adjacent,direct,witnessHull,machine,run,base}
}
function stock(n){let P=[];while(P.length<n){let q=[rnd(41)-20,rnd(41)-20];if(!P.some(p=>p[0]===q[0]&&p[1]===q[1]))P.push(q)}return P}
const explicit=[[[0,0],[1,0],[-1,0],[0,1]],[[0,0],[1,0],[-1,0],[0,1],[0,-1]],[[0,0],[6,0],[5,5],[0,6]],[[0,0],[1,0],[2,0],[-1,0],[0,1]],[[0,0],[1,1],[2,2],[-1,-1],[-2,-2],[1,-1],[-1,1]]];
for(let b=0;b<95;b++){let P=b<explicit.length?explicit[b]:stock(5+b%5),n=P.length;for(let s=0;s<n;s++){
 let L=local(P,s,[1,b%7-3]);stats.sources++;
 for(let mask=0;mask<(1<<(n-1));mask++){
  let N=L.order.filter((v,i)=>mask&(1<<i)),truth=L.direct(N),H=L.witnessHull(N),ok=L.run(H.E,H.mode,H.marker);stats.subsets++;if(truth)stats.truthRows++;
  if(H.kind==="small")stats.smallHulls++;if(H.kind==="interior"){stats.originInterior++;if(truth)stats.originInteriorTrue++}if(H.kind==="extreme"){stats.originExtreme++;if(truth)stats.originExtremeTrue++}if(H.kind==="collinear"){stats.originCollinear++;if(truth)stats.originCollinearTrue++}
  ck(ok===truth,"true hull witness completeness "+JSON.stringify({P,s,N,H,truth,ok}));
  if(N.length>=3)for(let marker of [-1,...N]){let a=L.run(N,"polygon",marker);stats.markerRuns++;if(a){stats.markerAccepts++;ck(truth,"polygon witness soundness")}}
 }
 }stats.banks++}
function triangulate(P,H){
 let T=[];for(let i=1;i+1<H.length;i++)T.push([H[0],H[i],H[i+1]]);
 for(let v=0;v<P.length;v++)if(!H.includes(v)){let i=T.findIndex(t=>t.every((a,j)=>o(P[a],P[t[(j+1)%3]],P[v])>0));ck(i>=0,"insertion triangle");let t=T[i];T.splice(i,1,[t[0],t[1],v],[t[1],t[2],v],[t[2],t[0],v])}
 return T
}
function incircle(a,b,c,p){let x=vec(p,a),y=vec(p,b),z=vec(p,c);return dot(x,x)*cr(y,z)-dot(y,y)*cr(x,z)+dot(z,z)*cr(x,y)}
function delaunay(P,H){let T=triangulate(P,H);for(let iter=0;iter<10000;iter++){
 let adj=new Map();for(let i=0;i<T.length;i++)for(let j=0;j<3;j++){let a=T[i][j],b=T[i][(j+1)%3],z=T[i][(j+2)%3],key=Math.min(a,b)+","+Math.max(a,b);if(!adj.has(key))adj.set(key,[]);adj.get(key).push({i,a,b,z})}
 let done=false;for(let pair of adj.values())if(pair.length===2){let [e,f]=pair,a=e.a,b=e.b,c=e.z,d0=f.z;if(o(P[c],P[d0],P[a])*o(P[c],P[d0],P[b])>=0)continue;if(incircle(P[a],P[b],P[c],P[d0])<=0)continue;
 let X=[c,d0,a],Y=[d0,c,b];if(o(P[X[0]],P[X[1]],P[X[2]])<0)[X[0],X[1]]=[X[1],X[0]];if(o(P[Y[0]],P[Y[1]],P[Y[2]])<0)[Y[0],Y[1]]=[Y[1],Y[0]];T[e.i]=X;T[f.i]=Y;done=true;break}
 if(!done)return T
 }throw Error("flip cap")}
function eqState(a,b){return JSON.stringify(a)===JSON.stringify(b)}
function annotationControl(P){let n=P.length,H=hull(P.map((_,i)=>i),(i,j)=>P[i][0]-P[j][0]||P[i][1]-P[j][1],(i,j,k)=>o(P[i],P[j],P[k])),T=delaunay(P,H),E=[],by=new Map(),at=P.map(()=>[]),Q=P.map((_,s)=>{
 let base;if(H.includes(s)){let i=H.indexOf(s);base=vec(P[s],P[H[(i+1)%H.length]])}else{let b=0;while(P.some((p,i)=>i!==s&&cr([1,b],vec(P[s],p))===0))b++;base=[1,b]}return local(P,s,base)});
 for(let t of T)for(let i=0;i<3;i++){let a=t[i],b=t[(i+1)%3],u=Math.min(a,b),v=Math.max(a,b),key=u+","+v;if(!by.has(key)){let e={u,v,bit:1<<E.length,c:rnd(11)-5,count:0};E.push(e);by.set(key,e);at[u].push(e);at[v].push(e)}by.get(key).count++}
 for(let s=0;s<n;s++)at[s].sort((a,b)=>Q[s].order.indexOf(a.u===s?a.v:a.u)-Q[s].order.indexOf(b.u===s?b.v:b.u));
 for(let trial=0;trial<100;trial++){let M=trial===0?(1<<E.length)-1:trial===1?0:trial<35?((1<<E.length)-1)&~(1<<rnd(E.length)):rnd(1<<E.length),annot=P.map(()=>new Map()),good=P.map(()=>true),machines=[],allTruth=true,valid=true;
  for(let s=0;s<n;s++){let L=Q[s],N=at[s].filter(e=>M&e.bit).map(e=>e.u===s?e.v:e.u),H0=L.witnessHull(N),mac=L.machine(H0.mode,H0.marker),z=mac.init;machines[s]=mac;
   for(let e of at[s]){let v=e.u===s?e.v:e.u,before=z,witness=H0.E.includes(v);ck(!witness||!!(M&e.bit),"witness purchased");z=mac.next(z,v,witness);annot[s].set(v,{before,after:z});if(!z)valid=false}
   good[s]=mac.accept(z);let truth=L.direct(N);ck(good[s]===truth,"annotated row");allTruth&&=truth;
   if(H.includes(s)){let i=H.indexOf(s),out=H[(i+1)%H.length],inc=H[(i+H.length-1)%H.length];ck(eqState(annot[s].get(out).before,mac.init),"hull initial");valid&&=mac.accept(annot[s].get(inc).after)}
  }
  for(let t of T)for(let i=0;i<3;i++){let s=t[i],a=t[(i+1)%3],b=t[(i+2)%3],A=annot[s].get(a),B=annot[s].get(b),oa=Q[s].order.indexOf(a),ob=Q[s].order.indexOf(b);
   if(oa<ob){ck(eqState(A.after,B.before),"corner glue")}else{stats.gapChecks++;ck(!H.includes(s)&&eqState(B.before,machines[s].init),"reference gap");valid&&=machines[s].accept(A.after)}stats.cornerChecks++}
  if(trial===0)ck(allTruth,"Delaunay nav full");ck(valid===allTruth,"annotation iff");stats.annotationMasks++;if(valid)stats.annotationValid++;
  let total=E.reduce((c,e)=>c+((M&e.bit)?2*e.c:0),0),parts=0;for(let t of T)for(let i=0;i<3;i++){let u=Math.min(t[i],t[(i+1)%3]),v=Math.max(t[i],t[(i+1)%3]),e=by.get(u+","+v);if(M&e.bit)parts+=2*e.c/e.count}ck(total===parts,"price");stats.priceChecks++
 }
}
for(let b=0;b<24;b++){let P=[];while(P.length<6+b%4){let q=[rnd(49)-24,rnd(49)-24];if(P.some(p=>p[0]===q[0]&&p[1]===q[1])||P.some((p,i)=>P.slice(i+1).some(r=>o(p,r,q)===0)))continue;P.push(q)}annotationControl(P)}
console.log(JSON.stringify({...stats,assertions},null,2));