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
function affineControl(raw,name){
  const {C,N,keep,triples}=raw;
  const A=Array.from({length:C},()=>[]);
  for(let e=0;e<keep;e++)A[triples[e][0]].push(e);
  const mR=new Int32Array(C).fill(-1),mL=new Int32Array(C).fill(-1);
  function aug(u,seen){for(let e of A[u]){let v=triples[e][1];if(seen[v])continue;seen[v]=1;let old=mR[v];if(old<0||aug(triples[old][0],seen)){mL[u]=e;mR[v]=e;return true;}}return false;}
  for(let u=0;u<C;u++)if(!aug(u,new Uint8Array(C)))throw Error('no PM');
  const ref=[...mL],refSet=new Set(ref),refRight=new Int32Array(C);
  for(let u=0;u<C;u++)refRight[triples[ref[u]][1]]=u;
  const score=es=>{let q=new Uint8Array(C);for(let e of es)q[triples[e][2]]^=1;return Array.from(q).reduce((a,b)=>a+b,0);},Q0=score(ref);
  function actualPM(es){let L=new Set(),R=new Set();for(let e of es){if(e<0||e>=keep)return false;L.add(triples[e][0]);R.add(triples[e][1]);}return es.length===C&&L.size===C&&R.size===C;}
  if(!actualPM(ref))throw Error('bad ref');
  const arcs=[];for(let e=0;e<keep;e++)if(!refSet.has(e))arcs.push({e,u:triples[e][0],v:refRight[triples[e][1]]});
  const DA=Array.from({length:C},()=>[]);for(let i=0;i<arcs.length;i++)DA[arcs[i].u].push(i);
  function path(u,v,allowed=null){
    const Q=[u],prev=new Int32Array(C).fill(-2);prev[u]=-1;
    for(let i=0;i<Q.length;i++){if(Q[i]===v)break;for(let e of DA[Q[i]])if(!allowed||allowed.has(e)){let w=arcs[e].v;if(prev[w]===-2){prev[w]=e;Q.push(w);}}}
    if(prev[v]===-2)return null;const out=[];for(let w=v;w!==u;){let e=prev[w];out.push(e);w=arcs[e].u;}return out.reverse();
  }
  const allowedA=new Set();for(let i=0;i<arcs.length;i++)if(path(arcs[i].v,arcs[i].u)!==null)allowedA.add(i);
  const allowedE=new Set(ref);for(let i of allowedA)allowedE.add(arcs[i].e);
  const comp=new Int32Array(C).fill(-1),roots=[];
  for(let i=0;i<C;i++)if(comp[i]<0){
    let k=roots.length;roots.push(i);
    for(let j=0;j<C;j++)if(path(i,j,allowedA)!==null&&path(j,i,allowedA)!==null)comp[j]=k;
  }
  const fw=Array.from({length:C},(_,v)=>path(roots[comp[v]],v,allowedA)),bw=Array.from({length:C},(_,v)=>path(v,roots[comp[v]],allowedA));
  const cache=new Map(),cycles=[],coef=new Map(),w=new Int32Array(keep);
  function decompose(W){
    if(!W.length)return [];
    let vs=[arcs[W[0]].u],es=[],out=[];
    for(let e of W){
      const a=arcs[e];if(vs.at(-1)!==a.u)throw Error('walk');
      let j=vs.indexOf(a.v);
      if(j<0){es.push(e);vs.push(a.v);}else{out.push([...es.slice(j),e]);es=es.slice(0,j);vs=vs.slice(0,j+1);}
    }
    if(es.length)throw Error('walk not closed');
    return out;
  }
  function cycleID(es){
    const key=[...es].sort((a,b)=>a-b).join(',');if(cache.has(key))return cache.get(key);
    let M=[...ref];for(let i of es){let a=arcs[i];M[a.u]=a.e;}
    if(!actualPM(M))throw Error('actual cycle switch');
    const id=cycles.length;cycles.push({M,delta:score(M)-Q0,es});cache.set(key,id);return id;
  }
  let maxWeight=0;
  for(let i of allowedA){
    const a=arcs[i],W1=[...fw[a.u],i,...bw[a.v]],W2=[...fw[a.v],...bw[a.v]],map=new Map();
    for(let C of decompose(W1)){let j=cycleID(C);map.set(j,(map.get(j)||0)+1);}
    for(let C of decompose(W2)){let j=cycleID(C);map.set(j,(map.get(j)||0)-1);}
    let z=0;for(let [j,m] of map)z+=m*cycles[j].delta;
    w[a.e]=z;coef.set(a.e,map);maxWeight=Math.max(maxWeight,Math.abs(z));
  }
  if(maxWeight>4*C*C)throw Error('bounded integer potential');
  const predicted=M=>Q0+M.reduce((a,e)=>a+w[e],0);
 return {Q0,w:[...w],ref,cycles,coef,predicted};
}
function make(t){
 let E=[];for(let i=0;i<t;i++)for(let j=i+1;j<t;j++)E.push([i,j]);
 let C=2*E.length,N=3*C,tr=[],inc=Array.from({length:t},()=>[]);
 E.forEach((e,k)=>{inc[e[0]].push([k,0]);inc[e[1]].push([k,1]);});
 let pos=0;
 for(let i=0;i<t;i++){let a=pos,d=inc[i].length;pos+=d;for(let j=0;j<d;j++){let[e,b]=inc[i][j];tr.push([a+j,a+j,2*e+b],[a+(j+1)%d,a+j,2*e+(1-b)]);}}
 if(pos!==C||tr.length!==2*C)throw Error('count');
 let raw=complete(C,tr);nativeCheck(raw);
 // fixed blind relabel and material reorder.
 let sd=(0x6a8ad3c9^t)>>>0;function rand(){sd^=sd<<13;sd=sd>>>17;sd^=sd<<5;return sd>>>0;}
 function shuffle(a){for(let i=a.length-1;i>0;i--){let j=rand()%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
 let perms=Array.from({length:3},()=>shuffle(Array.from({length:C},(_,i)=>i))),order=[...shuffle(Array.from({length:raw.keep},(_,i)=>i)),...shuffle(Array.from({length:N-raw.keep},(_,i)=>raw.keep+i))];
 raw.triples=order.map(e=>tr[e].map((v,j)=>perms[j][v]));nativeCheck(raw);return raw;
}
function parse(raw){
 const {C,keep,triples}=raw,A=Array.from({length:C},()=>[]);for(let e=0;e<keep;e++)A[triples[e][0]].push(e);
 let mR=new Int32Array(C).fill(-1),mL=new Int32Array(C).fill(-1);
 function aug(u,S){for(let e of A[u]){let v=triples[e][1];if(S[v])continue;S[v]=1;let old=mR[v];if(old<0||aug(triples[old][0],S)){mR[v]=e;mL[u]=e;return true;}}return false;}
 for(let u=0;u<C;u++)if(!aug(u,new Uint8Array(C)))throw Error('PM');
 let r=new Int32Array(C);for(let u=0;u<C;u++)r[triples[mL[u]][1]]=u;
 let arcs=Array.from({length:C},()=>[]);for(let e=0;e<keep;e++)if(e!==mL[triples[e][0]])arcs[triples[e][0]].push(r[triples[e][1]]);
 let reach=Array.from({length:C},(_,u)=>{let S=new Set([u]),Q=[u];for(let i=0;i<Q.length;i++)for(let v of arcs[Q[i]])if(!S.has(v)){S.add(v);Q.push(v);}return S;});
 let comp=new Int32Array(C).fill(-1),groups=[];
 const sign=a=>{let z=1n;for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)if(a[i]>a[j])z=-z;return z;};
 for(let u=0;u<C;u++)if(comp[u]<0){let L=[];for(let v=0;v<C;v++)if(reach[u].has(v)&&reach[v].has(u)){comp[v]=groups.length;L.push(v);}let es=Array.from({length:keep},(_,e)=>e).filter(e=>L.includes(triples[e][0])&&L.includes(r[triples[e][1]])),R=L.map(u=>triples[mL[u]][1]).sort((a,b)=>a-b),menu=[];
  function rec(k,S,M){if(k===L.length){menu.push(M);return;}for(let e of A[L[k]])if(es.includes(e)&&!S.has(triples[e][1])){let T=new Set(S);T.add(triples[e][1]);rec(k+1,T,[...M,e]);}}
  rec(0,new Set(),[]);if(menu.length!==2)throw Error('two mode');groups.push({L,R,es,menu});
 }
 let Ecomp=new Int32Array(keep),Emode=new Int32Array(keep).fill(-1);
 groups.forEach((G,j)=>G.menu.forEach((M,k)=>M.forEach(e=>{if(Emode[e]>=0)throw Error('overlap');Ecomp[e]=j;Emode[e]=k;})));
 // Actual local color parity relation acquisition, no source orientation.
 let by=Array.from({length:C},()=>[]);for(let e=0;e<keep;e++)by[triples[e][2]].push(e);
 let adj=Array.from({length:groups.length},()=>[]);
 for(let es of by){if(es.length!==2||Ecomp[es[0]]===Ecomp[es[1]])throw Error('color pattern');let [e,f]=es,i=Ecomp[e],j=Ecomp[f],b=1^Emode[e]^Emode[f];adj[i].push([j,b]);adj[j].push([i,b]);}
 let orientation=new Int32Array(groups.length).fill(-1);for(let i=0;i<groups.length;i++)if(orientation[i]<0){orientation[i]=0;let Q=[i];for(let z=0;z<Q.length;z++)for(let[v,b] of adj[Q[z]]){let k=orientation[Q[z]]^b;if(orientation[v]<0){orientation[v]=k;Q.push(v);}else if(orientation[v]!==k)throw Error('orientation');}}
 // Derivation: local edge parity is 1 iff z_i==Emode[e]; xor equals z_i xor z_j xor Emode[e] xor Emode[f].
 for(let i=0;i<groups.length;i++)if(orientation[i]){let G=groups[i];[G.menu[0],G.menu[1]]=[G.menu[1],G.menu[0]];for(let e of G.es)Emode[e]^=1;}
 let X=Array.from({length:keep},(_,e)=>BigInt((37*e+11)%97+1));
 groups.forEach(G=>{let ri=new Map(G.R.map((v,i)=>[v,i]));G.W=G.menu.map(M=>sign(M.map(e=>ri.get(triples[e][1])))*M.reduce((a,e)=>a*X[e],1n));});
 return{groups,Ecomp,Emode};
}
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t;}return a;},
rat=(a,b=1n)=>{if(!b)throw Error('div');if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];},
sub=(a,b)=>rat(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]),zero=a=>!a[0];
function nullspace(rows,d){
 let B=rows.map(r=>r.map(x=>rat(x))),piv=[],k=0;
 for(let col=0;col<d;col++){let i=k;while(i<B.length&&zero(B[i][col]))i++;if(i===B.length)continue;[B[i],B[k]]=[B[k],B[i]];let a=B[k][col];B[k]=B[k].map(x=>div(x,a));for(let j=0;j<B.length;j++)if(j!==k&&!zero(B[j][col])){let z=B[j][col];B[j]=B[j].map((x,b)=>sub(x,mul(z,B[k][b])));}piv.push(col);k++;}
 let out=[];for(let j=0;j<d;j++)if(!piv.includes(j)){let v=Array.from({length:d},()=>rat(0n));v[j]=rat(1n);for(let a=0;a<k;a++)v[piv[a]]=rat(-B[a][j][0],B[a][j][1]);let D=1n;for(let x of v)D=D/gcd(D,x[1])*x[1];let c=v.map(x=>x[0]*(D/x[1])),g=c.reduce(gcd,0n);c=c.map(x=>x/g);if(c.find(x=>x)!==abs(c.find(x=>x)))c=c.map(x=>-x);out.push(c);}
 return{rank:k,basis:out};
}
function run(t){
 let raw=make(t),{C,N,keep,triples}=raw,{groups,Ecomp,Emode}=parse(raw),K=2n**100n+13n;
 if(groups.length!==t)throw Error('component count');
 let markers=groups.map(G=>G.menu[1][0]),feat=(h,q)=>[1n,BigInt(q),h,h*BigInt(q),h*h,h*h*BigInt(q)];
 function score(M){let q=new Uint8Array(C);for(let e of M)q[triples[e][2]]^=1;return{Q:q.reduce((a,b)=>a+b,0),p:Array.from(q).join('')};}
 function values(modes){let M=groups.flatMap((G,i)=>G.menu[modes[i]]),h=K*BigInt(modes.reduce((a,b)=>a+b,0)),{Q,p}=score(M);return{M,h,Q,p};}
 function addTerm(F,T,c){if(!c)return;let key=[...new Set(T)].sort((a,b)=>a-b).join(','),v=(F.get(key)||0n)+c;if(v)F.set(key,v);else F.delete(key);}
 const constant=c=>{let F=new Map();addTerm(F,[],c);return F;};
 function pmul(A,B){
  let F=new Map();for(let [ak,a] of A)for(let[bk,b] of B){let T=[...new Set([...(ak?ak.split(',').map(Number):[]),...(bk?bk.split(',').map(Number):[])])],mode=new Map(),ok=true;for(let e of T){let j=Ecomp[e],v=Emode[e];if(mode.has(j)&&mode.get(j)!==v){ok=false;break;}mode.set(j,v);}if(ok)addTerm(F,T,a*b);}return F;
 }
 let hP=new Map();for(let e of markers)addTerm(hP,[e],K);
 let QP=new Map(),U=Array.from({length:C},()=>[]);for(let e=0;e<keep;e++)U[triples[e][2]].push(e);
 for(let es of U)for(let mask=1;mask<(1<<es.length);mask++){let T=es.filter((_,i)=>(mask>>i)&1);addTerm(QP,T,(-2n)**BigInt(T.length-1));}
 let h2=pmul(hP,hP),features=[constant(1n),QP,hP,pmul(hP,QP),h2,pmul(h2,QP)];
 function poly(c){let F=new Map();for(let i=0;i<c.length;i++)if(c[i])for(let[k,v] of features[i])addTerm(F,k?k.split(',').map(Number):[],c[i]*v);return F;}
 // Determinant product over the actual complete two-mode SCC menus. Each forced term restricts actual modes.
 function evalP(F,fixed){
  let sum=0n;
  for(let [k,c] of F){let d=[...fixed],ok=true;for(let e of k?k.split(',').map(Number):[]){let i=Ecomp[e],v=Emode[e];if(d[i]>=0&&d[i]!==v){ok=false;break;}d[i]=v;}
   if(ok){let z=c;for(let i=0;i<t;i++)z*=d[i]<0?groups[i].W[0]+groups[i].W[1]:groups[i].W[d[i]];sum+=z;}
  }return sum;
 }
 let rows=[],log=[],basis=null;let all=[];
 for(let mask=0;mask<2**t;mask++){let modes=Array.from({length:t},(_,i)=>(mask>>i)&1),z=values(modes),W=modes.reduce((a,b,i)=>a*groups[i].W[b],1n);if(z.Q!==C-2*(Number(z.h/K))*(t-Number(z.h/K)))throw Error('formula');all.push({...z,modes,W});}
 for(;;){
  let b=nullspace(rows,6),grow=false;basis=b.basis;
  for(let c of basis){
   let F=poly(c),v=evalP(F,Array(t).fill(-1)),want=all.reduce((a,z)=>a+z.W*feat(z.h,z.Q).reduce((u,x,i)=>u+x*c[i],0n),0n);
   if(v!==want)throw Error('PIT');
   if(v){let d=Array(t).fill(-1);for(let i=0;i<t;i++){d[i]=0;if(!evalP(F,d))d[i]=1;if(!evalP(F,d))throw Error('extract');}let z=values(d),r=feat(z.h,z.Q);if(!r.reduce((a,x,i)=>a+x*c[i],0n))throw Error('false witness');rows.push(r);log.push({rank:b.rank,terms:F.size,h:z.h.toString(),Q:z.Q});grow=true;break;}
   if(all.some(z=>feat(z.h,z.Q).reduce((a,x,i)=>a+x*c[i],0n)))throw Error('false zero');
  }
  if(!grow){log.push({rank:b.rank,nullity:basis.length,allZero:true});break;}
 }
 if(basis.length!==1)throw Error('relation dimension');
 const c=basis[0],at=(x,q)=>feat(x,q).reduce((a,v,i)=>a+v*c[i],0n);
 function sqrt(a){if(a<0n)return null;let lo=0n,hi=1n;while(hi*hi<a)hi*=2n;while(lo+1n<hi){let m=(lo+hi)/2n;if(m*m<=a)lo=m;else hi=m;}if(hi*hi===a)return hi;if(lo*lo===a)return lo;return null;}
 function roots(q){let a=c[4]+c[5]*BigInt(q),b=c[2]+c[3]*BigInt(q),d=c[0]+c[1]*BigInt(q);let out=[];
  if(!a){if(!b){if(!d)throw Error('horizontal');return out;}if((-d)%b===0n)out.push(-d/b);return out;}
  let s=sqrt(b*b-4n*a*d);if(s===null)return out;let den=2n*a;for(let z of [-b+s,-b-s])if(z%den===0n)out.push(z/den);return [...new Set(out)];
 }
 let T=[...new Set(Array.from({length:C+1},(_,q)=>roots(q)).flat())],VT=new Map();
 for(let x of T){let list=Array.from({length:C+1},(_,q)=>q).filter(q=>!at(x,q));if(list.length>1)throw Error('vertical');VT.set(x,list);}
 if(all.some(z=>!T.includes(z.h)||!VT.get(z.h).includes(z.Q)))throw Error('actual values missing');
 const mod=(a,p)=>Number((a%BigInt(p)+BigInt(p))%BigInt(p));function prime(a){if(a<2)return false;for(let d=2;d*d<=a;d++)if(a%d===0)return false;return true;}
 let p=2;while(!prime(p)||new Set(T.map(x=>mod(x,p))).size!==T.length)p++;
 // Cost-filtered determinant product via cyclic coefficient convolution.
 function costCoeff(target,fixed){let D=Array(p).fill(0n);D[0]=1n;for(let i=0;i<t;i++){let A=Array(p).fill(0n);for(let k=0;k<p;k++)for(let b=0;b<2;b++)if(fixed[i]<0||fixed[i]===b)A[(k+b*mod(K,p))%p]+=D[k]*groups[i].W[b];D=A;}return D[target];}
 let found=[],costChecks=0;for(let x of T){let target=mod(x,p),v=costCoeff(target,Array(t).fill(-1)),want=all.filter(z=>z.h===x).reduce((a,z)=>a+z.W,0n);if(v!==want)throw Error('slice');costChecks++;if(VT.get(x).includes(C)&&v){let d=Array(t).fill(-1);for(let i=0;i<t;i++){d[i]=0;if(!costCoeff(target,d))d[i]=1;if(!costCoeff(target,d))throw Error('no coefficient');}let z=values(d);if(z.h!==x||z.Q!==C)throw Error('target');let ct=new Uint8Array(N);for(let e of z.M)for(let k=0;k<3;k++)ct[k*C+triples[e][k]]++;if(ct.some(x=>x!==1))throw Error('raw');found.push({h:x.toString(),D:0});}}
 let cand=affineControl(raw,'root'),res=new Set(all.map(z=>z.Q-cand.predicted(z.M))),parity=new Set(all.map(z=>z.p));
 if(found.length!==2||parity.size!==2**(t-1)||res.size<Math.ceil((t+1)/2))throw Error('strict');
 text({t,N,C,keep,repair:raw.swaps,PMs:all.length,parity:parity.size,freshResidues:res.size,profileCover:t-1,K:K.toString(),relation:c.map(x=>x.toString()),learn:log,Tsize:T.length,p,costChecks,found});
}
run(7);run(8);run(10);
