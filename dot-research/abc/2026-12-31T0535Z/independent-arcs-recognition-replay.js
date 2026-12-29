'use strict';
// Standalone exact combinatorial controls; execute with node.
const ok=(x,m)=>{if(!x)throw Error(m)};
const key=(a,b)=>a<b?a+','+b:b+','+a;
const Eset=E=>new Set(E.map(e=>key(...e)));
const eq=(A,B)=>A.size===B.size&&[...A].every(x=>B.has(x));
const pc=x=>{x=x>>>0;x-=x>>>1&0x55555555;x=(x&0x33333333)+(x>>>2&0x33333333);return ((x+(x>>>4)&0x0f0f0f0f)*0x01010101)>>>24};
const between=(a,b,c,n)=>{const d=(b-a+n)%n,e=(c-a+n)%n;return 0<d&&d<e};
function crosses(e,f,n){const [a,b]=e,[c,d]=f;return new Set([...e,...f]).size===4&&between(a,c,b,n)!==between(a,d,b,n)}
const dist=(a,b,n)=>(b-a+n)%n;
const canonical=(m,n)=>{const full=(1<<n)-1;let best=m;for(let b of[m,full^m])for(let r=0;r<2;r++){if(r){let x=0;for(let j=0;j<n;j++)if(b&(1<<j))x|=1<<(n-1-j);b=x}for(let i=0;i<n;i++){best=Math.min(best,b);b=((b<<1)&full)|(b>>(n-1))}}return best===m};
function ctx(n,colors){
 const A=[],B=[];for(let i=0;i<n;i++)((1<<i)&colors?A:B).push(i);
 const E=[];for(const a of A)for(const b of B)E.push([a,b]);
 const idx=new Map(E.map((e,i)=>[key(...e),i])),cross=[],squares=[];
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(crosses(E[i],E[j],n)){
  const[a,b]=E[i],[c,d]=E[j],v=idx.get(key(a,d)),w=idx.get(key(c,b));
  cross.push({i,j,need:[v,w],m:(1<<i)|(1<<j),s:(1<<v)|(1<<w)});
 }
 for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)for(let k=0;k<B.length;k++)for(let l=k+1;l<B.length;l++){
  const ids=[[A[i],B[k]],[A[i],B[l]],[A[j],B[k]],[A[j],B[l]]].map(e=>idx.get(key(...e)));
  squares.push({ids,mask:ids.reduce((m,i)=>m|(1<<i),0)});
 }
 return{n,colors,A,B,E,idx,cross,squares};
}
function isclosed(C,m){return C.cross.every(x=>(m&x.m)!==x.m||(m&x.s)===x.s)}
function cover(n,F){
 let best=n+1,mask=0;
 for(let m=0;m<1<<n;m++)if(pc(m)<best&&F.every(([a,b])=>m&(1<<a)||m&(1<<b))){best=pc(m);mask=m}
 return{best,mask};
}
function phys(n,l){return l<2*n?l>>1:l-n}
function project(n,t,W){
 const N=2*(n+t),adj=Array.from({length:N},()=>[]),pred=Array.from({length:N},()=>new Set),E=new Set;
 for(const[a,b]of W){adj[a].push(b^1);adj[b].push(a^1)}
 for(let a=0;a<n;a++){const Q=[2*a],S=new Set(Q);for(let i=0;i<Q.length;i++)for(const b of adj[Q[i]])if(!S.has(b)){S.add(b);Q.push(b)}ok(!S.has(2*a+1),'self conflict');for(const l of S)pred[l].add(a);for(let b=a+1;b<n;b++)if(S.has(2*b+1))E.add(key(a,b))}
 return{E,pred};
}
function sphere(n,t,W,rot){
 const N=n+2*t,R=rot.map(a=>[...a]),E=Eset(W.map(e=>e.map(l=>phys(n,l))));for(let k=0;k<t;k++)E.add(key(n+2*k,n+2*k+1));
 for(let i=0;i<n;i++){const next=N+i,prev=N+(i+n-1)%n;R[i]=[next,...R[i],prev];R.push([i,(i+1)%n]);E.add(key(i,next));E.add(key((i+1)%n,next))}
 let m=0;for(let a=0;a<R.length;a++){ok(new Set(R[a]).size===R[a].length,'repeated neighbor');m+=R[a].length;for(const b of R[a])ok(E.has(key(a,b))&&R[b].includes(a),'bad physical incidence')}m/=2;
 const Q=[0],vis=new Set(Q);for(let j=0;j<Q.length;j++)for(const v of R[Q[j]])if(!vis.has(v)){vis.add(v);Q.push(v)}
 ok(vis.size===R.length,'disconnected augmented graph');
 const seen=new Set;let F=0,outer=0;
 for(let a=0;a<R.length;a++)for(const b of R[a]){const start=a+','+b;if(seen.has(start))continue;let u=a,v=b,len=0,dummy=0,hidden=0;F++;
  do{const k=u+','+v;ok(!seen.has(k),'repeated face dart');seen.add(k);len++;if(v>=N)dummy++;if(v>=n&&v<N)hidden++;const L=R[v],j=L.indexOf(u),z=L[(j+L.length-1)%L.length];u=v;v=z}while(u!==a||v!==b);
  if(dummy===n&&hidden===0&&len===2*n)outer++;
 }
 ok(m===E.size&&seen.size===2*m&&R.length-m+F===2&&outer>=1,'nonplane augmented rotation '+JSON.stringify({n,t,V:R.length,m,F,rot,R}));
 return{physicalEdges:m-2*n,faces:F};
}
function cross(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){const c=a%b;a=b;b=c}return a}
function normalize(a){const g=gcd(gcd(a[0],a[1]),a[2]);if(g)a=a.map(x=>x/g);if(a[2]<0n)a=a.map(x=>-x);return a}
function geomCross(e,f){const[a,b]=e.slice().sort((a,b)=>a-b),[c,d]=f;if(new Set([a,b,c,d]).size!==4)return false;return(c>a&&c<b)!==(d>a&&d<b)}
function param(P,a,b,I){
 let num=(I[0]*P[a][2]-P[a][0]*I[2])*P[b][2],den=I[2]*(P[b][0]*P[a][2]-P[a][0]*P[b][2]);
 if(den<0n){num=-num;den=-den}ok(num>0n&&num<den,'proper crossing not interior parameter');
 const g=gcd(num,den);return[num/g,den/g];
}
const cmpP=(x,y)=>x[0]*y[1]<y[0]*x[1]?-1:x[0]*y[1]>y[0]*x[1]?1:0;
function generic(n){
 let seed=0x73455a11;
 for(let attempt=1;attempt<100;attempt++){
  let x=1;const P=[];for(let i=0;i<n;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;x+=1+seed%97;const t=BigInt(x);P.push(normalize([1n-t*t,2n*t,1n+t*t]))}
  const E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);
  const I=new Map,params=new Map(E.map(e=>[key(...e),[]]));let bad=false;
  for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(geomCross(E[i],E[j])){
   const[a,b]=E[i],[c,d]=E[j],p=normalize(cross(cross(P[a],P[b]),cross(P[c],P[d])));
   if(p[2]===0n){bad=true;break}
   const x=param(P,a,b,p),y=param(P,c,d,p);const k=key(a,b)+';'+key(c,d),l=key(c,d)+';'+key(a,b);
   I.set(k,p);I.set(l,p);params.get(key(a,b)).push(x);params.get(key(c,d)).push(y);
  }
  if(bad)continue;
  for(const L of params.values()){L.sort(cmpP);for(let i=1;i<L.length;i++)if(cmpP(L[i-1],L[i])===0)bad=true}
  if(!bad)return{P,I,attempt};
 }throw Error('generic placement exhausted');
}
function angle(v,w){
 const [x,y]=v,[X,Y]=w,h=y>0n||y===0n&&x>0n?0:1,H=Y>0n||Y===0n&&X>0n?0:1;
 if(h!==H)return h-H;const c=x*Y-y*X;return c>0n?-1:c<0n?1:0;
}
function ray(p,q){return[q[0]*p[2]-p[0]*q[2],q[1]*p[2]-p[1]*q[2]]}


