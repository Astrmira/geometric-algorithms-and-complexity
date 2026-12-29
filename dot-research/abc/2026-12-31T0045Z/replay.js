'use strict';
const ok=(x,m)=>{if(!x)throw Error(m)},key=(a,b)=>a<b?a+','+b:b+','+a,pc=x=>{let n=0;while(x){n++;x&=x-1}return n};
const eq=(A,B)=>A.size===B.size&&[...A].every(x=>B.has(x)),eset=E=>new Set(E.map(e=>key(...e))),phys=(n,l)=>l<2*n?l>>1:n+l-2*n;
function project(n,t,w){
 const N=2*(n+t),g=Array.from({length:N},()=>[]),E=new Set;
 for(const[a,b]of w){g[a].push(b^1);g[b].push(a^1)}
 for(let a=0;a<n;a++){const q=[2*a],S=new Set(q);for(let i=0;i<q.length;i++)for(const v of g[q[i]])if(!S.has(v)){S.add(v);q.push(v)}ok(!S.has(2*a+1),'old self reach');for(let b=a+1;b<n;b++)if(S.has(2*b+1))E.add(key(a,b))}
 return E;
}
function sphere(rot){
 let E=0;for(let a=0;a<rot.length;a++){E+=rot[a].length;for(const b of rot[a])ok(rot[b].includes(a),'missing reverse dart')}E/=2;
 let F=0;const seen=new Set;
 for(let a=0;a<rot.length;a++)for(const b of rot[a]){const start=a+','+b;if(seen.has(start))continue;let u=a,v=b;F++;do{const k=u+','+v;ok(!seen.has(k),'face reused');seen.add(k);const L=rot[v],j=L.indexOf(u),z=L[(j+L.length-1)%L.length];u=v;v=z}while(u!==a||v!==b)}
 return{V:rot.length,E,F,euler:rot.length-E+F};
}
function verify(n,t,w,rot){
 const E=eset(w.map(e=>e.map(l=>phys(n,l))));for(let k=0;k<t;k++)E.add(key(n+2*k,n+2*k+1));
 for(let a=0;a<rot.length;a++)for(const b of rot[a])ok(E.has(key(a,b)),'phantom physical wire');const R=sphere(rot);ok(R.euler===2&&R.E===E.size&&R.V===n+2*t,'not actual plane gluing');return R;
}
function geom(P,E){
 const O=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),dot=(a,b,c)=>(b[0]-a[0])*(c[0]-a[0])+(b[1]-a[1])*(c[1]-a[1]),on=(a,b,c)=>O(a,b,c)===0&&dot(c,a,b)<=0;let checks=0;
 ok(new Set(P.map(p=>p.join(','))).size===P.length,'coincident drawing vertices');
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){const e=E[i],f=E[j],S=e.filter(v=>f.includes(v));checks++;
  if(S.length){ok(S.length===1,'duplicate draw edge');const a=S[0],b=e.find(v=>v!==a),c=f.find(v=>v!==a);ok(O(P[a],P[b],P[c])!==0||dot(P[a],P[b],P[c])<=0,'edge overlap');continue}
  const[a,b]=e.map(v=>P[v]),[c,d]=f.map(v=>P[v]);ok(!(on(a,b,c)||on(a,b,d)||on(c,d,a)||on(c,d,b)||O(a,b,c)*O(a,b,d)<0&&O(c,d,a)*O(c,d,b)<0),'physical straight-line crossing');
 }
 return checks;
}
function squares(n,E){
 const H=Array.from({length:n},()=>new Set);for(const[a,b]of E){H[a].add(b);H[b].add(a)}let d=0;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){const c=[...H[a]].filter(x=>H[b].has(x)).length;d+=c*(c-1)/2}return d/2;
}
function pathSubdivide(E,P,a,b,len){
 let prior=a;for(let j=1;j<len;j++){const v=P.length;P.push([P[a][0]+(P[b][0]-P[a][0])*j/len,P[a][1]+(P[b][1]-P[a][1])*j/len]);E.push([prior,v]);prior=v}E.push([prior,b]);
}
function negative(){
 // u,v=0,1 are apices; 2,3,4 triangular base.
 const P=[[0,-2],[0,8],[-8,-8],[8,-8],[0,0]],E1=[],base=[];
 for(let a=0;a<5;a++)for(let b=a+1;b<5;b++)if(!(a===0&&b===1)){base.push([a,b]);pathSubdivide(E1,P,a,b,2)}
 const n1=P.length,draw=geom(P,E1),E2=[[0,n1],[n1,1]],E=[...E1,...E2],n=n1+1;
 ok(squares(n,E)===0,'crossed square in separator counter');
 const minor=eset([...base,[0,1]]);ok(minor.size===10,'not K5 subdivision');
 return{n,n1,piece1Edges:E1.length,piece2Edges:2,squares:0,piece1PlaneChecks:draw,combinedK5Edges:minor.size}
}
function positive(){
 const Q=[[0,2],[0,3],[1,2],[1,3]],base=[[2,3],[2,4],[3,4],[0,4],[1,4]];
 const P1=[[0,-4],[0,16],[-16,-16],[16,-16],[0,0]],E1=[...Q],res=[];
 for(const[a,b]of base){const E=[];pathSubdivide(E,P1,a,b,4);E1.push(...E);res.push(...E)}
 const n1=P1.length,draw1=geom(P1,E1);
 // The global physical split drawing has distinct positions; same path vertex IDs.
 const P=[[-48,0],[-12,0],[12,0],[48,0],[0,-36]],R=[];
 for(const[a,b]of base)pathSubdivide(R,P,a,b,4);
 ok(eset(R).size===eset(res).size&&eq(eset(R),eset(res)),'subdivision labels changed');
 const E2=[];pathSubdivide(E2,P,0,1,3);const n=P.length,H=[...E1,...E2];
 ok(squares(n,H)===1,'positive separator square count');
 const w=[...R,...E2].map(e=>e.map(a=>2*a));w.push([0,2*n+1],[2,2*n+1],[4,2*n],[6,2*n]);
 P.push([36,36],[-36,36]); // positive pole V, negative pole U.
 const physE=w.map(e=>e.map(l=>phys(n,l)));physE.push([n,n+1]);
 const draw=geom(P,physE);ok(eq(project(n,1,w),eset(H)),'one paid global coface projection');
 const minor=eset([...Q,...base,[0,1]]);ok(minor.size===10,'combined H not K5 subdivision');
 return{n,n1,piece1PlaneChecks:draw1,globalDemandEdges:H.length,squares:1,globalPairOpt:1,globalDrawChecks:draw,combinedK5Edges:minor.size}
}
function crossSquare(r){
 const n=r+2,E=[],w=[[0,2*n+1],[2,2*n+1]];
 for(let i=2;i<n;i++){E.push([0,i],[1,i]);w.push([2*i,2*n])}
 ok(eq(project(n,1,w),eset(E)),'single pair K2r projection');
 let c=Infinity;for(let m=0;m<1<<n;m++)if(E.every(([a,b])=>(m&(1<<a))||(m&(1<<b))))c=Math.min(c,pc(m));ok(c===2,'local star-only version not 2');
 return{r,n,crossedSquares:squares(n,E),localSharedCopyOpt:c,actualGlobalOpt:1};
}
function value(P,C,D){
 if(P.E.every(([a,b])=>D.has(key(a,b))||(C&(1<<a))||(C&(1<<b))))return 0;return P.biclique?1:Infinity;
}
function combine(n,P,D){
 let best=Infinity,M=0,choices=0;
 for(let sep=0;sep<4;sep++){
  let c=pc(sep),mask=sep;
  for(const B of P){
   const v=B.V.filter(a=>a>1);let b=Infinity,ans=0;
   for(let m=0;m<1<<v.length;m++){choices++;let C=sep;for(let i=0;i<v.length;i++)if(m&(1<<i))C|=1<<v[i];const cost=pc(m)+value(B,C,D);if(cost<b){b=cost;ans=C}}
   c+=b;mask|=ans;
  }
  if(c<best){best=c;M=mask}
 }return{cost:best,mask:M,choices};
}
function brute(n,P,D){let b=Infinity;for(let m=0;m<1<<n;m++){let c=pc(m);if(c>=b)continue;for(const B of P){c+=value(B,m,D);if(c>=b)break}b=Math.min(b,c)}return b}
function construct(n,P,D,M,cost){
 let t=0,w=[],rot=Array.from({length:n},()=>[]),paths=[],E=[];
 for(const B of P){E.push(...B.E);const g=value(B,M,D);ok(Number.isFinite(g),'bad selected local skeleton');
  if(B.biclique&&g===1){
   const q=n+2*t,h=2*n+2*t++;w.push([0,h+1],[2,h+1]);for(const a of B.V.filter(v=>v>1))w.push([2*a,h]);
   rot.push([...B.V.filter(v=>v>1),q+1],[0,q,1]);for(const a of B.V.filter(v=>v>1))rot[a]=[q];paths.push([0,q+1,1])
  }else{
   w.push(...B.E.map(e=>e.map(a=>2*a)));
   if(B.biclique)for(const a of B.V.filter(v=>v>1)){paths.push([0,a,1]);rot[a]=[0,1]}
   else{paths.push(B.V);for(let j=1;j+1<B.V.length;j++)rot[B.V[j]]=[B.V[j-1],B.V[j+1]]}
  }
 }
 rot[0]=paths.map(P=>P[1]);rot[1]=paths.map(P=>P[P.length-2]).reverse();
 const before=verify(n,t,w,rot);ok(eq(project(n,t,w),eset(E)),'separator skeleton projection changed');
 const C=Array.from({length:n},(_,a)=>a).filter(v=>M&(1<<v)),map=new Map(C.map((v,k)=>[v,n+2*(t+k)])),f=v=>map.get(v)??v;
 const RR=Array.from({length:n+2*(t+C.length)},()=>[]),out=[];
 for(let a=0;a<rot.length;a++){if(map.has(a)){const p=map.get(a),q=p+1;RR[p]=[...rot[a].map(f),q];RR[q]=[p,a];RR[a]=[q];out.push([2*a,n+q])}else RR[a]=rot[a].map(f)}
 for(const e of w)out.push(e.map(l=>l<2*n&&map.has(l>>1)?n+map.get(l>>1):l));
 t+=C.length;ok(t===cost,'copy cost mismatch');for(const[a,b]of out)if(a<2*n&&b<2*n)ok(D.has(key(a>>1,b>>1)),'D violation');
 const after=verify(n,t,out,RR);ok(eq(project(n,t,out),eset(E)),'global glued copy projection differs');
 return{before,after,core:t-C.length,copies:C.length,edgeCount:E.length};
}
function random(){
 let seed=0x11aabb22;const u=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};
 let stocks=0,localChoices=0,masks=0,old=0,demand=0,physical=0,cores=0,copies=0;
 for(let k=0;k<160;k++){
  let n=2,P=[];const count=2+Math.floor(3*u());
  // At most one square-containing piece, always K2,r with shared small side {u,v}.
  if(k%2===0){const r=2+Math.floor(3*u()),V=[0,1],E=[];for(let i=0;i<r;i++){V.push(n);E.push([0,n],[1,n]);n++}P.push({biclique:true,V,E})}
  while(P.length<count){let len=3+Math.floor(3*u());if(n+len-1>16)len=3;if(n+len-1>16)break;
   const V=[0];for(let i=1;i<len;i++)V.push(n++);V.push(1);const E=[];for(let j=1;j<V.length;j++)E.push([V[j-1],V[j]]);P.push({biclique:false,V,E})
  }
  const E=P.flatMap(B=>B.E),D=new Set;for(const[a,b]of E)if(u()<.35)D.add(key(a,b));
  const localSquare=P.find(B=>B.biclique);ok(squares(n,E)===(localSquare?(localSquare.V.length-2)*(localSquare.V.length-3)/2:0),'crossed square');
  const A=combine(n,P,D),T=brute(n,P,D);ok(A.cost===T&&Number.isFinite(T),'two-separator recurrence vs brute');
  const R=construct(n,P,D,A.mask,A.cost);stocks++;localChoices+=A.choices;masks+=1<<n;old+=n;demand+=R.edgeCount;physical+=R.after.E;cores+=R.core;copies+=R.copies;
 }
 return{stocks,localChoices,masks,old,demand,physical,cores,copies};
}
function run(){return{negative:negative(),positive:positive(),crossed:[2,3,4,5,8].map(crossSquare),random:random()}}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
