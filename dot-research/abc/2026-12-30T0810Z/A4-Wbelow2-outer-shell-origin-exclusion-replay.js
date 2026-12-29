'use strict';
// Independent arithmetic replay. Run: node A1-volume-ellipsoid-query-batch-compression-replay.js
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){const t=a%b;a=b;b=t;}return a||1n;}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denominator');if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,abs=a=>[a[0]<0n?-a[0]:a[0],a[1]];
const eq=(a,b)=>cmp(a,b)===0,Z=Q(0),ONE=Q(1),HALF=Q(1,2),minQ=(a,b)=>cmp(a,b)<=0?a:b;
function assert(x,msg){if(!x)throw Error(msg);}
function solve(A,B){let n=A.length,M=A.map((a,i)=>a.concat(B[i])),b=B[0].length;
 for(let j=0;j<n;j++){let k=j;while(k<n&&eq(M[k][j],Z))k++;assert(k<n,'singular');[M[k],M[j]]=[M[j],M[k]];
 let p=M[j][j];for(let i=j;i<n+b;i++)M[j][i]=div(M[j][i],p);
 for(let r=0;r<n;r++)if(r!==j&&!eq(M[r][j],Z)){p=M[r][j];for(let i=j;i<n+b;i++)M[r][i]=sub(M[r][i],mul(p,M[j][i]));}}
 return M.map(a=>a.slice(n));}
function psdRank(G){let A=G.map(r=>r.slice()),n=G.length,rank=0;
 for(let i=0;i<n;i++){let p=A[i][i];assert(cmp(p,Z)>=0,'not PSD');if(eq(p,Z)){for(let j=i+1;j<n;j++)assert(eq(A[i][j],Z),'zero diag nonzero row');continue;}rank++;
 for(let j=i+1;j<n;j++)for(let k=j;k<n;k++)A[j][k]=A[k][j]=sub(A[j][k],div(mul(A[i][j],A[i][k]),p));}return rank;}


const dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),scale=(a,s)=>a.map(x=>mul(x,s)),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),sq=x=>mul(x,x);
const margin=(y,u)=>sub(mul(Q(2),dot(y,u)),dot(u,u));
const one=Q(1),zero=Q(0);
function lowerCase(n){
 const e=Q(1,n),z=add(Q(2),e),t=sub(one,e),h=div(sq(e),Q(10));
 const v=Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>Q(i===j?2:-1)));
 const U=v.map(a=>plus(scale(a,t),Array(3).fill(h))),south=Array(3).fill(Q(-2)),Y=v.map(a=>plus(scale(a,Q(-1)),Array(3).fill(mul(Q(-1),z))));
 const P=U.concat([south],Y),A=P.map(y=>P.map(u=>cmp(margin(y,u),zero)));
 let literal=0,primal=0,dual=0;
 for(let i=0;i<7;i++)for(let j=0;j<7;j++){assert(A[i][j]!==0,'strict signs');literal++;}
 for(let j=0;j<7;j++){assert([4,5,6].filter(i=>A[i][j]>0).length>=2,'primal');primal++;}
 for(let i=0;i<7;i++){assert([0,1,2].filter(j=>A[i][j]>0).length<=2,'dual');dual++;}
 assert(P.every((_,i)=>A[i].some(a=>a<0)),'no singleton');
 assert(P.every((_,j)=>A[4][j]>0||A[5][j]>0),'two suffice');
 const lambda=[div(Q(2),mul(Q(3),add(Q(2),h))),div(Q(2),mul(Q(3),add(Q(2),h))),div(Q(2),mul(Q(3),add(Q(2),h))),div(h,add(Q(2),h))];
 for(let j=0;j<3;j++)assert(eq(P.slice(0,4).reduce((s,u,i)=>add(s,mul(lambda[i],u[j])),zero),zero),'positive barycenter');
 assert(eq(lambda.reduce(add,zero),one)&&lambda.every(x=>cmp(x,zero)>0),'barycentric weights');
 const R2=dot(Y[0],Y[0]),r2=dot(U[0],U[0]);
 assert(P.every(u=>cmp(dot(u,u),R2)<=0),'all-site max radius');
 assert(cmp(dot(south,south),r2)>0,'south sufficiently outer');
 assert(cmp(mul(Q(3),r2),R2)<0,'ratio below 1/sqrt3');
 return {n,ratioSquared:div(r2,R2).join('/'),literal,primal,dual};}
function exactTwo(a,b,c){
 // Rational unit-sphere tetrahedron: (±a,0,b)/c, (0,±a,−b)/c.
 assert(a*a+b*b===c*c,'unit parameter');
 const P=[[a,0,b],[-a,0,b],[0,a,-b],[0,-a,-b]].map(u=>u.map(x=>Q(x,c)));
 let C=P.map(y=>P.map(u=>cmp(margin(y,u),zero))),literal=0;
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){assert(C[i][j]===(Math.floor(i/2)===Math.floor(j/2)?1:-1),'two disjoint cliques');literal++;}
 for(let i=0;i<3;i++)assert(eq(P.reduce((s,u)=>add(s,u[i]),zero),zero),'zero barycenter');
 const D=P.slice(1).map(u=>u.map((x,i)=>sub(x,P[0][i])));assert(psdRank(D.map(a=>D.map(b=>dot(a,b))))===3,'full-dimensional tetra');
 return {a,b,c,literal};}
function alphaCheck(){
 const poly=h=>sub(add(mul(Q(2),mul(sq(h),h)),mul(Q(3),sq(h))),Q(2));
 const low=Q(8029312563n,10000000000n),high=Q(8029312564n,10000000000n);
 const h=x=>sub(one,div(sq(x),Q(2)));
 assert(cmp(poly(h(low)),zero)>0&&cmp(poly(h(high)),zero)<0,'algebraic threshold bracket');
 let rows=[];
 for(let j=803;j<=1000;j++){
  const alpha=Q(j,1000),s=div(alpha,Q(2)),H=sub(one,mul(Q(2),sq(s))),t=div(s,H);
  const squaredGap=sub(mul(Q(4),mul(sub(one,sq(s)),sub(one,sq(t)))),sq(add(one,mul(Q(2),mul(s,t)))));
  assert(cmp(poly(H),zero)<0,'polynomial sign');
  assert(cmp(squaredGap,zero)<0,'square-root comparison via squaring');
  assert(eq(mul(squaredGap,sq(H)),poly(H)),'squared-gap algebra identity');
  rows.push({alpha:alpha.join('/'),poly:poly(H).join('/'),gap:squaredGap.join('/')});
 }
 return {rootBracket:[low.join('/'),high.join('/')],rows};
}
function run(){const lower=[10,11,20,50,100,1000,10000,100000,1000000,1000000000].map(lowerCase),two=[];
 for(let m=5;m<=32;m++)for(let n=1;n<m;n++){let a=2*m*n,b=m*m-n*n,c=m*m+n*n;if(4*a*a<c*c)two.push(exactTwo(a,b,c));}
 const alpha=alphaCheck(),sum=(a,k)=>a.reduce((s,x)=>s+(x[k]||0),0);
 return {lower,two,alpha,stats:{lower:lower.length,two:two.length,comparisons:sum(lower,'literal')+sum(two,'literal'),primal:sum(lower,'primal'),dual:sum(lower,'dual'),polynomialControls:alpha.rows.length}};}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));