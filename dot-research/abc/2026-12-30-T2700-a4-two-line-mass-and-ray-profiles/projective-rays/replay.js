function replay(){
 const A=(x,m)=>{if(!x)throw Error(m)},P=[[-1,0,0],[1,0,0],[0,-1,-2],[0,1,-2]],V=[[1,0],[1,0],[0,1],[0,1]],r=[0,-1,0,0];
 const full=[[0,2,-4,-4,-2],[0,3,-4,4,-2],[1,2,4,-4,-2],[1,3,4,4,-2],[2,3,0,0,-1]],single=[[0,-4,0,-3],[1,4,0,-3],[2,0,-4,-3],[3,0,4,-3]];
 function construct(a,b){A(a>=b&&b>=1,'sorted ray counts');let N=2*(a+b),L=BigInt(1000*N),K=L*L,Q=[],G=Array.from({length:4},()=>[]),counts=[a,a,b,b];for(let i=0;i<4;i++)for(let k=0;k<counts[i];k++){let t=BigInt(k),p=P[i],v=V[i];G[i].push(Q.length);Q.push({i,k,x:BigInt(p[0])*K+t*BigInt(v[0])*L,y:BigInt(p[1])*K+t*BigInt(v[1])*L,z:BigInt(p[2])*K+BigInt(r[i])*t*L+t*t})}
 let pairs=0,planes=0,signs=0,max=0;
 function check(evalR,expected){let c=0;for(let i=0;i<Q.length;i++){let z=evalR(Q[i]);A(z!==0n,'strict');A((z<0n)===expected(Q[i],i),'actual mask');if(z<0n)c++;signs++;}A(c<=a+b+1,'budget');max=Math.max(max,c);planes++;}
 function ordinary(al,be,c,M){check(q=>q.z-BigInt(al)*q.x-BigInt(be)*q.y-BigInt(c)*K,q=>Boolean(M&(1<<q.i)));}
 for(let [i,j,al,be,c]of full){ordinary(al,be,c,(1<<i)|(1<<j));pairs+=counts[i]*counts[j];}
 for(let [i,al,be,c]of single){ordinary(al,be,c,1<<i);pairs+=counts[i]*(counts[i]-1)/2;}
 let p=P[1];for(let k of G[1]){let t=BigInt(Q[k].k),snx=-L+2n*t,sny=-4n*L;check(q=>2n*L*(q.z-BigInt(p[2])*K)-2n*snx*(q.x-BigInt(p[0])*K)-2n*sny*(q.y-BigInt(p[1])*K)+(2n*t*t-1n)*L,(q,j)=>j===k||q.i===0||q.i===2);}
 pairs+=a*a;A(pairs===N*(N-1)/2&&max===a+b+1,'complete sharp masks');return{a,b,N,pairs,planes,signs,max};
 }
 let stocks=[];for(let a=1;a<=18;a++)for(let b=1;b<=a;b++)stocks.push(construct(a,b));stocks.push(construct(100,35));
 // Independent exact projective trace transfer. Parallel chart P=(X,Y,Z), X>0, Y in {0,1}.
 // Original chart (x,y,z)=(1/X,Y/X,Z/X). Original cap z<=s + c0*x + cY*y.
 let seed=18274;function rnd(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%k}
 let proj=[];for(let t=0;t<20;t++){let n=5+rnd(8),P=Array.from({length:n},(_,i)=>[1+rnd(20),i%2,rnd(31)-15]),checks=0,strict=0;
 for(let q=0;q<60;q++){let s=rnd(15)-7,c0=rnd(21)-10,cY=rnd(17)-8;for(let [X,Y,Z]of P){let X0=BigInt(X),Y0=BigInt(Y),Z0=BigInt(Z),left=Z0-BigInt(s)*X0-BigInt(c0)-BigInt(cY)*Y0;
 // homogeneous original residual denominator X0: z - s - c0*x - cY*y
 const Q=(a,b=1n)=>[a,b];const mul=(u,v)=>[u[0]*v[0],u[1]*v[1]];const sub=(u,v)=>[u[0]*v[1]-u[1]*v[0],u[1]*v[1]];
 let x=Q(1n,X0),y=Q(Y0,X0),z=Q(Z0,X0);let residual=sub(sub(sub(z,Q(BigInt(s))),mul(Q(BigInt(c0)),x)),mul(Q(BigInt(cY)),y));
 A(residual[1]>0n&&(left<0n)===(residual[0]<0n)&&(left===0n)===(residual[0]===0n),'positive denominator preserves all signs');
 A(x[1]===X0*x[0]&&y[0]*x[1]===Y0*y[1]*x[0]&&z[0]*x[1]===Z0*z[1]*x[0],'exact inverse');
 checks++;if(left!==0n)strict++;}}
 proj.push({n,checks,strict});}
 return {P,V,r,stocks,proj,totals:{stocks:stocks.length,pairs:stocks.reduce((s,x)=>s+x.pairs,0),planes:stocks.reduce((s,x)=>s+x.planes,0),signs:stocks.reduce((s,x)=>s+x.signs,0),projectiveSigns:proj.reduce((s,x)=>s+x.checks,0)}};
}
if(typeof module!=='undefined'&&typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(replay(),null,2));