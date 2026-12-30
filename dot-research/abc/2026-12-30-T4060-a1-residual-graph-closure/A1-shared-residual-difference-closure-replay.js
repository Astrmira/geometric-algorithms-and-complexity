'use strict';
let checks=0;const ck=x=>{if(!x)throw Error('assert '+checks);checks++};
const abs=x=>x<0n?-x:x,max=(a,b)=>a>b?a:b,min=(a,b)=>a<b?a:b,sub=(a,b)=>a.map((x,i)=>x-b[i]),norm=a=>a.reduce((s,x)=>s+x*x,0n),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),L1=a=>a.reduce((s,x)=>s+abs(x),0n),Li=a=>a.reduce((s,x)=>max(s,abs(x)),0n),key=(x,i,y,j)=>x===y?(i<j?-1:i>j?1:0):(x<y?-1:1);
function fw(n,edges){let D=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0n:null));for(let [i,j,w] of edges)D[i][j]=D[i][j]===null?w:min(D[i][j],w);for(let k=0;k<n;k++)for(let i=0;i<n;i++)if(D[i][k]!==null)for(let j=0;j<n;j++)if(D[k][j]!==null){let w=D[i][k]+D[k][j];if(D[i][j]===null||w<D[i][j])D[i][j]=w}return D}
function closure(l,u,edges){let n=l.length,E=[];for(let [i,j,w] of edges)E.push([i,j,w],[j,i,w]);
 let D=fw(n,E),L=l.map((x,i)=>l.reduce((s,y,j)=>D[i][j]===null?s:max(s,y-D[i][j]),x)),U=u.map((x,i)=>u.reduce((s,y,j)=>D[i][j]===null?s:min(s,y+D[i][j]),x));
 let gap=U.map((x,i)=>L.map((y,j)=>D[i][j]===null?x-y:min(x-y,D[i][j])));
 let E0=[...E];for(let i=0;i<n;i++)E0.push([n,i,u[i]],[i,n,-l[i]]);
 let A=fw(n+1,E0);for(let i=0;i<=n;i++){ck(A[i][i]===0n);for(let j=0;j<=n;j++)ck(A[i][j]!==null)}
 for(let i=0;i<n;i++){ck(L[i]===-A[i][n]&&U[i]===A[n][i]);for(let j=0;j<n;j++)ck(gap[i][j]===A[j][i])}
 // Explicit distance potentials attain every pair maximum and satisfy all constraints.
 for(let j=0;j<n;j++){let x=Array.from({length:n},(_,i)=>A[j][i]-A[j][n]);ck(x.every((v,i)=>v>=l[i]&&v<=u[i]));for(let [i,k,w] of edges)ck(abs(x[i]-x[k])<=w);for(let i=0;i<n;i++)ck(x[i]-x[j]===gap[i][j])}
 return {D,L,U,gap};
}
let seed=948275;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let synthetic=[],totalEnumerated=0,totalFeasible=0;
for(let t=0;t<48;t++){let n=4+t%2,x=Array.from({length:n},()=>BigInt(rnd(5)-2)),l=x.map(y=>y-BigInt(rnd(4))),u=x.map(y=>y+BigInt(rnd(4))),E=[];
 if(t%4===0){x[1]=x[0];l[1]=x[1]-1n;u[1]=x[1]+2n;E.push([0,1,0n])}
 if(t%5===0)l[n-1]=u[n-1]=x[n-1];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if((t%3!==0||i<2&&j<2||i>=2&&j>=2)&&rnd(3)!==0)E.push([i,j,abs(x[i]-x[j])+BigInt(rnd(3))]);
 let C=closure(l,u,E),minX=Array(n).fill(null),maxX=Array(n).fill(null),maxDiff=Array.from({length:n},()=>Array(n).fill(null)),v=[],enumerated=0,feasible=0;
 function rec(k){if(k===n){enumerated++;if(E.some(([i,j,w])=>abs(v[i]-v[j])>w))return;feasible++;for(let i=0;i<n;i++){minX[i]=minX[i]===null?v[i]:min(minX[i],v[i]);maxX[i]=maxX[i]===null?v[i]:max(maxX[i],v[i]);for(let j=0;j<n;j++)maxDiff[i][j]=maxDiff[i][j]===null?v[i]-v[j]:max(maxDiff[i][j],v[i]-v[j])}return}for(let a=l[k];a<=u[k];a++){v.push(a);rec(k+1);v.pop()}}
 rec(0);ck(feasible>0);for(let i=0;i<n;i++){ck(C.L[i]===minX[i]&&C.U[i]===maxX[i]);for(let j=0;j<n;j++)ck(C.gap[i][j]===maxDiff[i][j])}
 totalEnumerated+=enumerated;totalFeasible+=feasible;synthetic.push({n,edges:E.length,enumerated,feasible,zero:E.filter(z=>z[2]===0n).length,disconnected:C.D.some(r=>r.includes(null)),singleton:l.filter((x,i)=>x===u[i]).length})
}
function codec(P,q,h){let c=P.map(p=>p.map(x=>(x<0n?-1n:1n)*((abs(x)+h/2n)/h)*h)),r=P.map((p,i)=>sub(p,c[i])),shat=P.map((p,i)=>norm(q)+norm(p)-2n*dot(q,c[i])),f=P.map(p=>norm(sub(p,q))),e=r.map(v=>2n*L1(q)*Li(v)),l=e.map((v,i)=>max(-v,-shat[i])),u=e;
 for(let i=0;i<P.length;i++)ck(f[i]-shat[i]===-2n*dot(q,r[i])&&l[i]<=f[i]-shat[i]&&u[i]>=f[i]-shat[i]);return {c,r,shat,f,l,u}}
