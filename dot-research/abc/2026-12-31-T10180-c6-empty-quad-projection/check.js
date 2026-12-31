const abs=x=>x<0n?-x:x,sub=(a,b)=>a.map((x,i)=>x-b[i]),det=(a,b)=>a[0]*b[1]-a[1]*b[0];let checks=0;const ck=(x,m)=>{checks++;if(!x)throw Error(m+" "+checks)},records=[],tot={labels:0,lines:0,excludedLabels:0,strictConvexTriples:0};
for(let n=1;n<=5;n++){
 let R=17n,N=4**n,A=Array.from({length:n},(_,i)=>R**BigInt(i)),B=Array.from({length:n},(_,i)=>R**BigInt(n*i)),Xmax=3n*A.reduce((s,x)=>s+x,0n),D=4n*Xmax**3n;
 let W=Array.from({length:N},(_,w)=>Array.from({length:n},(_,i)=>(w>>(2*(n-1-i)))&3)),P=W.map(w=>[w.reduce((s,x,i)=>s+BigInt(x)*A[i],0n),w.reduce((s,x,i)=>s+BigInt(x)*B[i],0n)]),Q=P.map(([x,y])=>[D*x,D*y+x*x]);
 ck(new Set(P.map(x=>x[0].toString())).size===N,"distinct x base17");
 let lines=0,other=0,trips=0;
 for(let S=1;S<2**n;S++)for(let w=0;w<N;w++){
  let ds=W[w];if(ds.some((x,i)=>(S>>i&1)&&x!==0))continue;let E=[0,1,2,3].map(t=>ds.map((x,i)=>(S>>i&1)?t:x).reduce((s,x)=>4*s+x,0)),V=sub(P[E[1]],P[E[0]]);ck(V[0]>0n,"strict carrier x");
  for(let t=0;t<4;t++)ck(det(V,sub(P[E[t]],P[E[0]]))===0n,"four base collinear");
  for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)for(let c=b+1;c<4;c++){ck(det(sub(Q[E[b]],Q[E[a]]),sub(Q[E[c]],Q[E[a]]))>0n,"strict parabola orientation");trips++}
  let H=E.map(w=>det(V,sub(Q[w],[D*P[E[0]][0],D*P[E[0]][1]]))),lo=H.reduce((a,b)=>a<b?a:b),hi=H.reduce((a,b)=>a>b?a:b);
  for(let v=0;v<N;v++)if(!E.includes(v)){let x=det(V,sub(P[v],P[E[0]]));ck(x!==0n,"no off-label collinear");let y=det(V,sub(Q[v],[D*P[E[0]][0],D*P[E[0]][1]]));ck(y<lo||y>hi,"off-label outside convex quad");other++}
  lines++;
 }
 ck(lines===5**n-4**n,"line count");records.push({n,labels:N,lines,excludedLabels:other,strictConvexTriples:trips,coordinateDenominator:String(D)});
 tot.labels+=N;tot.lines+=lines;tot.excludedLabels+=other;tot.strictConvexTriples+=trips;
}
console.log(JSON.stringify({records,tot,checks},null,2));