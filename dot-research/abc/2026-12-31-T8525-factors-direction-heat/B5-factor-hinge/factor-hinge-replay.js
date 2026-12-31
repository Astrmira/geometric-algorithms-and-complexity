'use strict';
const ck=(b,s)=>{if(!b)throw Error(s||'assert')};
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

function literalFull(n,h,E){
 let N=n+2*h,V=N+n,opp=v=>v<n?v+N:n+((v-n)^1),O=Array.from({length:V},()=>[]);for(let[a,b]of E){O[a].push(opp(b));O[b].push(opp(a))}
 let R=[];for(let a=0;a<V;a++){let Q=[a],S=new Uint8Array(V);S[a]=1;for(let i=0;i<Q.length;i++)for(let b of O[Q[i]])if(!S[b]){S[b]=1;Q.push(b)}R.push(S)}return {N,V,opp,O,R}
}
function productiveTrim(n,h,E){
 let G=literalFull(n,h,E),{N,R}=G,active=[],map=Array.from({length:N},(_,i)=>i<n?i:-1),self=0;for(let a=0;a<n;a++)self+=+R[a][N+a];if(self)return{ok:false,self};
 for(let i=0;i<h;i++){let p=n+2*i,q=p+1,A=Array.from({length:n},(_,a)=>a).some(a=>R[a][p]),B=Array.from({length:n},(_,a)=>a).some(a=>R[p][N+a]);if(A&&B){map[p]=n+2*active.length;map[q]=n+2*active.length+1;active.push(i)}}
 let F=E.filter(([a,b])=>map[a]>=0&&map[b]>=0).map(([a,b])=>[map[a],map[b]]),Q=literalFull(n,active.length,F);
 for(let a=0;a<n;a++)for(let b=0;b<n;b++)ck(R[a][N+b]===Q.R[a][Q.N+b],'trim old relation');
 return {ok:true,n,h:active.length,removed:h-active.length,E:F,G:Q}
}
function factorNormal(n,h,E,independent=true){
 let t=productiveTrim(n,h,E);if(!t.ok)return t;let {G}=t;h=t.h;E=t.E;let {N,R,opp}=G,comp=Array(N).fill(-1),K=[];
 for(let a=n;a<N;a++)if(comp[a]<0){let L=[];for(let b=n;b<N;b++)if(comp[b]<0&&R[a][b]&&R[b][a]){comp[b]=K.length;L.push(b)}K.push(L)}
 let mate=K.map(L=>comp[opp(L[0])]);for(let i=0;i<K.length;i++){ck(mate[i]!==i&&mate[mate[i]]===i,'mate SCC');for(let v of K[i]){ck(comp[opp(v)]===mate[i]);let A=false,B=false;for(let a=0;a<n;a++){A||=!!R[a][v];B||=!!R[v][N+a]}ck(A&&B,'trim productive both')}}
 let factors=[],fc=Array(K.length).fill(-1);for(let i=0;i<K.length;i++)if(fc[i]<0){fc[i]=fc[mate[i]]=factors.length;factors.push([i,mate[i]])}
 let adj=graphMatrix(n,h,E),allowed=[],unallowed=[],indChecks=0;
 for(let[a,b]of E)if(a>=n&&b>=n){let own=comp[a]===comp[opp(b)];ck((comp[b]===comp[opp(a)])===own);if(independent){let V=Array.from({length:2*h},(_,i)=>n+i).filter(v=>v!==a&&v!==b),real=perfectCount(adj,V)>0n;ck(real===own,'allowed PM/SCC');indChecks++}if(own)allowed.push([a,b]);else{ck(fc[comp[a]]!==fc[comp[b]],'induced factor');unallowed.push([a,b])}}
 // Check independent physical connected factor components of allowed edges + baseline M.
 let P=Array.from({length:2*h},(_,i)=>i);function root(a){return P[a]===a?a:P[a]=root(P[a])}function join(a,b){P[root(a)]=root(b)}
 for(let i=0;i<h;i++)join(2*i,2*i+1);for(let[a,b]of allowed){join(a-n,b-n);ck(comp[a]!==comp[b],'allowed bipartite')}
 for(let a=n;a<N;a++)for(let b=n;b<N;b++)ck((root(a-n)===root(b-n))===(fc[comp[a]]===fc[comp[b]]),'allowed factors');
 // Canonical SCC DAG and anti-symmetric scalar topological order.
 let O=K.map(()=>new Set),ind=Array(K.length).fill(0);for(let a=n;a<N;a++)for(let b of G.O[a])if(b>=n&&b<N&&comp[a]!==comp[b]&&!O[comp[a]].has(comp[b])){O[comp[a]].add(comp[b]);ind[comp[b]]++}
 let Q=Array.from({length:K.length},(_,i)=>i).filter(i=>!ind[i]),rank=Array(K.length);for(let j=0;j<Q.length;j++){let a=Q[j];rank[a]=j;for(let b of O[a])if(--ind[b]===0)Q.push(b)}ck(Q.length===K.length);
 let phi=rank.map((v,i)=>v-rank[mate[i]]);for(let i=0;i<K.length;i++){ck(phi[i]!==0&&phi[i]===-phi[mate[i]]);for(let j of O[i])ck(phi[i]<phi[j])}
 let F=factors.length,D=Array.from({length:F},()=>new Set),hinge=new Set,Pold=Array.from({length:n},()=>new Set),Qold=Array.from({length:n},()=>new Set),pos=v=>phi[comp[v]]>0,iid=v=>fc[comp[v]];
 for(let[a,b]of E){if(a<n){ck(b>=n);(pos(b)?Qold[a]:Pold[a]).add(iid(b));continue}
  if(b<n){(pos(a)?Qold[b]:Pold[b]).add(iid(a));continue}
  if(fc[comp[a]]===fc[comp[b]]){ck(pos(a)!==pos(b));continue}
  ck(!(pos(a)&&pos(b)),'no ++ comparison');let i=iid(a),j=iid(b);if(!pos(a)&&!pos(b))hinge.add([Math.min(i,j),Math.max(i,j)].join(','));else if(pos(a))D[i].add(j);else D[j].add(i);
 }
 let U=[];for(let i=0;i<F;i++){let S=new Set([i]),L=[i];for(let j=0;j<L.length;j++)for(let v of D[L[j]])if(!S.has(v)){S.add(v);L.push(v)}U.push(S)}
 for(let i=0;i<F;i++)for(let j=i+1;j<F;j++)ck(!(U[i].has(j)&&U[j].has(i)),'positive DAG');
 let H=[...hinge].map(s=>s.split(',').map(Number));for(let [a,b]of H)for(let c of U[a])ck(!U[b].has(c),'hinge common upper force mate');
 let Down=Qold.map(L=>new Set(Array.from({length:F},(_,i)=>i).filter(i=>[...L].some(j=>U[i].has(j))))),Up=Pold.map(L=>new Set([...L].flatMap(i=>[...U[i]]))),hit=(A,B)=>[...A].some(x=>B.has(x)),oldChecks=0;
 for(let a=0;a<n;a++)for(let b=0;b<n;b++){let got=hit(Up[a],Qold[b])||hit(Up[b],Qold[a])||H.some(([u,v])=>(Down[a].has(u)&&Down[b].has(v))||(Down[a].has(v)&&Down[b].has(u)));ck(got===!!R[a][N+b],'canonical one hinge');oldChecks++}
 let boolChecks=0;if(n<=10&&h<=10){let compatible=[];for(let z=0;z<1<<h;z++){let S=new Set;for(let i=0;i<h;i++)S.add(n+2*i+(z>>i&1));if(E.some(([a,b])=>S.has(a)&&S.has(b)))continue;let m=0;for(let a=0;a<n;a++)if(!E.some(([u,v])=>u===a&&S.has(v)||v===a&&S.has(u)))m|=1<<a;compatible.push(m)}ck(compatible.length>0);
  for(let m=0;m<1<<n;m++){let want=true;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(m>>a&1&&m>>b&1&&R[a][N+b])want=false;let got=compatible.some(z=>(z&m)===m);ck(got===want,'stable set projection');boolChecks++}}
 return {ok:true,n,h,removed:t.removed,factors:F,allowed:allowed.length,unallowed:unallowed.length,hinges:H.length,dag:D.reduce((s,a)=>s+a.size,0),indChecks,oldChecks,boolChecks,...(independent?{}:{})}
}
function factorCensus(n,h){
 let N=n+2*h,E0=[];for(let a=0;a<N;a++)for(let b=a+1;b<N;b++)if(b>=n&&!(a>=n&&((a-n)^1)===b-n))E0.push([a,b]);let st={n,h,all:1<<E0.length,selfReject:0,trim:0,removed:0,active:0,factors:0,allowed:0,unallowed:0,hinges:0,dag:0,indChecks:0,oldChecks:0,boolChecks:0,nontrivialSCC:0};
 for(let m=0;m<st.all;m++){let E=E0.filter((_,i)=>m>>i&1),r=factorNormal(n,h,E);if(!r.ok){st.selfReject++;continue}st.trim++;st.removed+=r.removed;st.active+=r.h;st.factors+=r.factors;st.allowed+=r.allowed;st.unallowed+=r.unallowed;st.hinges+=r.hinges;st.dag+=r.dag;st.indChecks+=r.indChecks;st.oldChecks+=r.oldChecks;st.boolChecks+=r.boolChecks;st.nontrivialSCC+=+(r.factors<r.h)}
 return st
}