function certLess(i,j,shat,upper){let v=shat[i]-shat[j]+upper;return v<0n||v===0n&&i<j}
function physical(P,q,h,edges){let z=codec(P,q,h),n=P.length,E=edges.map(([i,j])=>[i,j,2n*L1(q)*Li(sub(z.r[i],z.r[j]))]),C=closure(z.l,z.u,E),ind=0,path=0,joint=0,winner=[0,0,0],w=Array.from({length:n},(_,i)=>i).reduce((i,j)=>key(z.f[i],i,z.f[j],j)<0?i:j);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let a=key(z.f[i],i,z.f[j],j)<0?i:j,b=a===i?j:i,indB=z.u[a]-z.l[b],pB=C.D[a][b]===null?indB:min(indB,C.D[a][b]);
   ck(z.f[a]-z.shat[a]-(z.f[b]-z.shat[b])<=C.gap[a][b]);ck(C.gap[a][b]<=pB);let signs=[indB,pB,C.gap[a][b]].map(B=>certLess(a,b,z.shat,B));ind+=signs[0]?1:0;path+=signs[1]?1:0;joint+=signs[2]?1:0;
   let revInd=z.u[b]-z.l[a],revPath=C.D[b][a]===null?revInd:min(revInd,C.D[b][a]);for(let B of [revInd,revPath,C.gap[b][a]])ck(!certLess(b,a,z.shat,B));
 }
 for(let j=0;j<n;j++)if(j!==w){let B=z.u[w]-z.l[j],p=C.D[w][j]===null?B:min(B,C.D[w][j]);winner[0]+=certLess(w,j,z.shat,B)?1:0;winner[1]+=certLess(w,j,z.shat,p)?1:0;winner[2]+=certLess(w,j,z.shat,C.gap[w][j])?1:0}
 return {z,C,summary:{sites:n,metadataEdges:E.length,zeroEdges:E.filter(x=>x[2]===0n).length,pairs:n*(n-1)/2,ind,path,joint,winner,best:w}};
}
let separation=[];
for(let n of [2,4,8,16,32,64]){let Q=64n*BigInt(n*n),q=[Q,0n],P=Array.from({length:n},(_,j)=>[Q+16n*BigInt(j+1),4n]),E=Array.from({length:n-1},(_,j)=>[0,j+1]),r=physical(P,q,16n,E),{z,C,summary}=r;ck(summary.best===0&&summary.joint===summary.pairs&&summary.ind===0&&summary.winner[2]===n-1);
 for(let j=1;j<n;j++){let x0=z.f[0]-z.shat[0],xj=z.f[j]-z.shat[j];ck(!certLess(0,j,z.shat,x0-z.l[j])&&!certLess(0,j,z.shat,z.u[0]-xj));ck(certLess(0,j,z.shat,C.gap[0][j]));}
 separation.push({...summary,independentOpt:n,jointOpt:0});
}
let mixed=[];
for(let t=0;t<32;t++){let n=6+t%4,Q=BigInt((t%2?16:64)*n*n),q=[Q,BigInt(t%7)],P=Array.from({length:n},(_,i)=>[Q+16n*BigInt(i+1)+BigInt(t%3===0?2:i%3),BigInt(t%5===0?4:(i%4)*2+1)]),E=[];
 for(let j=1;j<n;j++)E.push([j-1,j]);if(t%2===0)for(let j=2;j<n;j++)E.push([0,j]);let r=physical(P,q,16n,E);mixed.push({bank:t,...r.summary})
}
const P3=[[1028n,0n],[1040n,0n],[1060n,0n]],q3=[1008n,0n],z3=codec(P3,q3,16n),E3=[[0,2,2n*L1(q3)*Li(sub(z3.r[0],z3.r[2]))]],before=closure(z3.l,z3.u,E3);ck(E3[0][2]===0n);ck(z3.f[0]===400n&&z3.f[1]===1024n&&z3.f[2]===2704n);ck(!certLess(0,1,z3.shat,before.gap[0][1]));let LL=z3.l.slice(),UU=z3.u.slice();LL[2]=UU[2]=z3.f[2]-z3.shat[2];const after=closure(LL,UU,E3);ck(after.D[0][1]===null);ck(!certLess(0,1,z3.shat,UU[0]-LL[1]));ck(certLess(0,1,z3.shat,after.gap[0][1]));const thirdSite={points:P3.map(r=>r.map(Number)),query:q3.map(Number),truth:z3.f.map(Number),coarse:z3.shat.map(Number),beforeUpper:Number(z3.shat[0]-z3.shat[1]+before.gap[0][1]),afterUpper:Number(z3.shat[0]-z3.shat[1]+after.gap[0][1]),metadataEdges:1,readLabel:2};
function tot(a){let r={banks:a.length,sites:0,metadataEdges:0,zeroEdges:0,pairs:0,ind:0,path:0,joint:0,winner:[0,0,0]};for(let x of a){for(let k of ['sites','metadataEdges','zeroEdges','pairs','ind','path','joint'])r[k]+=x[k];x.winner.forEach((v,i)=>r.winner[i]+=v)}return r}
console.log(JSON.stringify({checks,totalEnumerated,totalFeasible,synthetic,separation,mixed,thirdSite,agg:{separation:tot(separation),mixed:tot(mixed)}}));
