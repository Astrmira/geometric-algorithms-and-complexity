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

const C6=context(6),wcache=new Map();
function sixWitness(H){
 if(wcache.has(H))return wcache.get(H);
 const D=stock(C6,H);ok(D&&!f5(C6,H)&&!f6(C6,H),'induced six invalid');const F=make(C6,H,D);let x=sat(F);ok(x,'induced six SAT fail');
 let z=null;if(test(C6,H,Wsign(C6,H,D,x),D.X.length)===0)z=Wsign(C6,H,D,x,true);
 for(let m=0;m<1<<D.flex.length&&!z;m++){
  const q=D.X.map(e=>e.def);for(let i=0;i<D.flex.length;i++)q[D.flex[i]]=+(!!(m&(1<<i)));
  if(test(C6,H,Wsign(C6,H,D,q),D.X.length)===0)z=Wsign(C6,H,D,q,true);
 }
 if(!z){
  // The exact six-port theorem's one non-straight contiguous K222 stock
  // (up to cyclic indexing) is realized by the three-selector triangle.
  const N=6,groups=[],seen=new Set;
  for(let i=0;i<N;i++)if(!has(C6,H,i,(i+1)%N)){ok(!seen.has(i)&&!seen.has((i+1)%N),'not disjoint K222 pairs');groups.push([i,(i+1)%N]);seen.add(i);seen.add((i+1)%N);}
  ok(groups.length===3&&seen.size===6&&C6.E.filter((e,i)=>H>>i&1).length===12,'not K222');
  const rot=Array.from({length:N+6},()=>[]),W=[];
  for(let g=0;g<3;g++){
   const p=N+2*g,q=p+1,next=N+2*((g+1)%3),prev=N+2*((g+2)%3),[a,b]=groups[g];
   W.push([2*(N+g),2*(N+(g+1)%3)],[2*a,2*(N+g)+1],[2*b,2*(N+g)+1]);
   rot[p]=[next,prev,q];rot[q]=[a,b,p];rot[a]=[q];rot[b]=[q];
  }
  z={W,rot,t:3};
 }
 ok(test(C6,H,z.W,z.t)===0,'six witness literal');sphere(6,z.t,z.W,z.rot);wcache.set(H,z);return z;
}
function extendTwin(C,H){
 const n=C.n;let a=-1,b=-1,adj=false;
 for(let i=0;i<n;i++){let j=(i+1)%n;if(Array.from({length:n},(_,k)=>k).every(k=>k===i||k===j||has(C,H,i,k)===has(C,H,j,k))){a=i;b=j;adj=has(C,H,i,j);break;}}
 ok(a>=0,'no consecutive twin for unresolved '+H);
 const keep=Array.from({length:n},(_,i)=>i).filter(i=>i!==b),low=keep.indexOf(a),rank=new Map(keep.map((x,i)=>[x,i]));let small=0;
 for(const[u,v]of C.E.filter((_,i)=>H>>i&1))if(u!==b&&v!==b)small|=1<<C6.idx.get(key(rank.get(u),rank.get(v)));
 const z=sixWitness(small),t=z.t+1,p=n+2*z.t,q=p+1;
 function mv(v){return v<6?(v===low?p:keep[v]):v+1;}
 function ml(l){if(l<12){let i=l>>1;ok((l&1)===0,'old contact sign');return i===low?2*(n+z.t):2*keep[i];}return l+2;}
 const W=z.W.map(e=>e.map(ml)),rot=Array.from({length:n+2*t},()=>[]);
 for(let v=0;v<z.rot.length;v++)rot[mv(v)]=z.rot[v].map(mv);
 rot[p]=[q,...rot[p]];rot[q]=[a,b,p];rot[a]=adj?[b,q]:[q];rot[b]=adj?[q,a]:[q];
 W.push([2*a,2*(n+z.t)+1],[2*b,2*(n+z.t)+1]);if(adj)W.push([2*a,2*b]);
 ok(test(C,H,W,t)===0,'expanded twin wrong '+H);const geom=sphere(n,t,W,rot);
 return {a,b,adj,small,t,edges:geom.physicalEdges,faces:geom.faces,W,rot};
}


