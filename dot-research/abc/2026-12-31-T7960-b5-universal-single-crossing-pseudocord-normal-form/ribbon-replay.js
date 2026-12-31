'use strict';const ck=(b,m)=>{if(!b)throw Error(m||'assert')};
function orderedRot(faces){let R={};for(let f of faces)for(let i=0;i<f.length;i++){let p=f[(i+f.length-1)%f.length],v=f[i],q=f[(i+1)%f.length];(R[v]??=new Map);ck(!R[v].has(p));R[v].set(p,q)}
 let S={};for(let v of Object.keys(R)){let m=R[v],p=m.keys().next().value,q=p,L=[];do{ck(m.has(q)&&!L.includes(q));L.push(q);q=m.get(q)}while(q!==p);ck(L.length===m.size);S[v]=L}return S}
function fanBase(h,counts){
 let E=[],old=[],outside=[];for(let i=0;i<h;i++){let j=(i+1)%h;E.push([i,0,j,0])}for(let j=2;j<h-1;j++)E.push([0,0,j,0]);
 let F=[];for(let i=1;i<h-1;i++)F.push([0,i,i+1]);let N=h;for(let i=h-1;i>=0;i--){outside.push(i);for(let k=0;k<counts[i];k++){let j=N++;E.push([i,1,j,0]);outside.push(j,i);old.push(j)}}F.push(outside);
 return {h,N,E,R:orderedRot(F),old}
}
let seed=0x1234567;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function treeBase(h,rep){
 let E=[],R=Array.from({length:h},()=>[[],[]]);let N=h;
 function edge(a,s,b,t){E.push([a,s,b,t]);R[a][s].push(b);R[b][t].push(a)}
 for(let i=1;i<h;i++){let p=rnd(i);edge(p,rnd(2),i,rnd(2))}
 for(let i=0;i<h;i++)for(let j=0,k=1+rnd(3);j<k;j++){let v=N++;R.push([[],[]]);edge(i,rnd(2),v,0)}
 let rot={};for(let i=0;i<N;i++){let S=[];for(let Z of R[i]){for(let j=Z.length-1;j>0;j--){let k=rnd(j+1),x=Z[k];Z[k]=Z[j];Z[j]=x}S.push(...Z)}if(rep%2)for(let j=S.length-1;j>0;j--){let k=rnd(j+1),x=S[k];S[k]=S[j];S[j]=x}rot[i]=S}
 let a=h,b=rot[a][0],p=a,q=b,old=[],seen=new Set;do{if(p>=h)old.push(p);let L=rot[q],r=L[(L.indexOf(p)+1)%L.length];let z=p+','+q;ck(!seen.has(z));seen.add(z);p=q;q=r}while(p!==a||q!==b);
 ck(old.length===N-h&&new Set(old).size===old.length&&seen.size===2*E.length);return {h,N,E,R:rot,old}
}
function expandAudit(G){
 let {h,N,E,R,old}=G,lookup=new Map,origComp=new Map,port=new Map,parts=[],rot={},wires=[],matches=[],stateToQ=new Map;
 const key=(a,b)=>a<b?a+','+b:b+','+a,phys=(v,i,s)=>'p'+v+'_'+i+'_'+s,neg=x=>x.startsWith('o')?'z'+x.slice(1):x.startsWith('z')?'o'+x.slice(1):x.slice(0,-1)+(x.endsWith('0')?'1':'0');
 for(let [a,s,b,t]of E)lookup.set(key(a,b),{a,s,b,t});
 const sign=(v,w)=>{let e=lookup.get(key(v,w));return e.a===v?e.s:e.t};
 let expanded=0,merged=0,maxCopies=0;
 for(let v=0;v<h;v++){
   let L=R[v],both=L.some(w=>sign(v,w)===0)&&L.some(w=>sign(v,w)===1),runs=[];
   if(both){let k=L.findIndex((w,i)=>sign(v,w)===0&&sign(v,L[(i+L.length-1)%L.length])===1);ck(k>=0);let Q=L.slice(k).concat(L.slice(0,k));for(let w of Q){let s=sign(v,w);if(!runs.length||runs.at(-1).s!==s)runs.push({s,W:[]});runs.at(-1).W.push(w)}}else {runs=[{s:0,W:L.filter(w=>sign(v,w)===0)},{s:1,W:L.filter(w=>sign(v,w)===1)}]}
   ck(runs.length%2===0&&runs.every((r,i)=>r.s===i%2));let k=runs.length/2;expanded+=k;merged+=+(k>1);maxCopies=Math.max(maxCopies,k);
   for(let i=0;i<k;i++){let p=phys(v,i,0),q=phys(v,i,1);matches.push([p,q]);stateToQ.set(p,2*v);stateToQ.set(q,2*v+1);if(k>1)wires.push([q,phys(v,(i+1)%k,0)]);for(let w of runs[2*i].W)port.set(v+','+w,p);for(let w of runs[2*i+1].W)port.set(v+','+w,q)}
   parts[v]={k,runs}
 }
 for(let v=h;v<N;v++){stateToQ.set('o'+v,2*v);stateToQ.set('z'+v,2*v+1);for(let w of R[v])port.set(v+','+w,'o'+v)}
 for(let [a,s,b,t]of E)wires.push([port.get(a+','+b),port.get(b+','+a)]);
 for(let v=0;v<h;v++){let {k,runs}=parts[v];
   if(k===1){let p=phys(v,0,0),q=phys(v,0,1);rot[p]=runs[0].W.map(w=>port.get(w+','+v)).concat(q);rot[q]=runs[1].W.map(w=>port.get(w+','+v)).concat(p)}
   else{let P=Array.from({length:2*k},(_,i)=>phys(v,i>>1,i&1));for(let i=0;i<P.length;i++)rot[P[i]]=[P[(i+1)%P.length],P[(i+P.length-1)%P.length],...runs[i].W.map(w=>port.get(w+','+v))]}}
 let bdEdges=[];if(old.length===1){let o='o'+old[0];rot[o]=['sp1','sp0',...R[old[0]].map(w=>port.get(w+','+old[0]))];rot.sp0=[o,'sp1'];rot.sp1=['sp0',o];bdEdges.push([o,'sp0'],['sp0','sp1'],['sp1',o])}
 else for(let i=0;i<old.length;i++){let a=old[i],b=old[(i+1)%old.length],o='o'+a,next='sp'+i,prev='sp'+((i+old.length-1)%old.length);rot[o]=[prev,next,...R[a].map(w=>port.get(w+','+a))];rot[next]=[o,'o'+b];bdEdges.push([o,next],[next,'o'+b])}
 let seen=new Set,faces=[],darts=0;for(let v of Object.keys(rot))for(let w of rot[v]){ck(rot[w].includes(v));darts++;let k=v+'>'+w;if(seen.has(k))continue;let a=v,b=w,f=[];do{let z=a+'>'+b;ck(!seen.has(z));seen.add(z);f.push(a);let L=rot[b],c=L[(L.indexOf(a)+1)%L.length];a=b;b=c}while(a+'>'+b!==k);faces.push(f)}
 ck(darts===2*(wires.length+matches.length+bdEdges.length)&&Object.keys(rot).length-darts/2+faces.length===2);ck(faces.some(f=>f.length===(old.length===1?3:2*old.length)&&f.every(v=>v.startsWith('sp')||v[0]==='o')));
 const Out=new Map,In=new Map;
 function arc(a,b){let L=Out.get(a)||[];L.push(b);Out.set(a,L);let P=In.get(b)||[];P.push(a);In.set(b,P)}
 for(let [a,b]of wires){arc(a,neg(b));arc(b,neg(a))}
 let used=new Set,order=[];function dfs(v){if(used.has(v))return;used.add(v);for(let w of Out.get(v)||[])dfs(w);order.push(v)}
 for(let v of stateToQ.keys())dfs(v);used.clear();let SCC=new Map,nc=0;
 function df2(v){if(used.has(v))return;used.add(v);SCC.set(v,nc);for(let w of In.get(v)||[])df2(w)}
 for(let v of order.reverse())if(!used.has(v)){df2(v);nc++}
 ck(nc===2*N);let S=new Map,Q=new Map;for(let [v,j]of stateToQ){let c=SCC.get(v);if(S.has(c))ck(S.get(c)===j);else S.set(c,j);if(Q.has(j))ck(Q.get(j)===c);else Q.set(j,c)}
 let arcs=new Set;for(let [a,b]of Out)for(let v of b){let x=stateToQ.get(a),y=stateToQ.get(v);if(x!==y)arcs.add(x+'>'+y)}
 let want=new Set;for(let [a,s,b,t]of E){want.add((2*a+s)+'>'+(2*b+1-t));want.add((2*b+t)+'>'+(2*a+1-s))}
 ck(arcs.size===want.size&&[...arcs].every(x=>want.has(x)));
 return {expanded,merged,maxCopies,darts};
}
function cmpSeq(a,b){for(let i=0;i<Math.min(a.length,b.length);i++)if(a[i]!==b[i])return a[i]-b[i];return a.length-b.length}
function normal(G){
 let {h,N,E,R,old}=G,Out=Array.from({length:2*N},()=>[]),In=Array.from({length:2*N},()=>[]),lookup=new Map;
 const key=(a,b)=>a<b?a+','+b:b+','+a;
 function arc(a,b,w){Out[a].push({b,w});In[b].push(a)}
 for(let i=0;i<E.length;i++){let [a,s,b,t]=E[i];ck(!lookup.has(key(a,b)));lookup.set(key(a,b),i);let w=1n<<BigInt(i);arc(2*a+s,2*b+(1-t),w);arc(2*b+t,2*a+(1-s),w)}
 let rank=Array(2*N).fill(0),live=Array(2*N).fill(true);
 for(let k=N;k>0;k--){let p=live.findIndex((x,i)=>x&&In[i].every(a=>!live[a]));ck(p>=0&&live[p^1]&&Out[p^1].every(e=>!live[e.b]),'dag');rank[p]=-k;rank[p^1]=k;live[p]=live[p^1]=false}
 let canon=E.map(([a,s,b,t])=>{let p=rank[2*a+s],q=rank[2*b+1-t];ck(p<q);if(q<0)return [b,a];if(p>0)return [a,b];return a<b?[a,b]:[b,a]});
 let order=rank.map((d,i)=>[d,i]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]),paths=[],H=new Set;
 for(let i=0;i<old.length;i++){let s=2*old[i],D=Array(2*N).fill(null),prev=Array(2*N).fill(-1);D[s]=0n;
  for(let u of order)if(D[u]!==null)for(let e of Out[u]){let v=e.b,w=D[u]+e.w;if(D[v]===null||w<D[v]){D[v]=w;prev[v]=u}else ck(w!==D[v],'tie')}
  ck(D[s^1]===null);for(let j=i+1;j<old.length;j++){let t=(2*old[j])^1;if(D[t]===null)continue;let L=[];for(let u=t;u>=0;u=prev[u])L.push(u);L.reverse();ck(L[0]===s);let V=L.map(u=>u>>1);ck(new Set(V).size===V.length);let id=paths.length;paths.push({a:i,b:j,L,V,id});H.add(key(i,j))}
 }
 // Compute per comparison-edge canonical suffix tree leaf order. Ties use reversed prefix order.
 let bundles=E.map(()=>[]);
 function treeKey(V,k){let Q=[];for(let j=k+1;j+1<V.length;j++){let a=V[j-1],b=V[j],c=V[j+1],L=R[b],d=(L.indexOf(c)-L.indexOf(a)+L.length)%L.length;ck(d>0);Q.push(d)}return Q}
 for(let P of paths)for(let k=0;k+1<P.V.length;k++){let a=P.V[k],b=P.V[k+1],i=lookup.get(key(a,b)),C=canon[i],V=C[0]===a?P.V:[...P.V].reverse(),j=V.indexOf(C[0]);ck(V[j+1]===C[1]);let T=[...V].reverse(),l=T.indexOf(C[1]);
   bundles[i].push({id:P.id,suf:treeKey(V,j),pre:treeKey(T,l)})
 }
 for(let B of bundles)B.sort((a,b)=>cmpSeq(a.suf,b.suf)||-cmpSeq(a.pre,b.pre));
 let slots=Array.from({length:N},()=>[]),local=Array.from({length:N},()=>new Map);
 for(let v=0;v<N;v++)for(let w of R[v]){let i=lookup.get(key(v,w)),B=bundles[i],L=canon[i][0]===v?B:[...B].reverse();for(let x of L){let pos=slots[v].length;slots[v].push({id:x.id,w});let A=local[v].get(x.id)||[];A.push(pos);local[v].set(x.id,A)}}
 function cross(a,b,c,d){const inside=(x,y,z)=>Math.min(x,y)<z&&z<Math.max(x,y);return new Set([a,b,c,d]).size===4&&(inside(a,b,c)!==inside(a,b,d))}
 let C=[],meet=MapCtor(); // use map for old route pairs.
 function MapCtor(){return new Map}
 let J=paths.map(P=>Array.from({length:P.V.length},()=>[])),pairs=0;
 for(let v=0;v<h;v++){
  let M=[...local[v]],n=slots[v].length;ck(M.every(([id,q])=>q.length===2));
  // Exact crossing order using strictly convex local integer parabola. Avoid any triple proper concurrence among used chords.
  let pp,Cv;
  for(let tr=0;;tr++){pp=Array.from({length:n},(_,i)=>BigInt(1+i*31+i*i*7));if(tr)for(let i=1;i<n;i++)pp[i]=pp[i-1]+BigInt(1+rnd(50));Cv=[];let used=new Set,ok=true;
   for(let i=0;i<M.length;i++)for(let j=i+1;j<M.length;j++){
    let [a,b]=M[i][1],[c,d]=M[j][1];if(!cross(a,b,c,d))continue;
    let num=pp[a]*pp[b]-pp[c]*pp[d],den=pp[a]+pp[b]-pp[c]-pp[d];if(den<0n){num=-num;den=-den}
    let q=pp[a]+pp[b],yn=q*num-pp[a]*pp[b]*den;let key=num+' / '+den; // check concurrency by cross product, not unreduced key
    if(Cv.some(x=>x.num*den===num*x.den&&x.yn*den===yn*x.den)){ok=false;break}
    Cv.push({i,j,num,den,yn});
   }
   if(ok)break;ck(tr<1000,'generic')
  }
  for(let Z of Cv){let [i,a]=M[Z.i],[j,b]=M[Z.j],P=paths[i],Q=paths[j],p=P.V.indexOf(v),q=Q.V.indexOf(v);ck(p>0&&p+1<P.V.length&&q>0&&q+1<Q.V.length);
   let a0=a.find(k=>slots[v][k].w===P.V[p-1]),b0=b.find(k=>slots[v][k].w===Q.V[q-1]),a1=a.find(k=>k!==a0),b1=b.find(k=>k!==b0);
   let c=C.length,sg=(P.L[p]&1)^(Q.L[q]&1),key2=key(i,j);ck(!meet.has(key2),'pair double-cross');meet.set(key2,c);
   J[i][p].push({c,frac:[Z.num,Z.den],dir:Math.sign(a1-a0),sg:0});J[j][q].push({c,frac:[Z.num,Z.den],dir:Math.sign(b1-b0),sg});let rays=[[i,'in',1,a0],[i,'out',0,a1],[j,'in',1-sg,b0],[j,'out',sg,b1]].map(([id,dir,side,t])=>({id,dir,side,dx:pp[t]*Z.den-Z.num,dy:pp[t]*pp[t]*Z.den-Z.yn}));
   let half=p=>p.dy>0n||p.dy===0n&&p.dx>=0n?0:1;rays.sort((a,b)=>{if(half(a)!==half(b))return half(a)-half(b);let x=a.dx*b.dy-a.dy*b.dx;ck(x!==0n);return x>0n?-1:1});
   C.push({i,j,v,sg,rays})
  }
 }
 let altern=0;for(let i=0;i<paths.length;i++)for(let j=i+1;j<paths.length;j++){let P=paths[i],Q=paths[j],expected=cross(P.a,P.b,Q.a,Q.b);ck(meet.has(key(i,j))===expected,'alternation '+[P.a,P.b,Q.a,Q.b]);altern+=+expected}
 // Literal replay of the resulting pseudocord switch graph, identical demand strands with at most one proper crossing each.

 let V0=2*old.length,OO=Array.from({length:V0+2*C.length},()=>[]),dummies=0,edges=[],Dirs=new Map,End=new Map;
 function wire(a,b){OO[a].push(b)}
 for(let P of paths){let L=[P.a],Q=[];for(let Z of J[P.id]){Z.sort((a,b)=>{let x=a.frac[0]*b.frac[1]-b.frac[0]*a.frac[1];return a.dir*(x<0n?-1:x>0n?1:0)});Q.push(...Z)}
   // preserve virtual physical route via distinct dummy when no crossing
   if(!Q.length){let c=C.length;C.push({i:P.id,j:-1,sg:0,rays:[{id:P.id,dir:'in',side:1},{id:P.id,dir:'out',side:0}]});Q.push({c,sg:0});OO.push([],[]);dummies++}
   L.push(...Q.map(v=>V0+2*v.c+v.sg));L.push(P.b+old.length);
   let rev=[P.b,...[...Q].reverse().map(v=>V0+2*v.c+(1-v.sg)),P.a+old.length];
   for(let X of [L,rev])for(let i=1;i<X.length;i++)wire(X[i-1],X[i]);
   let S=[{v:'o'+P.a,in:0,out:0},...Q.map(x=>({v:'h'+x.c,in:1-x.sg,out:x.sg,c:x.c})),{v:'o'+P.b,in:0,out:0}],name=(o,s)=>o.v[0]==='h'?o.v+':'+s:o.v;
   for(let i=1;i<S.length;i++){let a=S[i-1],b=S[i],p=name(a,a.out),q=name(b,b.in);edges.push([p,q]);
     if(a.c!==undefined)Dirs.set(a.c+':'+P.id+':out',q);else End.set(P.a+':'+P.id,q);
     if(b.c!==undefined)Dirs.set(b.c+':'+P.id+':in',p);else End.set(P.b+':'+P.id,p)}
 }
 for(let a=0;a<old.length;a++){let S=new Set([a]),Q=[a];for(let q=0;q<Q.length;q++)for(let v of OO[Q[q]])if(!S.has(v)){S.add(v);Q.push(v)}for(let b=0;b<old.length;b++)ck(S.has(b+old.length)===H.has(key(a,b)),'pseudocord leak')}
 let rot={},nOld=old.length;
 for(let i=0;i<C.length;i++){
   let v=C[i],p='h'+i+':0',q='h'+i+':1';edges.push([p,q]);
   let L=v.rays,first=L.findIndex((r,j)=>r.side===0&&L[(j+L.length-1)%L.length].side===1);ck(first>=0);
   let R0=L.slice(first).concat(L.slice(0,first)),a=R0.filter(r=>r.side===0),b=R0.filter(r=>r.side===1);ck(a.length>0&&b.length>0&&R0.every((r,j)=>r===a.concat(b)[j]));
   rot[p]=a.map(r=>Dirs.get(i+':'+r.id+':'+r.dir)).concat(q);rot[q]=b.map(r=>Dirs.get(i+':'+r.id+':'+r.dir)).concat(p)
 }
 if(nOld===1){rot.o0=['sp1','sp0'];rot.sp0=['o0','sp1'];rot.sp1=['sp0','o0'];edges.push(['o0','sp0'],['sp0','sp1'],['sp1','o0'])}else for(let i=0;i<nOld;i++){let prev='sp'+((i+nOld-1)%nOld),next='sp'+i,v='o'+i,w='o'+((i+1)%nOld);rot[v]=[prev,next,...slots[old[i]].map(x=>End.get(i+':'+x.id))];rot[next]=[v,w];edges.push([v,next],[next,w])}
 let seen=new Set,faces=[],darts=0;
 for(let v of Object.keys(rot))for(let w of rot[v]){ck(rot[w]&&rot[w].includes(v),'symmetry');darts++;let z=v+'>'+w;if(seen.has(z))continue;let a=v,b=w,f=[];do{let z=a+'>'+b;ck(!seen.has(z));seen.add(z);f.push(a);let R=rot[b],c=R[(R.indexOf(a)+1)%R.length];a=b;b=c}while(a+'>'+b!==z);faces.push(f)}
 ck(Object.keys(rot).length-darts/2+faces.length===2,'virtual euler');ck(faces.some(f=>f.length===(nOld===1?3:2*nOld)&&f.every(v=>v[0]==='o'||v.startsWith('sp'))),'boundary');
 ck(edges.length*2===darts);
 return {old:old.length,demands:paths.length,cross:altern,dummy:dummies,paid:altern+dummies,darts};
}
let stats={stocks:0,old:0,demands:0,cross:0,dummy:0,darts:0,expanded:0,merged:0,maxCopies:0,sourceDarts:0,max:0,exception:null};
function run(G,ex=false){let a=expandAudit(G);stats.expanded+=a.expanded;stats.merged+=a.merged;stats.maxCopies=Math.max(stats.maxCopies,a.maxCopies);stats.sourceDarts+=a.darts;let o=normal(G);if(ex)stats.exception=o;stats.stocks++;for(let k of ['old','demands','cross','dummy','darts'])stats[k]+=o[k];stats.max=Math.max(stats.max,o.paid)}
run(fanBase(3,[2,2,2]),true);
for(let h=3;h<=8;h++){run(fanBase(h,Array(h).fill(1)));for(let t=0;t<12;t++)run(fanBase(h,Array.from({length:h},()=>1+rnd(3))))}
for(let h=1;h<=15;h++)for(let t=0;t<100;t++)run(treeBase(h,t));
console.log(JSON.stringify(stats));