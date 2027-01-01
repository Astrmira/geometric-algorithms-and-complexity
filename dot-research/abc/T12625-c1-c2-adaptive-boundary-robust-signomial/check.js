"use strict";
let out={adaptiveBanks:0,mixedCells:0,safeLeaves:0,discardedFinalMixed:0,planeBoundaryCounts:0,robustGridLabels:0,safeGridLabels:0,gridLabelChecks:0,parabolaGridChecks:0,parabolaCells:0,surfaceGridChecks:0,surfaceCells:0};
let seed=531727;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
for(let d of [2,3])for(let L=4;L<=9;L++){
 const U=1<<L,gammaNum=2*d,gammaDen=U;
 for(let bank=0;bank<8;bank++){
  // signomial normalized winner constant: f/T=1-sum y_j; term signs
  // are fixed, ratio domain is [0,1]^d. Small integer positive/negative
  // sign weights are encoded by repeated fixed terms in this control.
  let signs=Array.from({length:d},()=>-1);if(bank>=4)signs[0]=1;
  let constSign=bank%2?-1:1;
  function range(a,h){
   let lo=constSign*U,hi=lo;
   for(let j=0;j<d;j++){if(signs[j]>0){lo+=a[j];hi+=a[j]+h;}else{lo-=a[j]+h;hi-=a[j];}}
   return [lo,hi];
  }
  let leaves=[],mixed=Array(L+1).fill(0),nodes=new Map();
  function recurse(a,h,level){
   let key=a.join(",")+";"+h;
   let [lo,hi]=range(a,h);
   if(hi<=0){nodes.set(key,"negative");return;}
   if(lo>0){nodes.set(key,"safe");leaves.push({a,h});out.safeLeaves++;return;}
   nodes.set(key,"mixed");mixed[level]++;out.mixedCells++;
   if(h===1){out.discardedFinalMixed++;return;}
   let nh=h/2;for(let mask=0;mask<(1<<d);mask++)recurse(a.map((v,j)=>v+((mask>>j)&1)*nh),nh,level+1);
  }
  recurse(Array(d).fill(0),U,0);out.adaptiveBanks++;
  for(let l=0;l<=L;l++){
   if(mixed[l]>(d+2)*((1<<l)**(d-1)))throw Error("plane boundary cell bound");
   out.planeBoundaryCounts++;
  }
  for(let trial=0;trial<1500;trial++){
   let p=Array.from({length:d},()=>rnd(U+1)),g=constSign*U+p.reduce((s,v,i)=>s+signs[i]*v,0),S=U+p.reduce((s,v)=>s+v,0),robust=g>0&&g*gammaDen>=gammaNum*S;
   // Find the canonical child containing p; all closed-boundary choices are safe
   // when robustness forces positive sign throughout the final cube.
   let a=Array(d).fill(0),h=U,safe=false;
   while(true){
    const status=nodes.get(a.join(",")+";"+h);
    if(status==="safe"){safe=true;break;}
    if(status!=="mixed"||h===1)break;
    h/=2;a=a.map((v,j)=>p[j]>=v+h?v+h:v);
   }
   if(safe&&g<=0)throw Error("unsafe leaf");
   if(robust&&!safe)throw Error("robust point lost");
   if(safe)out.safeGridLabels++;if(robust)out.robustGridLabels++;out.gridLabelChecks++;
  }
 }
}
for(let m of [2,4,8,16,32,64,128,256,512]){
 let curve=0,surf=0;
 for(let i=0;i<m;i++){
  const lo=i*i,hi=(i+1)*(i+1);
  // y cube meets x² on this x-interval iff lower/upper intervals overlap.
  let j0=Math.max(0,Math.ceil(lo/m)-1),j1=Math.min(m-1,Math.floor(hi/m));
  if(j1>=j0)curve+=j1-j0+1;
 }
 if(curve>4*m)throw Error("curve entropy");out.parabolaGridChecks++;out.parabolaCells+=curve;
 for(let i=0;i<m;i++)for(let j=0;j<m;j++){
  const lo=i*i+j*j,hi=(i+1)*(i+1)+(j+1)*(j+1);
  let k0=Math.max(0,Math.ceil(lo/(2*m))-1),k1=Math.min(m-1,Math.floor(hi/(2*m)));
  if(k1>=k0)surf+=k1-k0+1;
 }
 if(surf>4*m*m)throw Error("surface entropy");out.surfaceGridChecks++;out.surfaceCells+=surf;
}
console.log(JSON.stringify(out,null,2));
