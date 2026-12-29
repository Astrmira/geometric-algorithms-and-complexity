'use strict';
// Exact combinatorial and oriented-integer geometry replay.
function assert(v,s){if(!v)throw Error(s);}
function C(n,k){if(k<0||n<k||n<0)return 0;let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;assert(Number.isSafeInteger(r),'integer binomial');return r;}
const sig=b=>b?Math.ceil(b/4+1/2):0,M=(n,j)=>2*C(j+2,2)*n-4*C(j+3,3);
function bound(n,L,A,B){let V=2+(A+B)/2;return C(L,4)+(V-1)*C(L-1,3)-sig(B)*C(L-2,3);}
function numeric(){let general=[],boundary=[];
 for(let n=11;n<=17;n++){let L=Math.ceil(2*n/5)-1,AplusB=M(n,L-1)-4*C(L,3),upper=0;
  assert(L-3<Math.floor(n/4),'Aich range');
  if(n===16){for(let B=0;B<=AplusB;B++){let A=Math.min(324,AplusB-B);if((A+B)%2)A--;
    if(A>=0)upper=Math.max(upper,bound(n,L,A,B));}}
  else upper=C(L,4)+(1+AplusB/2)*C(L-1,3);
  assert(upper<C(n,4),'general exclusion');general.push({n,L,upper,need:C(n,4)});
 }
 for(let n of [18,19,20,21,22,25]){let L=Math.ceil(2*n/5)-1,A=2*L*(n-L-1),B=2*(L-1)*(n-L),upper=bound(n,L,A,B);
 assert(upper<C(n,4),'boundary exclusion');boundary.push({n,L,A,B,V:2+(A+B)/2,upper,need:C(n,4)});}
 return {general,boundary};}
function combos(a,k,fn){function rec(p,st){if(p.length===k){fn(p);return;}for(let i=st;i<=a.length-(k-p.length);i++)rec(p.concat(a[i]),i+1);}rec([],0);}
function mask(ids){return ids.reduce((a,i)=>a|(1<<i),0);}
function ids(m,n){let a=[];for(let i=0;i<n;i++)if(m&(1<<i))a.push(i);return a;}
function geom(P,L,s){
 let n=P.length,e=Array(n-2).fill(0),faces=[],faceKeys=new Set(),verts=new Set(),pairs=Array.from({length:n},()=>Array(n).fill(0)),inc=Array(n).fill(0),hull=new Set(),orient=0,deg=0,direct=new Set();
 function put(T,Bd){
  let j=T.length;e[j]++;
  if(j===0)Bd.forEach(i=>hull.add(i));
  if(j<=4){for(let i of Bd)inc[i]++;for(let a=0;a<3;a++)for(let b=0;b<a;b++)pairs[Bd[a]][Bd[b]]=++pairs[Bd[b]][Bd[a]];}
  if(j===L-1||j===L-2){let v=[],b=j===L-2,base=mask(T);
   if(b)combos(Bd,2,a=>v.push(base|mask(a)));else for(let i of Bd)v.push(base|(1<<i));
   v.sort((a,b)=>a-b);let key=v.join(',');assert(!faceKeys.has(key),'duplicate face');faceKeys.add(key);faces.push({v,b});v.forEach(a=>verts.add(a));
  }
  if(j<=L){combos(T.concat(Bd),s,a=>{let num=a.filter(i=>Bd.includes(i)).length;if(j+num<=L)direct.add(mask(a));});}
 }
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){
  let p=P[i],u=P[j].map((v,i)=>v-p[i]),v=P[k].map((v,i)=>v-p[i]),
  w=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],T=[],U=[];
  if(w.every(a=>a===0n)){deg++;continue;}
  for(let h=0;h<n;h++)if(h!==i&&h!==j&&h!==k){let z=w.reduce((s,x,l)=>s+x*(P[h][l]-p[l]),0n);orient++;if(z>0n)T.push(h);else if(z<0n)U.push(h);else deg++;}
  put(T,[i,j,k]);put(U,[i,j,k]);
 }
 if(deg)return null;
 let adj=new Map([...verts].map(v=>[v,new Set()])),edges=new Map(),Binc=new Map([...verts].map(v=>[v,[]]));
 for(let f of faces){for(let a=0;a<3;a++)for(let b=0;b<a;b++){let i=f.v[b],j=f.v[a],key=i+','+j;edges.set(key,(edges.get(key)||0)+1);adj.get(i).add(j);adj.get(j).add(i);}
  if(f.b)for(let i of f.v)Binc.get(i).push(f);
 }
 assert([...edges.values()].every(c=>c===2),'dual edge 2 faces');
 assert(verts.size-edges.size+faces.length===2,'Euler');
 assert(verts.size===2+(e[L-1]+e[L-2])/2,'set count identity');

 let pairCells=new Map(),pairEdge=new Map(),pairVert=new Map();
 function addCounts(M,S){for(let p of S)M.set(p,(M.get(p)||0)+1);}
 function PS(m){let out=new Set();combos(ids(m,n),s,a=>out.add(mask(a)));return out;}
 function unionSet(V){let X=new Set();for(let m of V)for(let p of PS(m))X.add(p);return X;}
 for(let v of verts){for(let p of PS(v)){if(!pairCells.has(p))pairCells.set(p,[]);pairCells.get(p).push(v);}}
 for(let edge of edges.keys()){let V=edge.split(',').map(Number);addCounts(pairEdge,unionSet(V));}
 for(let f of faces)addCounts(pairVert,unionSet(f.v));
 let sumχ=0,sumC=0,sumH=0,holes=[],disconnected=0,hullSets=0,hullChi=0;
 for(let [p,X] of pairCells){
  let chi=X.length-(pairEdge.get(p)||0)+(pairVert.get(p)||0),S=new Set(X),visited=new Set(),cc=0;
  for(let v of X)if(!visited.has(v)){let queue=[v];visited.add(v);cc++;for(let i=0;i<queue.length;i++)for(let u of adj.get(queue[i]))if(S.has(u)&&!visited.has(u)){visited.add(u);queue.push(u);}}
  let holesHere=cc-chi;assert(holesHere>=0,'proper union sphere');sumχ+=chi;sumC+=cc;sumH+=holesHere;if(holesHere)holes.push({p:ids(p,n),chi,cc,holes:holesHere,faces:X.length});
  if(cc>1)disconnected++;
  if(ids(p,n).every(i=>hull.has(i))){assert(holesHere===0&&chi>=1,'all extreme labels no holes');hullSets++;hullChi+=chi;}
 }
 const A=e[L-1],B=e[L-2],formula=2*C(L,s)+A*C(L-1,s-1)/2+B*(C(L-2,s-2)-C(L-1,s-1)/2),D=pairCells.size;
 assert(sumχ===formula,'Euler sum formula');assert(D===direct.size&&[...direct].every(p=>pairCells.has(p)),'pair shadow direct');
 const convexBound=2*C(L,s)+((2*s-1)*n-2*s*L)*C(L-1,s-1);
 assert(hullChi>=hullSets,'all-hull subfamilies shadow bound');
 if(hull.size===n)assert(sumχ===convexBound&&D<=sumχ&&sumH===0,'convex case exact Euler upper');
 return {n,L,s,A,B,D,sumχ,sumC,sumH,disconnected,hullSets,hullChi,holesCount:holes.length,holes,hull:hull.size,hullLabels:[...hull],convexBound,orientation:orient};
}

