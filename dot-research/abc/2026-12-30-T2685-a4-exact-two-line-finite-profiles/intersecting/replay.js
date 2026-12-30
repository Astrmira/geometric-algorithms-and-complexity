function replay(){
 const A=(x,m)=>{if(!x)throw Error(m)},P=[[-1,0,0],[1,0,0],[0,1,0],[0,2,8]],V=[[1,0],[1,0],[0,1],[0,1]],r=[4,4,12,12],F=[[0,2,-4,0,2]],T=[[0,1,4,-8],[1,2,4,5],[2,3,0,12],[3,0,-20,12],[3,1,20,12]],S=[[0,-8,0,-4],[1,8,0,-4],[2,0,4,-2],[3,0,12,-14]];
 const ori=(a,b,c)=>(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x),abs=x=>x<0n?-x:x,pop=x=>{let c=0;for(;x;x&=x-1)c++;return c};
 // Enumerate all strict planar halfplane traces on the tied set, even with collinear projections.
 function planarTraces(Q,J){let M=new Set([0,J.reduce((s,i)=>s|1<<i,0)]),tests=0;if(J.length===1)return {M,tests};
 for(let a=0;a<J.length;a++)for(let b=a+1;b<J.length;b++){let p=Q[J[a]],q=Q[J[b]],vx=q.x-p.x,vy=q.y-p.y;A(vx!==0n||vy!==0n,'distinct projection');let nx=-vy,ny=vx,tx=vx,ty=vy,L=1n;
 for(let i of J)for(let j of J){let t=abs(tx*(Q[i].x-Q[j].x)+ty*(Q[i].y-Q[j].y));if(t>=L)L=t+1n;}
 for(let sign of [-1n,1n])for(let side of [-1n,1n]){let X=sign*L*nx+side*tx,Y=sign*L*ny+side*ty,K=J.map(i=>({i,z:X*Q[i].x+Y*Q[i].y})).sort((p,q)=>p.z<q.z?-1:p.z>q.z?1:0);let m=0;for(let k=0;k<K.length;k++){if(k)A(K[k-1].z!==K[k].z,'generic planar normal');m|=1<<K[k].i;M.add(m);tests++;}}
 }return{M,tests};}
 function oracle(Q){let n=Q.length,D=Array.from({length:n},()=>Array(n).fill(n+1)),vertices=0,signs=0,planar=0,multities=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let a=Q[i],b=Q[j],c=Q[k],d=ori(a,b,c);if(!d)continue;vertices++;let lower=0,J=[];for(let l=0;l<n;l++){let q=Q[l],z=d*q.z-ori(q,b,c)*a.z-ori(a,q,c)*b.z-ori(a,b,q)*c.z;signs++;if(!z)J.push(l);else if((z<0n)===(d>0n))lower|=1<<l;}if(J.length>3)multities++;
 let tr=planarTraces(Q,J);planar+=tr.tests;for(let M of tr.M){let x=M|lower,num=pop(x);for(let a=0;a<n;a++)if(x&(1<<a))for(let b=a+1;b<n;b++)if(x&(1<<b))D[a][b]=Math.min(D[a][b],num);}
 }
 let d=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)d=Math.max(d,D[i][j]);return{vertices,signs,planar,multities,maximum:d};
 }
 function physical(m,a){let b=3*m+1-a,N=a+b,count=[a-m,m,b-m,m],L=BigInt(1000*N),K=L*L,Q=[],G=Array.from({length:4},()=>[]);
 A(count.every(x=>x>=1&&x<=m)&&count[0]+count[2]===m+1,'prescribed counts');
 for(let i=0;i<4;i++)for(let k=0;k<count[i];k++){let u=BigInt(k),p=P[i],v=V[i];G[i].push(Q.length);Q.push({i,k,x:BigInt(p[0])*K+u*BigInt(v[0])*L,y:BigInt(p[1])*K+u*BigInt(v[1])*L,z:BigInt(p[2])*K+BigInt(r[i])*u*L+u*u})}
 let planes=0,signs=0,pairs=0,max=0;
 function check(evalR,expect){let hit=0;for(let k=0;k<Q.length;k++){let v=evalR(Q[k]);A(v!==0n,'strict trace');A((v<0n)===expect(Q[k],k),'exact intended trace');if(v<0n)hit++;signs++;}A(hit<=m+1,'budget');max=Math.max(max,hit);planes++;}
 function full(al,be,c,mask){check(q=>q.z-BigInt(al)*q.x-BigInt(be)*q.y-BigInt(c)*K,q=>Boolean(mask&(1<<q.i)));}
 for(let [i,j,al,be,c]of F){full(al,be,c,(1<<i)|(1<<j));pairs+=count[i]*count[j];}
 for(let [i,al,be,c]of S){full(al,be,c,1<<i);pairs+=count[i]*(count[i]-1)/2;}
 for(let [i,j,al,be]of T){let p=P[i],v=V[i];A(al*v[0]+be*v[1]===r[i],'common tangent direction');for(let k0 of G[i]){let t=BigInt(Q[k0].k),snx=BigInt(al)*L+2n*t*BigInt(v[0]),sny=BigInt(be)*L+2n*t*BigInt(v[1]);
 check(q=>2n*L*(q.z-BigInt(p[2])*K)-2n*snx*(q.x-BigInt(p[0])*K)-2n*sny*(q.y-BigInt(p[1])*K)+(2n*t*t-1n)*L,(q,k)=>k===k0||q.i===j);
 }pairs+=count[i]*count[j];}
 A(pairs===N*(N-1)/2&&max===m+1,'all pairs and sharp maximum');
 let o=m<=4?oracle(Q):null;if(o)A(o.maximum===m+1,'independent degenerate arrangement maximum');
 return{m,a,b,N,count,pairs,planes,signs,max,oracle:o};
 }
 let controls=[];for(let m=1;m<=25;m++)for(let a=m+1;a<=2*m;a++)controls.push(physical(m,a));for(let [m,a]of [[60,90],[75,125],[100,160]])controls.push(physical(m,a));
 return {P,V,r,F,T,S,controls,totals:{stocks:controls.length,pairs:controls.reduce((s,x)=>s+x.pairs,0),planes:controls.reduce((s,x)=>s+x.planes,0),signs:controls.reduce((s,x)=>s+x.signs,0),oracleVertices:controls.reduce((s,x)=>s+(x.oracle?x.oracle.vertices:0),0),oracleSigns:controls.reduce((s,x)=>s+(x.oracle?x.oracle.signs:0),0),oraclePlanar:controls.reduce((s,x)=>s+(x.oracle?x.oracle.planar:0),0),multities:controls.reduce((s,x)=>s+(x.oracle?x.oracle.multities:0),0)}};
}
if(typeof module!=='undefined'&&typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(replay(),null,2));