'use strict';
const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero');if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]};
const add=(a,b)=>Q(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),neg=a=>Q(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],cmp=(a,b)=>a[0]*b[1]-a[1]*b[0];
const tr=A=>A[0].map((_,j)=>A.map(r=>r[j]));
const mm=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,x,k)=>add(s,mul(x,B[k][j])),Q(0))));
const ma=(A,B)=>A.map((r,i)=>r.map((x,j)=>add(x,B[i][j])));
const mn=A=>A.map(r=>r.map(neg)),ms=(A,B)=>ma(A,mn(B));
const sc=(A,s)=>A.map(r=>r.map(x=>mul(x,s)));
const meq=(A,B)=>A.length===B.length&&A[0].length===B[0].length&&A.every((r,i)=>r.every((x,j)=>eq(x,B[i][j])));
const mat=A=>A.map(r=>r.map(x=>Array.isArray(x)?Q(...x):Q(x)));
const I=Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>Q(i===j?1:0))),J=I.map(r=>r.map(()=>Q(1)));
function inv(A){let n=A.length,B=A.map((r,i)=>[...r,...Array.from({length:n},(_,j)=>Q(i===j?1:0))]);for(let i=0;i<n;i++){let j=i;while(j<n&&B[j][i][0]===0n)j++;if(j===n)throw Error('singular');if(j!==i)[B[i],B[j]]=[B[j],B[i]];let p=B[i][i];B[i]=B[i].map(x=>div(x,p));for(j=0;j<n;j++)if(j!==i){let c=B[j][i];B[j]=B[j].map((x,k)=>sub(x,mul(c,B[i][k])))}}return B.map(r=>r.slice(n))}
const det3=A=>add(add(mul(A[0][0],sub(mul(A[1][1],A[2][2]),mul(A[1][2],A[2][1]))),mul(A[0][1],sub(mul(A[1][2],A[2][0]),mul(A[1][0],A[2][2])))),mul(A[0][2],sub(mul(A[1][0],A[2][1]),mul(A[1][1],A[2][0]))));
let checks=0,graphChecks=0;const assert=x=>{if(!x)throw Error('failed '+checks);checks++};const fmt=x=>x[0]+'/'+x[1];
const A=mat([[1,-16,-2],[0,0,-1],[0,46,-1]]),B=mat([[0,0,-1],[1,-1,-1],[0,4,[-19,46]]]),S=mm(tr(A),B);
assert(eq(det3(A),Q(46)));assert(meq(S,tr(S)));assert(meq(S,mat([[0,0,-1],[0,184,-3],[-1,-3,[157,46]]])));
let F=Array.from({length:3},(_,i)=>tr([tr(A)[i],tr(B)[i]])),spd=[];
for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let P=mn(mm(tr(F[i]),F[j]));assert(meq(P,tr(P)));let d=sub(mul(P[0][0],P[1][1]),mul(P[0][1],P[1][0]));assert(P[0][0][0]>0n&&d[0]>0n);spd.push({i,j,P:P.map(r=>r.map(fmt)),det:fmt(d)})}
const params=[Q(1,2),Q(3,4),Q(99,100),Q(1,4)];
const lcm=(a,b)=>a/gcd(a,b)*b;
const integerVec=v=>{let den=v.reduce((s,x)=>lcm(s,x[1]),1n);return v.map(x=>x[0]*(den/x[1]))};
let physical=[],totalPairs=0,totalWithin=0,totalCross=0,totalSame=0,totalSites=0;
for(const a of params){
  const e=sub(Q(1),a),G=ma(sc(I,e),sc(J,a)),Gi=inv(G);assert(meq(mm(G,Gi),I));
  // Actual graph normal projection and PDE velocity checks at off-origin rational states.
  for(let n=1;n<=6;n++){
    let x=Q(n,97),y=Q(2*n-7,113),X=ma(sc(A,x),sc(B,y));
    let V=ma(A,sc(B,Q(n,1000)));assert(det3(V)[0]!==0n);
    let C=ma(I,mm(mm(X,Gi),tr(X))),Ci=inv(C),M=ma(G,mm(tr(X),X)),Mi=inv(M);
    let Y=mm(mm(C,inv(tr(V))),S);
    assert(meq(ms(I,mm(mm(X,Mi),tr(X))),Ci));graphChecks++;
    assert(meq(mm(mm(tr(V),Ci),Y),S));graphChecks++;
    // Reconstruct full graph connection projection and its curvature antisymmetry.
    const Omx=mm(mm(Mi,tr(X)),V),Omy=mm(mm(Mi,tr(X)),Y);
    const Cxy=ms(mm(tr(V),Y),mm(mm(tr(V),X),Omy)),Cyx=ms(mm(tr(Y),V),mm(mm(tr(Y),X),Omx));
    assert(meq(Cxy,Cyx));graphChecks++;
  }
  const [an,ad]=a, en=ad-an;
  const dot=(v,w)=>{let t=0n,u=0n,s=0n,h=0n;for(let i=0;i<3;i++){t+=v[i]*w[i];u+=v[i];s+=w[i];h+=v[3+i]*w[3+i]}return en*t+an*u*s+ad*h};
  const h=Q(1,10000000000n);
  for(const k of [2,3,5,8]) {
    const gamma=div(mul(h,h),Q(1000000*k*k)),eta=div(gamma,e);
    const T=ms(I,sc(J,eta)),sites=[];
    for(let i=0;i<k;i++)for(let j=0;j<k;j++){
      let x=mul(h,Q(i,k)),y=mul(h,Q(j,k)),X=ma(sc(A,x),sc(B,y)),P=ms(I,sc(mm(Gi,mm(tr(X),X)),Q(1,2))),Pt=mm(P,T);
      let Z=tr([...Pt,...mm(X,Pt)]),g=i*k+j;
      Z.forEach((z,i)=>{let v=integerVec(z),n=dot(v,v);assert(n>0n);sites.push({v,n,g,i})});
    }
    let within=0,cross=0,same=0,maxbits=0;
    const lo=sub(a,gamma),hi=add(a,gamma);assert(lo[0]>0n&&cmp(hi,Q(1))<0n);
    for(let i=0;i<sites.length;i++)for(let j=i+1;j<sites.length;j++){
      const u=sites[i],v=sites[j],D=dot(u.v,v.v),N=u.n*v.n;
      if(u.g===v.g){within++;assert(D<0n||D*D*lo[1]*lo[1]<=lo[0]*lo[0]*N)}
      else {cross++;same+=u.i===v.i?1:0;assert(D>0n&&D*D*hi[1]*hi[1]>=hi[0]*hi[0]*N)}
    }
    for(let s of sites)for(let x of s.v)maxbits=Math.max(maxbits,(x<0n?-x:x).toString(2).length);
    totalSites+=sites.length;totalPairs+=within+cross;totalWithin+=within;totalCross+=cross;totalSame+=same;
    physical.push({a:fmt(a),k,r:k*k,sites:sites.length,within,cross,sameLabelCross:same,margin:fmt(gamma),maxCoordinateBits:maxbits});
  }
}
console.log(JSON.stringify({checks,graphChecks,spd,physical,totalSites,totalPairs,totalWithin,totalCross,totalSame},null,2));
