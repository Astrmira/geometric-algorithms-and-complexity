// Exact finite-grid CE sanity control for smoothed parity objective.
// This finite product quadrature is NOT the Gaussian distribution; continuous theorem is analytical.
function assert(q,s){if(!q)throw Error(s)}
const grid=[-2,-1,0,1,2],wt=[1n,4n,6n,4n,1n],den=16n,eta2=1; // smoothing eta=1/2
function make(m,c,l,scale){const per=m/c,r=1+c+m,coef=[];
 // Scale vector coordinates by positive denominator scale; A=e0, B=e_group+1/scale*private.
 for(let i=0;i<m;i++)for(let j=0;j<l;j++)for(let t=0;t<3;t++){
  const a=Array(r).fill(0);if(t===0)a[0]=scale;else if(t===1){a[1+Math.floor(i/per)]=scale;a[1+c+i]=1;}else{a[0]=-scale;a[1+Math.floor(i/per)]=-scale;a[1+c+i]=-1;}coef.push(a);
 }
 const id=(i,j,t)=>3*(i*l+j)+t,N=3*m*l,rows=[];
 for(let i=0;i<m;i++)for(let j=0;j<l;j++)rows.push([id(i,j,0),id(i,j,1),id(i,j,2)],[id(i,j,0),id(i,(j+1)%l,1),id(i,j,2)],[id(j===l-1?(i+1)%m:i,(j+1)%l,0),id(i,j,1),id(i,j,2)]);
 const inc=Array.from({length:N},()=>[]);rows.forEach((row,k)=>row.forEach(v=>inc[v].push(k)));
 const comparisons=[];for(let i=0;i<m;i++){const v=id(i,0,0),prev=(i+m-1)%m;
  // Two distinct comparisons across incidence rows; exact other comparisons contribute zero.
  const partners=[id(i,0,1),id(i,0,2),id(prev,l-1,1),id(prev,l-1,2)];comparisons.push(partners,partners.slice());
 }
 const S=BigInt(scale),P=S**4n;
 function evaluate(g){
  // normalized projections numerator divide by scale, all norm in [1,2].
  const val=coef.map(a=>a.reduce((s,x,j)=>s+x*g[j],0));
  const sn=val.map(x=>BigInt(Math.min(scale,Math.max(-scale,2*x))));
  let U2P=0n,mis=0;for(const e of comparisons){let p=e.reduce((s,i)=>s*sn[i],1n);U2P+=P-p+e.reduce((s,i)=>s+(S-(sn[i]<0n?-sn[i]:sn[i]))*S**3n,0n);if(e.reduce((s,i)=>s*(val[i]<0?-1:1),1)<0)mis++;}
  assert(U2P>=BigInt(2*mis)*P,'majorant even with arbitrary zero sign');
  return {U2P,mis,val};
 }
 let tests=0;
 function ev(pref){if(pref.length===r){tests++;return evaluate(pref).U2P;}let sum=0n;for(let i=0;i<grid.length;i++)sum+=wt[i]*ev([...pref,grid[i]]);return sum}
 let prefix=[],initial=ev([]),previous=initial,prevDen=den**BigInt(r),trace=[];
 for(let j=0;j<r;j++){const a=grid.map(g=>({g,sum:ev([...prefix,g])}));a.sort((x,y)=>x.sum<y.sum?-1:x.sum>y.sum?1:x.g-y.g);let best=a[0],D=den**BigInt(r-j-1);assert(best.sum*prevDen<=previous*D,'CE nonincrease');prefix.push(best.g);previous=best.sum;prevDen=D;trace.push({chosen:best.g,expectation:best.sum+'/'+(D*2n*P)});}
 // Generic rational perturb with denominator q: add positive direction t^j / q and avoid zeros.
 let raw=evaluate(prefix),q=1,pv=raw.val.slice();if(pv.some(x=>x===0)){q=100000;let u=Array.from({length:r},(_,j)=>3**j);for(let t=1;t<=N+1;t++){let v=coef.map((a,i)=>q*raw.val[i]+t*a.reduce((s,x,j)=>s+x*u[j],0));if(v.every(x=>x!==0)){pv=v;break}}}
 assert(pv.every(x=>x!==0),'generic output');
 const owners=Array.from({length:N},()=>[]);for(let row of rows){let pos=row.filter(i=>pv[i]>0);assert(pos.length===1||pos.length===2,'row zero sum');let o=pos.length===1?pos[0]:row.find(i=>pv[i]<0);for(let i of row)owners[i].push(+(i===o))}
 let x=owners.map(a=>+(a.reduce((s,x)=>s+x,0)>=2)),W=x.reduce((s,v)=>s+v,0),mixed=owners.filter(a=>new Set(a).size>1).length;while(W>N/3){x[x.indexOf(1)]=0;W--}let hist=[0,0,0,0];for(let row of rows)hist[row.reduce((s,v)=>s+x[v],0)]++;let D=hist[0]+hist[2];assert(D<=2*mixed,'legal');
 const pairmismatch=owners.reduce((s,a)=>s+a.reduce((b,v,j)=>b+a.slice(j+1).filter(w=>w!==v).length,0),0);assert(D<=pairmismatch,'pair certificate');
 return {m,c,l,scale,N,r,tests,comparisonCount:comparisons.length,initialExpectation:initial+'/'+(den**BigInt(r)*2n*P),trace,rawZeroCount:raw.val.filter(x=>x===0).length,finalG:prefix,perturbDen:q,hist,W,D,mixed,pairmismatch};
}
return [make(2,1,2,4),make(4,2,2,8)];