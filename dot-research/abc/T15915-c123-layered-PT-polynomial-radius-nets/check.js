"use strict";
let assertions=0,banks=0,homogeneousCorrections=0,affineCorrections=0,rowChecks=0,actualSupportSigns=0,planeBranches=0,emptySphereBranches=0,relativeGapChecks=0,noncosphericalBranches=0,thickNegativeControls=0;
function ok(x){assertions++;if(!x)throw Error("assert "+assertions)}
function Q(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let c=a<0n?-a:a,d=b;while(d){let e=c%d;c=d;d=e}if(!c)throw Error("bad rational");return [a/c,b/c]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),sgn=a=>a[0]<0n?-1:a[0]>0n?1:0,abs=a=>a[0]<0n?neg(a):a,le=(a,b)=>sgn(sub(a,b))<=0;
const dot=(a,b)=>a.map((x,i)=>mul(x,b[i])).reduce(add,Q(0)),norm2=p=>dot(p,p),phi=p=>[Q(1),...p,norm2(p)],pint=(...a)=>a.map(x=>Q(x));
function bit(P){let b=1;for(let p of P)for(let q of p)while((q[0]<0n?-q[0]:q[0])>(1n<<BigInt(b))||q[1]>(1n<<BigInt(b)))b++;return b}
// Independent original rows, greedily obtain pivot coordinates by exact elimination.
function pivots(rows){let A=rows.map((v,i)=>({a:v.slice(),i})),r=0,C=[],R=[];for(let j=0;j<rows[0].length;j++){let t=A.findIndex((v,i)=>i>=r&&sgn(v.a[j]));if(t<0)continue;[A[t],A[r]]=[A[r],A[t]];let z=A[r].a[j];for(let k=j;k<A[r].a.length;k++)A[r].a[k]=div(A[r].a[k],z);for(let i=r+1;i<A.length;i++){let c=A[i].a[j];if(sgn(c))for(let k=j;k<A[i].a.length;k++)A[i].a[k]=sub(A[i].a[k],mul(c,A[r].a[k]))}C.push(j);R.push(A[r].i);r++;if(r===A.length)break}return {R,C}}
function solve(A,b){let n=A.length,M=A.map((row,i)=>row.concat([b[i]]));for(let j=0;j<n;j++){let r=M.findIndex((v,i)=>i>=j&&sgn(v[j]));ok(r>=0);[M[r],M[j]]=[M[j],M[r]];let z=M[j][j];for(let k=j;k<=n;k++)M[j][k]=div(M[j][k],z);for(let i=0;i<n;i++)if(i!==j){let c=M[i][j];for(let k=j;k<=n;k++)M[i][k]=sub(M[i][k],mul(c,M[j][k]))}}return M.map(row=>row[n])}
function correct(P,E,z,affOnly){let A=E.map(i=>phi(P[i]).slice(0,affOnly?4:5)),{R,C}=pivots(A),K=R.map(i=>C.map(j=>A[i][j])),b=R.map(i=>neg(dot(phi(P[E[i]]),z))),w=solve(K,b),zz=z.slice();C.forEach((j,k)=>zz[j]=add(zz[j],w[k]));return zz}
function checkBank(P,E,z,cospherical){
 banks++;let B=bit(P),S=new Set(E),d=Q(0),g=null;
 for(let i=0;i<P.length;i++){let u=dot(phi(P[i]),z);if(S.has(i)){ok(sgn(u)<=0);if(le(d,abs(u)))d=abs(u)}else{ok(sgn(u)>0);if(!g||le(u,g))g=u}}
 ok(le(mul(d,Q(1n<<BigInt(63*B))),g));relativeGapChecks++;
 let v=correct(P,E,z,false);homogeneousCorrections++;
 for(let i=0;i<P.length;i++){let a=dot(phi(P[i]),z),b=dot(phi(P[i]),v);ok(S.has(i)?sgn(b)===0:sgn(b)>0);actualSupportSigns++;ok(le(abs(sub(a,b)),mul(Q(1n<<BigInt(62*B)),d)));rowChecks++}
 if(!sgn(v[4]))planeBranches++;else ok(cospherical);
 if(cospherical){let w=correct(P,E,z,true);ok(sgn(sub(w[4],Q(1)))===0);for(let i=0;i<P.length;i++){let b=dot(phi(P[i]),w);ok(S.has(i)?sgn(b)===0:sgn(b)>0);actualSupportSigns++}affineCorrections++;emptySphereBranches++}
 else {ok(sgn(v[4])===0);let w=correct(P,E,z,true);ok(E.some(i=>sgn(dot(phi(P[i]),w))!==0));noncosphericalBranches++}
}

