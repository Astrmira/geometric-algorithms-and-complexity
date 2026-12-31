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

let I={qpBanks:0,qpMissing:0,qpWitnesses:0,originalTargetRows:0,globalMatches:0,localThresholdRows:0,localPairRows:0,localNecessaryRows:0,localEqualityRows:0,branchTests:0,blockBanks:0,blockVertices:0,blockPairRows:0,blockHeavyRows:0,signedMatrixRows:0,continuumEndpointRows:0},records=[];
const B=BigInt;function maxq(A){return A.reduce((a,b)=>cmp(a,b)>=0?a:b);}
function radial(P,S,u,delta){let d=dot(P[0],P[0]),h=maxq(P.map(x=>dot(x,u))),g=maxq(S.map(x=>dot(x,u))),A=mul(delta,dot(u,u)),disc=sub(mul(h,h),mul(A,d));if(cmp(h,Z)<=0||cmp(disc,Z)<=0)return true;let v=sub(mul(q(2),g),h);return cmp(v,Z)>=0&&cmp(mul(v,v),disc)>=0;}
function cube(d){return Array.from({length:1<<d},(_,m)=>Array.from({length:d},(_,i)=>q((m>>i)&1?1:-1)));}
for(let d of [2,3]){let P=cube(d);
 for(let b=0;b<30;b++){
  let inds=P.map((_,i)=>i).filter(()=>rnd(3)!==0);if(!inds.length)inds=[0];let S=inds.map(i=>P[i]),lambda=[q(6,5),q(3,2),q(2),q(3),q(7)][b%5],r=mul(lambda,lambda),delta=sub(O,div(O,r)),C=S.map(y=>halfspace(y));
  let orig=true;for(let p of P){I.originalTargetRows++;if(dotThreshold(C,p,r))orig=false;}
  let Qsafe=true,center=Array(d).fill(div(q(4),mul(q(d),delta))),rho2=div(mul(q(16),sub(O,delta)),mul(q(d),mul(delta,delta)));
  for(let i=0;i<P.length;i++)if(!inds.includes(i)){
   let CS=[];for(let j=0;j<d;j++)CS.push({u:Array.from({length:d},(_,k)=>q(k===j?-1:0)),b:Z});
   for(let j of inds)CS.push({u:Array.from({length:d},(_,k)=>q(((i^j)>>k)&1?-1:0)),b:q(-1)});
   CS.push({u:Array(d).fill(q(-1)),b:q(-4)});
   let D=project(CS,center);I.qpMissing++;
   if(cmp(D.d2,rho2)<0){
    Qsafe=false;let A=D.x.reduce(add,Z);ck(cmp(A,q(4))>=0,"actual fractional cover feasible");
    let u=D.x.map((a,j)=>mul(a,P[i][j]));ck(!radial(P,S,u,delta),"fractional projection actual failing direction");I.qpWitnesses++;
   }
  }
  ck(orig===Qsafe,"original KKT vs fractional projection exact");I.qpBanks++;I.globalMatches++;
 }
}
function g(z){return cmp(z,q(1,4))>=0?O:mul(q(8),mul(z,sub(O,mul(q(2),z))));}
function cmpG(x,d,r){ // compare rational x to exact G_{d,r}
 let t=sub(mul(x,q(d,4)),O),A=sub(q(d-4),mul(q(2),t));if(cmp(t,Z)<=0)return -1;if(cmp(A,Z)<=0)return 1;return cmp(mul(mul(t,t),q(4+(d-r)*(d-4))),mul(A,A));
}
function F(d,r){return q(16*(2*d-r-4),d*(4*d-3*r));}
function h2(d,r,a){let m=d-r,b=div(sub(O,mul(q(m),a)),q(r));return {H:div(O,mul(q(d),add(mul(q(m),mul(a,a)),mul(q(r),mul(b,b))))),b};}
function required(d,r,a,pair){let {H,b}=h2(d,r,a),z=pair&&cmp(mul(q(2),b),a)<0?mul(q(2),b):a;return mul(H,g(z));}
function cmpPhi(x,d,r){return r<=8?cmpG(x,d,r):cmp(x,F(d,r));}
for(let d of [5,6,7,8,9,15,16,31,32,63,64,65,81,100,127,128,256]){
 let R=Math.ceil(Math.sqrt(d)),rlist=[...new Set([...Array.from({length:Math.min(d-1,12)},(_,i)=>i+1),R,d-1])].filter(r=>r>=1&&r<d);
 for(let r of rlist){
  let m=d-r,D=4+m*(d-4),diff=4*D-(d+m-4)**2;ck(Math.sign(diff)===Math.sign(r*(8-r)),"branch exact integer condition");I.branchTests++;
  for(let j=0;j<=45;j++){
   let a=q(j,45*m),X=required(d,r,a,false),Y=required(d,r,a,r>=2);
   ck(cmpG(X,d,r)<=0,"arbitrary singleton means bounded by G");ck(cmpPhi(Y,d,r)<=0,"pair-complete means bounded by Phi");I.localThresholdRows++;I.localPairRows++;
  }
  let bal=q(2,2*d-r),{H,b}=h2(d,r,bal),Z0=mul(H,g(bal));
  if(2*d-r>=8){ck(eq(Z0,F(d,r))&&eq(mul(q(2),b),bal),"balanced missing-subset lower exact");I.localNecessaryRows++;if(r===8)ck(cmpG(Z0,d,r)===0,"branches meet at r8");}
  if(r>8)ck(eq(required(d,r,bal,true),F(d,r)),"pair-complete optimum at balance");
  let sqrt=Math.floor(Math.sqrt(D));if(sqrt*sqrt===D){let a0=q(1,2+sqrt),Z1=required(d,r,a0,false);ck(cmpG(Z1,d,r)===0,"algebraic singleton optimum square");if(r<=8){let b=h2(d,r,a0).b;ck(cmp(a0,mul(q(2),b))<=0&&cmp(a0,b)>=0,"actual low subset necessity");}I.localEqualityRows++;}
 }
 // exact onset ordering; Phi(R)>delta onset; branch according to R.
 let delta1=q(8*(d-2),d*d);ck(cmpPhi(delta1,d,R)<0,"first plateau nonempty");I.continuumEndpointRows++;
}
// explicit block construction; check actual parity imbalance and every sensitive pair for manageable d, sample and heavy witness for larger.
function blockSetup(d){let R=Math.ceil(Math.sqrt(d)),sizes=Array.from({length:R},(_,i)=>Math.floor(d/R)+(i<d%R?1:0)),idx=[],i=0;for(let s of sizes){let A=[];for(let j=0;j<s;j++)A.push(i++);idx.push(A);}return {R,idx};}
function info(bits,idx){let f=false,full=0,miss=[],p=0;for(let a of bits)p^=a;for(let block of idx){let z=block.filter(i=>bits[i]===0);miss.push(z);if(!z.length){f=true;full++;}}
 let sens=[];if(!f){for(let z of miss)if(z.length===1)sens.push(z[0]);}else if(full===1){let b=miss.findIndex(z=>!z.length);sens=idx[b].slice();}
 return {f,chi:p^(f?1:0),sens};}
