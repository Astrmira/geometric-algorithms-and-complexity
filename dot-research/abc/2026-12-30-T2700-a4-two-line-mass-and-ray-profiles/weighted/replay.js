function replay(){
 const A=(x,m)=>{if(!x)throw Error(m)},P=[[0,0,0],[1,0,-8],[4,0,16],[0,1,0],[1,1,10],[4,1,-8]],n=6,H=new Set([0,2,3]),sigma=[-10,-7,-10,9,12,1],slopes=[-10,-7,-4,1,6,9,12],S=63;
 const fullRows=[
 [0,1,-10],[1,2,6],[1,3,-7],[1,5,1],[2,5,9],[3,4,-10],[3,5,-4],[4,5,12]];
 const tangentRows=[[2,0],[0,3],[0,4],[5,0],[1,4],[3,2],[4,2]];
 const sameRows=[[0,-10],[1,-10],[2,6],[3,-10],[4,-10],[5,-4]];
 const pop=x=>{let c=0;for(;x;x&=x-1)c++;return c},bits=m=>Array.from({length:n},(_,i)=>i).filter(i=>m&(1<<i));
 const rankMask=(i,s,strict=false)=>{let f=P[i][2]-s*P[i][0],m=0;for(let j=0;j<n;j++)if(P[i][1]===P[j][1]&&(strict?P[j][2]-s*P[j][0]<f:P[j][2]-s*P[j][0]<=f))m|=1<<j;return m;};
 const ful=(i,j,s)=>rankMask(i,s)|rankMask(j,s);
 const tan=(i,j)=>{let s=sigma[i],R=rankMask(i,s,true);if(P[i][1]===P[j][1]){A(R&(1<<j),'same row partner lower');return R;}return R|rankMask(j,s)};
 let table=[],covered=new Set();
 for(let [i,j,s] of fullRows){let m=ful(i,j,s);A(pop(m)<=2&&bits(m).filter(x=>H.has(x)).length<=1,'full corner weights');table.push({type:'F',pair:[i,j],s,mask:bits(m)});covered.add([i,j].sort((a,b)=>a-b).join());}
 for(let [i,j] of tangentRows){let m=tan(i,j);A(pop(m)<=2&&bits(m).filter(x=>H.has(x)).length<=1&&!(m&(1<<i))&&(m&(1<<j)),'tangent corner weights');table.push({type:'T',pivot:i,partner:j,s:sigma[i],mask:bits(m)});covered.add([i,j].sort((a,b)=>a-b).join());}
 for(let [i,s] of sameRows){let m=rankMask(i,s);A(pop(m)<=2&&bits(m).filter(x=>H.has(x)).length<=1,'same corner weights');table.push({type:'S',i,s,mask:bits(m)});}
 A(covered.size===15,'all distinct macro pairs');
 // Intercept doubled, separating the requested prefix in a projection row.
 function intercept(s,row,M){let lo=[],hi=[];for(let i=0;i<n;i++)if(P[i][1]===row){let f=P[i][2]-s*P[i][0];(M&(1<<i)?lo:hi).push(f)}
 if(!lo.length)return 2*(Math.min(...hi)-1);if(!hi.length)return 2*(Math.max(...lo)+1);
 let a=Math.max(...lo),b=Math.min(...hi);A(a<b,'strict intercept');return a+b;}
 function oracle(Q){
  const N=Q.length,events=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(Q[i].row===Q[j].row&&Q[i].x!==Q[j].x){let a=Q[i].z-Q[j].z,b=Q[i].x-Q[j].x;if(b<0n){a=-a;b=-b}events.push([a,b]);}
  const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
  events.sort(cmp);let E=events.filter((e,i)=>!i||cmp(events[i-1],e)),C=E.length?[[E[0][0]-E[0][1],E[0][1]],...E.slice(0,-1).map((x,i)=>[x[0]+E[i+1][0],x[1]+E[i+1][1]]),[E[E.length-1][0]+E[E.length-1][1],E[E.length-1][1]]]:[[0n,1n]];
  let D=Array.from({length:N},()=>Array(N).fill(N+1));
  for(let [a,b] of C){let f=Q.map(x=>b*x.z-a*x.x),r=Q.map((p,i)=>Q.reduce((s,q,j)=>s+(q.row===p.row&&f[j]<=f[i]?1:0),0));for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)D[i][j]=Math.min(D[i][j],Q[i].row===Q[j].row?Math.max(r[i],r[j]):r[i]+r[j]);}
  let d=0;for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)d=Math.max(d,D[i][j]);return{cells:C.length,checks:N*N*C.length,maximum:d};
 }
 function physical(a,b,m){A(a>=0&&a<=b,'lambda');let counts=P.map((_,i)=>m*(H.has(i)?b+a:b-a)),N=counts.reduce((s,x)=>s+x,0),L=BigInt(1000*N),K=L*L,Q=[],G=Array.from({length:n},()=>[]);
 for(let i=0;i<n;i++)for(let k=0;k<counts[i];k++){let u=BigInt(k),p=P[i],x=BigInt(p[0])*K+u*L,z=BigInt(p[2])*K+BigInt(sigma[i])*u*L+u*u,q={i,row:p[1],k,x,z};G[i].push(Q.length);Q.push(q)}
 let pairCount=0,planes=0,signs=0,max=0;
 function evalCap(sDen,sNum,I,expected){let hit=0;for(let j=0;j<Q.length;j++){let q=Q[j],v=2n*sDen*q.z-2n*sNum*q.x-I[q.row];A(v!==0n,'all strict');A((v<0n)===expected(q,j),'physical trace');if(v<0n)hit++;signs++;}A(hit<=2*b*m+1,'paid threshold plus isolate');max=Math.max(max,hit);planes++;}
 function full(s,M){let I=[0,1].map(row=>BigInt(intercept(s,row,M))*K);evalCap(1n,BigInt(s),I,q=>Boolean(M&(1<<q.i)));}
 for(let [i,j,s] of fullRows){if(!counts[i]||!counts[j])continue;let M=ful(i,j,s);full(s,M);pairCount+=counts[i]*counts[j];}
 for(let [i,s] of sameRows){if(counts[i]<2)continue;full(s,rankMask(i,s));pairCount+=counts[i]*(counts[i]-1)/2;}
 for(let [i,j] of tangentRows){if(!counts[i]||!counts[j])continue;let M=tan(i,j),s=sigma[i],row=P[i][1],other=1-row,J=BigInt(intercept(s,other,M))*K*L;
 for(let q0 of G[i]){let p=Q[q0],num=BigInt(s)*L+2n*BigInt(p.k),I=[];I[row]=2n*L*p.z-2n*num*p.x+L;I[other]=J;evalCap(L,num,I,(q,k)=>k===q0||Boolean(M&(1<<q.i)));}
 pairCount+=counts[i]*counts[j];}
 A(pairCount===N*(N-1)/2,'complete clone pair coverage');
 let o=N<=36?oracle(Q):null;if(o)A(o.maximum===2*b*m+1,'actual exact finite lower');
 return {a,b,m,N,counts,rowMass:counts.slice(0,3).reduce((s,x)=>s+x,0),pairs:pairCount,planes,signs,max,oracle:o};
 }
 let controls=[];for(let [a,b] of [[0,1],[1,2],[3,4],[1,1]])for(let m of [1,2,5,12])controls.push(physical(a,b,m));
 return {P,sigma,H:[...H],table,controls,totals:{pairs:controls.reduce((s,x)=>s+x.pairs,0),planes:controls.reduce((s,x)=>s+x.planes,0),signs:controls.reduce((s,x)=>s+x.signs,0),oracleChecks:controls.reduce((s,x)=>s+(x.oracle?x.oracle.checks:0),0)}};
}
if(typeof module!=='undefined'&&typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(replay(),null,2));