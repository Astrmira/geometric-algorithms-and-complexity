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
function geometry(){
 const ck=(x,m)=>{if(!x)throw Error(m)},seed0=697123;let seed=seed0;
 let rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(n*seed/4294967296)};
 const P0=[-10000,0],P1=[10000,0],dist=(x,y)=>(x[0]-y[0])**2+(x[1]-y[1])**2,ori=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
 const mul=(a,b)=>[a[0]*b[0]+a[1]*b[1],a[0]*b[1]+a[1]*b[0]-a[1]*b[1]];
 function sign(a){let x=2n*a[0]-a[1],y=a[1];if(x===0n)return y>0n?1:y<0n?-1:0;if(y===0n)return x>0n?1:-1;if(x>0n===y>0n)return x>0n?1:-1;return x*x>5n*y*y?(x>0n?1:-1):x*x<5n*y*y?(y>0n?1:-1):0}
 function high(a,b,c){a=BigInt(a);b=BigInt(b);c=BigInt(c);let z=[2n*c-a-b,-c];if(sign(z)<0)return true;let d=mul(z,z);return sign([4n*a*b-d[0],-d[1]])>0}
 function hull(P){P.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);function half(Q){let L=[];for(let p of Q){while(L.length>1&&ori(L.at(-2),L.at(-1),p)<=0)L.pop();L.push(p)}return L.slice(0,-1)}return half(P).concat(half(P.slice().reverse()))}
 const cross=(a,b,c,d)=>ori(a,b,c)*ori(a,b,d)<0&&ori(c,d,a)*ori(c,d,b)<0,s={localStocks:0,highWitnesses:0,actualFailedA:0,mixedRepairs:0,roofUpperRows:0,lowerDescendantChecks:0,genericStocks:0,singleResidualFeasible:0,crossingResiduals:0,actualHighWitnesses:0,forcedAT:0,actualRepairs:0};
 for(let j=0;j<200000;j++){
 let v=[2600+rnd(3600),5200+rnd(900)],p=v[0],h=v[1],E=1e8-p*p-h*h,q=rnd(201)-100,k=Math.floor((E-2*(10000*Math.abs(q)-p*q))/(2*h))-(rnd(35));if(k<=0)continue;let t=[q,-k];
 let w=[1+rnd(185),0];w[1]=Math.floor(h*(10000-w[0])/(10000-p))-rnd(60);if(w[1]<=0)continue;let X=[-14000+rnd(28001),rnd(17001)-8000],S=hull([P0,P1,v,t,w,X]);
 if(![P0,P1,v,t,w].every(x=>S.includes(x)))continue;
 let av=dist(P0,v),bv=dist(P1,v),at=dist(P0,t),bt=dist(P1,t),vt=dist(v,t),ab=dist(P0,P1);if(vt>Math.min(at,bt))continue;s.localStocks++;
 if(!high(av,bv,ab))continue;s.highWitnesses++;
 if(dist(t,w)<dist(P0,w))continue;s.actualFailedA++;
 ck(av>at&&bv<vt,'coarse geometry');ck(!high(at,bv,ab),'mixed simple');ck(!high(dist(P0,w),bv,ab),'roof mixed');s.mixedRepairs++;
 for(let x of S){if(x[0]>0&&x[1]>=0){ck(dist(w,x)<dist(P0,x),'upper row');s.roofUpperRows++}if(x!==t&&x!==P0&&x[1]<0&&dist(x,P0)<at&&dist(x,t)<=dist(x,P0)){ck(dist(x,t)<vt,'lower descendant');s.lowerDescendantChecks++}}
 }
 function inspect(P){
 let n=P.length,D=P.map(x=>P.map(y=>dist(x,y))),F=Array.from({length:n},()=>[]),seen=new Set;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(seen.has(D[i][j]))return;seen.add(D[i][j])}
 for(let i=0;i<n;i++){let j=-1;for(let k=0;k<n;k++)if(k!==i&&(j<0||D[i][k]<D[i][j]))j=k;if(!F[i].includes(j)){F[i].push(j);F[j].push(i)}}
 let R=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j&&!F[i].some(k=>D[k][j]<D[i][j]))R.push([i,j]);if(!R.length)return;
 let marked=[...new Set(R.map(x=>x[0]))];if(marked.length!==2)return;s.genericStocks++;
 let [a,b]=marked;if(F[a].includes(b)||R.some(([i,j])=>D[i===a?b:a][j]>=D[i][j]))return;s.singleResidualFeasible++;
 let edge;for(let i=0;i<n;i++)for(let j of F[i])if(i<j&&cross(P[a],P[b],P[i],P[j]))edge=[i,j];if(!edge)return;s.crossingResiduals++;
 let [v,t]=edge;if(D[v][t]!==Math.min(...D[t].filter((_,j)=>j!==t)))[v,t]=[t,v];
 ck(D[v][t]===Math.min(...D[t].filter((_,j)=>j!==t)),'nearest witness');
 let x=(i)=>(P[i][0]*2-P[a][0]-P[b][0])*(P[b][0]-P[a][0])+(P[i][1]*2-P[a][1]-P[b][1])*(P[b][1]-P[a][1]);
 if(x(v)<0)[a,b]=[b,a];let va=D[a][v],vb=D[b][v],ab=D[a][b],ta=D[a][t],tb=D[b][t],choice=[v,v];
 if(high(va,vb,ab)){
 s.actualHighWitnesses++;
 let w=-1;for(let j=0;j<n;j++)if(D[b][j]<D[a][j]&&D[t][j]>=D[a][j])w=j;
 if(w<0)choice=[t,v];else{ck(F[a].includes(t),'actual forced a-t');s.forcedAT++;if(x(t)>0){ck(!R.some(x=>x[0]===b),'no B deficit');choice=[v,-1]}else choice=[w,v]}
 }
 ck((choice[1]<0?D[a][choice[0]]<ab:!high(D[a][choice[0]],D[b][choice[1]],ab)),'sharp helper cost');
 ck(R.every(([i,j])=>{let k=i===a?choice[0]:choice[1];return k>=0&&D[k][j]<D[i][j]}),'paid actual');if(choice[1]>=0)ck(!cross(P[a],P[choice[0]],P[b],P[choice[1]]),'initial spokes plane');s.actualRepairs++;
 }
 let bases=[[[112,53],[20,37],[-110,0],[-98,-108],[-2,-59],[110,0]],[[-10000,0],[10000,0],[6500,5000],[-1,-3274],[1,14285],[10001,1]]];
 for(let j=0;j<25000;j++){let base=bases[rnd(bases.length)],scale=base===bases[0]?30:1,P=hull(base.map(x=>[scale*x[0]+rnd(101)-50,scale*x[1]+rnd(101)-50]));if(P.length===6)inspect(P)}
 for(let j=0;j<18000;j++){let P=hull(Array.from({length:6+rnd(8)},()=>[rnd(201)-100,rnd(201)-100]));if(P.length>=6)inspect(P)}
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
console.log(JSON.stringify({coarseDyadicRational:audit(),geometry:geometry(),algebra:algebra()},null,2))