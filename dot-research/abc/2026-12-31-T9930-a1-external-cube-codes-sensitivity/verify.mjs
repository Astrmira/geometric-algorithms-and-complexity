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
function subsets(C){let out=[];for(let mask=0;mask<(1<<C.length);mask++)out.push(C.filter((_,i)=>mask&(1<<i)));return out}
function project(C,a){
 stats.projections++;if(feasible(C,a))return{d2:Z,size:0,x:a,A:[],lam:[]};
 let d=a.length;
 for(let A of subsets(C)){if(!A.length||A.length>d)continue;let G=gram(A),rhs=A.map(c=>sub(dot(c.u,a),c.b)),lam=solve(G,rhs);if(!lam||lam.some(x=>cmp(x,Z)<0))continue;
 let x=vsub(a,combo(A,lam,d));if(!feasible(C,x))continue;
 ck(A.every(c=>eq(dot(c.u,x),c.b)),"active equality");ck(vsub(a,x).every((u,i)=>eq(u,combo(A,lam,d)[i])),"KKT");stats.kkt++;
 return {d2:dot(vsub(a,x),vsub(a,x)),size:A.length,x,A,lam}
 }
 throw Error("no projection active witness")
}
function halfspace(v,eta=Z){return{u:scale(v,q(2)),b:add(dot(v,v),eta)}}
function disk(p,r){let a=scale(p,div(r,sub(r,O))),r2=mul(div(r,mul(sub(r,O),sub(r,O))),dot(p,p));return{a,r2}}
function dotThreshold(C,p,r){let D=disk(p,r),v=project(C,D.a).d2;if(eq(v,D.r2))stats.equalityThresholds++;return cmp(v,D.r2)<0}