function bigintC(n,k){if(n<k||k<0)return 0n;let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-k+i)/BigInt(i);return x;}
function bm(a,b){let c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c;}
function finite(){
 let results=[],excluded=0,allThrough=0;
 for(let r=0;r<5;r++){
  let c=Math.ceil(2*r/5)-1,A=[0,1,2,3].reduce((p,k)=>bm(p,[BigInt(r-k),5n]),[1n]),B=[1,2,3].reduce((p,k)=>bm(p,[BigInt(c-k),2n]),[1n]);
  B=bm(B,[BigInt(28*r-30*c),80n]);let D=A.map((x,i)=>x-B[i]);
  let first=null,last=null,count=0;
  for(let t=1;t<1000;t++){
   let n=5*t+r,L=2*t+c,x=BigInt(t),val=D.reduce((s,a,i)=>s+a*x**BigInt(i),0n);
   let v=24n*(bigintC(n,4)-2n*bigintC(L,4)-BigInt(7*n-8*L)*bigintC(L-1,3));
   assert(val===v||L<4,'quartic identity');
   if(L>=4&&v<=0n){first=n;break;}
   assert(n>=5&&(L<4||v>0n),'earlier exclusion');count++;last=n;excluded++;
  }
  assert(first!==null,'first nonexclusion exists');
  let T=BigInt((first-r)/5),shift=D.map((_,k)=>D.slice(k).reduce((s,x,j)=>s+x*bigintC(j+k,k)*T**BigInt(j),0n));
  assert(shift.every(x=>x<0n),'all subsequent residue polynomial coefficients negative');
  results.push({r,c,D:D.map(String),first,last,count,shift:shift.map(String)});
 }
 allThrough=Math.min(...results.map(r=>r.first))-1;assert(excluded===522&&allThrough===432,'finite totals');
 return {results,excluded,allThrough,maxExcluded:Math.max(...results.map(r=>r.last))};
}
function Q(n,d=1n){n=BigInt(n);d=BigInt(d);const gcd=(a,b)=>{while(b){let t=a%b;a=b;b=t;}return a<0n?-a:a;};let g=gcd(n,d);return [n/g,d/g];}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),pow=(a,n)=>Q(a[0]**BigInt(n),a[1]**BigInt(n)),cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
function weighted(){
 const roots=[];
 for(let [s,n] of [[2,2113248654n],[3,3175004267n],[4,3958185103n],[5,4561042619n]]){
  let l=Q(n,10000000000n),r=Q(n+1n,10000000000n),f=q=>mul(pow(q,s-1),sub(Q(s*(2*s-1)),mul(Q(2*(s*s-1)),q)));
  assert(cmp(f(l),Q(1))<0&&cmp(f(r),Q(1))>0,'asymptotic root bracket');
  roots.push({s,ql:l.join('/'),qr:r.join('/'),gapUpper:mul(Q(s+1),sub(Q(1),l)).join('/'),gapLower:mul(Q(s+1),sub(Q(1),r)).join('/')});
 }
 for(let s=6;s<=64;s++){assert(BigInt(s*s-s+1)<(1n<<BigInt(s-1)),'K>=7 W>=2');assert(2*(s*s-s+1)> (s+1)*(s+1)-(s+1)+1,'inductive doubling');}
 return roots;
}
function banks(){
 let seed=34127,cases=[];
 for(let n of [8,10,12,14,16,20]){
  for(let trial=-1;trial<5;trial++){
   let P=trial<0?Array.from({length:n},(_,i)=>[BigInt(i),BigInt(i*i),BigInt(i*i*i)]):Array.from({length:n},()=>Array.from({length:3},()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return BigInt(seed%1001)-500n;}));
   for(let L=2;L<=6&&2*L<n;L++)for(let s=2;s<=Math.min(L,4);s++){
    let r=geom(P,L,s);if(!r)continue;
    cases.push({n,L,s,D:r.D,sumχ:r.sumχ,sumC:r.sumC,sumH:r.sumH,disconnected:r.disconnected,hull:r.hull,hullSets:r.hullSets,hullChi:r.hullChi,convexBound:r.convexBound,orientation:r.orientation});
   }
  }
 }
 return cases;
}
function counter(){
 let P1=[[-5,345,265],[153,-453,271],[-58,-340,315],[238,-256,-480],[189,-357,448],[-425,362,216],[108,422,268],[-62,460,101],[-84,317,-156],[147,347,427]].map(v=>v.map(BigInt));
 // Exact observed holes use last point (147,467,427), corrected to literal bank.
 P1[9]=[147n,267n,427n];
 let P2=[[-41,-185,-128],[-110,-245,411],[257,409,50],[477,-283,10],[394,446,-17],[-469,324,287],[215,-125,-160],[-392,435,387],[331,-178,397],[-329,-486,29]].map(v=>v.map(BigInt));
 let r1=geom(P1,4,2),r2=geom(P2,4,2);
 assert(r1.D===44&&r1.sumχ===52&&r1.sumH===2,'hole counter exact');
 assert(r2.D===44&&r2.sumχ===57&&r2.convexBound===54,'Euler excess exact');
 let P3=[[-436,-359,395],[-224,-311,-274],[485,-169,440],[-250,-450,139],[-193,-329,-239],[-417,-389,493],[-294,-183,206],[437,-482,244],[-113,8,-459],[-168,-239,313],[-260,-122,456],[-369,472,454],[-32,173,458],[-314,456,306],[226,-460,-439],[318,-33,-26]].map(v=>v.map(BigInt));
 let r3=geom(P3,4,2),r4=geom(P3.filter((_,i)=>i!==4),4,2);
 assert(r3.D===93&&r4.D===83&&!r3.hullLabels.includes(4),'interior deletion increment ten');
 return {hole:{P:P1.map(v=>v.map(String)),...r1},eulerExcess:{P:P2.map(v=>v.map(String)),...r2},deletion:{P:P3.map(v=>v.map(String)),removed:4,hullLabels:r3.hullLabels,before:r3.D,after:r4.D}};
}
function run(){let f=finite(),w=weighted(),g=banks(),c=counter(),sum=k=>g.reduce((s,x)=>s+x[k],0);
 const fields=["n","L","s","D","sumχ","sumC","sumH","disconnected","hull","hullSets","hullChi","convexBound","orientation"];return {finite:f,weighted:w,geometryFields:fields,geometry:g.map(x=>fields.map(k=>x[k])),counter:c,stats:{geometryBanks:g.length,convexBanks:g.filter(x=>x.hull===x.n).length,hullSubsets:sum('hullSets'),allSubsets:sum('D'),orientations:sum('orientation'),finiteExcluded:f.excluded}};}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));