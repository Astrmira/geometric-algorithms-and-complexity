'use strict';
const ok=(x,m)=>{if(!x)throw Error(m)},key=(a,b)=>a<b?a+','+b:b+','+a,pc=x=>{let n=0;while(x){n++;x&=x-1}return n},eq=(A,B)=>A.size===B.size&&[...A].every(x=>B.has(x));
const phys=(n,l)=>l<2*n?l>>1:n+l-2*n;
function cross(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){const c=a%b;a=b;b=c}return a}
function normalize(a){const g=gcd(gcd(a[0],a[1]),a[2]);if(g)a=a.map(x=>x/g);if(a[2]<0n)a=a.map(x=>-x);return a}
function crosses(e,f){const[a,b]=e.slice().sort((a,b)=>a-b),[c,d]=f;if(new Set([a,b,c,d]).size!==4)return false;return(c>a&&c<b)!==(d>a&&d<b)}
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
  for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(crosses(E[i],E[j])){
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
function project(n,t,w){
 const N=2*(n+t),g=Array.from({length:N},()=>[]),A=Array.from({length:N},()=>new Set),E=new Set;
 for(const[a,b]of w){g[a].push(b^1);g[b].push(a^1)}
 for(let a=0;a<n;a++){const Q=[2*a],S=new Set(Q);for(let i=0;i<Q.length;i++)for(const v of g[Q[i]])if(!S.has(v)){S.add(v);Q.push(v)}ok(!S.has(2*a+1),'old self reach');for(const l of S)A[l].add(a);for(let b=a+1;b<n;b++)if(S.has(2*b+1))E.add(key(a,b))}
 return{E,A};
}
function boundarySphere(n,t,w,rot){
 const E=eset(w.map(e=>e.map(l=>phys(n,l))));for(let k=0;k<t;k++)E.add(key(n+2*k,n+2*k+1));
 const N=n+2*t,R=rot.map(L=>[...L]);for(let i=0;i<n;i++){const next=N+i,prev=N+(i+n-1)%n;R[i]=[next,...R[i],prev];R.push([i,(i+1)%n]);E.add(key(i,next));E.add(key((i+1)%n,next))}
 let m=0;for(let a=0;a<R.length;a++){m+=R[a].length;for(const b of R[a])ok(E.has(key(a,b))&&R[b].includes(a),'nonphysical boundary dart')}m/=2;
 const seen=new Set;let F=0,outer=0;
 for(let a=0;a<R.length;a++)for(const b of R[a]){const start=a+','+b;if(seen.has(start))continue;let u=a,v=b,len=0,dummy=0,privateCount=0;F++;
  do{const k=u+','+v;ok(!seen.has(k),'face repeated dart');seen.add(k);len++;if(v>=N)dummy++;if(v>=n&&v<N)privateCount++;const L=R[v],j=L.indexOf(u),z=L[(j+L.length-1)%L.length];u=v;v=z}while(u!==a||v!==b)
  if(dummy===n&&privateCount===0&&len===2*n)outer++;
 }
 ok(m===E.size&&R.length-m+F===2&&outer>=1,'boundary augmentation not disk plane '+JSON.stringify({n,t,V:R.length,m,F,outer,rot}));
 return{V:N,E:m-2*n,augFaces:F,outer};
}
function eset(E){return new Set(E.map(e=>key(...e)))}
function context(n,mask,G){
 const A=[],B=[],E=[];for(let i=0;i<n;i++)((mask&(1<<i))?A:B).push(i);for(const a of A)for(const b of B)E.push([a,b]);
 const idx=new Map(E.map((e,i)=>[key(...e),i])),X=[];
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(crosses(E[i],E[j])){
  const[a,b]=E[i],[c,d]=E[j],m=(1<<i)|(1<<j),need=(1<<idx.get(key(a,d)))|(1<<idx.get(key(c,b))),p=G.I.get(key(a,b)+';'+key(c,d));
  ok(p,'missing exact crossing');X.push({i,j,m,need,p,pi:param(G.P,a,b,p),pj:param(G.P,c,d,p)});
 }
 return{n,A,B,E,X,G};
}
function closed(C,m){return C.X.every(x=>(x.m&m)!==x.m||(x.need&m)===x.need)}
function cover(n,F){let b=Infinity,B=0;for(let m=0;m<1<<n;m++)if(pc(m)<b&&F.every(([a,b])=>(m&(1<<a))||(m&(1<<b)))){b=pc(m);B=m}return{b,B}}
function reconstruct(C,m,Dmask,expect,S){
 const{n,E,X,G}=C, selected=E.filter((e,i)=>m&(1<<i)),H=eset(selected),xs=X.filter(x=>(x.m&m)===x.m),t=xs.length,W=[],rays=Array.from({length:n+t},()=>[]),segments=Array.from({length:n+t},()=>[]),by=Array.from({length:E.length},()=>[]);
 for(let k=0;k<t;k++){const x=xs[k];by[x.i].push({k,p:x.pi});by[x.j].push({k,p:x.pj})}
 const coords=[...G.P,...xs.map(x=>x.p)];
 for(let i=0;i<E.length;i++)if(m&(1<<i)){
  const [a,b]=E[i],L=by[i].sort((x,y)=>cmpP(x.p,y.p)),path=[a,...L.map(x=>n+x.k),b];
  for(let j=1;j<path.length;j++){
   const u=path[j-1],v=path[j],U=u<n?2*u:2*n+2*(u-n),V=v<n?2*v:2*n+2*(v-n)+1;
   W.push([U,V]);segments[u].push(v);
   rays[u].push({to:phys(n,V),vec:ray(coords[u],G.P[b]),direction:1,target:b});
   rays[v].push({to:phys(n,U),vec:ray(coords[v],G.P[a]),direction:0,target:a});
  }
 }
 const reach=new Set;for(const a of C.A){const Q=[a],seen=new Set(Q);for(let k=0;k<Q.length;k++)for(const v of segments[Q[k]])if(!seen.has(v)){seen.add(v);Q.push(v)}for(const b of C.B)if(seen.has(b))reach.add(key(a,b))}
 const P=project(n,t,W);ok(eq(P.E,reach),'literal versus directed switch graph mismatch');
 if(expect)ok(eq(P.E,H),'closed H gained old reaches');else{ok(!eq(P.E,H)&&[...H].every(e=>P.E.has(e)),'nonclosed H unexpectedly exact');S.nonclosedControls++;return}
 const rot=Array.from({length:n+2*t},()=>[]);
 for(let a=0;a<n;a++){
  const L=rays[a].sort((x,y)=>((x.target-a+n)%n)-((y.target-a+n)%n));rot[a]=L.map(x=>x.to);
  for(let k=1;k<L.length;k++)ok(angle(L[k-1].vec,L[k].vec)<0||angle(L[k-1].vec,L[k].vec)>0,'coincident old rays');
 }
 for(let k=0;k<t;k++){
  const L=rays[n+k].sort((a,b)=>angle(a.vec,b.vec));ok(L.length===4&&L.filter(x=>x.direction===0).length===2,'bad crossing valence');
  let i=L.findIndex((x,i)=>x.direction===0&&L[(i+3)%4].direction===1);ok(i>=0,'no incoming block');const O=L.slice(i).concat(L.slice(0,i));
  ok(O[0].direction===0&&O[1].direction===0&&O[2].direction===1&&O[3].direction===1,'incoming crossing not contiguous');
  const p=n+2*k,q=p+1;rot[q]=[O[0].to,O[1].to,p];rot[p]=[O[2].to,O[3].to,q];
 }
 for(const a of rot)ok(new Set(a).size===a.length,'parallel physical incidence');
 boundarySphere(n,t,W,rot);
 const Ecore=new Set;for(let k=0;k<t;k++){
  const a=P.A[2*n+2*k],b=P.A[2*n+2*k+1];ok(a.size>=2&&b.size>=2,'crossing not nonstar');
  for(const u of a)for(const v of b){const e=key(u,v);ok(H.has(e),'bank edge outside required H');Ecore.add(e)}
 }
 const residual=selected.filter(e=>!Ecore.has(key(...e)));
 let W2=[];for(const[u,v]of W){if(u<2*n&&v<2*n&&Ecore.has(key(u>>1,v>>1))){rot[u>>1]=rot[u>>1].filter(x=>x!==(v>>1));rot[v>>1]=rot[v>>1].filter(x=>x!==(u>>1));}else W2.push([u,v])}
 const D=new Set(E.filter((e,i)=>Dmask&(1<<i)).map(e=>key(...e))),F=residual.filter(e=>!D.has(key(...e)));
 ok(eq(project(n,t,W2).E,H),'redundant direct deletion lost H');
 const cv=cover(n,F),copy=Array.from({length:n},(_,i)=>i).filter(i=>cv.B&(1<<i)),map=new Map(copy.map((a,k)=>[a,n+2*(t+k)])),rel=v=>map.get(v)??v,R=Array.from({length:n+2*(t+copy.length)},()=>[]),out=[];
 for(let a=0;a<rot.length;a++){
  if(map.has(a)){const p=map.get(a),q=p+1;R[p]=[...rot[a].map(rel),q];R[q]=[p,a];R[a]=[q];out.push([2*a,n+q])}
  else R[a]=rot[a].map(rel)
 }
 for(const e of W2)out.push(e.map(l=>l<2*n&&map.has(l>>1)?n+map.get(l>>1):l));
 const total=t+copy.length;for(const[a,b]of out)if(a<2*n&&b<2*n)ok(D.has(key(a>>1,b>>1)),'D violation');
 ok(eq(project(n,total,out).E,H),'copy skeleton changed H');
 const plan=boundarySphere(n,total,out,R);
 S.closedControls++;S.crossings+=t;S.edgeCount+=selected.length;S.coreCovered+=Ecore.size;S.residual+=residual.length;S.copies+=copy.length;S.literalPhysicalE+=plan.E;S.maxBudget=Math.max(S.maxBudget,total);
}
function S0(){return{stocks:0,closed:0,closedControls:0,nonclosedControls:0,crossings:0,edgeCount:0,coreCovered:0,residual:0,copies:0,literalPhysicalE:0,maxBudget:0}}
function canonical(m,n){
 const full=(1<<n)-1;let best=m;
 for(let b of [m,full^m])for(let rev=0;rev<2;rev++){
  if(rev){let x=0;for(let j=0;j<n;j++)if(b&(1<<j))x|=1<<(n-1-j);b=x}
  for(let k=0;k<n;k++){best=Math.min(best,b);b=((b<<1)&full)|(b>>(n-1))}
 }
 return best===m;
}
function exhaust(n){
 const G=generic(n),S=S0();let orders=0;
 for(let m=1;m<(1<<n)-1;m++)if(canonical(m,n)){
  orders++;const C=context(n,m,G);let non=0;
  for(let mask=0;mask<1<<C.E.length;mask++){
   S.stocks++;if(closed(C,mask)){S.closed++;reconstruct(C,mask,mask%3===0?0:((mask*0x9e3779b1)>>>0),true,S)}
   else if(non++<50)reconstruct(C,mask,0,false,S);
  }
 }
 return{n,orders,genericAttempts:G.attempt,...S};
}
function random(){
 let seed=0x134fa2e1;const u=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};const out=[];
 for(let n of[9,10,11,12]){
  const G=generic(n),S=S0();
  for(let k=0;k<1000;k++){
   let m=0;while(!m||m===(1<<n)-1||pc(m)*(n-pc(m))>30)m=Math.floor(u()*(1<<n));
   const C=context(n,m,G);let H=0;for(let j=0;j<C.E.length;j++)if(u()<.28)H|=1<<j;
   S.stocks++;if(closed(C,H)){S.closed++;reconstruct(C,H,k%2?0:Math.floor(u()*2**C.E.length),true,S)}
   else{
    if(k%10===0)reconstruct(C,H,0,false,S);
    // Explicit monotone closure saturation for a new closed inventory.
    for(;;){let R=H;for(const x of C.X)if((x.m&R)===x.m)R|=x.need;if(R===H)break;H=R}
    ok(closed(C,H),'failed rectangle saturation');S.stocks++;S.closed++;reconstruct(C,H,k%2?0:Math.floor(u()*2**C.E.length),true,S);
   }
  }
  out.push({n,genericAttempts:G.attempt,...S});
 }
 return out;
}
function run(){return{exhaust:[2,3,4,5,6,7,8].map(exhaust),random:random()}}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
