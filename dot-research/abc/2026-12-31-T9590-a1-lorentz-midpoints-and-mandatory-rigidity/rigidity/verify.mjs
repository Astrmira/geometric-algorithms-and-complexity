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


seed=342983;
let I={pairs:0,positiveSlack:0,equality:0,ambientMax:0,noncoplanar:0,thetaZero:0};
function unit(v){let s=dot(v,v),d=add(O,s);return [div(sub(O,s),d),...v.map(x=>div(mul(q(2),x),d))]}
function axis(d,j){return Array.from({length:d},(_,i)=>i===j?O:Z)}
function gen(d){if(d===1)return[rnd(2)?O:q(-1)];return unit(Array.from({length:d-1},()=>q(rnd(31)-15,17+rnd(20))))}
for(let d=2;d<=10;d++)for(let k=0;k<650;k++){
 let [C,S]=unit([q(rnd(20)+1,23)]),e0=axis(d,0),e1=axis(d,1),mi=e0,mj=vadd(scale(e0,C),scale(e1,S)),ei=e1,ej=vadd(scale(e0,neg(S)),scale(e1,C));
 let a=gen(d-1),b=gen(d-1),ai=scale(ei,a[0]),aj=scale(ej,b[0]);for(let j=1;j<d-1;j++){ai=vadd(ai,scale(axis(d,j+1),a[j]));aj=vadd(aj,scale(axis(d,j+1),b[j]))}
 let [Zi,Hi]=unit([q(rnd(8),20)]),[Zj,Hj]=unit([q(rnd(8),20)]);
 let ri=vadd(scale(mi,Zi),scale(ai,Hi)),ui=vsub(scale(mi,Zi),scale(ai,Hi)),rj=vadd(scale(mj,Zj),scale(aj,Hj)),uj=vsub(scale(mj,Zj),scale(aj,Hj)),p=dot(ui,rj),q0=dot(uj,ri),A=mul(Zi,Zj),B=mul(Hi,Hj);
 if(cmp(dot(ri,ui),Z)<=0||cmp(dot(rj,uj),Z)<=0||cmp(C,Z)<0)continue;
 let L=sub(O,mul(a[0],a[0])),M=sub(O,mul(b[0],b[0])),cs=sub(A,B),base=sub(mul(cs,cs),mul(S,S)),D=sub(mul(p,q0),base),coeff=mul(q(2),mul(mul(A,B),mul(sub(O,C),add(q(2),C))));
 ck(cmp(D,Z)>=0&&cmp(mul(D,D),mul(mul(coeff,coeff),mul(L,M)))>=0,"exact transverse slack by independent rational square");
 if(cmp(mul(coeff,mul(L,M)),Z)>0)I.positiveSlack++;
 if(eq(mul(D,D),mul(mul(coeff,coeff),mul(L,M))))I.equality++;
 if(cmp(mul(L,M),Z)>0)I.noncoplanar++;
 if(eq(Hi,Z)||eq(Hj,Z))I.thetaZero++;
 I.pairs++;I.ambientMax=d;
}
console.log(JSON.stringify({I,assertions},null,2));
