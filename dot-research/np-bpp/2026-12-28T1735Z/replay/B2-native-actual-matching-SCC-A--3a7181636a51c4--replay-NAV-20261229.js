function complete(C,t){
 const keep=t.length;
 function stats(){let d=Array.from({length:3},()=>new Int32Array(C)),p=new Map();for(let e of t)for(let a=0;a<3;a++){d[a][e[a]]++;for(let b=a+1;b<3;b++){let k=a+','+b+':'+e[a]+','+e[b];p.set(k,(p.get(k)||0)+1);}}return{d,p};}
 let st=stats();if(st.d.some(a=>Array.from(a).some(x=>x>3))||[...st.p.values()].some(x=>x!==1))throw Error('partial');
 const slots=st.d.map(a=>Array.from(a).flatMap((x,i)=>Array(3-x).fill(i))),M=slots[0].length;
 if(M<=36||slots.some(a=>a.length!==M))throw Error('slots');
 for(let i=0;i<M;i++)t.push(slots.map(a=>a[i]));
 const pair=(a,b,x,y)=>a<b?a+','+b+':'+x+','+y:b+','+a+':'+y+','+x;
 let swaps=0;
 for(;;){
  st=stats();let clash=null;
  outer:for(let i=keep;i<t.length;i++)for(let a=0;a<3;a++)for(let b=a+1;b<3;b++)if(st.p.get(pair(a,b,t[i][a],t[i][b]))>1){clash=[i,b];break outer;}
  if(!clash)break;const [i,b]=clash,e=t[i];let donor=-1;
  outer:for(let j=keep;j<t.length;j++){if(i===j)continue;let f=t[j];for(let a=0;a<3;a++)if(a!==b&&(st.p.has(pair(a,b,e[a],f[b]))||st.p.has(pair(a,b,f[a],e[b]))))continue outer;donor=j;break;}
  if(donor<0)throw Error('no donor');[t[i][b],t[donor][b]]=[t[donor][b],t[i][b]];if(++swaps>10*M)throw Error('cap');
 }
 const N=3*C;st=stats();if(t.length!==N||st.d.some(a=>Array.from(a).some(x=>x!==3))||[...st.p.values()].some(x=>x!==1))throw Error('completion');
 return{C,N,keep,triples:t,swaps};
}
function nativeCheck(raw){
 const {C,N,triples:t}=raw;
 let d=Array.from({length:3},()=>new Int32Array(C)),pairs=new Set(),adj=Array.from({length:2*N},()=>[]);
 t.forEach((e,id)=>{for(let a=0;a<3;a++){
  d[a][e[a]]++;adj[a*C+e[a]].push(N+id);adj[N+id].push(a*C+e[a]);for(let b=a+1;b<3;b++){let k=a+','+b+':'+e[a]+','+e[b];if(pairs.has(k))throw Error('improper');pairs.add(k);}
 }});
 if(t.length!==N||d.some(a=>Array.from(a).some(x=>x!==3)))throw Error('degree');
 let seen=new Set([0]),q=[0];for(let i=0;i<q.length;i++)for(let v of adj[q[i]])if(!seen.has(v)){seen.add(v);q.push(v);}if(q.length!==2*N)throw Error('disconn');
}
function make(m){
 const C=4*m,N=3*C,t=[],modes=[];
 let global=[[],[]];
 for(let i=0;i<m;i++){
  global[0].push(t.length);t.push([i,i,4*i]);
  global[1].push(t.length);t.push([(i+1)%m,i,4*i+1]);
 }
 modes.push(global);
 for(let i=0;i<m;i++){
  let a=m+3*i,c=4*i,d=c+1,p=c+2,q=c+3;
  const es=[[a,a,d],[a+1,a,p],[a+1,a+1,q],[a+2,a+1,c],[a+2,a+2,p],[a,a+2,q]];
  let mm=[[],[]];for(let j=0;j<6;j++){mm[j%2].push(t.length);t.push(es[j]);}modes.push(mm);
 }
 let raw=complete(C,t);nativeCheck(raw);
 // Fixed independent relabeling and actual material order shuffle.
 let seed=(0xf2a76891^m)>>>0;function rand(){seed^=seed<<13;seed=seed>>>17;seed^=seed<<5;return seed>>>0;}
 function shuffle(a){for(let i=a.length-1;i>0;i--){let j=rand()%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
 const p=Array.from({length:3},()=>shuffle(Array.from({length:C},(_,i)=>i))),order=[...shuffle(Array.from({length:raw.keep},(_,i)=>i)),...shuffle(Array.from({length:N-raw.keep},(_,i)=>raw.keep+i))],inv=new Int32Array(N);
 order.forEach((v,i)=>inv[v]=i);
 raw.triples=order.map(i=>t[i].map((v,j)=>p[j][v]));nativeCheck(raw);
 return{raw,modes:modes.map(z=>z.map(es=>es.map(e=>inv[e])))};
}

function makeCancel(t){
 const edges=[];for(let i=0;i<t;i++)for(let j=i+1;j<t;j++)edges.push([i,j]);
 const E=edges.length,C=3*E,N=3*C,A=Array.from({length:t},()=>[]),tr=[];
 edges.forEach((e,id)=>{A[e[0]].push(id);A[e[1]].push(id);});
 let pos=0;
 for(let i=0;i<t;i++){let a=pos,d=A[i].length;pos+=d;for(let k=0;k<d;k++){let e=A[i][k];tr.push([a+k,a+k,3*e],[a+(k+1)%d,a+k,3*e+1]);}}
 if(pos!==2*E)throw Error('count');
 for(let e=0;e<E;e++)tr.push([pos+e,pos+e,3*e+1]);
 let raw=complete(C,tr);nativeCheck(raw);return raw;
}
function analyze(raw,name){
 const {C,N,keep,triples}=raw,A=Array.from({length:C},()=>[]);
 for(let e=0;e<keep;e++)A[triples[e][0]].push(e);
 const mR=new Int32Array(C).fill(-1),mL=new Int32Array(C).fill(-1);
 function aug(u,S){for(let e of A[u]){let v=triples[e][1];if(S[v])continue;S[v]=1;let old=mR[v];if(old<0||aug(triples[old][0],S)){mR[v]=e;mL[u]=e;return true;}}return false;}
 for(let u=0;u<C;u++)if(!aug(u,new Uint8Array(C)))throw Error('empty');
 const ref=[...mL],refSet=new Set(ref),ridx=new Int32Array(C);
 for(let u=0;u<C;u++)ridx[triples[ref[u]][1]]=u;
 let arc=Array.from({length:C},()=>[]);
 for(let e=0;e<keep;e++)if(!refSet.has(e))arc[triples[e][0]].push(ridx[triples[e][1]]);
 const reachable=Array.from({length:C},(_,u)=>{let S=new Set([u]),q=[u];for(let i=0;i<q.length;i++)for(let v of arc[q[i]])if(!S.has(v)){S.add(v);q.push(v);}return S;});
 let comp=new Int32Array(C).fill(-1),groups=[];
 for(let u=0;u<C;u++)if(comp[u]<0){let vs=[];for(let v=0;v<C;v++)if(reachable[u].has(v)&&reachable[v].has(u)){comp[v]=groups.length;vs.push(v);}groups.push(vs);}
 const allowed=[];for(let e=0;e<keep;e++)if(comp[triples[e][0]]===comp[ridx[triples[e][1]]])allowed.push(e);
 let variable=[],fixed=[],varId=new Int32Array(groups.length).fill(-1);
 for(let j=0;j<groups.length;j++){let es=allowed.filter(e=>comp[triples[e][0]]===j);if(es.length===groups[j].length){fixed.push(...es);continue;}varId[j]=variable.length;let L=groups[j],R=L.map(u=>triples[ref[u]][1]).sort((a,b)=>a-b),menu=[];
  function rec(k,S,M){if(k===L.length){menu.push(M);return;}for(let e of A[L[k]])if(es.includes(e)&&!S.has(triples[e][1])){let T=new Set(S);T.add(triples[e][1]);rec(k+1,T,[...M,e]);}}
  rec(0,new Set(),[]);if(menu.length!==2)throw Error('not a two-cycle');
  variable.push({L,R,es,menu,ref:L.map(u=>ref[u])});
 }
 let bank=Array.from({length:C},()=>({fixed:0,by:new Map()}));
 for(let e of allowed){let c=triples[e][2],j=varId[comp[triples[e][0]]];if(j<0)bank[c].fixed^=1;else {let b=bank[c].by;if(!b.has(j))b.set(j,[]);b.get(j).push(e);}}
 function addTerm(M,T,a){if(!a)return;let k=[...new Set(T)].sort((x,y)=>x-y).join(','),v=(M.get(k)||0n)+a;if(v)M.set(k,v);else M.delete(k);}
 function terms(T,a=1n){let M=new Map();addTerm(M,T,a);return M;}
 function mult(A,B){let M=new Map();for(let [i,a] of A)for(let [j,b] of B)addTerm(M,[...(i?i.split(',').map(Number):[]),...(j?j.split(',').map(Number):[])],a*b);return M;}
 function sr(es){let M=terms([]);for(let e of es){let E=terms([]);addTerm(E,[e],-2n);M=mult(M,E);}return M;}
 let H=new Map(),shared=new Map(),constEven=0;
 for(let c=0;c<C;c++){
  let b=bank[c],J=[...b.by.keys()].sort((x,y)=>x-y),rv=new Map(),d=new Map(),vJ=[];
  let fixedSign=b.fixed?-1n:1n;
  for(let j of J){let es=b.by.get(j),r0=es.filter(e=>refSet.has(e)).length%2?-1n:1n;
   let M=sr(es);addTerm(M,[],-r0);rv.set(j,r0);d.set(j,M);
   if(variable[j].menu.some(pm=>((es.filter(e=>pm.includes(e)).length%2)?-1n:1n)!==r0))vJ.push(j);
  }
  if(!vJ.length){let r=fixedSign;for(let x of rv.values())r*=x;if(r===1n)constEven++;}
  for(let i=0;i<vJ.length;i++)for(let k=i+1;k<vJ.length;k++){let key=vJ[i]+','+vJ[k];if(!shared.has(key))shared.set(key,[]);shared.get(key).push(c);}
  for(let mask=1;mask<(1<<J.length);mask++){
   let S=J.filter((_,i)=>(mask>>i)&1);if(S.length<2)continue;let key=S.join(','),scalar=-fixedSign,M=terms([]);
   for(let j of J)if(!S.includes(j))scalar*=rv.get(j);else M=mult(M,d.get(j));
   if(!H.has(key))H.set(key,new Map());let out=H.get(key);for(let [k,v] of M){if((scalar*v)%2n)throw Error('half');addTerm(out,k?k.split(',').map(Number):[],scalar*v/2n);}
  }
 }
 // Exact forced-term determinant sum on the relevant product SCC graph.
 function det(M){let n=M.length;if(!n)return 1n;let sg=1n,prev=1n;for(let k=0;k<n-1;k++){let i=k;while(i<n&&!M[i][k])i++;if(i===n)return 0n;if(i!==k){[M[i],M[k]]=[M[k],M[i]];sg=-sg;}let p=M[k][k];for(let a=k+1;a<n;a++){for(let b=k+1;b<n;b++){let z=M[a][b]*p-M[a][k]*M[k][b];if(z%prev)throw Error('det');M[a][b]=z/prev;}M[a][k]=0n;}prev=p;}return sg*M[n-1][n-1];}
 const sign=a=>{let s=1n;for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)if(a[i]>a[j])s=-s;return s;};
 let X=Array.from({length:keep},(_,e)=>BigInt((e*37+7)%101+1));
 function evalDet(F,S){
  let L=S.flatMap(j=>variable[j].L).sort((a,b)=>a-b),R=S.flatMap(j=>variable[j].R).sort((a,b)=>a-b),li=new Map(L.map((x,i)=>[x,i])),ri=new Map(R.map((x,i)=>[x,i]));
  let mat=Array.from({length:L.length},()=>Array(R.length).fill(0n));
  for(let e of S.flatMap(j=>variable[j].es)){let[u,v]=triples[e];mat[li.get(u)][ri.get(v)]+=X[e];}
  let value=0n;
  for(let [key,a] of F){let T=key?key.split(',').map(Number):[],P=T.map(e=>[li.get(triples[e][0]),ri.get(triples[e][1]),e]).sort((x,y)=>x[0]-y[0]),l=P.map(x=>x[0]),r=P.map(x=>x[1]),sl=new Set(l),sr=new Set(r);
   if(sl.size!==T.length||sr.size!==T.length)continue;
   let ll=Array.from({length:L.length},(_,i)=>i).filter(i=>!sl.has(i)),rr=Array.from({length:R.length},(_,i)=>i).filter(i=>!sr.has(i));
   value+=a*sign([...l,...ll])*sign([...r,...rr])*T.reduce((z,e)=>z*X[e],1n)*det(ll.map(i=>rr.map(j=>mat[i][j])));
  }return value;
 }
 function evalF(F,M){let S=new Set(M),z=0n;for(let[k,a] of F)if(!k||k.split(',').map(Number).every(e=>S.has(e)))z+=a;return z;}
 function product(S,fn){function rec(k,M){if(k===S.length){fn(M);return;}for(let pm of variable[S[k]].menu)rec(k+1,[...M,...pm]);}rec(0,[]);}
 let actualGraph=new Set(),nonzeroScopes=0,zeroFormal=0,detChecked=0,higherScopes=0;
 for(let [key,F] of H){let S=key.split(',').map(Number),L=S.flatMap(j=>variable[j].L).sort((a,b)=>a-b),R=S.flatMap(j=>variable[j].R).sort((a,b)=>a-b),ri=new Map(R.map((v,i)=>[v,i])),nz=false,want=0n;
  product(S,M=>{let a=evalF(F,M);if(a)nz=true;let order=[...M].sort((a,b)=>triples[a][0]-triples[b][0]);want+=a*sign(order.map(e=>ri.get(triples[e][1])))*M.reduce((z,e)=>z*X[e],1n);});
  let got=evalDet(F,S);if(got!==want||nz!==!!got)throw Error('fixed PIT/census');detChecked++;
  if(!nz&&F.size)zeroFormal++;
  if(nz){nonzeroScopes++;if(S.length>2)higherScopes++;for(let a=0;a<S.length;a++)for(let b=a+1;b<S.length;b++)actualGraph.add(S[a]+','+S[b]);}
 }
 let n=variable.length,K=null;for(let mask=0;mask<2**n;mask++){let ids=Array.from({length:n},(_,i)=>i).filter(i=>(mask>>i)&1);if(K&&ids.length>=K.length)continue;if([...actualGraph].every(s=>s.split(',').map(Number).some(i=>ids.includes(i))))K=ids;}
 let parity=new Set(),Qmax=-1,PMcount=0,minEven=C,cancelSets=[...shared].filter(([s])=>!actualGraph.has(s)),constEvenWitness=0;
 function score(M){let p=new Uint8Array(C);for(let e of M)p[triples[e][2]]^=1;return{Q:p.reduce((a,b)=>a+b,0),p};}
 product(Array.from({length:n},(_,i)=>i),M=>{let{Q,p}=score([...fixed,...M]);PMcount++;Qmax=Math.max(Qmax,Q);parity.add([...p].join(''));minEven=Math.min(minEven,C-Q);for(let[k,cs] of cancelSets)if(cs.every(c=>p[c]))throw Error('cancellation lower');});
 // Optimize by actual selected cover states, then additive remaining local objectives.
 let best=-1,bestPM=null;
 function choose(k,M0){
  if(k<K.length){for(let pm of variable[K[k]].menu)choose(k+1,[...M0,...pm]);return;}
  let rest=Array.from({length:n},(_,i)=>i).filter(i=>!K.includes(i)),states=new Map(rest.map(j=>[j,variable[j].ref])),base=[...fixed,...M0];
  for(let j of rest){let bestq=-1,a=null;for(let pm of variable[j].menu){let Q=score([...base,...rest.flatMap(k=>k===j?pm:states.get(k))]).Q;if(Q>bestq){bestq=Q;a=pm;}}states.set(j,a);}
  let M=[...base,...rest.flatMap(j=>states.get(j))],Q=score(M).Q;if(Q>best){best=Q;bestPM=M;}
 }
 choose(0,[]);
 if(best!==Qmax||bestPM.length!==C||new Set(bestPM.map(e=>triples[e][0])).size!==C||new Set(bestPM.map(e=>triples[e][1])).size!==C)throw Error('cover solver');
 let ct=new Uint8Array(N),p=score(bestPM).p,seen=new Set(),pack=[];
 for(let e of bestPM){let c=triples[e][2];if(p[c]&&!seen.has(c)){seen.add(c);pack.push(e);for(let j=0;j<3;j++)ct[j*C+triples[e][j]]++;}}
 if(ct.some(x=>x>1)||pack.length!==best)throw Error('backfill');
 return{name,N,C,variable:n,PMcount,parity:parity.size,syntactic:shared.size,actualGraph:actualGraph.size,nonzeroScopes,zeroFormal,detChecked,higherScopes,cover:K.length,Qmax,best,Dpack:N-3*best,minEven,constEven,cancelSets:cancelSets.length};
}
for(let t of [5,6,8])text(analyze(makeCancel(t),'cancel-K'+t));
text(analyze(make(10).raw,'XOR-star-10'));
