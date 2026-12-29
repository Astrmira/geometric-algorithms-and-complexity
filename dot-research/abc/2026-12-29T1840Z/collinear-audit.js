function collinearCheck(){
 let out=[];
 for(let d of [2,3]){let L=1000n,h=100n,C=4000n,K=10000n,zero=Array(d).fill(0n),e=(i,v)=>{let q=zero.slice();q[i]=v;return q},add=(a,b)=>a.map((x,i)=>x+b[i]),norm=a=>a.reduce((s,x)=>s+x*x,0n),N=d-1;
 let P=[e(d-1,-L),zero.slice(),e(d-1,L)];let U=d===2?[e(d-2,h)]:[add(e(0,100n),e(d-2,h)),add(e(0,-100n),e(d-2,h))];P.push(...U);let W=[add(e(d-2,-h),e(d-1,-L/2n)),add(e(d-2,-h),e(d-1,L/2n))];P.push(...W);let outs=U.map((_,i)=>3+i),wneg=3+U.length,wpos=wneg+1;
 let sum=(A,k)=>A.reduce((s,[i,w])=>s+w*(k===d?norm(P[i]):P[i][k]),0n),mass=A=>A.reduce((s,[i,w])=>s+w,0n),innerWeights=4n/BigInt(U.length*2),beta=(w,scale)=>outs.map(i=>[i,innerWeights*scale]).concat([[w,2n*scale]]);
 let certs=[{pair:[0,1],A:[[0,1n],[1,3n]],B:beta(wneg,1n)},{pair:[1,2],A:[[1,3n],[2,1n]],B:beta(wpos,1n)},{pair:[0,2],A:[[0,3n],[2,5n]],B:beta(wpos,2n)}].map(o=>{if(mass(o.A)!==mass(o.B)||[...Array(d).keys()].some(k=>sum(o.A,k)!==sum(o.B,k))||sum(o.A,d)<=sum(o.B,d))throw Error("cert fail");return {pair:o.pair,A:o.A.map(([i,w])=>[i,String(w)]),B:o.B.map(([i,w])=>[i,String(w)]),gap:String(sum(o.A,d)-sum(o.B,d))}});
 let witnesses=U.map((_,j)=>{let c=e(d-2,C);if(d===3)c[0]=j===0?K:-K;let r2=norm(c)+L*L+1n,powers=P.map(p=>norm(p.map((x,i)=>x-c[i]))-r2),inside=powers.map((v,i)=>v<0n?i:-1).filter(i=>i>=0);if(inside.join()!==[0,1,2,3+j].join()||powers.some(v=>!v))throw Error("witness failed");return {unlocker:3+j,center:c.map(String),radiusSquared:String(r2),powers:powers.map(String)}});
 out.push({d,points:P.map(p=>p.map(String)),certs,witnesses});
 }return out;
}
console.log(JSON.stringify(collinearCheck(),null,2));
