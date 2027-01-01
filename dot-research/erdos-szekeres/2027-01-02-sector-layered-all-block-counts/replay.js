// Node.js standalone. Exact integer rational geometry, no dependencies.
const assert = (v,m="assert")=>{if(!v)throw Error(m)};
let seed=0x7485ab39;function rand(m){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;seed>>>=0;return seed%m}
function det(p,q,r){return p[0]*(q[1]*r[2]-q[2]*r[1])-p[1]*(q[0]*r[2]-q[2]*r[0])+p[2]*(q[0]*r[1]-q[1]*r[0])}
function geom(P){
 let n=P.length,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
 let den=P[j][0]*P[i][2]-P[i][0]*P[j][2],num=P[j][1]*P[i][2]-P[i][1]*P[j][2];assert(den>0n,"x-order");E.push([i,j,num,den])}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)assert(det(P[i],P[j],P[k])!==0n,"GP");
 E.sort((a,b)=>{let d=a[2]*b[3]-b[2]*a[3];return d<0n?-1:d>0n?1:a[0]-b[0]||a[1]-b[1]});
 let rank=E=>{let A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:-999));for(let [i,j]of E)for(let h=0;h<=i;h++)if(A[h][i]>=0)A[h][j]=Math.max(A[h][j],A[h][i]+1);return A}
 let U=rank(E),C=rank(E.slice().reverse());return {E,U,C,H:U[0][n-1]+C[0][n-1]};
}



