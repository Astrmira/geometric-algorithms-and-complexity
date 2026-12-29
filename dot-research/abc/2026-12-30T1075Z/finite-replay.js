function finitePhysical(){const D=10n**30n, out=[],C=(n,k)=>k===2?n*(n-1)/2:n*(n-1)*(n-2)/6;
for(let n=45;n<=95;n++)for(let k of [5,6,8]){let R=C(n,2)-4*n+10,old=Math.floor((10*(k-1)*C(n,2)-(5*k*k-5*k+2)*n+(k-2)*(3*k-5)*R+20)/6),B=5*(k-1)*C(n,2)-(5*k*k-13*k+6)*n+3*(C(k+2,3)+3*C(k+1,3)+C(k,3))-8*(C(k+1,2)+C(k,2))+3,oldHull=Math.min(old,Math.floor((B+(k-2)*(3*k-5)*R/2)/3)),b=n+k+(k-1)*C(n,2)-C(k+1,3)+C(k-1,2)*R,newM=b-(k*(k-1)+3),newHull=b-(n+k*(k-1)-1);out.push({n,k,old,oldHull,newM,newHull,exps:[old,oldHull,newM,newHull].map(m=>Math.ceil(k*m/n))})}
for(let k of [5,6,8]){let rows=out.filter(x=>x.k===k),need=new Set(rows.flatMap(x=>x.exps)),Mmax=Math.max(...need),V=new Map(),L=D,U=D,q=BigInt(k-1);for(let j=1n;j<=BigInt(Mmax);j++){let t=q*j;L=L*t/(t+1n);U=(U*t+t)/(t+1n);if(need.has(Number(j)))V.set(Number(j),[L,U])}for(let x of rows){x.omissions=x.exps.map(m=>{let [l,u]=V.get(m),a=(BigInt(x.n)*l+D-1n)/D,b=(BigInt(x.n)*u+D-1n)/D;if(a!==b)throw Error('Rounding interval');return Number(a)});x.H=x.omissions.map(a=>x.n-a)}}
return out}

if(typeof process!=='undefined')process.stdout.write(JSON.stringify(finitePhysical())+'\n')
