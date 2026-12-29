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


function cover2(C,H,u,v){
 const n=C.n,has=(x,y)=>x!==y&&H[C.idx.get(key(x,y))],side0=Array.from({length:n},(_,i)=>(u+i)%n).filter(i=>between(u,i,v,n)),side1=Array.from({length:n},(_,i)=>(u-i+n)%n).filter(i=>between(v,i,u,n)),U=2*n,V=2*(n+1),W=[[2*u,U^1],[2*v,V^1]],rot=Array.from({length:n+4},()=>[]),fU=[[],[]],fV=[[],[]];let t=2;
 const type=x=>has(x,u)?has(x,v)?2:1:has(x,v)?3:0;
 for(const[d,L]of [[0,side0],[1,side1]]){let prev=0,B=L.filter(x=>type(x)===2),done=false;for(let x of L){let z=type(x);if(!z)continue;if(z<prev)return null;prev=z;
  if(z===1){W.push([2*x,U]);rot[x]=[phys(n,U)];fU[d].push(x);}
  if(z===3){W.push([2*x,V]);rot[x]=[phys(n,V)];fV[d].push(x);}
  if(z===2&&B.length===1){W.push([2*x,U],[2*x,V]);rot[x]=d?[phys(n,U),phys(n,V)]:[phys(n,V),phys(n,U)];fU[d].push(x);fV[d].push(x);}
  if(z===2&&B.length>=2&&!done){done=true;const z=2*(n+t),p=phys(n,z),q=phys(n,z^1);t++;for(let y of B){W.push([2*y,z^1]);rot[y]=[q];}
   W.push([z,U],[z,V]);rot.push(d?[phys(n,U),phys(n,V),q]:[phys(n,V),phys(n,U),q],[p,...(d?B.slice().reverse():B)]);fU[d].push(p);fV[d].push(p);}
 }}
 let uv=has(u,v),up=phys(n,U),un=phys(n,U^1),vp=phys(n,V),vn=phys(n,V^1);
 if(uv)W.push([U,V]);
 rot[u]=[un];rot[v]=[vn];rot[un]=[u,up];rot[vn]=[v,vp];
 rot[up]=[...(uv?[vp]:[]),...fU[1].slice().reverse(),un,...fU[0]];
 rot[vp]=[vn,...fV[1].slice().reverse(),...(uv?[up]:[]),...fV[0]];
 ok(t<=4,'paid');
 ok(testWide(C,H,W,t)===0,'literal');const q=sphere(n,t,W,rot);return{t,edges:q.physicalEdges};
}
function C0(n){let E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);return{n,E,idx:new Map(E.map((e,i)=>[key(...e),i]))};}