function blockCheck(bits,idx,R,d){let v=info(bits,idx);ck(v.sens.length<=R,"block sensitivity max");
 for(let i=0;i<d;i++){bits[i]^=1;let z=info(bits,idx);bits[i]^=1;ck((z.chi===v.chi)===v.sens.includes(i),"induced degree exact");}
 for(let i=0;i<v.sens.length;i++)for(let j=i+1;j<v.sens.length;j++){let a=v.sens[i],b=v.sens[j];bits[a]^=1;bits[b]^=1;let z=info(bits,idx);bits[a]^=1;bits[b]^=1;ck(z.chi!==v.chi,"sensitive pairs selected");I.blockPairRows++;}
 I.blockVertices++;return v;
}
for(let d of [5,6,7,8,9,10,12,15,16,31,63,64,65,81,100,127,256]){
 let {R,idx}=blockSetup(d),large=(R+d)&1,ct=0;
 if(d<=15){for(let m=0;m<(1<<d);m++){let bits=Array.from({length:d},(_,i)=>(m>>i)&1),z=blockCheck(bits,idx,R,d);if(z.chi===large)ct++;}ck(ct===(1<<(d-1))+1,"actual half plus one");}
 else for(let b=0;b<100;b++){let bits=Array.from({length:d},()=>rnd(2));blockCheck(bits,idx,R,d);}
 let heavy=Array(d).fill(1);for(let a of idx)heavy[a[0]]=0;let z=blockCheck(heavy,idx,R,d);ck(z.chi===large&&z.sens.length===R,"heavy actual missing vertex R");I.blockHeavyRows++;I.blockBanks++;
 records.push({d,R,checkedFull:d<=15,heavy:z.sens,endpointType:R<=8?"G":"F",endpointF:R>8?F(d,R).map(String):undefined});
}

