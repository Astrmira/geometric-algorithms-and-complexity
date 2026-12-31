"use strict";
const ok=(x,m)=>{if(!x)throw Error(m)},abs=x=>x<0n?-x:x,max=(a,b)=>a>b?a:b;
function isqrt(n){if(n<2n)return n;let x=1n<<BigInt((n.toString(2).length+1)>>1);for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
function read(s,b){let x=0n;for(let z of s.toString(2))x=x*b+BigInt(z);return x}
const out={banks:0,baseStrictSigns:0,clonedStrictSigns:0,exactCopyIdentities:0,offCopyMisses:0,paddingMisses:0,physicalBallSigns:0,positiveRadii:0,ptSubsetControls:0,halfspaceFeatureIdentities:0,bankSummaries:[]};
for(let d=2;d<=5;d++){
 let n=1<<d,D=4n**BigInt(d),B=4096n*D*D,R=B**BigInt(d),L=4096n*D*D*R,aa=Array.from({length:n},(_,s)=>L*read(s,B)),tt=Array.from({length:n},(_,t)=>D+read(t,4n)),rows=[],queries=[];
 for(let i=0;i<=d;i++){let w=1<<i,h=1<<(d-i),U=B**BigInt(i),V=4n**BigInt(d-i),H=256n*D*R*U;
  for(let s=0;s<n;s+=2*w)for(let t=0;t<n;t+=2*h){let tau=tt[t],M=isqrt((4n*tau*tau-V*V)*(128n*D)**2n),x=aa[s]+R*U*M,y=H*H,z=-2n*y*tau;rows.push({x,y,z,s,t,w,h,i})}}
 ok(rows.length===(d+3)*(1<<(d-2)),"even-even count");
 for(let s=0;s<n;s++)for(let t=0;t<n;t++)queries.push({s,t,A:aa[s],c:tt[t]*tt[t],g:tt[t]});
 const logical=(r,q)=>r.s<=q.s&&q.s<r.s+r.w&&r.t<=q.t&&q.t<r.t+r.h;
 for(let r of rows)for(let q of queries){let E=(q.A-r.x)**2n+q.c*r.y+q.g*r.z;ok(E!==0n&&(E<0n)===logical(r,q),"strict original real score");out.baseStrictSigns++}
 if(d<=3){
  let masks=queries.map(q=>rows.reduce((mask,r,i)=>logical(r,q)?mask|(1<<i):mask,0));
  const pop=x=>{let j=0;while(x){x&=x-1;j++}return j}; 
  for(let S=0;S<(1<<rows.length);S++){let p=pop(S),best=Math.max(...masks.map(m=>m&S?-1:pop(m)));ok(best*(n/2)>=rows.length-p,"PT avoiding-path bound");out.ptSubsetControls++}
 }
 let ell=d===2?2:d===3?3:d===4?4:2,copies=d===2?2:3,den=4n*BigInt(ell+1)*tt[n-1]**2n,seen=new Set(),cloned=[];
 for(let i=0;i<rows.length;i++){let row=rows[i];for(let j=0;j<ell;j++){let yN=row.y*den+BigInt(j);let id=[row.x,yN,row.z].join(",");ok(!seen.has(id),"distinct clone coordinates");seen.add(id);cloned.push({...row,yN,row:i,clone:j})}}
 let Mmax=1n,Emax=1n;
 for(let r of cloned)for(let q of queries){let EN=den*((r.x-q.A)**2n+q.g*r.z)+q.c*r.yN;ok(EN!==0n&&(EN<0n)===logical(r,q),"true cloned strict scores");Emax=max(Emax,abs(EN));Mmax=max(Mmax,abs(2n*r.z)+abs(q.g)+2n);out.clonedStrictSigns++}
 let T=4n*(1n+Mmax+Emax),phys=[],qcopies=[];
 for(let l=0;l<copies;l++){let a=T*BigInt(l);for(let r of cloned)phys.push({...r,copy:l,z:r.z+a,yN:r.yN+den*(2n*a*r.z+a*a)});
 for(let q of queries)qcopies.push({...q,copy:l,g0:q.g,g:q.g-2n*q.c*a,F:-q.g*a+q.c*a*a})}
 let padCount=d+1;for(let j=0;j<padCount;j++)phys.push({x:0n,yN:den*(T**4n+BigInt(j)),z:0n,copy:-1});
 ok(new Set(phys.map(r=>[r.x,r.yN,r.z].join(","))).size===phys.length,"all sheared/padded points distinct");
 for(let q of qcopies)for(let r of phys){
  let EN=den*((r.x-q.A)**2n+q.g*r.z+q.F)+q.c*r.yN;
  if(r.copy<0){ok(EN>0n,"outside padding");out.paddingMisses++;continue;}
  let l=T*BigInt(r.copy),origz=r.z-l,origyN=r.yN-den*(2n*l*origz+l*l);
  let EN0=den*((r.x-q.A)**2n+q.g0*origz)+q.c*origyN,delta=T*BigInt(r.copy-q.copy),diff=den*delta*(2n*q.c*origz+q.g0+q.c*delta);
  ok(EN-EN0===diff,"exact copy shift score identity");out.exactCopyIdentities++;
  if(r.copy!==q.copy){ok(EN>0n,"other copy strictly missed");out.offCopyMisses++}
  else ok(EN!==0n&&(EN<0n)===logical(r,q),"same copy exact trace");
  ok(EN===den*r.x*r.x+q.c*r.yN-2n*den*q.A*r.x+q.g*den*r.z+den*(q.A*q.A+q.F),"same curvature lift");out.halfspaceFeatureIdentities++;
 }
 let curvs=new Set(qcopies.map(q=>q.c.toString()));ok(curvs.size===n,"exact curvature count preserved");
 if(d===2){
  let height=1; for(let r of phys)for(let x of [r.x,r.yN,r.z,den])height=Math.max(height,abs(x).toString(2).length);
  for(let q of qcopies)for(let x of [q.A,q.c,q.g,q.F])height=Math.max(height,abs(x).toString(2).length);
  let J=1n<<BigInt(8*height+20),JJ=J*J,physical=[],dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),len=a=>dot(a,a);
  for(let r of phys){let W=[r.x*J*den,r.yN-J*den,r.z*den],HI=len(W);ok(HI>0n,"nonzero chart");physical.push({W,HI})}
  for(let q of qcopies){
   let a=1n,b=-2n*q.A,c=q.c,g=q.g,e=q.A*q.A+q.F,UI=c*J+a+e,L=[b,c*J+2n*a,g*J];
   // Actual C=-J L/(2 UI); radius squared J² (||L||²-4a UI)/(4 UI²).
   ok(UI>0n&&len(L)>4n*a*UI,"actual positive radius squared");out.positiveRadii++;
   for(let i=0;i<physical.length;i++){let r=phys[i],{W,HI}=physical[i],hit=r.copy===q.copy&&logical(r,q);
    // Actual p=J² den W/HI; multiply radius²-||p-C||² by HI UI/J².
    let F=-JJ*den*den*UI-J*den*dot(W,L)-a*HI;
    ok(F!==0n&&(F>0n)===hit,"actual ordinary sphere agrees");out.physicalBallSigns++}
  }
 }
 out.banks++;out.bankSummaries.push({depth:d,baseRows:rows.length,clonesPerRow:ell,copies,padding:padCount,physicalRows:phys.length,queries:qcopies.length,curvaturePalette:curvs.size})
}
console.log({complete:true,...out});