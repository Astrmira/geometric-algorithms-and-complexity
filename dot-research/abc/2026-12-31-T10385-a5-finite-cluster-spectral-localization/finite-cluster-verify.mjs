// d-wise exact projections and face-line worst-ratio threshold controls.
let seed=937512,assertions=0;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}function ck(x,m){assertions++;if(!x)throw Error(m)}
let stats={banks:0,d2:0,d3:0,d4:0,d5:0,projections:0,kkt:0,groupsVisited:0,groupsCertified:0,leafExact:0,prunedMembers:0,directLeafChecks:0,witnessReplays:0,reuseChecks:0,maxGroup:0,coarseRejectedButAllSafe:0,allRowsSafe:0,dualChecks:0,zeroGroup:0,equalityThresholds:0};
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a||1n}
function q(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]}
const Z=q(0),O=q(1);
function add(a,b){return q(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}function neg(a){return[-a[0],a[1]]}function sub(a,b){return add(a,neg(b))}function mul(a,b){return q(a[0]*b[0],a[1]*b[1])}function div(a,b){return q(a[0]*b[1],a[1]*b[0])}function cmp(a,b){let x=a[0]*b[1]-b[0]*a[1];return x>0n?1:x<0n?-1:0}function eq(a,b){return cmp(a,b)===0}
function dot(a,b){return a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z)}function vadd(a,b){return a.map((x,i)=>add(x,b[i]))}function vsub(a,b){return a.map((x,i)=>sub(x,b[i]))}function scale(a,t){return a.map(x=>mul(x,t))}function zero(n){return Array(n).fill(Z)}function feasible(C,x){return C.every(c=>cmp(dot(c.u,x),c.b)<=0)}

// Exact quadratic arithmetic for balanced multipartite grouped saves.
let I={fixedBanks:0,growingBanks:0,divisibleBanks:0,explicitScoreBanks:0,explicitScoreRows:0,normRows:0,actualPairRows:0,groupMeanRows:0,finiteLowerRows:0,binRows:0,completionRows:0,kernelRows:0,strictKernels:0};
function sq(a){return mul(a,a)}function abs(a){return cmp(a,Z)<0?neg(a):a}
function sum(a){return a.reduce(add,Z)}
function floor(a){let n=a[0]/a[1];return a[0]<0n&&a[0]%a[1]!==0n?n-1n:n;}
function ceil(a){return -floor(neg(a));}
function qcmp(a,b){return cmp(a,b)}
function field(Q){
 function fa(a=Z,b=Z){return[a,b]}function plus(a,b){return[add(a[0],b[0]),add(a[1],b[1])]}function fn(a){return[neg(a[0]),neg(a[1])]}
 function minus(a,b){return plus(a,fn(b))}function mulf(a,b){return[add(mul(a[0],b[0]),mul(Q,mul(a[1],b[1]))),add(mul(a[0],b[1]),mul(a[1],b[0]))]}
 function scaleF(a,t){return[mul(a[0],t),mul(a[1],t)]}function sign(a){let u=cmp(a[0],Z),v=cmp(a[1],Z);if(!u)return v;if(!v)return u;if(u===v)return u;let x=cmp(sq(a[0]),mul(Q,sq(a[1])));return x===0?0:x>0?u:v}
 return{fa,plus,minus,mulf,scaleF,sign,fn,eqf:(a,b)=>sign(minus(a,b))===0};
}
function minq(a){return a.reduce((m,x)=>cmp(x,m)<0?x:m,a[0])}
function maxq(a){return a.reduce((m,x)=>cmp(x,m)>0?x:m,a[0])}

