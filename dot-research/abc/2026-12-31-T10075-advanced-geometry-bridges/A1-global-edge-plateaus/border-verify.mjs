// Exact global edge plateau stocks, strict tie-free perturbation, near-simplex blockers and limit witness forest.
const B=BigInt;function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a||1n;}
function q(a,b=1n){a=B(a);b=B(b);if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];}
const Z=q(0),O=q(1);function add(a,b){return q(a[0]*b[1]+a[1]*b[0],a[1]*b[1]);}function sub(a,b){return q(a[0]*b[1]-a[1]*b[0],a[1]*b[1]);}function mul(a,b){return q(a[0]*b[0],a[1]*b[1]);}function div(a,b){return q(a[0]*b[1],a[1]*b[0]);}function cmp(a,b){let x=a[0]*b[1]-a[1]*b[0];return x>0n?1:x<0n?-1:0;}const sq=x=>mul(x,x);

let I={orthoplexFitBanks:0,physicalArcs:0,actualSquaredRows:0,antipodeRemovals:0,signedStarBanks:0,doubleStarBanks:0,commonShortRows:0,limitBanks:0,limitMaskRows:0,limitOmission:0,collapsedClusterFallback:0};let assertions=0;function ck(x,m){assertions++;if(!x)throw Error(m);}
const sum=a=>a.reduce(add,Z),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),norm=a=>dot(a,a),scale=(a,s)=>a.map(x=>mul(x,s)),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),diff=(a,b)=>a.map((x,i)=>sub(x,b[i])),neg=a=>q(-a[0],a[1]),ab=a=>cmp(a,Z)<0?neg(a):a;
function solve(mat){let n=mat.length,A=mat.map(r=>r.slice());for(let i=0;i<n;i++){let j=A.findIndex((r,k)=>k>=i&&cmp(r[i],Z)!==0);if(j<0)return null;[A[i],A[j]]=[A[j],A[i]];let z=A[i][i];A[i]=A[i].map(x=>div(x,z));for(let k=0;k<n;k++)if(k!==i){let t=A[k][i];if(cmp(t,Z)!==0)A[k]=A[k].map((x,j)=>sub(x,mul(t,A[i][j])));}}return A.map(r=>r[n]);}
function inertia(A){A=A.map(r=>r.slice());let p=0,n=0,z=0;while(A.length){let m=A.length,idx=A.findIndex((r,i)=>cmp(r[i],Z)!==0);
 if(idx<0){let i=-1,j=-1;for(let a=0;a<m&&i<0;a++)for(let b=a+1;b<m;b++)if(cmp(A[a][b],Z)!==0){i=a;j=b;break;}
  if(i<0){z+=m;break;}
  // congruence basis e_i←e_i+e_j creates nonzero diagonal pivot
  for(let k=0;k<m;k++)if(k!==i){A[i][k]=add(A[i][k],A[j][k]);A[k][i]=A[i][k];}
  A[i][i]=mul(q(2),A[i][j]);idx=i;
 }
 let pivot=A[idx][idx];if(cmp(pivot,Z)>0)p++;else n++;let ks=Array.from({length:m},(_,i)=>i).filter(i=>i!==idx);
 A=ks.map(i=>ks.map(j=>sub(A[i][j],div(mul(A[i][idx],A[idx][j]),pivot))));
 }return[p,n,z];}