function makeChipRing(k,flipMask=0,details=false){
 let n=2*k,h=4*k,N=n+2*h,E=[],rot=Array.from({length:N+n},()=>[]),P=(i,j)=>n+2*(4*((i+k)%k)+j),M=(i,j)=>P(i,j)+1;
 function add(a,b){E.push([a,b])}
 for(let i=0;i<k;i++){
  let p=j=>P(i,j),m=j=>M(i,j),old0=2*i,old1=old0+1;
  add(old0,m(0));add(old1,m(1));
  add(p(0),m(3));add(p(3),m(0));add(p(0),m(2));add(p(1),m(2));add(p(2),m(3));
  add(p(2),P(i+1,3));
  let Z=[[m(0),m(2),m(3)],[p(0),old0,p(3)],[m(1),m(2)],[p(1),old1],
         [m(2),P(i+1,3),m(3)],[p(2),p(1),p(0)],[m(3),P(i-1,2),m(0)],[p(3),p(0),p(2)]];
  for(let z=0;z<8;z++){let r=Z[z];if(flipMask>>z&1)r=[r[0],...r.slice(1).reverse()];rot[p(0)+z]=r}
  rot[old0]=[N+(old0+n-1)%n,N+old0,m(0)];rot[old1]=[N+old0,N+old1,m(1)];rot[N+old0]=[old0,old1];rot[N+old1]=[old1,(old1+1)%n];
 }
 let seen=new Set,F=[],darts=0;for(let a=0;a<rot.length;a++)for(let b of rot[a]){ck(rot[b].includes(a));darts++;if(seen.has(a+','+b))continue;let x=a,y=b,Q=[];do{let d=x+','+y;ck(!seen.has(d));seen.add(d);Q.push(x);let r=rot[y],z=r[(r.indexOf(x)+1)%r.length];x=y;y=z}while(x!==a||y!==b);F.push(Q)}
 let valid=N+n-darts/2+F.length===2&&F.some(Q=>Q.length===2*n&&Q.every(v=>v<n||v>=N));
 if(!valid)return {valid:false};let R=liftPhysical(n,h,E),oldReach=0;
 for(let a=0;a<n;a++)for(let b=0;b<n;b++){let i=a>>1,j=b>>1,want=(i+1)%k===j||(j+1)%k===i;ck(R[a][b]===want,'chip ring reach');oldReach+=+want;}
 return {valid:true,k,n,h,flipMask,darts,oldReach:oldReach/2,...(details?{E,rot}: {})}
}
function chipRotationSearch(){
 let good=[];for(let d=0;d<256;d++){let w=makeChipRing(3,d);if(w.valid)good.push(d)}return good
}

