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
 const m=5,n=15,D=1n<<130n,C=Array.from({length:m},(_,j)=>{let i=BigInt(j+1);return [i,i*i,i*i*i]});
 let state=77;function roll(){state=(Math.imul(state,1664525)+1013904223)>>>0;return (state>>>8)%2001-1000;}
 let P,trycount=0,T;
 for(;;){trycount++;P=C.flatMap(p=>Array.from({length:3},()=>p.map(x=>x*D+BigInt(roll()))));try{T=traces(P);break;}catch(e){if(trycount>=50)throw e;}}
 const CT=traces(C),old=new Set(CT),local=[],partialHist=Array(m+1).fill(0),blockMasks=C.map((_,i)=>7<<(3*i));
 for(let i=0;i<m;i++){let S=new Set(T.filter(t=>!(t&~blockMasks[i])).map(t=>t>>>(3*i)));if(S.size!==8)throw "local not isolated";local.push([...S]);}
 for(let t of T){let full=0,touched=0,q=0;
 for(let i=0;i<m;i++){let u=t&blockMasks[i];if(u){touched|=1<<i;if(u===blockMasks[i])full|=1<<i;else q++;}}
 if(q>4||!old.has(full)||!old.has(touched))throw "cross-block geometric bound";
 partialHist[q]++;
 }
 // Strict extent: max coordinate displacement <=1000/D < 1/(2^18*5^27)
 if(1000n*(1n<<18n)*5n**27n>=D)throw "macro support tolerance violated";
 const choices=[
 Array(n).fill(1),
 Array.from({length:n},(_,i)=>1+(7*i)%13),
 Array.from({length:n},(_,i)=>2**(Math.floor(i/3))),
 Array.from({length:n},(_,i)=>Math.floor(128/(i+1))),
 Array.from({length:n},(_,i)=>i<3?32:1)
 ];
 const controls=[];
 for(let w of choices){
  let W=w.reduce((s,v)=>s+v,0),u=weighted(T,w),parts=local.map((z,i)=>({w:w.slice(3*i,3*i+3),f:weighted(z,w.slice(3*i,3*i+3))})),mass=parts.map(p=>p.w.reduce((s,v)=>s+v,0)),ctr=weighted(CT,mass),checks=0,rows=[],sum=0,sumlo=0,sumup=0,localSums=parts.map(()=>0);
  function val(f,W,r){return r>W?{v:0,m:0}:{v:f.best[r],m:f.one[r]};}
  for(let r=1;r<=W;r*=2){
    let q=Math.ceil(r/2),s=Math.ceil(r/8),full=val(ctr,W,q),S=0;
    for(let i=0;i<m;i++)if(full.m&(1<<i))S|=1<<(3*i);
    let lo=0,up=full.v;
    for(let i=0;i<m;i++){
      let a=val(parts[i].f,mass[i],r),b=val(parts[i].f,mass[i],s);
      lo+=a.v;up+=b.v;S|=b.m<<(3*i);localSums[i]+=r*a.v;
    }
    let cost=pop(S),best=u.best[r],mark=u.one[r];
    if(pop(mark)!==best||T.some(t=>u.W[t]>=r&&!(t&mark)))throw "optimal witness invalid";
    for(let z=0;z<1<<n;z++)if(pop(z)===best-1){checks++;if(T.every(t=>u.W[t]<r||(t&z)))throw "smaller global net";}
    if(T.some(t=>u.W[t]>=r&&!(t&S))||lo>best||cost<best||cost>up)throw "constructed union fails";
    if(full.v*r>6*W)throw "center interval budget";
    sum+=r*best;sumlo+=r*lo;sumup+=r*up;
    rows.push({r,globalTau:best,lowerLocalSum:lo,constructedMarkCount:cost,upperLocalPlusCenter:up,centerCost:full.v});
  }
  const lim=6*rows.length*W+7*W+8*localSums.reduce((s,v)=>s+v,0);
  if(sumlo!==localSums.reduce((s,v)=>s+v,0)||sum<sumlo||sum>sumup||sumup>lim)throw "energy conservation";
  controls.push({weights:w,blockMasses:mass,W,dyadic:rows,exactGlobalSmallerCandidateChecks:checks,rawGlobalEnergy:sum,rawLocalEnergySum:sumlo,rawConstructiveUpperEnergy:sumup,uniformEnergyBound:lim});
 }
 return {macroCenters:C.map(c=>c.map(String)),microDenominator:D.toString(),pointsNumerators:P.map(p=>p.map(String)),tries:trycount,globalTraceCount:T.length,centerTraceCount:CT.length,partialCloudHistogram:partialHist,isolatedLocalTraces:local.map(x=>x.length),controls};
}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(replay(),null,2));
