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


const Geo=(()=>{const assert=require('node:assert/strict');let stats={physicalSegmentPairs:0,frameSegmentPairs:0};function ori(a,b,c){return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);}
function on(a,b,p){return ori(a,b,p)===0&&Math.min(a[0],b[0])<=p[0]&&p[0]<=Math.max(a[0],b[0])&&Math.min(a[1],b[1])<=p[1]&&p[1]<=Math.max(a[1],b[1]);}
function cross(P,e,f){let [a,b]=e,[c,d]=f;if(e.some(x=>f.includes(x))){let u=e.find(x=>f.includes(x)),v=e.find(x=>x!==u),w=f.find(x=>x!==u);return v===w||on(P[u],P[v],P[w])||on(P[u],P[w],P[v]);}let o=[ori(P[a],P[b],P[c]),ori(P[a],P[b],P[d]),ori(P[c],P[d],P[a]),ori(P[c],P[d],P[b])];return o[0]*o[1]<0&&o[2]*o[3]<0||on(P[a],P[b],P[c])||on(P[a],P[b],P[d])||on(P[c],P[d],P[a])||on(P[c],P[d],P[b]);}
function checkPlane(P,E,frame=false){for(let i=0;i<E.length;i++){for(let j=0;j<i;j++){if(frame)stats.frameSegmentPairs++;else stats.physicalSegmentPairs++;assert(!cross(P,E[i],E[j]));}for(let k=0;k<P.length;k++)if(!E[i].includes(k))assert(!on(P[E[i][0]],P[E[i][1]],P[k]));}}

return{checkPlane,stats};})();

function rowSharp(m){
 const Old=[],types=[],K=[],short=[],longP=[],longT=[];const old=(x,y,type)=>{let j=Old.length;Old.push([x,y]);types.push(type);return j;};
 for(let i=0;i<m;i++){K.push(old(100*i,0,null));if(i<m-1)short.push([old(100*i+20,0,[i]),old(100*i+50,0,[i,i+1]),old(100*i+80,0,[i+1])]);}
 const topR=old(100*(m-1),300,[m-1]);
 for(let i=m-2;i>=0;i--){longP[i]=old(100*i+50,300,[i,i+1]);if(i>=1)longT[i-1]=old(100*i,300,[i-1,i,i+1]);}
 const topL=old(0,300,[0]),n=Old.length,P=Old.slice(),W=[],E=[];let t=0;
 function pair(xp,yp,xn,yn){let l=2*(n+t);t++;P.push([xp,yp],[xn,yn]);E.push([phys(n,l),phys(n,l^1)]);return l;}
 function wire(a,b){W.push([a,b]);E.push([phys(n,a),phys(n,b)]);}
 for(let i=0;i<m-1;i++){const [a,b,c]=short[i],x=100*i;let u=pair(x+7,1,x+13,1),v=pair(x+50,20,x+50,10),w=pair(x+93,1,x+87,1);
  wire(2*a,u^1);wire(u,2*K[i]);wire(2*b,v^1);wire(v,2*K[i]);wire(v,2*K[i+1]);wire(2*c,w^1);wire(w,2*K[i+1]);
 }
 const p=[];for(let i=0;i<m-1;i++){let x=100*i,z=pair(x+50,80,x+50,90);p.push(z);wire(2*longP[i],z^1);wire(z,2*K[i]);wire(z,2*K[i+1]);}
 for(let i=0;i<m-2;i++){let x=100*(i+1),z=pair(x,200,x,210);wire(2*longT[i],z^1);wire(z,p[i]^1);wire(z,p[i+1]^1);}
 let u=pair(1,100,1,200),v=pair(100*(m-1)-1,100,100*(m-1)-1,200);wire(2*topL,u^1);wire(u,2*K[0]);wire(2*topR,v^1);wire(v,2*K[m-1]);
 Geo.checkPlane(P,E);
 const R=Array.from({length:P.length},()=>[]);for(let[a,b]of E){R[a].push(b);R[b].push(a);}
 const vec=(x,y)=>[P[y][0]-P[x][0],P[y][1]-P[x][1]],cmp=(o,v,w)=>{const C=(a,b)=>a[0]*b[1]-a[1]*b[0],D=(a,b)=>a[0]*b[0]+a[1]*b[1],half=x=>C(o,x)>0||C(o,x)===0&&D(o,x)>=0?0:1;return half(v)-half(w)||-Math.sign(C(v,w));};
 for(let x=0;x<R.length;x++){let o=x<n?vec(x,(x+1)%n):[1,0];R[x].sort((a,b)=>cmp(o,vec(x,a),vec(x,b)));}
 const EE=[],ix=new Map,H=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){ix.set(key(a,b),EE.length);EE.push([a,b]);let i=K.indexOf(a),j=K.indexOf(b),h=i>=0&&j<0?types[b].includes(i):j>=0&&i<0?types[a].includes(j):false;H.push(+h);}
 ok(testWide({n,E:EE,idx:ix},H,W,t)===0,'literal');const Q=sphere(n,t,W,R);
 let groups=0,multi=0;for(let i=0;i<m;i++){let a=K[i],b=K[(i+1)%m],L=[];for(let j=(a+1)%n;j!==b;j=(j+1)%n)L.push(types[j].join(','));ok(new Set(L).size===L.length,'duplicate type');groups+=L.length;multi+=L.filter(x=>x.includes(',')).length;}
 ok(groups===5*m-4&&multi===3*m-4&&n===6*m-4,'sharp');return{m,n,t,groups,multi,physicalEdges:Q.physicalEdges,faces:Q.faces};
}
console.log(JSON.stringify({rows:Array.from({length:11},(_,i)=>rowSharp(i+2)),geometry:Geo.stats}));