function voltageCover(G,details=false){
 let {n,h,E,rot}=G,N=n+2*h,V=N+n,faces=[],seen=new Set,darts=0,physical=new Set(E.map(([a,b])=>[Math.min(a,b),Math.max(a,b)].join(','))),matching=new Set;
 for(let i=0;i<h;i++)matching.add([n+2*i,n+2*i+1].join(','));
 for(let s of matching)physical.add(s);let key=(a,b)=>[Math.min(a,b),Math.max(a,b)].join(','),vol=(a,b)=>physical.has(key(a,b))?1:0;
 for(let a=0;a<V;a++)for(let b of rot[a]){darts++;ck(rot[b].includes(a));let d=a+','+b;if(seen.has(d))continue;let x=a,y=b,Q=[],par=0;do{let z=x+','+y;ck(!seen.has(z));seen.add(z);Q.push(x);par^=vol(x,y);let L=rot[y],u=L[(L.indexOf(x)+1)%L.length];x=y;y=u}while(x!==a||y!==b);faces.push({Q,par})}
 ck(V-darts/2+faces.length===2,'base plane');
 let lift=Array.from({length:2*V},(_,i)=>{let a=i>>1,s=i&1;return rot[a].map(b=>2*b+(s^vol(a,b)))}),ld=0,Lfaces=[],ls=new Set;
 for(let a=0;a<lift.length;a++)for(let b of lift[a]){ld++;ck(lift[b].includes(a));let d=a+','+b;if(ls.has(d))continue;let x=a,y=b,Q=[];do{let z=x+','+y;ck(!ls.has(z));ls.add(z);Q.push(x);let L=lift[y],u=L[(L.indexOf(x)+1)%L.length];x=y;y=u}while(x!==a||y!==b);Lfaces.push(Q)}
 let odd=faces.filter(f=>f.par),b=odd.length;ck(ld===2*darts&&Lfaces.length===2*faces.length-b);ck(b%2===0);let S=new Set,c=0;for(let a=0;a<lift.length;a++)if(!S.has(a)){c++;let Q=[a];S.add(a);for(let i=0;i<Q.length;i++)for(let u of lift[Q[i]])if(!S.has(u)){S.add(u);Q.push(u)}}ck(c===1||c===2);let chi=lift.length-ld/2+Lfaces.length,g=(2*c-chi)/2;ck(g>=0&&g%1===0&&chi===4-b);ck(c===1?b>=2&&g===(b-2)/2:b===0&&g===0);
 let pureOdd=0,pureOne=0,turns=[];for(let {Q,par} of faces)if(Q.every(v=>v>=n&&v<N)){let Z=[];for(let i=0;i<Q.length;i++){let a=Q[i],v=Q[(i+1)%Q.length];if(!matching.has(key(a,v)))Z.push([a,v])}
  if(!Z.length)continue;let t=0;for(let j=0;j<Z.length;j++){let b=Z[j][1],a=Z[(j+1)%Z.length][0];ck(a===b||a===n+((b-n)^1),'macro continuity');t+=+(a===b)}ck(t%2===par);if(par){pureOdd++;pureOne+=+(t===1);turns.push({face:Q,t})}}
 let rel=liftPhysical(n,h,E);if(rel.some((A,a)=>A.some(v=>v)))ck(c===1,'literal old demand connects boundary lifts');
 return {tag:G.tag,n,h,baseFaces:faces.length,liftFaces:Lfaces.length,darts,liftDarts:ld,odd:b,components:c,genus:g,pureOdd,pureOne,pureTurns:turns,...(details?{faces,E,rot}: {})}
}
function triangleNonfacial(){
 let n=2,h=3,E=[[2,4],[3,4],[2,6],[3,7],[0,5]],rot=[[9,8,5],[8,9],[3,6,4],[2,4,7],[2,3,5],[4,0],[2,7],[6,3],[0,1],[1,0]],tag='one-turn-nonfacial-blossom';
 let G={n,h,E,rot,tag};verifyPlane(n,h,E,rot);let V=voltageCover(G,true);ck(V.pureOdd===1&&V.pureOne===0&&V.pureTurns[0].t===3);let L=literalFull(n,h,E);ck(L.R[4][5]&&L.R[0][L.N]);return {...V,mate:[4,5],self:0,oddCycle:[2,3,4]}
}
function factorPlaneControls(){
 let out=[];
 for(let G of planeMatchingControls()){let f=factorNormal(G.n,G.h,G.E,true),v=voltageCover(G);out.push({tag:G.tag,f,v})}
 for(let k of [3,5,7,9,15,21,31,41]){let W=makeChipRing(k,34,true),G={...W,tag:'odd-chip-'+k},f=factorNormal(G.n,G.h,G.E,k===3),v=voltageCover(G);ck(f.ok&&f.removed===0);out.push({tag:G.tag,f,v})}
 return {records:out,negative:triangleNonfacial()}
}

