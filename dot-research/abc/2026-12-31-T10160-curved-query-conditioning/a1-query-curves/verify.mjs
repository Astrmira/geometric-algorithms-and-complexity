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

// Curved actual workload with rational derivative and certified finite slope brackets.
I={banks:0,rings:0,sites:0,anchors:0,selected:0,quantiles:0,bisects:0,intervals:0,highVariationIntervals:0,tiedActive:0,kinkBanks:0,kinkRows:0,samples:0,supportRows:0,badQueries:0,physicalAcceptance:0,largeAspectBanks:0};
function curve(t,d,kink,side){let z=t,m=O;if(kink){if(sign(t)<0){z=neg(t);m=neg(O)}else if(sign(t)===0&&side==="left")m=neg(O)}
 let den=add(O,sq(z)),c=div(sub(O,sq(z)),den),s=div(mul(q(2),z),den),cd=mul(m,div(mul(q(-4),z),sq(den))),sd=mul(m,div(mul(q(2),sub(O,sq(z))),sq(den)));
 if(d===2)return{u:[c,s],v:[cd,sd]};
 return{u:[sq(c),mul(s,c),s],v:[mul(q(2),mul(c,cd)),add(mul(sd,c),mul(s,cd)),sd]};
}
function max(a){return a.reduce((m,x)=>cmp(x,m)>0?x:m,a[0])}
function min(a){return a.reduce((m,x)=>cmp(x,m)<0?x:m,a[0])}
function ceilq(a){return Number((a[0]+a[1]-1n)/a[1])}
function croot(a){let n=isqrt(a[0]/a[1]);return Number(n*n*a[1]===a[0]?n:n+1n)}
let left=q(-1,2),right=q(1,2),L=O;
function bank(d,k,kink,b,rg,NW){
 let M=d===2?q(2):q(4),K=d===2?q(8):q(24),jump=kink?q(2*d+4):Z,del=sub(O,sq(k)),W=[];
 for(let i=0;i<NW;i++){let t=q(rnd(1001)-500,1000),u=curve(t,d,false,"right").u;if(i%7===0)u=u.map(neg);else if(i%7===1)u=[...u.slice(1),u[0]];let w=scale(u,mul(rg,q(100+i,100)));if(W.every(x=>!eq(dist(x,w),Z)))W.push(w);}
 // Guarantee an exact active derivative tie at t=0 in some special banks.
 if(b%5===0){W=W.filter(w=>cmp(w[0],rg)<0).concat(d===2?[[rg,rg],[rg,neg(rg)]]:[[rg,rg,Z],[rg,neg(rg),Z]]);}
 if(W.length===0)throw Error("empty ring");
 let P=W.map(inv);for(let w of W)ck(cmp(norm(w),sq(rg))>=0&&cmp(norm(w),sq(mul(q(2),rg)))<0,"actual inverse radius ring");
 let eta=div(mul(del,rg),q(4)),memo=new Map;
 function env(t,side){let key=t.join("/")+"/"+side;if(memo.has(key))return memo.get(key);let {u,v}=curve(t,d,kink,side);ck(eq(norm(u),O),"exact unit curve");ck(cmp(norm(v),sq(M))<=0,"speed bound");let vals=W.map(w=>dot(u,w)),H=max(vals),act=vals.map((x,i)=>i).filter(i=>eq(vals[i],H));if(act.length>1)I.tiedActive++;let p=act[0],sl=dot(v,W[p]);for(let i of act){let x=dot(v,W[i]);if((side==="left"?cmp(x,sl)<0:cmp(x,sl)>0)){p=i;sl=x}}
 let db=mul(mul(q(2),mul(K,rg)),sub(t,left));if(kink&&(sign(t)>0||sign(t)===0&&side==="right"))db=add(db,mul(q(2),mul(rg,jump)));
 let out={H,p,D:add(sl,db),u};memo.set(key,out);return out;}
 let A=env(left,"right").D,B=env(right,"left").D,V=sub(B,A);ck(sign(V)>=0,"convexified endpoint derivative monotonic");let Vbound=add(mul(q(4),mul(rg,M)),mul(q(2),mul(rg,add(mul(K,L),jump))));ck(cmp(V,Vbound)<=0,"endpoint derivative variation bound");
 let N=Math.max(1,croot(div(mul(L,V),eta))),cuts=[];for(let i=0;i<=N;i++)cuts.push(add(left,div(mul(L,q(i)),q(N))));
 if(sign(V)>0)for(let j=1;j<N;j++){let lev=add(A,div(mul(V,q(j)),q(N))),lo=left,hi=right;let loops=0;while(cmp(sub(hi,lo),div(eta,V))>0){let mid=div(add(lo,hi),q(2));if(cmp(env(mid,"right").D,lev)>=0)hi=mid;else lo=mid;loops++;if(loops>100)throw Error("too many bracket bisections");}ck(cmp(sub(hi,lo),div(eta,V))<=0,"exact bracket width");cuts.push(lo,hi);I.quantiles++;I.bisects+=loops;}
 cuts=cuts.sort(cmp).filter((a,i,x)=>!i||!eq(a,x[i-1]));ck(cuts.length<=3*N+1,"anchor budget");let S=new Set(cuts.map((t,i)=>env(t,i===cuts.length-1?"left":"right").p));
 for(let i=0;i+1<cuts.length;i++){let a=cuts[i],b=cuts[i+1],D0=env(a,"right").D,D1=env(b,"left").D,V0=sub(D1,D0),len=sub(b,a);ck(sign(V0)>=0,"interior derivative variation nonnegative");ck(cmp(mul(V0,len),eta)<=0,"certified whole interval support error");if(cmp(V0,div(V,q(N)))>0){ck(cmp(len,div(eta,V))<=0,"high variation bracket interval controlled");I.highVariationIntervals++;}if(kink&&cmp(a,Z)<=0&&cmp(b,Z)>=0)I.kinkRows++;I.intervals++}
 let tests=Array.from({length:101},(_,i)=>add(left,q(i,100))).concat(cuts);
 for(let t of tests){let E=env(t,"right"),sel=max([...S].map(i=>dot(E.u,W[i])));ck(cmp(sub(E.H,sel),eta)<=0,"actual rational support approximation");I.samples++;
  // Sparse actual radial witness rechecks, independently from support approximation.
  if(I.samples%3!==0)continue;
  for(let j=0;j<W.length;j++){let w=W[j],ss=dot(E.u,w),R2=norm(w);if(sign(ss)<=0||cmp(sq(ss),mul(del,R2))<=0)continue;let lo=div(ss,q(2)),hi=ss;
   for(let i=0;i<15;i++){let h=div(add(lo,hi),q(2)),f=add(sub(mul(del,R2),mul(q(4),mul(h,ss))),mul(q(4),sq(h)));if(sign(f)<0)lo=h;else hi=h;}
   let Q=scale(E.u,div(O,mul(q(2),lo)));ck(actualBad(Q,P[j],k),"actual physical curve query truly bad");ck([...S].some(i=>acc(Q,P[i])),"actual selected physical site improves");I.badQueries++;I.physicalAcceptance++;
  }
 }
 I.rings++;I.sites+=W.length;I.anchors+=cuts.length;I.selected+=S.size;I.supportRows+=tests.length;
}
for(let b=0;b<14;b++){let d=b%2?3:2,k=[q(1,2),q(4,5),q(19,20),q(99,100)][b%4],kink=b%3===0,rings=b%4===0?3:1;
 for(let r=0;r<rings;r++)bank(d,k,kink,b,q(2n**BigInt(r*6)),16+b%9);
 I.banks++;if(kink)I.kinkBanks++;if(rings>1)I.largeAspectBanks++;
}
console.log(JSON.stringify({I,assertions},null,2));