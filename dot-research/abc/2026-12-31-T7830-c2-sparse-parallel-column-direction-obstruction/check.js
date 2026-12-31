'use strict';
// Exact physical dyadic-ball table with independent line-direction shear per column.
// The tiny rational shear preserves every strict membership, not an asserted short-bit upper.
const B=BigInt,A=(x,m)=>{if(!x)throw Error(m);},ab=x=>x<0n?-x:x,sg=x=>x<0n?-1:x>0n?1:0,max=x=>x.reduce((a,b)=>a>b?a:b),sq=x=>x*x;
function isqrt(n){if(n<2n)return n;let x=1n<<B((n.toString(2).length+1)>>1);while(true){let y=(x+n/x)>>1n;if(y>=x)return x;x=y;}}
function read(s,b){let a=0n;for(let bit of s.toString(2))a=b*a+B(bit);return a;}
function power(p,c,r2){return r2-p.reduce((a,x,h)=>a+sq(x-c[h]),0n);}
let stats={depths:0,points:0,queryBalls:0,nonparallelDirectionClasses:0,strictOriginalComparisons:0,strictShearedComparisons:0,selectedSparseColumnChecks:0,prefixRankChecks:0,collinearChecks:0,convexColumnCrossChecks:0,maxShearBits:0};
for(let d=2;d<=5;d++){let n=1<<d,DD=4n**B(d),base=4096n*DD*DD,R=base**B(d),L=4096n*DD*DD*R,cols=[],pts=[],xs=Array.from({length:n},(_,s)=>read(s,base)),ts=xs.map((_,t)=>DD+read(t,4n)),slope=t=>1+(t%Math.max(2,Math.floor(n/4))),W=0n;
 for(let i=0;i<=d;i++){let w=1<<i,h=1<<(d-i),U=base**B(i),V=4n**B(d-i);
 for(let u=0;u<n;u+=w)for(let v=0;v<n;v+=h){
 let t=ts[v],M=isqrt((4n*t*t-V*V)*(128n*DD)**2n),p=[L*xs[u]+R*U*M,16n*U*U*t,16n*U*U];
 pts.push({i,u,v,w,h,p});W=max([W,...p.map(ab)]);}}
 for(let t=0;t<n;t++){let C=[];for(let j=0;j<n;j++){let c=[L*xs[j],L*R*ts[t],-L*R*ts[t]*ts[t]/2n];let r2=sq(c[1])+sq(c[2]);C.push({c,r2,s:j,t});W=max([W,...c.map(ab)]);}cols.push(C);}
 let K=16n*sq(1n+W)*sq(1n+B(Math.max(...Array.from({length:n},(_,t)=>slope(t)))));
 stats.maxShearBits=Math.max(stats.maxShearBits,K.toString(2).length);stats.depths++;stats.points+=pts.length;stats.queryBalls+=n*n;stats.nonparallelDirectionClasses+=new Set(Array.from({length:n},(_,t)=>slope(t))).size;
 for(let C of cols){let t=C[0].t,a=C[0].c,s0=slope(t);for(let row of C){let c2=row.c.map(x=>K*x);c2[1]+=B(s0)*row.c[0];row.sheared=c2;
  A(K*(c2[1]-K*a[1])===B(s0)*(c2[0]-K*a[0])&&c2[2]===K*a[2],'column exact common line despite different directions');stats.collinearChecks++;}}
 for(let pt of pts){let p2=pt.p.map(x=>K*x);for(let C of cols)for(let row of C){let yes=pt.u<=row.s&&row.s<pt.u+pt.w&&pt.v<=row.t&&row.t<pt.v+pt.h,f=power(pt.p,row.c,row.r2),g=power(p2,row.sheared,row.r2*K*K);
 A(f!==0n&&(f>0n)===yes,'actual original Euclidean ball table');A(g!==0n&&(g>0n)===yes,'actual sheared Euclidean ball table');A(ab(g-K*K*f)<K*K/2n,'uniform strict physical shear budget');
 stats.strictOriginalComparisons++;stats.strictShearedComparisons++;}}
 for(let a of new Set(Array.from({length:n},(_,t)=>slope(t)))){let sel=Array.from({length:n},(_,t)=>t).filter(t=>slope(t)===a),T=sel.map(t=>{let c=cols[t][0].sheared;return [K*c[1]-B(a)*c[0],c[2]];});
 for(let j=0;j+2<T.length;j++){let [p,q,r]=T.slice(j,j+3),det=(q[0]-p[0])*(r[1]-q[1])-(q[1]-p[1])*(r[0]-q[0]);A(det<0n,'strict convex projection within common direction class');stats.convexColumnCrossChecks++;}
 for(let t of sel)for(let pt of pts){let C=cols[t][pt.u],g=power(pt.p.map(x=>K*x),C.sheared,K*K*C.r2),yes=pt.v<=t&&t<pt.v+pt.h;
 A((g>0n)===yes,'retained vertical block membership even after dropping other directions');stats.selectedSparseColumnChecks++;}
 for(let i=0;i<=d;i++){let h=1<<(d-i),posByPrefix=new Map;for(let v=0;v<sel.length;v++){let x=Math.floor(sel[v]/h),cur=posByPrefix.get(x)||[];cur.push(v);posByPrefix.set(x,cur);}
 for(let v of posByPrefix.values()){A(v[v.length-1]-v[0]+1===v.length,'retained prefix remains convex boundary interval');stats.prefixRankChecks++;}}
 }
}
// Independently test the compressed counting contradiction at finite integer parameters.
// No astronomically large geometry or point stock is allocated here.
let count={depths:0,layerPairs:0,sparseMarkerBudgets:0,exceptionCeilBudgets:0,minStrictGapBits:1e9};
const qpow=e=>16n**B(e);
for(let m=256;m<=768;m+=32){let eps=m/32,ell=m/4,b=B(m*m),M=qpow(3*m-eps),bad0=1000n*(b+1n)*qpow(2*m),J0=qpow(m-eps)/2n,bad1=1000n*(b+1n)*qpow(m-ell),J1=qpow(m-ell-eps)/4n;
 A(2n*bad0<M&&2n*bad1<J0,'marker-free dense prefix capacity budgets');count.sparseMarkerBudgets+=2;
 let Bbad=qpow(m/16),est=1000n*(b+1n)*2n**B(Math.ceil(m/16));A(est<=Bbad,'exponential bad-column count swallowed');count.exceptionCeilBudgets++;
 for(let i=m/2;i<=5*m/8;i++)for(let j=3*m/4;j<=7*m/8;j++){
  let lo=J1/qpow(m-j),hi=2n*qpow(i-ell)+Bbad*qpow(j-i)+Bbad;A(lo>hi,'descendant capacity contradiction');count.layerPairs++;
  count.minStrictGapBits=Math.min(count.minStrictGapBits,lo.toString(2).length-hi.toString(2).length);}
 count.depths++;
}
console.log(JSON.stringify({complete:true,physical:stats,compressedCounting:count},null,2));