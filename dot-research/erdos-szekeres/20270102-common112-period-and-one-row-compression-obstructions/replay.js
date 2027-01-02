
const assert=(v,m)=>{if(!v)throw Error(m||"assert")};
const sub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>a[0]*b[1]-a[1]*b[0],cmpSlope=(a,b)=>-Number(cross(a,b)>0n)+Number(cross(a,b)<0n);
function strictHull(P){
 if(P.length<=2)return P.length;
 const chain=Q=>{let a=[];for(let p of Q){while(a.length>1&&cross(sub(a.at(-1),a.at(-2)),sub(p,a.at(-1)))<=0n)a.pop();a.push(p)}return a};
 return chain(P).length+chain(P.slice().reverse()).length-2;
}
function events(P,l,h){
 let n=P.length,E=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  assert(P[i][0]<P[j][0]);
  for(let k=j+1;k<n;k++)assert(cross(sub(P[j],P[i]),sub(P[k],P[i]))!==0n);
  let e=sub(P[j],P[i]);assert(cmpSlope(e,l)!==0&&cmpSlope(e,h)!==0);let s=cmpSlope(e,l)<0?0:cmpSlope(e,h)>0?2:1;E.push({i,j,e,s});
 }
 E.sort((a,b)=>cmpSlope(a.e,b.e));
 const S=Array.from({length:6},(_,s)=>E.filter(q=>q.s===s%3).map(q=>s<3?[q.i,q.j]:[q.j,q.i]));
 return {E,S};
}
function ranks(P,S){
 function scan(start,len){
  let D=Array(P.length).fill(0),T=Array.from({length:P.length},()=>[]);
  for(let k=0;k<len;k++)for(let[i,j]of S[(start+k)%6])if(D[j]<D[i]+1){D[j]=D[i]+1;T[j]=T[i].concat([[i,j,(start+k)%6]])}
  let m=Math.max(...D);return{rank:m,path:T[D.indexOf(m)]};
 }
 return[scan(0,3),scan(2,3),scan(4,3),scan(0,1),scan(2,1),scan(4,1)]
}
function maxTurn(P,E){
 let n=P.length,W=[],paths=[];
 for(let i=0;i<n;i++){
  let D=Array(n).fill(-999),T=Array.from({length:n},()=>[]);D[i]=0;
  for(let s=0;s<2;s++)for(let q of E){let[u,v]=s?[q.j,q.i]:[q.i,q.j];if(D[u]>=0&&D[u]+1>D[v]){D[v]=D[u]+1;T[v]=T[u].concat([[u,v,s]])}}
  W.push(D);paths.push(T);
 }
 let best=[0,1],p=[],v=0;
 for(let i=0;i<n;i++){
  let D=Array(n).fill(-999),T=Array.from({length:n},()=>[]);D[i]=0;
  for(let t=1;t<=n;t++){
   let N=Array(n).fill(-999),R=Array.from({length:n},()=>[]);
   for(let u=0;u<n;u++)for(let j=0;j<n;j++)if(D[u]>=0&&W[u][j]>=0&&D[u]+W[u][j]>N[j]){N[j]=D[u]+W[u][j];R[j]=T[u].concat([paths[u][j]])}
   D=N;T=R;
   if(D[i]*best[1]>best[0]*t){best=[D[i],t];p=T[i];v=i}
  }
 }
 // Independently check feasibility at the reported rational period using scaled difference constraints.
 let D=Array(n).fill(0), stable=false;
 for(let t=0;t<n;t++){
  let N=D.slice();for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(W[i][j]>=0)N[j]=Math.max(N[j],D[i]+best[1]*W[i][j]-best[0]);
  if(N.every((v,i)=>v===D[i])){stable=true;break;}D=N;
 }
 assert(stable,"period upper certificate");
 return{best,p,v,W,D};
}
function stock(P,A,a,b,d,l,h,expected){
 const n=P.length,{E,S}=events(P,l,h);let C=0,by=Array(n+1).fill(0),maxmask=0;
 for(let m=1;m<1<<n;m++){
  let X=P.filter((p,i)=>m>>i&1),sz=X.length;if(strictHull(X)===sz){by[sz]++;if(sz>C){C=sz;maxmask=m;}}
 }
 let R=ranks(P,S),rr=R.map(v=>v.rank),K=A+a+b-d-2;
 assert(rr.every((z,i)=>z<=[A,a,b,1,1,d][i])&&C<=K);
 let F=maxTurn(P,E),path=F.p.flat(),v=path[0][0];assert(path.at(-1)[1]===v&&F.best[0]===path.length&&F.best[0]===expected&&F.best[1]===2);
 let slopes=F.p.map(T=>T.map(([i,j,s])=>{let e=sub(P[j],P[i]);assert((s===0)===(e[0]>0n));if(s)e=e.map(x=>-x);return[i,j,s,String(e[1]),String(e[0])]}));
 for(let T of F.p){let cur=null;for(let[i,j,s]of T){assert(i===v);v=j;let e=sub(P[j],P[i]);if(s)e=e.map(x=>-x);if(cur)assert(s>cur.s||s===cur.s&&cmpSlope(cur.e,e)<0,"strict angle");cur={s,e}}}
 return{P:P.map(p=>p.map(String)),A,a,b,d,K,C,rr,by,maxmask,ranks:R,F,slopes};
}

