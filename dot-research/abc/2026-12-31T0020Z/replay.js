'use strict';
const ok=(x,m)=>{if(!x)throw Error(m)},key=(a,b)=>a<b?a+','+b:b+','+a,eq=(A,B)=>A.size===B.size&&[...A].every(x=>B.has(x)),phys=(n,l)=>l<2*n?l>>1:n+l-2*n;
function closure(n,t,w){
 const N=2*(n+t),g=Array.from({length:N},()=>[]),A=Array.from({length:N},()=>new Set),E=new Set;
 for(const[a,b]of w){g[a].push(b^1);g[b].push(a^1)}
 for(let a=0;a<n;a++){const Q=[2*a],S=new Set(Q);for(let j=0;j<Q.length;j++)for(const v of g[Q[j]])if(!S.has(v)){S.add(v);Q.push(v)}ok(!S.has(2*a+1),'self reach');for(const l of S)A[l].add(a);for(let b=a+1;b<n;b++)if(S.has(2*b+1))E.add(key(a,b))}
 return{A,E}
}
function sphere(rot){
 let E=0;for(let a=0;a<rot.length;a++){E+=rot[a].length;for(const b of rot[a])ok(rot[b].includes(a),'asymmetric dart')}E/=2;
 const seen=new Set;let F=0;for(let a=0;a<rot.length;a++)for(const b of rot[a]){const start=a+','+b;if(seen.has(start))continue;let u=a,v=b;F++;do{const k=u+','+v;ok(!seen.has(k),'face reused');seen.add(k);const L=rot[v],j=L.indexOf(u),x=L[(j+L.length-1)%L.length];u=v;v=x}while(u!==a||v!==b)}
 return{V:rot.length,E,F,euler:rot.length-E+F}
}
function verify(n,t,w,rot){
 const E=new Set(w.map(([a,b])=>key(phys(n,a),phys(n,b))));for(let k=0;k<t;k++)E.add(key(n+2*k,n+2*k+1));
 for(let a=0;a<rot.length;a++)for(const b of rot[a])ok(E.has(key(a,b)),'phantom physical wire');const R=sphere(rot);ok(R.euler===2&&R.E===E.size&&R.V===n+2*t,'not actual sphere');return R
}
function ring(n,U,V,order){
 let start=0;while(U.has(order[start])===U.has(order[(start+n-1)%n]))start++;
 const B=[];for(let j=0;j<n;j++){const a=order[(start+j)%n],type=U.has(a)?1:0;if(!B.length||B.at(-1).type!==type)B.push({type,L:[a]});else B.at(-1).L.push(a)}
 if(B[0].type===1)B.push(B.shift());
 const t=B.length/2,w=[],rot=Array.from({length:n+2*t},()=>[]);
 ok(t<=Math.min(U.size,V.size),'run count exceeded small side');
 for(let k=0;k<B.length;k++){ok(B[k].type===(k&1),'type rotation');const p=n+k;for(const a of B[k].L){rot[a]=[p];w.push([2*a,2*n+k])}
  if(t===1)rot[p]=[...B[k].L,n+(k^1)];
  else{rot[p]=[n+(k+B.length-1)%B.length,...B[k].L,n+(k+1)%B.length];if(k&1)w.push([2*n+k,2*n+(k+1)%B.length])}
 }
 const F=verify(n,t,w,rot),P=closure(n,t,w),E=new Set([...U].flatMap(a=>[...V].map(b=>key(a,b))));
 ok(eq(P.E,E),'rectangle not exact');for(let i=0;i<t;i++)ok(eq(P.A[2*n+2*i],U)&&eq(P.A[2*n+2*i+1],V),'nonstar equality banks incomplete');
 return{t,F,w,rot};
}
function allWords(){
 const out=[];for(let n=4;n<=13;n++){let count=0,pairs=0,max=0,edges=0,banks=0;
  for(let m=0;m<1<<n;m++){
   const order=Array.from({length:n},(_,i)=>i),U=new Set(order.filter(i=>m&(1<<i))),V=new Set(order.filter(i=>!U.has(i)));
   if(U.size<2||V.size<2)continue;const R=ring(n,U,V,order);count++;pairs+=R.t;max=Math.max(max,R.t);edges+=R.F.E;banks+=2*R.t;
  }out.push({n,count,pairs,max,edges,banks})
 }return out;
}
function drawing(n,t,w,P){
 const E=w.map(([a,b])=>[phys(n,a),phys(n,b)]);for(let i=0;i<t;i++)E.push([n+2*i,n+2*i+1]);
 const O=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),dot=(a,b,c)=>(b[0]-a[0])*(c[0]-a[0])+(b[1]-a[1])*(c[1]-a[1]),on=(a,b,c)=>O(a,b,c)===0&&dot(c,a,b)<=0;
 let checks=0;for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){
  const e=E[i],f=E[j],S=e.filter(v=>f.includes(v));checks++;
  if(S.length){ok(S.length===1,'duplicate edge');const a=S[0],b=e.find(v=>v!==a),c=f.find(v=>v!==a);ok(O(P[a],P[b],P[c])!==0||dot(P[a],P[b],P[c])<=0,'overlap at endpoint');continue}
  const[a,b]=e.map(v=>P[v]),[c,d]=f.map(v=>P[v]);ok(!(on(a,b,c)||on(a,b,d)||on(c,d,a)||on(c,d,b)||O(a,b,c)*O(a,b,d)<0&&O(c,d,a)*O(c,d,b)<0),'physical crossing');
 }
 const rot=Array.from({length:P.length},()=>[]);for(const[a,b]of E){rot[a].push(b);rot[b].push(a)}
 const cmp=(u,a,b)=>{const x=P[a][0]-P[u][0],y=P[a][1]-P[u][1],X=P[b][0]-P[u][0],Y=P[b][1]-P[u][1],h=y>0||y===0&&x>0?0:1,H=Y>0||Y===0&&X>0?0:1;return h-H||-(x*Y-y*X)};
 for(let a=0;a<rot.length;a++)rot[a].sort((x,y)=>cmp(a,x,y));return{checks,rot,F:verify(n,t,w,rot)};
}
function partial(t){
 const n=6,U=new Set([0,1,2]),V=new Set([3,4,5]),h=2*n,last=h+2*(t-1),w=[[0,h+1],[2,h+1],[6,h],[4,last+1],[8,last],[10,last]];
 for(let i=0;i<t-1;i++)w.push([h+2*i,h+2*i+3]);
 const P=closure(n,t,w),rectangle=new Set([...U].flatMap(a=>[...V].map(b=>key(a,b)))),missing=key(2,3);
 ok(P.E.size===8&&!P.E.has(missing)&&[...P.E].every(e=>rectangle.has(e)),'partial rectangle not exact');
 for(let i=0;i<t;i++)ok(P.A[h+2*i].size>=2&&P.A[h+2*i+1].size>=2,'not all nonstar');
 const full=[...w,[4,6]],F=closure(n,t,full);ok(eq(F.E,rectangle),'direct edge did not fill rectangle');
 const pts=[[-4,2],[-4,-2],[2*t-2,-2],[1,-2],[2*t+2,2],[2*t+2,-2]];for(let i=0;i<t;i++)pts.push([2*i+1,0],[2*i,0]);
 const D=drawing(n,t,full,pts),rot=D.rot.map(L=>[...L]),root=n+1;
 // Contract the paid tree while retaining its physical cyclic rotations, and
 // also retain the exterior direct old edge until the hub is saturated.
 const sequence=[];for(let i=0;i<t;i++)sequence.push(n+2*i+1,n+2*i);
 for(const b of sequence.slice(1)){
  const L=rot[root],M=rot[b],i=L.indexOf(b),j=M.indexOf(root);ok(i>=0&&j>=0,'nonadjacent paid tree contraction');
  rot[root]=[...L.slice(i+1),...L.slice(0,i),...M.slice(j+1),...M.slice(0,j)];
  for(const x of M)if(x!==root)rot[x]=rot[x].map(v=>v===b?root:v);rot[b]=[];
 }
 const order=rot[root];ok(order.length===n&&new Set(order).size===n,'contraction lost old contact rotation');
 const hubRot=rot.slice(0,n).map(L=>L.map(x=>x===root?n:x));hubRot.push(order);
 ok(sphere(hubRot).euler===2,'contracted hub not plane');
 const S=ring(n,U,V,order);ok(S.t<t&&S.t<=3,'saturation did not reduce');
 return{n,t,missing,partialEdges:P.E.size,actualChecks:D.checks,originalSphere:D.F,hubOrder:order,after:S.t,afterSphere:S.F,forbiddenWithoutResidual:!P.E.has(missing)}
}
function run(){return{allWords:allWords(),partial:[4,5,6,7].map(partial)}}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
