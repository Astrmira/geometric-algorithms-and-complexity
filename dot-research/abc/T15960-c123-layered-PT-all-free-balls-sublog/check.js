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
 for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){let a=all[i],b=all[j],m=le(a.theta,b.theta)?b.theta:a.theta;ok(sgn(sub(abs(sub(a.x,b.x)),mul(Q(3,5),m)))>0);rowSeparationChecks++}
 return {k,N,B,D,sigma,addr,v,layers,all}
}


const eq=(a,b)=>sgn(sub(a,b))===0;
let banks341=0,totalQueries=0,closedQueries=0,nonemptyQueries=0,largeLambdaQueries=0,physicalTests=0,topGuardHits=0,guardMissPositiveChecks=0,positiveFineQueries=0,positiveBoundaryRows=0,positiveCoreChecks=0,positiveLateChecks=0,negativeQueries=0,regularNegativeLabels=0,zeroExceptionLabels=0,angleCarrierChecks=0,innerFullRows=0,childMapRows=0,childMapParentHits=0,nearEndpointRows=0,nearEndpointChecks=0,negativeAccountingChecks=0,allTraceAccounting=0;
function examine(S,a,lambda,dir,Delta,W,closed=false){let {k,N,B,D,sigma,addr,v,layers,all}=S,b=dir.map(z=>mul(lambda,z)),r2=add(mul(lambda,lambda),Delta);if(sgn(r2)<=0)return;ok(eq(norm2(b),mul(lambda,lambda)));totalQueries++;if(closed)closedQueries++;if(!le(lambda,Q(10000)))largeLambdaQueries++;
 let C=[a,...b],cnt=new Map(),hits=new Map(),pos=new Map(),negReg=new Map(),inner=new Set(),total=0,insideN=0;let U=layers[k].V.map(w=>dot(b,v[w])).reduce((x,y)=>le(x,y)?y:x);
 let zero=[neg(b[1]),b[0]],T=layers[k].V,ex=new Set();if(sgn(lambda)>0){let vals=T.map(w=>dot(v[w],zero)),mi=0,ma=0;for(let i=1;i<T.length;i++){if(!le(vals[mi],vals[i]))mi=i;if(!le(vals[i],vals[ma]))ma=i}ex.add(T[mi]);ex.add(T[ma]);for(let w of T)if(!ex.has(w))ok(le(div(lambda,Q(3n*D)),abs(dot(b,v[w]))));}
 let negExcept=0;for(let row of all){let H=[],pc=0,nc=0;let th2=mul(row.theta,row.theta),th4=mul(th2,th2),H0=sub(Delta,mul(sub(row.x,a),sub(row.x,a))),inn=sgn(sub(H0,add(mul(lambda,th2),mul(th4,Q(1,4)))))>0;
 if(inn){inner.add(row);innerFullRows++;insideN+=row.V.length;}
 for(let j=0;j<row.V.length;j++){let w=row.V[j],p=row.points[j],Bval=dot(b,v[w]),power=sub(r2,norm2(vsub(p,C))),exact=add(sub(H0,mul(th4,Q(1,4))),mul(th2,Bval));ok(eq(power,exact));angleCarrierChecks++;
 let hit=closed?sgn(power)>=0:sgn(power)>0;H.push(hit);if(inn)ok(hit);if(!hit)continue;
 if(sgn(Bval)>=0)pc++;else if(ex.has(w)){negExcept++;zeroExceptionLabels++;}else{nc++;regularNegativeLabels++;}
 }
 hits.set(row,H);cnt.set(row,H.filter(Boolean).length);pos.set(row,pc);negReg.set(row,nc);total+=cnt.get(row);physicalTests+=H.length;
 }
 if(!total)return;nonemptyQueries++;let top=layers[k].rows[0],Htop=hits.get(top);if(Htop[0]||Htop[Htop.length-1]){topGuardHits++;return}
 let lower=all.some(r=>r.i<k&&cnt.get(r)>0);if(!lower){allTraceAccounting++;return}
 if(sgn(sub(U,Q(100)))>=0){ok(sgn(Delta)>0);ok(le(div(mul(mul(sigma,sigma),mul(U,U)),Q(400)),Delta));guardMissPositiveChecks++}
 // Negative regular accounting.
 let negC=0,childHits=0,map=new Set(),near=[[],[]],n0=0,reg=0;for(let row of all){let n=negReg.get(row);reg+=n;if(!n)continue;ok(sgn(Delta)>0);if(row.i===0){n0+=n;continue}if(inner.has(row)){negC+=n;continue}
 ok(W&&eq(mul(W,W),Delta));let left=sub(a,W),right=add(a,W),dl=sub(row.x,left),dr=sub(right,row.x);ok(sgn(dl)>0&&sgn(dr)>0);
 if(le(mul(Q(2),row.theta),dl)&&le(mul(Q(2),row.theta),dr)){let child=layers[row.i-1].rows.find(q=>q.u===row.u);ok(child&&!map.has(child));map.add(child);ok(inner.has(child));ok(2*child.V.length>=row.V.length);childHits+=n;childMapRows++;childMapParentHits+=n;}
 else{if(!le(mul(Q(2),row.theta),dl))near[0].push(row);if(!le(mul(Q(2),row.theta),dr))near[1].push(row);}
 }
 if(reg)negativeQueries++;
 let nearSet=new Set(near.flat());nearEndpointRows+=nearSet.size;ok(nearSet.size<=4);ok(childHits<=2*insideN);ok(reg<=n0+3*insideN+[...nearSet].reduce((z,row)=>z+negReg.get(row),0));negativeAccountingChecks++;
 for(let side=0;side<2;side++){let A=near[side].sort((x,y)=>x.i-y.i);if(!A.length)continue;for(let j=1;j<A.length;j++){let row=A[j];let endpoint=side?add(a,W):sub(a,W),d=sub(row.x,endpoint);ok(le(mul(Q(3,5),row.theta),d)&&le(d,mul(Q(11,10),row.theta)));ok(side===0);if(le(mul(Q(2),row.theta),W)){ok(le(div(lambda,Q(9n*D)),div(W,row.theta)));ok(le(div(W,row.theta),mul(Q(2),lambda)));}nearEndpointChecks++}}
 // Positive branch fine rectangle, constant transitions, late path.
 let M=le(U,Q(1))?Q(1):U,fine=-1,transStart=-1,lateStart=0,pb=[],pcore=0,ptr=0,pfirst=0,pdom=0,pdebris=0;
 if(sgn(Delta)>0){ok(W&&eq(mul(W,W),Delta));for(let i=0;i<k;i++)if(le(mul(mul(Q(64),M),layers[i].theta),W))fine=i;if(fine<k-1){transStart=fine+1;lateStart=transStart+2}else lateStart=k;
 if(fine>=0){positiveFineQueries++;let left=sub(a,W),right=add(a,W),rowsIn=[];for(let row of all)if(row.i<=fine){let beta=div(mul(mul(Q(8),M),mul(row.theta,row.theta)),W),bd=abs(sub(abs(sub(row.x,a)),W)),isBad=le(bd,beta),pn=row.V.filter(w=>sgn(dot(b,v[w]))>=0).length;
 if(isBad){pb.push(row);positiveBoundaryRows++;}else if(le(left,row.x)&&le(row.x,right)){ok(pos.get(row)===pn);pcore+=pn;positiveCoreChecks++;}else {ok(!pos.get(row));positiveCoreChecks++;}
 if(le(left,row.x)&&le(row.x,right))rowsIn.push(row);
 }ok(pb.length<=2);rowsIn.sort((x,y)=>sgn(sub(x.x,y.x)));for(let row of pb)if(rowsIn.includes(row))ok(row===rowsIn[0]||row===rowsIn[rowsIn.length-1]);}
 }
 if(sgn(sub(U,Q(100)))>=0)ok(lateStart>=k);
 if(transStart>=0)for(let i=transStart;i<Math.min(k,lateStart);i++){let A=layers[i].rows.filter(row=>pos.get(row)>0);ok(A.length<=1000);ptr+=A.reduce((s,row)=>s+pos.get(row),0);}
 let j=-1,first=null;for(let i=lateStart;i<k;i++){let A=layers[i].rows.filter(row=>pos.get(row)>0);ok(A.length<=1);if(A.length&&j<0){j=i;first=A[0]}}
 if(first){pfirst=pos.get(first);let s=0;for(let q=1;q<N;q++)if(sgn(sub(abs(sub(a,addr[q])),abs(sub(a,addr[s]))))<0)s=q;let last=null,tail=0;
 for(let i=j+1;i<k;i++){let u=(s>>i)<<i,row=layers[i].rows.find(row=>row.u===u);for(let z of layers[i].rows)if(pos.get(z))ok(z===row);if(!row)continue;last=row;
 let x=div(sub(a,addr[u]),row.theta),H=add(add(sub(Q(1),add(mul(row.mp,row.mp),mul(Q(1,4),mul(row.theta,row.theta)))),div(Delta,mul(row.theta,row.theta))),sub(mul(Q(2),mul(row.mp,x)),mul(x,x)));
 ok(sgn(sub(H,mul(Q(1,3),mul(row.h,row.h))))>0);ok(sgn(sub(H,mul(Q(2,3),mul(row.h,row.h))))<0);positiveLateChecks++;
 for(let p=0;p<row.V.length;p++)if(sgn(sub(dot(b,v[row.V[p]]),Q(1)))>0)ok(hits.get(row)[p]);
 tail+=pos.get(row);
 }
 pdom=last?2*pos.get(last):0;pdebris=100*(k+1);ok(tail<=pdom+pdebris);
 }
 let ptotal=all.reduce((s,row)=>s+pos.get(row),0);ok(ptotal<=pcore+pb.reduce((s,row)=>s+pos.get(row),0)+ptr+pfirst+pdom+pdebris+pos.get(top));allTraceAccounting++;
}
for(let [k,K,sigma,orig] of [[3,2n,Q(1,4),false],[4,1n,Q(1,4),false],[5,1n<<12n,Q(1,8),false],[4,1n,Q(1n,16n*8n**4n),true]]){
 let S=build(k,K,sigma,orig);banks341++;let lam=[Q(0),Q(1),Q(200),Q(S.B*S.B),Q(S.B**4n)];
 for(let lambda of lam){let mid=S.v[S.N>>1],tangent=[neg(mid[1]),mid[0]],dirs=[[Q(1),Q(0)],[Q(-1),Q(0)],tangent,tangent.map(neg)];
 for(let dir of dirs){for(let i of [0,Math.floor(k/2),k-1]){let theta=S.layers[i].theta,row=S.layers[i].rows[0],W=mul(theta,le(lambda,Q(1))?Q(128):lambda);
 for(let [Delta,W0] of [[Q(0),null],[neg(mul(lambda,mul(theta,theta))),null],[mul(W,W),W]])for(let a of W0?[Q(0),row.x,sub(row.x,W),add(row.x,W)]:[Q(0),S.addr[S.N-1]]){examine(S,a,lambda,dir,Delta,W0);}
 }}}
 // exact closed positive contact at nominal boundary: B_w=theta_i²/4 cancels radial correction.
 for(let i=0;i<k;i++){let theta=S.layers[i].theta,lambda=mul(mul(theta,theta),Q(1,4)),W=mul(theta,Q(128)),a=add(S.layers[i].rows[0].x,W);examine(S,a,lambda,S.v[0],mul(W,W),W,true);}
}
// Targeted missing-guard, canonical late angular path, and negative non-inner endpoint controls.
for(let k of [4,5,6]){let S=build(k,2n,Q(1,4));let sigma=S.sigma;
 for(let s of [0,2,S.N>>1,S.N-2])for(let t of [2,4,(S.N>>1)-2,(S.N>>1)+2])examine(S,S.addr[s],Q(1),S.v[t],Q(0),null);
 for(let lambda of [Q(200),Q(S.B*S.B),Q(S.B**4n)]){let W=mul(mul(Q(100),sigma),lambda),right=mul(S.layers[1].theta,Q(2)),a=sub(right,W);examine(S,a,lambda,[Q(1),Q(0)],mul(W,W),W);}
 for(let i=2;i<k;i++){let row=S.layers[i].rows[0],theta=row.theta,u=S.addr[row.u],W=mul(Q(8),theta),a=add(u,W),d=sub(row.x,u),H=mul(d,sub(mul(Q(2),W),d)),th2=mul(theta,theta),w=row.V[1],c0=mul(Q(1,2),add(Q(1),S.v[w][0])),lambda=div(sub(H,mul(Q(1,4),mul(th2,th2))),mul(th2,c0));examine(S,a,lambda,[Q(-1),Q(0)],mul(W,W),W);}
}
// Force two actual non-inner near-left rows at very different scales using exact endpoint bisection.
{let S=build(5,2n,Q(1,4));let small=S.layers[2].rows[0],large=S.layers[3].rows[0],dx=sub(large.x,small.x),W=mul(Q(8),large.theta),w=small.V[1],vy=S.v[w][0],c0=mul(Q(1,2),add(Q(1),vy));
 function raw(d,row){let z=add(d,sub(row.x,small.x)),th2=mul(row.theta,row.theta),H=mul(z,sub(mul(Q(2),W),z));return sub(div(H,th2),mul(Q(1,4),th2))}
 let lo=Q(0),hi=mul(Q(4),mul(dx,div(mul(small.theta,small.theta),mul(large.theta,large.theta))));ok(sgn(sub(raw(lo,small),raw(lo,large)))<0);ok(sgn(sub(raw(hi,small),raw(hi,large)))>0);
 let d=null,lam=null;for(let z=0;z<1000;z++){let m=mul(Q(1,2),add(lo,hi)),a0=raw(m,small),b0=raw(m,large),sum=add(a0,b0),diff=sub(a0,b0);
 if(sgn(a0)>0&&sgn(b0)>0&&le(abs(diff),mul(Q(1,8),mul(sub(Q(1),vy),sum)))){d=m;lam=div(sum,mul(Q(2),c0));break}
 if(sgn(diff)>0)hi=m;else lo=m;
 }ok(d&&lam);ok(sgn(sub(raw(d,small),mul(lam,vy)))>0&&sgn(sub(raw(d,large),mul(lam,vy)))>0);ok(sgn(sub(lam,raw(d,small)))>0&&sgn(sub(lam,raw(d,large)))>0);
 examine(S,add(sub(small.x,d),W),lam,[Q(-1),Q(0)],mul(W,W),W);
}
console.log(JSON.stringify({assertions,banks341,totalQueries,closedQueries,nonemptyQueries,largeLambdaQueries,physicalTests,topGuardHits,guardMissPositiveChecks,positiveFineQueries,positiveBoundaryRows,positiveCoreChecks,positiveLateChecks,negativeQueries,regularNegativeLabels,zeroExceptionLabels,angleCarrierChecks,innerFullRows,childMapRows,childMapParentHits,nearEndpointRows,nearEndpointChecks,negativeAccountingChecks,allTraceAccounting,rowSeparationChecks},null,2));
