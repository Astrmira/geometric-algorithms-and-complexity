// d-wise exact projections and face-line worst-ratio threshold controls.
let seed=937512,assertions=0;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}function ck(x,m){assertions++;if(!x)throw Error(m)}
let stats={banks:0,d2:0,d3:0,d4:0,d5:0,projections:0,kkt:0,groupsVisited:0,groupsCertified:0,leafExact:0,prunedMembers:0,directLeafChecks:0,witnessReplays:0,reuseChecks:0,maxGroup:0,coarseRejectedButAllSafe:0,allRowsSafe:0,dualChecks:0,zeroGroup:0,equalityThresholds:0};
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a||1n}
function q(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]}
const Z=q(0),O=q(1);
function add(a,b){return q(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}function neg(a){return[-a[0],a[1]]}function sub(a,b){return add(a,neg(b))}function mul(a,b){return q(a[0]*b[0],a[1]*b[1])}function div(a,b){return q(a[0]*b[1],a[1]*b[0])}function cmp(a,b){let x=a[0]*b[1]-b[0]*a[1];return x>0n?1:x<0n?-1:0}function eq(a,b){return cmp(a,b)===0}
function dot(a,b){return a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z)}function vadd(a,b){return a.map((x,i)=>add(x,b[i]))}function vsub(a,b){return a.map((x,i)=>sub(x,b[i]))}function scale(a,t){return a.map(x=>mul(x,t))}function zero(n){return Array(n).fill(Z)}function feasible(C,x){return C.every(c=>cmp(dot(c.u,x),c.b)<=0)}
function solve(A,b){let n=A.length;if(!n)return[];let T=A.map((a,i)=>a.slice().concat([b[i]]));for(let i=0;i<n;i++){let j=T.findIndex((a,k)=>k>=i&&!eq(a[i],Z));if(j<0)return null;[T[i],T[j]]=[T[j],T[i]];let p=T[i][i];T[i]=T[i].map(x=>div(x,p));for(let k=0;k<n;k++)if(k!==i){let c=T[k][i];if(!eq(c,Z))T[k]=T[k].map((x,t)=>sub(x,mul(c,T[i][t])))} }return T.map(a=>a[n])}
function gram(A){return A.map(a=>A.map(b=>dot(a.u,b.u)))}
function combo(A,c,d){let z=zero(d);for(let i=0;i<A.length;i++)z=vadd(z,scale(A[i].u,c[i]));return z}
function* subsets(C,d,start=0,A=[]){yield A; if(A.length===d)return;for(let i=start;i<C.length;i++)yield* subsets(C,d,i+1,A.concat(C[i]))}
function project(C,a){
 stats.projections++;if(feasible(C,a))return{d2:Z,size:0,x:a,A:[],lam:[]};
 let d=a.length;
 for(let A of subsets(C,d)){if(!A.length||A.length>d)continue;let G=gram(A),rhs=A.map(c=>sub(dot(c.u,a),c.b)),lam=solve(G,rhs);if(!lam||lam.some(x=>cmp(x,Z)<0))continue;
 let x=vsub(a,combo(A,lam,d));if(!feasible(C,x))continue;
 ck(A.every(c=>eq(dot(c.u,x),c.b)),"active equality");ck(vsub(a,x).every((u,i)=>eq(u,combo(A,lam,d)[i])),"KKT");stats.kkt++;
 return {d2:dot(vsub(a,x),vsub(a,x)),size:A.length,x,A,lam}
 }
 throw Error("no projection active witness")
}
function halfspace(v,eta=Z){return{u:scale(v,q(2)),b:add(dot(v,v),eta)}}
function disk(p,r){let a=scale(p,div(r,sub(r,O))),r2=mul(div(r,mul(sub(r,O),sub(r,O))),dot(p,p));return{a,r2}}
function dotThreshold(C,p,r){let D=disk(p,r),v=project(C,D.a).d2;if(eq(v,D.r2))stats.equalityThresholds++;return cmp(v,D.r2)<0}


seed=61873;
let I={atanCalls:0,atanTerms:0,stocks:0,pureStocks:0,affineStocks:0,dimensionMax:0,periodP1:0,periodPmore:0,shorten:0,adjacentFallback:0,wideGaps:0,largeTolerance:0,pairCase:0,semicircleCase:0,segments:0,originalChecks:0,shells:0,shellVertices:0,shellPairs:0,lowerOmitChecks:0,criticalPackingIntegers:0};
const SCALE=1n<<100n;

