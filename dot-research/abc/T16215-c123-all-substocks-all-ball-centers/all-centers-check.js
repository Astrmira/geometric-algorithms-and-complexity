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

const eq=(a,b)=>sgn(sub(a,b))===0,gt=(a,b)=>!le(a,b),lt=(a,b)=>sgn(sub(a,b))<0;
let banks=0,queries=0,signChecks=0,closedQueries=0,negativeHits=0,centerActive=0,centerTransition=0,centerEmpty=0,centerPartial=0,thinRows=0,thinNear=0,midRows=0,midNear=0,thickRows=0,regularEndpointGroups=0,specialEndpointGroups=0,fullCores=0,outerEmpty=0,zeroCapChecks=0,approxCapChecks=0,approxDifferences=0,globalAngleExceptions=0,thresholdGroups=0,virtualBlockChecks=0,sideChecks=0,literalRows=0,shallowBanks=0,shallowTraceChecks=0,queryCoverage=0,bothEndpointGroups=0,regularEndpointPartial=0,negativeDeltaQueries=0;
const CERR=Q(100000);
function nearest(S,e){let s=0;for(let k=1;k<S.N;k++)if(lt(abs(sub(S.addr[k],e)),abs(sub(S.addr[s],e))))s=k;return {s,d:sub(e,S.addr[s]),e}}
function diff(r,s){let v=r.u^s;if(!v)return {h:-1,eta:0};return {h:31-Math.clz32(v),eta:r.u>s?1:-1}}
function ancestor(r,H,k){H=Math.max(r.i,Math.min(k,H));let L=(r.u>>H)<<H;return [L,L+(1<<H)]}
function sib(r,h){let p=(r.u>>(h+1))<<(h+1),L=p+((((r.u>>h)&1)^1)<<h);return [L,L+(1<<h)]}
function Hfit(r,s,H,k){let z=ancestor(r,H+1,k),n=diff(r,s);ok((z[0]<=s&&s<z[1])===(n.h<=H));virtualBlockChecks++;return z}
function Sfit(r,s,h){let z=sib(r,h);ok(z[0]<=s&&s<z[1]&&diff(r,s).h===h);virtualBlockChecks++}
function check(S,a,Lam,dir,Delta,W,cl=false){let lambda=mul(Lam,Lam),b=dir.map(v=>mul(v,lambda)),r2=add(mul(lambda,lambda),Delta);if(sgn(r2)<=0)return;ok(le(Q(S.B*S.B),lambda)&&eq(norm2(dir),Q(1)));queries++;if(cl)closedQueries++;if(sgn(Delta)<0)negativeDeltaQueries++;
 let C=[a,...b],D=S.D,B=S.B,T=S.layers[S.k].V,perp=[neg(dir[1]),dir[0]],zeroVals=T.map(w=>dot(S.v[w],perp)),mi=0,ma=0;for(let i=1;i<T.length;i++){if(lt(zeroVals[i],zeroVals[mi]))mi=i;if(gt(zeroVals[i],zeroVals[ma]))ma=i}
 let ex0=new Set([T[mi],T[ma]]),cs=S.v.map(v=>dot(v,dir)),Qscore=new Map(),hits=new Map(),E=new Map(),center=nearest(S,a),endpoints=sgn(Delta)>0?[{...nearest(S,sub(a,W)),k:-2},{...nearest(S,add(a,W)),k:2}]:null;
 for(let w of T)if(!ex0.has(w))ok(le(Q(1,3n*D),abs(cs[w])));
 for(let r of S.all){let A=add(div(sub(mul(sub(r.x,a),sub(r.x,a)),Delta),mul(lambda,mul(r.theta,r.theta))),div(mul(r.theta,r.theta),mul(Q(4),lambda))),H=new Set();Qscore.set(r,A);
 for(let j=0;j<r.V.length;j++){let w=r.V[j],p=sub(r2,norm2(vsub(r.points[j],C))),v=sub(cs[w],A);ok(sgn(p)===sgn(v));signChecks++;if(cl?sgn(p)>=0:sgn(p)>0){H.add(w);if(sgn(cs[w])<0)negativeHits++}}
 hits.set(r,H)}
 function all(r){ok(hits.get(r).size===r.V.length);fullCores++}
 function none(r){ok(hits.get(r).size===0);outerEmpty++}
 function zcap(r){let A=Qscore.get(r);ok(lt(abs(A),Q(1,3n*D)));zeroCapChecks++;for(let w of r.V)if(!ex0.has(w))ok(hits.get(r).has(w)===(sgn(cs[w])>0))}
 function cap(r,c){let A=Qscore.get(r),err=div(CERR,Q(B));ok(le(abs(sub(A,c)),err));approxCapChecks++;
 let kk=c[0]+"/"+c[1];if(!E.has(kk))E.set(kk,{c,angles:new Set()});let item=E.get(kk);
 for(let w of r.V){let pred=sgn(sub(cs[w],c))>0,actual=hits.get(r).has(w);if(actual!==pred){ok(le(abs(sub(cs[w],c)),err));item.angles.add(w);approxDifferences++}}
 }
 function literal(r){literalRows++}
 let thinNearCount=[0,0],midCount=new Map(),centerTrans=new Set(),special=new Set();
 for(let r of S.all){let i=r.i,th=r.theta,Lth=mul(Lam,th),d0=div(center.d,Lth),DT=div(Delta,mul(Lth,Lth)),dd=mul(d0,d0),aDiff=diff(r,center.s),p=aDiff.h-i,t=aDiff.h<=i?Q(0):div(mul(Q(16),S.layers[aDiff.h].theta),Lth);
 let Tnorm=endpoints?div(W,Lth):null;
 if(!endpoints||le(Tnorm,Q(1))){
 let z2=gt(dd,abs(DT))?dd:abs(DT);
 if(gt(z2,Q(16))){none(r);centerEmpty++;continue}
 if(le(z2,Q(1n,B*B))){centerActive++;let cp=mul(t,t),H=i;for(let h=i+1;h<S.k;h++){let tt=div(mul(Q(16),S.layers[h].theta),Lth);if(le(mul(tt,tt),Q(1,12n*D)))H=h}
 if(aDiff.h<=i||le(cp,Q(1,12n*D))){Hfit(r,center.s,H,S.k);zcap(r)}
 else if(lt(cp,Q(2))){Sfit(r,center.s,aDiff.h);centerPartial++;cap(r,cp)}
 else none(r);continue}
 centerTransition++;centerTrans.add(i);let H=i;for(let h=i+1;h<S.k;h++){let tt=div(mul(Q(16),S.layers[h].theta),Lth);if(le(tt,Q(1n,B)))H=h}
 if(aDiff.h<=i||le(t,Q(1n,B))){Hfit(r,center.s,H,S.k);cap(r,sub(dd,DT))}
 else if(le(t,Q(10))){Sfit(r,center.s,aDiff.h);let y=sub(mul(Q(aDiff.eta),t),d0);cap(r,sub(mul(y,y),DT))}
 else none(r);continue;
 }
 let scale=div(mul(lambda,mul(th,th)),W),uRatio=div(th,scale);
 if(le(Q(16),uRatio)){thinRows++;let near=false;for(let q=0;q<2;q++)if(le(abs(sub(r.x,endpoints[q].e)),mul(Q(2),scale))){thinNearCount[q]++;thinNear++;near=true}
 if(near)literal(r);else if(gt(r.x,endpoints[0].e)&&lt(r.x,endpoints[1].e))all(r);else none(r);continue}
 if(gt(uRatio,Q(1n,B))){midRows++;let near=false;for(let q=0;q<2;q++)if(le(abs(sub(r.x,endpoints[q].e)),mul(Q(2),scale))){let k=i+":"+q;midCount.set(k,(midCount.get(k)||0)+1);midNear++;near=true;ok(diff(r,endpoints[q].s).h<=i+1)}
 if(near)literal(r);else if(gt(r.x,endpoints[0].e)&&lt(r.x,endpoints[1].e))all(r);else none(r);continue}
 thickRows++;
 let z=endpoints.map(e=>div(abs(e.d),scale)),spec=lt(Tnorm,Q(B))||z.some(x=>gt(x,Q(1n,B))&&le(x,Q(4)));if(spec)special.add(i);
 let groups=[],sides=[];
 for(let j=0;j<2;j++){let e=endpoints[j],z0=z[j],df=diff(r,e.s),p0=df.h-i,y=div(sub(r.x,e.e),scale),tn=df.h<=i?Q(0):div(mul(Q(16),S.layers[df.h].theta),scale);
 if(gt(z0,Q(4))){ok(gt(abs(y),Q(3)));let side=sgn(sub(S.addr[r.u],e.e));ok(side===sgn(y));sides[j]=side;sideChecks++;continue}
 if(!spec){ok(le(z0,Q(1n,B)));let tau=Q(1,24n*D),H=i;for(let h=i+1;h<S.k;h++){let tt=div(mul(Q(16),S.layers[h].theta),scale);if(le(tt,tau))H=h}
 let Hmax=H;for(let h=H+1;h<S.k;h++){let tt=div(mul(Q(16),S.layers[h].theta),scale);if(le(tt,Q(4)))Hmax=h}
 if(df.h<=i||le(tn,tau)){Hfit(r,e.s,H,S.k);groups.push({zero:true});regularEndpointGroups++}
 else if(le(tn,Q(4))){Sfit(r,e.s,df.h);groups.push({c:mul(Q(e.k*df.eta),tn)});regularEndpointGroups++;regularEndpointPartial++}
 else{let [L,R]=Hfit(r,e.s,Hmax,S.k);let side=L>e.s?1:R<=e.s?-1:0;ok(side!==0&&side===sgn(y)&&gt(abs(y),Q(3)));sides[j]=side;sideChecks++}continue;
 }
 let dnorm=div(e.d,scale),H=i;for(let h=i+1;h<S.k;h++){let tt=div(mul(Q(16),S.layers[h].theta),scale);if(le(tt,Q(1n,B)))H=h}
 let Hmax=H;for(let h=H+1;h<S.k;h++){let tt=div(mul(Q(16),S.layers[h].theta),scale);if(le(tt,Q(10)))Hmax=h}
 let y0=null;if(df.h<=i||le(tn,Q(1n,B))){Hfit(r,e.s,H,S.k);y0=neg(dnorm)}
 else if(le(tn,Q(10))){Sfit(r,e.s,df.h);y0=sub(mul(Q(df.eta),tn),dnorm)}
 if(y0!==null){let c=add(div(mul(y0,y0),mul(Tnorm,Tnorm)),mul(Q(e.k),y0));groups.push({c});specialEndpointGroups++}
 else{let [L,R]=Hfit(r,e.s,Hmax,S.k),side=L>e.s?1:R<=e.s?-1:0;ok(side!==0&&side===sgn(y)&&gt(abs(y),Q(5)));sides[j]=side;sideChecks++}
 }
 if(groups.length){if(groups.length===2)bothEndpointGroups++;for(let g of groups)if(g.zero)zcap(r);else cap(r,g.c)}
 else if(sides[0]===1&&sides[1]===-1)all(r);else none(r);
 }
 ok(centerTrans.size<=2&&special.size<=6&&thinNearCount[0]<=1&&thinNearCount[1]<=1);for(let n of midCount.values())ok(n<=2);
 ok(E.size<=100);thresholdGroups+=E.size;for(let item of E.values()){let err=div(CERR,Q(B)),possible=T.filter(w=>le(abs(sub(cs[w],item.c)),err));ok(possible.length<=100);for(let w of item.angles)ok(possible.includes(w));globalAngleExceptions+=possible.length}
 queryCoverage++;
}
for(let [k,K,sig,orig] of [[3,1n,Q(1,4),false],[4,2n,Q(1,8),false],[5,1n<<8n,Q(1,4),false],[6,1n,Q(1,4),false]]){
 let S=build(k,K,sig,orig);banks++;let dirs=[[Q(1),Q(0)],[Q(-1),Q(0)],S.v[S.N>>1],[neg(S.v[S.N>>1][1]),S.v[S.N>>1][0]]];
 for(let m of [1,2,4,8]){let Lam=Q(S.B**BigInt(m));for(let i of [0,Math.floor(k/2),k-1]){let r=S.layers[i].rows[0],th=r.theta,base=mul(Lam,th);
 for(let dir of dirs){check(S,S.addr[0],Lam,dir,Q(0),null);check(S,add(S.addr[S.N>>1],mul(base,Q(1,2))),Lam,dir,neg(mul(base,base)),null)}
 for(let T0 of [Q(1n,S.B),Q(1,2),Q(1),Q(2),Q(S.B/2n),Q(S.B),Q(S.B*S.B)]){let W=mul(base,T0);for(let e of [S.addr[0],add(S.addr[S.N>>1],mul(th,Q(1,2)))]){check(S,add(e,W),Lam,dirs[(i+m)%4],mul(W,W),W);check(S,sub(e,W),Lam,dirs[(i+m+1)%4],mul(W,W),W,true)}}
 for(let U of [Q(32),Q(1),Q(1n,2n*S.B),Q(1n,S.B*S.B)]){let W=mul(mul(mul(Lam,Lam),th),U),scale=div(mul(mul(Lam,Lam),mul(th,th)),W);for(let d of [Q(0),Q(1,2),Q(5)]){let e=add(S.addr[0],mul(d,scale));check(S,add(e,W),Lam,dirs[(i+m)%4],mul(W,W),W)}}
 if(i+1<k){let thj=S.layers[i+1].theta,scale=mul(Q(32),thj),W=div(mul(mul(Lam,Lam),mul(th,th)),scale);check(S,add(S.addr[0],W),Lam,[Q(1),Q(0)],mul(W,W),W,true);check(S,sub(S.addr[0],W),Lam,[Q(-1),Q(0)],mul(W,W),W,true)}
 }}
 // Target literal thin endpoints and overlap of two thick special endpoint groups.
 {let r=S.layers[1].rows[0],Lam=Q(S.B**4n),lambda=mul(Lam,Lam),W=mul(mul(Q(100),lambda),r.theta);check(S,add(r.x,W),Lam,[Q(1),Q(0)],mul(W,W),W,true);check(S,sub(r.x,W),Lam,[Q(-1),Q(0)],mul(W,W),W);
 let W2=mul(Q(6,5),mul(Lam,r.theta));check(S,r.x,Lam,[Q(1),Q(0)],mul(W2,W2),W2);check(S,r.x,Lam,[Q(-1),Q(0)],mul(W2,W2),W2,true)}
 // Force actual cap boundary at c_p=1 with center-like Delta=0.
 let LL=Q(16n*S.B);check(S,S.addr[S.N>>1],LL,[Q(1),Q(0)],Q(0),null,true);
 // Two exact distinct endpoints inside stock, both active when i small and large lambda.
 {let L=Q(S.B**3n),left=S.addr[0],right=S.addr[1<<(k-1)],W=div(sub(right,left),Q(2)),a=add(left,W);check(S,a,L,[Q(1),Q(0)],mul(W,W),W);check(S,a,L,[Q(-1),Q(0)],mul(W,W),W,true);}
}
// Independent shallow trace sweep count over arbitrary interval and angular ties, including union of shifts.
{let st=12345;function rnd(n){st=(Math.imul(st,1664525)+1013904223)>>>0;return st%n}
 for(let bank=0;bank<20;bank++){let m=12+bank%8,A=Array.from({length:m},(_,j)=>{let L=rnd(16),R=L+1+rnd(16-L),w=rnd(8);return {L,R,w,j}});shallowBanks++;
 let counts=new Map();for(let k=1;k<=8;k++){let trace=new Set();for(let s=0;s<16;s++)for(let l=0;l<8;l++)for(let r=l;r<8;r++){let I=A.filter(v=>v.L<=s&&s<v.R&&l<=v.w&&v.w<=r).map(v=>v.j);if(I.length<=k)trace.add(I.join(","))}
 ok(trace.size<=1+2*m*k*k);shallowTraceChecks++}}
}
console.log(JSON.stringify({assertions,banks,queries,signChecks,closedQueries,negativeHits,centerActive,centerTransition,centerEmpty,centerPartial,thinRows,thinNear,midRows,midNear,thickRows,regularEndpointGroups,specialEndpointGroups,fullCores,outerEmpty,zeroCapChecks,approxCapChecks,approxDifferences,globalAngleExceptions,thresholdGroups,virtualBlockChecks,sideChecks,literalRows,shallowBanks,shallowTraceChecks,queryCoverage,bothEndpointGroups,regularEndpointPartial,negativeDeltaQueries,rowSeparationChecks},null,2));
