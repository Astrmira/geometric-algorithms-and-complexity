// Packet 267 exact local reflection physical lift mixtures.
let assertions=0, hypergraphs=0, masksChecked=0, starChecks=0, physicalBanks=0, powers=0, hittingChecks=0;
function ok(x,m){assertions++;if(!x)throw Error(m)}
const abs=x=>x<0n?-x:x;
function gcd(x,y){x=abs(x);y=abs(y);while(y){let t=x%y;x=y;y=t}return x||1n}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>R(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a);
const cmp=(a,b)=>{let z=a[0]*b[1]-b[0]*a[1];return z<0n?-1:z===0n?0:1};
const sum=X=>X.reduce(add,R(0));
const mix=(a,b,t)=>a.map((x,i)=>add(mul(sub(R(1),t),x),mul(t,b[i])));


const zero=R(0),one=R(1);
const pop=x=>{let c=0;while(x){x&=x-1;c++}return c};
const bit=i=>1<<i;
function checkH(n,edges){
 edges=[...new Set(edges)];const K=Math.max(...edges.map(pop)),k=Math.min(...edges.map(pop)),M=1<<n;
 let r=0,lambda=1;
 for(let a=0;a<edges.length;a++)for(let b=0;b<a;b++)r=Math.max(r,pop(edges[a]&edges[b]));
 for(let a=0;a<n;a++)for(let b=0;b<a;b++)lambda=Math.max(lambda,edges.filter(e=>(e&bit(a))&&(e&bit(b))).length);
 const chi=1+(K-1)*(lambda-1),prob=edges.map(e=>R(1n,2n**BigInt(pop(e)))),d=[];
 for(let v=0;v<n;v++){
   const star=edges.map((e,i)=>[e,i]).filter(([e])=>e&bit(v)),used=[];
   for(let a=0;a<star.length;a++){
    let j=0;while(star.slice(0,a).some(([e],b)=>used[b]===j&&((e&star[a][0])&~bit(v))))j++;
    used.push(j);ok(j<chi,"star graph greedy bound");
   }
   d.push(sum(star.map(([,i])=>prob[i])));
   for(let a=0;a<star.length;a++)for(let b=0;b<a;b++)if(used[a]===used[b])ok((star[a][0]&star[b][0])===bit(v),"independence class");
 }
 const T=sum(edges.map((e,i)=>mul(R(pop(e)),prob[i]))),mx=d.reduce((a,b)=>cmp(a,b)>=0?a:b,zero);
 ok(cmp(T,sum(d))===0,"tilted incidence mass");
 let sum1=0n,sum2=0n;const starSum=Array(n).fill(0n);
 for(let x=0;x<M;x++){
   const ee=edges.filter(e=>(e&x)===0),Z=ee.reduce((a,b)=>a+pop(b),0);
   sum1+=BigInt(Z);sum2+=BigInt(Z*Z);masksChecked++;
   let ds=Array(n).fill(0);for(let e of ee)for(let v=0;v<n;v++)if(e&bit(v))ds[v]++;
   ok(ds.reduce((a,b)=>a+b,0)===Z,"empty incidence identity");
   for(let v=0;v<n;v++){if(x&bit(v))ok(ds[v]===0,"present vertex no empty degree");else starSum[v]+=BigInt(ds[v]);}
 }
 ok(cmp(R(sum1,M),T)===0,"exact weighted expectation");
 let variance=sub(R(sum2,M),sq(T)),bound=add(mul(R(K),T),mul(R(2n**BigInt(r)*BigInt(K*K*n)),sq(mx)));
 ok(cmp(variance,zero)>=0&&cmp(variance,bound)<=0,"exact variance bound");
 for(let v=0;v<n;v++){ok(cmp(R(starSum[v],M/2),mul(R(2),d[v]))===0,"conditional star mean");starChecks++;}
 hypergraphs++;
}
const lines=[];for(let a=0;a<3;a++)for(let b=0;b<3;b++)lines.push([0,1,2].reduce((m,x)=>m|bit(3*x+(a*x+b)%3),0));
for(let x=0;x<3;x++)lines.push(bit(3*x)|bit(3*x+1)|bit(3*x+2));
checkH(9,lines);
checkH(9,[...lines,bit(0)|bit(1),bit(3)|bit(4)|bit(6)|bit(8),bit(8)]);
checkH(10,Array.from({length:10},(_,i)=>bit(i)|bit((i+1)%10)|bit((i+2)%10)));
let seed=683421;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
for(let rep=0;rep<60;rep++){
 const n=6+rand()%5,edges=[];
 for(let j=0;j<15;j++){let e=1+rand()%((1<<n)-1);edges.push(e)}
 checkH(n,edges);
}
const vecEq=(a,b,m)=>a.forEach((v,i)=>ok(cmp(v,b[i])===0,m));
const dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i])));
const vs=(a,b)=>a.map((x,i)=>sub(x,b[i]));
const scale=(a,t)=>a.map(x=>mul(x,t));
function circle(n,r){return Array.from({length:n},(_,i)=>{
 const t=R(i),u=div(sub(one,sq(t)),add(one,sq(t))),v=div(mul(R(2),t),add(one,sq(t)));
 return [mul(r,u),mul(r,v)];
})}
function edges(P){return P.map((a,i)=>{
 const b=P[(i+1)%P.length],u=[sub(b[1],a[1]),sub(a[0],b[0])],h=dot(a,u);
 for(let j=0;j<P.length;j++)ok(cmp(dot(P[j],u),h)===(j===i||j===(i+1)%P.length?0:-1),"polygon exact support");
 return [u,h];
})}
for(let m=3;m<=7;m++)for(let n=3;n<=7;n++){
 const A=circle(m,R(3,5)),B=circle(n,R(4,5)),P=A.flatMap(x=>B.map(y=>[...x,...y])),N=P.length;
 for(let p of P)ok(cmp(dot(p,p),one)===0,"actual S3");
 const facets=[...edges(A).map(([u,h],i)=>({u:[...u,zero,zero],h,ids:Array.from({length:N},(_,j)=>j).filter(j=>Math.floor(j/n)===i||Math.floor(j/n)===(i+1)%m)})),...edges(B).map(([u,h],i)=>({u:[zero,zero,...u],h,ids:Array.from({length:N},(_,j)=>j).filter(j=>j%n===i||j%n===(i+1)%n)}))];
 const caps=facets.map(F=>{
  let gap=null;
  P.forEach((p,i)=>{const g=sub(F.h,dot(F.u,p));ok(cmp(g,zero)===(F.ids.includes(i)?0:1),"facet exact");if(cmp(g,zero)>0&&(gap===null||cmp(g,gap)<0))gap=g;});
  const h=sub(F.h,div(gap,R(2)));
  P.forEach((p,i)=>ok(cmp(dot(F.u,p),h)===(F.ids.includes(i)?1:-1),"cap exact strict"));
  return {...F,h};
 });
 const I=facets.reduce((s,f)=>s+f.ids.length,0),f0=N,f1=2*N,f2=N+m+n,f3=m+n;
 ok(I===4*N,"product f03");
 ok(I>=f1+2*f0&&I<=4*f1-4*f0&&I>=f2+2*f3&&I<=4*f2-4*f3,"flag bounds");
 for(let v=0;v<N;v++)ok(facets.filter(f=>f.ids.includes(v)).length===4,"low degree negative control");
 const poles=N<=16?Array.from({length:N},(_,j)=>j):[0,Math.floor(N/2),N-1];
 for(let pole of poles){
   const north=[zero,zero,zero,one],w=vs(P[pole],north),ww=dot(w,w);
   const reflect=x=>cmp(ww,zero)===0?x:vs(x,scale(w,div(mul(R(2),dot(w,x)),ww)));
   vecEq(reflect(P[pole]),north,"rational pole reflection");
   const Q=P.map((q,i)=>{let v=reflect(q);if(i===pole)return null;let eta=sub(one,v[3]);ok(cmp(eta,zero)>0,"positive stereo denominator");return scale(v.slice(0,3),div(one,eta));});
   for(let F of caps)if(!F.ids.includes(pole)){
     const u=reflect(F.u),eta=sub(F.h,u[3]);ok(cmp(eta,zero)>0,"outside pole");
     const cen=scale(u.slice(0,3),div(one,eta)),r2=sub(dot(cen,cen),div(add(F.h,u[3]),eta));
     ok(cmp(r2,zero)>0,"nonempty true ball");
     for(let i=0;i<N;i++)if(i!==pole){const diff=vs(Q[i],cen),power=sub(dot(diff,diff),r2);ok(cmp(power,zero)===(F.ids.includes(i)?-1:1),"physical projected power");powers++;}
   }
 }
 if(N<=16){const E=facets.map(f=>f.ids.reduce((a,j)=>a|bit(j),0));let tau=N;for(let x=0;x<1<<N;x++){if(pop(x)<tau&&E.every(e=>e&x))tau=pop(x);hittingChecks++}ok(tau===Math.max(Math.ceil(m/2),Math.ceil(n/2)),"product all-facet exact net");}
 physicalBanks++;
}
console.log(JSON.stringify({scope:"270 exact weighted incidence moments, sparse-star graph coloring, true rational S3 facet to R3 ball controls",hypergraphs,masksChecked,starChecks,physicalBanks,powers,hittingChecks,assertions}));
