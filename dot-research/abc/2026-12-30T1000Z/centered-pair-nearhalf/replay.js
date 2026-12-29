function centeredPairInput(){
 const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t}return a},lcm=(a,b)=>a/gcd(a,b)*b,dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),det3=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);
 let U=[[1n,1n,1n],[1n,-1n,-1n],[-1n,1n,-1n],[-1n,-1n,1n]].map(p=>({p,q:1n})),p=[1n,1n,1n],normals=[];
 for(let a=-3n;a<=3n&&U.length<8;a++)for(let b=-3n;b<=3n&&U.length<8;b++)for(let c=-3n;c<=3n&&U.length<8;c++){let w=[a,b,c],d=dot(w,w);if(!d)continue;let v=p.map((x,k)=>d*x-2n*dot(p,w)*w[k]);if(!v[0])continue;let gp=true;for(let i=0;i<U.length;i++)for(let j=i+1;j<U.length;j++)if(!det3(U[i].p,U[j].p,v))gp=false;if(!gp)continue;if(dot(v,v)!==3n*d*d)throw Error("reflection norm");U.push({p:v,q:d});normals.push(w.map(String))}
 if(U.length!==8)throw Error("not enough dirs");let L=U.reduce((s,a)=>lcm(s,a.q),1n),V=U.map(a=>a.p.map(x=>x*(L/a.q)));if([0,1,2].some(k=>V.slice(0,4).reduce((s,p)=>s+p[k],0n)))throw Error("centering");if(V.some(v=>dot(v,v)!==3n*L*L))throw Error("norm");
 return {V:V.map(v=>v.map(String)),L:String(L),normSquared:String(3n*L*L),normals,selected:[0,2,4,6]}
}
function centeredPairControl(){
 const V=Array.from({length:8},(_,i)=>i),u=[["3094","3094","3094"],["3094","-3094","-3094"],["-3094","3094","-3094"],["-3094","-3094","3094"],["-4862","-2210","442"],["-4046","-1666","3094"],["-2210","-442","4862"],["-182","910","5278"]].map(p=>p.map(BigInt)),radR=V.map(()=>1n),radS=V.map(()=>1n),P=V.flatMap(i=>[u[i].map(x=>x*radR[i]),u[i].map(x=>-x*radS[i])]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),mul=(s,a)=>a.map(x=>s*x),abs=x=>x<0n?-x:x,cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],ch=(V,k)=>{let r=[];function f(i,S){if(S.length===k){r.push(S.slice());return}for(let j=i;j<=V.length-(k-S.length);j++){S.push(V[j]);f(j+1,S);S.pop()}}f(0,[]);return r};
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

 return {points:P.map(p=>p.map(String)),energy,stats,cases};
}
const I=centeredPairInput(),R=centeredPairControl();const S=I.V.map(p=>p.map(BigInt));if(R.points.some((p,i)=>p.join()!=S[Math.floor(i/2)].map(x=>String(i%2?-x:x)).join()))throw Error("point mismatch");console.log(JSON.stringify({input:I,...R},null,2));
