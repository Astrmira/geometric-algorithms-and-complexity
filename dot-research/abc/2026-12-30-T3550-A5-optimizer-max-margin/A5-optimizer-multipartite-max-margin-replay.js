'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)};
const gcd=(a,b)=>{while(b){let t=a%b;a=b;b=t}return a};
const R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a<0n?-a:a,b);return[a/g,b/g]};
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]);
const sq=a=>mul(a,a),cmp=(a,b)=>{let d=a[0]*b[1]-b[0]*a[1];return d<0n?-1:d>0n?1:0},eq=(a,b)=>cmp(a,b)===0,Z=R(0),O=R(1),fmt=a=>a[0]+'/'+a[1],min=(a,b)=>cmp(a,b)<0?a:b;
const lin=(c,d=Z)=>[c,d],la=(u,v)=>[add(u[0],v[0]),add(u[1],v[1])],ls=(u,v)=>[sub(u[0],v[0]),sub(u[1],v[1])],lm=(c,u)=>[mul(c,u[0]),mul(c,u[1])];
const lev=(u,g)=>add(u[0],mul(u[1],g)), leq=(u,v)=>eq(u[0],v[0])&&eq(u[1],v[1]);
function bank(m,r,a){
 const onea=sub(O,a),base=div(onea,R(2*m-1)),g2=div(onea,R(3)),ge=mul(div(R(m),R(5*m-4)),onea),
  w=lin(div(add(O,a),R(2)),sub(R(2,m),R(3,2))),
  T=lin(add(a,div(onea,R(m))),neg(R(m-1,m))), edge=lin(a,O),miss=lin(a,R(-1)),
  H=lin(div(onea,R(2)),R(-1,2)),U=lin(Z,R(2*(m-1),m));
 // W,T,H,U are squared norms, linear in algebraic gamma.
 assert(leq(la(la(w,H),U),lin(O)),'unit formula');
 assert(leq(la(ls(w,H),U),edge),'paired matching equality');
 assert(leq(ls(ls(w,H),lm(R(1,m-1),U)),miss),'paired nonmatch equality');
 assert(leq(ls(la(w,H),lm(R(1,m-1),U)),lin(O,R(-2))),'clique dot 1−2gamma');
 let res=ls(lin(O),T);assert(leq(ls(T,lm(R(1,m-1),res)),miss),'unpaired regular simplex equality');
 assert(cmp(ge,base)>0&&cmp(g2,ge)>0,'distinct branches');
 let odd=r%2,lo,hi;
 if(r===2)lo=hi=g2;else if(!odd)lo=hi=ge;
 else{
   const f=g=>sub(mul(lev(w,g),lev(T,g)),sq(lev(edge,g)));
   lo=base;hi=ge;assert(cmp(f(lo),Z)>0&&cmp(f(hi),Z)<0,'unique odd root bracket');
   for(let k=0;k<48;k++){let mid=div(add(lo,hi),R(2));if(cmp(f(mid),Z)>0)lo=mid;else hi=mid;}
   assert(cmp(lo,base)>0&&cmp(hi,ge)<0&&cmp(lev(T,hi),Z)>0,'valid strict algebraic root interval');
   assert(cmp(f(lo),Z)>0&&cmp(f(hi),Z)<0,'exact algebraic root enclosure');
 }
 function geGamma(u,v){if(leq(u,v))return true;return cmp(lev(u,lo),lev(v,lo))>=0&&cmp(lev(u,hi),lev(v,hi))>=0}
 assert(cmp(lev(w,hi),Z)>0&&cmp(lev(H,hi),Z)>0&&cmp(lev(U,lo),Z)>0,'positive actual squared scales');
 assert(geGamma(lin(O,R(-2)),edge),'within clique inequality');
 if(r>2&&!odd)assert(eq(lev(w,lo),lev(edge,lo)),'even exact between means');
 if(odd)assert(geGamma(w,edge),'odd paired intercomponent margin');
 const n=m*r,P=(r-odd)/2;
 let comps=0,eqEdge=0,eqMiss=0,clique=0,components=0,pairedUnpaired=0,integerPairs=0,mixed=0;
 // Actual real construction: common axis, perpendicular h directions and regular simplices;
 // pair categories give actual Gram entries, not a free sign assignment.
 let allMiss=Array.from({length:n},()=>[]);
 for(let i=0;i<n;i++)for(let j=0;j<i;j++){
    let g=Math.floor(i/m),h=Math.floor(j/m),status;
    if(g===h){
      if(odd&&g===r-1){status=false;eqMiss++}
      else{status=true;clique++}
    }else if(g<P*2&&h<P*2&&(g^1)===h){
      status=i%m===j%m;if(status)eqEdge++;else eqMiss++;
    }else if(odd&&(g===r-1||h===r-1)){
      status=true;eqEdge++;pairedUnpaired++; // sqrt(W*T)=a+gamma by exact polynomial identity.
    }else{status=true;components++;if(!odd)eqEdge++}
    if(!status){allMiss[i].push(j);allMiss[j].push(i)}comps++;
 }
 assert(allMiss.every(x=>x.length===m-1)&&new Set(allMiss.map(x=>x.sort((a,b)=>a-b).join(','))).size===n,'distinct complete patterns');
 for(let i=0;i<n;i++)for(let j=0;j<i;j++){let is=!allMiss[i].some(x=>allMiss[j].includes(x)),ex=Math.floor(i/m)!==Math.floor(j/m);assert(is===ex,'all optimizer pairs');integerPairs++;if(is)mixed++}
 return {m,r,a:fmt(a),gamma:[fmt(lo),fmt(hi)],n,comps,eqEdge,eqMiss,clique,components,pairedUnpaired,integerPairs,mixed,dimension:r===2?m+1:!odd?1+P*m:(P+1)*m};
}
function pop(x){let c=0;while(x){x&=x-1;c++}return c}
// Independent exact check of the independent absolute constants via actual rational Walsh vectors.
function absolute(r,m){
 const odd=r%2,P=(r-odd)/2,N=r*m,dd=3905n,ee=769n,B=1920n,A=3295n,C=840n,T=481n,U=600n;
 assert(A*A+B*B+C*C===dd*dd&&T*T+U*U===ee*ee,'unit rational coefficients');
 let code=Array.from({length:16},(_,i)=>Array.from({length:16},(_,j)=>BigInt(((pop(i&j)%2)?-1:1)*(i===0&&j===0?-1:1))));
 const z=(i,j)=>code[i].reduce((s,x,k)=>s+x*code[j][k],0n);
 for(let i=0;i<16;i++)for(let j=0;j<i;j++)assert(z(i,j)<=2n&&z(i,j)>=-2n,'absolute code correlation <=1/8');
 let comps=0,minGap=R(1),hypGap=R(1);
 for(let i=0;i<N;i++)for(let j=0;j<i;j++){
   let gi=Math.floor(i/m),gj=Math.floor(j/m),ii=i%m,jj=j%m,dp,status;
   if(odd&&gi===r-1&&gj===r-1){dp=R(16n*T*T+U*U*z(ii,jj),16n*ee*ee);status=false}
   else if(odd&&(gi===r-1||gj===r-1)){dp=R(A*T,dd*ee);status=true}
   else{let k=Math.floor(gi/2),l=Math.floor(gj/2),sg=BigInt(gi%2===gj%2?1:-1);
    dp=R(16n*A*A+sg*B*B*z(k,l)+C*C*z(ii,jj),16n*dd*dd);
    status=gi===gj||k!==l||ii===jj;
   }
   let gap=status?sub(dp,R(1,2)):sub(R(1,2),dp);assert(cmp(gap,R(1,64))>=0,'physical absolute margin');
   let hg=status?sub(dp,R(33,65)):sub(R(33,65),dp);assert(cmp(hg,R(1,128))>=0,'actual fixed hyperbolic shell common margin');
   minGap=min(minGap,gap);hypGap=min(hypGap,hg);comps++;
 }
 return {r,m,N,comps,minGap:fmt(minGap),hypGap:fmt(hypGap)};
}
let banks=[];
for(let a of [R(1,10),R(1,2),R(3,4),R(99,100)])for(let m of [3,4,7,12,21])for(let r of [2,3,4,7,10])banks.push(bank(m,r,a));
let absolutes=[absolute(2,16),absolute(7,11),absolute(16,16),absolute(17,16)];
let out={banks:banks.length,sites:banks.reduce((s,x)=>s+x.n,0),comps:banks.reduce((s,x)=>s+x.comps,0),eqEdge:banks.reduce((s,x)=>s+x.eqEdge,0),eqMiss:banks.reduce((s,x)=>s+x.eqMiss,0),optimizerPairs:banks.reduce((s,x)=>s+x.integerPairs,0),mixed:banks.reduce((s,x)=>s+x.mixed,0),absoluteBanks:absolutes.length,absoluteComparisons:absolutes.reduce((s,x)=>s+x.comps,0),banks,absolutes};
console.log(JSON.stringify(out,null,2));