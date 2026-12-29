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
const groups=[[[0,0,0],[1,2,1]],[[10,-3,4],[2,-1,3]],[[-5,8,2],[1,3,-2]],[[3,-10,-4],[-2,1,4]]];
function physical(P,ranges){
 let n=P.length,T=new Set,valid=0,deg=0,off=0;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++){
   let u=sub(P[b],P[a]),v=sub(P[c],P[a]),w=sub(P[d],P[a]);if(!dot(u,cr(v,w))){deg++;continue;}
   let s=circ(P,a,b,c,d),B=(1<<a)|(1<<b)|(1<<c)|(1<<d),I=0;valid++;
   for(let j=0;j<n;j++)if(!(B&(1<<j))){let g=side(P[j],s);if(!g)throw "5 cospherical";if(g<0)I|=1<<j;off++;}
   for(let x=B;;x=(x-1)&B){T.add(I|x);if(!x)break;}
 }
 for(let m of T)for(let [a,b] of ranges){let l=-1,r=-1;for(let j=a;j<b;j++)if(m&(1<<j)){if(l<0)l=j;r=j;}if(l>=0)for(let j=l;j<=r;j++)if(!(m&(1<<j)))throw "physical line trace noninterval";}
 return {T:[...T],valid,deg,off};
}
function menu(cap,ranges,n){
 let current=new Set([0]);
 for(let j=0;j<cap.length;j++){
  let [a,b]=ranges[j],blocks=[[a,b]];
  for(let i=0;i<a;i+=cap[j])blocks.push([i,Math.min(a,i+cap[j])]);
  for(let i=b;i<n;i+=cap[j])blocks.push([i,Math.min(n,i+cap[j])]);
  let masks=new Set([0]);
  for(let [l,r] of blocks)for(let p=l;p<r;p++){let m=0;for(let q=p;q<r;q++){m|=1<<q;masks.add(m);}}
  let options=new Set(masks);for(let m of masks)for(let u=0;u<n;u++)options.add(m|1<<u);
  let next=new Set;for(let old of current)for(let m of options)next.add(old|m);current=next;
 }
 return current;
}
function profile(T,w,D){
 let n=w.length,all=(1<<n)-1,W=w.reduce((s,v)=>s+v,0),wt=new Int32Array(1<<n),h=new Int32Array(1<<n);
 for(let m=1;m<=all;m++){let b=m&-m;wt[m]=wt[m^b]+w[31-Math.clz32(b)];}
 for(let m of T)h[m]=wt[m];
 for(let b=1;b<=all;b*=2)for(let m=0;m<=all;m++)if(m&b)h[m]=Math.max(h[m],h[m^b]);
 let arr=[];
 for(let r of D){let best=n+1,z=0;for(let m=0;m<=all;m++)if(h[all^m]<r&&pop(m)<best){best=pop(m);z=m;}
 if(T.some(t=>wt[t]>=r&&!(t&z)))throw "optimum witness";
 arr.push(best);}
 return {wt,h,arr,W};
}
function replay(){
 let controls=[];
 for(let cap of [[3,3,3,3],[2,3,4,3]]){
  let P=[],ranges=[];for(let j=0;j<4;j++){let a=P.length;for(let q=0;q<cap[j];q++)P.push(groups[j][0].map((v,k)=>BigInt(v+q*groups[j][1][k])));ranges.push([a,P.length]);}
  let n=P.length,F=physical(P,ranges),G=menu(cap,ranges,n);
  if(F.T.some(t=>!G.has(t)))throw "actual trace not in menu";
  let configs=[];
  for(let w of [Array(n).fill(1),Array.from({length:n},(_,i)=>1+(7*i)%13),Array.from({length:n},(_,i)=>2**i),Array.from({length:n},(_,i)=>Math.floor(2**20/(i+1)))]){
   let W=w.reduce((s,v)=>s+v,0),D=[];for(let r=1;r<=W;r*=2)D.push(r);
   let a=profile(F.T,w,D),b=profile([...G],w,D),sizeChecks=0,menus=Array.from(G),Ks=[];
   for(let I=0;I<D.length;I++){
    let c=a.arr[I];for(let m=0;m<1<<n;m++)if(pop(m)===c-1){sizeChecks++;if(F.T.every(t=>a.wt[t]<D[I]||(t&m)))throw "missed smaller physical net";}
   }
   for(let K of [2,3,4,5,8,16]){
    let h=cap.filter(m=>m>=K).length,rows=[],integrated=0,heavy=0;
    for(let j=0;j<D.length;j++){
     let r=D[j],H=0,M=0,run=0;for(let i=0;i<n;i++){if(w[i]*4*cap.length*(K+1)>=r)H|=1<<i;if(h){run+=w[i];if(2*h*run>=r){M|=1<<i;run=0;}}}
     let S=H|M,cc=pop(S);
     if(F.T.some(t=>a.wt[t]>=r&&!(t&S))||menus.some(t=>a.wt[t]>=r&&!(t&S)))throw "constructed common-order net failed";
     if(pop(M)*r>2*h*W||cc>pop(H)+pop(M)||cc<a.arr[j]||cc<b.arr[j])throw "cost budget failed";
     integrated+=r*cc;heavy+=r*pop(H);
     rows.push([r,a.arr[j],b.arr[j],cc,pop(H),pop(M)]);
    }
    if(heavy>8*cap.length*(K+1)*W||integrated>8*cap.length*(K+1)*W+2*h*W*D.length)throw "integrated budget failed";
    Ks.push({K,h,rows,integratedNumerator:integrated,heavyNumerator:heavy,denominator:W});
   }
   configs.push({w,W,dyadic:D,smallerPhysicalCandidateChecks:sizeChecks,Ks});
  }
  controls.push({capacities:cap,product:cap.reduce((a,b)=>a*b,1),points:P.map(p=>p.map(Number)),physicalTraceCount:F.T.length,abstractMenuTraceCount:G.size,validQuadruples:F.valid,degenerateQuadruples:F.deg,offSupportSigns:F.off,configs});
 }
 return {controls,columns:['r','exactPhysicalTau','exactMenuTau','chosenMarks','heavyMarks','intervalMarks']};
}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(replay(),null,2));
