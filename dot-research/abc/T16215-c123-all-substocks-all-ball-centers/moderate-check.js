"use strict";
let assertions=0;
function ok(x){assertions++;if(!x)throw Error("assert "+assertions)}
function Q(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let c=a<0n?-a:a,d=b;while(d){let e=c%d;c=d;d=e}if(!c)throw Error("bad rational");return [a/c,b/c]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),sgn=a=>a[0]<0n?-1:a[0]>0n?1:0,abs=a=>a[0]<0n?neg(a):a,le=(a,b)=>sgn(sub(a,b))<=0;
const dot=(a,b)=>a.map((x,i)=>mul(x,b[i])).reduce(add,Q(0)),norm2=p=>dot(p,p),phi=p=>[Q(1),...p,norm2(p)],pint=(...a)=>a.map(x=>Q(x));
let rowSeparationChecks=0;
const vsub=(a,b)=>a.map((x,i)=>sub(x,b[i]));
const pow=(a,n)=>a**BigInt(n);
function isqrt(n,d){let lo=0n,hi=1n<<BigInt(Math.ceil(n.toString(2).length/2)+1);while(hi-lo>1n){let m=(hi+lo)/2n;if(m*m*d<=n)lo=m;else hi=m}return lo}
function build(k,K,sigma,original=false){let N=1<<k,D=K*pow(8n,k),B=4096n*D*D,Bk=pow(B,k),L=1n<<BigInt((128n*D*D).toString(2).length);
 let addr=Array.from({length:N},(_,s)=>{let z=0n;for(let j=k-1;j>=0;j--)z=z*B+BigInt((s>>j)&1);return mul(Q(16n*z,Bk),sigma)});
 let U=Array.from({length:k},(_,j)=>K*pow(8n,j+1)),H=U.reduce((s,u)=>s*(u*u+1n),1n),v=Array.from({length:N},(_,t)=>{let x=1n,y=0n;for(let j=0;j<k;j++){let u=U[j],a=u*u+1n,b=0n;if(t>>(k-1-j)&1){a=u*u-1n;b=2n*u}let z=x*a-y*b,w=x*b+y*a;x=z;y=w}return [Q(x,H),Q(y,H)]});
 let layers=[],all=[];for(let i=0;i<=k;i++){let theta=mul(sigma,Q(pow(B,i),Bk)),rho=mul(mul(theta,theta),Q(1,2)),h=Q(1,K*pow(8n,i)),m=sub(Q(1),mul(mul(h,h),Q(1,4))),rad=sub(mul(m,m),mul(mul(theta,theta),Q(1,4))),mp=original?m:Q(isqrt(rad[0]*L*L,rad[1]),L),V=[];for(let w=0;w<N;w+=1<<(k-i+1))V.push(w);let rows=[];
 for(let u=0;u<N;u+=1<<(i+1)){let x=add(addr[u],mul(theta,mp)),row={i,u,x,theta,h,mp,V,points:V.map(w=>[x,...v[w].map(z=>mul(rho,z))])};rows.push(row);all.push(row)} layers.push({theta,h,mp,V,rows})}

 return {k,N,B,D,sigma,addr,v,layers,all}
}

const eq=(a,b)=>sgn(sub(a,b))===0,key=(r,w)=>r.i+":"+r.u+":"+w;
let stocks=0,queries=0,signs=0,transitionRows=0,earlyLateRows=0,lateCandidateRows=0,nonZeroOffsetRows=0,highDigitOffsetRows=0,negativeDigitRows=0,nonZeroOffsetHits=0,capMismatches=0,proxyIdentities=0,subsets=0,validPatterns=0,largeLQueries=0,maxOffsetBits=0;
let seed=987123;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function getType(s,u,i,J){let d=[];for(let q=0;q<J;q++)d.push(((s>>(i+q))&1)-((u>>(i+q))&1));ok(d[0]>=0);return d}
function typeKey(d){return d.join(",")}
function allTypes(J){let A=[[]];for(let q=0;q<J;q++)A=A.flatMap(x=>(q===0?[0,1]:[-1,0,1]).map(v=>[...x,v]));return A}
function Tvalue(d,B){return 16n*d.reduce((z,v,q)=>z+BigInt(v)*B**BigInt(q),0n)}
function proxyRows(S,d,imin,s){let J=d.length,L=(s>>imin)<<imin,R=L+(1<<imin),out=[];for(let i=1;i<=S.k-J;i++)for(let r of S.layers[i].rows){let valid=d.every((v,q)=>{let b=((r.u>>(i+q))&1)+v;return b>=0&&b<=1});if(!valid)continue;
 let Lb=r.u+d.reduce((a,v,q)=>a+v*(1<<(i+q)),0),Rb=Lb+(1<<i);ok(0<=Lb&&Rb<=S.N&&((Lb>>(i+J))===(r.u>>(i+J))));if(Lb<=L&&Rb>=R)out.push(r)}return out}
