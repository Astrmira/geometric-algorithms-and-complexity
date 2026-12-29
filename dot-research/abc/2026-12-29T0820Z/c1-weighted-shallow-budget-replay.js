"use strict";
const fixtures=[{"seed":9,"points":[[28,4,-26],[-26,-6,15],[18,14,-13],[31,11,4],[-31,29,-20],[-25,-6,28],[-15,-9,19],[-27,-28,-22],[-18,-14,29],[-3,11,-13],[24,16,-6],[25,2,-19],[-4,-17,-9],[26,7,-29],[-2,-25,-29],[25,0,-4],[29,22,4],[-26,26,-26],[14,2,-13],[23,-1,-28],[-10,30,31],[-11,-1,-22],[-22,14,27],[-25,1,-18]]},{"seed":12,"points":[[4,-21,17],[-30,-13,-21],[15,-27,-2],[-3,25,-14],[-25,-10,19],[4,7,12],[12,18,4],[-2,-31,23],[-30,18,-14],[-12,-7,-15],[-10,-13,-21],[26,5,-16],[-15,-2,31],[18,29,-3],[31,-17,-5],[-29,1,-26],[-28,17,21],[-23,6,16],[1,-2,28],[18,-4,-17],[-6,-30,-2],[0,16,30],[-20,7,15],[8,16,-11]]}];
const abs=x=>x<0n?-x:x,dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0n),sub=(a,b)=>a.map((v,i)=>v-b[i]),cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],sg=x=>x<0n?-1:x>0n?1:0;
function circ(P,a,b,c,d){const p=P[a],u=sub(P[b],p),v=sub(P[c],p),w=sub(P[d],p),C=[cr(v,w),cr(w,u),cr(u,v)],D=dot(u,C[0]),e=[b,c,d].map(j=>dot(P[j],P[j])-dot(p,p));if(!D)throw "coplanar quadruple";
 let h=[0,1,2].map(j=>dot(e,C.map(v=>v[j])));return {D,h,p};}
function side(q,s){return sg(s.D)*sg((dot(q,q)-dot(s.p,s.p))*s.D-dot(sub(q,s.p),s.h));}
function compare(P,Q){let n=P.length,det=0,sides=0,zero=0;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++){
  let p=circ(P,a,b,c,d),q=circ(Q,a,b,c,d);det++;
  if(sg(p.D)!==sg(q.D))throw "affine sign changed";
  for(let j=0;j<n;j++)if(j!==a&&j!==b&&j!==c&&j!==d){let u=side(P[j],p),v=side(Q[j],q);if(!u||u!==v)throw "power sign changed";sides++;}
 }
 return {supports:det,offSupportSides:sides,allVertexOrthantsUnchanged:16*det};
}

const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
function traces(P){
 let n=P.length,rows=new Set();
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++){
  let s=circ(P,a,b,c,d),B=(1<<a)|(1<<b)|(1<<c)|(1<<d),I=0;
  for(let j=0;j<n;j++)if(!(B&(1<<j))){let x=side(P[j],s);if(!x)throw "unsupported boundary";if(x<0)I|=1<<j;}
  for(let j=B;;j=(j-1)&B){rows.add(I|j);if(!j)break;}
 }
 return [...rows].sort((a,b)=>a-b);
}
function weighted(T,w){
 const n=w.length,N=w.reduce((a,b)=>a+b,0),all=(1<<n)-1,W=new Int32Array(1<<n),h=new Int32Array(1<<n);
 for(let m=1;m<=all;m++){let b=m&-m,j=31-Math.clz32(b);W[m]=W[m^b]+w[j];}
 for(let t of T)h[t]=W[t];
 for(let b=1;b<=all;b*=2)for(let i=0;i<=all;i++)if(i&b){if(h[i]<h[i^b])h[i]=h[i^b];}
 let best=Array(N+1).fill(n+1),one=Array(N+1).fill(0);
 for(let m=0;m<=all;m++){let r=h[all^m]+1,v=pop(m);if(r<=N&&v<best[r]){best[r]=v;one[r]=m;}}
 for(let r=2;r<=N;r++)if(best[r]>best[r-1]){best[r]=best[r-1];one[r]=one[r-1];}
 return {best,one,W,h};
}

function dyadic(N){let D=[];for(let s=1;s<=N;s*=2)D.push(s);return D;}
function replay(){
 let out=[];
 for(let f of fixtures){
 const P=f.points.slice(0,12).map(v=>v.map(BigInt)),T=traces(P);
 for(let w of [Array(12).fill(8),Array.from({length:12},(_,i)=>1+7*i%13),Array.from({length:12},(_,i)=>2**(i%6)),Array.from({length:12},(_,i)=>i<5?1:1+(3*i)%9)]){
  let W=w.reduce((s,v)=>s+v,0),dy=dyadic(W),u=weighted(T,w),Ls=[];
  for(let L of [1,2,3,4,6,8,10,12]){
   let Tlo=T.filter(t=>pop(t)<=L),Thi=T.filter(t=>pop(t)>L),sh=weighted(Tlo,w),dp=weighted(Thi,w),N1=0,N2=0,NH=0,rows=[];
   for(let r of dy){
    const H=w.filter(v=>v*L>=r).length,a=sh.best[r],d=dp.best[r],full=u.best[r];
    if(a>H||full>d+a||full<d||full<a)throw "pointwise inequality";
    N1+=r*a;N2+=r*Math.max(0,full-d);NH+=r*H;
    // Literal check heavy label set hits all shallow weighted-heavy masks.
    let mark=w.reduce((s,v,i)=>v*L>=r?s|(1<<i):s,0);
    if(Tlo.some(t=>u.W[t]>=r&&!(t&mark)))throw "physical shallow trace missed";
    rows.push([r,full,a,d,H]);}
   if(N1>NH||N2>N1||NH>2*L*W)throw "cross-scale charge bound fails";
   // independently sum each weight's individual dyadic contribution
   let individual=w.reduce((tot,v)=>tot+dy.filter(r=>r<=L*v).reduce((s,r)=>s+r,0),0);
   if(individual!==NH)throw "incorrect mass exchange";
   Ls.push({L,shallowTraces:Tlo.length,deepTraces:Thi.length,normalizedNumerators:[N1,N2,NH],denominator:W,cap:2*L*W,rows});
  }
  out.push({seed:f.seed,w,W,physicalTraces:T.length,dyadicThresholds:dy,Ls});
 }
 }
 // Exact L=1 sharp-factor control: singleton traces on 12 distinct real sites
 // and all weights a dyadic power; the dyadic budget is exactly 2W-n.
 let sharp=[];
 for(let e of [1,4,8,16]){let w=Array.from({length:12},(_,i)=>2+0).map(v=>2**e),W=w.reduce((s,v)=>s+v,0),D=dyadic(W),c=D.reduce((s,r)=>s+r*w.filter(v=>v>=r).length,0);
 if(c!==2*W-w.length)throw "sharp singleton budget";sharp.push({e,W,sum:c,normalized:[c,W]});}
 return {controls:out,sharpSingleton:sharp,columns:['r','fullWeightedTau','shallowTau','deepTau','heavyLabelCount'],numeratorColumns:['shallow integrated','full minus deep integrated','weight-tail integrated']};
}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(replay(),null,2));
