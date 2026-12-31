// Exact unequal-radius geometric threshold and algebraic product root controls.
const B=BigInt;function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a||1n;}
function q(a,b=1n){a=B(a);b=B(b);if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];}
const Z=q(0),O=q(1);function add(a,b){return q(a[0]*b[1]+a[1]*b[0],a[1]*b[1]);}function sub(a,b){return q(a[0]*b[1]-a[1]*b[0],a[1]*b[1]);}function mul(a,b){return q(a[0]*b[0],a[1]*b[1]);}function div(a,b){return q(a[0]*b[1],a[1]*b[0]);}function cmp(a,b){let x=a[0]*b[1]-a[1]*b[0];return x>0n?1:x<0n?-1:0;}const sq=x=>mul(x,x);

let I={rootBanks:0,bisectionRows:0,unequalStocks:0,withinArcs:0,withinPass:0,crossArcs:0,physicalDistances:0,oldEqualSideFails:0,strictProductBelow:0,strictProductAbove:0,physicalProjectionRows:0};
let assertions=0;function ck(x,m){assertions++;if(!x)throw Error(m);}
const sum=a=>a.reduce(add,Z),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),norm=a=>dot(a,a),scale=(a,s)=>a.map(x=>mul(x,s)),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),diff=(a,b)=>a.map((x,i)=>sub(x,b[i]));
function isqrt(x){if(x<2n)return x;let z=1n<<B(Math.ceil(x.toString(2).length/2));while(true){let y=(z+x/z)>>1n;if(y>=z)return z;z=y;}}
const S=1n<<110n;function root(x){let z=isqrt(x[0]*S*S/x[1]),lo=q(z,S),hi=q(z+1n,S);ck(cmp(sq(lo),x)<=0&&cmp(sq(hi),x)>0,"exact sqrt bracket");return[lo,hi];}
function fi(p,k){let b2=q(2*p,p-1),[l,h]=root(b2),D=sub(O,sq(k)),C=sub(add(b2,sq(k)),O);return[div(sub(C,mul(q(2),mul(k,h))),D),div(sub(C,mul(q(2),mul(k,l))),D)];}
function prod(m,n,k){let a=fi(m,k),b=fi(n,k);ck(cmp(a[0],Z)>0&&cmp(b[0],Z)>0,"positive factors");return[mul(a[0],b[0]),mul(a[1],b[1])];}
function fless(p,k,eta){let b2=q(2*p,p-1),z=sub(sub(add(b2,sq(k)),O),mul(sub(O,sq(k)),eta));return cmp(z,Z)<=0||cmp(sq(z),mul(q(4),mul(b2,sq(k))))<0;}
function rootBank(N){let m=Math.floor(N/2),n=N-m,lo=Z,hi=N===5?q(3,5):q(3,8);
 ck(cmp(prod(m,n,lo)[0],O)>0&&cmp(prod(m,n,hi)[1],O)<0,"product root endpoints");
 for(let i=0;i<70;i++){let k=div(add(lo,hi),q(2)),P=prod(m,n,k);if(cmp(P[0],O)>0)lo=k;else if(cmp(P[1],O)<0)hi=k;else throw Error("root interval uncertainty");I.bisectionRows++;}
 let below=sub(lo,q(1,B(N)**6n)),above=add(hi,q(1,B(N)**6n));ck(cmp(below,Z)>0,"positive below root");ck(cmp(prod(m,n,below)[0],O)>0,"strict product above one below root");I.strictProductAbove++;
 ck(cmp(prod(m,n,above)[1],O)<0,"strict product below one above root");I.strictProductBelow++;
 let f=fi(m,above),g=fi(n,above),a=f[1],b=div(O,g[1]),X=q(n-1,n+1),Y=q(m+1,m-1);
 if(cmp(a,X)<0)a=X;if(cmp(b,Y)>0)b=Y;ck(cmp(a,b)<0,"cross and within admissible η overlap");
 let eta=div(add(a,b),q(2)),scale2=mul(eta,q((m-1)*n,m*(n-1))),s=root(scale2)[0],RA=q(m-1,m),RB=mul(sq(s),q(n-1,n)),r=div(RB,RA);
 ck(cmp(r,X)>0&&cmp(r,Y)<0&&fless(m,above,r)&&fless(n,above,div(O,r)),"actual rational radius ratio strictly admissible");
 let old=q((n-1)*m,n*(m-1));if(!(fless(m,above,old)&&fless(n,above,div(O,old))))I.oldEqualSideFails++;
 I.rootBanks++;return {m,n,k:above,R:s};
}
function make(m,n,R){let N=m+n;return Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>mul(i<m?O:R,sub(q(i===j?1:0),i<m&&j<m?q(1,m):i>=m&&j>=m?q(1,n):Z))));}
function witness(W,s,i,Q,k){let src=norm(diff(Q,W[s])),tar=norm(diff(Q,W[i]));ck(cmp(mul(sq(k),src),tar)>0,"actual original Euclidean bad ratio");for(let j=0;j<W.length;j++)if(j!==s&&j!==i){ck(cmp(norm(diff(Q,W[j])),src)>=0,"no other site strictly improves");I.physicalDistances++;}}
function physical(m,n,k,R){let W=make(m,n,R),N=m+n,I0=norm(W[0]),J0=norm(W[m]),eta=div(J0,I0);I.unequalStocks++;
 for(let [s,i] of [[0,1],[m,m+1]]){let x=W[s],y=W[i],A=norm(x),B2=norm(W[s<m?m:0]),p=s<m?m:n,L=div(O,sub(O,sq(k))),C=plus(scale(x,sub(O,L)),scale(y,L)),h=div(sub(A,B2),q(2)),gap=sub(h,dot(C,x)),Q=plus(C,scale(x,div(gap,A))),ell2=norm(diff(x,y)),D2=norm(diff(Q,C)),R2=mul(sq(mul(k,L)),ell2);
  ck(cmp(gap,Z)>0&&cmp(dot(Q,x),h)===0&&cmp(D2,div(sq(gap),A))===0,"actual physical closest projection");
  ck((cmp(D2,R2)<0)===fless(p,k,div(B2,A)),"exact unequal centered formula");ck(cmp(D2,R2)<0,"within arc mandatory at constructed ratio");
  witness(W,s,i,Q,k);I.withinArcs++;I.withinPass++;I.physicalProjectionRows++;
 }
 for(let [s,i] of [[0,m],[m,0]]){witness(W,s,i,W[i],k);I.crossArcs++;}
}
// Algebraic root banks including large dimensions, and actual real rational-coordinate stocks near the exact cutoff.
let records=[];for(let N of [5,6,7,8,9,10,11,12,13,14,15,16,17,25,31,63]){let z=rootBank(N);if(N<=63)physical(z.m,z.n,z.k,z.R);records.push({N,unequalOldFails:I.oldEqualSideFails});}
// Actual planar triangle plus singleton center, with exact strict tangency predicate.
I.planarThresholdRows=0;I.planarPass=0;I.planarFail=0;I.planarCrossArcs=0;I.analyticSignRows=0;
let triangle=Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>sub(q(i===j?1:0),q(1,3)))),W=[...triangle,[Z,Z,Z]];
for(let k of [q(1,10),q(1,2),q(7,10),q(73,100),q(74,100),q(3,4),q(4,5),q(99,100)]){
 let s=W[0],i=W[1],A=norm(s),L=div(O,sub(O,sq(k))),C=plus(scale(s,sub(O,L)),scale(i,L)),gap=sub(div(A,q(2)),dot(C,s)),Q=plus(C,scale(s,div(gap,A))),R2=mul(sq(mul(k,L)),norm(diff(s,i))),D2=norm(diff(Q,C)),src=norm(diff(Q,s));
 ck(cmp(gap,Z)>0&&cmp(dot(Q,s),div(A,q(2)))===0&&cmp(D2,div(sq(gap),A))===0,"planar actual projection");
 ck(cmp(norm(diff(Q,W[2])),src)>0&&cmp(norm(diff(Q,W[3])),src)===0,"planar retained constraints");
 let pred=cmp(D2,R2)<0;
 ck(pred===fless(3,k,Z)&&pred===(cmp(mul(sq(k),src),norm(diff(Q,i)))>0),"planar exact singleton threshold");
 I.planarThresholdRows++;if(pred){I.planarPass++;witness(W,0,1,Q,k);}else I.planarFail++;
 for(let [s,i] of [[0,3],[3,0]]){witness(W,s,i,W[i],k);I.planarCrossArcs++;}
}
// Independent rational regression of analytic sign factors in the global Jensen proof.
for(let k of [q(1,100),q(1,4),q(3,8),q(3,5),q(9,10),q(99,100)])for(let v of [q(1,100),q(1,7),q(1,2),q(9,10),O]){
 let d=sub(O,sq(k)),c=sq(d),D=add(sub(q(4),mul(q(4),v)),mul(c,sq(v))),DP=sub(mul(q(2),mul(c,v)),q(4)),DPP=mul(q(2),c);
 let num=add(sub(mul(q(-4),mul(D,DP)),mul(v,mul(D,DPP))),mul(q(2),mul(v,sq(DP))));
 ck(cmp(D,Z)>0&&cmp(DP,q(-2))<=0&&cmp(num,Z)>0,"exact geometric h log curvature sign");
 for(let e of [Z,q(1,10),O,div(O,sq(k)),div(q(2),sq(k))]){
  let rad=add(mul(mul(d,e),add(q(2),mul(mul(d,v),sub(e,O)))),sq(k));
  ck(cmp(rad,Z)>0,"radical positive in universal domain");
  if(cmp(e,O)>0)ck(cmp(sub(rad,mul(sq(k),sq(sub(e,O)))),Z)>=0,"B increasing radical identity");
  else ck(cmp(sub(mul(q(2),rad),mul(sq(d),mul(e,sub(O,e)))),Z)>0,"B derivative bounded by B");
  I.analyticSignRows++;
 }
}
for(let p=2;p<=16;p++){for(let k of [q(1,100),q(3,8)]){let b= root(q(2*p,p-1));let C=fi(p,k);ck(cmp(C[0],Z)>0,"positive factors");
 // 2C - x Cx = b² - 3 b k - 2k/b + 2k²; independent lower interval.
 let l=add(sub(sub(q(2*p,p-1),mul(q(3),mul(b[1],k))),div(mul(q(2),k),b[0])),mul(q(2),sq(k)));
 ck(cmp(l,Z)>0,"balanced factor strict convex sign");I.analyticSignRows++;}}
console.log(JSON.stringify({I,assertions,records},null,2));