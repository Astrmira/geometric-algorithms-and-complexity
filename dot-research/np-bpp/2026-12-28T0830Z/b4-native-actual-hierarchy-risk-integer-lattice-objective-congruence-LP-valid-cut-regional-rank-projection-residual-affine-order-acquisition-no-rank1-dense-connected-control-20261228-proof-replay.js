// Fixed actual arithmetic-risk and no-rank1 K4 cut controls; exact rational numerator arithmetic.
function assert(q,m){if(!q)throw Error(m)}
function rank(A,p){let B=A.map(r=>r.map(v=>(v%p+p)%p)),r=0,d=B[0].length,mod=x=>(x%p+p)%p;for(let j=0;j<d&&r<B.length;j++){let k=r;while(k<B.length&&!B[k][j])k++;if(k===B.length)continue;[B[k],B[r]]=[B[r],B[k]];let a=1;while(mod(a*B[r][j])!==1)a++;for(let q=j;q<d;q++)B[r][q]=mod(a*B[r][q]);for(let i=r+1;i<B.length;i++)if(B[i][j]){let a=B[i][j];for(let q=j;q<d;q++)B[i][q]=mod(B[i][q]-a*B[r][q])}r++}return r}
function checks(rows,N,cubic=true){let inc=Array.from({length:N},()=>[]),s=new Set;for(let r=0;r<rows.length;r++){let row=rows[r];assert(new Set(row).size===3,'proper');let k=row.slice().sort((a,b)=>a-b).join(',');assert(!s.has(k),'distinct');s.add(k);for(let i of row)inc[i].push(r)}if(cubic)assert(rows.length===N&&inc.every(a=>a.length===3),'cubic');
 let seen=new Set([0]),q=[0];while(q.length){let i=q.pop();for(let r of inc[i])for(let j of rows[r])if(!seen.has(j)){seen.add(j);q.push(j)}}assert(seen.size===N,'connected');return inc}
