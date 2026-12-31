function audit(){
 const N=10000n,A=138n,B=100n,DD=A*B*N*N,ck=(x,m)=>{if(!x)throw Error(m)},s={cells:0,outside:0,active:0,e0negative:0,mBound:0,hBound:0,kBound:0};
 for(let l=0n;l<N;l++){let u=l+1n,E=A*(2n*B-A)*N*N-B*B*l*l,H=(A-B)*(A*N*N-B*u*u);
 s.cells++;if(E<=0n){s.e0negative++;continue}
 ck(H>0n&&u<N,'bounds');let den=4n*H*DD*(N-u),num=4n*H*N*E+(N-u)*E*E;ck(200n*num<207n*den,'M<.035');s.mBound++;
 if(u<=2600n||l>=6400n){ck(num<=den,'outside failure region');s.outside++;continue}
 if(num<=den)continue;s.active++;
 ck(10000n*E*E<9216n*H*DD,'k<.48');s.kBound++;
 // h²=.37 gives M negative uniformly, hence h²<.37.
 let X=37n*N*N,Y=63n*N*N-100n*l*l,den2=4n*X*100n*N*N*(N-u),num2=4n*X*N*Y+(N-u)*Y*Y;ck(num2<den2,'h²<.37');s.hBound++;
 }
 return s
}
function algebra(){
 // Exact Q(p0), p0²=1−p0, B=2−p0.
 const z=[0n,0n],A=(a,b=0)=>[BigInt(a),BigInt(b)],add=(x,y)=>[x[0]+y[0],x[1]+y[1]],neg=x=>[-x[0],-x[1]],sub=(a,b)=>add(a,neg(b)),mul=(x,y)=>[x[0]*y[0]+x[1]*y[1],x[0]*y[1]+x[1]*y[0]-x[1]*y[1]],sum=xs=>xs.reduce(add,z),B=A(2,-1),p=A(0,1),B2=mul(B,B);
 const ck=(x,m)=>{if(x[0]||x[1])throw Error(m)};
 ck(sum([B2,mul(A(-5),B),A(5)]),'B equation');
 ck(sum([mul(mul(p,p),p),mul(sub(A(3),mul(A(2),B)),mul(p,p)),mul(mul(B,sub(B,A(2))),p),mul(B,sub(mul(A(3),B),A(4)))]),'G(p0)');
 // Symbolic expansion of the roof-cost numerator in u over Q(p0).
 const P=(...x)=>x,pa=(p,q)=>Array.from({length:Math.max(p.length,q.length)},(_,i)=>add(p[i]||z,q[i]||z)),pn=p=>p.map(neg),ps=(p,q)=>pa(p,pn(q));
 const pm=(p,q)=>{let r=Array.from({length:p.length+q.length-1},()=>z);for(let i=0;i<p.length;i++)for(let j=0;j<q.length;j++)r[i+j]=add(r[i+j],mul(p[i],q[j]));return r};
 let U=P(z,A(1)),U2=pm(U,U),A4B=mul(A(4),B),D=pm(P(A4B),ps(U,P(A(1)))),X=ps(P(A4B),U2),Y=ps(U2,D),Z=ps(pm(P(A(2)),U2),D),L=pa(pm(P(A(4)),pm(X,Y)),pm(Z,Z));
 let T=pm(P(mul(A(16),B)),pa(U2,pm(P(B),pm(ps(U,P(A(1))),ps(U,P(A(5)))))));
 for(let i=0;i<Math.max(L.length,T.length);i++)ck(sub(L[i]||z,T[i]||z),'roof identity');
 return {identities:2,roofCoefficients:Math.max(L.length,T.length)}
}
function constants(){
 let n=0;const ck=(x,m)=>{if(!x)throw Error(m);n++};
 // Every check below is rational integer arithmetic after common denominator cancellation.
 ck(98n*98n-350n===9254n,'L bound'); // units 1e-4
 ck(2n*18n*1000n-18n*18n>35000n,'Q<.018');
 ck(2n*30n*138n+30n*30n+2n*2n<10000n,'k>.30'); 
 // h²<.37, r<.018; H_w>.8, z=H/(1+r)>.78
 ck(800n*1000n>780n*1018n,'ratio >.78');
 ck(4n*66n*66n*10000n>(10000n+12n*12n)*(10000n+78n*78n),'cone inequality at .78');
 ck(4n*78n*78n>10000n+78n*78n,'positive quadrant lower');
 ck(40000n>10000n+138n*138n,'positive quadrant upper aspect');
 // lower-neighbor c bound 2q + .74/.98(.035+q²−2q) at q=.018 <.036
 const N=1000000n,Q=18000n,m=35000n;
 ck(2n*Q*98n*N+74n*(m*N+Q*Q-2n*Q*N)<36000n*98n*N,'deep c bound');
 ck(36n*100n===12n*300n,'cone .12');
 ck(115n*1000n<384n*300n,'shallow |ar| bound');
 ck(96n*96n<9254n,'X distance');
 ck(62n*1000000n+69n*162n<69n*900000n,'shallow roof score');
 ck(40000n<138n*(100n+190n),'W²<1.9');
 ck(138n*138n>190n*100n,'W<1.38');
 return {rationalChecks:n}
}
function exactTieGeometry(){
 const ck=(x,m)=>{if(!x)throw Error(m)},stats={rationalCircleBanks:0,physicalStocks:0,highWitness:0,failA:0,localTieNeighbors:0,lowerLeftCone:0,deepCone:0,shallowTie:0,shallowTargets:0,shallowCandidateTests:0,conePairTests:0,exactTiedNearest:0,qPositive:0,qNegative:0};
 const K=10000000n, M=1000000n;
 function root(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2)),y=(x+n/x)>>1n;while(y<x){x=y;y=(x+n/x)>>1n}return x}
 const rr=x=>BigInt(Math.round(x*Number(K))),point=(a,b)=>[rr(a),rr(b),K],Rnum=(q,k)=>root((K-(q<0n?-q:q))**2n+k*k)-3n;
 function ring(q,k,R,x,y){let angle=Math.atan2(y+Number(k)/Number(K),x-Number(q)/Number(K)),J=BigInt(Math.round(Math.tan(angle/2)*Number(M))),D=M*M+J*J;return [q*D+R*(M*M-J*J),-k*D+R*2n*M*J,K*D]}
 const cmpR=(a,b,da,db)=>a*db-b*da,px=v=>Number(v[0])/Number(v[2]),py=v=>Number(v[1])/Number(v[2]);
 const p0=point(-1,0),p1=point(1,0),B=(5-Math.sqrt(5))/2;
 const mul=(a,b)=>[a[0]*b[0]+a[1]*b[1],a[0]*b[1]+a[1]*b[0]-a[1]*b[1]];
 function sg(a){let x=2n*a[0]-a[1],y=a[1];if(x===0n)return y>0n?1:y<0n?-1:0;if(y===0n)return x>0n?1:-1;if(x>0n===y>0n)return x>0n?1:-1;return x*x>5n*y*y?(x>0n?1:-1):x*x<5n*y*y?(y>0n?1:-1):0}
 function high(a,b,c){let z=[2n*c-a-b,-c];if(sg(z)<0)return true;let d=mul(z,z);return sg([4n*a*b-d[0],-d[1]])>0}
 const ds=(a,b)=>(a[0]-b[0])**2n+(a[1]-b[1])**2n,ori=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
 function hull(P){P=P.slice().sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:a[1]<b[1]?-1:a[1]>b[1]?1:0);function half(Q){let L=[];for(let p of Q){while(L.length>1&&ori(L.at(-2),L.at(-1),p)<=0n)L.pop();L.push(p)}return L.slice(0,-1)}return half(P).concat(half(P.slice().reverse()))}
 for(let pp=29;pp<=61;pp++)for(let q0 of [-.0009,-.0003,.0003,.0009])for(let off of [.0004,.001]){
 let p=pp/100,h=Math.sqrt((B-1)*(1-p*p/B))+off,q=rr(q0),k0=(1-p*p-h*h-2*(Math.abs(q0)-p*q0)-.00004)/(2*h),k=rr(k0),R=Rnum(q,k),t=[q,-k,K],v=ring(q,k,R,p,h),vx=px(v),vy=py(v);
 let w=point(.0002,vy*(1-.0002)/(1-vx)-.00005),rmag=Number(R)/Number(K),kk=Number(k)/Number(K);
 for(let depth of [.0002,.001,.003,.01,2*kk-.003,2*kk-.001,2*kk+.0002]){
 let dy=kk-depth;if(Math.abs(dy)>=rmag)continue;let x=q0-Math.sqrt(rmag*rmag-dy*dy),r=ring(q,k,R,x,-depth);
 // Add true t-circle lower-right targets with shallower or deeper depth, and some upper control sites.
 for(let Y of [.1,kk*.9,2*kk-.001,null]){
 let z=null;if(Y!==null){let zdy=kk-Y;if(Math.abs(zdy)>=rmag)continue;let zx=q0+Math.sqrt(rmag*rmag-zdy*zdy);z=ring(q,k,R,zx,-Y)}
 for(let extra of [null,point(-.7,.5),point(-1.02,.3),point(-.4,.91)]){
 let raw=[p0,p1,v,t,w,r,...(z?[z]:[]),...(extra?[extra]:[])];stats.rationalCircleBanks++;
 let denom=raw.reduce((d,p)=>d*p[2],1n),P=raw.map(p=>[p[0]*(denom/p[2]),p[1]*(denom/p[2])]),[a,b,vv,tt,ww,rrr,zz]=P,H=hull(P);if(!P.every(p=>H.includes(p)))continue;
 let L=ds(vv,tt);if(P.some(x=>x!==tt&&ds(x,tt)<L))continue;ck(ds(rrr,tt)===L&&(!z||ds(zz,tt)===L),'true circle ties');stats.physicalStocks++;
 if(!high(ds(a,vv),ds(b,vv),ds(a,b)))continue;stats.highWitness++;
 if(ds(tt,ww)<ds(a,ww))continue;stats.failA++;stats.exactTiedNearest+=z?3:2;ck(!high(ds(a,ww),ds(b,vv),ds(a,b)),'gold mixed');
 let bad=P.filter(z=>z[0]>0n&&ds(tt,z)>=ds(a,z));for(let z of bad){ck(z[1]>0n,'failed upper');ck(50n*z[1]>40n*denom,'H>.8')}
 if(tt[0]>0n)stats.qPositive++;else stats.qNegative++;
 // Any lower left point forces forward upper directions.
 if(P.some(x=>x[1]<0n&&x[0]<-denom)){stats.lowerLeftCone++;for(let x of P)if(x[1]>0n){ck(x[0]>-denom,'upper quadrant');for(let z of bad)if(ds(a,x)<=ds(a,z)){ck(ds(x,z)<ds(a,z),'cone quadrant');stats.conePairTests++}}}
 // Opposite side branches for any actual lower t-nearest improving neighbor.
 for(let y of (z?[rrr,zz]:[rrr])){
 if(ds(y,a)>=ds(tt,a)||y[0]<-denom||tt[0]<=0n)continue;stats.localTieNeighbors++;let c=y[0]+denom,l=-y[1],K0=-tt[1];
 if(l<=K0){stats.shallowTie++;ck(1000n*1000n*ds(a,y)<384n*384n*denom*denom,'shallow tie small');for(let u of P)if(u!==a&&ds(u,y)<ds(a,y)&&ds(u,tt)>=ds(a,tt)){if(u[1]<0n&&u[0]<-denom)continue;ck(u[1]>0n&&u[0]>-denom,'shallow helper quadrant');for(let z of bad){ck(ds(u,z)<ds(a,z),'shallow helper pays');stats.shallowCandidateTests++}}}
 else{stats.deepCone++;ck(100n*c<12n*l,'deep cone');for(let u of P)if(u[1]>0n){ck(100n*(u[0]+denom)>-12n*u[1],'upper cone');for(let z of bad)if(ds(a,u)<=ds(a,z)){ck(ds(u,z)<ds(a,z),'deep cone pays');stats.conePairTests++}}}
 }
 for(let x of P)if(x!==tt&&x[0]>0n&&x[1]<=0n&&x[1]>=tt[1]){ck(ds(x,ww)<ds(x,a),'shallow lower covered');stats.shallowTargets++}
 }
 }
 }
 }
 return stats
}

