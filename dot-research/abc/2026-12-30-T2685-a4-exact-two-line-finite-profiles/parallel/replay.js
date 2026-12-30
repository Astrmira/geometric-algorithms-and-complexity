function replay(){
 const A=(x,m)=>{if(!x)throw Error(m)},P6=[[0,0,0],[1,0,-8],[4,0,16],[0,1,0],[1,1,10],[4,1,-8]],sig6=[-10,-7,-10,9,12,1],H=new Set([0,2,3]);
 const F6=[[0,1,-10],[1,2,6],[1,3,-7],[1,5,1],[2,5,9],[3,4,-10],[3,5,-4],[4,5,12]],T6=[[2,0],[0,3],[0,4],[5,0],[1,4],[3,2],[4,2]],S6=[[0,-10],[1,-10],[2,6],[3,-10],[4,-10],[5,-4]];
 const P3=[[-2,0,0],[2,0,0],[0,1,0]],sig3=[1,1,-1],F3=[],T3=[[0,1],[2,0],[1,2]],S3=[[0,-1],[1,1],[2,0]];
 function oracle(Q){let N=Q.length,events=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(Q[i].row===Q[j].row&&Q[i].x!==Q[j].x){let a=Q[i].z-Q[j].z,b=Q[i].x-Q[j].x;if(b<0n){a=-a;b=-b}events.push([a,b]);}const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;events.sort(cmp);let E=events.filter((e,i)=>!i||cmp(events[i-1],e)),C=E.length?[[E[0][0]-E[0][1],E[0][1]],...E.slice(0,-1).map((x,i)=>[x[0]+E[i+1][0],x[1]+E[i+1][1]]),[E[E.length-1][0]+E[E.length-1][1],E[E.length-1][1]]]:[[0n,1n]],D=Array.from({length:N},()=>Array(N).fill(N+1)),single=Array(N).fill(N+1);
 for(let [a,b]of C){let f=Q.map(x=>b*x.z-a*x.x),r=Q.map((p,i)=>Q.reduce((s,q,j)=>s+(q.row===p.row&&f[j]<=f[i]?1:0),0));for(let i=0;i<N;i++){single[i]=Math.min(single[i],r[i]);for(let j=i+1;j<N;j++)D[i][j]=Math.min(D[i][j],Q[i].row===Q[j].row?Math.max(r[i],r[j]):r[i]+r[j]);}}
 let d=0;for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)d=Math.max(d,D[i][j]);let s=[0,0];for(let i=0;i<N;i++)s[Q[i].row]=Math.max(s[Q[i].row],single[i]);return{cells:C.length,checks:N*N*C.length,maximum:d,single:s};}
 function build(a,b,doOracle){
  A(a>=b&&b>=1,'positive sorted');
  let N=a+b,q=Math.max(Math.ceil(N/3),Math.ceil(a/2)),P,sigma,F,T,S,count,kind;
  if(a>=2*b){kind=3;P=P3;sigma=sig3;F=F3;T=T3;S=S3;count=[Math.floor(a/2),Math.ceil(a/2),b];}
  else{kind=6;P=P6;sigma=sig6;F=F6;T=T6;S=S6;let t=Math.ceil(N/3),l=Math.max(0,b-t),h=t-l;A(h>=l,'heavy/light');count=P.map((_,i)=>H.has(i)?h:l);for(let row=0;row<2;row++){let need=(row?b:a),got=count.reduce((s,c,i)=>s+(P[i][1]===row?c:0),0);A(got>=need,'capacity');for(let i=0;i<P.length&&got>need;i++)if(P[i][1]===row){let x=Math.min(count[i],got-need);count[i]-=x;got-=x;}}}
  A(count.reduce((s,x)=>s+x,0)===N&&count.reduce((s,x,i)=>s+(P[i][1]===0?x:0),0)===a,'counts');
  const n=P.length,rankMask=(i,s,strict=false)=>{let f=P[i][2]-s*P[i][0],m=0;for(let j=0;j<n;j++)if(P[i][1]===P[j][1]&&(strict?P[j][2]-s*P[j][0]<f:P[j][2]-s*P[j][0]<=f))m|=1<<j;return m;},mass=M=>count.reduce((s,c,i)=>s+((M&(1<<i))?c:0),0);
  function intercept(s,row,M){let lo=[],hi=[];for(let i=0;i<n;i++)if(P[i][1]===row){let f=P[i][2]-s*P[i][0];(M&(1<<i)?lo:hi).push(f)}if(!lo.length)return 2*(Math.min(...hi)-1);if(!hi.length)return 2*(Math.max(...lo)+1);let a=Math.max(...lo),b=Math.min(...hi);A(a<b,'strict macro cap');return a+b}
  let L=BigInt(1000*N),K=L*L,Q=[],G=Array.from({length:n},()=>[]);for(let i=0;i<n;i++)for(let k=0;k<count[i];k++){let u=BigInt(k),p=P[i];G[i].push(Q.length);Q.push({i,row:p[1],k,x:BigInt(p[0])*K+u*L,z:BigInt(p[2])*K+BigInt(sigma[i])*u*L+u*u});}
  let pairCount=0,planes=0,signs=0,max=0;function evalCap(sd,sn,I,expected){let hit=0;for(let j=0;j<Q.length;j++){let p=Q[j],v=2n*sd*p.z-2n*sn*p.x-I[p.row];A(v!==0n,'strict stock');A((v<0n)===expected(p,j),'physical mask');if(v<0n)hit++;signs++;}A(hit<=q+1,'bound');max=Math.max(max,hit);planes++}
  function full(s,M){A(mass(M)<=q,'full mask budget');let I=[0,1].map(row=>BigInt(intercept(s,row,M))*K);evalCap(1n,BigInt(s),I,p=>Boolean(M&(1<<p.i)));}
  for(let [i,j,s] of F)if(count[i]&&count[j]){full(s,rankMask(i,s)|rankMask(j,s));pairCount+=count[i]*count[j];}
  for(let [i,s]of S)if(count[i]>=2){full(s,rankMask(i,s));pairCount+=count[i]*(count[i]-1)/2;}
  for(let [i,j]of T)if(count[i]&&count[j]){let s=sigma[i],row=P[i][1],M=rankMask(i,s,true);if(P[j][1]===row)A(M&(1<<j),'partner lower');else M|=rankMask(j,s);A(mass(M)<=q,'paid mask bound');let other=1-row,J=BigInt(intercept(s,other,M))*K*L;for(let t of G[i]){let p=Q[t],sn=BigInt(s)*L+2n*BigInt(p.k),I=[];I[row]=2n*L*p.z-2n*sn*p.x+L;I[other]=J;evalCap(L,sn,I,(p,j)=>j===t||Boolean(M&(1<<p.i)));}pairCount+=count[i]*count[j];}
  A(pairCount===N*(N-1)/2,'all pairs');let o=doOracle?oracle(Q):null;if(o)A(o.maximum===q+1,'sharp exact');return{a,b,N,q,kind,count,pairs:pairCount,planes,signs,max,oracle:o};
 }
 let controls=[];for(let a=1;a<=24;a++)for(let b=1;b<=a;b++)controls.push(build(a,b,a+b<=17));for(let [a,b]of [[105,100],[122,66],[120,59],[123,3],[300,200]])controls.push(build(a,b,false));
 return {controls,totals:{stocks:controls.length,pairs:controls.reduce((s,x)=>s+x.pairs,0),planes:controls.reduce((s,x)=>s+x.planes,0),signs:controls.reduce((s,x)=>s+x.signs,0),oracleChecks:controls.reduce((s,x)=>s+(x.oracle?x.oracle.checks:0),0)}};
}
if(typeof module!=='undefined'&&typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(replay(),null,2));