"use strict";
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c}return a;}
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw "zero divisor";if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]};
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>Q(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>mul(a,Q(b[1],b[0])),abs=a=>a[0]<0n?neg(a):a,cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],num=a=>Number(a[0])/Number(a[1]),fmt=a=>a[0]+"/"+a[1],zero=Q(0),one=Q(1);
const sum=a=>a.reduce(add,Q(0)),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),vsub=(a,b)=>a.map((v,i)=>sub(v,b[i])),lsq=a=>dot(a,a),l1=a=>sum(a.map(abs));
function inv(A){let n=A.length,B=A.map((row,i)=>[...row,...Array.from({length:n},(_,j)=>Q(Number(i===j)))]);
 for(let k=0;k<n;k++){let j=k;while(j<n&&!B[j][k][0])j++;if(j===n)return null;if(j!==k)[B[k],B[j]]=[B[j],B[k]];
 let s=B[k][k];B[k]=B[k].map(v=>div(v,s));
 for(let u=0;u<n;u++)if(u!==k){let d=B[u][k];if(d[0])B[u]=B[u].map((v,j)=>sub(v,mul(d,B[k][j])));}}
 return B.map(row=>row.slice(n));
}
function determinant(A){let B=A.map(r=>r.slice()),D=one;
 for(let k=0;k<B.length;k++){let j=k;while(j<B.length&&!B[j][k][0])j++;if(j===B.length)return zero;if(j!==k){[B[k],B[j]]=[B[j],B[k]];D=neg(D);}
 let a=B[k][k];D=mul(D,a);
 for(let i=k+1;i<B.length;i++){let c=div(B[i][k],a);for(let j=k+1;j<B.length;j++)B[i][j]=sub(B[i][j],mul(c,B[k][j]));B[i][k]=zero;}
 }return D;
}
const matvec=(A,x)=>A.map(r=>dot(r,x)),trans=A=>A[0].map((_,j)=>A.map(r=>r[j]));
function sphere(p){let L=lsq(p),d=add(one,L);return [...p.map(t=>div(mul(Q(2),t),d)),div(sub(one,L),d)];}
function evalV(x){let a=[one,...x],v=[];for(let i=0;i<5;i++)for(let j=i;j<5;j++)v.push(mul(a[i],a[j]));return v;}
const gram=L=>L.map(v=>L.map(w=>dot(v,w)));
function project(v,L,G){const c=matvec(G,L.map(t=>dot(t,v)));return {c,p:v.map((_,i)=>sum(L.map((x,j)=>mul(x[i],c[j]))))};}
function lineSq(x,a,b){let u=vsub(x,a),v=vsub(b,a),c=dot(u,v);return sub(lsq(u),div(mul(c,c),lsq(v)));}
function flatSq(x,A){let L=[];for(let a of A.slice(1)){let u=vsub(a,A[0]),K=[...L,u];if(inv(gram(K)))L.push(u);}
 let v=vsub(x,A[0]);return L.length?lsq(vsub(v,project(v,L,inv(gram(L))).p)):lsq(v);}
