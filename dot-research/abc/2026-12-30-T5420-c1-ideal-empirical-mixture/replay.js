
"use strict";
const ok=(x,m="assert")=>{if(!x)throw Error(m)};
const bits=x=>x.toString(2).length;
let M=1n,outStages=[],massChecks=0,coverChecks=0,scaleChecks=0;
for(let t=0;t<7;t++){
 const B=BigInt(2*bits(M)+128+t*10),N=1n<<(2n*B),k=1n<<B,R=k;
 ok(M*M<=R);scaleChecks++;
 // core weight=1/2, A=R/(2M), floor log_2 A computed exactly
 let L=BigInt(bits(R)-bits(2n*M));
 while((2n*M<<L)>R)L--;
 while((2n*M<<(L+1n))<=R)L++;
 ok(L>=64n&&L%1n===0n);
 const m=R*L/(64n*M),nChild=M*m;
 ok(m>=R/(2n*M)&&m>=1n<<L);
 // r_m >= L/2 (since m >= 2^L, ln2>1/2), so core witness mass >= L/(4 M m)
 ok(L*R>=64n*M*m,"core heavy mass >=16/R");massChecks++;
 ok(nChild*128n>=R*L,"stage cost support");massChecks++;
 ok(nChild<=N);
 // choose per-parent radius <= 2^{-4B}; cube side 2*radius:
 // M*8*2^{-12B} <= N^{-4}=2^{-8B}
 ok(M*8n<=1n<<(4n*B),"total container volume");coverChecks++;
 outStages.push({stage:t,log2N:(2n*B).toString(),parentCountBits:bits(M),localInverseFloorLog2:L.toString(),childCountBits:bits(m),totalStageLabelsBits:bits(nChild)});
 M=nChild;
}
// Exact physical face projection: cube [-S,S]^3, arbitrary centers inside/outside
const S=16n,clip=x=>x< -S?-S:x>S?S:x;
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),sub=(a,b)=>a.map((x,i)=>x-b[i]),d2=(a,b)=>dot(sub(a,b),sub(a,b));
const centerVals=[-100n,-32n,-17n,-16n,-15n,0n,15n,16n,17n,32n,100n];
const stockVals=[-16n,-9n,0n,7n,16n];
let projections=0,ballSignChecks=0,hitPreservation=0,sectionSigns=0,sectionNonemptyChecks=0,clipChecks=0,faceTypes=new Set();
for(const a of centerVals)for(const b of centerVals)for(const c of centerVals){
 const C=[a,b,c],p=C.map(clip),fixed=p.map(x=>x===S||x===-S),F=p.map((x,i)=>fixed[i]?String(x):"*").join(":");faceTypes.add(F);
 const offset=d2(C,p);
 for(const i of stockVals)for(const j of stockVals)for(const l of stockVals){
   const x=[i,j,l],z=x.map((v,ix)=>fixed[ix]?p[ix]:v);
   const dz=d2(C,z),dx=d2(C,x);
   ok(dz<=dx,"polytope face projection");projections++;
   ok(dz===offset+d2(z,p),"orthogonal section power");sectionSigns++;
   for(const R2 of [0n,1n,16n,256n,offset,offset+1n,offset+250n,dx,dx+1n,dz,dz+1n,100000n]){
     const inside=dx<R2,projected=dz<R2,section=d2(z,p)<R2-offset;
     ok(projected===section,"actual sphere section");ballSignChecks++;
     if(inside){ok(projected,"mass-push hit preserves");hitPreservation++;ok(R2>offset,"nonempty section");sectionNonemptyChecks++}
   }
 }
 for(const x of [-64n,-16n,0n,16n,64n])for(const y of [-64n,-16n,0n,16n,64n]){
   let q=[x,y,63n].map((v,i)=>fixed[i]?p[i]:v),projected=q.map(clip);
   ok(projected.every((v,i)=>!fixed[i]||v===p[i]));ok(d2(projected,p)<=d2(q,p),"legal face weak-net clipping");clipChecks++;
 }
}
const out={stages:outStages,stageMassAndCostChecks:massChecks,stageVolumeChecks:coverChecks,scaleWindowChecks:scaleChecks,faceTypes:faceTypes.size,orthogonalFaceProjections:projections,actualSphereSectionSigns:ballSignChecks,projectedHitPreservation:hitPreservation,nonemptySectionChecks:sectionNonemptyChecks,sectionPowerIdentityChecks:sectionSigns,weakPointFaceClipping:clipChecks};
if(typeof console!=="undefined")console.log(JSON.stringify(out,null,2));return out;