function iadd(a,b){return[a[0]+b[0],a[1]+b[1]]}function isub(a,b){return[a[0]-b[1],a[1]-b[0]]}
function mulr(a,p,q){ck(p>=0n&&q>0n&&a[0]>=0n,"positive interval multiply");return[a[0]*p/q,(a[1]*p+q-1n)/q]}
function atsmall(p,q){ck(p>=0n&&2n*p<=q,"series argument");I.atanCalls++;let lo=0n,hi=0n,P=p,Q=q;
 for(let k=0;k<200;k++){let nn=SCALE*P,dd=Q*BigInt(2*k+1),a=nn/dd,b=(nn+dd-1n)/dd;I.atanTerms++;
  if(a===0n){if(k%2===0)hi+=b;else lo-=b;return[lo<0n?0n:lo,hi]}
  if(k%2===0){lo+=a;hi+=b}else{lo-=b;hi-=a}P*=p*p;Q*=q*q
 }throw Error("atan convergence")
}
const PI=isub(mulr(atsmall(1n,5n),16n,1n),mulr(atsmall(1n,239n),4n,1n));
function atpos(p,q){ck(p>=0n&&q>=0n&&(p||q),"atan argument");if(q===0n)return mulr(PI,1n,2n);if(p>q)return isub(mulr(PI,1n,2n),atpos(q,p));if(2n*p>q)return isub(mulr(PI,1n,4n),atsmall(q-p,q+p));return atsmall(p,q)}
function sqrtint(x){ck(x>=0n,"sqrt nonnegative");if(x<2n)return x;let y=1n<<BigInt(Math.ceil(x.toString(2).length/2));while(true){let z=(y+x/y)>>1n;if(z>=y){ck(y*y<=x&&(y+1n)*(y+1n)>x,"exact sqrt floor");return y}y=z}}
function cross2(a,b){return sub(mul(a[0],b[1]),mul(a[1],b[0]))}
function half(a){return cmp(a[1],Z)>0||eq(a[1],Z)&&cmp(a[0],Z)>=0?0:1}
function ang(a,b){return half(a)-half(b)||-cmp(cross2(a,b),Z)}
function circle(theta){let H=Math.PI/2,mod=(theta%(2*Math.PI)+2*Math.PI)%(2*Math.PI),k=Math.floor(mod/H),a=mod-k*H,t=q(Math.round(1e12*Math.tan(a/2)),1000000000000),d=add(O,mul(t,t)),p=[div(sub(O,mul(t,t)),d),div(mul(q(2),t),d)];for(let j=0;j<k;j++)p=[neg(p[1]),p[0]];return p}
function ac(c){let n=c[0],d=c[1];if(n===0n)return mulr(PI,1n,2n);let s=sqrtint((d*d-n*n)*SCALE*SCALE),L=atpos(s,(n<0n?-n:n)*SCALE),H=atpos(s+1n,(n<0n?-n:n)*SCALE),a=[L[0],H[1]];return n<0n?isub(PI,a):a}
function pack(L){if(cmp(L,q(2))>=0)return 1;if(eq(L,q(1,2))){I.criticalPackingIntegers++;return 5}if(eq(L,O)){I.criticalPackingIntegers++;return 3}if(eq(L,q(3,2))){I.criticalPackingIntegers++;return 2}
 let A=ac(sub(O,L)),M=mulr(PI,2n,1n),K=Math.floor(Number(M[0])/Number(A[1]));ck(BigInt(K)*A[1]<M[0]&&BigInt(K+1)*A[0]>M[1],"exact packing integer");return K
}
function spanOK(a,b,c){let cr=cmp(cross2(a,b),Z),co=dot(a,b),C=sub(mul(q(2),mul(c,c)),O),h=cmp(c,Z);
 if(h>=0){if(cr<0)return false;return cmp(co,C)>=0}
 else{if(cr>=0)return true;return cmp(co,C)<=0}}
