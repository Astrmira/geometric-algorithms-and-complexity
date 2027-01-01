// Packet 267 exact local reflection physical lift mixtures.
let assertions=0, banks=0, supportSigns=0, pairChecks=0, profileCases=0, exactDeletionChecks=0, weightedChecks=0;
function ok(x,m){assertions++;if(!x)throw Error(m)}
const abs=x=>x<0n?-x:x;
function gcd(x,y){x=abs(x);y=abs(y);while(y){let t=x%y;x=y;y=t}return x||1n}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>R(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a);
const cmp=(a,b)=>{let z=a[0]*b[1]-b[0]*a[1];return z<0n?-1:z===0n?0:1};
const sum=X=>X.reduce(add,R(0));
const mix=(a,b,t)=>a.map((x,i)=>add(mul(sub(R(1),t),x),mul(t,b[i])));


const z=R(0),one=R(1),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),vscale=(a,t)=>a.map(x=>mul(x,t));
const qb=t=>t>=5?(t-3)*(t-4):0,bit=i=>1n<<BigInt(i);
function pop(x){let r=0;while(x){x&=x-1n;r++}return r;}
function circle(n,r){
 let P=[[one,z]];
 for(let i=1;i<=n-4;i++){let t=R(i,n-3),d=add(one,sq(t));P.push([div(sub(one,sq(t)),d),div(mul(R(2),t),d)])}
 P.push([z,one],[R(-1),z],[z,R(-1)]);
 ok(P.length===n,"cyclic circle size");
 return P.map(p=>vscale(p,r));
}
function edges(P){return P.map((a,i)=>{const b=P[(i+1)%P.length];let u=[sub(b[1],a[1]),sub(a[0],b[0])];return [u,dot(u,a)]});}
function prodBank(m,n){
 let A=circle(m,R(3,5)),B=circle(n,R(4,5)),P=A.flatMap(x=>B.map(y=>[...x,...y]));
 let F=[...edges(A).map(([u,h],i)=>({u:[...u,z,z],h,ids:P.map((_,j)=>j).filter(j=>Math.floor(j/n)===i||Math.floor(j/n)===(i+1)%m)})),...edges(B).map(([u,h],i)=>({u:[z,z,...u],h,ids:P.map((_,j)=>j).filter(j=>j%n===i||j%n===(i+1)%n)}))];
 return {P,F};
}
function prism3(n){
 const A=circle(n,R(3,5)),s=R(4,5),G=A.flatMap(p=>[[...p,s],[...p,neg(s)]]);
 const F=[{u:[z,z,one],h:s,ids:G.map((_,j)=>j).filter(j=>j%2===0)},{u:[z,z,R(-1)],h:s,ids:G.map((_,j)=>j).filter(j=>j%2===1)},...edges(A).map(([u,h],i)=>({u:[...u,z],h,ids:G.map((_,j)=>j).filter(j=>Math.floor(j/2)===i||Math.floor(j/2)===(i+1)%n)}))];
 return {G,F};
}
function bipyrBank(n){
 const {G,F:F0}=prism3(n),P=[...G.map(p=>[...p,z]),[z,z,z,one],[z,z,z,R(-1)]];
 const F=F0.flatMap(F=>[1,-1].map((sgn,i)=>({u:[...F.u,mul(R(sgn),F.h)],h:F.h,ids:[...F.ids,G.length+i]})));
 return {P,F};
}
function prismBank(n){
 const {G,F:F0}=prism3(n),s=R(4,5),r=R(3,5),P=G.flatMap(p=>[[...vscale(p,r),s],[...vscale(p,r),neg(s)]]);
 const F=[{u:[z,z,z,one],h:s,ids:P.map((_,i)=>i).filter(i=>i%2===0)},{u:[z,z,z,R(-1)],h:s,ids:P.map((_,i)=>i).filter(i=>i%2===1)},...F0.map(F=>({u:[...F.u,z],h:mul(r,F.h),ids:F.ids.flatMap(i=>[2*i,2*i+1])}))];
 return {P,F};
}
let seed=5720173;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
function check({P,F},large=false){
 const N=P.length,fm=F.map(F=>F.ids.reduce((a,i)=>a|bit(i),0n)),full=(1n<<BigInt(N))-1n,
 inc=P.map((_,i)=>fm.reduce((a,f,j)=>a|((f&bit(i))?bit(j):0n),0n));
 P.forEach(p=>ok(cmp(dot(p,p),one)===0,"actual unit S3"));
 F.forEach((f,j)=>P.forEach((p,i)=>{ok(cmp(dot(f.u,p),f.h)===((fm[j]&bit(i))?0:-1),"actual support sign");supportSigns++}));
 const missing=P.map(()=>0n),cache=new Map();let M=0;
 for(let a=0;a<N;a++)for(let b=0;b<a;b++){
   const c=inc[a]&inc[b];let meet=cache.get(c);
   if(meet===undefined){meet=full;fm.forEach((f,i)=>{if(c&bit(i))meet&=f});cache.set(c,meet)}
   if(meet!==(bit(a)|bit(b))){missing[a]|=bit(b);missing[b]|=bit(a);M++;ok(pop(c)<=2,"nonedge old facet multiplicity");}
   pairChecks++;
 }
 const I=F.reduce((a,b)=>a+b.ids.length,0),D=2*N*(N-3)-I;ok(D>=4*M,"global incidence deficit");
 const dual=F.map(()=>0n);
 for(let a=0;a<F.length;a++)for(let b=0;b<a;b++)if(pop(fm[a]&fm[b])<=2){dual[a]|=bit(b);dual[b]|=bit(a);}
 function nonedges(U){let q=0;for(let i=0;i<N;i++)if(U&bit(i))q+=pop(missing[i]&U);return q/2;}
 function dualMiss(A){let q=0;for(let i=0;i<F.length;i++)if(A&bit(i))q+=pop(dual[i]&A);return q/2;}
 function examine(U,A){
  const ids=F.map((_,j)=>j).filter(j=>A&bit(j)),sizes=ids.map(j=>pop(fm[j]&U));
  ok(sizes.reduce((s,t)=>s+qb(t),0)<=4*nonedges(U),"local primal rich budget");
  const dsel=P.map((_,v)=>(U&bit(v))?pop(inc[v]&A):0);
  ok(dsel.reduce((s,t)=>s+qb(t),0)<=4*dualMiss(A),"local dual rich budget");
  const active=ids.filter((j,i)=>sizes[i]>=5);
  if(active.length&&U!==0n){
   const k=Math.min(...active.map(j=>pop(fm[j]&U))),nn=pop(U),
      prob=active.map(j=>R(1n,2n**BigInt(pop(fm[j]&U)))),
      d=P.map((_,v)=>sum(active.map((j,i)=>((fm[j]&U&bit(v))?prob[i]:z)))),
      T=sum(d),db=div(T,R(nn)),mx=d.reduce((a,b)=>cmp(a,b)>=0?a:b,z);
   ok(cmp(mul(R(2n**BigInt(k)),mul(R(qb(k),k),T)),R(4*nonedges(U)))<=0,"tilted pair budget");
   if(k>=48){
    const C=div(mx,db),gg=P.map(()=>z);
    for(let [i,j] of active.entries()){
     const W=fm[j]&U,t=pop(W);let bad=0;
     for(let v of F[j].ids)if(W&bit(v)){
      const miss=pop(missing[v]&W),deg=t-1-miss;
      if(2*deg<=t)gg[v]=add(gg[v],prob[i]);else bad++;
     }
     ok(bad<=12,"planar good role count");
    }
    ok(cmp(sum(gg),mul(R(3,4),T))>=0,"weighted good mass");
    let high=0;
    for(let v=0;v<N;v++)if((U&bit(v))&&cmp(gg[v],div(db,R(2)))>=0){
     high++;let bound=mul(mul(R(2n**BigInt(k-2)),sub(R(k,2),one)),db);
     ok(cmp(R(pop(missing[v]&U)),bound)>=0,"spread tilted inverse");
    }
    ok(cmp(R(high),div(R(nn),mul(R(4),C)))>=0,"many high good degree vertices");weightedChecks+=high;
   }
  }
  if(N<=16&&!large){
   const E=ids.map(j=>fm[j]&U),uids=P.map((_,i)=>i).filter(i=>U&bit(i)),n0=uids.length,lim=1<<n0;
   const subset=[];for(let x=0;x<lim;x++){let S=0n;for(let i=0;i<n0;i++)if(x&(1<<i))S|=bit(uids[i]);subset.push(S)}
   for(let k=5;k<=Math.max(5,...sizes);k++){
    const H=E.filter(e=>pop(e)>=k);
    let tau=n0;if(!H.length)tau=0;else for(let S of subset)if(pop(S)<tau&&H.every(e=>e&S))tau=pop(S);
    for(let S of subset){
     ok(tau<=pop(S)+Math.floor(4*nonedges(U&~S)/qb(k)),"exact robust deletion bound");exactDeletionChecks++;
    }
   }
  }
  profileCases++;
 }
 const af=(1n<<BigInt(F.length))-1n;
 examine(full,af);
 if(!large)for(let rep=0;rep<8;rep++){
  let U=0n,A=0n;for(let i=0;i<N;i++)if((rand()>>>16)%3)U|=bit(i);for(let j=0;j<F.length;j++)if((rand()>>>16)%3)A|=bit(j);examine(U,A);
 }
 banks++;
}
for(let m=4;m<=7;m++)for(let n=4;n<=7;n++)check(prodBank(m,n));
for(let n=4;n<=8;n++){check(bipyrBank(n));check(prismBank(n))}
check(prodBank(25,25),true);
console.log(JSON.stringify({scope:"271 actual inscribed supports; primal/dual nonedge budgets, deletion and tilted spread",banks,supportSigns,pairChecks,profileCases,exactDeletionChecks,weightedChecks,assertions}));
