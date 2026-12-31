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


seed=246813;let I={stocks:0,dimensionMax:0,containmentTests:0,containmentEquality:0,omitted:0,retained:0,selectedPairs:0,exactFinal:0,shellStock:0,shellPairs:0,unitShellVertices:0,maxSelected:0};
function unit(v){let s=dot(v,v),d=add(O,s);return [div(sub(O,s),d),...v.map(x=>div(mul(q(2),x),d))]}
function un(d){return unit(Array.from({length:d-1},()=>q(rnd(51)-25,2+rnd(20))))}
function containment(a,b,k){let A=dot(a,a),B=dot(b,b),delta=sub(O,mul(k,k)),X=sub(mul(q(2),dot(a,b)),mul(delta,B));I.containmentTests++;ck(cmp(A,B)>=0,"decreasing radius order");if(cmp(X,Z)<0)return false;let lhs=mul(X,X),rhs=mul(q(4),mul(mul(k,k),mul(A,B)));if(eq(lhs,rhs))I.containmentEquality++;return cmp(lhs,rhs)>=0}
function stock(W,lambda,kind,b){
 let k=div(O,lambda),delta=sub(O,mul(k,k)),threshold=add(k,div(delta,q(2))),rho=div(add(O,k),q(2)),C=W.map(w=>({u:scale(w,q(2)),b:O})),P=W.map(w=>scale(w,div(O,dot(w,w)))),ids=Array.from({length:W.length},(_,i)=>i).sort((a,b)=>-cmp(dot(W[a],W[a]),dot(W[b],W[b]))),S=[],omits=[];
 for(let i of ids){let j=S.find(j=>containment(W[j],W[i],k));if(j===undefined)S.push(i);else{omits.push({i,j});I.omitted++}}
 for(let i=0;i<S.length;i++)for(let j=0;j<i;j++){let w=W[S[i]],z=W[S[j]],x=dot(w,z);if(cmp(x,Z)>0)ck(cmp(mul(x,x),mul(mul(threshold,threshold),mul(dot(w,w),dot(z,z))))<0,"strict radial beta packing");I.selectedPairs++}
 // Exact original query-space all-target check.
 for(let i=0;i<W.length;i++){ck(!dotThreshold(S.map(j=>C[j]),P[i],mul(lambda,lambda)),"full selected polyhedron actual coverage");I.exactFinal++}
 I.stocks++;I.retained+=S.length;I.maxSelected=Math.max(I.maxSelected,S.length);I.dimensionMax=Math.max(I.dimensionMax,W[0].length);
 return{b,kind,n:W.length,d:W[0].length,lambda:Number(lambda[0])/Number(lambda[1]),selected:S.length,omitted:omits.length}
}
let records=[];
for(let d=2;d<=7;d++)for(let b=0;b<12;b++){let n=6+b%5,W=Array.from({length:n},(_,i)=>scale(un(d),b%3===0?O:b%3===1?q(1+rnd(30),5):q(1+rnd(130),20)));let L=[q(5,4),q(2),q(5),q(20),q(100),q(10000)][b%6];records.push(stock(W,L,"mixed",b))}
for(let d=2;d<=7;d++){
 let W=[[O,...Array(d-1).fill(Z)],[q(4,25),q(16,75),...Array(d-2).fill(Z)]];records.push(stock(W,q(2),"exact open containment equality",d));ck(records.at(-1).selected===1,"threshold equality sufficient")
}
function lowerShell(W,lambda,kind){
 let rho=div(add(O,div(O,lambda)),q(2)),N=dot(W[0],W[0]);ck(W.every(w=>eq(dot(w,w),N)),"equal-radius shell");
 for(let i=0;i<W.length;i++)for(let j=0;j<i;j++){let x=dot(W[i],W[j]);ck(cmp(x,mul(rho,N))<0,"strict shell packing mandatory radial direction");I.shellPairs++}
 I.shellStock++;I.unitShellVertices+=W.length;return{kind,n:W.length,d:W[0].length,lambda:Number(lambda[0])/Number(lambda[1]),mandatory:W.length}
}
let ico=[],phi=q(13,8);for(let j=0;j<3;j++)for(let a of [-1,1])for(let b of [-1,1]){let v=[Z,Z,Z];v[(j+1)%3]=q(a);v[(j+2)%3]=mul(q(b),phi);ico.push(v)}records.push(lowerShell(ico,q(1000000),"rational icosahedral directions"));
let cell=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let a of [-1,1])for(let b of [-1,1]){let v=Array(4).fill(Z);v[i]=q(a);v[j]=q(b);cell.push(v)}records.push(lowerShell(cell,q(1000000),"24-cell roots"));
let e8=[];for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)for(let a of [-1,1])for(let b of [-1,1]){let v=Array(8).fill(Z);v[i]=q(a);v[j]=q(b);e8.push(v)}
for(let s=0;s<256;s++){let bit=0;for(let j=0;j<8;j++)if(s&(1<<j))bit++;if(bit%2===0)e8.push(Array.from({length:8},(_,i)=>q((s&(1<<i))?1:-1,2)))}records.push(lowerShell(e8,q(1000000),"E8 roots"));
console.log(JSON.stringify({I,stats,assertions,records},null,2));
