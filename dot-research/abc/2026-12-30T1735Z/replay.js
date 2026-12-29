'use strict';
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){const t=a%b;a=b;b=t;}return a||1n;}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denominator');if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,abs=a=>[a[0]<0n?-a[0]:a[0],a[1]];
const eq=(a,b)=>cmp(a,b)===0,Z=Q(0),ONE=Q(1),HALF=Q(1,2),minQ=(a,b)=>cmp(a,b)<=0?a:b;
function assert(x,msg){if(!x)throw Error(msg);}
function solve(A,B){let n=A.length,M=A.map((a,i)=>a.concat(B[i])),b=B[0].length;
 for(let j=0;j<n;j++){let k=j;while(k<n&&eq(M[k][j],Z))k++;assert(k<n,'singular');[M[k],M[j]]=[M[j],M[k]];
 let p=M[j][j];for(let i=j;i<n+b;i++)M[j][i]=div(M[j][i],p);
 for(let r=0;r<n;r++)if(r!==j&&!eq(M[r][j],Z)){p=M[r][j];for(let i=j;i<n+b;i++)M[r][i]=sub(M[r][i],mul(p,M[j][i]));}}
 return M.map(a=>a.slice(n));}
function psdRank(G){let A=G.map(r=>r.slice()),n=G.length,rank=0;
 for(let i=0;i<n;i++){let p=A[i][i];assert(cmp(p,Z)>=0,'not PSD');if(eq(p,Z)){for(let j=i+1;j<n;j++)assert(eq(A[i][j],Z),'zero diag nonzero row');continue;}rank++;
 for(let j=i+1;j<n;j++)for(let k=j;k<n;k++)A[j][k]=A[k][j]=sub(A[j][k],div(mul(A[i][j],A[i][k]),p));}return rank;}

const dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z);
const scale=(a,s)=>a.map(x=>mul(x,s)),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),plus=(a,b)=>a.map((x,i)=>add(x,b[i]));
const ident=r=>Array.from({length:r},(_,i)=>Array.from({length:r},(_,j)=>Q(i===j?1:0)));
const sq=x=>mul(x,x);

const neg=a=>Q(-a[0],a[1]),sum=a=>a.reduce(add,Z),txt=x=>x[0].toString()+'/'+x[1].toString();
function choose(n,k){if(k<0||k>n)return 0;let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a;}
function pow(a,n){let b=ONE;for(let i=0;i<n;i++)b=mul(b,a);return b;}
function bern(poly,l,r){const n=poly.length-1,d=sub(r,l),c=[];
 for(let j=0;j<=n;j++)c.push(sum(Array.from({length:n-j+1},(_,k)=>mul(poly[k+j],mul(Q(choose(k+j,j)),mul(pow(l,k),pow(d,j)))))));
 return Array.from({length:n+1},(_,i)=>sum(Array.from({length:i+1},(_,j)=>mul(c[j],Q(choose(i,j),choose(n,j))))));
}
function bernCertificate(){
 const u=Q(777,1000),A=Q(86,100),B=Q(3),C=Q(78);
 const poly=Array(10).fill(Z);
 poly[0]=add(neg(A),add(neg(mul(B,u)),mul(C,sq(u))));
 poly[1]=add(Q(9),sub(B,mul(Q(2),mul(C,u))));
 poly[2]=C;poly[3]=Q(-120);poly[5]=Q(432);poly[7]=Q(-576);poly[9]=Q(256);
 let nodes=0,leaves=0,min=null,depthmax=0,cert=[];
 function rec(l,r,depth){
  nodes++;let v=bern(poly,l,r),m=v.reduce(minQ);
  if(cmp(m,Z)>=0){leaves++;depthmax=Math.max(depthmax,depth);if(min===null||cmp(m,min)<0)min=m;cert.push([txt(l),txt(r),txt(m)]);return;}
  assert(depth<20,'certificate depth');let mid=mul(HALF,add(l,r));rec(l,mid,depth+1);rec(mid,r,depth+1);
 }
 rec(Q(-1),ONE,0);
 return {nodes,leaves,depthmax,min:txt(min),cert,poly:poly.map(txt)};
}