function context(n){
 const E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);const idx=new Map(E.map((e,i)=>[key(...e),i])),G=generic(n),X=[];
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(crosses(E[i],E[j],n)){
  const[a,b]=E[i],[c,d]=E[j],p=G.I.get(key(a,b)+';'+key(c,d)),need0=(1<<idx.get(key(a,d)))|(1<<idx.get(key(c,b))),need1=(1<<idx.get(key(a,c)))|(1<<idx.get(key(b,d)));
  X.push({i,j,m:(1<<i)|(1<<j),need0,need1,p,pi:param(G.P,a,b,p),pj:param(G.P,c,d,p)});
 }
 return{n,E,idx,G,X};
}
function stock(C,H){
 const X=[],flex=[];for(const x of C.X)if((H&x.m)===x.m){
  const a=(H&x.need0)===x.need0,b=(H&x.need1)===x.need1;if(!a&&!b)return null;
  const j=X.length;X.push({...x,def:a?0:1});if(a&&b)flex.push(j);
 }
 const by=Array.from({length:C.E.length},()=>[]);
 for(let k=0;k<X.length;k++){const x=X[k];by[x.i].push({k,t:x.pi,sec:0});by[x.j].push({k,t:x.pj,sec:1})}
 for(const a of by)a.sort((x,y)=>cmpP(x.t,y.t));
 return{X,flex,by};
}
function wires(C,H,S,bits,withRotation=false){
 const{n,E,G}=C,{X,by}=S,t=X.length,W=[],sign=X.map(x=>x.def);for(let i=0;i<S.flex.length;i++)sign[S.flex[i]]=+(!!(bits&(1<<i)));
 const rays=Array.from({length:n+t},()=>[]),coords=G.P.concat(X.map(x=>x.p));
 for(let i=0;i<E.length;i++)if(H&(1<<i)){
  const[a,b]=E[i],L=by[i],path=[{v:a,l:2*a},...L.map(x=>({v:n+x.k,l:2*(n+x.k)+(x.sec?sign[x.k]:0)})),{v:b,l:2*b}];
  for(let j=1;j<path.length;j++){
   const u=path[j-1],v=path[j],U=u.l,V=v.v<n?v.l:v.l^1;W.push([U,V]);
   if(withRotation){rays[u.v].push({to:phys(n,V),vec:ray(coords[u.v],G.P[b]),pole:U&1,target:b});rays[v.v].push({to:phys(n,U),vec:ray(coords[v.v],G.P[a]),pole:V&1,target:a});}
  }
 }
 if(!withRotation)return W;
 const rot=Array.from({length:n+2*t},()=>[]);
 for(let a=0;a<n;a++)rot[a]=rays[a].sort((x,y)=>dist(a,x.target,n)-dist(a,y.target,n)).map(x=>x.to);
 for(let k=0;k<t;k++){
  const L=rays[n+k].sort((x,y)=>angle(x.vec,y.vec)),i=L.findIndex((x,i)=>x.pole===1&&L[(i+3)%4].pole===0),O=L.slice(i).concat(L.slice(0,i));
  ok(i>=0&&L.length===4&&O[0].pole===1&&O[1].pole===1&&O[2].pole===0&&O[3].pole===0,'signed split not contiguous');
  const p=n+2*k,q=p+1;rot[q]=[O[0].to,O[1].to,p];rot[p]=[O[2].to,O[3].to,q];
 }
 return{W,rot,t,sign};
}
function test(C,H,W,t,details=false){
 const n=C.n,N=2*(n+t),g=Array.from({length:N},()=>[]);
 for(const[a,b]of W){g[a].push(b^1);g[b].push(a^1)}
 let extras=0,self=0;
 for(let a=0;a<n;a++){
  const Q=[2*a],V=new Uint8Array(N);V[2*a]=1;
  for(let k=0;k<Q.length;k++)for(const l of g[Q[k]])if(!V[l]){V[l]=1;Q.push(l)}
  if(V[2*a+1]){if(!details)return 1;self|=1<<a}
  for(let b=a+1;b<n;b++){const e=1<<C.idx.get(key(a,b));if(V[2*b+1]){if(!(H&e)){if(!details)return 2;extras|=e}}else ok(!(H&e),'original demand lost')}
 }
 return details?{self,extras}:0;
}


