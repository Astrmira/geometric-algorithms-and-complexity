// Fixed analytic native main/local-cycle carrier for far-support core acquisition.
// No external stock, no high-girth lift. Independent relabelled odd-chain parser.
function build(m){
  if(m%4)throw Error('m multiple4');const k=m,q=m/4, main=[],f=[],g=[],h=[],macro=[];let n=3*m;
  for(let i=0;i<m;i++){const e={u:i,v:(i+1)%m};main.push(e);macro.push(e);}
  for(let i=0;i<m;i++){
    let a=m+2*i,b=a+1;
    f.push({u:i,v:a});g.push({u:a,v:b});h.push({u:b,v:i});macro.push(f[i],g[i],h[i]);
  }
  for(let e of macro){e.a=n++;e.b=n++;}
  const C0=n,C=C0+2*q;if(C0!==11*m)throw Error('vertex count');
  const triples=[];
  for(let i=0;i<C0;i++)triples.push([i,i,i]);for(let j=0;j<q;j++){let c=C0+2*j,d=c+1,e=2*q+j;triples.push([c,c,c],[d,d,e]);}
  for(let e of macro){
    let col=e.v,left=e.b,right=e.a;
    if(main.includes(e)&&e.v>=2*q&&e.v<3*q)col=C0+2*(e.v-2*q)+1;
    else if(f.includes(e)){
      let i=f.indexOf(e);
      if(i<2*q){left=C0+2*Math.floor(i/2);right=left+1;}
      else col=g[i].b;
    }
    triples.push([e.u,e.a,left],[e.a,e.b,col],[e.b,e.v,right]);
  }
  const keep=triples.length,old=keep;
  if(keep!==23*m+2*q)throw Error('retained count');
  const pair=(u,v,a,b)=>u+','+v+':'+a+','+b;
  function stats(){
    const deg=Array.from({length:3},()=>new Int32Array(C)),pairs=new Map();
    for(let e of triples){for(let u=0;u<3;u++)deg[u][e[u]]++;for(let u=0;u<3;u++)for(let v=u+1;v<3;v++){let z=pair(u,v,e[u],e[v]);pairs.set(z,(pairs.get(z)||0)+1);}}
    return {deg,pairs};
  }
  let st=stats();
  if(st.deg.flatMap(a=>Array.from(a)).some(x=>x>3)||[...st.pairs.values()].some(x=>x!==1))throw Error('improper partial');
  const slots=st.deg.map(a=>Array.from(a).flatMap((v,i)=>Array(3-v).fill(i))),M=slots[0].length;
  if(M!==10*m+4*q||M<=36||slots.some(a=>a.length!==M))throw Error('deficit');
  for(let i=0;i<M;i++)triples.push(slots.map(a=>a[i]));
  let swaps=0;
  function has(u,v,a,b,pairs){return u<v?pairs.has(pair(u,v,a,b)):pairs.has(pair(v,u,b,a));}
  for(;;){
    const s=stats();let clash=null;
    outer:for(let i=old;i<triples.length;i++){
      let e=triples[i];for(let u=0;u<3;u++)for(let v=u+1;v<3;v++)if(s.pairs.get(pair(u,v,e[u],e[v]))>1){clash=[i,v];break outer;}
    }
    if(!clash)break;
    const [i,v]=clash,e=triples[i];let j=-1;
    outer:for(let k=old;k<triples.length;k++){
      let f=triples[k];if(i===k)continue;
      for(let u=0;u<3;u++)if(u!==v&&(has(u,v,e[u],f[v],s.pairs)||has(u,v,f[u],e[v],s.pairs)))continue outer;
      j=k;break;
    }
    if(j<0)throw Error('completion donor');
    [triples[i][v],triples[j][v]]=[triples[j][v],triples[i][v]];if(++swaps>10*M)throw Error('swap cap');
  }
  const N=3*C;
  st=stats();if(triples.length!==N||st.deg.flatMap(a=>Array.from(a)).some(x=>x!==3)||[...st.pairs.values()].some(x=>x!==1))throw Error('cubic/proper');
  const adj=Array.from({length:2*N},()=>[]);
  for(let e=0;e<N;e++)for(let c=0;c<3;c++){let u=c*C+triples[e][c];adj[u].push(N+e);adj[N+e].push(u);}
  const Q=[0],seen=new Set(Q);for(let i=0;i<Q.length;i++)for(let v of adj[Q[i]])if(!seen.has(v)){seen.add(v);Q.push(v);}
  if(seen.size!==2*N)throw Error('native disconnected');
  // Fixed independent class relabelings and within-face / forbidden material order scrambling.
  let sd=0x73daa263;const rand=()=>{sd^=sd<<13;sd^=sd>>>17;sd^=sd<<5;return sd>>>0;};
  function shuffle(a){for(let i=a.length-1;i>0;i--){let j=rand()%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
  const perms=Array.from({length:3},()=>shuffle(Array.from({length:C},(_,i)=>i)));
  const perm=triples.map(e=>e.map((x,i)=>perms[i][x]));
  return {m,k,q,C,N,keep,swaps,triples:[...shuffle(perm.slice(0,keep)),...shuffle(perm.slice(keep))]};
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
function expandC5(){
 const cols=[[[0,0],[1,1],[2,3]],[[0,1],[2,2],[3,3]],[[0,4],[3,2],[4,0]],[[1,0],[3,4],[4,3]],[[1,2],[2,1],[4,4]]];
 let C=5,t=[],paths=[],baseE=[];
 for(let u=0;u<5;u++)for(let v=0;v<5;v++)if([0,1,4].includes((v-u+5)%5)){
  let c=cols.findIndex(es=>es.some(([x,y])=>x===u&&y===v)),a=C;C+=4;
  let L=[u,a,a+1,a+2,a+3],R=[a,a+1,a+2,a+3,v],color=[a,a+2,a+1,a+3,c,a,a+2,a+1,a+3],ids=[];
  for(let i=0;i<5;i++){ids.push(t.length);t.push([L[i],R[i],color[2*i]]);if(i<4){ids.push(t.length);t.push([L[i+1],R[i],color[2*i+1]]);}}
  paths.push(ids);baseE.push([u,v,c]);
 }
 if(C!==65||t.length!==135)throw Error('count');
 let raw=complete(C,t);nativeCheck(raw);
 const PMs=[];function rec(u,rs,M){if(u===5){PMs.push(M);return;}for(let i=0;i<baseE.length;i++){let e=baseE[i];if(e[0]!==u||rs.has(e[1]))continue;let rr=new Set(rs);rr.add(e[1]);rec(u+1,rr,[...M,i]);}}rec(0,new Set(),[]);
 const expand=M=>paths.flatMap((p,j)=>p.filter((_,i)=>((i%2===0)===M.includes(j))));
 const score=M=>{let q=new Uint8Array(C);for(let e of M)q[raw.triples[e][2]]^=1;return q.reduce((a,b)=>a+b,0);};
 const cand=affineControl(raw,'expandedC5'),S=new Set();
 let rows=[];
 for(let M of PMs){
  let A=expand(M),Q=score(A),G=cand.predicted(A),F=Q-G;
  if(A.length!==C||new Set(A.map(e=>raw.triples[e][0])).size!==C||new Set(A.map(e=>raw.triples[e][1])).size!==C)throw Error('expanded PM');
  let baseScore=Array.from({length:5},(_,c)=>M.filter(e=>baseE[e][2]===c).length%2).reduce((a,b)=>a+b,0);
  if(Q!==baseScore+60)throw Error('Q shift');
  S.add(F);rows.push({Q,G,F});
 }
 return {raw,paths,PMs,expand,cand,S:[...S].sort((a,b)=>a-b),rows};
}

function combine(A,B){
 const C=A.C+B.C,N=3*C,off=B.triples.map(e=>e.map(x=>x+A.C));
 let t=[...A.triples.slice(0,A.keep).map(e=>[...e]),...off.slice(0,B.keep),...A.triples.slice(A.keep).map(e=>[...e]),...off.slice(B.keep)];
 const keep=A.keep+B.keep,i=keep,j=keep+A.N-A.keep;
 if(i>=t.length||j>=t.length)throw Error('forbidden endpoints');
 [t[i][0],t[j][0]]=[t[j][0],t[i][0]];
 let raw={C,N,keep,triples:t};
 nativeCheck(raw);return raw;
}
function enumPM(raw,fn,cap=100000){
 const {C,keep,triples}=raw,A=Array.from({length:C},()=>[]),B=Array.from({length:C},()=>[]);
 for(let e=0;e<keep;e++){A[triples[e][0]].push(e);B[triples[e][1]].push(e);}
 let L=new Uint8Array(C),R=new Uint8Array(C),M=[],count=0,nodes=0;
 function rec(){
  if(++nodes>10000000)throw Error('node cap');
  if(M.length===C){if(++count>cap)throw Error('cap');fn([...M]);return;}
  let best=null;
  for(let i=0;i<C;i++)if(!L[i]){let es=A[i].filter(e=>!R[triples[e][1]]);if(!es.length)return;if(!best||es.length<best.length)best=es;if(best.length===1)break;}
  if(best.length>1)for(let j=0;j<C;j++)if(!R[j]){let es=B[j].filter(e=>!L[triples[e][0]]);if(!es.length)return;if(es.length<best.length)best=es;if(best.length===1)break;}
  for(let e of best){let[u,v]=triples[e];if(L[u]||R[v])throw Error('matching');L[u]=R[v]=1;M.push(e);rec();M.pop();L[u]=R[v]=0;}
 }
 rec();return {count,nodes};
}
function score(raw,M){let o=new Uint8Array(raw.C);for(let e of M)o[raw.triples[e][2]]^=1;return {Q:o.reduce((a,b)=>a+b,0),parity:Array.from(o).join('')};}
const exp=expandC5();
for(let m of [4,8,12]){
 const B=build(m),raw=combine(exp.raw,B),cand=affineControl(raw,'combined'),candB=affineControl(B,'B');
 let S=new Set(),parity=new Set(),Qmax=0,Gmax=-1e9,qAtGmax=new Set(),Bscore=new Set(),bm=0,br=enumPM(B,M=>{
  let {Q,parity:p}=score(B,M);if(candB.predicted(M)!==Q)throw Error('B nonaffine');
  Bscore.add(p);
  for(let M0 of exp.PMs){
   let A=exp.expand(M0),full=[...A,...M.map(e=>e+exp.raw.keep)],s=score(raw,full),g=cand.predicted(full);
   if(g!==exp.cand.predicted(A)+candB.predicted(M))throw Error('fresh separable candidate');
   S.add(s.Q-g);parity.add(s.parity);Qmax=Math.max(Qmax,s.Q);
   if(g>Gmax){Gmax=g;qAtGmax=new Set([s.Q]);}else if(g===Gmax)qAtGmax.add(s.Q);
   if(s.Q===raw.C){let cnt=new Uint8Array(raw.N);for(let e of full)for(let k=0;k<3;k++)cnt[k*raw.C+raw.triples[e][k]]++;if(cnt.some(x=>x!==1))throw Error('raw target');bm++;}
  }
 });
 if(br.count!==2**m+1||Bscore.size!==br.count||S.size!==2||![...S].includes(-2)||![...S].includes(0)||Qmax!==raw.C||!bm)throw Error('proof mismatch');
 text({m,N:raw.N,C:raw.C,keep:raw.keep,componentsPMproduct:13*br.count,Bparity:Bscore.size,fullParity:parity.size,actualResidual:[...S].sort((a,b)=>a-b),Qmax,Gmax,qAtGmax:[...qAtGmax].sort((a,b)=>a-b),targetPMcount:bm,bnodes:br.nodes,weightsMax:Math.max(...cand.w.map(Math.abs))});
}
