'use strict';
// Actual canonical-filler N45 chart, physical defect Q=3 copies*(six core row/column defects).
const defects=[],Q=[];for(let s=0;s<16;s++){const u=s&1,v=(s>>1)&1,w=(s>>2)&1,z=(s>>3)&1,g=[u,v,1^u^v,w,z,1^w^z,1^u^w,1^v^z,1^u^v^w^z];const a=[];for(let i=0;i<3;i++)a.push(+(g[3*i]+g[3*i+1]+g[3*i+2]===3));for(let i=0;i<3;i++)a.push(+(g[i]+g[i+3]+g[i+6]===3));defects.push(a);Q.push(3*a.reduce((x,y)=>x+y,0))}
const sum=Q.reduce((a,v)=>a+v,0),sq=Q.reduce((a,v)=>a+v*v,0),mu=sum/16,varQ=sq/16-mu*mu,rows=[];let cov=0;
for(let r=0;r<6;r++){const p=defects.reduce((a,v)=>a+v[r],0)/16,q=Q.reduce((a,v,i)=>a+v*defects[i][r],0)/16,C=q-mu*p,mu0=Q.reduce((a,v,i)=>a+(defects[i][r]?0:v),0)/(16*(1-p));cov+=3*C;rows.push({r,p,covariance:C,conditionalMean:mu0,gain:mu-mu0})}
if(cov!==varQ||rows.some(r=>r.gain!==varQ/(18-mu)))throw Error("variance identity");
const hist={};Q.forEach(v=>hist[v]=(hist[v]||0)+1);const o={actualProfiles:16,physicalLiveRows:18,physicalDefectDistribution:hist,mean:mu,variance:varQ,sumPhysicalCovariances:cov,guaranteedGain:varQ/(18-mu),rowPins:rows,allPass:true};if(typeof console!=="undefined")console.log(JSON.stringify(o,null,2));o;