I={actualBanks:0,mixedBanks:0,highClusters:0,highLabels:0,groupTypes:0,unitRows:0,withinRows:0,crossRows:0,lowRows:0,spectralRows:0,finiteDiagnosticRows:0,centroidRows:0,degreeBanks:0,degreeRows:0,infinitePathBanks:0,pathKernelRows:0};
function physical(types,z,q0,h){let B=BigInt(z),m=B*BigInt(types.length),H=B*BigInt(types.reduce((a,b)=>a+b,0)),M=BigInt(q0)*H,K=M-BigInt(h),N=K-H,hh=BigInt(h),r=m-1n;
 let kk=BigInt(Math.floor(Math.sqrt(Number(B)))),c=ceil(q(4n*H*K*(kk+1n),hh*hh*kk)),X2=q(M,c*H),delta=q(1,2n*M-1n),a=mul(q(M-1n),delta),b=mul(q(M),delta),s2=mul(div(delta,q(M)),X2),f=field(X2),{fa,plus,minus,mulf,scaleF,sign,eqf}=f,X=fa(Z,O),oneX=plus(fa(O),X);
 let Zby=fa(sub(sub(q(M,H),O),div(X2,q(M))),q(-2)),ZZ=scaleF(Zby,delta),req=scaleF(mulf(oneX,oneX),q(N,hh+H)),eps=q(1,8*Math.max(...types));
 ck(N>=2n&&r>0n&&M%H===0n,"actual grouped proportions");ck(sign(minus(Zby,req))>=0&&sign(ZZ)>0,"actual true remainder condition");ck(cmp(a,mul(q(hh+H,N),delta))>0,"positive actual remaining simplex radius");I.lowRows++;
 let oldCross=neg(mul(q(c*M),s2)),e0=fa(add(b,s2),mul(q(2),delta));ck(eq(mul(q(c*M*H),s2),b),"actual cross equality scale");
 let lowCross=scaleF(oneX,neg(delta));ck(eqf(plus(plus(fa(b),scaleF(X,delta)),lowCross),fa(a)),"actual high-low dot equality");
 ck(eqf(plus(plus(e0,fa(oldCross)),ZZ),fa(a)),"actual different high-group full dot equality");I.crossRows++;
 ck(sign(minus(fa(eps),scaleF(oneX,delta)))>0,"actual high-low edge weak");
 // Low-low negative magnitude is bounded by a/(N−1), from the nonnegative common projection squared.
 ck(cmp(div(a,q(N-1n)),eps)<0,"actual low-low edges weak");ck(cmp(a,q(1,4))>0,"nonsingular low singleton limit");
 let theta2=mul(q(4n*H*H,hh*hh),X2);ck(cmp(theta2,O)<=0,"actual total height bound");
 // Symbolic count identity: old rows group score weighted centroid exactly zero.
 let binTotal=types.reduce((s,g)=>s+BigInt(q0*g)*B,0n);ck(binTotal===M,"actual group bins fill old rows");for(let g of types){let n0=BigInt(q0*g);ck(eq(mul(q(n0),q(H,BigInt(g))),q(M)),"shifted column sum M");ck(eq(mul(q(g),q(H,BigInt(g))),q(H)),"weighted row-centroid sum H");I.centroidRows++;}
 for(let gv of [...new Set(types)]){let g=BigInt(gv),V=mul(b,q(g-1n,g)),oldNorm=mul(q(c*M),mul(sub(q(H,g),O),s2));ck(eqf(plus(plus(plus(e0,fa(oldNorm)),fa(V)),ZZ),fa(O)),"actual high group unit norm");I.unitRows++;
  if(g>1n){let off=minus(ZZ,fa(div(b,q(g)))),diag=plus(ZZ,fa(V));ck(eqf(plus(plus(e0,fa(oldNorm)),off),fa(a)),"actual same-group pair full dot equality");I.withinRows++;
   ck(sign(plus(off,fa(eps)))<0,"actual finite cluster strong negative edge");
   ck(eqf(minus(diag,off),fa(b)),"actual finite cluster contrast eigenvalue b");ck(eqf(plus(diag,scaleF(off,q(g-1n))),scaleF(ZZ,q(g))),"actual smallest cluster eigenvalue gZ");
  }
  ck(sign(minus(scaleF(ZZ,q(g)),fa(q(1,100))))<0,"actual threshold cluster approximate small eigenvalue");I.spectralRows++;I.groupTypes++;
 }
 ck(K-m===1n+(H-m)+(N-1n),"exact free rank count K-m");ck(H+N===K,"actual component vertex partition");ck(m===r+1n,"actual singular component density counter");ck(cmp(q(c*hh*hh,4n*K*r),q(H,r))>=0,"chosen leading cost above actual mean group size");I.finiteDiagnosticRows++;
 I.actualBanks++;if(new Set(types).size>1)I.mixedBanks++;I.highClusters+=Number(m);I.highLabels+=Number(H);
}
for(let types of [[1],[2],[3],[4],[1,2],[1,3,5],[2,5],[1,2,3,4]])for(let z of [100,1000,10000])for(let h of [1,3])physical(types,z,3,h);
for(let n=6;n<=45;n++){
 // Actual Gram of one anchor and m projected regular-simplex neighbors.
 let a=q(1,2),cross=q(1,n),eps=mul(q(3,4),cross),m=Math.floor(n*n/3),proj=div(sq(cross),a),perp=sub(a,proj),g=sub(proj,div(perp,q(m-1))),eta=maxq([Z,g]);
 ck(cmp(perp,Z)>0&&cmp(cross,eps)>0,"genuine projected simplex neighbor frame");
 ck(cmp(eta,div(sq(eps),mul(q(2),a)))<=0,"actual uniform positive offdiag cutoff");
 ck(cmp(q(m),div(mul(q(2),sq(a)),sq(eps)))<=0,"exact PSD threshold degree bound");
 ck(eq(add(mul(q(m),a),mul(q(m*(m-1)),g)),mul(q(m*m),proj)),"actual neighbor sum norm² exact from common component");
 I.degreeRows++;I.degreeBanks++;
}
// Path Laplacian spectral atom controls: every connected block has rank n−1 and constant kernel.
function rank(A){let M=A.map(x=>x.slice()),r=0,n=M[0].length;for(let j=0;j<n&&r<M.length;j++){let i=M.findIndex((x,i)=>i>=r&&!eq(x[j],Z));if(i<0)continue;[M[i],M[r]]=[M[r],M[i]];let d=M[r][j];M[r]=M[r].map(x=>div(x,d));for(let i=r+1;i<M.length;i++){let d=M[i][j];M[i]=M[i].map((x,k)=>sub(x,mul(d,M[r][k])));}r++;}return r;}
for(let n of [2,3,4,5,7,10,20,40,80]){let A=Array.from({length:n},()=>Array(n).fill(Z));for(let i=0;i<n-1;i++){A[i][i]=add(A[i][i],q(1,8));A[i+1][i+1]=add(A[i+1][i+1],q(1,8));A[i][i+1]=A[i+1][i]=q(-1,8);}ck(rank(A)===n-1,"one singular finite negative-edge path cluster");ck(A.every(row=>eq(sum(row),Z)),"constant positive kernel");I.infinitePathBanks++;I.pathKernelRows+=n;}
console.log(JSON.stringify({I,assertions},null,2));