function star(C,H,u){const n=C.n,L=Array.from({length:n},(_,i)=>(u+1+i)%n).slice(0,n-1).filter(x=>H[C.idx.get(key(u,x))]);if(!L.length){const W=[],rot=Array.from({length:n},()=>[]);ok(testWide(C,H,W,0)===0,'empty');return{t:0,edges:sphere(n,0,W,rot).physicalEdges};}
 const U=2*n,up=phys(n,U),un=phys(n,U^1),W=[[2*u,U^1],...L.map(x=>[2*x,U])],rot=Array.from({length:n+2},()=>[]);
 rot[u]=[un];rot[un]=[u,up];rot[up]=[un,...L];for(let x of L)rot[x]=[up];ok(testWide(C,H,W,1)===0,'star');return{t:1,edges:sphere(n,1,W,rot).physicalEdges};
}
function banks(C,H,u,v,copy){
 const n=C.n,has=(x,y)=>x!==y&&H[C.idx.get(key(x,y))],sides=[Array.from({length:n},(_,i)=>(u+i)%n).filter(i=>between(u,i,v,n)),Array.from({length:n},(_,i)=>(u-i+n)%n).filter(i=>between(v,i,u,n))];
 let t=copy?1:0,U=2*n,up=copy?phys(n,U):u,un=copy?phys(n,U^1):-1,W=copy?[[2*u,U^1]]:[],rot=Array.from({length:n+2*t},()=>[]),fu=[[],[]],fv=[[],[]],uv=has(u,v);
 const type=x=>has(x,u)?has(x,v)?2:1:has(x,v)?3:0;
 for(let d=0;d<2;d++){let B=sides[d].filter(x=>type(x)===2),done=false;
  for(let x of sides[d]){let z=type(x);if(!z)continue;ok(z!==3,'v-exclusive in one copy construction');
   if(z===1){ok(copy,'u-exclusive no copy');W.push([2*x,U]);rot[x]=[up];fu[d].push(x);}
   else if(!done){done=true;let z=2*(n+t),p=phys(n,z),q=phys(n,z^1);t++;W.push([z,copy?U:2*u],[z,2*v]);for(let y of B)W.push([2*y,z^1]);
    rot.push(d?[up,v,q]:[v,up,q],[p,...(d?B.slice().reverse():B)]);for(let y of B)rot[y]=[q];fu[d].push(p);fv[d].push(p);}
  }
 }
 if(copy){if(uv)W.push([U,2*v]);rot[u]=[un];rot[un]=[u,up];rot[up]=[...(uv?[v]:[]),...fu[1].slice().reverse(),un,...fu[0]];rot[v]=[...fv[1],...(uv?[up]:[]),...fv[0]];}
 else{ok(!uv,'zero copy uv');rot[u]=[...fu[0],...fu[1].slice().reverse()];rot[v]=[...fv[1],...fv[0].slice().reverse()];}
 ok(testWide(C,H,W,t)===0,'bank literal');return{t,edges:sphere(n,t,W,rot).physicalEdges};
}
function exactPrice(C,H,u,v){
 const n=C.n,has=(x,y)=>x!==y&&H[C.idx.get(key(x,y))],S=Array.from({length:n},(_,i)=>i).filter(x=>x!==u&&x!==v);
 let X=S.filter(x=>has(x,u)&&!has(x,v)).length,Y=S.filter(x=>has(x,v)&&!has(x,u)).length,L=S.filter(x=>has(x,u)&&has(x,v)&&between(u,x,v,n)).length,R=S.filter(x=>has(x,u)&&has(x,v)&&between(v,x,u,n)).length,
 E=+(X>0)+ +(Y>0),D=+(L>=2)+ +(R>=2),C0=+(L>0)+ +(R>0),uv=has(u,v);
 let q,expect;
 if(!C0){if(E===2){q=cover2(C,H,u,v);expect=2;}else{let c=X?u:Y?v:u;q=star(C,H,c);expect=E||uv?1:0;}}
 else if(E===2){q=cover2(C,H,u,v);expect=2+D;}
 else if(E===1||uv){
  if(C0===2&&D===0){q=cover2(C,H,u,v);expect=2;}
  else {q=banks(C,H,Y?v:u,Y?u:v,true);expect=1+C0;}
 }else{q=banks(C,H,u,v,false);expect=C0;}
 ok(q&&q.t===expect,'wrong exact upper');return q;
}
function run(n){let C=C0(n),S={n,stocks:0,yes:0,no:0,edges:0,paid:0,maxPaid:0,price:[0,0,0,0,0]};
 for(let b=1;b<n;b++){
  let L=Array.from({length:n},(_,i)=>i).filter(i=>i!==0&&i!==b);
  for(let m=0;m<4**L.length;m++)for(let uv=0;uv<2;uv++){
   let H=C.E.map(()=>false);H[C.idx.get(key(0,b))]=!!uv;
   for(let i=0;i<L.length;i++){let z=(m>>(2*i))&3;if(z===1||z===2)H[C.idx.get(key(0,L[i]))]=true;if(z===2||z===3)H[C.idx.get(key(b,L[i]))]=true;}
   const local=C.E.every((e,i)=>!H[i]||C.E.every((f,j)=>!H[j]||!crosses(e,f,n)||[[[e[0],f[0]],[e[1],f[1]]],[[e[0],f[1]],[e[1],f[0]]]].some(P=>P.every(([a,b])=>H[C.idx.get(key(a,b))]))));
   let q=local?exactPrice(C,H,0,b):cover2(C,H,0,b);S.stocks++;ok(local===!!q,'local/order disagree');if(q){S.yes++;S.edges+=q.edges;S.paid+=q.t;S.maxPaid=Math.max(S.maxPaid,q.t);S.price[q.t]++;}else S.no++;
  }
 }return S;}
for(let n of[2,3,4,5,6,7,8,9])console.log(JSON.stringify(run(n)));