const C7x=context(7),C8=context(8),seeds=[218560027,154615983,158810287,209682615,209682871,209685953,209686007,209691063],seen8=new Set,w7cache=new Map(),rows=[];
function sevenWitness(H){
 if(w7cache.has(H))return w7cache.get(H);
 const C=C7x,D=stock(C,H);ok(D&&!f5(C,H)&&!f6(C,H),'induced seven invalid');
 const F=make(C,H,D);let sign=sat(F),z=null;ok(sign,'seven clauses');
 if(test(C,H,Wsign(C,H,D,sign),D.X.length)===0)z=Wsign(C,H,D,sign,true);
 if(!z){let x=D.X.map(e=>e.def);if(test(C,H,Wsign(C,H,D,x),D.X.length)===0)z=Wsign(C,H,D,x,true);}
 if(!z&&D.flex.length<=15)for(let m=0;m<1<<D.flex.length&&!z;m++){
  const x=D.X.map(e=>e.def);for(let i=0;i<D.flex.length;i++)x[D.flex[i]]=+(!!(m&(1<<i)));if(test(C,H,Wsign(C,H,D,x),D.X.length)===0)z=Wsign(C,H,D,x,true);
 }
 if(!z)z=extendTwin(C,H);
 ok(test(C,H,z.W,z.t)===0,'seven exact witness');sphere(7,z.t,z.W,z.rot);w7cache.set(H,z);return z;
}
function glue(H){
 const C=C8,n=8,E=C.E.filter((_,i)=>H>>i&1),X=E.filter(e=>E.some(f=>crosses(e,f,n))),T=[...new Set(X.flat())].sort((a,b)=>a-b),k=T.length;
 ok(k===6||k===7,'unexpected core size');
 const rank=new Map(T.map((x,i)=>[x,i])),smallC=k===6?C6:C7x;let mask=0;
 const out=E.filter(([a,b])=>!rank.has(a)||!rank.has(b));
 for(let [a,b] of E)if(rank.has(a)&&rank.has(b))mask|=1<<smallC.idx.get(key(rank.get(a),rank.get(b)));
 for(let j=0;j<k;j++)ok(!E.some(e=>crosses([T[j],T[(j+1)%k]],e,n)),'unsafe core polygon side');
 for(let e of out)ok(!E.some(f=>crosses(e,f,n)),'outside crossed demand');
 const z=k===6?sixWitness(mask):sevenWitness(mask),t=z.t;
 function mv(v){return v<k?T[v]:v+n-k;}function ml(l){return l<2*k?2*T[l>>1]+(l&1):l+2*(n-k);}
 const W=z.W.map(e=>e.map(ml)),rot=Array.from({length:n+2*t},()=>[]);
 for(let v=0;v<z.rot.length;v++)rot[mv(v)]=z.rot[v].map(mv);
 for(let a=0;a<n;a++){
  const L=out.filter(e=>e.includes(a)).map(e=>e.find(v=>v!==a)).sort((u,v)=>dist(a,u,n)-dist(a,v,n));
  if(!rank.has(a)){rot[a]=L;continue;}
  const j=rank.get(a),b=T[(j+1)%k],c=T[(j+k-1)%k],before=L.filter(v=>dist(a,v,n)<dist(a,b,n)),after=L.filter(v=>dist(a,v,n)>dist(a,c,n));
  ok(before.length+after.length===L.length,'outside ray enters bank sector');
  rot[a]=[...before,...rot[a],...after];
 }
 for(let [a,b] of out)W.push([2*a,2*b]);
 ok(test(C,H,W,t)===0,'glued exact literal');const g=sphere(n,t,W,rot);
 return{H,T,mask,out,t,physicalEdges:g.physicalEdges,faces:g.faces};
}
for(let h of seeds)for(let a=0;a<8;a++)for(let d of[1,-1]){
 let H=0;for(let i=0;i<C8.E.length;i++)if(h>>i&1){let [u,v]=C8.E[i];u=(a+d*u+8)%8;v=(a+d*v+8)%8;H|=1<<C8.idx.get(key(u,v));}
 if(!seen8.has(H)){seen8.add(H);rows.push(glue(H));}
}
console.log(JSON.stringify({orbits:seeds.length,dihedralStocks:rows.length,sixCached:wcache.size,sevenCached:w7cache.size,physicalEdges:rows.reduce((s,r)=>s+r.physicalEdges,0),faces:rows.reduce((s,r)=>s+r.faces,0),rows}));
