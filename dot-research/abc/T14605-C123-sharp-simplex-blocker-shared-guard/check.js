let assertions=0,simplexBanks=0,fullSimplices=0,degenerateSimplices=0,testPoints=0,balancedOdd=0,strictBaryChecks=0,schlegelBanks=0,facets=0,projectedFacetPairs=0,projectedGP=0,sharedPoints=0,sharedSupports=0,sharedCoreTuples=0,globalQueries=0,globalHigh=0,boundedHigh=0,actualPowers=0;
function ok(x,m){assertions++;if(!x)throw Error(m);}
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c;}return a||1n;}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return [a/g,b/g];}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),cmp=(a,b)=>{let v=a[0]*b[1]-a[1]*b[0];return v<0n?-1:v>0n?1:0;};
const z=R(0),one=R(1),sum=a=>a.reduce(add,z),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),scale=(a,t)=>a.map(x=>mul(x,t)),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),norm=a=>dot(a,a),distance=(a,b)=>norm(minus(a,b)),zero=d=>Array(d).fill(z),unit=(d,i)=>Array.from({length:d},(_,j)=>R(i===j?1:0)),lift=p=>[...p,norm(p)];
function* choose(n,k,i=0,a=[]){if(!k){yield a;return;}for(let j=i;j<=n-k;j++)yield*choose(n,k-1,j+1,[...a,j]);}
function solve(A,b){let M=A.map((row,i)=>[...row,b[i]]),n=b.length;for(let i=0;i<n;i++){let j=i;while(j<n&&cmp(M[j][i],z)===0)j++;if(j===n)return null;[M[i],M[j]]=[M[j],M[i]];let q=M[i][i];M[i]=M[i].map(x=>div(x,q));for(let j=0;j<n;j++)if(j!==i){let t=M[j][i];if(cmp(t,z))M[j]=M[j].map((x,k)=>sub(x,mul(t,M[i][k])));}}return M.map(r=>r[n]);}
function rank(A){let M=A.map(a=>a.slice()),r=0;for(let i=0;i<M[0].length&&r<M.length;i++){let j=r;while(j<M.length&&cmp(M[j][i],z)===0)j++;if(j===M.length)continue;[M[j],M[r]]=[M[r],M[j]];let q=M[r][i];for(let j=r+1;j<M.length;j++){let t=div(M[j][i],q);M[j]=M[j].map((x,k)=>sub(x,mul(t,M[r][k])));}r++;}return r;}
function bary(points,u){let b=[one,...u],A=b.map((_,i)=>points.map(p=>i===0?one:p[i-1]));return solve(A,b);}
function* tuples(C,i=0,P=[]){if(i===C.length){yield P;return;}for(const x of C[i])yield*tuples(C,i+1,[...P,x]);}