function make(C,H,D){
 const k=D.X.length,g=Array.from({length:2*k},()=>[]),rg=Array.from({length:2*k},()=>[]),units=[],clauses=[];
 const add=(u,v)=>{g[u].push(v);rg[v].push(u)};
 for(let i=0;i<k;i++)if(!D.flex.includes(i)){const d=D.X[i].def;add(2*i+1-d,2*i+d);units.push([i,d])}
 const pairProduct=(A,B)=>A.every(a=>B.every(b=>a!==b&&!!(H&(1<<C.idx.get(key(a,b))))));
 const allow=(u,v)=>pairProduct(u.A,v.B)&&(!crosses(u.A,v.B,C.n)||pairProduct(v.A,u.B));
 const banks=D.by.map((L,e)=>L.map(({k})=>{const x=D.X[k],f=x.i===e?x.j:x.i,[a,b]=C.E[e],[c,d]=C.E[f];return{k,choices:[{A:[a,c],B:[b,d]},{A:[a,d],B:[b,c]}]};}));
 for(const L of banks)for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++)for(let a=0;a<2;a++)for(let b=0;b<2;b++){
  const u=L[i].choices[a],v=L[j].choices[b];if(!allow(u,v)&&!allow(v,u)){const p=2*L[i].k+a,q=2*L[j].k+b;add(p,q^1);add(q,p^1);clauses.push([L[i].k,a,L[j].k,b]);}
 }
 return{g,rg,k,banks,allow,units,clauses};
}
function sat(F,extra=[],order=null){
 const {g,rg,k}=F,N=g.length;
 for(const[i,s]of extra){g[2*i+1-s].push(2*i+s);rg[2*i+s].push(2*i+1-s)}
 const seen=new Uint8Array(N),finish=[],dfs=v=>{seen[v]=1;for(const w of g[v])if(!seen[w])dfs(w);finish.push(v)};
 for(const v of order||Array.from({length:N},(_,i)=>i))if(!seen[v])dfs(v);
 const comp=new Int16Array(N).fill(-1);let k0=0;const dfs2=v=>{comp[v]=k0;for(const w of rg[v])if(comp[w]<0)dfs2(w)};
 for(let i=finish.length-1;i>=0;i--)if(comp[finish[i]]<0){dfs2(finish[i]);k0++}
 for(const[i,s]of extra){g[2*i+1-s].pop();rg[2*i+s].pop();}
 const sign=[];for(let i=0;i<k;i++){if(comp[2*i]===comp[2*i+1])return null;sign.push(+(comp[2*i+1]>comp[2*i]))}
 for(const[i,s]of F.units.concat(extra))ok(sign[i]===s,'unit unsatisfied');
 for(const[i,a,j,b]of F.clauses)ok(sign[i]!==a||sign[j]!==b,'clause unsatisfied');
 return sign;
}
function precedence(F,sign){
 for(const L of F.banks){const g=L.map(()=>[]),deg=L.map(()=>0);
  for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){
   const u=L[i].choices[sign[L[i].k]],v=L[j].choices[sign[L[j].k]],a=F.allow(u,v),b=F.allow(v,u);
   ok(a||b,'SAT assignment not pairwise compatible');if(!a){g[j].push(i);deg[i]++}if(!b){g[i].push(j);deg[j]++}
  }
  const Q=[];for(let i=0;i<L.length;i++)if(!deg[i])Q.push(i);for(let k=0;k<Q.length;k++)for(const j of g[Q[k]])if(--deg[j]===0)Q.push(j);
  if(Q.length!==L.length){let path=[],seen=new Map;function dfs(v){seen.set(v,path.length);path.push(v);for(const u of g[v]){if(seen.has(u)&&seen.get(u)>=0)return path.slice(seen.get(u));if(!seen.has(u)){const q=dfs(u);if(q)return q}}seen.set(v,-1);path.pop();return null}
   for(let i=0;i<L.length;i++)if(deg[i]&&!seen.has(i)){const c=dfs(i);if(c)return{cycle:c.map(j=>L[j].k),banks:c.map(j=>L[j].choices[sign[L[j].k]])}}
   throw Error('cycle not found');
  }
 }
 return null;
}
function Wsign(C,H,D,sign,withRotation=false){
 const{n,E,G}=C,{X,by}=D,t=X.length,W=[],rays=Array.from({length:n+t},()=>[]),coords=G.P.concat(X.map(x=>x.p));
 for(let i=0;i<E.length;i++)if(H&(1<<i)){
  const[a,b]=E[i],L=by[i],path=[{v:a,l:2*a},...L.map(x=>({v:n+x.k,l:2*(n+x.k)+(x.sec?sign[x.k]:0)})),{v:b,l:2*b}];
  for(let j=1;j<path.length;j++){const u=path[j-1],v=path[j],U=u.l,V=v.v<n?v.l:v.l^1;W.push([U,V]);if(withRotation){rays[u.v].push({to:phys(n,V),vec:ray(coords[u.v],G.P[b]),pole:U&1,target:b});rays[v.v].push({to:phys(n,U),vec:ray(coords[v.v],G.P[a]),pole:V&1,target:a});}}
 }
 if(!withRotation)return W;
 const rot=Array.from({length:n+2*t},()=>[]);
 for(let a=0;a<n;a++)rot[a]=rays[a].sort((x,y)=>dist(a,x.target,n)-dist(a,y.target,n)).map(x=>x.to);
 for(let k=0;k<t;k++){const L=rays[n+k].sort((x,y)=>angle(x.vec,y.vec)),i=L.findIndex((x,i)=>x.pole===1&&L[(i+3)%4].pole===0),O=L.slice(i).concat(L.slice(0,i));ok(i>=0&&L.length===4&&O[0].pole===1&&O[1].pole===1&&O[2].pole===0&&O[3].pole===0,'split wrong');const p=n+2*k,q=p+1;rot[q]=[O[0].to,O[1].to,p];rot[p]=[O[2].to,O[3].to,q];}
 return{W,rot,t};
}
function has(C,H,a,b){return !!(H&(1<<C.idx.get(key(a,b))))}
function f5(C,H){const n=C.n;for(let a=0;a<n;a++)for(const d0 of[1,-1]){const V=Array.from({length:n-1},(_,i)=>(a+(i+1)*d0+2*n)%n);for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++)for(let k=j+1;k<V.length;k++)for(let l=k+1;l<V.length;l++){const[s,b,c,d]=[V[i],V[j],V[k],V[l]];if(has(C,H,a,b)&&has(C,H,s,c)&&has(C,H,s,d)&&!has(C,H,a,c)&&!has(C,H,b,d))return true;}}return false}
function f6(C,H){const n=C.n;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++)for(let e=d+1;e<n;e++)for(let f=e+1;f<n;f++)for(const A of[[a,c,e],[b,d,f]]){const B=[a,b,c,d,e,f].filter(v=>!A.includes(v));if(A.every((x,i)=>A.slice(i+1).every(y=>!has(C,H,x,y)))&&A.every(x=>B.every(y=>has(C,H,x,y)))&&B.some((x,i)=>B.slice(i+1).some(y=>has(C,H,x,y))))return true;}return false}
function info(C,H,D,sign){return{H,E:C.E.filter((_,i)=>H&(1<<i)),cross:D.X.length,flex:D.flex.length,sign};}
function rotateCanon(C,H){let best=H,n=C.n;for(let a=0;a<n;a++)for(const d of[1,-1]){let x=0;for(let i=0;i<C.E.length;i++)if(H&(1<<i)){let[u,v]=C.E[i];u=(a+d*u+n)%n;v=(a+d*v+n)%n;x|=1<<C.idx.get(key(u,v));}best=Math.min(best,x);}return best;}
function stats(){return{stocks:0,local:0,knownForbidden:0,satFail:0,newSatFail:0,satPass:0,firstCycle:0,firstStraight:0,anyStraight:0,unresolved:0,satCalls:0,examplesNewFail:[],examplesCycle:[],examplesUnresolved:[]}}
function run(n=7){
 const C=context(n),S=stats(),badSeen=new Set,unSeen=new Set;let seed=0xa42f8e71;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};
 for(let H=0;H<1<<C.E.length;H++){S.stocks++;const D=stock(C,H);if(!D)continue;S.local++;
  const known=f5(C,H)||f6(C,H);if(known)S.knownForbidden++;
  const F=make(C,H,D);let sign=sat(F);S.satCalls++;
  if(!sign){S.satFail++;if(!known){S.newSatFail++;const k=rotateCanon(C,H);if(!badSeen.has(k)&&S.examplesNewFail.length<30){badSeen.add(k);S.examplesNewFail.push(info(C,H,D,null));}}continue;}
  ok(!known,'known forbidden passes pairwise SAT');S.satPass++;
  const cy=precedence(F,sign);if(cy){S.firstCycle++;if(S.examplesCycle.length<10)S.examplesCycle.push({...info(C,H,D,sign),...cy});}
  let solved=test(C,H,Wsign(C,H,D,sign),D.X.length)===0;if(solved)S.firstStraight++;
  if(!solved){
   // Check all assignments for few flexible signs; for many, try
   // alternative topological SCC orders and forced flips only.
   if(D.flex.length<=12){for(let m=0;m<1<<D.flex.length&&!solved;m++){
    const x=D.X.map(q=>q.def);for(let i=0;i<D.flex.length;i++)x[D.flex[i]]=+(!!(m&(1<<i)));
    if(test(C,H,Wsign(C,H,D,x),D.X.length)===0){solved=true;sign=x;}}
   }else{
    for(let j=0;j<30&&!solved;j++){const L=Array.from({length:F.k*2},(_,i)=>i);for(let k=L.length-1;k>0;k--){const u=Math.floor(rand()*(k+1));[L[k],L[u]]=[L[u],L[k]]}
     const x=sat(F,[],L);S.satCalls++;if(x&&test(C,H,Wsign(C,H,D,x),D.X.length)===0){solved=true;sign=x;}}
   }
  }
  if(solved)S.anyStraight++;
  else{S.unresolved++;const k=rotateCanon(C,H);if(!unSeen.has(k)&&S.examplesUnresolved.length<30){unSeen.add(k);S.examplesUnresolved.push(info(C,H,D,sign));}}
 }
 return{n,...S}
}