function rowsRank(R,N){let A=R.map(r=>Array.from({length:N},(_,i)=>+r.includes(i)));return [2,101].map(p=>rank(A,p))}
function one(m){const id=(i,j)=>6*i+j,R=[],base=[[0,2,3],[0,3,4],[0,4,5],[1,2,4],[1,2,5],[1,3,5]];
 for(let i=0;i<m;i++)for(let j=0;j<6;j++){let row=base[j].map(v=>id(i,v));if(j===2)row[2]=id((i+1)%m,5);R.push(row)}
 let N=6*m;checks(R,N);let ranks=rowsRank(R,N);assert(ranks.every(r=>r===N-1),'one rank');
 const norm=Array.from({length:N},(_,i)=>i%6<2?2:-1);for(let row of R)assert(row.reduce((s,i)=>s+norm[i],0)===0,'rank1 homogeneous chart');
 // t=-1/2 gives scaled-by-2 Boolean box witness sel0 unsel .5; true t1.
 let maxRiskNum=0;for(let row of R){let o=row.find(i=>i%6<2);maxRiskNum+=row.filter(i=>i!==o).length;}
 assert(maxRiskNum===2*N,'LP max risk N');return {m,N,ranks,uniformRankOne:true,LP_max:N,integerRiskStep:2*N,rounded:0,exactWeight:N/3};
}
function modules(m){let R=[],norm=[],readouts=[],D=3*m,idx=(i,j)=>10*i+j,edges=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
 for(let i=0;i<m;i++){let n=Array.from({length:4},(_,v)=>Array.from({length:D},(_,j)=>v<3?+(j===3*i+v):(j===3*i?2:j===3*i+1||j===3*i+2?1:0)));norm.push(...n,...edges.map(([u,v])=>n[u].map((a,j)=>-a-n[v][j])));
 for(let [t,[u,v]] of edges.entries())R.push([idx(i,u),idx(i,v),idx(i,4+t)]);R.push([idx(i,4),idx(i,5),idx(i,3)]);}
 let next=norm.length;for(let i=0;i<m;i++)for(let j=i+1;j<m;j++){R.push([idx(i,0),idx(j,0),next++]);norm.push(norm[idx(i,0)].map((a,k)=>-a-norm[idx(j,0)][k]));}
 const M=R.length,L=norm.length;checks(R,L,false);let lr=rowsRank(R,L);assert(lr.every(r=>r===L-D),'logical real/GF2 rank via explicit chart');
 for(let row of R){for(let j=0;j<D;j++)assert(row.reduce((s,i)=>s+norm[i][j],0)===0,'sum');let a=norm[row[0]],b=norm[row[1]];assert(a.some((x,i)=>b.some((y,j)=>x*y!==a[j]*b[i])),'rank2 actual row');}
 function point(special=-1,integer=false){let vals=[];for(let i=0;i<m;i++){let a=i===special?[4,0,0,2]:integer?[0,6,0,0]:[0,3,3,0];vals.push(...a,...edges.map(([u,v])=>6-a[u]-a[v]));}for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)vals.push(6-vals[idx(i,0)]-vals[idx(j,0)]);
  assert(vals.every(x=>x>=0&&x<=6)&&R.every(r=>r.reduce((s,i)=>s+vals[i],0)===6),'exact scaled logical point');return vals;
 }
 const center=point(),trueBits=point(-1,true);let tangent=Array.from({length:m},(_,i)=>{let a=Array(D).fill(0);a[3*i+1]=1;a[3*i+2]=-1;return norm.map(v=>v.reduce((s,x,j)=>s+x*a[j],0))}),v0=center.map(x=>x-2); // 2*(3x_real-1)=scaled numerator-2
 let risk=0,wide=0,pair=0,fixed=0,menu=[];
 for(let row of R){let ti=tangent.findIndex(v=>row.some(i=>v[i]!==0));let Mnu=[];
  if(ti>=0){Mnu=row.filter(i=>tangent[ti][i]!==0);assert(Mnu.length===2&&tangent[ti][Mnu[0]]===-tangent[ti][Mnu[1]],'rank1 residual pair');pair++;}
  else{Mnu=row.filter(i=>v0[i]>0);assert(Mnu.length===1&&row.filter(i=>v0[i]<0).length===2,'fixed singleton');fixed++;}
  risk+=row.filter(i=>!Mnu.includes(i)).reduce((s,i)=>s+center[i],0);
  assert(row.filter(i=>!Mnu.includes(i)).every(i=>center[i]===0&&tangent.every(v=>v[i]===0)),'risk zero on residual affine');menu.push(Mnu);
 }
 assert(risk===0,'zero risk');
 function physical(vals,checkRank=false){
  let PR=[],PV=[],ids=[];for(let rep=0;rep<3;rep++)for(let row of R){let q=[];for(let i of row){q.push(PV.length);PV.push(vals[i]);ids.push(i)}PR.push(q)}
  let high=PV.length;for(let i=0;i<L;i++){let a=[...Array(high).keys()].filter(j=>ids[j]===i);assert(a.length%3===0,'clones');for(let sh of [0,1])for(let q=0;q<a.length;q+=3){let u=PV.length,v=u+1;PV.push(0,6-vals[i]);for(let t=0;t<3;t++)PR.push([a[(q+t+sh)%a.length],u,v]);}}
  assert(PV.length===21*M,'physical N');checks(PR,PV.length);assert(PR.every(row=>row.reduce((s,i)=>s+PV[i],0)===6),'raw fractional backfill');
  return {N:PV.length,scaledW:PV.reduce((a,b)=>a+b,0),counts:PV.every(x=>x===0||x===6)?[0,PR.length,0,0]:null,highCount:high};
 }
 let LPwitnesses=[];for(let i=0;i<m;i++){let x=point(i);assert(x[idx(i,0)]===4,'max2/3');LPwitnesses.push(physical(x).scaledW)}
 let exact=physical(trueBits);
 return {m,M,logicalLabels:L,rank:D,logicalRanks:lr,actualN:21*M,actualRank:D+6*M,allLogicalRowsRank2:true,cutLPupper:'2/3',LPWitnessCount:LPwitnesses.length,LPwitnesses,pair,fixed,residualRank:m,projectedRisk:0,exact};
}
return {rankOne:[one(1),one(3),one(5)],noRankOne:[modules(2),modules(3),modules(4)]};