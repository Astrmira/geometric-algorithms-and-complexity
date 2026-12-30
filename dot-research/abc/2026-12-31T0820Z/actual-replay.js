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


function runsFor(C,H,a,b,left){
 const n=C.n,side=left?Array.from({length:n},(_,i)=>(a+i)%n).filter(i=>between(a,i,b,n)):Array.from({length:n},(_,i)=>(a-i+n)%n).filter(i=>between(b,i,a,n)),R=C.E.map(()=>false),opp=Array.from({length:n},(_,i)=>i).filter(i=>i!==a&&i!==b&&!side.includes(i)),has=(x,y)=>x!==y&&H[C.idx.get(key(x,y))];
 if(!side.every((x,i)=>side.slice(i+1).every(y=>!has(x,y))))return null;
 const groups=[],inactive=[],A=new Set,B=new Set;let lastType=0;
 for(const x of side){
  const type=has(x,a)?has(x,b)?2:1:has(x,b)?3:0,U=opp.filter(y=>has(x,y)),key=type+':'+U.join(',');
  if(!type){ok(!U.length,'inactive edge');inactive.push(x);continue;}
  ok(type>=lastType,'types');lastType=type;
  if(type===1)for(let y of U)A.add(y);if(type===3)for(let y of U)B.add(y);
  if(groups.length&&groups.at(-1).key===key)groups.at(-1).olds.push(x);else groups.push({type,key,olds:[x],U});
 }
 ok(![...A].some(y=>B.has(y)),'both flank');
 const g1=groups.filter(x=>x.type===1),g2=groups.filter(x=>x.type===2),g3=groups.filter(x=>x.type===3);ok(g2.length<=1,'both profiles');
 for(let i=1;i<g1.length;i++)ok(g1[i-1].U.every(y=>g1[i].U.includes(y)),'not nested');for(let i=1;i<g3.length;i++)ok(g3[i].U.every(y=>g3[i-1].U.includes(y)),'not nested');
 ok(groups.length<=opp.length+3,'run count');
 return{side,opp,groups,inactive};
}
function compressExpand(C,H,W,rot,t,R){
 const n=C.n,del=new Set(R.inactive);for(const g of R.groups)for(const x of g.olds.slice(1))del.add(x);
 W=W.filter(([a,b])=>!del.has(phys(n,a))&&!del.has(phys(n,b))).map(e=>[...e]);rot=rot.map((L,x)=>del.has(x)?[]:L.filter(y=>!del.has(y)));
 const restrained=H.map((x,i)=>x&&!C.E[i].some(v=>del.has(v)));ok(testWide(C,restrained,W,t)===0,'restriction exact');
 const order=L=>{ // Restore old group order to original cyclic orientation, not side traversal orientation.
  for(let k=0;k<L.length;k++){let A=L.slice(k).concat(L.slice(0,k));if(A.every((x,i)=>!i||dist(A[0],x,n)>dist(A[0],A[i-1],n)))return A;}
  let rev=L.slice().reverse();for(let k=0;k<rev.length;k++){let A=rev.slice(k).concat(rev.slice(0,k));if(A.every((x,i)=>!i||dist(A[0],x,n)>dist(A[0],A[i-1],n)))return A;}throw Error('old group order');
 };
 let agg=0;for(const g of R.groups)if(g.olds.length>1){
  let x=g.olds[0],z=2*(n+t),zp=phys(n,z),zn=phys(n,z^1);t++;agg++;
  const L=rot[x].slice();rot[x]=[zn];
  for(let y of L){let i=rot[y].indexOf(x);ok(i>=0,'counterdart');rot[y][i]=zp;}
  W=W.map(e=>e.map(l=>l===2*x?z:l));
  // All restored old group labels occur in a single boundary segment after ignoring isolated olds.
  // Their cyclic order is obtained by using the side's traversal direction and original cut orientation, supplied below.
  const olds=R.left?g.olds:g.olds.slice().reverse();rot.push([...L,zn],[zp,...olds]);
  for(let y of g.olds){rot[y]=[zn];W.push([2*y,z^1]);}
 }
 ok(testWide(C,H,W,t)===0,'restored exact');
 const adj=rot,seen=new Set(Array.from({length:n},(_,i)=>i)),Q=[...seen];for(let i=0;i<Q.length;i++)for(let y of adj[Q[i]])if(!seen.has(y)){seen.add(y);Q.push(y);}
 let P=new Map(Array.from({length:n},(_,i)=>[i,i])),M=new Map;let newT=0;for(let i=0;i<t;i++)if(seen.has(n+2*i)){ok(seen.has(n+2*i+1),'pair');P.set(n+2*i,n+2*newT);P.set(n+2*i+1,n+2*newT+1);M.set(i,newT++);}
 function lit(l){if(l<2*n)return l;return 2*(n+M.get((l>>1)-n))+(l&1);}
 let W0=W.filter(e=>e.every(l=>P.has(phys(n,l)))).map(e=>e.map(lit)),R0=[...P.keys()].map(x=>rot[x].filter(y=>P.has(y)).map(y=>P.get(y)));
 ok(testWide(C,H,W0,newT)===0,'pruned restore');return{agg,physicalEdges:sphere(n,newT,W0,R0).physicalEdges};
}

