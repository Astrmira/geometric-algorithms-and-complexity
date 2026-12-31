// d-wise exact projections and face-line worst-ratio threshold controls.
let seed=937512,assertions=0;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}function ck(x,m){assertions++;if(!x)throw Error(m)}
let stats={banks:0,d2:0,d3:0,d4:0,d5:0,projections:0,kkt:0,groupsVisited:0,groupsCertified:0,leafExact:0,prunedMembers:0,directLeafChecks:0,witnessReplays:0,reuseChecks:0,maxGroup:0,coarseRejectedButAllSafe:0,allRowsSafe:0,dualChecks:0,zeroGroup:0,equalityThresholds:0};
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a||1n}
function q(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]}
const Z=q(0),O=q(1);
function add(a,b){return q(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}function neg(a){return[-a[0],a[1]]}function sub(a,b){return add(a,neg(b))}function mul(a,b){return q(a[0]*b[0],a[1]*b[1])}function div(a,b){return q(a[0]*b[1],a[1]*b[0])}function cmp(a,b){let x=a[0]*b[1]-b[0]*a[1];return x>0n?1:x<0n?-1:0}function eq(a,b){return cmp(a,b)===0}
function dot(a,b){return a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z)}function vadd(a,b){return a.map((x,i)=>add(x,b[i]))}function vsub(a,b){return a.map((x,i)=>sub(x,b[i]))}function scale(a,t){return a.map(x=>mul(x,t))}function zero(n){return Array(n).fill(Z)}function feasible(C,x){return C.every(c=>cmp(dot(c.u,x),c.b)<=0)}