function n9Prep(){
 const C7=context(7),C8=context(8),L7=[],F7=new Uint8Array(1<<21);
 const loc=(C,H)=>C.X.every(x=>(H&x.m)!==x.m||(H&x.need0)===x.need0||(H&x.need1)===x.need1);
 for(let H=0;H<1<<21;H++)if(loc(C7,H)&&!f5(C7,H)&&!f6(C7,H)){F7[H]=1;L7.push(H);}
 ok(L7.length===97079,'F7');
 const T8=[];for(let d=0;d<7;d++){
  let map=C8.E.map(([u,v])=>u===d||v===d?-1:C7.idx.get(key(u-+(u>d),v-+(v>d))));
  let L=new Uint32Array(1<<14),R=new Uint32Array(1<<14);for(let m=1;m<1<<14;m++){let b=m&-m,j=31-Math.clz32(b);L[m]=L[m^b]|(map[j]>=0?1<<map[j]:0);R[m]=R[m^b]|(map[j+14]>=0?1<<map[j+14]:0);}T8.push([L,R]);
 }
 const e8=Array.from({length:128},(_,m)=>C8.E.reduce((x,[a,b],i)=>b===7&&(m>>a&1)?x|(1<<i):x,0)),F8=new Uint32Array(1<<23),exts=[];let count8=0;
 for(let H of L7){
  const base=C7.E.reduce((x,e,i)=>H>>i&1?x|(1<<C8.idx.get(key(...e))):x,0),ext=[];
  for(let i=0;i<128;i++){const q=base|e8[i],a=q&16383,b=q>>>14;let pass=true;
   for(let d=0;d<7;d++)if(!F7[T8[d][0][a]|T8[d][1][b]]){pass=false;break;}
   if(pass){F8[q>>>5]|=1<<(q&31);ext.push(i);count8++;}
  }exts.push(ext);
 }ok(count8===1545936,'F8');
 const n=9,E=[],idx=Array.from({length:n},()=>Array(n).fill(-1));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){idx[a][b]=idx[b][a]=E.length;E.push([a,b]);}
 function chunksFrom(entries){let z=[0,0,0];for(let e of entries)z[Math.floor(e/12)]|=1<<(e%12);return z;}
 const bases=L7.map(H=>chunksFrom(C7.E.flatMap(([a,b],i)=>H>>i&1?[idx[a][b]]:[]))),add7=[],add8=[];
 for(let a=0;a<128;a++){add7.push(chunksFrom(Array.from({length:7},(_,i)=>i).filter(i=>a>>i&1).map(i=>idx[i][7])));add8.push(chunksFrom(Array.from({length:7},(_,i)=>i).filter(i=>a>>i&1).map(i=>idx[i][8])));}
 const edge78=idx[7][8];ok(edge78===35);
 const T9=[];for(let d=0;d<7;d++){
  const map=E.map(([u,v])=>u===d||v===d?-1:C8.idx.get(key(u-+(u>d),v-+(v>d))));
  const A=Array.from({length:3},()=>new Uint32Array(4096));
  for(let c=0;c<3;c++)for(let m=1;m<4096;m++){let b=m&-m,j=31-Math.clz32(b),q=map[c*12+j];A[c][m]=A[c][m^b]|(q>=0?1<<q:0);}
  T9.push(A);
 }
 const rows=Array.from({length:n},()=>Array.from({length:3},()=>new Uint16Array(4096)));for(let u=0;u<n;u++)for(let c=0;c<3;c++)for(let m=1;m<4096;m++){
  let b=m&-m,j=31-Math.clz32(b),e=E[c*12+j];rows[u][c][m]=rows[u][c][m^b]|(e.includes(u)?1<<e.find(v=>v!==u):0);
 }
 const crossMasks=E.map(e=>{let a=0,b=0;for(let i=0;i<E.length;i++)if(geomCross(e,E[i])){if(i<32)a|=1<<i;else b|=1<<(i-32);}return[a,b];});
 const ends=E.map(e=>e.reduce((x,i)=>x|(1<<i),0)),bad=Array.from({length:1<<n},()=>new Uint8Array(1<<n));
 for(let a=0;a<1<<n;a++)for(let b=0;b<a;b++){
  let x=pc(a&b)>=3;for(let i=0;i<n&&!x;i++)if(a>>i&1)for(let j=i+1;j<n&&!x;j++)if(a>>j&1){let I=((1<<j)-1)^((1<<(i+1))-1),O=511&~(I|(1<<i)|(1<<j));if((b&I)&&(b&O))x=true;}if(x)bad[a][b]=bad[b][a]=1;
 }
 const perm=[];
 for(let a=0;a<n;a++)for(let d of[1,-1]){const map=E.map(([u,v])=>idx[(a+d*u+n)%n][(a+d*v+n)%n]),A=Array.from({length:3},()=>new Float64Array(4096));
  for(let c=0;c<3;c++)for(let m=1;m<4096;m++){let b=m&-m,j=31-Math.clz32(b);A[c][m]=A[c][m^b]+2**map[c*12+j];}perm.push(A);
 }
 return {L7,exts,F8,bases,add7,add8,T9,rows,crossMasks,ends,bad,perm,E,idx};
}
function fullCluster(a,b,c,M){
 const {crossMasks,ends,bad}=M,Q=[];let lo=(a|b<<12|(c&255)<<24)>>>0,hi=c>>>8;
 while(lo||hi){
  let i;if(lo){let x=lo&-lo;i=31-Math.clz32(x);lo=(lo&~x)>>>0;}else{let x=hi&-hi;i=32+31-Math.clz32(x);hi&=~x;}
  let C=[i],T=ends[i];for(let u of C){
   let x=(lo&crossMasks[u][0])>>>0,y=hi&crossMasks[u][1];lo=(lo&~x)>>>0;hi&=~y;
   while(x){let e=x&-x,j=31-Math.clz32(e);x=(x&~e)>>>0;C.push(j);T|=ends[j];}
   while(y){let e=y&-y,j=32+31-Math.clz32(e);y&=~e;C.push(j);T|=ends[j];}
  }if(T===511)return true;Q.push(T);
 }
 while(true){let z=null;outer:for(let i=0;i<Q.length;i++)for(let j=0;j<i;j++)if(bad[Q[i]][Q[j]]){z=[i,j];break outer;}if(!z)return false;let [i,j]=z,T=Q[i]|Q[j];if(T===511)return true;Q.splice(i,1);Q.splice(j,1);Q.push(T);}
}
function canonical9(a,b,c,M){const x=a+4096*b+16777216*c;for(let P of M.perm)if(P[0][a]+P[1][b]+P[2][c]<x)return false;return true;}
function run9(onCanonical){
 const M=n9Prep(),S={sevenList:M.L7.length,eightPass:1545936,generated:0,hereditaryPass:0,adjacentTwin:0,properClusters:0,irreducible:0,canonicalIrreducible:0};
 const row=new Uint16Array(9);
 for(let k=0;k<M.L7.length;k++){const base=M.bases[k],L=M.exts[k];for(let x of L)for(let y of L){
  const a=base[0]|M.add7[x][0]|M.add8[y][0],b=base[1]|M.add7[x][1]|M.add8[y][1],c0=base[2]|M.add7[x][2]|M.add8[y][2];
  for(let z=0;z<2;z++){
   S.generated++;let c=c0|(z<<11),pass=true;
   for(let T of M.T9){let H=T[0][a]|T[1][b]|T[2][c];if(!(M.F8[H>>>5]>>(H&31)&1)){pass=false;break;}}
   if(!pass)continue;S.hereditaryPass++;
   for(let i=0;i<9;i++)row[i]=M.rows[i][0][a]|M.rows[i][1][b]|M.rows[i][2][c];
   let twin=false;for(let i=0;i<9;i++){let j=(i+1)%9;if(((row[i]^row[j])&~((1<<i)|(1<<j)))===0){twin=true;break;}}
   if(twin){S.adjacentTwin++;continue;}
   if(!fullCluster(a,b,c,M)){S.properClusters++;continue;}
   S.irreducible++;if(canonical9(a,b,c,M)){S.canonicalIrreducible++;if(onCanonical)onCanonical(a,b,c,M);}
  }
 }}
 return S;
}


