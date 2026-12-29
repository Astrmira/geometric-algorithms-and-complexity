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

function orderCheck(C,H,D,bits){
 const sign=D.X.map(x=>x.def);for(let i=0;i<D.flex.length;i++)sign[D.flex[i]]=+(!!(bits&(1<<i)));
 const bank=D.by.map((L,e)=>L.map(({k})=>{const x=D.X[k],f=x.i===e?x.j:x.i,[a,b]=C.E[e],[c,d]=C.E[f];return sign[k]?{A:[a,d],B:[b,c]}:{A:[a,c],B:[b,d]}}));
 const product=(A,B)=>A.every(a=>B.every(b=>a!==b&&!!(H&(1<<C.idx.get(key(a,b))))));
 const allows=(u,v)=>product(u.A,v.B)&&(!crosses(u.A,v.B,C.n)||product(v.A,u.B));
 let cycle=false,pair=0,strict=0,forcedReverse=0;
 for(const L of bank){const g=L.map(()=>[]),deg=L.map(()=>0);for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){
  pair++;const a=allows(L[i],L[j]),b=allows(L[j],L[i]);
  if(product(L[i].A,L[j].B)&&crosses(L[i].A,L[j].B,C.n))forcedReverse++;
  if(product(L[j].A,L[i].B)&&crosses(L[j].A,L[i].B,C.n))forcedReverse++;
  if(!a&&!b)return{z:0,pair,strict,forcedReverse};
  if(!a){g[j].push(i);deg[i]++;strict++}if(!b){g[i].push(j);deg[j]++;strict++}
 }const Q=[];for(let i=0;i<L.length;i++)if(!deg[i])Q.push(i);for(let k=0;k<Q.length;k++)for(const j of g[Q[k]])if(--deg[j]===0)Q.push(j);if(Q.length!==L.length)cycle=true;}
 return{z:cycle?1:2,pair,strict,forcedReverse};
}
function has(C,H,a,b){return !!(H&(1<<C.idx.get(key(a,b))))}
function f5(C,H){
 const n=C.n;
 for(let a=0;a<n;a++)for(let d0 of[1,-1]){
  const V=Array.from({length:n-1},(_,i)=>(a+(i+1)*d0+n*2)%n);
  for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++)for(let k=j+1;k<V.length;k++)for(let l=k+1;l<V.length;l++){
   const [s,b,c,d]=[V[i],V[j],V[k],V[l]];if(has(C,H,a,b)&&has(C,H,s,c)&&has(C,H,s,d)&&!has(C,H,a,c)&&!has(C,H,b,d))return[a,s,b,c,d];
  }
 }
 return null;
}
function f6(C,H){
 const n=C.n;
 if(n<6)return null;
 // Small n<=6 exact classification. Extend to arbitrary selected sextuples
 // by the same restricted cyclic pattern, not used in this finite run.
 for(const A of [[0,2,4],[1,3,5]]){const B=[0,1,2,3,4,5].filter(v=>!A.includes(v));if(A.every((a,i)=>A.slice(i+1).every(b=>!has(C,H,a,b)))&&A.every(a=>B.every(b=>has(C,H,a,b)))&&B.some((a,i)=>B.slice(i+1).some(b=>has(C,H,a,b))))return{A,B}}
 return null;
}
function triangle(){
 const n=6,t=3,rot=[[7],[9],[9],[10],[10],[7],[8,11,7],[6,5,0],[11,6,9],[8,1,2],[11,3,4],[6,8,10]];
 const E=[[6,8],[6,11],[8,11],[0,7],[5,7],[1,9],[2,9],[3,10],[4,10]];
 const W=E.map(e=>e.map(p=>p<n?2*p:n+p)),P=project(n,t,W),H=new Set;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(!['0,5','1,2','3,4'].includes(key(a,b)))H.add(key(a,b));
 ok(eq(P.E,H),'triangle physical projection wrong');const p=sphere(n,t,W,rot);return{n,t,rot,W,physicalEdges:p.physicalEdges,actualFaces:p.faces,E:[...H]};
}
function run(){
 const out=[],tr=triangle();
 for(let n=2;n<=6;n++){
  const C=context(n),S={n,stocks:0,localPass:0,localFail:0,assignments:0,orderPairTests:0,strictPrecedences:0,alternatingReverseChecks:0,binaryPass:0,orderCycleFail:0,orderAssignmentPass:0,orderPass:0,orderFail:0,straightAssignmentPass:0,straightPass:0,straightFail:0,selfAssignments:0,extraAssignments:0,five:0,six:0,both:0,forbidden:0,triangleExceptions:0,trueFeasible:0,physicalControls:0,physicalEdges:0,physicalFaces:0,straightFailExamples:[],exceptions:[]};
  for(let H=0;H<1<<C.E.length;H++){
   S.stocks++;const D=stock(C,H);if(!D){S.localFail++;continue}S.localPass++;
   const a=f5(C,H),b=f6(C,H),bad=!!a||!!b;S.five+=+!!a;S.six+=+!!b;S.both+=+(!!a&&!!b);S.forbidden+=+bad;
   let op=false,sol=-1;
   for(let m=0;m<1<<D.flex.length;m++){
    S.assignments++;const z=orderCheck(C,H,D,m);S.orderPairTests+=z.pair;S.strictPrecedences+=z.strict;S.alternatingReverseChecks+=z.forcedReverse;
    S.binaryPass+=+(z.z>0);S.orderCycleFail+=+(z.z===1);S.orderAssignmentPass+=+(z.z===2);if(z.z===2)op=true;
    const v=test(C,H,wires(C,H,D,m),D.X.length);
    if(v===0){ok(z.z===2,'physical success violated order condition');S.straightAssignmentPass++;if(sol<0)sol=m;}
    else if(v===1)S.selfAssignments++;else S.extraAssignments++;
   }
   if(op)S.orderPass++;else S.orderFail++;
   ok(op===!bad,'small template/ordered classification differs');
   if(sol>=0){
    S.straightPass++;const R=wires(C,H,D,sol,true),P=project(n,R.t,R.W);ok(eq(P.E,Eset(C.E.filter((_,i)=>H&(1<<i)))),'physical exactness');const p=sphere(n,R.t,R.W,R.rot);S.physicalControls++;S.physicalEdges+=p.physicalEdges;S.physicalFaces+=p.faces;
   }else{
    S.straightFail++;if(S.straightFailExamples.length<15)S.straightFailExamples.push({H,E:C.E.filter((_,i)=>H&(1<<i)),five:a,six:b,flex:D.flex.length,order:op});
    if(!bad){ok(n===6&&eq(new Set(tr.E),Eset(C.E.filter((_,i)=>H&(1<<i)))),'unexpected positive straight exception');S.triangleExceptions++;S.exceptions.push({H,E:C.E.filter((_,i)=>H&(1<<i))});}
   }
   S.trueFeasible+=+(sol>=0||!bad&&n===6);
  }
  ok(S.orderPass===S.trueFeasible&&S.orderFail===S.forbidden,'small actual count mismatch');out.push(S);
 }
 return{exhaust:out,triangle:tr};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));