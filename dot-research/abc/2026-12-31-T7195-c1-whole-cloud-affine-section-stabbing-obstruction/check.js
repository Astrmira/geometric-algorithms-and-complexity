// Exact lifted segment sections of actual sphere traces. Integer physical
// coordinates and ball powers; section points stored homogeneously.
function assert(x,m){if(!x)throw Error(m)}
const B=x=>BigInt(x),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),norm2=v=>dot(v,v);
const lift=p=>[...p,norm2(p)],sub=(p,c)=>p.map((x,i)=>x-c[i]);
const F=(p,c,r2)=>r2-norm2(sub(p,c));
const affine=(h,v)=>h[0]+dot(h.slice(1),v);
const affH=(h,q)=>h[0]*q.d+dot(h.slice(1),q.n); // numerator
const box=p=>p.map(B);
function ballH(c,r2){return [r2-norm2(c),...c.map(x=>2n*x),-1n]}
function section(pair,H){
 const u=lift(pair[0]),v=lift(pair[1]),a=affine(H,u),b=affine(H,v);
 if(a===0n)return {n:u,d:1n};
 if(b===0n)return {n:v,d:1n};
 if((a>0n)===(b>0n))return null;
 let den=a-b,nums=u.map((x,i)=>a*v[i]-b*x);
 if(den<0n){den=-den;nums=nums.map(x=>-x)}
 const q={n:nums,d:den};assert(affH(H,q)===0n&&den>0n,"exact hyperplane crossing");
 return q
}
const sign=x=>x>0n,eqh=(q,p)=>q.n.every((x,i)=>x*p.d===p.n[i]*q.d);
// Real global slice sphere. Radius H, center far in positive z: selects
// all upper clone endpoints and rejects all lower ones, strict.
const C=[],H0=10000n,sep=ballH(box([0,0,10000]),H0*H0);
for(let x=-4;x<=4;x++)for(let y=-3;y<=3;y++)C.push([box([10*x,10*y,1]),box([10*x,10*y,-1])]);
const Q=C.map(p=>{assert(affine(sep,lift(p[0]))>0n&&affine(sep,lift(p[1]))<0n,"actual strict global slice");return section(p,sep)});
let fullRows=0,fullSigns=0,boundaryMisses=0,approxRows=[],errChecks=0;
for(let x=-35;x<=35;x+=10)for(let y=-25;y<=25;y+=10)for(let z of [0,1,-1,3,-3,7,-7]){
 const c=box([x,y,z]);
 for(let r2i of [20,50,51,54,101,151,201,251,351,401,601,1001,1501,2201,3601]){
  const r2=B(r2i),H=ballH(c,r2),A=[],T=[],bad=[];
  for(let i=0;i<C.length;i++){
    const f0=F(C[i][0],c,r2),f1=F(C[i][1],c,r2),t=sign(affH(H,Q[i]));
    if(f0===0n||f1===0n)boundaryMisses++;
    if(sign(f0)===sign(f1))assert(t===sign(f0),"same strict/weak endpoints preserve physical trace");
    if(sign(f0))A.push(i);if(t)T.push(i);if(sign(f0)!==sign(f1))bad.push(i);
    errChecks++;
  }
  if(!bad.length){assert(A.join(",")===T.join(","),"full row exact");fullRows++;fullSigns+=C.length}
  const sym=A.filter(i=>!T.includes(i)).length+T.filter(i=>!A.includes(i)).length;
  assert(sym<=bad.length,"section error only on erroneous cloud");
  if(A.length>=15&&bad.length<=3)approxRows.push({A,T,bad:bad.length,sym});
 }
}
assert(boundaryMisses>0,"actual boundary misses tested");
// Greedy finite multi-hit replay (cost theorem is mathematical, not test).
const e=3,k=15,remaining=new Set(C.map((x,i)=>i)),selected=new Set();let roundCosts=[],roundChecks=0;
for(let j=0;j<e+1;j++){
 const round=new Set();
 for(const r of approxRows){
   const T=r.T.filter(i=>remaining.has(i));
   if(T.length>=k-2*e&&!T.some(i=>round.has(i)))round.add(T[0]);
 }
 for(const r of approxRows){const T=r.T.filter(i=>remaining.has(i));if(T.length>=k-2*e){assert(T.some(i=>round.has(i)),"finite halfspace net round");roundChecks++}}
 for(const i of round){remaining.delete(i);selected.add(i)}
 roundCosts.push(round.size);
}
for(const r of approxRows){assert(r.T.filter(i=>selected.has(i)).length>e,"multi-hit section row");assert(r.A.some(i=>selected.has(i)),"intended row hit")}
// Coincident lifted intersection points and weak endpoint crossing.
const D=[[box([3,4,0]),box([-3,-4,0])],[box([4,0,3]),box([-4,0,-3])],
 [box([3,0,-4]),box([-3,0,4])],[box([0,1,1]),box([2,1,1])]];
