const abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a),lcm=(a,b)=>a/gcd(a,b)*b,scale=(a,t)=>a.map(x=>x*t),sub=(a,b)=>a.map((x,i)=>x-b[i]),add=(a,b)=>a.map((x,i)=>x+b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],det=(a,b,c)=>dot(cross(a,b),c),norm=a=>{let g=a.reduce(gcd,0n)||1n;return a.map(x=>x/g)},det2=(a,b)=>a[0]*b[1]-a[1]*b[0];
let checks=0;const ck=(x,m)=>{checks++;if(!x)throw Error(m+" "+checks)};
function sep(G){let n=[0n,0n,0n];for(let i=0;i<G.length;i++)for(let j=i+1;j<G.length;j++){let w=norm(cross(G[i],G[j]));if(w.every(x=>x===0n))continue;for(let e of [1n,-1n]){let v=scale(w,e);if(G.every(g=>dot(v,g)>=0n))n=add(n,v)}}return G.every(g=>dot(n,g)>0n)?n:null}
let records=[],tot={stocks:0,points:0,cells:0,properPairs:0,deletedLifts:0,facetChecks:0,strictSupport:0,negativeCycleEdges:0};
for(let m=3;m<=20;m++){
 let T=[[0n,1n],...Array.from({length:m-3},(_,i)=>[BigInt(i+1),BigInt(m-2)]),[2n,1n],[-2n,1n]],N=T.map(([a,b])=>[b*b-a*a,2n*a*b,b*b+a*a]),D=N.map(x=>x[2]).reduce(lcm,1n),U=N.map(([x,y,q])=>[x*(D/q),y*(D/q)]);
 ck(U.length===m&&new Set(U.map(x=>x.join(","))).size===m,"ray count");for(let u of U)ck(dot(u,u)===D*D,"unit");
 for(let i=0;i<m;i++)ck(det2(U[i],U[(i+1)%m])>0n,"successive gaps < pi");
 let P=[[0n,0n,0n]],L=[];for(let i=0;i<m;i++){let j=(i+1)%m;P.push([...U[i],-D],[...U[j],D],[...add(U[i],U[j]),D]);L.push([0,3*i+1,3*i+2,3*i+3])}
 ck(P.length===3*m+1&&new Set(P.map(x=>x.join(","))).size===P.length,"distinct");
 for(let e of L)ck(det(...e.slice(1).map(w=>P[w]))!==0n,"nonzero volume");
 for(let i=0;i<m;i++)for(let j=i+1;j<m;j++){let G=[...L[i].slice(1).map(w=>norm(P[w])),...L[j].slice(1).map(w=>norm(scale(P[w],-1n)))],n=sep(G);ck(!!n&&G.every(g=>dot(n,g)>0n),"all proper");tot.properPairs++}
 let base=[0,m-2,m-1],intSum=[0n,0n,0n];for(let i of base){let w=i===0?6n:5n;intSum=add(intSum,scale(P[3*i+1],w));let prev=(i+m-1)%m;intSum=add(intSum,scale(P[3*prev+2],w))}
 ck(intSum.every(x=>x===0n),"positive interior combination");ck(det(P[1],P[3*(m-2)+1],P[3*(m-1)+1])!==0n,"interior span");
 for(let i=0;i<m;i++){let j=(i+1)%m;ck(sub(P[3*i+2],P[3*j+1]).join(",")===[0n,0n,2n*D].join(","),"common vertical cycle edge");tot.negativeCycleEdges++}
 let dens=U.map((u,i)=>det2(u,U[(i+1)%m])),A=dens.reduce(lcm,1n),alpha=U.map(([x,y],i)=>{let [xx,yy]=U[(i+1)%m],g=A/dens[i];return [D*(yy-y)*g,D*(x-xx)*g]});
 // Check exact polygon support conditions for all projected rays.
 for(let i=0;i<m;i++)for(let j=0;j<m;j++){let v=dot(alpha[i],U[j]),r=A*D;
  ck(j===i||j===(i+1)%m?v===r:v<r,"polygon tangent vertex");
 }
 let maxM=0n,strict=0;
 for(let del=0;del<m;del++){
  let S=Array.from({length:m-1},(_,k)=>(del+k+1)%m),c=Array(m).fill(0n);S.forEach((i,k)=>c[i]=BigInt(m-1-k));
  let M=1n;for(let i of S)for(let j of S)if(i!==j)for(let v of L[i].slice(1)){
   let gap=dot(sub(alpha[i],alpha[j]),P[v].slice(0,2)),tail=A*(c[i]-c[j])*P[v][2];ck(gap>=0n,"planar support gap");
   if(gap===0n)ck(tail>0n,"remaining directed cycle edge");else if(tail<=0n){let b=(-tail)/gap+1n;if(b>M)M=b}
  }
  if(M>maxM)maxM=M;
  let f=(i,v)=>M*dot(alpha[i],P[v].slice(0,2))+A*c[i]*P[v][2],heights=P.map((_,v)=>v===0?0n:S.includes(Math.floor((v-1)/3))?f(Math.floor((v-1)/3),v):S.map(i=>f(i,v)).reduce((a,b)=>a>b?a:b)+1n);
  for(let i of S){for(let v=0;v<P.length;v++){let hit=L[i].includes(v),diff=heights[v]-f(i,v);ck(hit?diff===0n:diff>0n,"strict lower facet");if(!hit){strict++;tot.strictSupport++}}tot.facetChecks++}
  tot.deletedLifts++;
 }
 tot.stocks++;tot.points+=P.length;tot.cells+=m;
 records.push({m,points:P.length,properPairs:m*(m-1)/2,deletedLifts:m,strictSupport:strict,maxM:String(maxM),coordinateDenominator:String(D),gradientDenominator:String(A)})
}
console.log(JSON.stringify({records,tot,checks},null,2));