// Exact controls for the actual planar arc law and weighted cyclic hull rounding.
let I={lowerBanks:0,lowerSites:0,lowerCross:0,arbitraryBanks:0,actualLabels:0,pairRows:0,mutualRows:0,cliqueRows:0,adjacentRows:0,originSkips:0,zeroHeightSkips:0,semicircleRows:0,circleWrapRows:0,dualRows:0,hullTransfers:0,traceRows:0,roundedRows:0};
function norm(a){return dot(a,a)}function sq(a){return mul(a,a)}function inv(a){return scale(a,div(O,norm(a)))}function dist(a,b){return norm(vsub(a,b))}
function cross(a,b){return sub(mul(a[0],b[1]),mul(a[1],b[0]))}
function sign(a){return cmp(a,Z)}function abs(a){return sign(a)<0?neg(a):a}
function pow2(n){return 1n<<BigInt(n)}
function isqrt(n){if(n<0n)throw Error("negative sqrt");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(1){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
function rt(a){let M=pow2(90),v=isqrt(a[0]*M*M/a[1]);return[q(v,M),q(v+1n,M)]}
function upper(a){return rt(a)[1]}function lower(a){return rt(a)[0]}
function sum(a){return a.reduce(add,Z)}
function unit(t){let z=add(O,sq(t));return[div(sub(O,sq(t)),z),div(mul(q(2),t),z)]}
function rot(a,b){return[sub(mul(a[0],b[0]),mul(a[1],b[1])),add(mul(a[0],b[1]),mul(a[1],b[0]))]}
function actualBad(Q,P,k){return cmp(dist(Q,P),mul(sq(k),norm(Q)))<0}
function acc(Q,P){return cmp(dist(Q,P),norm(Q))<0}
function acW(Q,w){return cmp(mul(q(2),dot(Q,w)),O)>0}
function vec(x,y){return[q(x),q(y)]}
function edgeCmp(a,b){return cmp(a[0],b[0])||cmp(a[1],b[1]);}
function hull(V){let order=V.map((_,i)=>i).sort((i,j)=>edgeCmp(V[i],V[j])),L=[],U=[];function add1(A,i){while(A.length>1&&sign(cross(vsub(V[A[A.length-1]],V[A[A.length-2]]),vsub(V[i],V[A[A.length-1]])))<=0)A.pop();A.push(i)}
 for(let i of order)add1(L,i);for(let i of [...order].reverse())add1(U,i);return L.slice(0,-1).concat(U.slice(0,-1));}
function half(u){return sign(u[1])>0||(sign(u[1])===0&&sign(u[0])>=0)?0:1}
function angcmp(u,v){return half(u)-half(v)||-sign(cross(u,v));}
function bitcount(a){return a.toString(2).replaceAll("0","").length}
for(let z of [10,30,100,300,1000])for(let M of [1,2,3,5,8,12,20]){
 let k=sub(O,q(1,BigInt(z)**4n)),d=sub(O,sq(k)),a=mul(q(8*M*M),d);if(cmp(a,q(1,4))>0)continue;
 let W=[],Q=[];for(let i=0;i<=M;i++){let x=q(i,M),w=[x,sub(O,mul(a,sq(x)))],v=[mul(q(2),mul(a,x)),O],h=sub(dot(v,w),d);W.push(w);Q.push(scale(v,div(O,mul(q(2),h))));}
 let P=W.map(inv);for(let i=0;i<=M;i++){ck(actualBad(Q[i],P[i],k),"parabola actual bad");ck(acc(Q[i],P[i]),"parabola own");I.lowerSites++;for(let j=0;j<=M;j++)if(i!==j){ck(!acc(Q[i],P[j]),"parabola other actual fails");I.lowerCross++;} }
 I.lowerBanks++;
}
function makeLabel(r,u,R,d){let w=scale(r,R),s=dot(u,w);if(sign(s)<=0||cmp(sq(s),mul(d,sq(R)))<=0)return null;
 let l=div(s,q(2)),h=s;for(let k=0;k<40;k++){let t=div(add(l,h),q(2)),f=add(sub(mul(d,sq(R)),mul(q(4),mul(t,s))),mul(q(4),sq(t)));if(sign(f)<0)l=t;else h=t}
 let Q=scale(u,div(O,mul(q(2),l)));return{r,R,u,w,Q,s,p:inv(w)};
}
function bary(V,H,i){if(H.includes(i))return[i];for(let j=0;j<H.length;j++)for(let k=j+1;k<H.length;k++){let A=V[H[j]],B=V[H[k]],x=V[i],v=vsub(B,A),w=vsub(x,A);if(sign(cross(v,w))===0&&sign(dot(v,w))>=0&&cmp(dot(v,w),norm(v))<=0)return[H[j],H[k]]}
 for(let j=0;j<H.length;j++)for(let k=j+1;k<H.length;k++)for(let l=k+1;l<H.length;l++){let A=V[H[j]],B=V[H[k]],C=V[H[l]],x=V[i],D=cross(vsub(B,A),vsub(C,A));if(!sign(D))continue;let t=div(cross(vsub(x,A),vsub(C,A)),D),u=div(cross(vsub(B,A),vsub(x,A)),D);if(sign(t)>=0&&sign(u)>=0&&cmp(add(t,u),O)<=0)return[H[j],H[k],H[l]]}
 throw Error("no hull decomposition");
}
function cliqueControl(A,J,d){I.cliqueRows++;if(J.length<=2)return;let V=J.map(i=>A[i].w).concat([[Z,Z]]),H=hull(V),z=V.length-1;if(H.length<=2)throw Error("3 strict exposed vertices cannot be collinear");ck(J.every((_,i)=>H.includes(i)),"actual unique supports all hull extreme");let order=J.map((_,i)=>i).sort((i,j)=>angcmp(A[J[i]].u,A[J[j]].u)),skips=0;
 for(let k=0;k<order.length;k++){let i=order[k],j=order[(k+1)%order.length],a=A[J[i]],b=A[J[j]],h=H.indexOf(i),h1=H[(h+1)%H.length];
  if(h1===z){ck(H[(h+2)%H.length]===j,"one origin interruption in cyclic support order");I.originSkips++;skips++;continue;}ck(h1===j,"normal support order equals polygon boundary order");
  let det=cross(a.w,b.w);ck(sign(det)>=0,"origin nonnegative signed edge");
  if(sign(det)===0){I.zeroHeightSkips++;skips++;continue;}
  let e2=dist(a.w,b.w),D2=dist(a.u,b.u),c1=dot(a.u,a.r),c2=dot(b.u,b.r),den=add(div(a.R,c1),div(b.R,c2));
  ck(cmp(mul(q(16),mul(e2,D2)),mul(sq(d),sq(den)))>0,"strict pair chord product");
  let ehi=upper(div(e2,sq(den))),elo=lower(div(e2,sq(den))),sin=cross(a.r,b.r),dh=upper(D2);
  ck(sign(sin)>0,"positive radial turn below pi");
  if(sign(cross(a.u,b.u))>=0){let lo=lower(e2),hi=upper(e2);ck(sign(lo)>0,"edge lower sqrt");
   let Ah=div(det,mul(a.R,lo)),Bh=div(det,mul(b.R,lo));
   ck(cmp(c1,add(Ah,dh))<=0&&cmp(c2,add(Bh,dh))<=0,"intermediate edge normal cosine bound via chord");
   ck(cmp(ehi,add(mul(q(2),sin),mul(q(2),dh)))<=0,"exact dyadic bound on normalized edge");
   I.semicircleRows++;
  }else{ck(cmp(ehi,add(O,q(1,pow2(89))))<=0,"large lifted gap trivial upper one");I.circleWrapRows++}
  I.adjacentRows++;
 }
 ck(skips<=1,"only one possible origin or zero-height skip");
}
function allControl(A,k){let d=sub(O,sq(k)),n=A.length,W=A.map(a=>a.w),Q=A.map(a=>a.Q),C=Q.map(x=>W.map(w=>acW(x,w))),adj=C.map((a,i)=>a.map((_,j)=>i!==j&&!a[j]&&!C[j][i]));I.arbitraryBanks++;I.actualLabels+=n;
 for(let i=0;i<n;i++){ck(actualBad(Q[i],A[i].p,k),"actual rational bad label");ck(C[i][i],"own accepted");for(let j=0;j<n;j++){ck(C[i][j]===acc(Q[i],A[j].p),"inversion equality for physical distance comparisons");I.pairRows++;if(adj[i][j]){let a=A[i],gap=dot(a.u,vsub(a.w,A[j].w));ck(cmp(gap,div(mul(d,sq(a.R)),mul(q(4),a.s)))>0,"strict support loss bound");I.mutualRows++;}}}
 let P=1;for(let m=1;m<1<<n;m++){let J=[];for(let i=0;i<n;i++)if(m>>i&1)J.push(i);if(J.length<P)continue;if(J.every((i,t)=>J.slice(0,t).every(j=>adj[i][j]))){P=Math.max(P,J.length);cliqueControl(A,J,d);}}
 for(let b=0;b<3;b++){let y=A.map(()=>q(1+rnd(50),19)),mx=Z;for(let j=0;j<n;j++){let t=sum(y.filter((_,i)=>C[i][j]));if(cmp(t,mx)>0)mx=t;}y=y.map(a=>div(a,mx));let T=sum(y),L=Z,F=Z;for(let i=0;i<n;i++)for(let j=0;j<n;j++){let a=mul(y[i],y[j]);if(C[i][j])L=add(L,a);if(!adj[i][j])F=add(F,a);}
  ck(cmp(L,T)<=0,"dual actual target constraints");ck(cmp(mul(q(P),F),sq(T))>=0,"Motzkin Straus mass exact");ck(cmp(mul(q(2),L),F)>=0,"directed weighted half complement");ck(cmp(T,q(2*P))<=0,"dual cost bound");I.dualRows++;
 }
 // Additional actual interior sites below random/barycentric hull positions exercise fractional transfer.
 let V=W.slice(),H0=hull(V);for(let b=0;b<3;b++){let i=H0[b%H0.length],j=H0[(b+1)%H0.length],x=scale(vadd(V[i],V[j]),q(1,2));if(sign(norm(x))&&V.every(v=>!eq(dist(v,x),Z)))V.push(x);}
 let H=hull(V),C2=Q.map(x=>V.map(w=>acW(x,w))),x=V.map(()=>q(1+rnd(25),13)),min=null;for(let a of C2){let t=sum(x.filter((_,i)=>a[i]));if(min===null||cmp(t,min)<0)min=t;}x=x.map(a=>div(a,min));let Y=V.map(()=>Z);
 for(let i=0;i<V.length;i++){let J=bary(V,H,i);for(let j of J)Y[j]=add(Y[j],x[i]);for(let a of C2)if(a[i])ck(J.some(j=>a[j]),"actual original hull preserves accepted trace");I.hullTransfers++;}
 ck(cmp(sum(Y),mul(q(3),sum(x)))<=0,"Caratheodory cost");let S=[],mass=Z;for(let j of H){mass=add(mass,Y[j]);if(cmp(mass,q(1,2))>=0){S.push(j);mass=Z}}
 ck(cmp(q(S.length),mul(q(2),sum(Y)))<=0,"scan cost");for(let a of C2){ck(cmp(sum(Y.filter((_,i)=>a[i])),O)>=0,"copied trace unit mass");ck(S.some(j=>a[j]),"cyclic exact hit of actual bad trace");I.traceRows++;I.roundedRows++}
}
for(let b=0;b<65;b++){
 let k=[q(1,20),q(1,2),q(9,10),q(999,1000),q(99999,100000)][b%5],d=sub(O,sq(k)),A=[],n=7+b%4;
 for(let i=0;i<n;i++){let u=b%3===0?unit(q(2*i-n,Math.max(2,n))):unit(q(rnd(201)-100,22)),rr=unit(b%2?q(rnd(21)-10,100):q(rnd(41)-20,25)),r=rot(u,rr),R=q(100*(50+rnd(100))+i,10000),a=makeLabel(r,u,R,d);if(!a)a=makeLabel(u,u,R,d);ck(a!==null,"constructed actual bad label");A.push(a);}
 allControl(A,k);
}
// All-source mandatory equal radii stock around full angle, and origin-boundary bank with opposite rays.
for(let b=0;b<8;b++){let k=q(99999,100000),d=sub(O,sq(k)),T=[q(-8,1),q(-2,1),q(-1),q(-1,3),Z,q(1,3),q(1),q(2),q(8,1)],A=T.map((t,i)=>{let u=unit(t);return makeLabel(u,u,O,d)});if(b%2===1)A=A.filter((_,i)=>i>=2&&i<=6);allControl(A,k);}
console.log(JSON.stringify({I,assertions},null,2));