function contextWide(n){
 const E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);const idx=new Map(E.map((e,i)=>[key(...e),i])),G=generic(n),X=[];
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(crosses(E[i],E[j],n)){
  const[a,b]=E[i],[c,d]=E[j],p=G.I.get(key(a,b)+';'+key(c,d)),need0=[idx.get(key(a,d)),idx.get(key(c,b))],need1=[idx.get(key(a,c)),idx.get(key(b,d))];
  X.push({i,j,need0,need1,p,pi:param(G.P,a,b,p),pj:param(G.P,c,d,p)});
 }
 return{n,E,idx,G,X};
}

function stockWide(C,H){
 const X=[],flex=[];for(const x of C.X)if(H[x.i]&&H[x.j]){
  const a=x.need0.every(i=>H[i]),b=x.need1.every(i=>H[i]);if(!a&&!b)return null;
  const j=X.length;X.push({...x,def:a?0:1});if(a&&b)flex.push(j);
 }
 const by=Array.from({length:C.E.length},()=>[]);
 for(let k=0;k<X.length;k++){const x=X[k];by[x.i].push({k,t:x.pi,sec:0});by[x.j].push({k,t:x.pj,sec:1})}
 for(const a of by)a.sort((x,y)=>cmpP(x.t,y.t));
 return{X,flex,by};
}

