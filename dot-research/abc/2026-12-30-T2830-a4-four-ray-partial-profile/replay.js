function replay(){
 const A=(x,m)=>{if(!x)throw Error(m)},bits=(m,n)=>Array.from({length:n},(_,i)=>i).filter(i=>m&(1<<i)),slope=[0,3,5,7,9,11,14];
 const bothTable=[{"type":"T","p":0,"o":1,"t":1,"M":2,"labels":[1]},{"type":"F","i":0,"j":2,"t":4,"M":37,"labels":[0,2,5]},{"type":"F","i":0,"j":3,"t":0,"M":9,"labels":[0,3]},{"type":"T","p":4,"o":0,"t":6,"M":41,"labels":[0,3,5]},{"type":"F","i":0,"j":5,"t":2,"M":33,"labels":[0,5]},{"type":"T","p":2,"o":1,"t":0,"M":2,"labels":[1]},{"type":"T","p":1,"o":3,"t":0,"M":8,"labels":[3]},{"type":"T","p":1,"o":4,"t":0,"M":16,"labels":[4]},{"type":"T","p":5,"o":1,"t":2,"M":2,"labels":[1]},{"type":"F","i":2,"j":3,"t":4,"M":13,"labels":[0,2,3]},{"type":"T","p":4,"o":2,"t":6,"M":45,"labels":[0,2,3,5]},{"type":"F","i":2,"j":5,"t":4,"M":37,"labels":[0,2,5]},{"type":"T","p":4,"o":3,"t":6,"M":40,"labels":[3,5]},{"type":"F","i":3,"j":5,"t":5,"M":45,"labels":[0,2,3,5]},{"type":"T","p":4,"o":5,"t":6,"M":40,"labels":[3,5]}],bothSame=[{"i":0,"t":0,"M":1,"labels":[0]},{"i":1,"t":0,"M":2,"labels":[1]},{"i":2,"t":4,"M":37,"labels":[0,2,5]},{"i":3,"t":0,"M":8,"labels":[3]},{"i":4,"t":0,"M":16,"labels":[4]},{"i":5,"t":2,"M":33,"labels":[0,5]}],oneTable=[{"type":"T","p":1,"o":0,"t":6,"M":5,"labels":[0,2]},{"type":"T","p":0,"o":2,"t":5,"M":4,"labels":[2]},{"type":"F","i":0,"j":3,"t":0,"M":9,"labels":[0,3]},{"type":"F","i":0,"j":4,"t":0,"M":17,"labels":[0,4]},{"type":"T","p":5,"o":0,"t":0,"M":17,"labels":[0,4]},{"type":"T","p":1,"o":2,"t":6,"M":5,"labels":[0,2]},{"type":"T","p":3,"o":1,"t":0,"M":2,"labels":[1]},{"type":"F","i":1,"j":4,"t":0,"M":18,"labels":[1,4]},{"type":"T","p":5,"o":1,"t":0,"M":18,"labels":[1,4]},{"type":"T","p":2,"o":3,"t":1,"M":8,"labels":[3]},{"type":"T","p":2,"o":4,"t":1,"M":16,"labels":[4]},{"type":"T","p":2,"o":5,"t":1,"M":48,"labels":[4,5]},{"type":"T","p":4,"o":3,"t":2,"M":8,"labels":[3]},{"type":"F","i":3,"j":5,"t":4,"M":40,"labels":[3,5]},{"type":"F","i":4,"j":5,"t":0,"M":48,"labels":[4,5]}],oneSame=[{"i":0,"t":0,"M":17,"labels":[0,4]},{"i":1,"t":0,"M":18,"labels":[1,4]},{"i":2,"t":1,"M":4,"labels":[2]},{"i":3,"t":0,"M":8,"labels":[3]},{"i":4,"t":0,"M":18,"labels":[1,4]},{"i":5,"t":0,"M":48,"labels":[4,5]}];
 const P2=[[ -1,0,0],[1,0,0],[-1,1,0],[1,1,0]],sig2=[1,-1,1,-1],neg2=5;
 const Pboth=[[-1,0,0],[1,0,4],[5,0,36],[-1,1,0],[2,1,36],[3,1,40]],sigboth=[3,0,0,0,14,5];
 const Pone=[[-1,0,0],[3,0,48],[4,0,50],[-1,1,0],[1,1,8],[3,1,24]],sigone=[11,14,3,0,5,0];
 function spec(u,v,s,t){
 let N=u+v+s+t,q0=Math.max(Math.ceil((N-1)/3),Math.ceil((u+v)/2),Math.ceil((s+t)/2),u+s),q=q0;
 if(v>q&&t>q&&N>3*q)q++;
 if(v<=q&&t<=q){}else if(v>q&&t>q){}else{
  if(t>q)[u,v,s,t]=[s,t,u,v];
  if(u+v+s>2*q)q=Math.min(v,Math.max(q,Math.ceil((u+v+s)/2)));
 }
 let unresolved=q>q0;
 if(v<=q&&t<=q){
   const P=[[-1,0,0],[3,0,8],[-1,1,0],[3,1,20]],sig=[3,0,0,6],neg=5,table=[{type:'T',p:0,o:1,s:3,M:2},{type:'F',i:0,j:2,s:0,M:5},{type:'T',p:3,o:0,s:6,M:5},{type:'T',p:1,o:2,s:0,M:4},{type:'T',p:1,o:3,s:0,M:8},{type:'T',p:3,o:2,s:6,M:5}],same=[0,1,2,3].map(i=>({i,s:0,M:1<<i}));
   return {P,sig,neg,W:[u,v,s,t],table,same,q,q0,unresolved,kind:2};
 }
 if(t>q&&v<=q)[u,v,s,t]=[s,t,u,v];
 let W=v>q&&t>q?[u,q,v-q,s,q,t-q]:[u,q,v-q,s,t,0];
 A(W[0]+W[2]+W[3]+W[5]<=q,'small set fits');
 let table=bothTable.map(x=>({...x,s:slope[x.t],M:x.type==='T'&&x.p===4&&(x.o===3||x.o===5)?x.M|1:x.M}));
 return {P:Pboth,sig:sigboth,neg:9,W,table,same:bothSame.map(x=>({...x,s:slope[x.t]})),q,q0,unresolved,kind:6};
 }
 function checkStock(u,v,s,t,doOracle){
 let C=spec(u,v,s,t),{P,sig,neg,W,table,same,q,q0}=C,n=P.length,N=W.reduce((s,x)=>s+x,0),L=BigInt(1000*N),K=L*L,Q=[],G=Array.from({length:n},()=>[]),mass=M=>W.reduce((s,w,i)=>s+((M&(1<<i))?w:0),0);
 A(W.every(w=>w>=0),'nonnegative weights');A(N===u+v+s+t,'total counts');
 let expectedCounts=[u,v,s,t].join(),actualCounts=[0,0,0,0];for(let i=0;i<n;i++)actualCounts[2*P[i][1]+((neg&(1<<i))?0:1)]+=W[i];A(actualCounts.join()===expectedCounts||actualCounts.join()===[s,t,u,v].join(),'ray counts');
 for(let i=0;i<n;i++)for(let k=0;k<W[i];k++){let t=BigInt(k),p=P[i],kappa=neg&(1<<i)?-1n:1n,X=BigInt(p[0])*K+t*L,Y=BigInt(p[1])*K,Z=BigInt(p[2])*K+BigInt(sig[i])*t*L+kappa*t*t;A((X<0n)===(kappa<0n),'ray sign');G[i].push(Q.length);Q.push({i,k,row:p[1],X,Y,Z,neg:kappa<0n})}
 function intercept(s,row,M){let lo=[],hi=[],B=M^neg;for(let i=0;i<n;i++)if(P[i][1]===row){let f=P[i][2]-s*P[i][0];(B&(1<<i)?lo:hi).push(f)}if(!lo.length)return 2*(Math.min(...hi)-1);if(!hi.length)return 2*(Math.max(...lo)+1);let a=Math.max(...lo),b=Math.min(...hi);A(a<b,'chart strict prefix');return a+b;}
 let pairCount=0,planes=0,signs=0,physicalSigns=0,max=0;
 function check(sd,sn,I,expect){let hit=0;for(let j=0;j<Q.length;j++){let p=Q[j],z=2n*sd*p.Z-2n*sn*p.X-I[p.row],or=z*(p.X<0n?-1n:1n);A(or!==0n,'strict original cap');A((or<0n)===expect(p,j),'signed mask');if(or<0n)hit++;signs++;
 // Direct rational inverse chart evaluation in original coordinates.
 let den=p.X<0n?-p.X:p.X,sgn=p.X<0n?-1n:1n,xNum=K*sgn,yNum=p.Y*sgn,zNum=p.Z*sgn;
 let R=2n*sd*K*zNum-2n*sn*K*den-I[0]*xNum-(I[1]-I[0])*yNum;
 A(R!==0n&&(R<0n)===(or<0n),'direct inverse physical plane sign');physicalSigns++;
 }A(hit<=q+1,'true depth cap upper');max=Math.max(max,hit);planes++;}
 function full(s,M){A(mass(M)<=q+1,'full paid bound');let I=[0,1].map(row=>BigInt(intercept(s,row,M))*K);check(1n,BigInt(s),I,p=>Boolean(M&(1<<p.i)));}
 for(let x of table){if(x.type==='F'){if(!W[x.i]||!W[x.j])continue;full(x.s,x.M);pairCount+=W[x.i]*W[x.j];}
 else {let i=x.p,j=x.o;if(!W[i]||!W[j])continue;A(sig[i]===x.s&&!(x.M&(1<<i))&&(x.M&(1<<j)),'tangent witness');A(mass(x.M)<=q,'tangent paid bound');
 let row=P[i][1],other=1-row,J=BigInt(intercept(x.s,other,x.M))*K*L,kappa=neg&(1<<i)?-1n:1n;
 // Check the pivot row's other macro signs at the exact tangent plane, before cloning.
 for(let k=0;k<n;k++)if(k!==i&&P[k][1]===row){let dr=P[k][2]-x.s*P[k][0]-(P[i][2]-x.s*P[i][0]);A(dr!==0&&((dr<0)!==Boolean(neg&(1<<k)))===Boolean(x.M&(1<<k)),'macro tangent signed trace');}
 for(let k0 of G[i]){let p=Q[k0],sn=BigInt(x.s)*L+2n*kappa*BigInt(p.k),I=[];I[row]=2n*L*p.Z-2n*sn*p.X+kappa*L;I[other]=J;check(L,sn,I,(p,j)=>j===k0||Boolean(x.M&(1<<p.i)));}
 pairCount+=W[i]*W[j];}}
 for(let x of same)if(W[x.i]>=2){full(x.s,x.M);pairCount+=W[x.i]*(W[x.i]-1)/2;}
 A(pairCount===N*(N-1)/2,'all physical pairs covered');
 function oracle(){let E=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(Q[i].row===Q[j].row){let a=Q[i].Z-Q[j].Z,b=Q[i].X-Q[j].X;A(b!==0n,'row coordinates distinct');if(b<0n){a=-a;b=-b}E.push([a,b]);}
 let cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;E.sort(cmp);E=E.filter((x,i)=>!i||cmp(E[i-1],x));let C=E.length?[[E[0][0]-E[0][1],E[0][1]],...E.slice(0,-1).map((x,i)=>[x[0]+E[i+1][0],x[1]+E[i+1][1]]),[E[E.length-1][0]+E[E.length-1][1],E[E.length-1][1]]]:[[0n,1n]],D=Array.from({length:N},()=>Array(N).fill(N+1)),ids=[[],[]];Q.forEach((p,i)=>ids[p.row].push(i));
 for(let [a,b]of C){let f=Q.map(p=>b*p.Z-a*p.X),single=Array(N).fill(N+1),local=Array.from({length:N},()=>Array(N).fill(N+1)),rowMin=[N+1,N+1];for(let row=0;row<2;row++){let J=ids[row].slice().sort((i,j)=>f[i]<f[j]?-1:f[i]>f[j]?1:0),M=new Set(J.filter(i=>Q[i].neg));function step(){rowMin[row]=Math.min(rowMin[row],M.size);for(let i of M){single[i]=Math.min(single[i],M.size);for(let j of M)if(i<j)local[i][j]=Math.min(local[i][j],M.size);}}
 step();for(let i of J){if(M.has(i))M.delete(i);else M.add(i);step()}}
 for(let row=0;row<2;row++)for(let i of ids[row])for(let j of ids[row])if(i<j)D[i][j]=Math.min(D[i][j],local[i][j]+rowMin[1-row]);
 for(let i of ids[0])for(let j of ids[1])D[Math.min(i,j)][Math.max(i,j)]=Math.min(D[Math.min(i,j)][Math.max(i,j)],single[i]+single[j]);}
 let mx=0;for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)mx=Math.max(mx,D[i][j]);return {cells:C.length,checks:C.length*N*N,maximum:mx};}
 let o=doOracle?oracle():null;if(o)A(o.maximum>=q0+1&&o.maximum<=q+1,'exact true depth profile range '+JSON.stringify({u,v,s,t,q,q0,W,kind:C.kind,oracle:o}));
 return {u,v,s,t,N,q,q0,kind:C.kind,unresolved:C.unresolved,W,pairs:pairCount,planes,signs,physicalSigns,max,oracle:o};
 }
 let controls=[];for(let u=1;u<=4;u++)for(let v=u;v<=8;v++)for(let s=1;s<=4;s++)for(let t=s;t<=8;t++)controls.push(checkStock(u,v,s,t,u+v+s+t<=12));for(let x of [[5,101,12,28],[2,300,50,51],[15,100,15,100],[1,49,1,49],[30,50,25,47]])controls.push(checkStock(...x,false));
 return {controls,totals:{stocks:controls.length,pairs:controls.reduce((s,x)=>s+x.pairs,0),planes:controls.reduce((s,x)=>s+x.planes,0),signs:controls.reduce((s,x)=>s+x.signs,0),physicalSigns:controls.reduce((s,x)=>s+x.physicalSigns,0),oracleChecks:controls.reduce((s,x)=>s+(x.oracle?x.oracle.checks:0),0),unresolved:controls.filter(x=>x.unresolved).length,resolved:controls.filter(x=>!x.unresolved).length,kinds:[2,5,6].map(k=>controls.filter(x=>x.kind===k).length)}};
}
if(typeof module!=='undefined'&&typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(replay(),null,2));