let queryTests=0,nonemptyQueries=0,fineQueries=0,boundaryRows=0,coarseRows=0,lateQueries=0,lateRowChecks=0,coreRectChecks=0,angularBandChecks=0,refinementChecks=0,tailDominanceChecks=0,allHitChecks=0,rowSeparationChecks=0;
const vsub=(a,b)=>a.map((x,i)=>sub(x,b[i]));
const pow=(a,n)=>a**BigInt(n);
function isqrt(n,d){let lo=0n,hi=1n<<BigInt(Math.ceil(n.toString(2).length/2)+1);while(hi-lo>1n){let m=(hi+lo)/2n;if(m*m*d<=n)lo=m;else hi=m}return lo}
function build(k,K,sigma){let N=1<<k,D=K*pow(8n,k),B=4096n*D*D,Bk=pow(B,k),L=1n<<BigInt((128n*D*D).toString(2).length);
 let addr=Array.from({length:N},(_,s)=>{let z=0n;for(let j=k-1;j>=0;j--)z=z*B+BigInt((s>>j)&1);return mul(Q(16n*z,Bk),sigma)});
 let U=Array.from({length:k},(_,j)=>K*pow(8n,j+1)),H=U.reduce((s,u)=>s*(u*u+1n),1n),v=Array.from({length:N},(_,t)=>{let x=1n,y=0n;for(let j=0;j<k;j++){let u=U[j],a=u*u+1n,b=0n;if(t>>(k-1-j)&1){a=u*u-1n;b=2n*u}let z=x*a-y*b,w=x*b+y*a;x=z;y=w}return [Q(x,H),Q(y,H)]});
 let layers=[],all=[];for(let i=0;i<=k;i++){let theta=mul(sigma,Q(pow(B,i),Bk)),rho=mul(mul(theta,theta),Q(1,2)),h=Q(1,K*pow(8n,i)),m=sub(Q(1),mul(mul(h,h),Q(1,4))),rad=sub(mul(m,m),mul(mul(theta,theta),Q(1,4))),mp=Q(isqrt(rad[0]*L*L,rad[1]),L),V=[];for(let w=0;w<N;w+=1<<(k-i+1))V.push(w);let rows=[];
 for(let u=0;u<N;u+=1<<(i+1)){let x=add(addr[u],mul(theta,mp)),row={i,u,x,theta,h,mp,V,points:V.map(w=>[x,...v[w].map(z=>mul(rho,z))])};rows.push(row);all.push(row)} layers.push({theta,h,mp,V,rows})}
 for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){let a=all[i],b=all[j],m=le(a.theta,b.theta)?b.theta:a.theta;ok(sgn(sub(abs(sub(a.x,b.x)),mul(Q(3,5),m)))>0);rowSeparationChecks++}
 return {k,N,B,D,addr,v,layers,all}
}

