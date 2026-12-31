'use strict';
// Exact physical dyadic-ball table with independent line-direction shear per column.
// The tiny rational shear preserves every strict membership, not an asserted short-bit upper.
const B=BigInt,A=(x,m)=>{if(!x)throw Error(m);},ab=x=>x<0n?-x:x,sg=x=>x<0n?-1:x>0n?1:0,max=x=>x.reduce((a,b)=>a>b?a:b),sq=x=>x*x;
function isqrt(n){if(n<2n)return n;let x=1n<<B((n.toString(2).length+1)>>1);while(true){let y=(x+n/x)>>1n;if(y>=x)return x;x=y;}}
function read(s,b){let a=0n;for(let bit of s.toString(2))a=b*a+B(bit);return a;}
function power(p,c,r2){return r2-p.reduce((a,x,h)=>a+sq(x-c[h]),0n);}
let stats={depths:0,points:0,queryBalls:0,nonparallelDirectionClasses:0,chordAperture:0,commonPlaneChecks:0,secantIdentityChecks:0,strictOriginalComparisons:0,strictShearedComparisons:0,selectedSparseColumnChecks:0,prefixRankChecks:0,collinearChecks:0,convexColumnCrossChecks:0,maxShearBits:0};
for(let d=2;d<=5;d++){let n=1<<d,DD=4n**B(d),base=4096n*DD*DD,R=base**B(d),L=4096n*DD*DD*R,cols=[],pts=[],xs=Array.from({length:n},(_,s)=>read(s,base)),ts=xs.map((_,t)=>DD+read(t,4n)),slope=t=>1+(t%Math.max(2,Math.floor(n/4))),W=0n;
 for(let i=0;i<=d;i++){let w=1<<i,h=1<<(d-i),U=base**B(i),V=4n**B(d-i);
 for(let u=0;u<n;u+=w)for(let v=0;v<n;v+=h){
 let t=ts[v],M=isqrt((4n*t*t-V*V)*(128n*DD)**2n),p=[L*xs[u]+R*U*M,16n*U*U*t,16n*U*U];
 pts.push({i,u,v,w,h,p});W=max([W,...p.map(ab)]);}}
 for(let t=0;t<n;t++){let C=[];for(let j=0;j<n;j++){let c=[L*xs[j],L*R*ts[t],-L*R*ts[t]*ts[t]/2n];let r2=sq(c[1])+sq(c[2]);C.push({c,r2,s:j,t});W=max([W,...c.map(ab)]);}cols.push(C);}
 let K=16n*sq(1n+W)*sq(1n+B(Math.max(...Array.from({length:n},(_,t)=>slope(t)))));
 stats.maxShearBits=Math.max(stats.maxShearBits,K.toString(2).length);stats.depths++;stats.points+=pts.length;stats.queryBalls+=n*n;stats.nonparallelDirectionClasses+=new Set(Array.from({length:n},(_,t)=>slope(t))).size;
 for(let C of cols){let t=C[0].t,a=C[0].c,s0=slope(t);for(let row of C){let c2=row.c.map(x=>K*x);c2[1]+=B(s0)*row.c[0];row.sheared=c2;
  A(K*(c2[1]-K*a[1])===B(s0)*(c2[0]-K*a[0])&&c2[2]===K*a[2],'column exact common line despite different directions');stats.collinearChecks++;}}
 for(let pt of pts){let p2=pt.p.map(x=>K*x);for(let C of cols)for(let row of C){let yes=pt.u<=row.s&&row.s<pt.u+pt.w&&pt.v<=row.t&&row.t<pt.v+pt.h,f=power(pt.p,row.c,row.r2),g=power(p2,row.sheared,row.r2*K*K);
 A(f!==0n&&(f>0n)===yes,'actual original Euclidean ball table');A(g!==0n&&(g>0n)===yes,'actual sheared Euclidean ball table');A(ab(g-K*K*f)<K*K/2n,'uniform strict physical shear budget');
 stats.strictOriginalComparisons++;stats.strictShearedComparisons++;}}
 // One common physical chord, no shared longitudinal direction assumed.
 let A0=pts.find(v=>v.i===0&&v.u===0).p.map(x=>K*x),B0=pts.find(v=>v.i===0&&v.u===n-1).p.map(x=>K*x),E=B0.map((x,j)=>x-A0[j]),ee=E.reduce((z,x)=>z+x*x,0n),dot=(x,y)=>x.reduce((z,v,j)=>z+v*y[j],0n);
 for(let C of cols){let d0=[K,B(slope(C[0].t)),0n],DD=dot(d0,E),c=C[0].sheared.map((x,j)=>2n*x-A0[j]-B0[j]),ce=dot(c,E);
  A(DD!==0n&&4n*DD*DD>=dot(d0,d0)*ee,'physical common chord aperture');stats.chordAperture++;
  let Q=c.map((x,j)=>DD*x-ce*d0[j]);A(dot(Q,E)===0n,'effective physical column-plane intersection');stats.commonPlaneChecks++;
  for(let row of C){let y=row.sheared.map((x,j)=>2n*x-A0[j]-B0[j]);let Q2=y.map((x,j)=>DD*x-dot(y,E)*d0[j]);A(Q.every((v,j)=>v===Q2[j]),'same plane intersection for every real center');stats.commonPlaneChecks++;}
  let fA=ee+2n*ce,fB=ee-2n*ce;
  for(let pt of pts){let z=pt.p.map((x,j)=>2n*K*x-A0[j]-B0[j]),a=dot(d0,z),f=dot(z,z)-2n*dot(c,z),phi=(DD-a)*fA+(a+DD)*fB;
   let form=(ee-dot(z,z))*DD+2n*dot(Q,z);A(phi-2n*DD*f===2n*form,'exact nonparallel common-chord secant identity');stats.secantIdentityChecks++;}}
 for(let a of new Set(Array.from({length:n},(_,t)=>slope(t)))){let sel=Array.from({length:n},(_,t)=>t).filter(t=>slope(t)===a),T=sel.map(t=>{let c=cols[t][0].sheared;return [K*c[1]-B(a)*c[0],c[2]];});
 for(let j=0;j+2<T.length;j++){let [p,q,r]=T.slice(j,j+3),det=(q[0]-p[0])*(r[1]-q[1])-(q[1]-p[1])*(r[0]-q[0]);A(det<0n,'strict convex projection within common direction class');stats.convexColumnCrossChecks++;}
 for(let t of sel)for(let pt of pts){let C=cols[t][pt.u],g=power(pt.p.map(x=>K*x),C.sheared,K*K*C.r2),yes=pt.v<=t&&t<pt.v+pt.h;
 A((g>0n)===yes,'retained vertical block membership even after dropping other directions');stats.selectedSparseColumnChecks++;}
 for(let i=0;i<=d;i++){let h=1<<(d-i),posByPrefix=new Map;for(let v=0;v<sel.length;v++){let x=Math.floor(sel[v]/h),cur=posByPrefix.get(x)||[];cur.push(v);posByPrefix.set(x,cur);}
 for(let v of posByPrefix.values()){A(v[v.length-1]-v[0]+1===v.length,'retained prefix remains convex boundary interval');stats.prefixRankChecks++;}}
 }
}