function allDemandTieBanks(){
 let seed=591287,rd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(n*seed/4294967296)},ck=(x,m)=>{if(!x)throw Error(m)},s={stocks:0,nearestTies:0,singleEdgeFeasible:0,tiedCrossingCases:0,allCrossingCases:0,actualSharpRepair:0};
 const ds=(a,b)=>(a[0]-b[0])**2n+(a[1]-b[1])**2n,ori=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),cross=(a,b,c,d)=>ori(a,b,c)*ori(a,b,d)<0n&&ori(c,d,a)*ori(c,d,b)<0n;
 function hull(P){let S=P.slice().sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:a[1]<b[1]?-1:a[1]>b[1]?1:0);function half(Q){let L=[];for(let p of Q){while(L.length>1&&ori(L.at(-2),L.at(-1),p)<=0n)L.pop();L.push(p)}return L.slice(0,-1)}return half(S).concat(half(S.slice().reverse()))}
 const mul=(a,b)=>[a[0]*b[0]+a[1]*b[1],a[0]*b[1]+a[1]*b[0]-a[1]*b[1]];
 function sg(a){let x=2n*a[0]-a[1],y=a[1];if(x===0n)return y>0n?1:y<0n?-1:0;if(y===0n)return x>0n?1:-1;if(x>0n===y>0n)return x>0n?1:-1;return x*x>5n*y*y?(x>0n?1:-1):x*x<5n*y*y?(y>0n?1:-1):0}
 function high(a,b,c){let z=[2n*c-a-b,-c];if(sg(z)<0)return true;let d=mul(z,z);return sg([4n*a*b-d[0],-d[1]])>0}
 for(let bank=0;bank<60000;bank++){
 let P=hull(Array.from({length:5+rd(10)},()=>[BigInt(rd(17)-8),BigInt(rd(17)-8)])),n=P.length;if(n<5)continue;s.stocks++;
 let D=P.map(x=>P.map(y=>ds(x,y))),F=Array.from({length:n},()=>[]),tie=false;
 for(let i=0;i<n;i++){let min=null,J=[];for(let j=0;j<n;j++)if(j!==i&&(min===null||D[i][j]<=min)){if(min===null||D[i][j]<min){min=D[i][j];J=[]}J.push(j)}if(J.length>1)tie=true;for(let j of J)if(!F[i].includes(j)){F[i].push(j);F[j].push(i)}}if(tie)s.nearestTies++;
 let R=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j&&!F[i].some(k=>D[k][j]<D[i][j]))R.push([i,j]);if(!R.length||new Set(R.map(x=>x[0])).size>2)continue;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){
 if(F[a].includes(b)||R.some(([i,j])=>i!==a&&i!==b||D[i===a?b:a][j]>=D[i][j]))continue;s.singleEdgeFeasible++;
 let E=[];for(let i=0;i<n;i++)for(let j of F[i])if(i<j)E.push([i,j]);if(!E.some(([i,j])=>cross(P[a],P[b],P[i],P[j])))continue;s.allCrossingCases++;if(tie)s.tiedCrossingCases++;
 let A=R.filter(x=>x[0]===a),B=R.filter(x=>x[0]===b),Ca=A.length?P.map((_,i)=>i).filter(i=>i!==a&&i!==b&&A.every(([_,j])=>D[i][j]<D[a][j])):[a],Cb=B.length?P.map((_,i)=>i).filter(i=>i!==a&&i!==b&&B.every(([_,j])=>D[i][j]<D[b][j])):[b];let pass=false;
 for(let i of Ca)for(let j of Cb)if(!cross(P[a],P[i],P[b],P[j])&&!high(D[a][i],D[b][j],D[a][b]))pass=true;
 ck(pass,'physical crossing repair');s.actualSharpRepair++;
 }
 }
 return s
}
console.log(JSON.stringify({coarseRational:audit(),algebra:algebra(),constants:constants(),exactTiedPhysical:exactTieGeometry(),allDemand:allDemandTieBanks()},null,2))