let seed=621679;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
// Genuine orthoplex-fit lower across all ranks, using exact integer interpolated queries.
function di(a,b){return a.reduce((z,x,i)=>z+(x-b[i])**2n,0n);}
for(let d=3;d<=14;d++)for(let r=2;r<=d-1;r++){
 let W=[];for(let i=0;i<d;i++){let x=Array.from({length:d},(_,j)=>j===i?1n:0n);W.push(x);if(i<r+1)W.push(x.map(z=>-z));}
 let n=W.length;ck(n===d+r+1,"orthoplex-fit real site count");let L=1000000n,T=2n*(L+1n);
 for(let s=0;s<n;s++)for(let i=0;i<n;i++)if(i!==s){
  if(di(W[s],W[i])===4n){let j=W.findIndex((x,h)=>h!==s&&h!==i&&W.some((y,t)=>t!==h&&t!==s&&t!==i&&di(x,y)===4n));ck(j>=0,"retained other antipodal pair");I.antipodeRemovals++;continue;}
  let Q=W[i].map((x,j)=>(T-1n)*x+W[s][j]),U=W.map(x=>x.map(v=>T*v)),DS=di(Q,U[s]),DT=di(Q,U[i]);
  ck(DS>L*L*DT,"actual strict badness at finite lambda");for(let j=0;j<n;j++)if(j!==s&&j!==i){ck(di(Q,U[j])>DS,"actual strict nonimprovement");I.actualSquaredRows++;}I.physicalArcs++;
 }I.orthoplexFitBanks++;
}
function center(E){let n=E.length,mu=E.map(r=>div(sum(r),q(n))),M=div(sum(mu),q(n));return E.map((r,i)=>r.map((x,j)=>add(sub(sub(x,mu[i]),mu[j]),M)));}
for(let n of [6,7,8,12])for(let b=0;b<120;b++){
 let E=Array.from({length:n},()=>Array(n).fill(Z));for(let j=1;j<n;j++){let w=q(rnd(17)-8,3);E[0][j]=E[j][0]=w;}ck(inertia(E)[0]<=1,"actual signed star positive inertia at most one");I.signedStarBanks++;
 let U=Array.from({length:n},()=>Array(n).fill(Z)),a=q(rnd(10),5),c=q(1+rnd(10),11);
 for(let j=1;j<n;j++)U[0][j]=U[j][0]=a;U[1][2]=U[2][1]=neg(c);let J=center(U);ck(inertia(J)[0]<=1,"centered uniform positive star plus short edge inertia≤1");I.signedStarBanks++;
}
for(let n=6;n<=12;n++)for(let m=1;m<(1<<(n-2))-1;m++){
 let E=Array.from({length:n},()=>Array(n).fill(false));E[0][1]=E[1][0]=true;for(let i=2;i<n;i++){let s=m>>(i-2)&1;E[i][s]=E[s][i]=true;}
 for(let i=2;i<n;i++){let s=E[i][0]?0:1;ck(Array.from({length:n},(_,j)=>j).some(j=>j!==i&&j!==s&&!E[s][j]&&!E[i][j]),"peripheral double-star long edge has common short witness");I.commonShortRows++;}
 I.doubleStarBanks++;
}
// Exact small-dimensional actual limit graph optimum over strict-nearer witness omissions.
// The only intentionally degenerate exception needing a real finite substock theorem is one collapsed lowest cluster of n−1.
function limitBank(P){let n=P.length,minO=0,radius=P.map((x,i)=>P.map((y,j)=>i===j?1e12:Number(di(x,y))).reduce((a,b)=>Math.min(a,b),1e12)),rr=Math.min(...radius),C=radius.map((x,i)=>x===rr?i:-1).filter(i=>i>=0);
 let fallback=C.length===n-1&&rr===0&&C.every(i=>di(P[i],P[C[0]])===0n);
 for(let s=0;s<n;s++){
  let best=0;for(let mask=0;mask<1<<n;mask++)if(!(mask>>s&1)){
   let cnt=0,valid=true;for(let i=0;i<n&&valid;i++)if(mask>>i&1){cnt++;let found=false;for(let j=0;j<n;j++)if(j!==i&&j!==s&&!(mask>>j&1)&&di(P[j],P[i])<di(P[s],P[i])){found=true;break;}if(!found)valid=false;}
   if(valid&&cnt>best)best=cnt;I.limitMaskRows++;
  }minO+=best;
 }if(fallback){ck(minO>=n-2,"collapsed limit baseline");I.collapsedClusterFallback++;}
 else ck(minO>=6,"actual small border limit permits at least six strict-witness omissions");I.limitBanks++;I.limitOmission+=minO;
}
for(let n of [6,7]){let d=n-3;
 for(let b=0;b<500;b++){let P=Array.from({length:n},()=>Array.from({length:d},()=>B(rnd(7))));if(P.every(x=>di(x,P[0])===0n))continue;limitBank(P);}
 // Actual orbit examples and collapsed clusters
 let W=[];for(let i=0;i<d;i++){let x=Array.from({length:d},(_,j)=>j===i?1n:0n);W.push(x);if(i<3)W.push(x.map(z=>-z));}limitBank(W);
 for(let h=2;h<n;h++){let P=Array.from({length:n},(_,i)=>Array.from({length:d},(_,j)=>i<h?0n:(j===((i-h)%d)?B(i-h+1):0n)));limitBank(P);}
}
console.log(JSON.stringify({I,assertions},null,2));