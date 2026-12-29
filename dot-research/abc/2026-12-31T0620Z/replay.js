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


function controls(n){
 const C=contextWide(n),idx=C.idx,E=C.E,checks=[];
 function check(H,R){
  for(const {i,j,need0,need1} of C.X)if(H[i]&&H[j]&&!(H[need0[0]]&&H[need0[1]])&&!(H[need1[0]]&&H[need1[1]]))return 1;
  for(let a=0;a<n;a++)for(let s0=1;s0<n-3;s0++){let s=(a+s0)%n,ra=R[a],rs=R[s];for(let b0=s0+1;b0<n-2;b0++){
   let b=(a+b0)%n;if(!(ra>>b&1))continue;let rb=R[b],c=false,d=false;
   for(let c0=b0+1;c0<n;c0++){let i=(a+c0)%n;if(!(rs>>i&1))continue;
    if(c&&!(rb>>i&1))return 2;
    if(!(ra>>i&1))c=true;if(!(rb>>i&1))d=true;
   }
  }}
  for(let a=0;a<n-4;a++)for(let c=a+2;c<n-2;c++)for(let e=c+2;e<n;e++){
   if((R[a]>>c&1)||(R[a]>>e&1)||(R[c]>>e&1))continue;
   let N=R[a]&R[c]&R[e],I=N&(((1<<c)-1)^((1<<(a+1))-1)),J=N&(((1<<e)-1)^((1<<(c+1))-1)),K=N&(((1<<n)-1)^((1<<(e+1))-1)|((1<<a)-1));
   // Parentheses on K: retain neighbor intersection with circular complement arc.
   K=N&(((((1<<n)-1)^((1<<(e+1))-1)))|((1<<a)-1));
   if(!I||!J||!K)continue;
   let u=I;while(u){let v=u&-u,i=31-Math.clz32(v);u&=~v;if(R[i]&(J|K))return 3;}u=J;while(u){let v=u&-u,i=31-Math.clz32(v);u&=~v;if(R[i]&K)return 3;}
  }return 0;
 }
 const cross=C.X.map(x=>[x.i,x.j]),ends=E.map(([a,b])=>(1<<a)|(1<<b));
 function reduction(H,R){
  // parentheses correction; actual check below.
  for(let i=0;i<n;i++){let j=(i+1)%n;if(((R[i]^R[j])&~(1<<i|1<<j))===0)return 1;}
  const P=E.map((_,i)=>i),find=i=>P[i]===i?i:P[i]=find(P[i]),merge=(i,j)=>{P[find(i)]=find(j)};
  for(let[i,j]of cross)if(H[i]&&H[j])merge(i,j);const L=new Map;
  for(let i=0;i<E.length;i++)if(H[i]){let a=find(i);L.set(a,(L.get(a)||0)|ends[i]);}
  const full=(1<<n)-1,Q=[...L.values()];if(Q.includes(full))return 0;
  function bad(A,B){if(pc(A&B)>=3)return true;let x=A;while(x){const v=x&-x,i=31-Math.clz32(v);x&=~v;let y=x;while(y){let w=y&-y,j=31-Math.clz32(w);y&=~w;let I=((1<<j)-1)^((1<<(i+1))-1),O=full&~(I|v|w);if((B&I)&&(B&O))return true;}}return false;}
  while(true){let pair=null;outer:for(let i=0;i<Q.length;i++)for(let j=0;j<i;j++)if(bad(Q[i],Q[j])){pair=[i,j];break outer;}if(!pair)return 2;let[i,j]=pair,T=Q[i]|Q[j];if(T===full)return 0;Q.splice(i,1);Q.splice(j,1);Q.push(T);}
 }
 // test against small original forbidden predicates
 
 return{C,check,reduction};
}
function stress(n,total){
 const{C,check,reduction}=controls(n),{E}=C,stats={n,total,accepted:0,twin:0,cluster:0,irreducible:0,firstStraight:0,solved:0,failed:[],satFail:[],cycles:[],physicalEdges:0};let seed=0x213792b5+n;
 const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};
 let H=E.map(()=>true),R=new Uint32Array(n);for(let a=0;a<n;a++)R[a]=((1<<n)-1)^(1<<a);
 const set=(i,b)=>{const[u,v]=E[i];if(b){R[u]|=1<<v;R[v]|=1<<u;}else{R[u]&=~(1<<v);R[v]&=~(1<<u);}H[i]=b;};
 let uniq=new Set;
 for(let k=0;k<total;k++){
  let i=Math.floor(rand()*H.length),b=!H[i];set(i,b);
  if(check(H,R)){set(i,!b);continue;}
  stats.accepted++;
  if(k%10000===0){console.error(n,k,stats.irreducible,stats.failed.length,stats.satFail.length);}
  const d=reduction(H,R);if(d===1){stats.twin++;continue;}if(d===2){stats.cluster++;continue;}
  const s=H.map(x=>+x).join('');if(uniq.has(s))continue;uniq.add(s);stats.irreducible++;
  const D=stockWide(C,H),F=makeWide(C,H,D);let S=sat(F);if(!S){stats.satFail.push(E.filter((_,i)=>H[i]));if(stats.satFail.length>=8)break;continue;}
  const cy=precedence(F,S);if(cy)stats.cycles.push({E:E.filter((_,i)=>H[i]),cy});let solved=!testWide(C,H,WsignWide(C,H,D,S),D.X.length);
  if(solved)stats.firstStraight++;
  for(let j=0;j<60&&!solved;j++){let O=Array.from({length:2*F.k},(_,i)=>i);for(let k=O.length-1;k>0;k--){let u=Math.floor(rand()*(k+1));[O[k],O[u]]=[O[u],O[k]];}let s=sat(F,[],O);if(s&&!testWide(C,H,WsignWide(C,H,D,s),D.X.length)){S=s;solved=true;}}
  if(solved){let {W,rot,t}=WsignWide(C,H,D,S,true);stats.physicalEdges+=sphere(n,t,W,rot).physicalEdges;stats.solved++;}
  else {stats.failed.push({E:E.filter((_,i)=>H[i]),flex:D.flex.length,cross:D.X.length});if(stats.failed.length>=5)break;}
  // restart occasionally rather than confound mutation connectivity with random coverage
  if(k%5000===0)for(let i=0;i<H.length;i++)set(i,true);
 }
 return stats;
}

