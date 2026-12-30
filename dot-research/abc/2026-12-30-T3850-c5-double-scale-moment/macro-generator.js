
function hierarchicalMacro(g,D){
 assert(g%2===0&&g>=6,'at least three tight macro pairs');D=BigInt(D);let m=g/2,P=[],Pq=[],dirs=[];for(let i=0;i<g;i++){let j=BigInt(Math.floor(i/2)+1),b=BigInt(i%2),t=j*D+b;P.push([t*D*D,t*t*D,t*t*t]);Pq.push(Q(t,D));}
 for(let i=0;i<g;i++){let s=Pq[i],t=Pq[i^1],u=sub(t,s),G=add(Q(1),add(mul(add(t,s),add(t,s)),mul(add(add(mul(t,t),mul(t,s)),mul(s,s)),add(add(mul(t,t),mul(t,s)),mul(s,s))))),others=Array.from({length:m},(_,j)=>j+1).filter(j=>j!==Math.floor(i/2)+1),v=sub(Q(BigInt(others[0]+others.at(-1)),2n),s),w=Q(1n,1000000n*BigInt(g)**6n),Wx=sc(w,-1),Wy=sc(mul(w,v),-1),a=mul(u,sub(Q(1),div(mul(Wx,G),Q(2)))),b=mul(u,sub(u,div(mul(Wy,G),Q(2)))),d=[Q(1),add(sc(s,2),a),add(sc(mul(s,s),3),add(sc(mul(s,a),3),b))],L=d.reduce((s,q)=>s/gcd(s,q[1])*q[1],1n),raw=d.map(q=>q[0]*(L/q[1])),G0=raw.reduce(gcd,0n);dirs.push(raw.map(v=>v/G0));}
 return {P,dirs};}
