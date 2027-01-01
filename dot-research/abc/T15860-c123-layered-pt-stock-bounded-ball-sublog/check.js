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
 return {k,N,addr,v,layers,all}
}
function examine(S,a,b,Delta,W){let {k,N,addr,v,layers,all}=S,r2=add(norm2(b),Delta);if(sgn(r2)<=0||!le(r2,Q(4)))return;queryTests++;
 let C=[a,...b],cnt=new Map(),hits=new Map(),total=0;for(let row of all){let H=row.points.map(p=>sgn(sub(norm2(vsub(p,C)),r2))<0);cnt.set(row,H.filter(Boolean).length);hits.set(row,H);total+=cnt.get(row);allHitChecks+=H.length}if(!total)return;nonemptyQueries++;
 let fine=-1,transition=-1,bad=[],core=[];if(W&&sgn(W)>0){for(let i=0;i<=k;i++)if(le(mul(Q(64),layers[i].theta),W))fine=i;if(fine<k)transition=fine+1;}
 if(fine>=0){fineQueries++;let left=sub(a,W),right=add(a,W),inside=[];for(let row of all)if(row.i<=fine){let beta=div(mul(Q(8),mul(row.theta,row.theta)),W),bd=abs(sub(abs(sub(row.x,a)),W)),isBad=le(bd,beta);
 if(isBad){bad.push(row);boundaryRows++} else if(le(left,row.x)&&le(row.x,right)){ok(cnt.get(row)===row.V.length);core.push(row);coreRectChecks++}else {ok(cnt.get(row)===0);coreRectChecks++}
 if(le(left,row.x)&&le(row.x,right))inside.push(row);
 }
 ok(bad.length<=2);inside.sort((u,w)=>sgn(sub(u.x,w.x)));for(let row of bad)if(inside.includes(row))ok(row===inside[0]||row===inside[inside.length-1]);
 }
 let transitionHits=transition<0?[]:layers[transition].rows.filter(row=>cnt.get(row)>0);ok(transitionHits.length<=12);coarseRows+=transitionHits.length;
 let lateStart=transition>=0?transition+1:0;if(fine===k)lateStart=k+1;
 let first=null,lateRows=[];for(let i=lateStart;i<=k;i++){let rows=layers[i].rows.filter(row=>cnt.get(row)>0);ok(rows.length<=1);if(rows.length){lateRows.push(rows[0]);if(!first)first=rows[0]}}
 let tail=0,dom=0;if(first){lateQueries++;let s=0;for(let j=1;j<N;j++)if(sgn(sub(abs(sub(a,addr[j])),abs(sub(a,addr[s]))))<0)s=j;
 let fixedN=[],last=null,lambdaGt=sgn(sub(norm2(b),Q(1)))>0;
 for(let i=first.i+1;i<=k;i++){
 let u=(s>>i)<<i,row=layers[i].rows.find(row=>row.u===u);for(let other of layers[i].rows)if(cnt.get(other))ok(other===row);
 if(!row)continue;last=row;lateRowChecks++;let x=div(sub(a,addr[u]),row.theta),H=add(add(sub(Q(1),add(mul(row.mp,row.mp),mul(mul(row.theta,row.theta),Q(1,4)))),div(Delta,mul(row.theta,row.theta))),sub(mul(Q(2),mul(row.mp,x)),mul(x,x)));
 ok(sgn(sub(H,mul(Q(1,3),mul(row.h,row.h))))>0);ok(sgn(sub(H,mul(Q(2,3),mul(row.h,row.h))))<0);
 let core=0;for(let j=0;j<row.V.length;j++){let c=sgn(sub(dot(b,v[row.V[j]]),Q(1)))>0;if(c){core++;ok(hits.get(row)[j])}angularBandChecks++}
 if(lambdaGt)ok(cnt.get(row)-core<=16);else ok(cnt.get(row)<=16);tail+=cnt.get(row);
 }
 if(lambdaGt){let ns=layers.map(L=>L.V.filter(w=>sgn(sub(dot(b,v[w]),Q(1)))>0).length);for(let i=1;i<k;i++){ok(ns[i+1]>=2*ns[i]-16);refinementChecks++}
 dom=last?cnt.get(last):0;ok(tail<=2*dom+40*(k+1));tailDominanceChecks++}
 else {ok(tail<=16*(k+1));tailDominanceChecks++}
 }
 let sum=(arr)=>arr.reduce((z,row)=>z+cnt.get(row),0),bound=sum(core)+sum(bad)+sum(transitionHits)+(first?cnt.get(first):0)+2*dom+40*(k+1);ok(total<=bound);
}
for(let [k,K,sigma] of [[2,2n,Q(1,4)],[3,1n,Q(1,4)],[4,16n,Q(1,4)],[5,1n<<12n,Q(1,16)]]){
 let S=build(k,K,sigma);for(let s of [0,1,(S.N>>1),S.N-1])for(let t of [0,1,S.N-1])examine(S,S.addr[s],S.v[t],Q(0),null);
 for(let i=0;i<=k;i++){
 let theta=S.layers[i].theta,W=minQ(Q(1),mul(theta,Q(i%2?128:32))),Delta=mul(W,W),row=S.layers[i].rows[0],eps=div(mul(theta,theta),mul(Q(32),W));
 for(let lambda of [Q(0),Q(1,2),Q(1),Q(3,2)]){
 let t=(i*3)%S.N,b=S.v[t].map(q=>mul(lambda,q));
 for(let a of [Q(0),row.x,sub(row.x,W),add(row.x,W),add(sub(row.x,W),eps),sub(add(row.x,W),eps)])examine(S,a,b,Delta,W);
 }
 for(let d of [Q(0),neg(mul(theta,theta)),neg(mul(mul(theta,theta),Q(1,16)))]){
 let h=S.layers[i].h;let lams=[Q(1),add(Q(1),mul(mul(h,h),Q(1,8))),Q(3,2)];for(let lambda of lams){let b=S.v[(2*i+1)%S.N].map(q=>mul(lambda,q));for(let a of [Q(0),row.x,S.addr[S.N-1]])examine(S,a,b,d,null)}
 }
 }
 for(let b of [pint(0,1).slice(0,2),[Q(-1),Q(0)],[Q(0),Q(1)],[Q(1),Q(1)]])for(let s of [0,S.N-1])examine(S,S.addr[s],b,Q(0),null);
}
function minQ(a,b){return le(a,b)?a:b}
console.log(JSON.stringify({assertions,queryTests,nonemptyQueries,fineQueries,boundaryRows,coarseRows,lateQueries,lateRowChecks,coreRectChecks,angularBandChecks,refinementChecks,tailDominanceChecks,allHitChecks,rowSeparationChecks},null,2));