const plane=box([0,1,0,0,0]),DQ=D.map(p=>section(p,plane));
assert(eqh(DQ[0],DQ[1])&&eqh(DQ[1],DQ[2]),"three distinct clouds share exact q");
assert(eqh(DQ[3],{n:lift(D[3][0]),d:1n}),"weak crossing at endpoint");
let duplicateFull=0,duplicateChecks=0;const dw=[1n,7n,1000000000000n,3n];
for(let x=-5;x<=5;x++)for(let y=-4;y<=4;y+=2)for(let z=-3;z<=3;z+=3)for(let r2=0;r2<=50;r2+=3){
 const c=box([x,y,z]),H=ballH(c,B(r2)),inside=D.map(p=>p.map(a=>sign(F(a,c,B(r2)))));
 if(!inside.every(a=>a[0]===a[1]))continue;duplicateFull++;
 const T=DQ.map(q=>sign(affH(H,q)));
 for(let i=0;i<D.length;i++){assert(T[i]===inside[i][0],"duplicate q full signs");duplicateChecks++}
 assert(T[0]===T[1]&&T[1]===T[2],"coincident section labels are identical on full rows");
 const W1=inside.reduce((s,a,i)=>a[0]?s+dw[i]:s,0n),W2=T.reduce((s,a,i)=>a?s+dw[i]:s,0n);
 assert(W1===W2,"extreme duplicate weights preserved");
}
// Three assigned vertical sections plus a bad weight group. Tiny pair
// perturbations around a base plane union preserve finite strict row signs.
const E=[],EP=[],grp=[],ew=[],EQ=[];
for(let g=0;g<4;g++)for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++){
 const z=[-200,0,200,700][g],p=box([100*x,100*y,z]);EP.push(p);E.push([box([100*x,100*y,z+1]),box([100*x,100*y,z-1])]);
 const H=box([-z,0,0,1,0]),q=section(E.at(-1),H);assert(q,"vertical physical plane crossing");EQ.push(q);
 grp.push(g);ew.push(g===3&&x===0&&y===0?10000n:BigInt((x+3)*(y+3)+g+1));
}
const Wg=[0n,0n,0n,0n];ew.forEach((w,i)=>Wg[grp[i]]+=w);const Ws=Wg[0]+Wg[1]+Wg[2],Wb=Wg[3],W=Ws+Wb;
let trueRows=0,portfolioChecks=0,weightedBranches=0,basePreserve=0;
for(let x=-200;x<=200;x+=100)for(let y=-200;y<=200;y+=100)for(let z of [-200,0,200,700]){
 const c=box([x,y,z]),ds=[...new Set(EP.map(p=>norm2(sub(p,c)).toString()))].map(BigInt).sort((a,b)=>a<b?-1:a>b?1:0);
 // choose gap midpoints as squared radii, retain only gaps with strict pair-cell preservation
 for(let q=0;q+1<ds.length;q++){
   const r2=(ds[q]+ds[q+1])/2n,H=ballH(c,r2),inside=E.map(p=>p.map(x=>sign(F(x,c,r2))));
   if(!inside.every(t=>t[0]===t[1]))continue;
   const base=EP.map(p=>sign(F(p,c,r2)));
   if(!base.every((b,i)=>b===inside[i][0]))continue;basePreserve++;
   const w=[0n,0n,0n,0n];for(let i=0;i<E.length;i++){
     if(inside[i][0])w[grp[i]]+=ew[i];
     if(grp[i]<3){assert(sign(affH(H,EQ[i]))===inside[i][0],"portfolio section preserves actual row");portfolioChecks++}
   }
   trueRows++;
   const total=w.reduce((a,b)=>a+b,0n);
   for(const r of [1n,100n,500n,1000n,W/4n,W/2n])if(total>=r){
     const good=w[0]+w[1]+w[2];
     if(2n*good>=r){assert([0,1,2].some(g=>2n*w[g]*Ws>=r*Wg[g]),"proportional weighted group threshold")}
     else assert(2n*w[3]>=r,"unsectioned heavy weight remainder");
     weightedBranches++
   }
 }
}
const ans={slice:{clouds:C.length,fullRows,fullSigns,boundaryMisses,errChecks,approxRows:approxRows.length,roundCosts,roundChecks,selected:selected.size},
 duplicate:{clouds:D.length,duplicateFull,duplicateChecks,commonPointCount:3,weakEndpoint:1},
 portfolio:{clouds:E.length,trueRows,basePreserve,portfolioChecks,weightedBranches,Wg:Wg.map(String),Ws:String(Ws),Wb:String(Wb)}};
if(typeof module!=="undefined")module.exports=ans;if(typeof console!=="undefined")console.log(JSON.stringify(ans,null,2));
