let assertions=0,parentBanks=0,tetrahedra=0,robustTetra=0,nonrobustTetra=0,projectionAltitudes=0,atlasPairs=0,balancedQuads=0,goodQuads=0,interiorMarginChecks=0,empiricalRobustSubsets=0,successfulPairs=0,sharedGuards=0,fineCoreChecks=0,lpSupports=0,ballQueries=0,actualAssignedHits=0,powers=0,circleControls=0,smallHeightControls=0,lineControls=0,negativeRadiusControls=0,spreadCarrierControls=0;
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
function det(A){let M=A.map(a=>a.slice()),n=M.length,q=one;for(let i=0;i<n;i++){let j=i;while(j<n&&!cmp(M[j][i],z))j++;if(j===n)return z;if(j!==i){[M[i],M[j]]=[M[j],M[i]];q=neg(q);}let a=M[i][i];q=mul(q,a);for(let j=i+1;j<n;j++){let b=div(M[j][i],a);M[j]=M[j].map((x,k)=>sub(x,mul(b,M[i][k])));}}return q;}

let seed=167371;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
const bin=(n,k)=>{if(k<0||k>n)return 0;let x=1;for(let j=1;j<=k;j++)x=x*(n-j+1)/j;return Math.round(x);};
const pop=x=>{let c=0;while(x){x&=x-1;c++;}return c;};
const mask=ids=>ids.reduce((x,i)=>x|1<<i,0),key=ids=>ids.join(",");
function normal(A){let m=A[0].length;return Array.from({length:m},(_,j)=>mul(R(j%2?-1:1),det(A.map(r=>r.filter((_,k)=>k!==j)))));}
function altitude(p,Q){let w=minus(p,Q[0]),A=Q.slice(1).map(q=>minus(q,Q[0])),gram=A.map(a=>A.map(b=>dot(a,b))),coeff=solve(gram,A.map(a=>dot(a,w)));ok(!!coeff,"independent opposite face in lift");return norm(minus(w,A.reduce((u,a,i)=>plus(u,scale(a,coeff[i])),zero(p.length))));}
function unitStereo(t){let x=norm(t),den=add(one,x);return [...t.map(a=>div(mul(R(2),a),den)),div(sub(x,one),den)];}
function toNorth(n,p){let a=minus(n,unit(n.length,n.length-1));if(cmp(norm(a),z)===0)return p;return minus(p,scale(a,div(mul(R(2),dot(a,p)),norm(a))));}
let tau=R(1,1n<<22n),alpha=R(1,100),beta=R(1,100),t=div(mul(alpha,tau),R(8)),margin=mul(t,beta),eps=div(mul(alpha,mul(beta,tau)),R(256));
function parentBank(P){
 let M=P.length,Q=P.map(lift),T=[];for(let ids of choose(M,4)){let S=ids.map(i=>Q[i]),alts=S.map((p,i)=>altitude(p,S.filter((_,j)=>i!==j))),rob=alts.every(a=>cmp(a,sq(tau))>=0),N=normal(S.slice(1).map(p=>minus(p,S[0])));T.push({ids,S,alts,rob,N,mask:mask(ids)});tetrahedra++;if(rob)robustTetra++;else nonrobustTetra++;}
 let Dir=[];for(let count=0,tries=0;count<4&&tries<200;tries++){let n=unitStereo(Array.from({length:3},()=>R((rnd()%37)-18,13))),Z=Q.map(q=>toNorth(n,q).slice(0,3));if([...choose(M,3)].some(ids=>rank(ids.map(i=>[one,...Z[i]]))<3))continue;
 if(T.some(X=>cmp(norm(X.N),z)>0&&rank(X.ids.map(i=>[one,...Z[i]]))<4))continue;
 count++;
 let K=0;for(let atry=0;K<5&&atry<200;atry++){
  let v=unitStereo(Array.from({length:2},()=>R((rnd()%37)-18,13))),LL=Z.map(p=>toNorth(v,p).slice(0,2));if([...choose(M,3)].some(ids=>rank(ids.map(i=>[one,...LL[i]]))<3))continue;K++;
  let items=new Map(),yes=[],totalConv=0;
  for(let X of T){let ids=X.ids,S=ids.map(i=>Z[i]),W=ids.map(i=>LL[i]),sg=W.map((_,i)=>cmp(det(W.filter((_,j)=>j!==i).map(p=>[one,...p])),z)*(i%2?-1:1)),bal=sg.filter(x=>x>0).length===2;if(bal){balancedQuads++;totalConv++;}
   if(!X.rob||cmp(sq(dot(n,X.N)),mul(sq(alpha),norm(X.N)))<0)continue;
   let A=S.map((p,i)=>{let a=altitude(p,S.filter((_,j)=>j!==i));ok(cmp(a,mul(sq(alpha),X.alts[i]))>=0&&cmp(a,sq(mul(alpha,tau)))>=0,"exact projected altitude contraction bound");projectionAltitudes++;return a;});
   let N=S.map((_,i)=>{let b=S.filter((_,j)=>j!==i);return normal(b.slice(1).map(p=>minus(p,b[0])));});
   if(N.some(a=>cmp(sq(dot(a,v)),mul(sq(beta),norm(a)))<0))continue;
   if(!bal)continue;
   let l=solve([Array(4).fill(one),...Array.from({length:3},(_,j)=>S.map(p=>p[j]))],[z,...v]),B=ids.filter((_,i)=>cmp(l[i],z)<0);
   ok(B.length===2,"actual balanced projected Radon negative pair");
   let u=plus(scale(plus(Z[B[0]],Z[B[1]]),R(1,2)),scale(v,t)),lambda=bary(S,u);ok(lambda&&lambda.every(a=>cmp(a,z)>0),"strict test point actual tetra");
   for(let i=0;i<4;i++){ok(cmp(mul(sq(lambda[i]),A[i]),sq(margin))>=0,"unit-normal interior margin exact");interiorMarginChecks++;}
   let k=key(B);items.set(k,u);yes.push({X,k,u});goodQuads++;
  }
  ok(totalConv*5>=bin(M,4),"actual generic planar atlas convex-quad fraction");Dir.push({n,v,Z,items,yes});atlasPairs++;
 }
 }
 ok(Dir.length>=10,"valid rational direction atlas controls");
 // Exact good-subset count for truly nonconcentrated condition on 2-flats through parent triples.
 for(let G=0;G<(1<<M);G++)if(pop(G)>=5){
  let n=pop(G),all=T.filter(X=>(X.mask&G)===X.mask),bad=all.filter(X=>!X.rob).length;
  if(bad*50>all.length)continue; // stronger empirical robust-altitude condition; no inference to arbitrary concentration.
  let best=0,nb=0;for(let j of Dir){let E=j.yes.filter(x=>(x.X.mask&G)===x.X.mask);if(E.length>best){best=E.length;nb=new Set(E.map(x=>x.k)).size;}}
  ok(best*20>=all.length,"finite tested atlas contains good balanced robust bank");ok(nb*240>=n*(n-1),"distinct pair density among robust choices");empiricalRobustSubsets++;successfulPairs+=nb;
 }
 parentBanks++;return {P,Q,T,Dir};
}
let P=Array.from({length:9},(_,i)=>[R(i+1,40),R((i+1)**2,400),R((i+1)**3,4000)]),A=parentBank(P);
P=Array.from({length:5},(_,i)=>{let q=R(i+1,6),den=add(one,sq(q));return [div(sub(one,sq(q)),den),div(mul(R(2),q),den),z];});for(let j=0;j<4;j++)P.push([R(j-2,10),R(j*j%5-2,10),R(j+1,10)]);parentBank(P);
// Scope one exact actual fine broad guard from the robust bank with most assigned pairs.
let B=A.Dir.reduce((a,b)=>a.items.size>=b.items.size?a:b),E=A.P.slice(0,7),M=E.length,L=p=>toNorth(B.n,lift(p)).slice(0,3),obj=p=>dot(B.n,lift(p)),Y=B.yes.filter(x=>x.X.ids.every(i=>i<M)),U=new Map(Y.map(x=>[x.k,x.u])),idx=0,C=E.map(p=>Array.from({length:2},(_,j)=>({id:idx++,p:p.map((x,i)=>add(x,mul(eps,R((rnd()%17)-8+j*19,40))))}))),Pfine=C.flat(),G=new Map();
for(let y of Y)for(let T of tuples(y.X.ids.map(i=>C[i]))){let a=bary(T.map(x=>L(x.p)),y.u);ok(a&&a.every(x=>cmp(x,z)>0),"linear cloud tolerance keeps every actual tuple core");fineCoreChecks++;}
for(let [k,u] of U){let lo=null,hi=null;for(let ids of choose(Pfine.length,4)){
 let S=ids.map(i=>Pfine[i]),a=bary(S.map(x=>L(x.p)),u);lpSupports++;if(!a||a.some(x=>cmp(x,z)<0))continue;
 let f=sum(a.map((x,i)=>mul(x,obj(S[i].p)))),J=ids.filter((_,i)=>cmp(a[i],z)>0);
 if(lo===null||cmp(f,lo.f)<0)lo={f,J};if(hi===null||cmp(f,hi.f)>0)hi={f,J};
 }
 ok(lo&&hi,"actual robust shared LP endpoints");G.set(k,new Set([...lo.J,...hi.J]));sharedGuards++;
}
for(let j=0;j<25;j++){
 let c=Array.from({length:3},()=>R((rnd()%31)-15,10)),vals=Pfine.map(x=>distance(x.p,c)),levels=[...new Map(vals.map(x=>[x.join("/"),x])).values()].sort(cmp);
 for(let rr of levels)for(let closed of [false,true]){
  let H=Pfine.filter((x,i)=>{powers++;return closed?cmp(vals[i],rr)<=0:cmp(vals[i],rr)<0;}),J=mask([...new Set(H.map(x=>Math.floor(x.id/2)))]),ids=new Set(H.map(x=>x.id));ballQueries++;
  let hits=new Set(Y.filter(x=>(x.X.mask&J)===x.X.mask).map(x=>x.k));for(let k of hits){ok([...G.get(k)].some(i=>ids.has(i)),"actual ball hits robust core item guard");actualAssignedHits++;}
 }
}
// Exact circle and line approximation controls, independent of the guard replay.
function radialClose(r2,R2,delta2){let q=sub(add(r2,R2),delta2);return cmp(q,z)<=0||cmp(sq(q),mul(R(4),mul(r2,R2)))<=0;}
let tt=R(1,1000000);
for(let s of [R(1,100000),R(1,1000),R(1,20),R(1,2)]){
 let b=div(mul(R(2),s),add(one,sq(s))),a=div(sub(one,sq(s)),add(one,sq(s))),o=div(neg(a),mul(R(2),b)),R0=neg(o),large=cmp(b,R(1,8))>=0;
 let P=[];for(let j=-3;j<=3;j++){let l=div(R(j,30),add(one,R0)),den=add(one,sq(l)),x=add(o,mul(R0,div(sub(one,sq(l)),den))),y=mul(R0,div(mul(R(2),l),den)),p=[add(x,mul(tt,R(j,100))),y,mul(tt,R(1,100))];P.push(p);
  let f=add(mul(a,p[0]),mul(b,norm(p)));ok(cmp(add(sq(p[2]),sq(f)),sq(tt))<=0,"parent lift in exact tau neighborhood of affine 2-flat");
  let yy=[p[0],p[1]],r2=norm(minus(yy,[o,z])),R2=sq(R0),bound=large?mul(R(32),tt):sq(mul(R(16),tt));
  ok(radialClose(r2,R2,bound),"uniform actual circle distance (stronger small height coefficient case)");circleControls++;if(!large)smallHeightControls++;
 }
 let DD=z;for(let i=0;i<P.length;i++)for(let j=0;j<i;j++)if(cmp(distance(P[i],P[j]),DD)>0)DD=distance(P[i],P[j]);
 if(cmp(DD,mul(R(1024),tt))>=0){for(let p of P){let r2=norm(minus(p.slice(0,2),[o,z]));ok(radialClose(r2,sq(R0),div(mul(R(32768),sq(tt)),DD)),"spread parent carrier refined O(tau/D) radial distance");spreadCarrierControls++;}}
}
for(let j=0;j<10;j++){let p=[mul(tt,R(j-5,100)),R(j-5,10),mul(tt,R(1,100))];ok(cmp(add(sq(p[0]),sq(p[2])),sq(tt))<=0,"two-plane exact line distance");lineControls++;
 let q=[R(j-5,10000),z,mul(tt,R(1,100))],c=neg(div(tt,R(4))),f=sub(norm(q),c);ok(cmp(add(sq(q[2]),sq(f)),sq(tt))<=0&&cmp(norm(q.slice(0,2)),mul(R(32),tt))<=0,"negative-radius-squared plane-height case concentrated near point/line");negativeRadiusControls++;}
ok(goodQuads>0&&fineCoreChecks>0&&actualAssignedHits>0&&smallHeightControls>0&&nonrobustTetra>0,"nonvacuous robust physical and degeneration mechanisms");
console.log(JSON.stringify({scope:"301 exact robust projected altitudes and unit-margin pair guards with near-circle reconstruction",parentBanks,tetrahedra,robustTetra,nonrobustTetra,projectionAltitudes,atlasPairs,balancedQuads,goodQuads,interiorMarginChecks,empiricalRobustSubsets,successfulPairs,sharedGuards,fineCoreChecks,lpSupports,ballQueries,actualAssignedHits,powers,circleControls,smallHeightControls,lineControls,negativeRadiusControls,spreadCarrierControls,assertions}));
