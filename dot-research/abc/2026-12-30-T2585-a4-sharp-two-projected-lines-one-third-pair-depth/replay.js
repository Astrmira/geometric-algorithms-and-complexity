function replay(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 function oracle(P,groups){
  const n=P.length, total=P.reduce((s,p)=>s+p[3],0);
  // Rational event slopes a/b, including different-line events only within each group (same-line scores).
  let ev=[];
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(groups[i]===groups[j]&&P[i][0]!==P[j][0]){
   let a=BigInt(P[i][2]-P[j][2]),b=BigInt(P[i][0]-P[j][0]);if(b<0n){a=-a;b=-b}ev.push([a,b]);
  }
  let cmp=(x,y)=>x[0]*y[1]<y[0]*x[1]?-1:x[0]*y[1]>y[0]*x[1]?1:0;
  ev.sort(cmp);ev=ev.filter((x,i)=>!i||cmp(x,ev[i-1])!==0);
  let slopes=ev.length?[[ev[0][0]-ev[0][1],ev[0][1]],...ev.slice(0,-1).map((x,i)=>[x[0]+ev[i+1][0],x[1]+ev[i+1][1]]),[ev[ev.length-1][0]+ev[ev.length-1][1],ev[ev.length-1][1]]]:[[0n,1n]];
  let S=Array(n).fill(total+1),D=Array.from({length:n},()=>Array(n).fill(total+1)),rankChecks=0;
  for(let [a,b] of slopes){
   let f=P.map(x=>BigInt(x[2])*b-BigInt(x[0])*a),r=P.map((p,i)=>P.reduce((s,q,j)=>s+(groups[i]===groups[j]&&f[j]<=f[i]?q[3]:0),0));
   rankChecks+=n*n;
   r.forEach((x,i)=>S[i]=Math.min(S[i],x));
   for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)D[i][j]=Math.min(D[i][j],groups[i]===groups[j]?Math.max(r[i],r[j]):r[i]+r[j]);
  }
  let pairDepth=1,local=[],single=[];
  let groupIds=[...new Set(groups)];
  for(let g of groupIds){
   let K=groups.map((x,i)=>x===g?i:-1).filter(i=>i>=0),w=K.reduce((s,i)=>s+P[i][3],0);
   let at={};for(let i of K)at[P[i][0]]=(at[P[i][0]]||0)+P[i][3];let omega=Math.min(...Object.values(at));
   let s=Math.max(...K.map(i=>S[i])),d=s;for(let i of K)for(let j of K)if(i<j)d=Math.max(d,D[i][j]);assert(s+d>=w+omega,'one-line inequality');local.push({g,w,omega,s,d});
  }
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairDepth=Math.max(pairDepth,D[i][j]);
  if(local.length===2)assert(3*pairDepth>=total+local[0].omega+local[1].omega,'two-line inequality');
  return {n,total,pairDepth,local,events:ev.length,slopeCells:slopes.length,rankChecks};
 }
 function construct(m,exactOracle){
  let L=100*m,ls=[];
  for(let c=0;c<3;c++)for(let k=0;k<m;k++)ls.push([c===0?-2*L+k:c===1?2*L+k:k,c===2?1:0,(c===2?-L:L)*k+k*k,c,k]);
  let n=3*m,group=ls.map(p=>p[1]);
  let pairs=0,signs=0,max=0,types=Array(6).fill(0);
  // Doubled intercepts for y=0 and y=1 are independent: 2C0, 2C1.
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
   let p=ls[i],q=ls[j],c=p[3],d=q[3],s,F=20*L*L,c0,c1,type;
   if(c===d){if(c===0){s=-L;c0=0;c1=-F;type=0}
    else if(c===1){s=L;c0=0;c1=-F;type=1}else{s=0;c0=-F;c1=F;type=2}}
   else if(c===0&&d===1){s=L+2*p[4];c0=2*(p[2]-s*p[0])+1;c1=-F;type=3}
   else if(c===0&&d===2){s=-L+2*q[4];c0=0;c1=2*(q[2]-s*q[0])+1;type=4}
   else{s=L+2*p[4];c0=2*(p[2]-s*p[0])+1;c1=F;type=5}
   let inc=ls.map(x=>{let v=2*(x[2]-s*x[0])-(x[1]?c1:c0);assert(v!==0,'no boundary');signs++;return v<0;});
   let count=inc.filter(Boolean).length;assert(inc[i]&&inc[j]&&count===(c===d?m:m+1),'physical trace cardinality');
   let expected=ls.map((x,k)=>c===d?x[3]===c:type===3?(x[3]===1||k===i):type===4?(x[3]===0||k===j):(x[3]===2||k===i));
   assert(inc.every((x,k)=>x===expected[k]),'intended mask');max=Math.max(max,count);pairs++;types[type]++;
  }
  let r=exactOracle?oracle(ls.map(x=>[x[0],x[1],x[2],1]),group):null;if(r)assert(r.pairDepth===m+1,'actual maximum sharp');
  return {m,n,L,pairs,signs,types,max,oracle:r};
 }
 // Deterministic weighted stocks, including equal x / distinct heights and one-coordinate groups.
 let seed=572913;function rnd(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%k}
 let controls=[];
 for(let b=0;b<40;b++){let n=3+rnd(10),a=1+rnd(n-1),P=[],G=[];for(let i=0;i<n;i++){let g=i<a?0:1;P.push([rnd(9)-4,g,rnd(17)-8,1+rnd(7)]);G.push(g)}
 controls.push(oracle(P,G))}
 const constructions=[1,2,5,11,33,64].map(m=>construct(m,m<=11));
 return {constructions,controls,totals:{pairWitnesses:constructions.reduce((s,x)=>s+x.pairs,0),physicalSigns:constructions.reduce((s,x)=>s+x.signs,0),weightedControls:controls.length,oracleRankChecks:controls.reduce((s,x)=>s+x.rankChecks,0)+constructions.reduce((s,x)=>s+(x.oracle?x.oracle.rankChecks:0),0)}};
}
if(typeof module!=='undefined'&&typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(replay(),null,2));