function rowChains(m){
 const L=[[]];function compatible(A,B){for(let i=0;i<m;i++)if(A>>i&1)for(let j=i+1;j<m;j++)if(B>>j&1&&(!(A>>j&1)||!(B>>i&1)))return false;return true;}
 function rec(Q){for(let b=1;b<1<<m;b++)if(!Q.includes(b)&&Q.every(a=>compatible(a,b))){let R=Q.concat(b);L.push(R);rec(R);}}rec([]);return L;
}
function vc3(){
 const G=rowChains(3),S={chains:G.length,lengths:{},triples:0,stocks:0,pass:0,byN:{},irreducible:0,canon:0,examples:[]},cache=new Map,done=new Set;
 for(let R of G)S.lengths[R.length]=(S.lengths[R.length]||0)+1;
 function make(A,B,D,km){let n=3+A.length+B.length+D.length,anchors=[0,1+A.length,2+A.length+B.length],rows=[],C;
  if(!cache.has(n))cache.set(n,controls(n));C=cache.get(n);
  const H=C.C.E.map(()=>false),R=new Uint32Array(n),set=(a,b)=>{H[C.C.idx.get(key(a,b))]=true;R[a]|=1<<b;R[b]|=1<<a;};
  for(let i=0,k=0;i<3;i++)for(let j=i+1;j<3;j++,k++)if(km>>k&1)set(anchors[i],anchors[j]);
  for(let i=0;i<3;i++){let U=[A,B,D][i];for(let j=0;j<U.length;j++)for(let k=0;k<3;k++)if(U[j]>>k&1)set(anchors[i]+1+j,anchors[(i+1+k)%3]);}
  return{n,C,H,R,anchors};
 }
 for(let A of G)for(let B of G)for(let D of G){S.triples++;let n=3+A.length+B.length+D.length;
  // First independent S-K crossing closure is independent of K internal edges. Check in a single stock, ignoring K comparisons until after.
  const X=make(A,B,D,0),C=X.C;
  if(!C.C.X.every(x=>!X.H[x.i]||!X.H[x.j]||x.need0.every(i=>X.H[i])||x.need1.every(i=>X.H[i])))continue;
  for(let km=0;km<8;km++){
   const{H,R}=km?make(A,B,D,km):X;S.stocks++;if(C.check(H,R))continue;S.pass++;S.byN[n]=(S.byN[n]||0)+1;
   if(n<=9)continue;
   let d=C.reduction(H,R);if(d)continue;S.irreducible++;
   let str=H.map(x=>+x).join('');if(done.has(n+':'+str))continue;
   let canon=str;for(let a=0;a<n;a++)for(let d of[1,-1]){let U=C.C.E.map(()=>0);for(let i=0;i<H.length;i++)if(H[i]){let[u,v]=C.C.E[i];U[C.C.idx.get(key((a+d*u+n)%n,(a+d*v+n)%n))]=1;}let t=U.join('');done.add(n+':'+t);if(t<canon)canon=t;}
   S.canon++;if(S.examples.length<20)S.examples.push({n,A,B,D,km,E:C.C.E.filter((_,i)=>H[i])});
  }
 }
 return S;
}
console.log(JSON.stringify(vc3()));
