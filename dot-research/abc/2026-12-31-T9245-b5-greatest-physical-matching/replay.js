
"use strict";
const ck=(b,s)=>{if(!b)throw Error(s||'assert')};
function liftPhysical(n,h,E){
 let N=n+2*h,opp=v=>v<n?v+N: n+((v-n)^1),O=Array.from({length:N+n},()=>[]);
 // Physical comparisons only; matching pairs implicit.
 for(let[a,b]of E){ck(!(a<n&&b<n));O[a].push(opp(b));O[b].push(opp(a))}
 let R=Array.from({length:n},()=>Array(n).fill(false));for(let a=0;a<n;a++){let S=new Uint8Array(N+n),Q=[a];S[a]=1;for(let j=0;j<Q.length;j++)for(let v of O[Q[j]])if(!S[v]){S[v]=1;Q.push(v)}for(let b=0;b<n;b++)R[a][b]=!!S[b+N]}
 for(let a=0;a<n;a++)for(let b=0;b<n;b++)ck(R[a][b]===R[b][a],'mate reachable symmetry');
 return R
}
function graphMatrix(n,h,E){
 let N=n+2*h,A=Array.from({length:N},()=>Array(N).fill(0));for(let[a,b]of E)A[a][b]=A[b][a]=1;for(let i=0;i<h;i++)A[n+2*i][n+2*i+1]=A[n+2*i+1][n+2*i]=1;return A
}
function selected(n,h,S){return [...S,...Array.from({length:2*h},(_,i)=>n+i)]}
function doublePerfect(A,V){
 let N=V.length,B=V.map(a=>V.map((b,j)=>A[a][b]?j:-1).filter(j=>j>=0)),P=Array(N).fill(-1),size=0;
 for(let i=0;i<N;i++){let seen=new Uint8Array(N);function go(a){for(let b of B[a])if(!seen[b]){seen[b]=1;if(P[b]<0||go(P[b])){P[b]=a;return true}}return false}size+=+go(i)}
 return size===N
}
function perfectCount(A,V){ck(V.length<31);let B=V.map(a=>V.reduce((s,b,j)=>s|(A[a][b]?(1<<j):0),0)),memo=new Map([[0,1n]]);function run(m){if(memo.has(m))return memo.get(m);if((m.toString(2).replace(/0/g,'').length&1)===1)return 0n;let a=31-Math.clz32(m&-m),r=0n,L=m&~(1<<a),k=L&B[a];for(let v=k;v;v&=v-1){let b=31-Math.clz32(v&-v);r+=BigInt(A[V[a]][V[b]])*run(L&~(1<<b))}memo.set(m,r);return r}return run((1<<V.length)-1)}
function enumerateLift(n,h){
 let E0=[],N=n+2*h;for(let a=0;a<N;a++)for(let b=a+1;b<N;b++)if(b>=n&&!(a>=n&&((a-n)^1)===b-n))E0.push([a,b]);ck(E0.length<25);let st={n,h,all:1<<E0.length,selfFree:0,selfCases:0,singleton:0,fractionalPair:0,integralPair:0,reach:0,cleanPair:0,uncleanReachNoIntegral:0,uncleanReachNoFrac:0,fracNoReach:0,examples:{}};
 for(let m=0;m<st.all;m++){let E=E0.filter((_,i)=>m>>i&1),R=liftPhysical(n,h,E),A=graphMatrix(n,h,E),hasSelf=false;for(let a=0;a<n;a++){let V=selected(n,h,[a]),f=doublePerfect(A,V);ck(f===R[a][a],'singleton doublecover');ck(perfectCount(A,V)===0n,'odd integral');st.singleton+=+f;hasSelf||=R[a][a]}
  if(hasSelf)st.selfCases++;else st.selfFree++;
  for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){let V=selected(n,h,[a,b]),f=doublePerfect(A,V),p=perfectCount(A,V)>0n,r=R[a][b];st.fractionalPair+=+f;st.integralPair+=+p;st.reach+=+r;if(p)ck(r&&f,'integral implies cross');if(!R[a][a]&&!R[b][b]){ck(f===r&&r===p,'clean pair equivalence');st.cleanPair++;}else{
    for(let [key,c]of [['uncleanReachNoIntegral',r&&!p],['uncleanReachNoFrac',r&&!f],['fracNoReach',f&&!r]])if(c){st[key]++;if(!st.examples[key])st.examples[key]={m,E,R,a,b,f,p}}
  }}
 }return st
}
function verifyPlane(n,h,E,rot){
 let N=n+2*h,boundary=Array.from({length:n},(_,i)=>[i,N+i]).flat(),bset=new Set(boundary),G=new Map;function add(a,b){let L=G.get(a)||new Set;L.add(b);G.set(a,L);let M=G.get(b)||new Set;M.add(a);G.set(b,M)}
 for(let[a,b]of E)add(a,b);for(let i=0;i<h;i++)add(n+2*i,n+2*i+1);for(let i=0;i<n;i++){add(i,N+i);add(N+i,(i+1)%n)}
 for(let a=0;a<N+n;a++){let R=rot[a]||[];ck(R.length===G.get(a)?.size&&R.every(b=>G.get(a).has(b)),'physical graph rotation')}
 let seen=new Set,darts=0,F=[];for(let a=0;a<N+n;a++)for(let b of rot[a]){darts++;let d=a+','+b;if(seen.has(d))continue;let x=a,y=b,Q=[];do{let k=x+','+y;ck(!seen.has(k));seen.add(k);Q.push(x);let Z=rot[y],z=Z[(Z.indexOf(x)+1)%Z.length];x=y;y=z}while(x+','+y!==d);F.push(Q)}
 ck(N+n-darts/2+F.length===2,'plane Euler');ck(F.some(Q=>Q.length===boundary.length&&Q.every(v=>bset.has(v))),'outer boundary');return {darts,faces:F.length}
}
function makeBlowPlane(k,mass,Ebase){
 let off=[0],group=[],A=Array.from({length:k},()=>[]);for(let i=0;i<k;i++){off.push(off.at(-1)+mass[i]);for(let j=0;j<mass[i];j++)group.push(i)}let n=off.at(-1),h=k,N=n+2*h,E=[],rot=Array.from({length:N+n},()=>[]),p=i=>n+2*i,m=i=>n+2*i+1;
 for(let[a,b]of Ebase){E.push([p(a),p(b)]);A[a].push(b);A[b].push(a)}
 for(let a=0;a<n;a++){E.push([a,m(group[a])]);rot[a]=[N+(a+n-1)%n,N+a,m(group[a])];rot[N+a]=[a,(a+1)%n]}
 for(let i=0;i<k;i++){rot[p(i)]=[m(i),...A[i].sort((a,b)=>((a-i+k)%k)-((b-i+k)%k)).map(p)];rot[m(i)]=[p(i),...Array.from({length:mass[i]},(_,j)=>off[i]+j)]}
 return {n,h,E,rot,tag:'blow'+k,mass,Ebase}
}
function makeGridPlane(a,b){
 // Old order top increasing, right increasing, bottom decreasing, left decreasing.
 let n=2*(a+b),h=a*b,N=n+2*h,E=[],rot=Array.from({length:N+n},()=>[]),p=(i,j)=>n+2*(i*b+j),m=(i,j)=>p(i,j)+1,T=j=>j,R=i=>b+i,B=j=>b+a+(b-1-j),L=i=>2*b+a+(a-1-i);
 let neg=(i,j)=>[(j? p(i,j-1):L(i)),(i?p(i-1,j):T(j)),p(i,j)],pos=(i,j)=>[(j+1<b?m(i,j+1):R(i)),(i+1<a?m(i+1,j):B(j)),m(i,j)];
 for(let i=0;i<a;i++)for(let j=0;j<b;j++){let P=p(i,j),M=m(i,j);rot[P]=pos(i,j);rot[M]=neg(i,j);for(let u of pos(i,j).slice(0,2))E.push([P,u]);if(!j)E.push([L(i),M]);if(!i)E.push([T(j),M])}
 for(let v=0;v<n;v++){let e=E.find(Z=>Z.includes(v)),w=e[0]===v?e[1]:e[0];rot[v]=[N+(v+n-1)%n,N+v,w];rot[N+v]=[v,(v+1)%n]}return{n,h,E,rot,tag:'grid'+a+'x'+b}
}
function countAll(A,n,h){
 let N=n+2*h;ck(N<31);let B=A.map((Z,a)=>Z.reduce((s,w,b)=>s|(w?(1<<b):0),0)),memo=new Map([[0,1n]]);
 function count(m){if(memo.has(m))return memo.get(m);let a=31-Math.clz32(m&-m),L=m&~(1<<a),r=0n;for(let u=L&B[a];u;u&=u-1){let b=31-Math.clz32(u&-u);r+=BigInt(A[a][b])*count(L&~(1<<b))}memo.set(m,r);return r}
 let hid=((1<<N)-1)^((1<<n)-1),D=Array.from({length:1<<n},(_,s)=>{if(s.toString(2).replace(/0/g,'').length%2)return 0n;return count(hid|s)});return{D,states:memo.size}
}
function planeMatchingStock(G){
 let {n,h,E,rot,tag}=G,w=verifyPlane(n,h,E,rot),R=liftPhysical(n,h,E),A=graphMatrix(n,h,E),N=n+2*h;
 // Deterministic positive weights on the actual physical graph preserve matching support.
 for(let a=0;a<N;a++)for(let b=a+1;b<N;b++)if(A[a][b])A[a][b]=A[b][a]=1+((a*37+b*13+a*b*7)%5);
 let {D,states}=countAll(A,n,h),F=Array(1<<n),st={tag,n,h,darts:w.darts,matchingStates:states,evenChecks:0,pairChecks:0,self:0,clean:0,uncleanReachNoIntegral:0,uncleanReachNoFrac:0,fracNoReach:0,pfPositive:0,pfZero:0,Dempty:String(D[0])};F[0]=1n;for(let a=0;a<n;a++){let b=doublePerfect(A,selected(n,h,[a]));ck(b===R[a][a]);st.self+=+b}
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){let V=selected(n,h,[a,b]),f=doublePerfect(A,V),p=D[(1<<a)|(1<<b)]>0n,r=R[a][b];st.pairChecks++;if(!R[a][a]&&!R[b][b]){ck(f===p&&p===r);st.clean++;}else{st.uncleanReachNoIntegral+=+(r&&!p);st.uncleanReachNoFrac+=+(r&&!f);st.fracNoReach+=+(f&&!r)}}
 let W=Array.from({length:n},(_,a)=>Array.from({length:n},(_,b)=>a<b?D[(1<<a)|(1<<b)]:0n));
 for(let s=1;s<(1<<n);s++){let bits=s.toString(2).replace(/0/g,'').length;if(bits%2)continue;let a=31-Math.clz32(s&-s),t=s&~(1<<a),sum=0n,sg=1n;
  for(let u=t;u;u&=u-1){let b=31-Math.clz32(u&-u);sum+=sg*W[a][b]*F[t&~(1<<b)];sg=-sg}F[s]=sum;ck(sum===D[s]*(D[0]**BigInt(bits/2-1)),'weighted Speyer Pfaffian');st.evenChecks++;st.pfPositive+=+(sum>0n);st.pfZero+=+(sum===0n)}
 return {...st,E,rot,weighted:A.map((Z,a)=>Z.map((v,b)=>a<b&&v?[a,b,v]:null).filter(Boolean)).flat(),pairCounts:W.map((Z,a)=>Z.map((v,b)=>a<b&&v?[a,b,String(v)]:null).filter(Boolean)).flat(),selfLabels:R.map((Z,a)=>Z[a]?a:-1).filter(a=>a>=0)}
}
function planeMatchingControls(){
 let out=[];for(let k of [3,5,6]){let E=[[0,k-1],...Array.from({length:k-1},(_,i)=>[i,i+1])],mass=Array(k).fill(k===6?1:2);out.push(planeMatchingStock(makeBlowPlane(k,mass,E)))}
 for(let[a,b]of [[1,1],[2,2],[2,3]])out.push(planeMatchingStock(makeGridPlane(a,b)));
 // n=2,h=2: old a,b share physical pole 3; a hidden odd blossom at 2.
 let E=[[0,3],[1,3],[2,4],[2,5]],rot=[[7,6,3],[6,7,3],[3,4,5],[0,1,2],[2,5],[4,2],[0,1],[1,0]];
 out.push(planeMatchingStock({n:2,h:2,E,rot,tag:'old-cross-with-self-no-fractional'}));
 // n=2,h=2: two disjoint old triangles; each has fractional PM, no cross reach.
 E=[[0,4],[0,5],[1,2],[1,3]];rot=[[7,6,4,5],[6,7,2,3],[1,3],[2,1],[0,5],[4,0],[0,1],[1,0]];
 out.push(planeMatchingStock({n:2,h:2,E,rot,tag:'two-fractional-triangles-no-cross'}));
 return out
}
function frac(n,d=1n){if(d<0){n=-n;d=-d}let a=n<0?-n:n,b=d;while(b){let c=a%b;a=b;b=c}return [n/a,d/a]}
function add(a,b){return frac(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function sub(a,b){return frac(a[0]*b[1]-b[0]*a[1],a[1]*b[1])}
function mul(a,b){return frac(a[0]*b[0],a[1]*b[1])}
function cmp(a,b){let d=a[0]*b[1]-b[0]*a[1];return d<0n?-1:d>0n?1:0}
const fmt=a=>a.join('/');
let rng=0x849f135e;function rnd(n){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng%n}
const cross=(a,b,c,d)=>a!==c&&a!==d&&b!==c&&b!==d&&((Math.min(a,b)<c&&c<Math.max(a,b))!==(Math.min(a,b)<d&&d<Math.max(a,b)));
function prepare(n){
 for(let trial=0;;trial++){
  let tt=[BigInt(1+rnd(20))];for(let i=1;i<2*n+1;i++)tt.push(tt.at(-1)+BigInt(1+rnd(100)));
  let t=Array.from({length:n},(_,i)=>tt[2*i]),pts=new Map,C=new Map,success=true;
  for(let a=0;a<n;a++)for(let c=a+1;c<n;c++)for(let b=c+1;b<n;b++)for(let d=b+1;d<n;d++){
   let x=frac(t[a]*t[b]-t[c]*t[d],t[a]+t[b]-t[c]-t[d]),y=sub(mul(frac(t[a]+t[b]),x),frac(t[a]*t[b])),key=fmt(x)+':'+fmt(y);
   if(pts.has(key)){success=false;break}let p={x,y,id:n+pts.size};pts.set(key,p);C.set([a,c,b,d].join(','),p);
  }
  if(success){let byid=new Map([...pts.values()].map(x=>[x.id,x]));return {t,tt,C,byid,trial}}
 }
}
function cp(M,a,b,c,d){let [w,x,y,z]=[a,b,c,d].sort((u,v)=>u-v);let p=M.C.get([w,x,y,z].join(','));ck(p);return p}


function greedyPrepare(n){
 let p=[];
 function collect(t){let C=new Map,pts=new Map,m=t.length;
  for(let a=0;a<m;a++)for(let c=a+1;c<m;c++)for(let b=c+1;b<m;b++)for(let d=b+1;d<m;d++){
   let x=frac(t[a]*t[b]-t[c]*t[d],t[a]+t[b]-t[c]-t[d]),y=sub(mul(frac(t[a]+t[b]),x),frac(t[a]*t[b])),k=fmt(x)+':'+fmt(y);if(pts.has(k))return null;let z={x,y,id:n+pts.size};pts.set(k,z);C.set([a,c,b,d].join(','),z);
  }
  return {C,byid:new Map([...pts.values()].map(x=>[x.id,x]))}
 }
 for(let i=0;i<n;i++){let t=i?p.at(-1)+2n:2n,ok=false;for(let j=0;j<=1+i**5*15;j++,t+=2n){if(collect([...p,t])){p.push(t);ok=true;break}}ck(ok,'finite excluded roots')}
 let tt=p.flatMap(x=>[x,x+1n]);tt.push(p.at(-1)+2n);return {t:p,tt,...collect(p)};
}

function setup(n,M){
 let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);let idx=new Map(E.map((e,i)=>[e.join(','),i])),ii=(a,b)=>idx.get([Math.min(a,b),Math.max(a,b)].join(',')),bit=(a,b)=>1<<ii(a,b),mask=Q=>Q.reduce((s,[a,b])=>s|bit(a,b),0),has=(m,r)=>((m&r)===r);
 function sub(k){let R=[];function run(L,j){if(L.length===k){R.push(L);return}for(let i=j;i<=n-k+L.length;i++)run([...L,i],i+1)}run([],0);return R}
 const edgeList=V=>V.flatMap((a,i)=>V.slice(i+1).map(b=>[a,b]));
 let tr=sub(3).map(v=>mask(edgeList(v))),K=sub(4).map(v=>mask(edgeList(v))),oct=[];
 for(let V of sub(6)){let full=mask(edgeList(V));function pair(L,m){if(!L.length){oct.push(full^m);return}for(let j=1;j<L.length;j++)pair(L.filter((_,i)=>i!==0&&i!==j),m|bit(L[0],L[j]))}pair(V,0)}
 let four=sub(4).map(([a,b,c,d])=>[bit(a,c)|bit(b,d),bit(a,b)|bit(c,d),bit(a,d)|bit(b,c)]);
 let bad=[],seen=new Set;
 function forbid(P,Q){let p=mask(P),q=mask(Q),k=p+':'+q;if(!seen.has(k)){seen.add(k);bad.push([p,q])}}
 for(let V of sub(5))for(let o=0;o<5;o++)for(let s of [1,-1]){let a=i=>V[(o+s*i+5)%5];forbid([[0,1],[0,2],[0,4],[1,2],[1,3],[1,4],[2,3]].map(([u,v])=>[a(u),a(v)]),[[0,3],[2,4]].map(([u,v])=>[a(u),a(v)]))}
 for(let V of sub(6))for(let p of [0,1]){let A=[V[p],V[p+2],V[p+4]],B=[V[1-p],V[3-p],V[5-p]],base=A.flatMap(a=>B.map(b=>[a,b])),Q=edgeList(A);for(let [x,y]of edgeList(B))forbid([...base,[x,y]],Q)}
 function prior(m){for(let [x,y,z]of four)if(has(m,x)&&!has(m,y)&&!has(m,z))return false;for(let [x,y]of bad)if(has(m,x)&&!(m&y))return false;return true}
 let C=[],L=E.map(()=>[]),cm=new Map;
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){let [a,b]=E[i],[c,d]=E[j];if(!cross(a,b,c,d))continue;let v=C.length,p=cp(M,a,b,c,d);C.push({i,j,need:(1<<i)|(1<<j),same:bit(a,d)|bit(c,b),opp:bit(a,c)|bit(b,d),p});cm.set(i+':'+j,v);L[i].push({v,d:0,p});L[j].push({v,d:1,p})}
 for(let Z of L)Z.sort((a,b)=>cmp(a.p.x,b.p.x));
 let triples=sub(6).map(V=>{let es=[ii(V[0],V[3]),ii(V[1],V[4]),ii(V[2],V[5])].sort((a,b)=>a-b),v=(i,j)=>cm.get(es[i]+':'+es[j]);return {need:es.reduce((s,i)=>s|(1<<i),0),c:[v(0,1),v(0,2),v(1,2)]}});
 function test(m,checkOdd=true){let sign=new Int8Array(C.length).fill(-1),res=[];
  for(let c=0;c<C.length;c++){let z=C[c];if(!has(m,z.need))continue;let same=has(m,z.same),opp=has(m,z.opp);if(!same&&!opp)return {reason:'local'};ck(!(same&&opp),'K4');sign[c]=opp?1:0;res.push(sign[c]+1)}
  let odd=triples.filter(z=>has(m,z.need)&&(sign[z.c[0]]^sign[z.c[1]]^sign[z.c[2]])===1).length;if(checkOdd&&odd)return {reason:'odd',odd};
  let O=Array.from({length:2*n+2*C.length},()=>[]);let v=(q,d)=>2*n+2*q.v+(d^(q.d?sign[q.v]:0));
  for(let i=0;i<E.length;i++)if(m>>i&1){let [a,b]=E[i],Z=L[i].filter(q=>sign[q.v]>=0),P=[a,...Z.map(q=>v(q,0)),b+n],Q=[b,...[...Z].reverse().map(q=>v(q,1)),a+n];for(let W of [P,Q])for(let j=1;j<W.length;j++)O[W[j-1]].push(W[j])}
  for(let a=0;a<n;a++){let Q=[a],S=new Uint8Array(O.length);S[a]=1;for(let j=0;j<Q.length;j++)for(let b of O[Q[j]])if(!S[b]){S[b]=1;Q.push(b)}for(let b=0;b<n;b++)if(Boolean(S[b+n])!==(a!==b&&has(m,bit(a,b))))return {reason:'reach',odd}}
  return {reason:'pass',odd,sol:res};
 }
 return {E,K,tr,oct,prior,test};
}
function brRotationWitness(n,G,verifyRotation=true,learn=false){
 let {E,C,L,sign}=G,pairs=[],D=[],R=new Map,arms=new Map,oldFans=Array.from({length:n},()=>[]);let h=C.length;
 const push=(v,a,w)=>{let z=arms.get(v)||[];z.push([a,w]);arms.set(v,z)};
 for(let i=0;i<E.length;i++){let [a,b]=E[i],Q=L[i].map(k=>({v:n+k,s:C[k][0]===i?0:sign[k]}));if(!Q.length)Q.push({v:n+h++,s:0});
  let Z=[{v:a,s:0},...Q,{v:b,s:1}];oldFans[a].push([b,Z[1].v]);oldFans[b].push([a,Z[Z.length-2].v]);
  for(let j=1;j<Z.length-1;j++){let v=Z[j].v;push(v,a,Z[j-1].v);push(v,b,Z[j+1].v)}
  for(let j=1;j<Z.length;j++)D.push([Z[j-1].v,Z[j-1].s,Z[j].v,1-Z[j].s])
 }
 let N=n+h,lookup=new Map,key=(a,b)=>a<b?a+','+b:b+','+a;
 for(let e of D){let [a,p,b,q]=e,k=key(a,b);ck(!lookup.has(k));lookup.set(k,e)}
 const s=(a,b)=>{let e=lookup.get(key(a,b));ck(e);return e[0]===a?e[1]:e[3]};
 const port=(a,b)=>a<n||a>=N?'o'+a:'h'+a+':'+s(a,b),neg=x=>x.startsWith('o')?'z'+x.slice(1):x.slice(0,-1)+(x.endsWith('0')?'1':'0');
 let O=new Map;
 function arc(a,b){let z=O.get(a)||[];z.push(b);O.set(a,z)}
 for(let [a,p,b,q]of D){let u=port(a,b),v=port(b,a);arc(u,neg(v));arc(v,neg(u))}
 let H=new Set(E.map(e=>e.join(','))),reaches=0,learned=[];for(let i=0;i<n;i++){let Q=['o'+i],S=new Set(Q);for(let j=0;j<Q.length;j++)for(let v of O.get(Q[j])||[])if(!S.has(v)){S.add(v);Q.push(v)}for(let j=0;j<n;j++){let got=S.has('z'+j),want=i!==j&&H.has(key(i,j));if(learn?got&&i===j:got!==want)return {ok:false,a:i,b:j,got,want};if(got&&i<j)learned.push([i,j]);reaches+=+got}}
 if(!verifyRotation)return {ok:true,hidden:h,reaches:reaches/2};
 let rot={},bd=[];
 for(let v=0;v<n;v++){let prev=N+(v+n-1)%n,next=N+v,L=oldFans[v].sort((a,b)=>((a[0]-v+n)%n)-((b[0]-v+n)%n)).map(x=>port(x[1],v));rot['o'+v]=['o'+prev,'o'+next,...L];rot['o'+next]=['o'+v,'o'+((v+1)%n)];bd.push('o'+v,'o'+next)}
 for(let v=n;v<N;v++){let L=arms.get(v).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);ck(new Set(L).size===L.length);let i=L.findIndex((w,j)=>s(v,w)===0&&s(v,L[(j+L.length-1)%L.length])===1);ck(i>=0);let B=L.slice(i).concat(L.slice(0,i)),X=B.filter(w=>s(v,w)===0),Y=B.filter(w=>s(v,w)===1);ck(X.length&&Y.length&&B.join()===X.concat(Y).join(),'noncontiguous');
  rot['h'+v+':0']=X.map(w=>port(w,v)).concat('h'+v+':1');rot['h'+v+':1']=Y.map(w=>port(w,v)).concat('h'+v+':0');pairs.push(['h'+v+':0','h'+v+':1'])
 }
 let seen=new Set,F=[],darts=0;for(let v of Object.keys(rot))for(let w of rot[v]){ck(rot[w].includes(v));darts++;let k=v+'>'+w;if(seen.has(k))continue;let a=v,b=w,Z=[];do{let j=a+'>'+b;ck(!seen.has(j));seen.add(j);Z.push(a);let L=rot[b],c=L[(L.indexOf(a)+1)%L.length];a=b;b=c}while(a+'>'+b!==k);F.push(Z)}
 ck(darts===2*(D.length+h+bd.length)&&Object.keys(rot).length-darts/2+F.length===2,'abstract flipped Euler');ck(F.some(Z=>Z.length===bd.length&&Z.every(v=>bd.includes(v))),'fixed outer');
 return {ok:true,hidden:h,reaches:reaches/2,darts,D,rot,learned}
}



