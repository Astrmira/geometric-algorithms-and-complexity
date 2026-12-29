function control(){
 let st=0x9bd83;function rnd(k){st^=st<<13;st^=st>>>17;st^=st<<5;return(st>>>0)%k}const mod=(x,p)=>(x%p+p)%p;
 const root=(a,b)=>{let s=a?-1n:1n;b=mod(b,3);return b===0?[s,0n]:b===1?[0n,s]:[-s,-s]},plus=(x,y)=>[x[0]+y[0],x[1]+y[1]],norm=x=>x[0]*x[0]-x[0]*x[1]+x[1]*x[1];
 const choices=qs=>{let a=[[]];for(let q of qs)a=a.flatMap(x=>Array.from({length:q},(_,i)=>x.concat(i)));return a};
 let tests=0,policies=0,boxPairs=0,boxChecks=0,globalChecks=0,greedyChecks=0,strict=0;
 for(let t=0;t<42;t++){
  let d=3+rnd(2),r=1+rnd(2),n=d*r,q=Array.from({length:n},()=>2+rnd(2)),top=[];
  for(let e=0;e<r;e++){let Q=[];const gs=q.slice(e*d,(e+1)*d);for(let a of choices(gs.map(z=>z-1))){let c2=rnd(2),c3=rnd(3);Q.push({coord:a.map(z=>z+1),c2,c3})}if(!Q.some(x=>x.c2||x.c3))Q[0].c2=1;top.push(Q)}
  let lower=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let a=1;a<q[i];a++)for(let b=1;b<q[j];b++)lower.push({i,j,a,b,c2:rnd(2),c3:rnd(3)});
  let S=[0n,0n],N=q.reduce((s,x)=>s*x,1);for(let x of choices(q)){let a=0,b=0;for(let e=0;e<r;e++)for(let w of top[e])if(w.coord.every((z,j)=>x[e*d+j]===z)){a+=w.c2;b+=w.c3}for(let w of lower)if(x[w.i]===w.a&&x[w.j]===w.b){a+=w.c2;b+=w.c3}S=plus(S,root(mod(a,2),mod(b,3)));policies++}
  const bn=2n*9n**BigInt(d)-4n**BigInt(d),bd=2n*9n**BigInt(d),e=2n**BigInt(d-1);if(norm(S)**e*bd**BigInt(r)>BigInt(N)**(2n*e)*bn**BigInt(r))throw Error("global box damping");globalChecks++;
  for(let k=0;k<r;k++){let Q=top[k],gs=q.slice(k*d,(k+1)*d),X=choices(gs),T=[0n,0n];for(let u of X)for(let v of X){let a=0,b=0;for(let w of Q){let z=1;for(let j=0;j<d;j++)z*=Number(u[j]===w.coord[j])-Number(v[j]===w.coord[j]);a+=z*w.c2;b+=z*w.c3}T=plus(T,root(mod(a,2),mod(b,3)));boxPairs++}
   if(T[1]!==0n||T[0]<0n||T[0]*bd>BigInt(X.length)**2n*bn)throw Error("local box");boxChecks++;if(T[0]*bd<BigInt(X.length)**2n*bn)strict++;
  }tests++;
 }
 for(let t=0;t<100;t++){let n=12+rnd(8),d=3+rnd(2),E=[];for(let i=0;i<20;i++){let A=[];while(A.length<d){let x=rnd(n);if(!A.includes(x))A.push(x)}if(!E.some(e=>e.every(x=>A.includes(x))))E.push(A)}
  let rem=E.slice(),chosen=[],cover=new Set;while(rem.length){let e=rem[0];chosen.push(e);let nbr=new Set(e);for(let f of E)if(f.some(x=>e.includes(x)))for(let x of f)nbr.add(x);for(let x of nbr)cover.add(x);rem=rem.filter(f=>!f.some(x=>nbr.has(x)))}
  let U=new Set(chosen.flat());if(E.some(e=>!e.some(x=>cover.has(x))))throw Error("not cover");for(let e of E)if(e.every(x=>U.has(x))&&!chosen.some(f=>f.every(x=>e.includes(x))))throw Error("cross scope");greedyChecks++;
 }
 return{tests,policies,boxPairs,boxChecks,globalChecks,greedyChecks,strict};
}if(typeof require!=="undefined")console.log(JSON.stringify(control(),null,2));