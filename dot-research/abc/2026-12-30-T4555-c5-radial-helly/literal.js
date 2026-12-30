function compactGeneral(r){return {origin:r.origin,T:r.T,positive:r.positive.map(x=>[x.m,x.u]),negative:r.negative.map(x=>[x.m,x.rows.map(y=>[y.t,...y.labels]),x.w]),hist:r.hist,stats:r.stats,layers:r.layers};}
function literalGeneral(P0,o0,bank){
 let S=generalStock(P0,o0),P=S.P,s=P.map(p=>dot(p,p)),seen=new Set,positive=0,negative=0,weights=0;
 for(let [m,u0]of bank.positive){assert(pc(m)===3&&!seen.has(m),'literal triple unique');seen.add(m);let K=P.map((_,i)=>i).filter(i=>m>>i&1),u=u0.map(BigInt);actualBallFromDirection(P,K,u);positive+=16;}
 for(let [m,rows,w0]of bank.negative){assert(pc(m)===3&&!seen.has(m),'literal absent triple unique');seen.add(m);let V=[],w=w0.map(BigInt),sel=i=>Boolean(m>>i&1);assert(rows.length===w.length&&rows.length<=4&&w.every(x=>x>0n),'literal bounded positive weights');
 for(let [t,i,j,k]of rows){
  if(t===0||t===1){assert(sel(i)&&!sel(j)&&(t===0?s[i]===s[j]:s[i]>s[j]),'literal pair row label/order');V.push(primitiveRow(vsub(P[i],P[j])));}
  else{assert(s[i]<s[j]&&s[j]<s[k]&&(t===2?sel(i)&&!sel(j)&&sel(k):t===3&&!sel(i)&&sel(j)&&!sel(k)),'literal interpolation row label/order');let a=s[k]-s[j],b=s[j]-s[i],d=s[k]-s[i],r=P[i].map((x,h)=>a*x+b*P[k][h]-d*P[j][h]);V.push(primitiveRow(t===2?r:r.map(x=>-x)));}
 }
 assert([0,1,2].every(k=>V.reduce((z,r,j)=>z+w[j]*r[k],0n)===0n),'literal positive dependence exactly zero');negative++;weights+=w.length;
 }
 assert(seen.size===560&&[...C(16,3)].every(K=>seen.has(mask(K))),'literal full triple label inventory');assert(JSON.stringify(bank.positive.map(x=>x[0]).sort((a,b)=>a-b))===JSON.stringify(bank.T),'literal positive catalogue');return {positivePowers:positive,negative,weights};
}
function circumcenterScale(P0){let P=P0.map(p=>p.map(BigInt)),I=[1,2,3],A=I.map(i=>vsub(P[i],P[0]).map(x=>2n*x)),b=I.map(i=>dot(P[i],P[i])-dot(P[0],P[0])),D=determinant(A);assert(D!==0n,'nondegenerate circumcenter');let v=Array.from({length:3},(_,k)=>determinant(A.map((r,i)=>r.map((x,j)=>j===k?b[i]:x)))),o=v.map(x=>String(x*BigInt(sg(D)))),S=P.map(p=>p.map(x=>String(x*abs(D))));return {S,o,D:String(D),v:v.map(String)};}
function multiShellGapControl(input){
 const S=shellStock(input),target=[0,10,11],Q=shellRows(S,target),u=[1n,0n,0n],m=mask(target);assert(m===3073,'gap target');let L=S.layers.map(A=>A.labels),P=S.P;
 for(let [i,j]of C(3,2)){let subset=L[i].concat(L[j]),I=subset.filter(k=>m>>k&1),E=subset.filter(k=>!(m>>k&1));for(let a of I)for(let b of E)if(L[i].includes(a)===L[i].includes(b))assert(dot(vsub(P[a],P[b]),u)>0n,'all pair-of-shell direction split');}
 assert(!coneStrictAny(Q.R),'three-shell gap not even two-sided');let A=Q.R,cert=positiveDependence(A);return {target:m,rows:A.length,cert:cert.I.map(i=>A[i].map(String)),weights:cert.w};
}