function choose(U,L){let N=U.length,K=pack(L);if(N===1||cmp(L,q(2))>=0){I.largeTolerance++;return[0]}if(N===2)return[0,1];let c=sub(O,L),ids=Array.from({length:N},(_,i)=>i).sort((i,j)=>ang(U[i],U[j])),V=ids.map(i=>U[i]);
 if(cmp(L,q(3,2))>=0){let C=sub(mul(q(2),mul(c,c)),O);for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(cmp(dot(V[i],V[j]),C)<=0){I.pairCase++;return[ids[i],ids[j]]}let e=V.findIndex((v,i)=>cmp(cross2(v,V[(i+1)%N]),Z)<0);ck(e>=0,"semicircle large gap exists");I.semicircleCase++;return[ids[(e+1)%N],ids[e]]}
 let J=[];for(let i=0;i<N;i++){let j=i+1;if(!spanOK(V[i],V[j%N],c))I.adjacentFallback++;else{while(j+1<i+N&&spanOK(V[i],V[(j+1)%N],c))j++}ck(j<i+N,"no full cycle");J[i]=j-i}
 let seen=new Map(),seq=[],i=0;while(!seen.has(i)){seen.set(i,seq.length);seq.push(i);i=(i+J[i])%N}let C=seq.slice(seen.get(i)),q0=C.length,p=C.reduce((s,i)=>s+J[i],0)/N;ck(Number.isInteger(p),"cyclic winding");let start=C[0];if(p===1){I.periodP1++;ck(q0<=K,"single winding packing bound")}else{I.periodPmore++;ck(K*p>q0,"multi winding mean bound");let f=false;for(let a of C){let x=a;for(let j=0;j<K;j++)x+=J[x%N];if(x>a+N){start=a;f=true;break}}ck(f,"whole cycle overshoot")}
 let i0=start,S=[];while(start<i0+N){S.push(ids[start%N]);let j=start+J[start%N];if(j>i0+N){I.shorten++;j=i0+N;ck(spanOK(V[start%N],V[j%N],c),"truncated angular span safe")}start=j}ck(S.length<=K,"packing upper selector");return S
}
function segDist2(p,a,b){let v=vsub(b,a),w=vsub(p,a),n=dot(v,v);if(eq(n,Z))return dot(w,w);let t=div(dot(w,v),n);if(cmp(t,Z)<=0)return dot(w,w);if(cmp(t,O)>=0)return dot(vsub(p,b),vsub(p,b));let d=vsub(w,scale(v,t));return dot(d,d)}
function supportCheck(U,L,S){let K=pack(L);ck(S.length<=K,"packing size");for(let i=0;i<U.length;i++)if(!S.includes(i)){let min=null;for(let j=0;j<S.length;j++){let d=segDist2(U[i],U[S[j]],U[S[(j+1)%S.length]]);if(!min||cmp(d,min)<0)min=d}ck(cmp(min,mul(L,L))<=0,"exact omitted-circle chord distance");I.segments++}}
let records=[];
for(let L of [q(1,20),q(1,4),q(1,2),q(3,4),O,q(6,5),q(3,2),q(7,4),q(199,100),q(2)])for(let b=0;b<7;b++){
 let U=b===0?[circle(0)]:b===1?[circle(0),circle(2)]:b===2?Array.from({length:10},(_,i)=>circle(.1+.7*i/10)):Array.from({length:7+b*3},(_,i)=>circle(2*Math.PI*(i+(rnd(41)-20)/100)/(7+b*3)));
 let S=choose(U,L);supportCheck(U,L,S);I.pureStocks++;I.stocks++;records.push({kind:"pure",L:L.map(String),n:U.length,chosen:S.length,packing:pack(L)})
}
for(let [r,z] of [[q(1),Z],[q(4,5),q(3,5)],[q(3,5),q(4,5)],[q(5,13),q(12,13)],[q(7,25),q(24,25)],[q(9,41),q(40,41)],[q(20,101),q(99,101)]])for(let lambda of [q(9,8),q(3,2),q(2),q(5),q(20),q(100)]){
 let k=div(O,lambda),delta=sub(O,mul(k,k)),L=div(delta,mul(q(2),mul(r,add(r,k)))),K=pack(L);
 let U=Array.from({length:12},(_,i)=>circle(2*Math.PI*(i+(rnd(41)-20)/100)/12)),S=choose(U,L);supportCheck(U,L,S);
 let W=U.map(u=>scale(u,r).concat([mul(z,q(3,5)),mul(z,q(4,5))])),C=S.map(i=>halfspace(W[i]));
 ck(W.every(w=>eq(dot(w,w),O)),"actual affine circle unit stock");I.dimensionMax=4;
 for(let w of W){ck(!dotThreshold(C,w,mul(lambda,lambda)),"exact actual affine-circle whole coverage");I.originalChecks++}
 I.affineStocks++;I.stocks++;records.push({kind:"affine",r:r.map(String),lambda:lambda.map(String),L:L.map(String),n:U.length,chosen:S.length,packing:K})
 if(K<=50){let V=Array.from({length:K},(_,i)=>circle(2*Math.PI*i/K));for(let i=0;i<K;i++)for(let j=0;j<i;j++){ck(cmp(sub(O,dot(V[i],V[j])),L)>0,"strict lower shell separation");I.shellPairs++}let Q=V.map(u=>scale(u,r).concat([mul(z,q(3,5)),mul(z,q(4,5))]));if(K<=10){for(let i=0;i<K;i++){ck(dotThreshold(Q.filter((_,j)=>j!==i).map(w=>halfspace(w)),Q[i],mul(lambda,lambda)),"actual lower shell omitted target fails");I.lowerOmitChecks++}}I.shells++;I.shellVertices+=K}
}
console.log(JSON.stringify({I,stats,assertions,records},null,2));