// Exact reduced fractional projection for parity and block OR-of-AND selected complements.
// All selected masks contain a high singleton or (for low-only masks) an actual selected low pair.
function reducedDistance(d,r,delta){
 let m=d-r,c=div(q(4),mul(q(d),delta)),x=cmp(c,O)>=0?c:O,yl=r>=2?q(1,2):Z,y=cmp(c,yl)>=0?c:yl;
 let dist=(x,y)=>add(mul(q(m),mul(sub(x,c),sub(x,c))),mul(q(r),mul(sub(y,c),sub(y,c))));
 if(r===0)return mul(q(d),mul(sub(x,c),sub(x,c)));
 if(cmp(add(mul(q(m),x),mul(q(r),y)),q(4))>=0)return dist(x,y);
 let cand=[],a=q(4,d); // unconstrained optimum on the sum equality shifts both coordinates equally
 if(cmp(a,O)>=0&&cmp(a,yl)>=0)cand.push([a,a]);
 let b=div(q(4-m),q(r));if(cmp(b,yl)>=0)cand.push([O,b]);
 let z=div(sub(q(4),mul(q(r),yl)),q(m));if(cmp(z,O)>=0)cand.push([z,yl]);
 ck(cand.length>0,"sum bound projection candidates");
 return cand.map(([x,y])=>dist(x,y)).reduce((a,b)=>cmp(a,b)<=0?a:b);
}
function qradius(d,delta){return div(mul(q(16),sub(O,delta)),mul(q(d),mul(delta,delta)));}
for(let d of [5,6,7,8,9,15,16,31,32,63,64,65,81,100,127,128,256]){
 let R=Math.ceil(Math.sqrt(d)),delta1=q(8*(d-2),d*d),lo=sub(delta1,q(1,100*d*d)),hi=add(delta1,q(1,100*d*d));
 ck(cmp(reducedDistance(d,0,delta1),qradius(d,delta1))===0,"parity QP exact onset equality");
 ck(cmp(reducedDistance(d,0,lo),qradius(d,lo))<0&&cmp(reducedDistance(d,0,hi),qradius(d,hi))>0,"parity QP exact below above");I.parityQPRows=(I.parityQPRows||0)+3;
 let thresholds=[];if(R>8){let F0=F(d,R);thresholds.push([sub(F0,q(1,100*d*d)),-1],[F0,0],[add(F0,q(1,100*d*d)),1]);}
 else{
  let L=Z,H=O;for(let j=0;j<30;j++){let x=div(add(L,H),q(2)),c=cmpPhi(x,d,R);if(c<0)L=x;else H=x;}
  thresholds.push([L,-1],[H,cmpPhi(H,d,R)===0?0:1]);
  let m=d-R,D=4+m*(d-4),z=Math.floor(Math.sqrt(D));if(z*z===D)thresholds.push([mul(q(4,d),add(O,div(q(d-4),q(2+z)))),0]);
 }
 for(let [delta,side] of thresholds){
  for(let r=0;r<=R;r++){
   let cmp0=cmp(reducedDistance(d,r,delta),qradius(d,delta));
   ck((cmp0>=0)===(cmpPhi(delta,d,r)>=0),"exact block fractional projectors threshold");
   if(r===R){ck((side<0&&cmp0<0)||(side===0&&cmp0===0)||(side>0&&cmp0>=0),"actual heavy local below/equality/above");I.blockQPEndpointRows=(I.blockQPEndpointRows||0)+1;}
   I.blockQPRows=(I.blockQPRows||0)+1;
  }
 }
}
// Huang signed adjacency square identity, sparse exact row/path check (the theorem itself is cited).
for(let d=1;d<=12;d++)for(let x=0;x<1<<d;x++){
 function es(x,i){let t=x>>(i+1),p=0;while(t){p^=t&1;t>>=1;}return p?-1:1;}
 for(let i=0;i<d;i++){ck(es(x,i)*es(x^(1<<i),i)===1,"signed diagonal return");}
 for(let i=0;i<d;i++)for(let j=i+1;j<d;j++)ck(es(x,i)*es(x^(1<<i),j)+es(x,j)*es(x^(1<<j),i)===0,"signed square two-path cancel");
 I.signedMatrixRows++;
}
console.log(JSON.stringify({I,stats,assertions,records},null,2));