function vcRuns(C,H,K){
 const n=C.n,anchors=Array.from({length:n},(_,i)=>i).filter(i=>K>>i&1),m=anchors.length,has=(x,y)=>x!==y&&H[C.idx.get(key(x,y))],S=Array.from({length:n},(_,i)=>i).filter(i=>!(K>>i&1));
 ok(S.every((x,i)=>S.slice(i+1).every(y=>!has(x,y))),'not cover');
 const groups=[],inactive=[],gapRecords=[];
 if(!m)return{groups,inactive:S,left:true,m};
 for(let j=0;j<m;j++){
  const a=anchors[j],b=anchors[(j+1)%m],L=[];for(let i=(a+1)%n;i!==b;i=(i+1)%n)L.push(i);
  const cols=Array.from({length:m},(_,h)=>anchors[(j+1+h)%m]),A=[];
  for(let x of L){const U=cols.flatMap((v,i)=>has(x,v)?[i]:[]);if(!U.length){inactive.push(x);continue;}const key=U.join(',');
   if(A.length){const prev=A.at(-1),B=prev.U;ok(U[0]<=B[0]&&U.at(-1)<=B.at(-1),'not monotone');ok(B.filter(v=>!U.includes(v)).every(v=>v>U.at(-1)),'right diff');ok(U.filter(v=>!B.includes(v)).every(v=>v<B[0]),'left diff');if(U[0]===B[0]&&U.at(-1)===B.at(-1))ok(key===prev.key,'same endpoints different');
    if(prev.key===key){prev.olds.push(x);continue;}}
   A.push({key,U,olds:[x]});
  }ok(A.length<=2*m-1,'gap run bound');groups.push(...A);gapRecords.push(A.length);
 }
 ok(groups.length+m<=2*m*m,'kernel');return{groups,inactive,left:true,m,gapRecords};
}