function chiExact(P){
 let n=P.length,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push({i,j,e:sub(P[j],P[i])});E.sort((a,b)=>cmpSlope(a.e,b.e));
 let F=Array.from({length:n},(_,u)=>Array.from({length:n},(_,v)=>u===v?0:-999)),G=F.map(r=>r.slice());
 function run(A,L){for(let {i,j} of L)for(let u=0;u<=i;u++)if(A[u][i]>=0)A[u][j]=Math.max(A[u][j],A[u][i]+1);}
 run(F,E);run(G,E.slice().reverse());
 return Math.max(1,...F.flatMap((r,u)=>r.map((v,w)=>v+G[u][w])));
}
function matRank(P,l,h){
 let {E,S}=events(P,l,h),n=P.length;
 let beta=Array(n).fill(0),alpha=beta.slice();
 for(let {i,j,s} of E.slice().reverse())if(s!==2)alpha[j]=Math.max(alpha[j],alpha[i]+1);
 for(let {i,j,s} of E)if(s!==0)beta[i]=Math.max(beta[i],beta[j]+1); // successor decreasing cap, scan ascending backwards
 return {rr:ranks(P,S).map(r=>r.rank),beta,alpha,chi:chiExact(P)};
}
function ladderStock(m){
 const B=8n,L=8*m+20,R=[];
 for(let i=0;i<=m;i++){R.push({name:"A"+i,r:4*i+6,s:4*i+6});if(i!==1)R.push({name:"B"+i,r:4*i,s:4*i+12});}
 R.push({name:"X",r:1,s:3});let P=R.map(q=>({...q,p:[B**BigInt(q.r),-(B**BigInt(L-q.s))]})).sort((a,b)=>a.p[0]<b.p[0]?-1:1),p=name=>P.find(q=>q.name===name).p;
 let e=sub(p("A"+m),p("B"+(m-1))),f=sub(p("A"+m),p("B"+m)),l=[2n*e[0]*f[0],e[1]*f[0]+f[1]*e[0]],h=[1n,0n];
 assert(cmpSlope(f,l)<0&&cmpSlope(l,e)<0);
 return{P,l,h};
}

function fullLiftLadder(m){
 let {P,l,h}=ladderStock(m),X=P.map(p=>p.p),pk=name=>P.find(p=>p.name===name).p,e=sub(pk("A"+m),pk("B"+(m-1))),q=32n*e[0],r=16n*e[1]; // midpoint of sole external M slope and 0
 let Z=X.flat().reduce((a,b)=>a>(b<0n?-b:b)?a:(b<0n?-b:b),0n),M=[q*3n,r*3n-9n,r*3n+9n].reduce((a,b)=>a>(b<0n?-b:b)?a:(b<0n?-b:b),0n),B=[...l,...h,...e].reduce((a,b)=>a>(b<0n?-b:b)?a:(b<0n?-b:b),0n),S=1000000n*(Z+1n)**6n*(M+1n)**2n*(B+1n)**2n,Y=[],meta=[];
 for(let p of P){let name=p.name,n=name==="X"?3:name==="B"+m?4:3,sign=name.startsWith("B")||name==="A"+m?1n:-1n;
  for(let j=0;j<n;j++){Y.push([S*p.p[0]+q*BigInt(j),S*p.p[1]+r*BigInt(j)+sign*BigInt(j*j)]);meta.push(name+":"+j);}
 }
 return{A:3,a:3,b:m+2,d:2,P:Y.map(p=>p.map(String)),l:l.map(String),h:h.map(String),m,meta};
}

function packet(){
 let P=[-9811,-1871,-103,-2598,773,-7388,8830,-9528].map((y,x)=>[BigInt(x),BigInt(y)]),l=[6n,-17786n],h=[6n,21541n],R=stock(P,3,3,3,2,l,h,11);
 assert(String(R.rr)==="3,3,3,1,1,2"&&R.C===5&&R.F.W[2][0]===7&&R.F.W[0][2]===4);
 let compression=[];
 for(let m of [6,8,12]){
  let Q=fullLiftLadder(m),P=Q.P.map(p=>p.map(BigInt)),l=Q.l.map(BigInt),h=Q.h.map(BigInt),F=matRank(P,l,h),n=P.length;
  assert(F.chi===m+4&&String(F.rr)===String([3,3,m+2,1,1,2])&&n===6*m+7);
  let E=[],rows=[];
  for(let j=0;j<n;j++)if(F.alpha[j]>=3||F.beta[j]===m+2||F.beta[j]<=1)E.push(j);
  assert(E.length===10);
  for(let t=2;t<=m;t++){
   let B=F.beta.map((v,j)=>v===t&&F.alpha[j]<3?j:-1).filter(j=>j>=0);
   assert(B.length===6);
   let A=[...E,...B].sort((a,b)=>a-b),P0=A.map(j=>P[j]),D=matRank(P0,l,h);
   assert(A.length===16&&D.rr[2]===3&&D.chi===6);
   // Independent exhaustive convex subset census at n=16.
   let C=0,mask0=0;
   for(let mask=1;mask<1<<A.length;mask++){let K=P0.filter((p,j)=>mask>>j&1),sz=K.length;if(sz>C&&strictHull(K)===sz){C=sz;mask0=mask;}}
   assert(C===D.chi);
   rows.push({t,rr:D.rr,chi:D.chi,mask:mask0,points:A.filter((p,j)=>mask0>>j&1).map(j=>Q.meta[j])});
  }
  compression.push({m,n,e:E.length,fullRows:rows});
 }
 return {period:{rr:R.rr,chi:R.C,edges:R.F.best[0],turns:R.F.best[1],paths:R.slopes,W20:R.F.W[2][0],W02:R.F.W[0][2]},compression};
}
if(typeof process!=="undefined")console.log(JSON.stringify(packet()));
