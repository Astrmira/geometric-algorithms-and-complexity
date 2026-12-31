'use strict';
// Actual physical ball parameter segments, common-trace and projective-cell exact control.
const B=BigInt,A=(x,m)=>{if(!x)throw Error(m);},ab=x=>x<0n?-x:x,sg=x=>x<0n?-1:x>0n?1:0,dot=(a,b)=>a.reduce((z,x,i)=>z+x*b[i],0n),norm=x=>dot(x,x),max=x=>x.reduce((a,b)=>a>b?a:b);
let S={stocks:0,actualBalls:0,physicalMembershipChecks:0,queryPairs:0,comparableOverlapPairs:0,distinctTraceOverlapPairs:0,crossingPairs:0,actualSegmentCrossings:0,actualInterpolatedMembershipChecks:0,sharedTrueMarkersPreserved:0,unionOutsideChecks:0,strictClosedBoundaryCases:0,sameOpenCellPairs:0,normalizedCellBoundChecks:0,zeroSliceCoefficientCases:0};
for(let z=1;z<=5;z++){let P=Array.from({length:22},(_,i)=>[B((i*7+z)%17-8),B((i*i+2*z)%19-9),B((i*3+z)%13-6)]),Z=P.map(p=>[norm(p),...p,1n]),G=Array.from({length:20},(_,j)=>{let c=[B(j%7-3),B((j*5+z)%11-5),B(j%5-2)],r=B((j*7+z)%73),q=[1n,...c.map(x=>-2n*x),norm(c)-r];for(let i=0;i<P.length;i++)A(-dot(q,Z[i])===r-P[i].reduce((s,x,k)=>s+(x-c[k])**2n,0n),'actual sphere original power');S.actualBalls++;S.physicalMembershipChecks+=P.length;return{q,c,r};});
 let M=4n,HS=[];for(let i=0;i<5;i++)for(let l=i+1;l<5;l++)for(let j=-4;j<=4;j++){HS.push({i,l,m:M,j:B(j)});HS.push({i:l,l:i,m:M,j:B(j)});}
 const evalH=(q,h)=>h.m*q[h.i]-h.j*q[h.l];
 for(let g of G){g.h=HS.map(h=>evalH(g.q,h));g.ma=max(g.q.map(ab));}
 for(let mode of ['open','closed']){let positive=x=>mode==='open'?x>0n:x>=0n,rows=G.map(g=>Z.map(p=>positive(-dot(g.q,p))));
 for(let i=0;i<G.length;i++)for(let j=0;j<G.length;j++){if(i===j)continue;S.queryPairs++;
 let U=rows[i],V=rows[j],a=U.filter(Boolean).length,b=V.filter(Boolean).length,n=U.filter((x,k)=>x&&V[k]).length,g=G[i],h=G[j];
 let same=g.h.every((x,k)=>x!==0n&&h.h[k]!==0n&&sg(x)===sg(h.h[k]));
 if(same){S.sameOpenCellPairs++;for(let k=0;k<5;k++){A(M*ab(g.q[k]*h.ma-h.q[k]*g.ma)<=g.ma*h.ma,'normalized projective cell diameter');S.normalizedCellBoundChecks++;}}
 if(a<3||b>3*a||2*n<a)continue;S.comparableOverlapPairs++;if(U.some((x,k)=>x!==V[k]))S.distinctTraceOverlapPairs++;
 let did=false;
 for(let k=0;k<HS.length;k++){let x=g.h[k],y=h.h[k];if(x*y>0n)continue;
 let D=x-y,L=x;if(!D){D=1n;L=0n;}if(D<0n){D=-D;L=-L;}
 A(L>=0n&&L<=D,'actual affine convex segment slices');let q=g.q.map((a,l)=>(D-L)*a+L*h.q[l]);A(q[0]===D&&evalH(q,HS[k])===0n,'exact slice crossing');
 let rr=q.slice(1,4).reduce((s,v)=>s+v*v,0n)-4n*D*q[4];A(rr>=0n,'nonempty true interpolated physical radius');S.actualSegmentCrossings++;did=true;
 for(let p=0;p<P.length;p++){let F=-dot(q,Z[p]),phys=rr-P[p].reduce((s,u,l)=>s+(2n*D*u+q[l+1])**2n,0n);
 A(phys===4n*D*F&&positive(F)===positive(phys),'actual rational center/radius interpolated real ball');
 if(U[p]&&V[p]){A(positive(F),'original true intersection survives');S.sharedTrueMarkersPreserved++;}
 if(!U[p]&&!V[p]){A(!positive(F),'no outsider to union');S.unionOutsideChecks++;}
 if(F===0n)S.strictClosedBoundaryCases++;
 // Express the fixed affine hyperplane slice as a 3D halfspace:
 let h0=HS[k],coeff=Array(5).fill(0n);coeff[h0.i]+=h0.m;coeff[h0.l]-=h0.j;
 let elim=coeff.findIndex((x,r)=>r>0&&x!==0n);if(elim>0){let ce=coeff[elim],base=ce*Z[p][0]-coeff[0]*Z[p][elim],free=q.reduce((s,v,l)=>l===0||l===elim?s:s+v*(ce*Z[p][l]-coeff[l]*Z[p][elim]),0n);
 A(ce*dot(q,Z[p])===D*base+free,'fixed slice 3 varying feature scores');if(base===0n)S.zeroSliceCoefficientCases++;}
 S.actualInterpolatedMembershipChecks++;}
 }
 if(did)S.crossingPairs++;
 }
 }
 S.stocks++;}
// Genuine rational spheres strictly inside one common projective parameter cell.
let D=100000n,G=Array.from({length:31},(_,i)=>[D,3n*D+B(i%5-2),5n*D+B((i*7)%17-8),7n*D+B(i%13-6),11n*D+B((i*5)%19-9)]);
let H=[];for(let i=0;i<5;i++)for(let j=0;j<5;j++)if(i!==j)for(let k=-4;k<=4;k++)H.push([i,j,B(k)]);
let h0=H.map(([i,j,k])=>sg(M0(G[0],i,j,k)));function M0(g,i,j,k){return 4n*g[i]-k*g[j];}
for(let a of G){A(a.slice(1,4).reduce((s,x)=>s+x*x,0n)-4n*a[0]*a[4]>0n,'actual rational sphere');
 A(h0.every((v,h)=>v!==0&&v===sg(M0(a,...H[h]))),'same nonboundary actual projective cell');
 for(let b of G){let Amax=max(a.map(ab)),Bmax=max(b.map(ab));for(let k=0;k<5;k++){A(4n*ab(a[k]*Bmax-b[k]*Amax)<=Amax*Bmax,'same-cell physical parameter normalized diameter');S.normalizedCellBoundChecks++;}S.sameOpenCellPairs++;}}
console.log(JSON.stringify({complete:true,...S},null,2));