function makeWide(C,H,D){
 const k=D.X.length,g=Array.from({length:2*k},()=>[]),rg=Array.from({length:2*k},()=>[]),units=[],clauses=[];
 const add=(u,v)=>{g[u].push(v);rg[v].push(u)};
 for(let i=0;i<k;i++)if(!D.flex.includes(i)){const d=D.X[i].def;add(2*i+1-d,2*i+d);units.push([i,d])}
 const pairProduct=(A,B)=>A.every(a=>B.every(b=>a!==b&&!!H[C.idx.get(key(a,b))]));
 const allow=(u,v)=>pairProduct(u.A,v.B)&&(!crosses(u.A,v.B,C.n)||pairProduct(v.A,u.B));
 const banks=D.by.map((L,e)=>L.map(({k})=>{const x=D.X[k],f=x.i===e?x.j:x.i,[a,b]=C.E[e],[c,d]=C.E[f];return{k,choices:[{A:[a,c],B:[b,d]},{A:[a,d],B:[b,c]}]};}));
 for(const L of banks)for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++)for(let a=0;a<2;a++)for(let b=0;b<2;b++){
  const u=L[i].choices[a],v=L[j].choices[b];if(!allow(u,v)&&!allow(v,u)){const p=2*L[i].k+a,q=2*L[j].k+b;add(p,q^1);add(q,p^1);clauses.push([L[i].k,a,L[j].k,b]);}
 }
 return{g,rg,k,banks,allow,units,clauses};
}

function WsignWide(C,H,D,sign,withRotation=false){
 const{n,E,G}=C,{X,by}=D,t=X.length,W=[],rays=Array.from({length:n+t},()=>[]),coords=G.P.concat(X.map(x=>x.p));
 for(let i=0;i<E.length;i++)if(H[i]){
  const[a,b]=E[i],L=by[i],path=[{v:a,l:2*a},...L.map(x=>({v:n+x.k,l:2*(n+x.k)+(x.sec?sign[x.k]:0)})),{v:b,l:2*b}];
  for(let j=1;j<path.length;j++){const u=path[j-1],v=path[j],U=u.l,V=v.v<n?v.l:v.l^1;W.push([U,V]);if(withRotation){rays[u.v].push({to:phys(n,V),vec:ray(coords[u.v],G.P[b]),pole:U&1,target:b});rays[v.v].push({to:phys(n,U),vec:ray(coords[v.v],G.P[a]),pole:V&1,target:a});}}
 }
 if(!withRotation)return W;
 const rot=Array.from({length:n+2*t},()=>[]);
 for(let a=0;a<n;a++)rot[a]=rays[a].sort((x,y)=>dist(a,x.target,n)-dist(a,y.target,n)).map(x=>x.to);
 for(let k=0;k<t;k++){const L=rays[n+k].sort((x,y)=>angle(x.vec,y.vec)),i=L.findIndex((x,i)=>x.pole===1&&L[(i+3)%4].pole===0),O=L.slice(i).concat(L.slice(0,i));ok(i>=0&&L.length===4&&O[0].pole===1&&O[1].pole===1&&O[2].pole===0&&O[3].pole===0,'split wrong');const p=n+2*k,q=p+1;rot[q]=[O[0].to,O[1].to,p];rot[p]=[O[2].to,O[3].to,q];}
 return{W,rot,t};
}

function testWide(C,H,W,t){
 const n=C.n,N=2*(n+t),g=Array.from({length:N},()=>[]);
 for(const[a,b]of W){g[a].push(b^1);g[b].push(a^1)}
 for(let a=0;a<n;a++){
  const Q=[2*a],V=new Uint8Array(N);V[2*a]=1;
  for(let k=0;k<Q.length;k++)for(const l of g[Q[k]])if(!V[l]){V[l]=1;Q.push(l)}
  if(V[2*a+1])return 1;
  for(let b=a+1;b<n;b++){const e=C.idx.get(key(a,b));if(V[2*b+1]){if(!H[e])return 2;}else ok(!H[e],'original demand lost')}
 }
 return 0;
}