function factorRandomPlane(){
 let st={trials:0,selfReject:0,denseReject:0,actual:0,trimRemoved:0,active:0,factors:0,allowed:0,unallowed:0,hinges:0,dag:0,indChecks:0,oldChecks:0,boolChecks:0,oddSCC:0,examples:[]},seed=91671;function rnd(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0}
 for(let n=5;n<=9;n++){let M=greedyPrepare(n),all=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)all.push([a,b]);for(let z=0;z<300;z++){st.trials++;let E=all.filter(()=>rnd()%100<10+z%35),C=[],L=E.map(()=>[]),sign=[];for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(cross(...E[i],...E[j])){let k=C.length,p=cp(M,...E[i],...E[j]);C.push([i,j]);L[i].push({k,p});L[j].push({k,p});sign.push(rnd()&1)}
   L=L.map(Z=>Z.sort((a,b)=>cmp(a.p.x,b.p.x)).map(z=>z.k));let h=C.length+L.filter(x=>!x.length).length;if(h>10){st.denseReject++;continue}let w=brRotationWitness(n,{E,C,L,sign},true,true);if(!w.ok){st.selfReject++;continue}let D=w.D.map(([a,p,b,q])=>[a<n?a:n+2*(a-n)+p,b<n?b:n+2*(b-n)+q]);let r=factorNormal(n,h,D,true);ck(r.ok);st.actual++;st.trimRemoved+=r.removed;st.active+=r.h;st.factors+=r.factors;st.allowed+=r.allowed;st.unallowed+=r.unallowed;st.hinges+=r.hinges;st.dag+=r.dag;st.indChecks+=r.indChecks;st.oldChecks+=r.oldChecks;st.boolChecks+=r.boolChecks;st.oddSCC+=+(r.factors<r.h);if(st.examples.length<10&&r.factors<r.h)st.examples.push({n,h,E,C,L,sign,D,rot:w.rot,r})
 }}return st
}

const mode=typeof process==='undefined'?'plane':(process.argv[2]||'plane'),jobs={abstract11:()=>factorCensus(1,1),abstract21:()=>factorCensus(2,1),abstract22:()=>factorCensus(2,2),abstract32:()=>factorCensus(3,2),random:()=>factorRandomPlane(),plane:()=>factorPlaneControls(),counter:()=>triangleNonfacial()};
if(mode==='all'){for(let[k,f]of Object.entries(jobs))console.log(k,JSON.stringify(f()));}else{ck(jobs[mode]);console.log(JSON.stringify(jobs[mode]()));}