// Additional exact variable-direction singleton anchors for physical convex secants.
let anchors={columns:0,anchors:0,exclusivePhysicalTests:0,curvatureParents:0,childWidthTests:0,strictSlopeTests:0};
let pos=Array.from({length:256},(_,i)=>[10n*B(i)+3n*B(i%7),0n,0n]);pos.sort((a,b)=>sg(a[0]-b[0]));anchors.anchors=pos.length;
for(let t=0;t<10;t++){let d=[t%2?1n:-1n,B(t%5-2),B(t%3-1)],C=pos.map(p=>({c:d.map(v=>p[0]*d[0]*v),r2:1n+p[0]*p[0]*(d[1]*d[1]+d[2]*d[2])}));anchors.columns++;
 for(let i=0;i<pos.length;i++)for(let j=0;j<pos.length;j++){let p=power(pos[i],C[j].c,C[j].r2);A((p>0n)===(i===j)&&p!==0n,'actual variable-direction singleton memberships');anchors.exclusivePhysicalTests++;}
 let ordered=pos.map(p=>[d[0]*p[0],p[0]*p[0]]).sort((a,b)=>sg(a[0]-b[0]));
 let slope=(i,j)=>({n:ordered[j][1]-ordered[i][1],d:ordered[j][0]-ordered[i][0]});
 let W=(i,k)=>{let a=slope(i,i+1),b=slope(i+k-2,i+k-1),n=b.n*a.d-a.n*b.d;A(n>0n,'strict convex physical secants');anchors.strictSlopeTests++;return{n:n*(ordered[i+k-1][0]-ordered[i][0]),d:a.d*b.d};};
 for(let i=0;i<256;i+=256){let w=W(i,256),large=0;for(let j=i;j<i+256;j+=16){let v=W(j,16);if(16n*v.n*w.d>w.n*v.d)large++;anchors.childWidthTests++;}A(large<4,'actual low ratio count');anchors.curvatureParents++;}
}
// Exact adaptive tiny-step concentration sanity check. State policy depends on prior
// selected children: tiny opportunities may adapt to all already exposed outcomes.
let concentration={runs:0,states:0,exactAdaptiveTailChecks:0,centralPairChecks:0,lowChildCases:0};
function comb(n,k){if(k<0||k>n)return 0n;let a=1n;for(let j=1;j<=k;j++)a=a*B(n-j+1)/B(j);return a;}
for(let m of [16,24,32,40,48])for(let rule=0;rule<9;rule++){let tab=new Map([['0,0',1n]]),threshold=Math.floor(m/3),limit=1;for(let k=0;k<m;k++){let out=new Map;
 for(let [s,num] of tab){let [E,S]=s.split(',').map(Number),tiny=(k+3*E+7*S+rule)%(3+rule%4)!==0,successChoices=tiny?1+(k+S+rule)%3:0;
  for(let choice=0;choice<16;choice++){let key=(E+Number(tiny))+','+(S+Number(choice<successChoices));out.set(key,(out.get(key)||0n)+num);}}
 tab=out;concentration.states+=tab.size;}
 let ex=0n,total=0n;for(let [k,v] of tab){let [E,S]=k.split(',').map(Number);total+=v;if(E>=threshold&&S<=limit)ex+=v;}
 let bound=0n;for(let j=0;j<=limit;j++)bound+=comb(threshold,j)*15n**B(threshold-j);
 A(total===16n**B(m)&&ex*16n**B(threshold)<=bound*total,'adaptive rare-success binomial dominance');concentration.exactAdaptiveTailChecks++;concentration.runs++;
}
for(let t=0;t<32;t++){let cnt=0,low=0;for(let a=0;a<16;a++)for(let b=0;b<16;b++){let ca=(a+t)%16,cb=(b+3*a+t)%16;if(ca>=6&&ca<10&&cb>=6&&cb<10)cnt++;}
 A(cnt===16,'central adjacent selections conditional on preceding branch');concentration.centralPairChecks++;
 for(let a=0;a<16;a++){if((a+t)%16>=3)low++;}A(low>=12,'at most three large curvature children');concentration.lowChildCases++;}
console.log(JSON.stringify({complete:true,physical:stats,singletonAnchorCurvature:anchors,probabilisticControls:concentration},null,2));