const TWO=Q(2),THREE=Q(3),FOUR=Q(4),maxQ=(a,b)=>cmp(a,b)>=0?a:b;
function circle(t){const den=add(ONE,sq(t));return [div(sub(ONE,sq(t)),den),div(mul(TWO,t),den)];}
function rotate(p,t){const [c,s]=circle(t),[x,y,z]=p;return [sub(mul(c,x),mul(s,y)),add(mul(s,x),mul(c,y)),z];}
function latitude(q,ts){const [z,h]=circle(q);return ts.map(t=>{const [c,s]=circle(t);return [mul(h,c),mul(h,s),z];});}
function pathBank(n,t){
 let p=[ONE,Z,Z],a=[p];
 for(let i=1;i<n;i++){p=rotate(p,t);a.push(p);}return a;
}
function graph(P,g,r=null){
 const n=P.length; if(r===null)r=Array(n).fill(ONE);
 let checks=0;const A=P.map((p,i)=>P.map((q,j)=>{
   assert(eq(dot(p,p),ONE),'literal unit point');let gap=sub(dot(p,q),div(r[j],mul(TWO,r[i])));
   let d2=sub(add(sq(r[i]),sq(r[j])),mul(TWO,mul(mul(r[i],r[j]),dot(p,q))));
   assert(eq(gap,div(sub(sq(r[i]),d2),mul(TWO,mul(r[i],r[j])))),'literal physical comparison');
   assert(cmp(abs(gap),g)>=0,'literal angular margin');checks++;return cmp(gap,Z)>0?1:0;
 }));
 assert(A.every((row,i)=>row.every((v,j)=>v===A[j][i])),'actual symmetry');
 return {A,checks};
}
function quotient(A){
 let map=new Map();
 for(let i=0;i<A.length;i++){let k=A[i].join('');if(!map.has(k))map.set(k,[]);map.get(k).push(i);}
 let groups=[...map.values()],B=groups.map(a=>groups.map(b=>A[a[0]][b[0]]));return {groups,B};
}
function dominateCert(A){
 const {groups,B}=quotient(A),n=B.length,adj=B.map((r,i)=>r.flatMap((v,j)=>i!==j&&v?[j]:[]));
 assert(adj.every(a=>a.length<=2),'quotient degree');
 let seen=new Set(),primal=[],dual=[],components=[];
 for(let s=0;s<n;s++)if(!seen.has(s)){
  let todo=[s],cc=[];seen.add(s);while(todo.length){let a=todo.pop();cc.push(a);for(let v of adj[a])if(!seen.has(v)){seen.add(v);todo.push(v);}}
  let e=cc.find(i=>adj[i].length<=1),cycle=e===undefined;
  assert(!cycle||cc.length===9,'unexpected cycle');let ord=[],at=cycle?s:e,prev=-1;
  while(ord.length<cc.length){ord.push(at);let nx=adj[at].find(v=>v!==prev&&(!cycle||v!==s));if(nx===undefined)break;prev=at;at=nx;}
  assert(ord.length===cc.length&&new Set(ord).size===cc.length,'component order');
  for(let i=0;i<ord.length;i+=3){primal.push(groups[ord[Math.min(i+1,ord.length-1)]][0]);dual.push(groups[ord[i]][0]);}
  components.push([cycle?'cycle':'path',ord.length]);
 }
 assert(A.every((row,j)=>primal.some(i=>A[i][j])),'literal primal cover');
 assert(A.every((row,i)=>dual.reduce((s,j)=>s+A[i][j],0)<=1),'literal dual feasibility');
 assert(primal.length===dual.length,'primal dual objective');
 return {primal,dual,components,classes:n};
}
function brute(A){
 const n=A.length,full=(1<<n)-1;let row=A.map(r=>r.reduce((a,v,i)=>a|(v<<i),0)),min=n;
 for(let m=1;m<=full;m++){let mask=0,k=0;for(let i=0;i<n;i++)if(m&(1<<i)){mask|=row[i];k++;}if(mask===full&&k<min)min=k;}return min;
}
function run(){
 const out=bernCertificate(),g0=Q(277,1000),u0=Q(777,1000),l1=Q(223,1000),u1=Q(781,1000),l0=Q(219,1000),eta=Q(177,1000),t=Q(789,1000);
 const eta2=sub(sub(TWO,mul(Q(6),g0)),mul(FOUR,sq(g0)));
 assert(cmp(eta2,sq(eta))<0,'eta bound');
 const tgap=sub(t,mul(u1,l1));assert(cmp(tgap,Z)>0&&cmp(mul(sub(ONE,sq(u0)),sub(ONE,sq(l0))),sq(tgap))<0,'t upper cap');
 assert(cmp(sub(mul(TWO,mul(u0,sub(ONE,t))),eta),Z)>0,'third neighbor both');
 assert(cmp(sub(sub(sub(mul(TWO,sq(u0)),t),eta),l1),Z)>0,'third neighbor one');
 assert(cmp(sub(sub(mul(TWO,sq(u0)),eta),mul(TWO,l1)),Z)>0,'third neighbor neither');
 const c8=Q(708,1000);assert(cmp(sq(c8),HALF)>0&&cmp(div(add(c8,HALF),add(THREE,mul(TWO,c8))),g0)<0,'short cycle spectral');
 const sq5=Q(2236,1000);assert(cmp(sq(sq5),Q(5))<0&&cmp(sub(mul(sq5,u0),Q(3,2)),l1)>0,'ten-cycle spectral');
 const e2=Q(1223,2000),mu=Q(5,1000),variance=sub(e2,sq(u0));
 assert(cmp(sq(add(u0,mu)),e2)>0,'mean bound');
 const g9lower=sub(sub(Q(86,100),mul(THREE,mu)),mul(Q(78),variance));assert(cmp(g9lower,l1)>0,'long-cycle spectral');
 let stats={angularComparisons:0,inducedBanks:0,primalDualChecks:0,bruteChecks:0,cloneBanks:0,unequalRadiusBanks:0},examples={};
 const P8=pathBank(8,Q(7,20)),C9=latitude(Q(784137,1000000),[0,363970,839100,1732051,5671282,-5671282,-1732051,-839100,-363970].map(k=>Q(k,1000000)));
 const expected=(n,cycle)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j||Math.abs(i-j)===1||(cycle&&Math.abs(i-j)===n-1)?1:0));
 for(let [P,g,cyc] of [[P8,g0,false],[C9,Q(2793,10000),true]]){
  let base=graph(P,g);assert(JSON.stringify(base.A)===JSON.stringify(expected(P.length,cyc)),'literal path/cycle adjacency');
  for(let m=1;m<(1<<P.length);m++){
   let p=P.filter((_,i)=>m&(1<<i)),{A,checks}=graph(p,g);stats.angularComparisons+=checks;stats.inducedBanks++;
   let cert=dominateCert(A);stats.primalDualChecks++;assert(brute(A)===cert.primal.length,'literal subset brute cover');stats.bruteChecks++;
  }
  let cert=dominateCert(base.A);examples[cyc?'C9':'P8']={coords:P.map(p=>p.map(txt)),margin:txt(g),cover:cert.primal,dual:cert.dual,components:cert.components};
 }
 // Distinct rational clones by tiny common-axis rotations preserve incidences.
 // Also perturb physical radii by rational factors; verify all directed margins.
 for(let P of [P8,C9])for(let mask=1;mask<=9;mask++){
  let p=[],r=[];
  for(let i=0;i<P.length;i++){
   p.push(P[i]);r.push(add(ONE,Q(i,10000000)));
   if((i+mask)%3===0){p.push(rotate(P[i],Q(mask,100000000)));r.push(add(ONE,Q(i+1,10000000)));}
  }
  let {A,checks}=graph(p,g0,r),cert=dominateCert(A);
  assert(cert.classes===P.length&&brute(A)===cert.primal.length,'clone quotient');
  stats.angularComparisons+=checks;stats.cloneBanks++;stats.unequalRadiusBanks++;stats.primalDualChecks++;stats.bruteChecks++;
 }
 // Exact rational C8, margin > 0.2734 and domination gap 9/8.
 {
  const az=Q(207107,500000),[c,s]=circle(az),[z,h]=circle(Q(149,250));
  let P=[];for(let k=0;k<4;k++){
   let axis=[ONE,Z],diag=[c,s];for(let j=0;j<k;j++){axis=[neg(axis[1]),axis[0]];diag=[neg(diag[1]),diag[0]];}
   for(let v of [axis,diag])P.push([mul(h,v[0]),mul(h,v[1]),z]);
  }
  let g=Q(2734,10000),{A,checks}=graph(P,g);assert(JSON.stringify(A)===JSON.stringify(expected(8,true)),'literal C8');
  assert(brute(A)===3&&A.every(r=>r.reduce((s,v)=>s+v,0)===3),'C8 primal and fractional 1/3 dual');
  stats.angularComparisons+=checks;stats.bruteChecks++;
  examples.C8={coords:P.map(p=>p.map(txt)),margin:txt(g),integer:3,fractional:'8/3',gap:'9/8'};
 }
 return {stats,bern:out,constantChecks:{eta2:txt(eta2),variance:txt(variance),g9lower:txt(g9lower)},examples};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