function verify(S,L,lambda,a,dir,Delta,W,closed=false){let J=Math.ceil(L/2)+1,types=allTypes(J),r2=add(mul(lambda,lambda),Delta);if(sgn(r2)<=0)return;ok(le(lambda,Q(S.B**BigInt(L))));queries++;if(L>=3)largeLQueries++;
 let b=dir.map(z=>mul(z,lambda)),C=[a,...b],hits=new Map(),Hset=new Set(),lit=new Set(),fineSet=new Set(),proxy=new Set(),errors=0;
 for(let r of S.all){let A=[],th2=mul(r.theta,r.theta),th4=mul(th2,th2),h=sub(Delta,mul(sub(r.x,a),sub(r.x,a)));for(let j=0;j<r.V.length;j++){let w=r.V[j],Bw=dot(b,S.v[w]),P=add(sub(h,mul(th4,Q(1,4))),mul(th2,Bw)),p=sub(r2,norm2(vsub(r.points[j],C)));ok(eq(P,p));signs++;if(closed?sgn(p)>=0:sgn(p)>0){A.push(w);Hset.add(key(r,w))}}hits.set(r,A)}
 function literal(r){for(let w of hits.get(r))lit.add(key(r,w))}
 let M=le(lambda,Q(1))?Q(1):lambda,fine=-1,late=0;
 if(sgn(Delta)>0){ok(W&&eq(mul(W,W),Delta));for(let i=0;i<S.k;i++)if(le(mul(mul(Q(64),M),S.layers[i].theta),W))fine=i;
 let ex=0;for(let r of S.all)if(r.i<=fine){let beta=div(mul(mul(Q(8),M),mul(r.theta,r.theta)),W),d=abs(sub(r.x,a));if(le(abs(sub(d,W)),beta)){ex++;literal(r);continue}if(le(d,W)){ok(hits.get(r).length===r.V.length);for(let w of r.V)fineSet.add(key(r,w))}else ok(!hits.get(r).length)}
 ok(ex<=2);late=Math.min(S.k,fine+L+2);for(let i=fine+1;i<late;i++){let A=S.layers[i].rows.filter(r=>hits.get(r).length);ok(A.length<=2**(L+1));transitionRows+=A.length;for(let r of A)literal(r)}
 }
 for(let i=S.k-J+1;i<=S.k;i++)if(i>=0)for(let r of S.layers[i].rows)literal(r);
 let j=-1;for(let i=late;i<S.k;i++){let A=S.layers[i].rows.filter(r=>hits.get(r).length);ok(A.length<=2**J);if(j<0&&A.length)j=i}
 if(j>=0){for(let i=j;i<Math.min(S.k,j+L+2);i++)for(let r of S.layers[i].rows)if(hits.get(r).length){earlyLateRows++;literal(r)}
 let imin=j+L+2;if(imin<=S.k-J){let s=0;for(let q=1;q<S.N;q++)if(!le(abs(sub(a,S.addr[s])),abs(sub(a,S.addr[q]))))s=q;
 let expect=new Map();for(let i=imin;i<=S.k-J;i++){let u0=(s>>(i+J))<<(i+J),cand=S.layers[i].rows.filter(r=>u0<=r.u&&r.u<u0+(1<<(i+J)));for(let r of S.layers[i].rows)if(hits.get(r).length)ok(cand.includes(r));
 for(let r of cand){let d=getType(s,r.u,i,J),T=Tvalue(d,S.B),x=div(sub(a,S.addr[r.u]),r.theta),e=sub(x,Q(T)),h2=mul(r.h,r.h),di=div(Delta,mul(r.theta,r.theta));
 ok(le(abs(e),div(h2,Q(200)))&&le(abs(di),div(h2,Q(4096))));
 let c=(1n-T)**2n,E=add(add(di,sub(Q(1),add(mul(r.mp,r.mp),mul(Q(1,4),mul(r.theta,r.theta))))),add(mul(Q(2n*T),sub(r.mp,Q(1))),sub(mul(mul(Q(2),sub(r.mp,Q(T))),e),mul(e,e))));
 ok(le(abs(E),mul(Q(2n*(1n+(T<0n?-T:T))),h2)));lateCandidateRows++;if(T!==0n){nonZeroOffsetRows++;if(hits.get(r).length)nonZeroOffsetHits++;}if(d.slice(1).some(v=>v!==0))highDigitOffsetRows++;if(d.some(v=>v<0))negativeDigitRows++;maxOffsetBits=Math.max(maxOffsetBits,(T<0n?-T:T).toString(2).length);
 let id=typeKey(d);if(!expect.has(id))expect.set(id,new Set());let eSet=expect.get(id),n=0;for(let w of r.V){let Bw=dot(b,S.v[w]),F=add(sub(Bw,Q(c)),E),F0=sub(add(di,Bw),add(mul(sub(r.mp,x),sub(r.mp,x)),mul(Q(1,4),mul(r.theta,r.theta))));ok(eq(F,F0));let H=hits.get(r).includes(w),P=sgn(sub(Bw,Q(c)))>0;ok(!H||sgn(Bw)>0);if(P)eSet.add(key(r,w));if(H!==P){ok(le(abs(sub(Bw,Q(c))),mul(Q(2n*(1n+(T<0n?-T:T))),h2)));n++;capMismatches++}}ok(n<=100);errors+=n;}
 }
 for(let d of types){let e=expect.get(typeKey(d))||new Set(),c=(1n-Tvalue(d,S.B))**2n,box=new Set();for(let r of proxyRows(S,d,imin,s))for(let w of r.V)if(sgn(sub(dot(b,S.v[w]),Q(c)))>0)box.add(key(r,w));ok(e.size===box.size);for(let id of box){ok(e.has(id));proxy.add(id)}proxyIdentities++}
 }}
 let comb=new Set([...lit,...fineSet,...proxy]),diff=[...comb].filter(k=>!Hset.has(k)).length+[...Hset].filter(k=>!comb.has(k)).length;ok(diff<=errors);
 for(let i=0;i<4;i++){let survivor=new Set();for(let r of S.all)for(let w of r.V)if(rnd(10)<i*2+2)survivor.add(key(r,w));let d=[...comb].filter(k=>survivor.has(k)&&!Hset.has(k)).length+[...Hset].filter(k=>survivor.has(k)&&!comb.has(k)).length;ok(d<=errors);subsets++}
}
for(let [k,K,sigma,orig] of [[7,1n,Q(1,4),false],[8,2n,Q(1,8),false],[9,1n,Q(1,4),false]]){
 let S=build(k,K,sigma,orig);stocks++;
 for(let L of [1,2,3,4]){let J=Math.ceil(L/2)+1,types=allTypes(J);for(let i=1;i<=k-J;i++)for(let r of S.layers[i].rows){let n=types.filter(d=>d.every((v,q)=>{let b=((r.u>>(i+q))&1)+v;return b>=0&&b<=1})).length;ok(n===2**J);validPatterns+=n}
 let lam=Q(S.B**BigInt(L));
 for(let s of [0,S.N-1,Math.floor(S.N/3),Math.floor(2*S.N/3)])verify(S,L,lam,S.addr[s],[Q(1),Q(0)],Q(0),null);
 if(L>=3){let c=(1n-16n*S.B)**2n,l=div(Q(c),S.v[S.N>>1][0]);ok(le(l,lam));for(let s of [S.N-1,Math.floor(S.N/3)])verify(S,L,l,S.addr[s],[Q(1),Q(0)],Q(0),null,true);
 let cap=Q((1n+16n*S.B)**2n);ok(le(cap,lam));verify(S,L,cap,S.addr[0],[Q(1),Q(0)],Q(0),null);verify(S,L,cap,S.addr[0],[Q(1),Q(0)],Q(0),null,true);
 }
 let r=S.layers[1].rows[0],W=mul(r.theta,Q(128));verify(S,L,lam,r.x,[Q(-1),Q(0)],mul(W,W),W);
 }
}
console.log(JSON.stringify({assertions,stocks,queries,signs,transitionRows,earlyLateRows,lateCandidateRows,nonZeroOffsetRows,highDigitOffsetRows,negativeDigitRows,nonZeroOffsetHits,capMismatches,proxyIdentities,subsets,validPatterns,largeLQueries,maxOffsetBits},null,2));
