function run(){
 const ck=(x,m)=>{if(!x)throw Error(m)};
 const Z=[0n,0n],add=(x,y)=>[x[0]+y[0],x[1]+y[1]],neg=x=>[-x[0],-x[1]],sub=(x,y)=>add(x,neg(y)),mul=(x,y)=>[x[0]*y[0]+x[1]*y[1],x[0]*y[1]+x[1]*y[0]-x[1]*y[1]],sc=(x,c)=>[x[0]*BigInt(c),x[1]*BigInt(c)];
 function sgn(z){let a=2n*z[0]-z[1],b=z[1];if(a===0n)return b>0n?1:b<0n?-1:0;if(b===0n)return a>0n?1:-1;if(a>0n===b>0n)return a>0n?1:-1;let k=a*a-5n*b*b;return k>0n?(a>0n?1:-1):k<0n?(b>0n?1:-1):0}
 const abs=x=>sgn(x)<0?neg(x):x;
 const A=(x,y=0)=>[BigInt(x),BigInt(y)],poly=(...v)=>v.map(x=>Array.isArray(x)?A(...x):A(x)),pa=(p,q)=>Array.from({length:Math.max(p.length,q.length)},(_,i)=>add(p[i]||Z,q[i]||Z)),pn=p=>p.map(neg),ps=(p,q)=>pa(p,pn(q));
 function pm(p,q){let r=Array.from({length:p.length+q.length-1},()=>Z);for(let i=0;i<p.length;i++)for(let j=0;j<q.length;j++)r[i+j]=add(r[i+j],mul(p[i],q[j]));return r}
 let stats={orientation:0,distancePairs:0,leadingTerms:0,maxTailDegree:0,allRows:0,unpaid:0,feasibleResidualSets:0,planeResidualSets:0,limitIdentities:0};
 // Coords in Q(p), all scaled by 60; actual y multiplied by sqrt((7+4p)/5).
 let P=[[poly(-60),poly(0)],[poly(60),poly(0)],[poly([0,60],60),poly([60,-60],-45)],[poly(0,0,-60),poly([60,-120],-20)],[poly(0,0,60),poly(60,36)],[poly(60,0,0,60),poly(0,0,0,60)]],D=P.map((x,i)=>P.map((y,j)=>{let dx=ps(x[0],y[0]),dy=ps(x[1],y[1]);return pa(pm(poly(5),pm(dx,dx)),pm(poly([7,4]),pm(dy,dy)))}));
 function first(Q){let i=Q.findIndex(x=>sgn(x));ck(i>=0,'zero polynomial');let s=sgn(Q[i]),T=10000n,deg=Q.length-i-1,b=sc(abs(Q[i]),T**BigInt(deg));for(let j=1;j<=deg;j++)b=sub(b,sc(abs(Q[i+j]),T**BigInt(deg-j)));ck(sgn(b)>0,'tail sign not uniform');stats.leadingTerms++;stats.maxTailDegree=Math.max(stats.maxTailDegree,deg);return s}
 let E=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)E.push([i,j]);
 E.sort((x,y)=>first(ps(D[x[0]][x[1]],D[y[0]][y[1]])));
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){let x=E[i],y=E[j];ck(first(ps(D[x[0]][x[1]],D[y[0]][y[1]]))<0,'distance sort');stats.distancePairs++}
 const ord=[0,3,1,5,2,4];for(let a=0;a<6;a++)for(let b=a+1;b<6;b++)for(let c=b+1;c<6;c++){let x=P[ord[a]],y=P[ord[b]],z=P[ord[c]],q=ps(pm(ps(y[0],x[0]),ps(z[1],x[1])),pm(ps(y[1],x[1]),ps(z[0],x[0])));ck(first(q)>0,'convex');stats.orientation++}
 const rank=Array.from({length:6},()=>Array(6).fill(-1));E.forEach(([i,j],q)=>rank[i][j]=rank[j][i]=q);
 const nn=rank.map((D,i)=>D.reduce((a,x,j)=>i!==j&&(a===i||x<D[a])?j:a,i));
 const F=new Set(nn.map((j,i)=>Math.min(i,j)+''+Math.max(i,j)));
 const paid=(i,j,G)=>[...G].some(e=>{let a=+e[0],b=+e[1],k=i===a?b:i===b?a:-1;return k>=0&&rank[j][k]<rank[j][i]});
 let R=[];for(let i=0;i<6;i++)for(let j=0;j<6;j++)if(i!==j){stats.allRows++;if(!paid(i,j,F)){R.push(i+''+j);stats.unpaid++;ck(paid(i,j,new Set([...F,'01'])),'one edge fail')}}
 ck(JSON.stringify(R)===JSON.stringify(['04','10','13']),'row list');
 ck([...F].sort().join(' ')==='03 15 23 24 25','forced');
 const crossing=(e,f)=>{let [a,b]=e.split('').map(x=>ord.indexOf(+x)).sort((a,b)=>a-b),[c,d]=f.split('').map(x=>ord.indexOf(+x)).sort((a,b)=>a-b);return a<c&&c<b&&b<d||c<a&&a<d&&d<b};
 ck(crossing('01','23'),'actual blocked');
 let H=new Set([...F,'02','12']);for(let i=0;i<6;i++)for(let j=0;j<6;j++)if(i!==j)ck(paid(i,j,H),'plane candidate rows');
 for(let a of H)for(let b of H)ck(!crossing(a,b),'plane candidate crossing');
 ck(rank[0][2]<rank[0][4]&&rank[0][2]<rank[0][5]&&rank[1][2]<rank[1][3]&&rank[1][2]<rank[1][4],'minimum spokes');
 // Lowest pair has > |AB| by limit gap; use exact Q(p) elementary lower 1.16 on the interval via distances |av|>1.70, |bv|>.64.
 ck(first(ps(pm(poly(10000),D[0][2]),poly(5*3600*170*170)))>0,'av>1.7');
 ck(first(ps(pm(poly(10000),D[1][2]),poly(5*3600*64*64)))>0,'bv>.64');
 // Exhaust actual all residual sets independent of cost argument.
 const rem=E.map(x=>x.join('')).filter(e=>!F.has(e));for(let mask=0;mask<1<<rem.length;mask++){let G=new Set(F);rem.forEach((x,i)=>{if(mask>>i&1)G.add(x)});let ok=true;for(let i=0;i<6;i++)for(let j=0;j<6;j++)if(i!==j&&!paid(i,j,G))ok=false;if(!ok)continue;stats.feasibleResidualSets++;if([...G].every(e=>[...G].every(f=>!crossing(e,f)))){stats.planeResidualSets++;ck(G.has('01')===false&&[...G].some(x=>x[0]==='0'&&!F.has(x))&&[...G].some(x=>x.includes('1')&&!F.has(x)),'plane both sources')}}
 // D includes 5*60². Verify A=(2+p)B in length and normalized limiting L²=2−p.
 const a0=D[0][2][0],b0=D[1][2][0],r=A(2,1),t=A(3,1);
 ck(sgn(sub(a0,mul(mul(r,r),b0)))===0,'length limit ratio');
 ck(sgn(sub(mul(mul(t,t),b0),sc(A(2,-1),4*5*3600)))===0,'golden squared limit');stats.limitIdentities=2;
 return {stats,distanceOrder:E.map(x=>x.join('')),nn,forced:[...F].sort(),rows:R}
}
console.log(JSON.stringify(run(),null,2))