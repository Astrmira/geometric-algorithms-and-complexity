function radialGroupControl(){
 const V=Array.from({length:8},(_,i)=>i),u=V.map(i=>[1n,BigInt(i+1),BigInt((i+1)**2)]),radR=[3n,8n,2n,7n,11n,4n,6n,9n],radS=[5n,2n,9n,3n,4n,13n,2n,5n],P=V.flatMap(i=>[u[i].map(x=>x*radR[i]),u[i].map(x=>-x*radS[i])]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),mul=(s,a)=>a.map(x=>s*x),abs=x=>x<0n?-x:x,cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],ch=(V,k)=>{let r=[];function f(i,S){if(S.length===k){r.push(S.slice());return}for(let j=i;j<=V.length-(k-S.length);j++){S.push(V[j]);f(j+1,S);S.pop()}}f(0,[]);return r};
 function det(M){if(!M.length)return 1n;if(M.length===1)return M[0][0];return M[0].reduce((s,x,j)=>s+(j%2?-1n:1n)*x*det(M.slice(1).map(r=>r.filter((_,k)=>k!==j))),0n)}
 let stats={directionTriples:0,selectedSets:0,gramSolveChecks:0,negativeDirectionChecks:0,membershipChecks:0,rankSharpChecks:0,ellipsoidForms:0,ellipsoidPowerChecks:0,ellipsoidFullGroupChecks:0,ellipsoidDominanceChecks:0},cases=[];
 for(let J of ch(V,3)){if(!det(J.map(i=>u[i])))throw Error("direction dependent");stats.directionTriples++}
 let all=Array.from({length:16},(_,i)=>i),energy=V.map(i=>String(radR[i]*radS[i]*dot(u[i],u[i])));
 for(let h of [0,1])for(let S of ch(all,2*h+1)){stats.selectedSets++;let G=V.map(i=>S.filter(j=>Math.floor(j/2)===i)),full=V.filter(i=>G[i].length===2),single=V.filter(i=>G[i].length===1),A=full.map(i=>u[i]).concat(single.map(i=>mul(G[i][0]%2?-1n:1n,u[i]))),b=full.map(()=>0n).concat(single.map(()=>-1n)),Gram=A.map(x=>A.map(y=>dot(x,y))),dg=det(Gram);if(dg<=0n)throw Error("Gram SPD");let alpha=A.map((_,j)=>det(Gram.map((row,i)=>row.map((v,k)=>k===j?b[i]:v)))),w0=[0n,0n,0n];for(let i=0;i<A.length;i++){for(let k=0;k<3;k++)w0[k]+=alpha[i]*A[i][k]}
  for(let i=0;i<A.length;i++){stats.gramSolveChecks++;if(dot(A[i],w0)!==dg*b[i])throw Error("Gram residual")}
  let q=[1n,0n,0n];if(full.length===1){let found=false;for(let z=0n;z<=BigInt(2*V.length+1);z++){q=cross(u[full[0]],[1n,z,z*z]);if(V.filter(i=>!full.includes(i)).every(i=>dot(q,u[i])!==0n)){found=true;break}}if(!found)throw Error("no generic null vector")}
  let M=1n;for(let i of V){let x=dot(w0,u[i]),y=dot(q,u[i]);if(x)M=M>abs(y)/abs(x)+1n?M:abs(y)/abs(x)+1n}let w=w0.map((x,k)=>M*x+q[k]);
  for(let i of full){stats.negativeDirectionChecks++;if(dot(w,u[i]))throw Error("full orthogonality")}
  for(let i of single){stats.negativeDirectionChecks++;if(dot(w,P[G[i][0]])>=0n)throw Error("single direction")}
  for(let i of V.filter(i=>!full.includes(i))){stats.negativeDirectionChecks++;if(!dot(w,u[i]))throw Error("other perpendicular")}
  let T=1n;for(let p of P){let b=dot(w,p);if(b>0n){let z=dot(p,p)/(2n*b)+1n;if(z>T)T=z}}
  let powers=P.map(p=>dot(p,p)-2n*T*dot(w,p)),hit=all.filter(i=>powers[i]<0n);stats.membershipChecks+=P.length;
  if(powers.some(x=>!x)||S.some(i=>hit.includes(i))||hit.length!==8-full.length||hit.length<8-h)throw Error("ball avoidance");
  cases.push({h,S,full,direction:w.map(String),center:w.map(x=>String(T*x)),radiusSquared:String(T*T*dot(w,w)),hits:hit,minAbsPower:String(powers.map(abs).reduce((s,x)=>x<s?x:s))})
 }
 let sharp=[];for(let i=0;i<8;i++){let pairs=V.map(j=>j<i?[BigInt(2+j),BigInt(110+j)]:j===i?[80n,80n]:[BigInt(200+j),BigInt(300+j)]),E=pairs.map(([r,s])=>r*s),p=pairs.flatMap(([r,s])=>[r,-s]),powers=p.map(x=>x*x-10000n),hit=all.filter(j=>powers[j]<0n);stats.rankSharpChecks+=16;
  if(E.some((x,j)=>j>0&&x<=E[j-1])||new Set(p.map(String)).size!==16||powers.some(x=>!x)||hit.length!==i+2||!hit.includes(2*i)||!hit.includes(2*i+1))throw Error("rank sharpness");sharp.push({rank:i+1,pairs:pairs.map(x=>x.map(String)),energy:E.map(String),hits:hit})
 }
 let scales=[1n,2n,3n,4n],G=scales.map(s=>[[s,0n,0n],[-s,0n,0n],[0n,s,0n],[0n,-s,0n],[0n,0n,s],[0n,0n,-s]]),forms=[[[2n,1n,0n],[1n,3n,1n],[0n,1n,2n]],[[5n,-1n,1n],[-1n,3n,0n],[1n,0n,4n]],[[1n,0n,0n],[0n,3n,0n],[0n,0n,7n]]],matrixOut=[];
 for(let Q of forms){for(let k=1;k<=3;k++)if(det(Q.slice(0,k).map(r=>r.slice(0,k)))<=0n)throw Error("not SPD");stats.ellipsoidForms++;let formTests=0,fullTests=0;
  for(let x=-2n;x<=2n;x++)for(let y=-2n;y<=2n;y++)for(let z=-2n;z<=2n;z++)for(let radius=1n;radius<=40n;radius++){let c=[x,y,z],counts=G.map(g=>g.filter(p=>{let a=p.map((v,i)=>v-c[i]),score=dot(a,Q.map(r=>dot(r,a)));stats.ellipsoidPowerChecks++;return score<radius}).length);formTests++;for(let i=0;i<4;i++)if(counts[i]===6){stats.ellipsoidFullGroupChecks++;fullTests++;for(let j=0;j<i;j++){stats.ellipsoidDominanceChecks++;if(counts[j]===0)throw Error("covariance dominance")}}}
  matrixOut.push({Q:Q.map(r=>r.map(String)),formTests,fullTests})
 }
 return {points:P.map(p=>p.map(String)),energy,minEnergyPair:energy.map(BigInt).reduce((i,x,j)=>x<BigInt(energy[i])?j:i,0),stats,cases,sharp,matrixOut};
}
console.log(JSON.stringify(radialGroupControl(),null,2));