function nineSolve(){
 const C=contextWide(9),S={count:0,orbitCount:0,satFail:[],firstCycle:[],firstStraight:0,solved:0,unresolved:[],physicalEdges:0,maxT:0,satCalls:0,trials:0},examples=[];
 let seed=0xa42f8e71;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};
 const R=run9((a,b,c,M)=>{
  S.count++;const x=a+b*4096+c*16777216,H=Array.from({length:36},(_,i)=>Math.floor(x/2**i)%2),D=stockWide(C,H);ok(D,'local fail');
  const orbit=new Set(M.perm.map(P=>P[0][a]+P[1][b]+P[2][c])).size;S.orbitCount+=orbit;
  const F=makeWide(C,H,D);let sign=sat(F);S.satCalls++;
  if(!sign){S.satFail.push({x,E:C.E.filter((_,i)=>H[i]),orbit});return;}
  const cy=precedence(F,sign);if(cy)S.firstCycle.push({x,cy});
  let solved=testWide(C,H,WsignWide(C,H,D,sign),D.X.length)===0;S.trials++;
  if(solved)S.firstStraight++;
  if(!solved){
   for(let j=0;j<80&&!solved;j++){const L=Array.from({length:F.k*2},(_,i)=>i);for(let k=L.length-1;k>0;k--){const u=Math.floor(rand()*(k+1));[L[k],L[u]]=[L[u],L[k]]}
     const x=sat(F,[],L);S.satCalls++;if(x){S.trials++;if(testWide(C,H,WsignWide(C,H,D,x),D.X.length)===0){solved=true;sign=x;}}}
   if(D.flex.length<=15)for(let m=0;m<1<<D.flex.length&&!solved;m++){
    const x=D.X.map(q=>q.def);for(let i=0;i<D.flex.length;i++)x[D.flex[i]]=+(!!(m&(1<<i)));
    if(F.clauses.some(([i,a,j,b])=>x[i]===a&&x[j]===b))continue;
    S.trials++;if(testWide(C,H,WsignWide(C,H,D,x),D.X.length)===0){solved=true;sign=x;}
   }
  }
  if(solved){const {W,rot,t}=WsignWide(C,H,D,sign,true);const q=sphere(9,t,W,rot);ok(testWide(C,H,W,t)===0,'verify');S.solved++;S.physicalEdges+=q.physicalEdges;S.maxT=Math.max(S.maxT,t);}
  else S.unresolved.push({x,orbit,flex:D.flex.length,cross:D.X.length,E:C.E.filter((_,i)=>H[i]),sign});
  if(S.count%500===0)console.error(JSON.stringify({count:S.count,solved:S.solved,unresolved:S.unresolved.length,satFail:S.satFail.length,firstCycle:S.firstCycle.length}));
 });
 ok(S.orbitCount===R.irreducible,'orbit count');return{...R,...S};
}


function spineRealizer(C,H,a,b,p,q,ll){
 const n=C.n,L=Array.from({length:n},(_,i)=>(a+i)%n).filter(i=>between(a,i,b,n)),R=Array.from({length:n},(_,i)=>(a-i+n)%n).filter(i=>between(b,i,a,n)),has=(a,b)=>a!==b&&H[C.idx.get(key(a,b))];
 if(!L.every((x,i)=>L.slice(i+1).every(y=>!has(x,y)))||!R.every((x,i)=>R.slice(i+1).every(y=>!has(x,y))))return null;
 const T=[...new Set([...L,...R].flatMap(x=>[...(p[x]<ll?[p[x]]:[]),...(q[x]>=0?[q[x]]:[])]))].sort((a,b)=>a-b);
 if(!T.length)T.push(0);const k=T.length,tl=new Map(T.map((v,i)=>[v,2*(n+i)])),W=[],R0=Array.from({length:n+2*k},()=>[]),fan=Array.from({length:n+2*k},()=>[[],[]]);
 const V=[a];for(let i=0;i<k;i++)V.push(n+2*i+1,n+2*i);V.push(b);
 const wire=(x,y)=>{W.push([x,y]);};
 wire(2*a,2*n+1);for(let i=0;i+1<k;i++)wire(2*(n+i),2*(n+i+1)+1);wire(2*(n+k-1),2*b);
 let t=k;
 for(const [side,d] of [[L,0],[R,1]]){
  const both=side.filter(x=>p[x]<ll&&q[x]>=0);
  let done=false;for(const x of side){
   const u=tl.get(p[x]),v=tl.get(q[x]);let P=p[x]<ll,Q=q[x]>=0;
   if(!P&&!Q)continue;
   if(P&&Q&&both.length>=2){
    if(done)continue;done=true;const z=2*(n+t),zp=phys(n,z),zn=phys(n,z^1);t++;
    R0.push([],[]);for(const y of both){wire(2*y,z^1);R0[y]=[zn];}
    wire(z,u^1);wire(z,v);const hp=phys(n,v),pp=phys(n,u^1);
    R0[zp]=d?[hp,pp,zn]:[pp,hp,zn];R0[zn]=[zp,...(d?[...both].reverse():both)];
    fan[hp][d].push(zp);fan[pp][d].push(zp);
   }else{
    if(P){wire(2*x,u^1);fan[phys(n,u^1)][d].push(x);}
    if(Q){wire(2*x,v);fan[phys(n,v)][d].push(x);}
    R0[x]=P&&Q?(d?[phys(n,v),phys(n,u^1)]:[phys(n,u^1),phys(n,v)]):P?[phys(n,u^1)]:[phys(n,v)];
   }
  }
 }
 for(let i=1;i<V.length-1;i++){let x=V[i],left=V[i-1],right=V[i+1];R0[x]=[right,...fan[x][1].slice().reverse(),left,...fan[x][0]];}
 R0[a]=[V[1]];R0[b]=[V[V.length-2]];
 ok(t<=n,'spine paid exceeds n');
 ok(testWide(C,H,W,t)===0,'spine literal projection');
 const plane=sphere(n,t,W,R0);
 return{t,edges:plane.physicalEdges,agg:t-k};
}