function linearCoverControl(C,H,K,R,S){
 const n=C.n,A=Array.from({length:n},(_,i)=>i).filter(i=>K>>i&1),m=A.length;
 if(!m){ok(!R.groups.length,'empty graph');return;}
 const active=Array.from({length:n},(_,i)=>i).filter(i=>!(K>>i&1)&&A.some(a=>H[C.idx.get(key(i,a))])),multi=active.filter(x=>A.filter(y=>H[C.idx.get(key(x,y))]).length>=2),fullWord=A.concat(active).sort((a,b)=>a-b),multiWord=A.concat(multi).sort((a,b)=>a-b),targets=d=>{
  let M=new Map(A.map(x=>[x,x]));for(let x of active){let L=A.filter(y=>H[C.idx.get(key(x,y))]).sort((a,b)=>((d*(a-x)+n)%n)-((d*(b-x)+n)%n));M.set(x,L[0]);}return M;
 };
 let F=targets(1),G=targets(-1);for(let T of[F,G]){
  const E=active.map(x=>[x,T.get(x)]);for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){ok(!crosses(E[i],E[j],n),'nearest crossing');S.nearestChecks++;}
  for(let W of[fullWord,multiWord]){let runs=0,m0=W.length;if(m0===1)runs=1;else{for(let i=0;i<m0;i++)runs+=+(T.get(W[i])!==T.get(W[(i+1)%m0]));if(!runs)runs=1;}ok(runs<=(m===1?1:2*m-2),'cyclic DS bound');S.partitionWords++;let inside=0,outside=0;
   if(W===multiWord&&m>=2){for(let i=0;i<W.length;i++){let x=W[i],y=W[(i+1)%W.length];if(T.get(x)===T.get(y))continue;if(K>>x&1||K>>y&1)outside++;else inside++;}ok(outside>=m&&inside<=m-2,'external change budget');S.outside+=outside;S.inside+=inside;}
   for(let i=0;i<m0;i++)for(let j=i+1;j<m0;j++)for(let k=j+1;k<m0;k++)for(let l=k+1;l<m0;l++){let[a,b,c,d]=[W[i],W[j],W[k],W[l]].map(x=>T.get(x));ok(a!==c||b!==d||a===b,'ABAB partition');S.noABAB++;}
  }
 }
 let mult=R.groups.filter(g=>g.U.length>=2).length;ok(R.groups.length<=5*m-4,'linear active runs');if(m>=2)ok(mult<=3*m-4,'linear multiruns');else ok(!mult,'m1 multi');S.multiRuns+=mult;S.maxMulti=Math.max(S.maxMulti,mult);S.linearActive+=R.groups.length;
}
function minCovers(C,H){const n=C.n,edges=C.E.filter((_,i)=>H[i]),R=[];let k=n+1;for(let m=0;m<1<<n;m++)if(pc(m)<=k&&edges.every(([a,b])=>(m>>a&1)||(m>>b&1))){if(pc(m)<k){R.length=0;k=pc(m);}R.push(m);}return R;}
function bankPath(C,H,W,t,K,S){
 const n=C.n,N=2*(n+t),g=Array.from({length:N},()=>[]),rg=Array.from({length:N},()=>[]),A=new Uint32Array(N),B=new Uint32Array(N);
 for(const[u,v]of W){g[u].push(v^1);g[v].push(u^1);rg[v^1].push(u);rg[u^1].push(v);}
 for(let x=0;x<n;x++){let Q=[2*x],v=new Uint8Array(N);v[2*x]=1;for(let i=0;i<Q.length;i++)for(let y of g[Q[i]])if(!v[y]){v[y]=1;Q.push(y);}for(let y of Q)A[y]|=1<<x;}
 for(let i=0;i<N;i++)B[i]=A[i^1];
 for(let i=2*n;i<N;i++){ok(!(A[i]&B[i]),'self bank');ok(!(A[i]&~K)||!(B[i]&~K),'cover bank');S.bankChecks++;}
}
function runCover(n,limit){
 const C=contextWide(n),S={n,stocks:0,actual:0,covers:0,gaps:0,groups:0,maxCompression:0,expanded:0,expandedOlds:0,agg:0,physicalEdges:0,bankChecks:0,nearestChecks:0,partitionWords:0,noABAB:0,outside:0,inside:0,multiRuns:0,maxMulti:0,linearActive:0},N=2**C.E.length;let seed=0x842194e1;
 const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32;};
 for(let k=0;k<Math.min(N,limit);k++){const m=N<=limit?k:Math.floor(rand()*N),H=C.E.map((_,i)=>m>>i&1);S.stocks++;const D=stockWide(C,H);if(!D||f5(C,m)||f6(C,m))continue;const F=makeWide(C,H,D);let Sg=sat(F);if(!Sg)continue;
  let solved=!testWide(C,H,WsignWide(C,H,D,Sg),D.X.length);for(let j=0;j<10&&!solved;j++){let O=Array.from({length:2*F.k},(_,i)=>i);for(let k=O.length-1;k>0;k--){let u=Math.floor(rand()*(k+1));[O[k],O[u]]=[O[u],O[k]];}let x=sat(F,[],O);if(x&&!testWide(C,H,WsignWide(C,H,D,x),D.X.length)){Sg=x;solved=true;}}
  if(!solved)continue;const{W,rot,t}=WsignWide(C,H,D,Sg,true);sphere(n,t,W,rot);S.actual++;
  for(const K of minCovers(C,H)){
   const R=vcRuns(C,H,K);linearCoverControl(C,H,K,R,S);S.covers++;S.gaps+=R.m;S.groups+=R.groups.length;S.maxCompression=Math.max(S.maxCompression,R.groups.length+R.m);bankPath(C,H,W,t,K,S);
   let expanded=R.groups.reduce((a,g)=>a+g.olds.length-1,0);if(!expanded)continue;
   const q=compressExpand(C,H,W,rot,t,R);S.expanded++;S.expandedOlds+=expanded;S.agg+=q.agg;S.physicalEdges+=q.physicalEdges;
  }
 }return S;
}
for(let n of[5,6,7])console.log(JSON.stringify(runCover(n,n===7?200000:2**30)));
function chainControl(){
 const S=[];for(let m=1;m<=5;m++)for(let r=2;r<=3;r++){let n=m+r,all=(1<<n)-1,K=(1<<m)-1,Q=[];
  for(let A=0;A<=all;A++)if(pc(A)>=2)for(let B=(all^A);B;B=(B-1)&(all^A))if(pc(B)>=2&&(!(A&~K)||!(B&~K)))Q.push({A,B});
  Q.sort((a,b)=>pc(a.A)-pc(b.A));let dp=[],max=0,comparisons=0;
  for(let i=0;i<Q.length;i++){let a=Q[i],z=1;for(let j=0;j<i;j++){let b=Q[j];comparisons++;if(b.A!==a.A&&(b.A&a.A)===b.A&&b.B!==a.B&&(b.B&a.B)===a.B)z=Math.max(z,dp[j]+1);}dp.push(z);max=Math.max(max,z);}
  ok(max<=m-1,'chain bound');S.push({m,r,states:Q.length,max,comparisons});
 }let arithmetic=0;for(let l=4;l<=120;l++)for(let m=2;m<=l;m++)for(let T=0;T<=l-2;T++){let v=(2*l-4+T)*(m-1)+2*(l-2-T),w=Math.max(4,3*(m-1))*(l-2);ok(v<=w,'paid relaxation');arithmetic++;}
 return{chains:S,arithmetic};
}
console.log(JSON.stringify(chainControl()));