const bin=(n,k)=>{if(k<0||k>n)return 0;let x=1;for(let j=1;j<=k;j++)x=x*(n-j+1)/j;return Math.round(x);};
let seed=118793;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
const key=a=>a.join(",");
function simplexRecords(P){
 let d=P[0].length,T=[];for(let ids of choose(P.length,d+1)){let S=ids.map(i=>P[i]);let A=[Array(d+1).fill(one),...Array.from({length:d},(_,j)=>S.map(p=>p[j]))];if(rank(A)<d+1){degenerateSimplices++;continue;}T.push({ids,S,A});}return T;
}
function blocker(P,record=true){
 let d=P[0].length,r=Math.ceil(d/2),T=simplexRecords(P);if(!T.length)return {U:[],T};
 let v=null;
 for(let t=1;t<=100000;t++){let vv=Array.from({length:d},(_,i)=>R(BigInt(t)**BigInt(i)));if(T.every(X=>{let l=solve(X.A,[z,...vv]);return l&&l.every(a=>cmp(a,z)!==0)})){v=vv;break;}}
 ok(!!v,"generic common barycentric vector");let step=one;
 for(let X of T){let l=solve(X.A,[z,...v]),pos=[],neg0=[];l.forEach((a,i)=>(cmp(a,z)>0?pos:neg0).push(i));let A,sgn;
  if(d%2&&pos.length===neg0.length){A=neg0;sgn=1;if(record)balancedOdd++;}
  else if(pos.length<=neg0.length){A=pos;sgn=-1;}else{A=neg0;sgn=1;}
  ok(A.length<=r&&(!(d%2&&A.length===r)||sgn===1),"smaller support and fixed common positive sign for largest odd size");
  let ids=A.map(i=>X.ids[i]),bary0=Array.from({length:d},(_,j)=>div(sum(ids.map(i=>P[i][j])),R(ids.length)));
  for(let i of A){let a=mul(l[i],R(sgn));ok(cmp(a,z)<0,"old barycentric decrement");let t=div(R(1,ids.length),neg(a));if(cmp(t,step)<0)step=t;}
  X.W={ids,sgn,bary0};
 }
 step=div(step,R(4));let U=new Map();
 for(let j=1;j<=r;j++)for(let ids of choose(P.length,j)){
  let b=Array.from({length:d},(_,l)=>div(sum(ids.map(i=>P[i][l])),R(j)));
  let signs=d%2&&j===r?[1]:[1,-1];
  for(let s of signs)U.set(key(ids)+":"+s,plus(b,scale(v,mul(step,R(s)))));
 }
 let ub=d%2?bin(P.length,r):0;for(let j=1;j<=r-(d%2?1:0);j++)ub+=2*bin(P.length,j);ok(U.size===ub,"exact parity-sensitive blocker count");
 let used=new Map();for(let X of T){let k=key(X.W.ids)+":"+X.W.sgn,u=U.get(k),y=bary(X.S,u);
  ok(y&&y.every(a=>cmp(a,z)>0),"actual strict simplex interior from fixed shared subset point");strictBaryChecks++;used.set(k,u);X.u=u;X.uk=k;
 }
 if(record){simplexBanks++;fullSimplices+=T.length;testPoints+=U.size;}
 return {U:[...used.entries()].map(([k,u])=>({k,u})),T,ub};
}
for(let d=2;d<=6;d++)for(let q=0;q<3;q++){
 let n=d+5,P=[];for(let i=0;i<n;i++){let p=q===0?Array.from({length:d},(_,j)=>R(BigInt(i+1)**BigInt(j+1))):Array.from({length:d},()=>R((rnd()%19)-9));if(P.some(x=>cmp(distance(x,p),z)===0)){i--;continue;}P.push(p);}blocker(P);
}
// Explicit cyclic facets and exact Schlegel projection separation.
function polyroots(ids){let q=[one];for(let i of ids){let a=R(i+1),b=Array(q.length+1).fill(z);q.forEach((x,j)=>{b[j]=sub(b[j],mul(a,x));b[j+1]=add(b[j+1],x);});q=b;}return q;}
const aff=(q,p)=>sum([q[0],...p.map((x,i)=>mul(x,q[i+1]))]);
for(let d=2;d<=6;d++){
 let D=d+1,n=d+5,P=Array.from({length:n},(_,i)=>Array.from({length:D},(_,j)=>R(BigInt(i+1)**BigInt(j+1)))),F=[];
 for(let ids of choose(n,D)){let q=polyroots(ids),s=[];P.forEach((p,i)=>{if(ids.includes(i))ok(cmp(aff(q,p),z)===0,"exact moment roots");else s.push(cmp(aff(q,p),z));});if(s.every(x=>x>0)||s.every(x=>x<0)){if(s[0]<0)q=q.map(neg);F.push({ids,q});}}
 let r=Math.ceil(d/2),lower=D%2?2*bin(n-r-1,r)-bin(n-r-2,r-1):bin(n-r,r);ok(F.length>=lower,"paired polynomial facet bank achieves exact combinatorial lower count");
 let F0=F[0],p0=Array.from({length:D},(_,i)=>div(sum(F0.ids.map(j=>P[j][i])),R(D))),v=null,Q=null;
 for(let j=1;j<500&&v===null;j++){
  let dir=F0.q.slice(1).map((x,i)=>add(neg(x),R((rnd()%13)-6,1000+j)));if(cmp(dot(dir,F0.q.slice(1)),z)>=0)continue;
  let t=one;for(let f of F.slice(1)){let a=aff(f.q,p0),b=dot(f.q.slice(1),dir);ok(cmp(a,z)>0,"distinguished facet barycenter strictly inside other halfspaces");if(cmp(b,z)<0){let u=div(a,neg(b));if(cmp(u,t)<0)t=u;}}
  t=div(t,R(4));let o=plus(p0,scale(dir,t)),f0=aff(F0.q,o);if(cmp(f0,z)>=0||F.slice(1).some(f=>cmp(aff(f.q,o),z)<=0))continue;
  let PP=P.map(p=>plus(o,scale(minus(p,o),div(neg(f0),sub(aff(F0.q,p),f0))))),YY=PP.map(p=>p.slice(0,d));
  if([...choose(n,d+1)].some(ids=>rank(ids.map(i=>[one,...YY[i]]))<d+1))continue;
  v=o;Q=PP;projectedGP+=[...choose(n,d+1)].length;
 }
 ok(v&&Q,"generic actual Schlegel viewpoint and projected general position");Q.forEach(p=>ok(cmp(aff(F0.q,p),z)===0,"central projection onto actual distinguished facet plane"));
 for(let j=1;j<F.length;j++)for(let l=1;l<j;l++){
  let A=F[j],B=F[l],av=aff(A.q,v),bv=aff(B.q,v);ok(cmp(av,z)>0&&cmp(bv,z)>0,"viewpoint inside other actual facet sides");
  const diff=p=>sub(div(aff(A.q,p),av),div(aff(B.q,p),bv));
  for(let i of A.ids)ok(cmp(diff(Q[i]),z)===(B.ids.includes(i)?0:-1),"projected A simplex on exact one affine comparison side");
  for(let i of B.ids)ok(cmp(diff(Q[i]),z)===(A.ids.includes(i)?0:1),"projected B simplex on exact opposite side");
  projectedFacetPairs++;
 }
 facets+=F.length-1;schlegelBanks++;
}
// Shared 3D fine guard: a single projected point protects multiple independent coarse tetrahedra.
let E=[zero(3),unit(3,0),unit(3,1),scale(unit(3,0),R(2)),unit(3,2),plus(unit(3,0),unit(3,1)),scale(unit(3,1),R(2))],I=[...choose(E.length,4)].filter(ids=>rank(ids.map(i=>[one,...lift(E[i])]))===4),w=null;
for(let j=1;j<=10000;j++){let u=[R(j,1000000),R(j*j,1000000),R(1,1000000)];if(cmp(norm(u),R(1,10000))>=0)continue;let p=x=>minus(x,scale(u,norm(x)));if(I.every(ids=>rank(ids.map(i=>[one,...p(E[i])]))===4)){w=u;break;}}
ok(w,"actual generic kernel near vertical");const proj=p=>minus(p,scale(w,norm(p))),obj=p=>norm(p),CP=E.map(proj),bb=blocker(CP,false),D=1n<<60n;
let idx=0,C=E.map(p=>Array.from({length:2},(_,j)=>({id:idx++,p:p.map((x,i)=>add(x,R(BigInt((rnd()%21)-10+j*23),D)))}))),P=C.flat(),loGuard=new Set(),allGuard=new Set();
for(let X of bb.T)for(let Y of tuples(X.ids.map(i=>C[i]))){let a=bary(Y.map(x=>proj(x.p)),X.u);ok(a&&a.every(x=>cmp(x,z)>0),"shared assigned core remains strict across every actual cloud tuple");sharedCoreTuples++;}
for(let U of bb.U){let lo=null,hi=null;for(let ids of choose(P.length,4)){
 let S=ids.map(i=>P[i]),a=bary(S.map(x=>proj(x.p)),U.u);sharedSupports++;if(!a||a.some(x=>cmp(x,z)<0))continue;let f=sum(a.map((t,i)=>mul(t,obj(S[i].p)))),J=ids.filter((_,i)=>cmp(a[i],z)>0);
 if(lo===null||cmp(f,lo.f)<0)lo={f,J};if(hi===null||cmp(f,hi.f)>0)hi={f,J};
 }
 ok(lo&&hi,"global shared fiber endpoints exist");lo.J.forEach(i=>{loGuard.add(i);allGuard.add(i);});hi.J.forEach(i=>allGuard.add(i));sharedPoints++;
}
for(let j=0;j<30;j++){
 let c=j<15?Array.from({length:3},()=>R((rnd()%21)-10,10)):[R((rnd()%21)-10,10),R((rnd()%21)-10,10),R((j%2?-1:1)*1000000000)],vals=P.map(x=>distance(x.p,c)),levels=[...new Map(vals.map(x=>[x.join("/"),x])).values()].sort(cmp);
 let bounded=j<15;if(bounded)ok(cmp(sub(one,mul(R(2),dot(w,c))),z)>0,"bounded-center power along chosen kernel positive");
 for(let h of levels)for(let closed of [true,false]){
  if(cmp(h,z)<=0)continue;let H=P.filter((x,i)=>{actualPowers++;return closed?cmp(vals[i],h)<=0:cmp(vals[i],h)<0;}),J=[...new Set(H.map(x=>Math.floor(x.id/2)))];globalQueries++;
  if(J.length<4||rank(J.map(i=>[one,...lift(E[i])]))<4)continue;globalHigh++;ok(H.some(x=>allGuard.has(x.id)),"actual ball with rank4 parent support caught by shared endpoint guard");if(bounded){boundedHigh++;ok(H.some(x=>loGuard.has(x.id)),"bounded positive-coefficient ball caught by sole lower endpoint");}
 }
}
ok(balancedOdd&&degenerateSimplices&&globalHigh&&boundedHigh,"strict balanced, degenerate and shared physical tests included");
console.log(JSON.stringify({scope:"298 exact parity simplex blockers, Schlegel lower facets and shared actual lifted guards",simplexBanks,fullSimplices,degenerateSimplices,testPoints,balancedOdd,strictBaryChecks,schlegelBanks,facets,projectedFacetPairs,projectedGP,sharedPoints,sharedSupports,sharedCoreTuples,globalQueries,globalHigh,boundedHigh,actualPowers,assertions}));