function choose(n,k){if(k<0||k>n)return 0n;k=Math.min(k,n-k);let r=1n;for(let j=1;j<=k;j++)r=r*BigInt(n-j+1)/BigInt(j);return r}
function max(a,b){return a>b?a:b}function min(a,b){return a<b?a:b}
function metrics(P){
 let {E,U,C}=geom(P),n=P.length,B=E.filter(x=>x[2]>0n),K=E.filter(x=>x[2]<0n);
 assert(B.length+K.length===E.length,"distinct y");
 function inRank(ed){let R=Array(n).fill(0);for(let[i,j]of ed)R[j]=Math.max(R[j],R[i]+1);return R}
 function outRank(ed){let R=Array(n).fill(0);for(let[i,j]of ed)R[i]=Math.max(R[i],R[j]+1);return R}
 let ub=inRank(B),cb=outRank(B),cc=outRank(K.slice().reverse()),d=Math.max(...cc),
 a=Math.max(0,...U.flat()),b=Math.max(0,...cb.map((x,i)=>x+cc[i])),v=Math.max(0,...C.flat()),chi=Math.max(1,...U.flatMap((r,i)=>r.map((x,j)=>x+C[i][j])));
 return {a,b,v,chi,d,ub,cb,cc,U,C,bcup:Math.max(...ub),bcap:Math.max(...cb)};
}
function lowjoin(L,R){
 let dy=L.map(z=>z[1]).reduce(max)-R.map(z=>z[1]).reduce(min)+1n;
 R=R.map(([x,y])=>[x,y+dy]);
 let Y=L.concat(R).map(z=>z[1]).reduce(max)-L.concat(R).map(z=>z[1]).reduce(min),W=max(L.at(-1)[0]-L[0][0],R.at(-1)[0]-R[0][0]);
 let dx=L.at(-1)[0]-R[0][0]+(Y+1n)*(W+1n)+1n;
 return L.concat(R.map(([x,y])=>[x+dx,y]));
}
function sharp(a,b){if(!a||!b)return [[0n,0n]];return lowjoin(sharp(a,b-1),sharp(a-1,b))}
function centerJoin(G){
 let S=G.flat().flat().map(x=>x<0n?-x:x).reduce(max)+1n,L=1000n*BigInt(G.length+1)**3n*S;
 return G.flatMap((P,i)=>P.map(([x,y])=>[L*BigInt(i)+x,-L*BigInt(i)**2n+y,1n]));
}
function tags(k,z){let T=[];for(let i=1;i<=k;i++)T.push(i<z?"V".repeat(z-i)+(i===1?"":"H"):"H".repeat(i+1-z)+(i===k?"":"V"));return T}
function prefixOK(T){for(let i=0;i<T.length;i++)for(let j=0;j<T.length;j++)if(i!==j)assert(!T[i].startsWith(T[j]),"prefix partition");}
function grade(a,b,T){
 let sum=0n;for(let t of T){let h=t.split("H").length-1,v=t.length-h;sum+=choose(a+b-t.length,a-h)}return sum;
}
function checkBlocks(P,G,a,b,stats,expect){
 let R=metrics(P),K=a+b,k=G.length,n=P.length;assert(R.d<=1&&R.a<=a&&R.b<=b&&R.chi<=K,"sector");
 let A=[],B=[],I=[],lo=0;for(let Q of G){let q=metrics(Q.map(p=>[...p,1n]));A.push(q.a);B.push(q.v);I.push([lo,lo+Q.length]);assert(q.d===0);assert(BigInt(Q.length)<=choose(q.a+q.v,q.a));lo+=Q.length}
 let x=A.map(q=>a-q),y=B.map(q=>b-q);
 for(let i=0;i<k;i++){
  assert(x[i]>=+(i>0)&&y[i]>=+(i<k-1),"cross reserve");
  for(let j=i+1;j<k;j++){
   let H=0;for(let p=I[i][0];p<I[i][1];p++)for(let q=I[j][0];q<I[j][1];q++)H=Math.max(H,R.U[p][q]+R.C[p][q]);assert(H===A[j]+B[i]+j-i+1,"exact cross H");assert(x[j]+y[i]>=j-i+1);stats.crossPairs++;
  }
 }
 if(k>1){
 let low=Math.max(1,...x.map((u,i)=>i+2-u)),high=Math.min(k+1,...y.map((u,i)=>i+1+u));assert(low<=high);
 let T=tags(k,low);prefixOK(T);for(let i=0;i<k;i++){let h=T[i].split("H").length-1,v=T[i].length-h;assert(h<=x[i]&&v<=y[i]);}
 assert(grade(a,b,T)<=choose(K,a));
 }
 assert(BigInt(n)<=choose(K,a));
 literal(P,R,stats);if(expect)assert(BigInt(n)===choose(K,a),"sharp");
 stats.layered++;stats.labels+=n;stats.maxN=Math.max(stats.maxN,n);
 return R;
}
function randStock(n,positive=false){
 for(;;){let Y=Array.from({length:n},()=>rand(1000000));if(new Set(Y).size<n)continue;if(positive)Y.sort((a,b)=>a-b);let X=Array.from({length:n},()=>rand(1000000)).sort((a,b)=>a-b);if(new Set(X).size<n)continue;
 let P=X.map((x,i)=>[BigInt(x),BigInt(Y[i])]);let ok=true;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let l=j+1;l<n;l++)if(!det([...P[i],1n],[...P[j],1n],[...P[l],1n]))ok=false;if(ok)return P;}
}
function freeSkew(L,R){
 let sx=20n*(L.map(p=>p[1]).reduce(max)-L.map(p=>p[1]).reduce(min)+1n);
 let sy=20n*(R.map(p=>p[0]).reduce(max)-R.map(p=>p[0]).reduce(min)+1n);
 L=L.map(([x,y])=>[x*sx,y]);R=R.map(([x,y])=>[x,y*sy]);
 let t=(G)=>{let x=G.map(p=>p[0]).reduce(min),y=G.map(p=>p[1]).reduce(min);return G.map(p=>[p[0]-x,p[1]-y])};L=t(L);R=t(R);
 let S=100n*(L.concat(R).flat().reduce(max)+1n);
 return L.map(p=>[...p,1n]).concat(R.map(([x,y])=>[x+S,y-S,1n]));
}

