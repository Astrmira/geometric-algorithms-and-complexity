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
function replay(){
 const e=[1n,128n,16384n],eps=1n<<120n,records=[];
 for(let f of fixtures){
  let P=f.points.slice(0,12).map(v=>v.map(BigInt)),T=traces(P);
  for(let w of [Array.from({length:12},()=>8),Array.from({length:12},(_,i)=>1+(7*i)%13),Array.from({length:12},(_,i)=>2**(i%6)),Array.from({length:12},(_,i)=>i<5?1:1+(3*i)%9)]){
   let N=w.reduce((a,b)=>a+b,0),M=Math.max(...w),table=weighted(T,w),out=[],checks=0,exactUpperChecks=0;
   // Independent direct tests for every claimed minimum weighted net.
   for(let r=1;r<=N;r++){
    let g=table.one[r],cost=pop(g);
    if(cost!==table.best[r]||T.some(t=>table.W[t]>=r&&!(t&g)))throw "invalid optimum witness";
    for(let m=0;m<1<<w.length;m++)if(pop(m)===cost-1){checks++;if(T.every(t=>table.W[t]<r||(t&m)))throw "smaller weighted net";}
    let lower=Math.max(table.best[r],w.reduce((s,v)=>s+Math.floor(v/r),0)),b=Math.ceil(r/8),localCost=w.reduce((s,v)=>s+Math.floor(v/b),0),guard=table.one[Math.ceil(r/2)],upper=table.best[Math.ceil(r/2)]+localCost;
    // Check the full-cloud weighted certificate on every old trace.
    // The partial-cloud count and local interval budget are analytical.
    for(let f0 of T)if(!(f0&guard)&&table.W[f0]>=Math.ceil(r/2))throw "coarse full-cloud net failed";
    if(4*(b-1)>=r/2||upper<lower)throw "budget inequality failed";
    let stronger=null;if(M>=2&&r>=M-1&&r-M+2<=N)stronger=2*table.best[r-M+2];
    if(stronger!==null&&stronger<lower)throw "parallel endpoint bound contradictory";
    out.push({r,R:N/r,weightedTau:table.best[r],localFloor:w.reduce((s,v)=>s+Math.floor(v/r),0),lower,upper,endpointUpper:stronger});
   }
   // Exact physical trace check on independently chosen representatives
   // from actual weighted segments, using common denominator eps * lcm(w_i-1).
   const gcd=(a,b)=>{while(b){let c=a%b;a=b;b=c;}return a;};
   let L=w.reduce((a,b)=>b===1?a:a/gcd(a,BigInt(b-1))*BigInt(b-1),1n),D=eps*L;
   let Q=P.map((p,i)=>Array.from({length:w[i]},(_,j)=>p.map((v,k)=>v*D+(w[i]===1?0n:(2n*BigInt(j)-BigInt(w[i]-1))*(L/BigInt(w[i]-1))*e[k]))));
   let chosen=Q.map((q,i)=>q[(3*i+5)%q.length]),signs=compare(P,chosen);
   records.push({seed:f.seed,N,w,traceCount:T.length,exactWeightedSmallerCandidateChecks:checks,representativeSigns:signs,rowColumns:['r','R','weightedTau','localFloor','lower','upper','endpointUpper'],rows:out.map(t=>[t.r,t.R,t.weightedTau,t.localFloor,t.lower,t.upper,t.endpointUpper])});
  }
 }
 return records;
}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(replay(),null,2));