function independentCutSolve(C,H,a,b){
 const n=C.n,L=Array.from({length:n},(_,i)=>(a+i)%n).filter(i=>between(a,i,b,n)),R=Array.from({length:n},(_,i)=>(a-i+n)%n).filter(i=>between(b,i,a,n)),has=(a,b)=>a!==b&&H[C.idx.get(key(a,b))];
 if(!has(a,b)||!L.every((x,i)=>L.slice(i+1).every(y=>!has(x,y)))||!R.every((x,i)=>R.slice(i+1).every(y=>!has(x,y))))return null;
 const P=new Int32Array(n).fill(-1),Q=new Int32Array(n).fill(-1),E=[];let N=0;
 const add=(u,v,strict)=>{if(u>=0&&v>=0)E.push([u,v,+strict]);},type=x=>(has(x,a)?1:0)+(has(x,b)?2:0);
 for(const side of[L,R]){
  let prev=0,prevP=-1,prevQ=-1,bothP=-1,bothQ=-1;
  for(let x of side){
   const z=type(x),z0=z===3?2:z===2?3:z;if(!z)continue;
   if(z0<prev)return null;prev=z0;
   if(z===3){if(bothP<0){bothP=N++;bothQ=N++;}P[x]=bothP;Q[x]=bothQ;}
   else if(z===1)Q[x]=N++;else if(z===2)P[x]=N++;
   if(P[x]>=0){add(prevP,P[x],false);prevP=P[x];}
   if(Q[x]>=0){add(prevQ,Q[x],false);prevQ=Q[x];}
  }
  for(let x of side)for(let y of side)add(Q[x],P[y],true);
 }
 let special=[];
 for(const x of L)for(const y of R){
  const A=P[x]>=0&&Q[y]>=0,B=P[y]>=0&&Q[x]>=0;
  if(has(x,y)){
   if(!A&&!B)return null;
   if(A&&B)special.push([[P[x],Q[y],0],[P[y],Q[x],0]]);
   else if(A)add(P[x],Q[y],false);else add(P[y],Q[x],false);
  }else{if(A)add(Q[y],P[x],true);if(B)add(Q[x],P[y],true);}
 }
 for(const d of special.length?[0,1]:[0]){
  const all=E.concat(special.map(x=>x[d])),g=Array.from({length:N},()=>[]),rg=Array.from({length:N},()=>[]);
  for(const[u,v]of all){g[u].push(v);rg[v].push(u);}
  const seen=new Uint8Array(N),finish=[],dfs=v=>{seen[v]=1;for(let w of g[v])if(!seen[w])dfs(w);finish.push(v);};for(let i=0;i<N;i++)if(!seen[i])dfs(i);
  const comp=new Int32Array(N).fill(-1);let k=0;const dfs2=v=>{comp[v]=k;for(let w of rg[v])if(comp[w]<0)dfs2(w);};for(let i=finish.length-1;i>=0;i--)if(comp[finish[i]]<0){dfs2(finish[i]);k++;}
  if(all.some(([u,v,s])=>s&&comp[u]===comp[v]))continue;
  // SCC numbers in Kosaraju order are a topological order.
  ok(all.every(([u,v,s])=>s?comp[u]<comp[v]:comp[u]<=comp[v]),'bad order');
  const p=Array.from(P,x=>x<0?k:comp[x]),q=Array.from(Q,x=>x<0?-1:comp[x]);
  for(let x of L.concat(R))ok(q[x]<p[x],'self profile');
  for(let x of L)for(let y of R)ok((p[x]<=q[y]||p[y]<=q[x])===!!has(x,y),'wrong cross profile');
  const real=spineRealizer(C,H,a,b,p,q,k);ok(real,'construction absent');
  return{...real,p,q,k};
 }
 return null;
}
function independentExact(n,limit=null){
 const C=contextWide(n),D={n,graphs:0,admissible:0,recognized:0,paid:0,maxPaid:0,physicalEdges:0,bothAgg:0,perCut:[],rngSeed:0x3154927};
 const local=(H)=>C.X.every(x=>!H[x.i]||!H[x.j]||x.need0.every(i=>H[i])||x.need1.every(i=>H[i]));
 const rand=()=>{D.rngSeed=(Math.imul(D.rngSeed,1664525)+1013904223)>>>0;return D.rngSeed/2**32;};
 for(let b=1;b<n;b++){const f=C.idx.get(key(0,b)),Q=C.E.flatMap(([u,v],i)=>i===f?[]:(u===0||v===0||u===b||v===b||(u<b)!==(v<b))?[i]:[]);
  let S={b,vars:Q.length,graphs:0,admissible:0};for(let m=0;m<(limit===null?2**Q.length:Math.min(limit,2**Q.length));m++){
   let X=limit===null||2**Q.length<=limit?m:Math.floor(rand()*2**Q.length),H=C.E.map(()=>false);H[f]=true;for(let i=0;i<Q.length;i++)if(X>>i&1)H[Q[i]]=true;
   let mask=H.reduce((s,b,i)=>b?s|(1<<i):s,0),known=local(H)&&!f5(C,mask)&&!f6(C,mask),q=independentCutSolve(C,H,0,b);
   D.graphs++;S.graphs++;if(known){D.admissible++;S.admissible++;}
   if(q){D.recognized++;D.paid+=q.t;D.maxPaid=Math.max(D.maxPaid,q.t);D.physicalEdges+=q.edges;D.bothAgg+=q.agg;}
   ok(known===!!q,'independent recognition disagree '+JSON.stringify({n,b,H:C.E.filter((_,i)=>H[i]),known,q}));
  }D.perCut.push(S);
 }return D;
}
for(let n of[3,4,5,6,7,8])console.log(JSON.stringify(independentExact(n,n===8?20000:null)));
