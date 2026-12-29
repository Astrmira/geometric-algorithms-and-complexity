"use strict";
const ck=(x,m)=>{if(!x)throw Error(m);},ek=(a,b)=>a<b?a+","+b:b+","+a;
const S={typeBanks:0,crossPairOptions:0,feasibleDirectForests:0,externalTriangleOptions:0,maxTriangles:0,singletonOldMarkerBanks:0,singletonOldForests:0,singletonOldExternalOptions:0,maxTrianglesOneSingleton:0,maxTrianglesTwoSingleton:0};
const types=[["P1",1,1],["P2",2,1],["P3",3,2],["P4",4,2],["P5",5,3],["C4",4,2]];
function build(T){
 let V=0,es=[],cs=[],par=[],forced=new Set();
 for(let i=0;i<T.length;i++){
  let [name,m]=types[T[i]],size=name==="C4"?m:m+1,A=[...Array(size)].map((_,j)=>V+j),E=[];
  for(let j=0;j<m;j++)E.push([A[j],A[(j+1)%size]]);
  for(let j=0;j<size;j++){par[A[j]]=2*i+(j%2);let N=E.filter(e=>e.includes(A[j])).map(e=>e[0]===A[j]?e[1]:e[0]);if(N.length===2)forced.add(ek(...N));}
  cs.push({A,E,name,m});es.push(...E);V+=size;
 }
 return {V,es,cs,par,forced,step2:cs.reduce((s,c)=>s+(c.name==="C4"?4:c.m-1),0)};
}
const conflicts=(A,B,F)=>A.some(x=>B.some(y=>F.has(ek(x,y))));
function internals(c,Z){
 let opts=[[]],se=new Set(c.E.map(e=>ek(...e)));
 for(let x of c.A)for(let y of c.A)if(x<y&&Z.par[x]!==Z.par[y]&&!se.has(ek(x,y)))opts.push([[x,y]]);
 return opts.filter(O=>{let F=new Set([...Z.forced,...O.map(e=>ek(...e))]);return c.E.every((e,i)=>c.E.every((f,j)=>i===j||conflicts(e,f,F)));});
}
function between(A,B,Z,max){
 let slots=Array.from({length:4},()=>[]);
 for(let x of A.A)for(let y of B.A)slots[2*(Z.par[x]%2)+(Z.par[y]%2)].push([x,y]);
 let out=[];
 function rec(j,L){if(L.length>max)return;if(j===4){if(!L.length)return;let F=new Set(L.map(e=>ek(...e)));if(A.E.every(e=>B.E.every(f=>conflicts(e,f,F))))out.push(L.slice());return;}
  rec(j+1,L);for(let e of slots[j]){L.push(e);rec(j+1,L);L.pop();}
 }rec(0,[]);S.crossPairOptions+=out.length;return out;
}
function dsu(n){let a=[...Array(n).keys()];function find(x){while(a[x]!==x)x=a[x];return x;}return {join:(x,y)=>{let r=find(x),s=find(y);if(r===s)return false;a[r]=s;return true;},find};}
function triangleCount(es,F,V){let n=0;for(let [x,z]of es)for(let y=0;y<V;y++)if(y!==x&&y!==z&&F.has(ek(x,y))&&F.has(ek(z,y)))n++;return n;}
function run(T,markers=null){
 const Z=build(T),k=T.length,one=markers!==null,opts=[];
 for(let c of Z.cs){let O=internals(c,Z);if(!O.length)return;opts.push(O);}
 const reserve=one?markers.length:0,limit=2*k-(one?0:1)-reserve;
 if(limit<0)return;
 for(let i=0;i<k;i++)for(let j=i+1;j<k;j++){
  let O=between(Z.cs[i],Z.cs[j],Z,Math.min(3,limit-(k*(k-1)/2-1)));if(!O.length)return;opts.push(O);
 }
 let suffix=Array(opts.length+1).fill(0);for(let j=opts.length-1;j>=0;j--)suffix[j]=suffix[j+1]+Math.min(...opts[j].map(x=>x.length));
 if(suffix[0]>limit)return;
 function rec(j,L){
  if(L.length+suffix[j]>limit)return;
  if(j===opts.length){
   let D=dsu(2*k+(one?1:0));if(one)for(let p of markers)if(!D.join(Z.par[p],2*k))return;
   for(let [u,v]of L)if(!D.join(Z.par[u],Z.par[v]))return;
   if(one)S.singletonOldForests++;else S.feasibleDirectForests++;
   const F=new Set([...Z.forced,...L.map(e=>ek(...e)),...(one?markers.map(x=>ek(x,Z.V)):[])]);
   let n=Z.step2+triangleCount(Z.es,F,Z.V+(one?1:0));
   // Any extra F-F-S triangle whose middle literal is outside S endpoints
   // needs a new connection between the two parity nodes of its S component.
   // Enumerate such edge-disjoint abstract connections; each is an upper
   // control because the forced triangle may or may not be physically usable.
   let best=n;for(let mask=0;mask<(1<<k);mask++){let A=dsu(2*k+(one?1:0)),valid=true;if(one)for(let p of markers)A.join(Z.par[p],2*k);
    for(let [u,v]of L)A.join(Z.par[u],Z.par[v]);
    let z=0;for(let i=0;i<k;i++)if(mask>>i&1){if(!A.join(2*i,2*i+1)){valid=false;break;}z++;}
    if(valid){if(one)S.singletonOldExternalOptions++;else S.externalTriangleOptions++;best=Math.max(best,n+z);}
   }
   if(one){S.maxTrianglesOneSingleton=Math.max(S.maxTrianglesOneSingleton,best);ck(best<=3,"one degree1 old triangle cap");}
   else{S.maxTriangles=Math.max(S.maxTriangles,best);ck(best<=6,"triangle cap");}
   return;
  }
  for(let O of opts[j])rec(j+1,L.concat(O));
 }rec(0,[]);
}
function banks(T,min,a){
 if(T.length){S.typeBanks++;run(T);}
 if(T.length===4)return;
 for(let i=min;i<types.length;i++)if(a+types[i][2]<=4){
  let U=T.concat(i),k=U.length,lb=0;for(let x=0;x<k;x++)for(let y=x+1;y<k;y++)lb+=Math.max(types[U[x]][2],types[U[y]][2]);if(lb<=2*k-1)banks(U,i,a+types[i][2]);
 }
}banks([],0,0);
// One singleton old with literal p: every S edge must touch an F-neighbor
// of p. Such marker vertices cannot share a parity component.
function singletonBanks(T,min){
 if(T.length){let Z=build(T);for(let mask=1;mask<(1<<Z.V);mask++){
  let N=[...Array(Z.V).keys()].filter(x=>mask>>x&1);if(new Set(N.map(x=>Z.par[x])).size!==N.length)continue;
  if(!Z.es.every(e=>e.some(x=>N.includes(x))))continue;S.singletonOldMarkerBanks++;run(T,N);
 }}
 if(T.length===3)return;for(let i=min;i<=2;i++)singletonBanks(T.concat(i),i);
}singletonBanks([],0);
// Two singleton olds p,q adjacent in F: the S endpoints must be
// one neighbor of each, neither one of p,q. The two sides have no F
// edges within or across (forest). Thus no two S words can conflict.
const F2=new Set(["0,1","0,2","0,3","1,4","1,5"]);
let es=[];for(let a of [2,3])for(let b of [4,5])es.push([a,b]);
ck(es.every((e,i)=>es.every((f,j)=>i===j||!conflicts(e,f,F2))),"two singleton old incompatible S words");
console.log(JSON.stringify(S,null,2));