function numericPhysical(n,w){
 let h=w.hidden,N=n+2*h,cv=x=>x[0]==='o'?(+x.slice(1)<n?+x.slice(1):N+(+x.slice(1)-(n+h))):n+2*(+x.slice(1,x.indexOf(':'))-n)+(+x.at(-1)),rot=Array(N+n),E=w.D.map(([a,p,b,q])=>[a<n?a:n+2*(a-n)+p,b<n?b:n+2*(b-n)+q]);for(let[k,L]of Object.entries(w.rot))rot[cv(k)]=L.map(cv);verifyPlane(n,h,E,rot);return{n,h,E,rot}
}
function amplifyPhysical(w,r=Math.max(1,Math.floor(w.n/2))){
 let {n,h,E,rot}=w,N=n+2*h,newE=[],newRot=[],np=0,ports=new Map,edgeId=new Map,extMap=new Map,gridMap=[],pairCount=0,compareMap=new Map,key=(a,b)=>Math.min(a,b)+','+Math.max(a,b),portKey=(v,i,j)=>v+','+i+','+j;
 function pair(){let p=n+2*np++;newRot[p]=[];newRot[p+1]=[];return p}
 function add(a,b){let k=key(a,b);ck(!compareMap.has(k),'unique new comparison');compareMap.set(k,newE.length);newE.push([a,b]);return newE.length-1}
 for(let i=0;i<E.length;i++){let[a,b]=E[i];edgeId.set(key(a,b),i);for(let v of [a,b])if(v>=n)for(let c=0;c<r;c++){let p=pair();ports.set(portKey(v,i,c),{inner:p,outer:p+1})}}
 function external(v,i,c){return v<n?v:ports.get(portKey(v,i,c)).outer}
 for(let i=0;i<E.length;i++){let[a,b]=E[i];for(let c=0;c<r;c++){let x=external(a,i,c),y=external(b,i,c),j=add(x,y);extMap.set(i+','+c,j);if(a>=n){let o=x;newRot[o]=[o-1,y]}if(b>=n){let o=y;newRot[o]=[o-1,x]}}}
 function side(v,mate){let R=rot[v],k=R.indexOf(mate);ck(k>=0);let fan=R.slice(k+1).concat(R.slice(0,k)),L=[];for(let u of fan){let i=edgeId.get(key(u,v));ck(i!==undefined);for(let c=0;c<r;c++)L.push(ports.get(portKey(v,i,v<u?c:r-1-c)).inner)}return L}
 for(let q=0;q<h;q++){let u=n+2*q,v=u+1,U=side(u,v).reverse(),V=side(v,u);
  // Nonproductive poles can have empty fan: keep a small paired termination no transit between sides.
  if(!U.length||!V.length){ck(false,'productive graph required for replay')}
  let m=U.length,k=V.length,G=Array.from({length:m},()=>Array.from({length:k},()=>pair()));
  for(let i=0;i<m;i++){let p=G[i][0]+1,a=U[i];add(a,p);newRot[a]=[a+1,p]}
  for(let j=0;j<k;j++){let p=G[0][j],b=V[j];add(p,b);newRot[b]=[b+1,p]}
  for(let i=0;i<m;i++)for(let j=0;j<k;j++){
   let p=G[i][j],input=p+1,down=i+1<m?G[i+1][j]:undefined,west=j?G[i][j-1]:U[i],up=i?G[i-1][j]+1:V[j],east=j+1<k?G[i][j+1]+1:undefined;
   if(i)add(p,up);if(east!==undefined)add(p,east);
   newRot[input]=[...(down===undefined?[]:[down]),west,p];newRot[p]=[up,...(east===undefined?[]:[east]),input];
  }
  gridMap.push({u,v,U,V,G,m,k})
 }
 let NN=n+2*np;
 for(let a=0;a<n;a++){let L=[];for(let b of rot[a].filter(v=>v<N)){let i=edgeId.get(key(a,b));ck(i!==undefined);for(let c=0;c<r;c++)L.push(external(b,i,a<b?c:r-1-c))}newRot[a]=[NN+(a+n-1)%n,NN+a,...L];newRot[NN+a]=[a,(a+1)%n]}
 verifyPlane(n,np,newE,newRot);let A=liftPhysical(n,h,E),B=liftPhysical(n,np,newE);for(let i=0;i<n;i++)for(let j=0;j<n;j++)ck(A[i][j]===B[i][j],'preserved all old reach');
 return{n,h:np,E:newE,rot:newRot,ports,extMap,gridMap,compareMap,r,H:B}
}
function oldDemandPath(w,a,b){
 let {n,h,E}=w,N=n+2*h,opp=v=>v<n?v+N:n+((v-n)^1),G=Array.from({length:N+n},()=>[]);
 for(let i=0;i<E.length;i++){let[u,v]=E[i];G[u].push([opp(v),i,u,v]);G[v].push([opp(u),i,v,u])}let P=Array(N+n).fill(null),Q=[a];P[a]=[-1];for(let i=0;i<Q.length;i++)for(let [v,e,u,z]of G[Q[i]])if(!P[v]){P[v]=[Q[i],e,u,z];Q.push(v)}
 ck(P[b+N],'required demand reach');let path=[];for(let v=b+N;v!==a;){let[u,i,x,y]=P[v];path.push({i,x,y});v=u}return path.reverse()
}
function inducedMatchings(H){
 let n=H.length,M=1<<n,P=Array(M).fill(null);P[0]=[];for(let s=1;s<M;s++){let b=s&-s,a=31-Math.clz32(b);for(let t=s^b;t;t&=t-1){let c=t&-t,j=31-Math.clz32(c);if(H[a][j]&&P[s^b^c]!==null){P[s]=[[a,j],...P[s^b^c]];break}}}return P
}
function witnessAllPairs(w,g,M){
 let used=new Set,edgeUse=Array(w.E.length).fill(0),selected=Array.from({length:2*w.h},()=>[]),portKey=(v,i,j)=>v+','+i+','+j,key=(a,b)=>Math.min(a,b)+','+Math.max(a,b),N=w.n+2*w.h;
 for(let[a,b]of M){let path=oldDemandPath(w,a,b),seen=new Set;for(let j=0;j<path.length;j++){let {i,x,y}=path[j],c=edgeUse[i]++;ck(c<g.r,'corridor cap');used.add(g.extMap.get(i+','+c));if(x>=w.n)selected[x-w.n].push(g.ports.get(portKey(x,i,c)).inner);if(y>=w.n)selected[y-w.n].push(g.ports.get(portKey(y,i,c)).inner);if(y>=w.n){let q=(y-w.n)>>1;ck(!seen.has(q),'productive path uses macro once');seen.add(q)}}}
 function comp(a,b){let e=g.compareMap.get(key(a,b));ck(e!==undefined&&!used.has(e),'one comp per disjoint path');used.add(e)}
 for(let j=0;j<w.h;j++){let {U,V,G,m,k}=g.gridMap[j],A=selected[2*j].map(a=>U.indexOf(a)).sort((a,b)=>a-b),B=selected[2*j+1].map(b=>V.indexOf(b)).sort((a,b)=>a-b);ck(A.length===B.length&&A.every(i=>i>=0)&&B.every(i=>i>=0));for(let z=0;z<A.length;z++){let i=A[z],j=B[z];comp(U[i],G[i][0]+1);for(let c=0;c<j;c++)comp(G[i][c],G[i][c+1]+1);for(let t=i;t>0;t--)comp(G[t][j],G[t-1][j]+1);comp(G[0][j],V[j])}}
 let D=new Uint8Array(g.n+2*g.h),oldSet=new Set(M.flat());for(let e of used){let[a,b]=g.E[e];D[a]++;D[b]++}
 for(let a=0;a<g.n;a++)ck(D[a]===+oldSet.has(a),'old degree saturated');for(let p=g.n;p<D.length;p+=2)ck(D[p]===D[p+1]&&D[p]<=1,'matched full-pair use');
 return{used:used.size,hidden:g.h,flippedPairs:D.slice(g.n).reduce((s,v)=>s+v,0)/2}
}
function amplifyControls(stocks){
 let st={stocks:0,old:0,oldPaid:0,newPaid:0,oldEdges:0,newEdges:0,evenMatches:0,flippedPairs:0,reachChecks:0,rows:[]};
 for(let w of stocks){let g=amplifyPhysical(w),P=inducedMatchings(g.H);st.stocks++;st.old+=w.n;st.oldPaid+=w.h;st.newPaid+=g.h;st.oldEdges+=w.E.length;st.newEdges+=g.E.length;st.reachChecks+=w.n*w.n;let k=0;
  for(let M of P)if(M!==null){let q=witnessAllPairs(w,g,M);st.evenMatches++;k++;st.flippedPairs+=q.flippedPairs}
  st.rows.push({n:w.n,h:w.h,newH:g.h,even:k})
 }return st
}