function literal(P,g,stats){let n=P.length;if(n>10)return;let U=Array.from({length:n},()=>Array(n).fill(0)),C=U.map(r=>r.slice());let dc=0;
 for(let mask=1;mask<(1<<n);mask++){let I=Array.from({length:n},(_,i)=>i).filter(i=>mask>>i&1),a=I[0],b=I.at(-1),D=[];for(let q=1;q+1<I.length;q++)D.push(det(P[I[q-1]],P[I[q]],P[I[q+1]]));if(D.every(d=>d>0n)){U[a][b]=Math.max(U[a][b],I.length-1);if(I.slice(1).every((j,k)=>P[j][1]*P[I[k]][2]<P[I[k]][1]*P[j][2]))dc=Math.max(dc,I.length-1)}if(D.every(d=>d<0n))C[a][b]=Math.max(C[a][b],I.length-1);}
 assert(dc===g.d);for(let i=0;i<n;i++)for(let j=i;j<n;j++){assert(g.U[i][j]===U[i][j]&&g.C[i][j]===C[i][j]);stats.literal+=2}
}
function run(mode="small"){
 let maxK=mode==="small"?7:9,randomN=mode==="small"?300:2000,arbitraryN=mode==="small"?1000:12000;
 let coverage=new Set(),coverageExtra=new Set();let stats={layered:0,labels:0,maxN:0,crossPairs:0,equality:0,extraCapEquality:0,arbitraryTried:0,arbitraryEligible:0,arbitraryTight:0,arbitraryInternalC:0,literal:0},first=null;
 for(let a=1;a<=maxK-1;a++)for(let b=1;b<=maxK-a;b++)for(let k=2;k<=a+b;k++)for(let z=2;z<=k;z++){
  if(z-1>b||k+1-z>a)continue;let T=tags(k,z),G=T.map(t=>{let h=t.split("H").length-1,v=t.length-h;return sharp(a-h,b-v)}),P=centerJoin(G);
  if(P.length>180)continue;let R=checkBlocks(P,G,a,b,stats,true);stats.equality++;coverage.add(a+","+b+","+k);
  if(z>=k-1){assert(R.v<=b+1);stats.extraCapEquality++;coverageExtra.add(a+","+b+","+k)}
 }
 for(let a=1;a<=maxK-1;a++)for(let b=1;b<=maxK-a;b++)for(let k=2;k<=a+b;k++)if(choose(a+b,a)<=180n){assert(coverage.has(a+","+b+","+k));if(k<=Math.min(a+b,b+2))assert(coverageExtra.has(a+","+b+","+k));}
 stats.coverage=coverage.size;stats.coverageExtra=coverageExtra.size;
 for(let z=0;z<randomN;z++){let k=2+rand(6),G=Array.from({length:k},()=>randStock(1+rand(7),true)),P=centerJoin(G),R=metrics(P),a=R.a+rand(2),b=Math.max(R.b,R.chi-a)+rand(2);if(a+b<R.chi)b=R.chi-a;checkBlocks(P,G,a,b,stats,false);}
 for(let z=0;z<arbitraryN;z++){
  let L=randStock(2+rand(8)),R=randStock(2+rand(8)),P=freeSkew(L,R),M=metrics(P);stats.arbitraryTried++;literal(P,M,stats);
  if(M.d!==1)continue;
  let m=L.length,A=metrics(P.slice(0,m)),B=metrics(P.slice(m));
  let rot=P.slice(m).map(([x,y,w])=>[-y,x,w]).sort((p,q)=>p[0]<q[0]?-1:1),rotM=metrics(rot);
  assert(rotM.a===B.b,"rotated cup identity");
  let a=M.a,b=M.b;if(M.chi>a+b)continue;stats.arbitraryEligible++;
  assert(A.v+B.bcup+2<=M.chi,"full cap left lower");
  assert(A.bcap+rotM.v+2<=M.chi,"full cap right lower");
  if(A.bcap===b-1&&B.bcup===a-1){stats.arbitraryTight++;if(A.d||B.d)stats.arbitraryInternalC++;
   assert(A.v<=b-1&&rotM.v<=a-1);assert(BigInt(m)<=choose(a+b-1,a));assert(BigInt(P.length-m)<=choose(a+b-1,a-1));assert(BigInt(P.length)<=choose(a+b,a));
   if(!first&&(A.d||B.d))first={P:P.map(p=>p.map(String)),m,a,b,chi:M.chi,left:[A.a,A.b,A.v,A.d],right:[B.a,B.b,B.v,B.d],rot:[rotM.a,rotM.v]};
  }
 }
 return {mode,stats,first}
}
if(typeof process!=="undefined"&&process.argv[1]&&process.argv[1].endsWith(".js"))console.log(JSON.stringify(run(process.argv[2]||"default")));
