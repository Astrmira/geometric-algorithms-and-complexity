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


const dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),scale=(a,s)=>a.map(x=>mul(x,s)),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),sq=x=>mul(x,x),cross=(a,b)=>sub(mul(a[0],b[1]),mul(a[1],b[0]));
const rho=e=>div(add(ONE,e),sub(ONE,e));
function reflect(q,a,b){const v=minus(b,a);return minus(plus(a,scale(v,mul(Q(2),div(dot(minus(q,a),v),dot(v,v))))),minus(q,a));}
function hull(P){let a=P.slice().sort((p,q)=>cmp(p[0],q[0])||cmp(p[1],q[1]));const half=a=>{let H=[];for(let p of a){while(H.length>=2&&cmp(cross(minus(H[H.length-1],H[H.length-2]),minus(p,H[H.length-1])),Z)<=0)H.pop();H.push(p);}return H;};return half(a).slice(0,-1).concat(half(a.slice().reverse()).slice(0,-1));}
function clip(H,n,b){let R=[];for(let i=0;i<H.length;i++){let p=H[i],q=H[(i+1)%H.length],u=sub(dot(p,n),b),v=sub(dot(q,n),b),ui=cmp(u,Z)<=0,vi=cmp(v,Z)<=0;if(ui)R.push(p);if(ui!==vi)R.push(plus(p,scale(minus(q,p),div(u,sub(u,v)))));}return R;}

function run(){
 let P=[[-5000,0],[5000,0],[10786,8157]].map(v=>v.map(x=>Q(x,10000))),
 Qq=[[9964,2610],[9964,-2610],[-2,8658]].map(v=>v.map(x=>Q(x,10000))),d=Q(13,50),b=mul(Q(2),d);
 const D=(x,y)=>dot(minus(x,y),minus(x,y));
 const sep=[D(P[0],P[1]),D(P[0],P[2]),D(P[1],P[2])];
 assert(eq(sep[0],ONE)&&cmp(sep[1],ONE)>0&&cmp(sep[2],ONE)>0,'AB unique closest pair');
 let values=Qq.map(q=>P.map(p=>D(q,p))),winners=values.map(row=>row.map((d,i)=>({d,i})).sort((a,b)=>cmp(a.d,b.d))).map(row=>{assert(cmp(row[0].d,row[1].d)<0,'unique winner');return row[0].i});
 assert(winners.join(',')==='2,1,0','all sites possible unique');
 assert(eq(values[0][0],values[1][0])&&eq(values[0][1],values[1][1]),'two identical exact probe values');
 let report=[];
 for(let i=0;i<3;i++){
  let ds=values.map(x=>x[i]).sort(cmp),lo=ds[0],hi=ds[2],X=sub(sub(hi,lo),sq(b)),slack=sub(mul(Q(4),mul(sq(b),lo)),sq(X));
  assert(cmp(X,Z)<=0||cmp(slack,Z)>0,'strict additive interval overlap');
  report.push({lo:lo.join('/'),hi:hi.join('/'),upperSquareSlack:slack.join('/'),squaredDifferenceTerm:X.join('/')});
 }
 const H=hull(P.concat(Qq));let vertices=[],max=Z;
 for(let i=0;i<3;i++){let R=H;for(let j=0;j<3;j++)if(i!==j)R=clip(R,scale(minus(P[j],P[i]),Q(2)),sub(dot(P[j],P[j]),dot(P[i],P[i])));
  for(let q of R){let dist=D(q,P[i]);assert(cmp(dist,ONE)<0,'full convex region covered');if(cmp(dist,max)>0)max=dist;vertices.push({cell:i,q:q.map(x=>x.join('/')),dist:dist.join('/')});}
 }
 return {P:P.map(v=>v.map(x=>x.join('/'))),queries:Qq.map(v=>v.map(x=>x.join('/'))),delta:d.join('/'),separationSquared:sep.map(x=>x.join('/')),squaredDistances:values.map(r=>r.map(x=>x.join('/'))),winners,report,maxCoverSquared:max.join('/'),hull:H.map(v=>v.map(x=>x.join('/'))),vertices,stats:{coveredVertices:vertices.length,reportIntervals:report.length,exactMirrors:2}};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));