function amplifyRandom(){
 let stock=[];for(let n=4;n<=8;n++)for(let z=0;z<150&&stock.filter(w=>w.n===n).length<12;z++){let M=prepare(n),E=[],C=[],L=[],sign=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(rnd(100)<20+z%35)E.push([i,j]);if(E.length<2)continue;L=E.map(()=>[]);
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(cross(...E[i],...E[j])){let k=C.length;C.push([i,j]);L[i].push(k);L[j].push(k);sign.push(rnd(7)%2)}if(C.length>12)continue;for(let i=0;i<E.length;i++)L[i].sort((a,b)=>cmp(cp(M,...E[C[a][0]],...E[C[a][1]]).x,cp(M,...E[C[b][0]],...E[C[b][1]]).x));let w=brRotationWitness(n,{E,C,L,sign},true,true);if(w.ok)stock.push(numericPhysical(n,w))}
 return amplifyControls(stock)
}

function noncrossPairings(n){
 let M=1<<n,memo=Array(M);memo[0]=[[]];function get(s){if(memo[s])return memo[s];let q=[],L=Array.from({length:n},(_,i)=>i).filter(i=>s>>i&1);if(L.length%2)return(memo[s]=[]);let a=L[0];for(let j=1;j<L.length;j+=2){let b=L[j],u=L.slice(1,j).reduce((v,w)=>v|1<<w,0),v=s^u^(1<<a)^(1<<b),p=(1<<a)|(1<<b);for(let X of get(u))for(let Y of get(v))q.push([p,...X,...Y])}return(memo[s]=q)}for(let s=0;s<M;s++)get(s);return memo
}
function ncCubeClosure(n,H,F0,Z0=0n){
 let N=1<<n,em=Array(n).fill(0),Z=BigInt(Z0),F=BigInt(F0),pop=new Uint8Array(N),PM=new Uint8Array(N),pairings=noncrossPairings(n),B=Array.from({length:N},(_,i)=>1n<<BigInt(i));PM[0]=1;
 for(let[a,b]of H){em[a]|=1<<b;em[b]|=1<<a}
 for(let s=1;s<N;s++){pop[s]=pop[s&(s-1)]+1;if(pop[s]%2===0){let t=s&-s,a=31-Math.clz32(t);for(let q=em[a]&s;q;q&=q-1)if(PM[s^t^(q&-q)]){PM[s]=1;break}if(!PM[s])Z|=B[s]}else Z|=B[s]}
 ck(!(Z&F));
 let rounds=0,trace=[],checks=0,first=null;
 function cube(x,P){let L=[x],Q=B[x];for(let p of P){let m=L.length;for(let i=0;i<m;i++){let j=L[i]^p;L.push(j);Q|=B[j]}}return Q}
 while(true){rounds++;let old=F,X=Array.from({length:N},(_,i)=>i).filter(i=>F&B[i]);
  for(let i=0;i<X.length;i++)for(let j=i+1;j<X.length;j++){let x=X[i],y=X[j],s=x^y;checks++;let C=[];for(let P of pairings[s]){let Q=cube(x,P);if(!(Q&Z))C.push({P,Q})}if(!C.length)return{ok:false,rounds,trace,checks,x,y,F:F.toString(),Z:Z.toString()};let force=C.reduce((s,v)=>s&v.Q,C[0].Q),add=force&~F;if(add){trace.push({x,y,rounds,add:add.toString(),P:C.map(v=>v.P)});F|=add}}
  if(F===old)break
 }return{ok:true,rounds,trace,checks,F:F.toString(),Z:Z.toString()}
}