let I={cubeBanks:0,globalSafe:0,globalFail:0,globalTargets:0,witnessRays:0,sampledRays:0,cornerRows:0,entropyWeightRows:0,hammingLengths:0,codeWords:0,codeCoverageRows:0,codePairingRows:0,weightedSyndromeRows:0,balancedThresholdRows:0,exactThresholdEqualities:0,thresholdSideControls:0},records=[];
const B=BigInt;
function cube(d){return Array.from({length:1<<d},(_,m)=>Array.from({length:d},(_,i)=>q((m>>i)&1?1:-1)));}
function maxq(A){return A.reduce((a,b)=>cmp(a,b)>=0?a:b);}
function radial(P,S,u,delta){
 let d=dot(P[0],P[0]),h=maxq(P.map(x=>dot(x,u))),g=maxq(S.map(x=>dot(x,u))),A=mul(delta,dot(u,u)),disc=sub(mul(h,h),mul(A,d));
 if(cmp(h,Z)<=0||cmp(disc,Z)<=0)return{safe:true,h,g,disc};
 let v=sub(mul(q(2),g),h),safe=cmp(v,Z)>=0&&cmp(mul(v,v),disc)>=0;
 // independent min quadratic on sink's allowed positive radial interval.
 let t=div(h,A);if(cmp(g,Z)>0){let b=div(d,mul(q(2),g));if(cmp(t,b)>0)t=b;}
 let value=add(sub(mul(A,mul(t,t)),mul(q(2),mul(h,t))),d);ck(safe===(cmp(value,Z)>=0),"support vs radial quadratic exact");return {safe,h,g,disc};
}
for(let d=2;d<=3;d++){
 let P=cube(d);
 for(let b=0;b<80;b++){
  let S=P.filter(()=>rnd(3)!==0);if(!S.length)S=[P[0]];
  let lambda=[q(6,5),q(3,2),q(2),q(3),q(7)][b%5],r=mul(lambda,lambda),delta=sub(O,div(O,r)),C=S.map(y=>halfspace(y)),safe=true;
  for(let p of P){let D=disk(p,r),z=project(C,D.a);I.globalTargets++;if(cmp(z.d2,D.r2)<0){safe=false;ck(!radial(P,S,z.x,delta).safe,"actual KKT failure ray");I.witnessRays++;}}
  if(safe)I.globalSafe++;else I.globalFail++;I.cubeBanks++;
  for(let j=0;j<40;j++){let u=Array.from({length:d},()=>q(rnd(31)-15));if(eq(dot(u,u),Z))continue;let a=radial(P,S,u,delta);if(!a.safe)ck(!safe,"sampled bad direction implies real fail");I.sampledRays++;}
 }
}
for(let d=2;d<=12;d++)for(let lambda of [q(6,5),q(3,2),q(2),q(3),q(5),q(10)]){
 let delta=sub(O,div(O,mul(lambda,lambda))),rho=div(sub(O,div(O,lambda)),q(4)),u=Array.from({length:d},()=>O),P2=[u];
 // At corner direction h=d, compare each possible Hamming distance score using radial condition.
 for(let k=0;k<=d;k++){let y=u.map((x,i)=>i<k?neg(x):x),g=dot(y,u),h=q(d),disc=sub(mul(h,h),mul(delta,mul(h,h))),v=sub(mul(q(2),g),h);
  let safe=cmp(v,Z)>=0&&cmp(mul(v,v),disc)>=0;ck(safe===(cmp(q(k),mul(rho,q(d)))<=0),"corner exact Hamming cutoff");I.cornerRows++;
 }
}
function choose(n,k){if(k<0||k>n)return 0n;let r=1n;for(let i=1;i<=k;i++)r=r*B(n-k+i)/B(i);return r;}
for(let d of [8,16,32,64])for(let lambda of [q(3,2),q(2),q(3),q(10)])for(let b=0;b<5;b++){
 let rho=div(sub(O,div(O,lambda)),q(4)),f=Number(div(mul(rho,q(d)),q(2))[0]/div(mul(rho,q(d)),q(2))[1]),w=Array.from({length:d},()=>rnd(51)),W=w.reduce((s,x)=>s+x,0);if(!W)continue;
 let D=Array.from({length:f+1},()=>new Map);D[0].set(0,1n);for(let a of w)for(let j=f;j>=1;j--)for(let [s,c] of D[j-1])D[j].set(s+a,(D[j].get(s+a)||0n)+c);
 let threshold=mul(rho,q(W)),good=[...D[f]].filter(([s])=>cmp(q(s),threshold)<=0).reduce((a,[s,c])=>a+c,0n),all=choose(d,f);
 ck([...D[f].values()].reduce((a,b)=>a+b,0n)===all,"weighted mask exact count");
 ck(cmp(mul(q(good),mul(rho,q(d))),mul(q(all),sub(mul(rho,q(d)),q(f))))>=0,"Markov pure mismatch exact");I.entropyWeightRows++;
}
function syndrome(mask,d){let s=0;for(let i=1;i<=d;i++)if(mask&(1<<(i-1)))s^=i;return s;}
function minSyndrome(w,d){
 let n=d+1,D=Array(n).fill(null);D[0]=Z;
 for(let i=1;i<=d;i++){let next=D.slice();for(let s=0;s<n;s++)if(D[s]!==null){let v=add(D[s],w[i-1]),t=s^i;if(next[t]===null||cmp(v,next[t])<0)next[t]=v;}D=next;}return D;
}
function deltaCompare(d,x){if(d===7){let v=add(O,mul(q(7,4),x));return cmp(mul(v,v),q(7));}return cmp(x,q(16*(d-3),d*(d+3)));}
function required(w,cost,d){let W=w.reduce(add,Z),m=div(cost,W),H=div(mul(W,W),mul(q(d),dot(w,w)));return{R:mul(q(8),mul(H,mul(m,sub(O,mul(q(2),m))))),H,m};}
function radialWeight(w,cost,d,delta){
 let W=w.reduce(add,Z),g=sub(W,mul(q(2),cost)),A=mul(delta,dot(w,w)),disc=sub(mul(W,W),mul(A,q(d)));
 if(cmp(disc,Z)<=0)return true;
 let v=sub(mul(q(2),g),W),safe=cmp(v,Z)>=0&&cmp(mul(v,v),disc)>=0;
 let t=div(W,A);if(cmp(g,Z)>0){let b=div(q(d),mul(q(2),g));if(cmp(t,b)>0)t=b;}let value=add(sub(mul(A,mul(t,t)),mul(q(2),mul(W,t))),q(d));
 ck(safe===(cmp(value,Z)>=0),"weighted code radial exact");return safe;
}
for(let d of [7,15,31,63,127]){
 I.hammingLengths++;
 // exact standard pair partition for each syndrome; independent linear code enumeration for small lengths.
 for(let i=1;i<=d;i++){let seen=new Set;for(let j=1;j<=d;j++)if(j!==i){let k=i^j;ck(k>=1&&k<=d&&k!==i&&k!==j&&(i^k)===j,"hamming syndrome pairing");seen.add(j);seen.add(k);I.codePairingRows++;}ck(seen.size===d-1,"matching partition");}
 if(d<=15){
  let n=1<<d,C=[];for(let m=0;m<n;m++)if(syndrome(m,d)===0)C.push(m);ck(C.length===n/(d+1),"actual perfect code size");I.codeWords+=C.length;
  let cover=new Uint8Array(n);for(let c of C){cover[c]++;for(let j=0;j<d;j++)cover[c^(1<<j)]++;}
  for(let m=0;m<n;m++){ck(cover[m]===1,"actual perfect cube coverage");I.codeCoverageRows++;}
 }
 let rec={d,random:0,balanced:[]};
 for(let b=0;b<40;b++){
  let w=Array.from({length:d},()=>q(rnd(100))),D=minSyndrome(w,d),W=w.reduce(add,Z);if(eq(W,Z))continue;
  for(let i=1;i<=d;i++){
   let x=div(w[i-1],W),m=cmp(x,div(mul(q(2),sub(O,x)),q(d-1)))<=0?x:div(mul(q(2),sub(O,x)),q(d-1)),cost=D[i],R=required(w,cost,d);
   ck(cmp(R.m,m)<=0,"actual minimum vs pair averaging");ck(deltaCompare(d,R.R)<=0,"arbitrary weighted code bounded by exact threshold");
   let delta=d===7?q(95,100):q(16*(d-3),d*(d+3)),good=radialWeight(w,cost,d,delta);ck(good,"all weights threshold upper");I.weightedSyndromeRows++;rec.random++;
  }
 }
 let xs=d===7?[q(0),q(1,7),q(1,5),q(43,200),q(11,50),q(1,4),q(1,2),O]:[q(0),q(1,d),q(2,d+1),q(1,3),q(1,2),O];
 for(let x of xs){
  let w=[x,...Array(d-1).fill(div(sub(O,x),q(d-1)))],D=minSyndrome(w,d),m=cmp(x,div(mul(q(2),sub(O,x)),q(d-1)))<=0?x:div(mul(q(2),sub(O,x)),q(d-1)),R=required(w,D[1],d);
  ck(eq(R.m,m),"balanced equality actual weighted minimum");ck(deltaCompare(d,R.R)<=0,"balanced threshold max upper");
  let deltas=d===7?[q(15,16),q(47,50),q(95,100)]:[sub(q(16*(d-3),d*(d+3)),q(1,10*d*d)),q(16*(d-3),d*(d+3)),add(q(16*(d-3),d*(d+3)),q(1,10*d*d))];
  let flags=[];for(let delta of deltas){let actual=radialWeight(w,D[1],d,delta);ck(actual===(cmp(delta,R.R)>=0),"actual balanced threshold exact");flags.push(actual);I.thresholdSideControls++;}
  if(d!==7&&eq(x,q(2,d+1))){ck(eq(R.R,deltas[1])&&flags.join()==="false,true,true","threshold equality exact");I.exactThresholdEqualities++;}
  if(d===7&&eq(x,q(43,200)))ck(!flags[0]&&flags[2],"rational d7 below/above witness");
  rec.balanced.push({x:x.map(String),required:R.R.map(String),flags});I.balancedThresholdRows++;
 }
 records.push(rec);
}
console.log(JSON.stringify({I,stats,assertions,records},null,2));
