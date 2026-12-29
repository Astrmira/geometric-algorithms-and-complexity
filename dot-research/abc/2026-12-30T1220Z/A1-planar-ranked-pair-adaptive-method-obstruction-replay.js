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

const dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z);
const scale=(a,s)=>a.map(x=>mul(x,s)),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),plus=(a,b)=>a.map((x,i)=>add(x,b[i]));
const ident=r=>Array.from({length:r},(_,i)=>Array.from({length:r},(_,j)=>Q(i===j?1:0)));
const sq=x=>mul(x,x);

const dist=(a,b)=>dot(minus(a,b),minus(a,b));
function width(m,M,b){let v=sub(sub(M,m),sq(b));return cmp(v,Z)<=0||cmp(sq(v),mul(Q(4),mul(sq(b),m)))<=0;}
function bank(t){
 const r=Q(3,4),D=add(ONE,sq(t)),E=sub(sub(ONE,mul(Q(2),t)),sq(t)),
 s=sub(div(mul(r,D),E),mul(r,mul(sq(t),t))),co=div(sub(ONE,sq(t)),D),si=div(mul(Q(2),t),D);
 const x=sub(mul(s,co),r),y=mul(s,si),a=add(sub(s,r),mul(r,t));
 const P=[[sub(Z,r),Z],[r,Z],[Z,r]],query=[[x,y],[x,sub(Z,y)],[sub(s,r),Z],[sub(Z,a),Z]];
 assert(cmp(t,Z)>0&&cmp(t,Q(1,20))<=0&&cmp(r,s)<0&&cmp(s,mul(Q(2),r))<0,'radius');
 assert(cmp(x,Z)>0&&cmp(y,x)>0&&cmp(add(x,y),r)<0&&cmp(a,r)<0,'strict geometry');
 assert(P.every((p,i)=>P.every((q,j)=>i===j||cmp(dist(p,q),ONE)>=0)),'literal separation');
 const R=query.map(q=>P.map(p=>dist(q,p))),order=R.map(row=>row.map((x,i)=>({x,i})).sort((a,b)=>cmp(a.x,b.x)));
 for(let p of order){assert(cmp(p[0].x,p[1].x)<0&&cmp(p[0].x,ONE)<0,'unique covered winner');}
 assert(order.map(p=>p[0].i).join(',')==='2,1,1,0','branch winners');
 assert(eq(R[0][0],R[1][0])&&eq(R[0][1],R[1][1])&&eq(R[0][0],R[2][0]),'mirror and shared first exact');
 const m=P.map((_,i)=>R.map(row=>row[i]).sort(cmp)[0]),M=P.map((_,i)=>R.map(row=>row[i]).sort(cmp).at(-1));
 assert(eq(m[0],R[3][0])&&eq(m[1],R[2][1])&&eq(m[2],R[0][2])&&cmp(m[0],m[1])<0&&cmp(m[1],m[2])<0,'strict global minima');
 assert(eq(R[2][1],sq(sub(mul(Q(2),r),s))),'conditional minimum B geometric');
 assert(cmp(R[0][2],R[2][1])>0,'B conditional beats C');
 assert(cmp(R[0][2],sq(r))<0&&cmp(add(sq(r),sq(y)),ONE)<0,'C minimum below r / lower triangle coverage');
 const noise=mul(Q(5),mul(r,t));for(let i=0;i<3;i++)assert(width(m[i],M[i],mul(Q(2),noise)),'same exact additive transcript at all sites');
 // Reports themselves may involve square roots: m are stored squared; report_i=sqrt(m_i)+noise.
 return {t:t.join('/'),noise:noise.join('/'),sites:P.map(p=>p.map(x=>x.join('/'))),queries:query.map(p=>p.map(x=>x.join('/'))),s:s.join('/'),minimaSquared:m.map(x=>x.join('/')),maximaSquared:M.map(x=>x.join('/')),winner:order.map(p=>p[0].i)};
}
function run(){let cases=[];for(let k=2;k<=33;k++)for(let i=1;i<=3;i++)cases.push(bank(Q(i,10n**BigInt(k))));return {stats:{banks:cases.length,strictWinnerChecks:4*cases.length,probeEqualities:3*cases.length,intervalChecks:3*cases.length},cases:cases.filter((_,i)=>i%12===0||i===cases.length-1)}}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