function cubeTable(n){
 let M=1<<n,P=noncrossPairings(n),Q=Array.from({length:M},()=>Array(M).fill(null));let pop=new Uint8Array(M);for(let s=1;s<M;s++)pop[s]=pop[s&(s-1)]+1;
 for(let x=0;x<M;x++)if(!(pop[x]%2))for(let y=x+1;y<M;y++)if(!(pop[y]%2)){let s=x^y;Q[x][y]=P[s].map(P=>{let L=[x];for(let p of P){let m=L.length;for(let i=0;i<m;i++)L.push(L[i]^p)}return L.filter(v=>v!==x&&v!==y)})}
 return{Q,pop}
}
function fastMaxCube(n,em,T,detail=false){
 let M=1<<n,{Q,pop}=T,PM=new Uint8Array(M),L=[0];PM[0]=1;
 for(let s=1;s<M;s++)if(!(pop[s]%2)){let p=s&-s,a=31-Math.clz32(p);for(let r=em[a]&s;r;r&=r-1)if(PM[s^p^(r&-r)]){PM[s]=1;L.push(s);break}}
 for(let i=0;i<L.length;i++){let x=L[i];for(let j=i+1;j<L.length;j++){let y=L[j];if(pop[x^y]<=2)continue;let C=Q[x][y],good=false;for(let P of C){if(P.every(v=>PM[v])){good=true;break}}if(!good)return detail?{x,y,F:L}:false}}
 return true
}
function fastMaxCubeCensus(n){
 let M=prepare(n),g=setup(n,M),E=g.E,ix=Array.from({length:n},()=>Array(n).fill(-1));for(let i=0;i<E.length;i++){let[a,b]=E[i];ix[a][b]=ix[b][a]=i}let cross=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++)cross.push([(1<<ix[a][c])|(1<<ix[b][d]),(1<<ix[a][b])|(1<<ix[c][d]),(1<<ix[a][d])|(1<<ix[b][c])]);
 let T=cubeTable(n),st={n,local:0,bad:0,priorBad:0,newBad:0,first:null,firstNew:null};for(let s=0;s<1<<E.length;s++){if(cross.some(([x,y,z])=>(x&s)===x&&(y&s)!==y&&(z&s)!==z))continue;st.local++;let em=Array(n).fill(0);for(let i=0;i<E.length;i++)if(s>>i&1){let[a,b]=E[i];em[a]|=1<<b;em[b]|=1<<a}if(!fastMaxCube(n,em,T)){st.bad++;let admiss=g.prior(s);if(admiss)st.newBad++;else st.priorBad++;if(!st.first)st.first={s,H:E.filter((_,i)=>s>>i&1),q:fastMaxCube(n,em,T,true)};if(admiss&&!st.firstNew)st.firstNew={s,H:E.filter((_,i)=>s>>i&1),q:fastMaxCube(n,em,T,true)}}
 }return st
}