function choose(n,r){let out=[];function go(i,x){if(x.length===r){out.push(x);return;}for(let j=i;j<=n-(r-x.length);j++)go(j+1,[...x,j]);}go(0,[]);return out;}
function anchored(P,initial,w){
 let n=P.length,r=initial.length,V=P.map(evalV),L=initial.map(i=>V[i]),G=inv(gram(L));if(!G)throw "initial rank";
 let repr=V.map(t=>project(t,L,G)),sigma=V.map((v,i)=>l1(vsub(v,repr[i].p))),W=sum(w),M=div(sum(w.map((v,i)=>mul(v,sigma[i]))),W);
 if(!M[0])throw "zero mean control";let scales=sigma.map(s=>add(one,div(s,M))),norm=repr.map((v,i)=>v.c.map(t=>div(t,scales[i])));
 let best=null,D=zero,examined=0;
 for(let I of choose(n,r)){let d=abs(determinant(trans(I.map(j=>norm[j]))));examined++;if(cmp(d,D)>0n){D=d;best=I;}}
 let g=inv(trans(best.map(j=>norm[j]))),anchors=best.map(i=>P[i]),vals=[],coefChecks=0,maxCoef=zero,pairs=[[0,1,2,3],[0,2,1,3],[0,3,1,2]];
 let triMin=null;for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)for(let d=b+1;d<4;d++){for(let [x,y,z] of [[a,b,d],[b,a,d],[d,a,b]]){let q=lineSq(anchors[x],anchors[y],anchors[z]);if(!q[0])throw 'sphere anchors collinear';if(triMin===null||cmp(q,triMin)<0n)triMin=q;}}let triNetChecks=0;
 let heights=anchors.map((x,i)=>flatSq(x,anchors.filter((_,j)=>j!==i))),h2=heights[0],imin=0;for(let i=1;i<r;i++)if(cmp(heights[i],h2)<0n){h2=heights[i];imin=i;}let AD=anchors.slice(1).map(x=>vsub(x,anchors[0])),AG=inv(gram(AD)),baryChecks=0,radiusChecks=0,planeHeightChecks=0;
 for(let i=0;i<n;i++){
  let lam=matvec(g,norm[i]),cc=lam.map((v,j)=>div(mul(v,scales[i]),scales[best[j]]));
  let E=add(mul(Q(r),M),mul(Q(r+1),sigma[i]));
  for(let v of lam){if(cmp(abs(v),one)>0n)throw "max volume violated";if(cmp(abs(v),maxCoef)>0n)maxCoef=abs(v);coefChecks++;}
  for(let j=0;j<r;j++)if(cmp(mul(abs(cc[j]),sigma[best[j]]),add(M,sigma[i]))>0n)throw "adaptive anchor residual";
  let approx=V[i].map((_,k)=>sum(best.map((j,l)=>mul(V[j][k],cc[l]))));
  if(cmp(l1(vsub(V[i],approx)),E)>0n)throw "evaluation approximation";
  let F=flatSq(P[i],anchors);if(cmp(F,mul(Q(4),mul(E,E)))>0n)throw "affine hull";
  let planeSquares=anchors.map((_,j)=>flatSq(P[i],anchors.filter((_,k)=>j!==k))),chordSquares=anchors.map(a=>lsq(vsub(P[i],a))),diamSq=zero,diamL1=zero;for(let a=0;a<anchors.length;a++)for(let b=a+1;b<anchors.length;b++){let dif=vsub(anchors[a],anchors[b]);if(cmp(lsq(dif),diamSq)>0n)diamSq=lsq(dif);if(cmp(l1(dif),diamL1)>0n)diamL1=l1(dif);}let nearP=planeSquares[0];for(let j=0;j<4;j++){if(cmp(mul(planeSquares[j],chordSquares[j]),mul(Q(16),mul(E,E)))>0n)throw 'plane-times-chord';if(cmp(planeSquares[j],nearP)<0n)nearP=planeSquares[j];}if(cmp(mul(nearP,diamSq),mul(Q(64),mul(E,E)))>0n)throw 'nearest plane bound';let coeffSum=sum(cc.map(abs)),chordL1=l1(vsub(P[i],anchors[0]));if(cmp(chordL1,add(mul(diamL1,coeffSum),mul(Q(3),E)))>0n)throw 'mean chord pointwise affine relation';let planeD=planeSquares[imin],X2=mul(mul(cc[imin],cc[imin]),h2),Y2=mul(Q(4),mul(E,E)),gap=sub(planeD,add(X2,Y2));if(gap[0]>0n&&cmp(mul(gap,gap),mul(Q(4),mul(X2,Y2)))>0n)throw 'flat simplex plane scale';planeHeightChecks++;if(h2[0]){if(!AG)throw 'positive height but affine rank deficient';let c0=project(vsub(P[i],anchors[0]),AD,AG).c,lam0=[sub(one,sum(c0)),...c0];if(cmp(sum(lam0),one)!==0n)throw 'barycentric sum';for(let a=0;a<r;a++)for(let b=a+1;b<r;b++){let t=mul(lam0[a],lam0[b]);if(cmp(mul(mul(t,t),mul(heights[a],heights[b])),mul(Q(16),mul(E,E)))>0n)throw 'barycentric pair product';baryChecks++;}let nr=chordSquares.reduce((a,b)=>cmp(a,b)<0n?a:b),rr=mul(E,add(Q(2),div(mul(Q(48),diamL1),h2)));if(cmp(nr,mul(rr,rr))>0n)throw 'nearest anchor scale';radiusChecks++;}let v=pairs.map(([a,b,c,d])=>[lineSq(P[i],anchors[a],anchors[b]),lineSq(P[i],anchors[c],anchors[d])]);
  for(let [x,y] of v)if(cmp(mul(x,y),mul(Q(16),mul(E,E)))>0n)throw "paired tube";
  let nearEdges=v.map((z,l)=>cmp(z[0],z[1])<=0n?[pairs[l][0],pairs[l][1]]:[pairs[l][2],pairs[l][3]]);let adj=null;for(let a=0;a<3;a++)for(let b=a+1;b<3;b++){let shared=nearEdges[a].find(j=>nearEdges[b].includes(j));if(shared!==undefined)adj=[shared,nearEdges[a].find(j=>j!==shared),nearEdges[b].find(j=>j!==shared)];}if(!adj)throw 'three disjoint edges impossible';let nr0=chordSquares.reduce((a,b)=>cmp(a,b)<0n?a:b),uu=vsub(anchors[adj[1]],anchors[adj[0]]),vv=vsub(anchors[adj[2]],anchors[adj[0]]),sin2=sub(one,div(mul(dot(uu,vv),dot(uu,vv)),mul(lsq(uu),lsq(vv))));if(cmp(mul(sin2,diamSq),triMin)<0n||cmp(mul(nr0,triMin),mul(Q(36),mul(diamSq,E)))>0n)throw 'triple-fat nearest anchor inequality';triNetChecks++;let chord=anchors.map(a=>lsq(vsub(P[i],a))).reduce(mul,one);
  if(cmp(chord,mul(Q(256),mul(E,E)))>0n)throw "quartic chord";
  vals.push({E,sigma:sigma[i],flat:F,nearAnchorSq:nr0,nearP,diamSq,diamL1,chordL1,coeffSum,near:cmp(v[0][0],v[0][1])<=0n?v[0][0]:v[0][1]});
 }
 let meanNear=div(sum(vals.map((v,i)=>mul(w[i],v.near))),W),meanE=div(sum(vals.map((v,i)=>mul(w[i],v.E))),W);
 if(cmp(meanE,mul(Q(2*r+1),M))!==0n||cmp(meanNear,mul(Q(4),meanE))>0n)throw "mean control";
 let meanChord=div(sum(vals.map((v,i)=>mul(w[i],v.chordL1))),W),meanCoeff=div(sum(vals.map((v,i)=>mul(w[i],v.coeffSum))),W);if(cmp(meanCoeff,Q(2*r))>0n||cmp(meanChord,add(mul(vals[0].diamL1,Q(2*r)),mul(Q(3),meanE)))>0n)throw 'mean chord upper';let meanNearAnchorSq=div(sum(vals.map((v,i)=>mul(w[i],v.nearAnchorSq))),W);if(cmp(mul(meanNearAnchorSq,triMin),mul(Q(36),mul(vals[0].diamSq,meanE)))>0n)throw 'mean fat-triple bound';return {n,r,initial,anchors:best,minimumTriangleAltitudeSquared:fmt(triMin),minimumTriangleAspectApprox:Math.sqrt(num(div(triMin,vals[0].diamSq))),meanNearestAnchorSquaredApprox:num(meanNearAnchorSq),triNetChecks,anchorAltitudeSquared:fmt(h2),baryChecks,radiusChecks,planeHeightChecks,planeProductChecks:4*n,maximumAnchorDiameterApprox:Math.sqrt(num(vals[0].diamSq)),meanChordL1Approx:num(meanChord),meanAbsCoefficientSum:num(meanCoeff),meanEnvelopeOverAnchorDiameter:num(meanE)/Math.sqrt(num(vals[0].diamSq)),candidates:examined,maxBasisCoefficient:fmt(maxCoef),coefficientChecks:coefChecks,pairedLineChecks:3*n,meanResidualL1Approx:num(M),meanEnvelopeApprox:num(meanE),meanNearestLineSquaredApprox:num(meanNear),maxPointResidualApprox:Math.max(...sigma.map(num))};
}
function liftControl(){
 let P=[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1],[1,2],[3,1]],queries=[],n=P.length;
 for(let i=-1;i<=6;i++)for(let j=-1;j<=4;j++)for(let h=1;h<=21;h+=4){
  let x=Q(i,2),y=Q(j,2),r2=Q(h,8),a=sub(add(mul(x,x),mul(y,y)),r2),b=neg(mul(Q(2),x)),d=neg(mul(Q(2),y));
  let powers=P.map(([u,v])=>sum([a,mul(b,Q(u)),Q(u*u),mul(d,Q(v)),Q(v*v)]));if(powers.some(z=>!z[0]))throw "ellipse boundary";
  let mask=powers.reduce((s,z,k)=>z[0]<0n?s|(1<<k):s,0);if(mask&&mask!==(1<<n)-1)queries.push({a,b,d,mask,powers});}
 let masks=[...new Set(queries.map(t=>t.mask))],controls=[];
 for(let a of [4,8,12,16]){let sigma=Q(1,2n**BigInt(a)),s2=mul(sigma,sigma),X=P.map(([u,v])=>sphere([mul(sigma,Q(u)),mul(s2,Q(v)),mul(s2,Q(v*v))]));let min=null,maxNorm=zero,checks=0;
 for(let t of queries){
  let A=div(add(mul(s2,t.a),one),Q(2)),v=[div(mul(sigma,t.b),Q(2)),div(t.d,Q(2)),Q(1,2),div(sub(mul(s2,t.a),one),Q(2))];
  // normalize by 16, which is safely larger than all linear norms here
  v=v.map(z=>div(z,Q(16)));A=div(A,Q(16));let norm=lsq(v);if(cmp(norm,one)>0n)throw "normal not allowed";if(cmp(norm,maxNorm)>0n)maxNorm=norm;
  if(add(A,neg(v[3]))[0]<=0n)throw "bounded physical ball misses pole";
  for(let i=0;i<n;i++){let p=add(A,dot(v,X[i]));if(!p[0]||(p[0]<0n)!==(t.powers[i][0]<0n))throw "lift trace changed";let v0=abs(p);if(min===null||cmp(v0,min)<0n)min=v0;checks++;}
 }
 const md=div(sum(X.map(x=>sum([mul(x[1],x[1]),mul(x[2],x[2]),mul(sub(x[3],one),sub(x[3],one))]))),Q(n)),ratio=div(md,min);
 controls.push({a,queries:queries.length,distinctTraces:masks.length,siteSignChecks:checks,marginApprox:num(min),meanDistanceSquaredApprox:num(md),ratioApprox:num(ratio),ratioExact:fmt(ratio)});
 }
 return controls;
}
function replay(){
 let stock=[];
 const A=Array.from({length:12},(_,i)=>sphere([Q((i*7)%13-6,16),Q((i*5)%11-5,32),Q((i*3)%9-4,64)]));
 const B=Array.from({length:12},(_,i)=>sphere([Q(i-4,64),Q(0),Q(0)]));
 const C=Array.from({length:12},(_,i)=>sphere([Q((i*7)%17-8,32),Q(i%3?1:-1,32),Q((i*5)%11-5,256)]));
 for(let [P,ini] of [[A,[0,1,4,6]],[B,[0,2,6,10]],[C,[1,4,7,10]]]){
  for(let w of [Array(12).fill(one),Array.from({length:12},(_,i)=>Q(1,2**(i%6)))])stock.push(anchored(P,ini,w));
 }
 return {anchorControls:stock,liftControls:liftControl()};
}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(replay(),null,2));
