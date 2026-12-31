"use strict";
const assert=(x,m="assertion")=>{if(!x)throw Error(m)};
const abs=a=>a<0n?-a:a;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function Q(n,d=1n){n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),neg=a=>Q(-a[0],a[1]),aq=a=>Q(abs(a[0]),a[1]),cmp=(a,b)=>{let v=a[0]*b[1]-b[0]*a[1];return v<0n?-1:v>0n?1:0},str=a=>a[0]+"/"+a[1],sum=a=>a.reduce(add,Q(0)),dot=(a,b)=>sum(a.map((v,i)=>mul(v,b[i]))),eq=(a,b)=>cmp(a,b)===0,min=(a,b)=>cmp(a,b)<=0?a:b,max=(a,b)=>cmp(a,b)>=0?a:b;
function solve(A,b){let n=A.length,M=A.map((r,i)=>[...r,b[i]]);for(let k=0;k<n;k++){let z=M.findIndex((r,i)=>i>=k&&r[k][0]!==0n);assert(z!==-1,"singular");[M[z],M[k]]=[M[k],M[z]];let p=M[k][k];for(let j=k;j<=n;j++)M[k][j]=div(M[k][j],p);for(let i=0;i<n;i++)if(i!==k){let v=M[i][k];for(let j=k;j<=n;j++)M[i][j]=sub(M[i][j],mul(v,M[k][j]))}}return M.map(r=>r[n])}
function outer(a,b){return a.flatMap(x=>b.map(y=>mul(x,y)))}
function vadd(a,b){return a.map((x,i)=>add(x,b[i]))}
function vsub(a,b){return a.map((x,i)=>sub(x,b[i]))}
function smul(a,b){return a.map(x=>mul(x,b))}
function chordGap(a,b,c){return sub(add(a.Z,mul(div(sub(b.T,a.T),sub(c.T,a.T)),sub(c.Z,a.Z))),b.Z)}
function checkTriples(P,lo,hi){let count=0;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++){let g=chordGap(P[i],P[j],P[k]),ref=mul(sub(P[j].T,P[i].T),sub(P[k].T,P[j].T));assert(cmp(g,mul(lo,ref))>=0&&cmp(g,mul(hi,ref))<=0);count++}return count}
function interp(a,b,lambda,key){return add(mul(sub(Q(1),lambda),a[key]),mul(lambda,b[key]))}
let seed=549123;function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let out={abstract:{banks:0,triples:0,queries:0,scoreChecks:0,pairTraces:0,crossings:0,sameSign:0,Bzero:0,bigCurvatureQueries:0,sameColorControl:0},physical:[]};
function query(P,coeff,b,stat){let scores=P.map(p=>sub(dot(coeff,[p.T,p.Q,p.Z,p.H]),b));if(scores.some(x=>x[0]===0n))return null;let hit=scores.map((x,i)=>x[0]>0n?i:-1).filter(i=>i>=0);
stat.queries++;stat.scoreChecks+=P.length;if(aq(coeff[2])[0]>=(1n<<20n)*aq(coeff[2])[1])stat.bigCurvatureQueries++;
if(hit.length!==2)return null;return {edge:hit,coeff,b,margin:scores.map(aq).reduce(min)}}
function topPair(P,coef,stat){let v=P.map(p=>dot(coef,[p.T,p.Q,p.Z,p.H])).sort((a,b)=>-cmp(a,b));if(eq(v[1],v[2]))return null;return query(P,coef,mul(Q(1,2),add(v[1],v[2])),stat)}
function crossingChecks(P,edges,lo,hi,stat){let E=[...edges.values()];for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){
let a=E[i],b=E[j],[i0,i1]=a.edge,[j0,j1]=b.edge;if(j0<i0){[a,b]=[b,a];[[i0,i1],[j0,j1]]=[a.edge,b.edge]}
if(!(i0<j0&&j0<i1&&i1<j1))continue;
let p=P[i0],q=P[j0],r=P[i1],s=P[j1],x=sub(q.T,p.T),y=sub(r.T,q.T),z=sub(s.T,r.T),gj=chordGap(p,q,r),gk=chordGap(q,r,s),theta=div(gj,add(gj,gk)),t=add(q.T,mul(y,theta)),la=div(sub(t,p.T),sub(r.T,p.T)),mu=div(sub(t,q.T),sub(s.T,q.T));
assert(cmp(la,Q(0))>0&&cmp(la,Q(1))<0&&cmp(mu,Q(0))>0&&cmp(mu,Q(1))<0);
assert(eq(interp(p,r,la,"T"),interp(q,s,mu,"T"))&&eq(interp(p,r,la,"Z"),interp(q,s,mu,"Z")));
let diff=sub(la,mu);assert(cmp(diff,Q(0))>0);let bnd=mul(div(mul(Q(2),hi),lo),div(min(x,z),y));assert(cmp(diff,bnd)<=0);
let dq=sub(interp(p,r,la,"Q"),interp(q,s,mu,"Q")),dh=sub(interp(p,r,la,"H"),interp(q,s,mu,"H"));
assert(cmp(add(mul(a.coeff[1],dq),mul(a.coeff[3],dh)),mul(Q(2),a.margin))>=0);
assert(cmp(add(mul(b.coeff[1],dq),mul(b.coeff[3],dh)),mul(Q(-2),b.margin))<=0);
stat.crossings++;
if((a.coeff[1][0]>=0n)===(b.coeff[1][0]>=0n)){assert(cmp(aq(dh),mul(Q(2),min(a.margin,b.margin)))>=0);stat.sameSign++;if(a.coeff[1][0]===0n||b.coeff[1][0]===0n)stat.Bzero++}
}}
for(let bank=0;bank<9;bank++){let P=[],T=[];for(let i=0;i<28;i++)T.push(Q(i-14,32));if(bank>=5){T=[Q(-1,4)];for(let i=1;i<28;i++)T.push(add(T.at(-1),Q(1,1n<<BigInt(7+rng(30)))))}
for(let i=0;i<T.length;i++){let t=T[i],z;
if(bank<5)z=add(sq(t),mul(Q(1,4),sq(sq(t))));
else{let gap=i===0?sub(T[1],t):i===T.length-1?sub(t,T[i-1]):min(sub(t,T[i-1]),sub(T[i+1],t));z=add(sq(t),mul(sq(gap),Q(rng(201)-100,100000)))}
P.push({T:t,Z:z,Q:Q(rng(401)-200,79),H:Q(rng(401)-200,113)})}
let lo=Q(9,10),hi=Q(2);out.abstract.triples+=checkTriples(P,lo,hi);out.abstract.banks++;
let E=new Map();for(let u=0;u<1800;u++){let coef=[Q(rng(801)-400,29),Q(u%5===0?0:rng(801)-400,31),u%9===0?Q((rng(2)?1n:-1n)*(1n<<BigInt(25+rng(35)))):Q(rng(801)-400,31),Q(rng(201)-100,100)];let a=topPair(P,coef,out.abstract);if(a)E.set(a.edge.join(","),a)}
out.abstract.pairTraces+=E.size;crossingChecks(P,E,lo,hi,out.abstract)}
// Same endpoint-color, same-sign actual crossing with only H distinguishing the convex mixtures.
{
let P=[0,1,2,3].map((i)=>({T:Q(i),Z:add(Q(i*i),Q(i*i*i,20)),Q:Q(0),H:Q(i>=2?100:0)})),rhs=[Q(1),Q(-1),Q(1),Q(-1)],v=solve(P.map(p=>[p.T,p.Z,p.H,Q(1)]),rhs);
assert(cmp(aq(v[2]),Q(1))<=0);let c=[v[0],Q(0),v[1],v[2]],a=query(P,c,neg(v[3]),out.abstract),b=query(P,c.map(neg),v[3],out.abstract);assert(a&&b&&a.edge.join(",")==="0,2"&&b.edge.join(",")==="1,3");let E=new Map([["a",a],["b",b]]);out.abstract.triples+=checkTriples(P,Q(1),Q(2));crossingChecks(P,E,Q(1),Q(2),out.abstract);out.abstract.sameColorControl++;
}
for(let l of [5,12,24,45]){let t=Q(1,1n<<BigInt(l)),den=add(Q(1),sq(t)),r=div(mul(Q(2),t),den),d=div(sub(Q(1),sq(t)),den);assert(eq(add(sq(r),sq(d)),Q(1)));
let E1=[Q(0),Q(1),Q(0),Q(0),Q(0)],E2=[Q(0),Q(0),Q(1),Q(0),Q(0)],E3=[Q(0),Q(0),Q(0),Q(1),Q(0)],eh=[Q(0),Q(0),Q(0),d,r],n=[Q(0),Q(0),Q(0),Q(1)],
J0=[Q(1),Q(0),Q(0),r,d],J3=[Q(1),Q(0),Q(0),neg(r),d],J1=smul(E1,mul(Q(2),r)),J2=smul(E2,mul(Q(2),r));
let Wbasis=[outer(J0,J0),vadd(outer(J0,J1),outer(J1,J0)),vadd(outer(J0,J2),outer(J2,J0)),vadd(vadd(outer(J0,J3),outer(J3,J0)),outer(J1,J1))];
for(let M of Wbasis){assert(eq(M[4],mul(d,M[0])));assert(eq(sum([M[6],M[12],M[18],M[24]]),M[0]))}
// Verify explicit full-firstjet rescaling against true current J0.
let R3=smul(vsub(Wbasis[3],smul(Wbasis[0],Q(2))),div(Q(-1),mul(Q(2),r)));
assert(R3.every((v,i)=>eq(v,sub(vadd(outer(J0,E3),outer(E3,J0))[i],mul(mul(Q(2),r),outer(E1,E1)[i])))));
let G=Wbasis.map(a=>Wbasis.map(b=>dot(a,b))),P=[],h=Q(1,1n<<BigInt(16));
for(let i=0;i<19;i++){
let u=mul(Q(i-9),h),v=mul(Q((i%5)-2),sq(h)),w=mul(Q((i%3)-1),mul(h,sq(h))),L=add(sq(u),sq(v)),dbar=sum([Q(1),L,mul(mul(Q(2),d),w),sq(w)]),N=vadd(vadd(vadd(J0,smul(J1,u)),smul(J2,v)),vadd(smul(J3,sum([L,mul(mul(Q(2),d),w),sq(w)])),smul(eh,mul(mul(Q(2),r),w)))),X=smul(N,div(Q(1),dbar));assert(eq(X[0],Q(1))&&eq(dot(X.slice(1),X.slice(1)),Q(1)));
let Vx=outer(X,X),q=Wbasis.map(b=>dot(b,Vx)),c=solve(G,q),delta2=sub(dot(Vx,Vx),dot(q,c));assert(cmp(delta2,Q(0))>=0);assert(eq(sub(X[4],d),div(mul(mul(Q(2),sq(r)),w),dbar)));
let D1=add(Q(1),mul(d,w)),U=div(u,D1),V=div(v,D1),Z=div(sum([L,mul(d,w),sq(w)]),D1),Wh=div(w,D1);assert(cmp(D1,Q(0))>0);assert(eq(sub(sub(Z,sq(U)),sq(V)),add(mul(mul(d,add(Q(1),Z)),Wh),mul(sq(r),sq(Wh)))));
assert(cmp(mul(sq(sq(r)),sq(Wh)),mul(Q(16),delta2))<=0);
P.push({T:U,Q:V,Z,H:Wh,u,v,w,dbar,D1,X,delta2})}
P.sort((a,b)=>cmp(a.T,b.T));for(let i=0;i<P.length;i++)for(let j=0;j<i;j++){let e1=aq(sub(P[i].Z,sq(P[i].T))),e2=aq(sub(P[j].Z,sq(P[j].T)));assert(cmp(add(e1,e2),mul(Q(1,100),sq(sub(P[i].T,P[j].T))))<=0)}
let stat={r:str(r),points:P.length,trueGramResiduals:P.length,spacingPairs:P.length*(P.length-1)/2,triples:checkTriples(P,Q(9,10),Q(11,10)),queries:0,actualSignChecks:0,coefficientIdentities:0,largeTransverseQueries:0,largeUnnormalizedCurvature:0,marginResidualChecks:0};
let normals=[[Q(0),Q(0),Q(1),Q(0)],[Q(0),Q(0),Q(0),Q(1)],[Q(1),Q(0),Q(0),Q(0)],[Q(1,4),Q(1,4),Q(1,2),Q(1,4)],[Q(-1,4),Q(0),Q(-1,2),Q(1,4)]];
for(let j=0;j<10;j++)normals.push(Array.from({length:4},()=>Q(rng(9)-4,10)));
for(let nv of normals){assert(cmp(dot(nv,nv),Q(1))<=0);let vals=P.map(p=>dot(nv,p.X.slice(1))).sort(cmp).filter((x,i,L)=>!i||!eq(x,L[i-1]));for(let j=1;j<vals.length;j++){let k=mul(Q(1,2),add(vals[j-1],vals[j])),K=sub(add(mul(d,nv[3]),mul(r,nv[2])),k),C=sub(sub(mul(d,nv[3]),mul(r,nv[2])),k),A=mul(mul(Q(2),r),nv[0]),B=mul(mul(Q(2),r),nv[1]),D=mul(Q(2),sub(nv[3],mul(d,k)));assert(eq(D,add(mul(d,add(C,K)),mul(mul(Q(2),sq(r)),nv[3]))));
let margin=null;for(let p of P){let raw=sub(dot(nv,p.X.slice(1)),k);assert(raw[0]!==0n);let score=sum([K,mul(A,p.T),mul(B,p.Q),mul(C,p.Z),mul(mul(mul(Q(2),sq(r)),nv[3]),p.H)]);assert(eq(score,mul(div(p.dbar,p.D1),raw)));assert(score[0]*raw[0]>0n);stat.actualSignChecks++;let scaled=div(score,sq(r));assert(eq(scaled,mul(div(p.dbar,mul(p.D1,sq(r))),raw)));margin=margin===null?aq(raw):min(margin,aq(raw))}
stat.queries++;stat.coefficientIdentities++;if(cmp(sum(nv.slice(0,3).map(sq)),mul(Q(16),sq(r)))>0)stat.largeTransverseQueries++;if(cmp(aq(div(C,sq(r))),Q(16))>0)stat.largeUnnormalizedCurvature++;
if(P.every(p=>cmp(p.delta2,mul(Q(100),sq(margin)))<=0))stat.marginResidualChecks++;
}}
// Actual nonconvex close-key control: height displacement comparable to key gap squared.
let bad=[];
for(let i of [-1,0,1]){let u=mul(Q(i),h),w=i===0?mul(Q(4),sq(h)):Q(0),L=sq(u),bar=sum([Q(1),L,mul(mul(Q(2),d),w),sq(w)]),N=vadd(vadd(J0,smul(J1,u)),vadd(smul(J3,sum([L,mul(mul(Q(2),d),w),sq(w)])),smul(eh,mul(mul(Q(2),r),w)))),X=smul(N,div(Q(1),bar)),VX=outer(X,X),q=Wbasis.map(b=>dot(b,VX)),coeff=solve(G,q),delta2=sub(dot(VX,VX),dot(q,coeff)),D1=add(Q(1),mul(d,w));assert(eq(dot(X.slice(1),X.slice(1)),Q(1)));assert(cmp(delta2,mul(Q(10000),mul(sq(sq(r)),sq(sq(h)))))<=0);bad.push({T:div(u,D1),Z:div(sum([L,mul(d,w),sq(w)]),D1)})}let badGap=chordGap(...bad);assert(cmp(badGap,Q(0))<0);stat.nonconvexControl={strictNegativeChordGap:str(badGap),trueGramResiduals:3};
out.physical.push(stat)
}
let result=JSON.stringify(out,null,2);if(typeof console!=="undefined")console.log(result);return result;