const fixed=[{"n":6,"H":[[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,3],[2,4]],"E":[[0,4],[1,2],[1,3],[1,4],[1,5],[2,4]],"C":[[0,4],[2,5]],"L":[[0],[],[1],[],[0],[1]],"sign":[0,0]},{"n":8,"H":[[0,1],[0,2],[1,2],[1,6],[1,7],[2,4],[2,6],[2,7],[3,4],[3,6],[3,7],[4,5],[4,6],[5,6],[6,7]],"E":[[0,1],[0,2],[1,2],[1,6],[2,4],[2,7],[3,4],[3,7],[4,5],[4,6],[5,6],[6,7]],"C":[[1,3],[3,5],[3,7],[4,7]],"L":[[],[0],[],[0,1,2],[3],[1],[],[3,2],[],[],[],[]],"sign":[1,0,0,0]}];
function amplifyExact(){let L=fixed.map(w=>{let g=brRotationWitness(w.n,w,true,true);ck(g.ok&&JSON.stringify(g.learned)===JSON.stringify(w.H));return numericPhysical(w.n,g)});return amplifyControls(L)}

function chartPfControl(){
 let seed=79136,R=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0},checks=0,stocks=0,maxAbs=0n;
 function det(A){if(!A.length)return 1n;let s=0n;for(let j=0;j<A.length;j++)s+=(j%2?-1n:1n)*A[0][j]*det(A.slice(1).map(Z=>Z.filter((_,i)=>i!==j)));return s}
 function pf(A){if(!A.length)return 1n;let s=0n;for(let j=1;j<A.length;j++)s+=(j%2?1n:-1n)*A[0][j]*pf(A.filter((_,i)=>i!==0&&i!==j).map(Z=>Z.filter((_,i)=>i!==0&&i!==j)));return s}
 for(let n=2;n<=9;n++)for(let z=0;z<64;z++){let a=1+R()%((1<<n)-2),A=Array.from({length:n},(_,i)=>i).filter(i=>a>>i&1),k=A.length,Y=Array.from({length:n},()=>Array(n).fill(0n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if((a>>i&1)!==(a>>j&1)){Y[i][j]=BigInt(R()%5);Y[j][i]=-Y[i][j]}
 let M=A.map((u,i)=>Array.from({length:n},(_,j)=>{if(a>>j&1)return u===j?1n:0n;let e=A.filter(v=>Math.min(u,j)<v&&v<Math.max(u,j)).length;return (e%2?-1n:1n)*(u<j?Y[u][j]:-Y[u][j])}));stocks++;
 for(let b=0;b<1<<n;b++)if(b.toString(2).replace(/0/g,'').length===k){let J=Array.from({length:n},(_,i)=>i).filter(i=>b>>i&1),S=Array.from({length:n},(_,i)=>i).filter(i=>(a^b)>>i&1),x=det(M.map(Z=>J.map(j=>Z[j]))),y=pf(S.map(i=>S.map(j=>Y[i][j])));ck(x===y,'chart Pf sign');checks++;if(x<0n)x=-x;if(x>maxAbs)maxAbs=x}
 }return{stocks,checks,maxAbs:maxAbs.toString()}
}
const mode=typeof process==='object'?(process.argv[2]||'--exact'):'--exact';if(typeof process==='object')console.log(JSON.stringify(mode==='--exact'?amplifyExact():mode==='--random'?amplifyRandom():mode==='--census'?[fastMaxCubeCensus(6),fastMaxCubeCensus(7)]:mode==='--chart'?chartPfControl():(()=>{throw Error(mode)})(),null,2));
