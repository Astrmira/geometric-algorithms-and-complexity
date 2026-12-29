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

const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),minus=(a,b)=>a.map((x,i)=>x-b[i]),plus=(a,b)=>a.map((x,i)=>x+b[i]),scale=(a,s)=>a.map(x=>x*s),zero=[0n,0n,0n];
function geom(P,L){
 let n=P.length,faces=[],verts=new Map(),hull=new Map(),level=new Map(),orient=0;
 function save(M,k,v){M.set(k,plus(M.get(k)||zero,v));}
 function put(T,Bd,w){
  let j=T.length;
  if(j===0)Bd.forEach(i=>save(hull,i,w));
  if(j===L-2){combos(Bd,2,p=>{let k=mask(p);level.set(k,(level.get(k)||0)+1);});}
  if(j===L-1||j===L-2){
   let v=[],base=mask(T);
   if(j===L-2)combos(Bd,2,a=>v.push(base|mask(a)));else for(let i of Bd)v.push(base|(1<<i));
   v.sort((a,b)=>a-b);faces.push(v);v.forEach(m=>save(verts,m,w));
  }
 }
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){
  let u=minus(P[j],P[i]),v=minus(P[k],P[i]),w=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],T=[],U=[];
  if(w.every(x=>x===0n))return null;
  for(let m=0;m<n;m++)if(m!==i&&m!==j&&m!==k){let z=dot(w,minus(P[m],P[i]));orient++;if(z===0n)return null;(z>0n?T:U).push(m);}
  put(T,[i,j,k],w);put(U,[i,j,k],scale(w,-1n));
 }
 let adj=new Map([...verts.keys()].map(m=>[m,new Set()])),pairCells=new Map();
 for(let f of faces)for(let i=0;i<3;i++)for(let j=0;j<i;j++){adj.get(f[i]).add(f[j]);adj.get(f[j]).add(f[i]);}
 let pairVectors=[];for(let i=0;i<n;i++)for(let j=0;j<i;j++)pairVectors.push(minus(P[i],P[j]));
 let g=[1n,1n,1n],z=1n;while(pairVectors.some(v=>dot(v,g)===0n)){z++;g=[1n,z,z*z];}
 let D=pairVectors.reduce((m,v)=>{let a=dot(v,g);if(a<0n)a=-a;return a>m?a:m;},0n)+1n;
 let exposure=0;
 for(let [i,v] of hull)for(let j=0;j<n;j++)if(i!==j){assert(dot(v,minus(P[i],P[j]))>0n,'hull normal strict exposure');exposure++;}
 let moves=0,stepChecks=0,endTieChecks=0,pairRetractions=0,endpointCounts=0;
 for(let [m,u0] of verts){
  let u=plus(scale(u0,D),g),labs=ids(m,n),order=Array.from({length:n},(_,i)=>({i,d:dot(P[i],u)})).sort((a,b)=>a.d>b.d?-1:a.d<b.d?1:0);
  assert(mask(order.slice(0,L).map(x=>x.i))===m&&order.every((x,i)=>!i||x.d!==order[i-1].d),'strict full cell exposure');
  for(let s=2;s<=Math.min(4,L);s++)combos(labs,s,J=>{
   if(!J.every(i=>hull.has(i)))return;
   if(s===2){let k=mask(J);if(!pairCells.has(k))pairCells.set(k,[]);pairCells.get(k).push(m);}
   let p=J.reduce((p,i)=>dot(P[i],u)<dot(P[p],u)?i:p,J[0]),v=hull.get(p),num=null,den=null;
   for(let j of J)if(j!==p){let a=dot(minus(P[j],P[p]),u),b=dot(minus(P[j],P[p]),v);
    assert(a>0n&&b<0n,'unique min and strict terminal exposure');
    if(num===null||a*den<num*(a-b)){num=a;den=a-b;}}
   assert(num>0n&&num<den,'positive finite first tie');
   let oldBelow=Array.from({length:n},(_,i)=>i).filter(i=>dot(minus(P[p],P[i]),u)>0n);
   for(let k of [1n,2n]){
    let w=plus(scale(u,2n*den-k*num),scale(v,k*num));assert(w.some(x=>x!==0n),'normalization finite');
    for(let j of J){assert(dot(minus(P[j],P[p]),w)>=0n,'min p remains through first tie');
     for(let i of oldBelow){assert(dot(minus(P[j],P[i]),w)>0n,'all initially lower outsiders below all J');stepChecks++;}}
    if(k===2n){assert(J.some(j=>j!==p&&dot(minus(P[j],P[p]),w)===0n),'literal first tie endpoint');endTieChecks++;}
   }
   moves++;
  });
 }
 for(let [p,X] of pairCells){
  const S=new Set(X),seen=new Set();let cc=0;
  for(let m of X)if(!seen.has(m)){cc++;let list=[m];seen.add(m);for(let i=0;i<list.length;i++)for(let nb of adj.get(list[i]))if(S.has(nb)&&!seen.has(nb)){seen.add(nb);list.push(nb);}}
  let events=level.get(p)||0;assert(2*cc===events,'exact hull-pair tie circle component count');pairRetractions++;endpointCounts+=events;
 }
 return {n,L,hull:hull.size,orient,exposure,moves,stepChecks,endTieChecks,pairRetractions,endpointCounts,fullCells:verts.size};
}
function run(){let cases=[],seed=1337;for(let n of [8,10,12,16,20])for(let trial=-1;trial<5;trial++){
 let P=trial<0?Array.from({length:n},(_,i)=>[BigInt(i),BigInt(i*i),BigInt(i*i*i)]):Array.from({length:n},()=>Array.from({length:3},()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return BigInt(seed%1001)-500n;}));
 for(let L=2;2*L<n&&L<=5;L++){let r=geom(P,L);if(r)cases.push(r);}
}
let sum=k=>cases.reduce((s,x)=>s+x[k],0);return {cases,stats:{banks:cases.length,orientation:sum('orient'),exposure:sum('exposure'),moves:sum('moves'),stepChecks:sum('stepChecks'),endTieChecks:sum('endTieChecks'),pairRetractions:sum('pairRetractions'),endpointCounts:sum('endpointCounts'),fullCells:sum('fullCells')}};}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));