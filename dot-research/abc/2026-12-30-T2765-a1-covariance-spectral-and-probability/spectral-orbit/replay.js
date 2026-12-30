function replay(){
 const A=(x,m)=>{if(!x)throw Error(m)},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);A(b!==0n,'division');if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},add=(x,y)=>Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),sub=(x,y)=>Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1]),mul=(x,y)=>Q(x[0]*y[0],x[1]*y[1]),div=(x,y)=>Q(x[0]*y[1],x[1]*y[0]),cmp=(x,y)=>x[0]*y[1]<y[0]*x[1]?-1:x[0]*y[1]>y[0]*x[1]?1:0,str=x=>x.map(String);
 const zero=Q(0n),one=Q(1n),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),zero),matvec=(M,x)=>M.map(row=>dot(row,x)),ray=(M,x)=>dot(x,matvec(M,x)),diag=a=>a.map((x,i)=>a.map((_,j)=>i===j?x:zero)),tm=M=>M[0].map((_,j)=>M.map(row=>row[j])),mm=(A,B)=>A.map(row=>tm(B).map(col=>dot(row,col)));
 function run(Lambda,K){
 let d=Lambda.length,L=Lambda.map(x=>Q(x)),tail=[],best=Q(1n),k=0;
 for(let i=0;i<d;i++){let sum=Lambda.slice(i).reduce((a,b)=>a+BigInt(b),0n);if(!sum)continue;let c=Q(BigInt(d-i)*BigInt(Lambda[i]),sum);tail.push({k:i,r:d-i,C:str(c)});if(cmp(c,best)>0){best=c;k=i}}
 let r=d-k,sumTail=Lambda.slice(k).reduce((a,b)=>a+BigInt(b),0n),avg=Q(sumTail,BigInt(r)),grid=[],v=Array(r).fill(0);
 function go(i,z){if(i===r){if(z)grid.push(v.slice());return;}for(let x=-K;x<=K;x++)if(z+x*x<=K*K){v[i]=x;go(i+1,z+x*x);}}go(0,0);
 let maxA=0n,maxMix=zero;for(let u of grid){let val=u.reduce((s,a,i)=>s+BigInt(a*a)*BigInt(Lambda[k+i]),0n);if(val>maxA)maxA=val;let m=mul(avg,Q(u.reduce((s,a)=>s+a*a,0),K*K));if(cmp(m,maxMix)>0)maxMix=m;}
 A(maxA===BigInt(Lambda[k])*BigInt(K*K)&&cmp(maxMix,avg)===0,'exact orbit upper and mixed exact upper');
 // The dual uniform coordinate-axis choice has min trace exactly the tail average.
 let mixedDual=Q(sumTail,BigInt(r));A(cmp(mixedDual,maxMix)===0,'matching mixed dual');
 const S0=diag(L),Sbar=diag(L.map((x,i)=>i<k?x:avg));
 let O=diag(L.map(()=>one));if(d>=2){O[0][0]=Q(3n,5n);O[0][1]=Q(-4n,5n);O[1][0]=Q(4n,5n);O[1][1]=Q(3n,5n);}
 let M=mm(mm(O,S0),tm(O)),I=mm(O,tm(O));A(I.every((row,i)=>row.every((x,j)=>cmp(x,i===j?one:zero)===0)),'exact orthogonal');
 // Average this orbit element with its first-coordinate reflection.
 let mix=M.map((row,i)=>row.map((x,j)=>(i===0)!==(j===0)?zero:x));let mu=mix.map((row,i)=>row[i]).sort((x,y)=>-cmp(x,y));
 for(let i=0;i<d;i++){let s=mu.slice(i).reduce(add,zero),t=L.slice(i).reduce(add,zero);A(cmp(s,t)>=0,'tail variational check');A(cmp(L[i],mul(best,mu[i]))<=0,'diagonal aligned domination');}
 let sampled=0,marginChecks=0;const q0=L.map((_,i)=>i===0?Q(1n,1000n):zero);
 for(let p=0;p<grid.length;p+=Math.max(1,Math.floor(grid.length/160))){
  let u=L.map((_,i)=>i<k?zero:Q(grid[p][i-k],K)),t=div(add(Q(2n),mul(Q(2n),dot(q0,u))),dot(u,u)),P=u.map(x=>mul(t,x)),diff=P.map((x,i)=>sub(x,q0[i])),g=sub(dot(diff,diff),dot(q0,q0));A(cmp(g,zero)>0,'winner strict');A(cmp(g,mul(Q(2n),t))===0,'exact slack');let a=P.map(x=>mul(Q(2n),x));A(a.every((x,i)=>cmp(div(x,g),u[i])===0),'actual query normalized facet');
  for(let M0 of [S0,Sbar,M]){A(cmp(div(ray(M0,a),mul(g,g)),ray(M0,u))===0,'true normalized Mahalanobis variance');marginChecks++}sampled++;
 }
 let source=L.map((_,i)=>i===0?Q(1000n):zero),diff=source.map((x,i)=>sub(x,q0[i])),g=sub(dot(diff,diff),dot(q0,q0)),us=source.map(x=>div(mul(Q(2n),x),g));
 let factor=Q(K-r,K);A(cmp(factor,zero)>0,'control net radius');let lower=mul(avg,mul(factor,factor));
 A(cmp(mul(L[0],dot(us,us)),lower)<0,'source comparison always harmless');
 // Rational unit-direction bank using stereographic projection; grid rounding toward zero.
 let tests=0,seed=1949;function rnd(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%k}
 for(let j=0;j<120;j++){let a=Array.from({length:r-1},()=>Q(rnd(19)-9,7)),z=dot(a,a),den=add(one,z),s=a.map(x=>div(mul(Q(2n),x),den)).concat([div(sub(one,z),den)]);A(cmp(dot(s,s),one)===0,'unit direction');let u=s.map(x=>Q(x[0]*BigInt(K)/x[1],K));A(cmp(dot(u,u),one)<=0,'grid admissible');
 A(cmp(dot(u,s),factor)>=0,'conservative exact coverage bound');tests++;}
 return {Lambda,K,d,r,k,tail,C:str(best),gridCount:grid.length,mixedOpt:str(avg),alignedOrbitUpper:str(Q(maxA,BigInt(K*K))),finiteRatioLower:str(mul(best,mul(factor,factor))),mixedEigenvalues:mu.map(str),queryFacets:sampled,marginChecks,unitDirectionTests:tests,sourceNormSquared:str(dot(us,us))};
 }
 let cases=[[[4,1],12],[[10,1,1],10],[[10,10,1,1],10],[[9,0,0],10],[[7,7,7],8]].map(([L,K])=>run(L,K));
 return {cases,totals:{grids:cases.reduce((s,x)=>s+x.gridCount,0),queryFacets:cases.reduce((s,x)=>s+x.queryFacets,0),marginChecks:cases.reduce((s,x)=>s+x.marginChecks,0),directionChecks:cases.reduce((s,x)=>s+x.unitDirectionTests,0)}};
}
if(typeof module!=='undefined'&&typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(replay(),null,2));