const eq=(a,b)=>sgn(sub(a,b))===0;
let typeBanks=0,typeQueries=0,typeNonempty=0,actualSigns=0,types=0,largeLambda=0,transitionHitRows=0,fineBoundaryRows=0,activeTypeRows=0,typeResidualChecks=0,typeCapComparisons=0,typeDominanceChecks=0,maxTypes=0,maxJ=0;
function examine(S,a,b,lambda,Delta,W){let {k,N,B,D,addr,v,layers,all}=S,r2=add(norm2(b),Delta);if(sgn(r2)<=0)return;ok(eq(norm2(b),mul(lambda,lambda)));typeQueries++;
 let M=le(lambda,Q(1))?Q(1):lambda,J=1,bj=1n;while(!le(mul(Q(128),M),Q(bj))){J++;bj*=B}maxJ=Math.max(maxJ,J);
 let C=[a,...b],cnt=new Map(),hits=new Map(),total=0;for(let row of all){let H=row.points.map(p=>sgn(sub(norm2(vsub(p,C)),r2))<0);cnt.set(row,H.filter(Boolean).length);hits.set(row,H);total+=cnt.get(row);actualSigns+=H.length}if(!total)return;typeNonempty++;if(!le(lambda,Q(100)))largeLambda++;
 let fine=-1,transStart=-1,lateStart=0,bad=[],core=[],trans=[];if(W&&sgn(W)>0){for(let i=0;i<=k;i++)if(le(mul(mul(Q(64),M),layers[i].theta),W))fine=i;if(fine<k){transStart=fine+1;lateStart=transStart+J;}else lateStart=k+1;}
 if(fine>=0){let left=sub(a,W),right=add(a,W),inside=[];for(let row of all)if(row.i<=fine){let beta=div(mul(mul(Q(8),M),mul(row.theta,row.theta)),W),bd=abs(sub(abs(sub(row.x,a)),W)),isBad=le(bd,beta);
 if(isBad){bad.push(row);fineBoundaryRows++} else if(le(left,row.x)&&le(row.x,right)){ok(cnt.get(row)===row.V.length);core.push(row)}else ok(cnt.get(row)===0);
 if(le(left,row.x)&&le(row.x,right))inside.push(row);
 }
 ok(bad.length<=2);inside.sort((u,w)=>sgn(sub(u.x,w.x)));for(let row of bad)if(inside.includes(row))ok(row===inside[0]||row===inside[inside.length-1]);
 }
 if(transStart>=0)for(let i=transStart;i<Math.min(lateStart,k+1);i++){let rows=layers[i].rows.filter(row=>cnt.get(row)>0);ok(BigInt(rows.length)<=1n<<BigInt(J));trans.push(...rows);transitionHitRows+=rows.length}
 let top=lateStart<=k?layers[k].rows:[],j=-1,first=[];for(let i=lateStart;i<k;i++){let rows=layers[i].rows.filter(row=>cnt.get(row)>0);if(rows.length){j=i;first=rows;break}}
 let dom=0,debris=0;if(j>=0){ok(BigInt(first.length)<=1n<<BigInt(J));let s=0;for(let z=1;z<N;z++)if(sgn(sub(abs(sub(a,addr[z])),abs(sub(a,addr[s]))))<0)s=z;
 function type(i,u){if((BigInt(s)>>BigInt(i+J))!==(BigInt(u)>>BigInt(i+J)))return null;let t=0n,p=16n;for(let z=0;z<J;z++){let a0=(BigInt(s)>>BigInt(i+z))&1n,b0=(BigInt(u)>>BigInt(i+z))&1n;t+=(a0-b0)*p;p*=B}return t}
 let T=new Set();for(let i=j+1;i<k;i++)for(let row of layers[i].rows)if(cnt.get(row)){let t=type(i,row.u);ok(t!==null);T.add(t.toString())}
 maxTypes=Math.max(maxTypes,T.size);types+=T.size;ok(BigInt(T.size)<=3n**BigInt(J));if(sgn(sub(lambda,Q(1,4)))<0)ok(!T.size);
 for(let ts of T){let T0=BigInt(ts),last=null,sum=0,lastN=0;
 for(let i=j+1;i<k;i++){let rows=layers[i].rows.filter(row=>type(i,row.u)===T0);ok(rows.length<=1);if(!rows.length)continue;let row=rows[0],x=div(sub(a,addr[row.u]),row.theta),E=add(add(div(Delta,mul(row.theta,row.theta)),sub(mul(Q(1n-T0),Q(1n-T0)),mul(sub(row.mp,x),sub(row.mp,x)))),neg(mul(Q(1,4),mul(row.theta,row.theta))));
 ok(le(abs(E),mul(mul(Q(80),M),mul(row.h,row.h))));typeResidualChecks++;activeTypeRows++;
 let coreCount=0,diff=0;for(let j0=0;j0<row.V.length;j0++){let inside=sgn(sub(dot(b,v[row.V[j0]]),Q((1n-T0)**2n)))>0;if(inside)coreCount++;if(inside!==hits.get(row)[j0])diff++;typeCapComparisons++}ok(diff<=100);
 sum+=cnt.get(row);last=row;lastN=coreCount;
 }
 ok(last!==null);let r0=cnt.get(last);ok(sum<=2*r0+400*(k+1));typeDominanceChecks++;dom+=2*r0;debris+=400*(k+1);
 }
 }
 let sum=arr=>arr.reduce((x,row)=>x+cnt.get(row),0);ok(total<=sum(core)+sum(bad)+sum(trans)+sum(first)+sum(top)+dom+debris);
}
for(let [k,K,sigma] of [[3,2n,Q(1,4)],[4,1n,Q(1,4)],[5,1n<<20n,Q(1,16)],[6,1n,Q(1,4)]]){
 let S=build(k,K,sigma);typeBanks++;
 let lambdas=[Q(0),Q(1,16),Q(1),Q(3,2),Q(300),Q(256n*S.B*S.B),Q(S.B**4n)];
 for(let lambda of lambdas){let dirs=[S.v[0],S.v[S.N-1],[Q(0),Q(1)]];for(let d of dirs){let b=d.map(z=>mul(z,lambda));
 for(let i of [0,Math.floor(k/2),k-1]){let theta=S.layers[i].theta,W=mul(mul(Q(64),le(lambda,Q(1))?Q(1):lambda),theta);
 let deltas=[[Q(0),null],[neg(mul(lambda,mul(theta,theta))),null],[mul(W,W),W]];
 for(let [Delta,W0] of deltas)for(let a of [Q(0),S.addr[S.N-1],S.layers[i].rows[0].x])examine(S,a,b,lambda,Delta,W0);
 }
 }}
}
{let S=build(4,3n,Q(1,4));for(let lambda of [Q(1),Q(S.B*S.B),Q(S.B**4n)]){let i=1,W=mul(mul(Q(64),lambda),S.layers[i].theta),b=S.v[1].map(z=>mul(lambda,z)),row=S.layers[i].rows[0];for(let a of [add(row.x,W),sub(row.x,W)])examine(S,a,b,lambda,mul(W,W),W)}}
console.log(JSON.stringify({assertions,typeBanks,typeQueries,typeNonempty,actualSigns,types,largeLambda,transitionHitRows,fineBoundaryRows,activeTypeRows,typeResidualChecks,typeCapComparisons,typeDominanceChecks,maxTypes,maxJ,rowSeparationChecks},null,2));
