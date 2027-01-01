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

const eq=(a,b)=>sgn(sub(a,b))===0,key=(r,w)=>r.i+":"+r.u+":"+w;
let stocks=0,queries=0,closed=0,signs=0,negativeHits=0,nearFineRows=0,transitionRows=0,lateRows0=0,lateRows1=0,wrongCap=0,capProxyChecks=0,subsetMasks=0,subsetCoverage=0,upperLambdaQueries=0,robustPairs=0,robustSampleWitnesses=0;
let y=987654321;function rnd(n){y=(Math.imul(y,1103515245)+12345)>>>0;return y%n}
function check(S,a,lambda,dir,Delta,W,cl=false){
 let r2=add(mul(lambda,lambda),Delta);if(sgn(r2)<=0)return;ok(le(lambda,Q(S.B)));queries++;if(cl)closed++;if(le(Q(S.B/2n),lambda))upperLambdaQueries++;
 let b=dir.map(z=>mul(z,lambda)),C=[a,...b],hits=new Map(),hitIds=new Set(),rowHits=new Set(),fineIds=new Set(),caps=[new Set(),new Set()],mismatch=0;
 for(let r of S.all){let H=[],th2=mul(r.theta,r.theta),th4=mul(th2,th2),H0=sub(Delta,mul(sub(r.x,a),sub(r.x,a)));for(let i=0;i<r.V.length;i++){let w=r.V[i],Bw=dot(b,S.v[w]),P=add(sub(H0,mul(th4,Q(1,4))),mul(th2,Bw)),old=sub(r2,norm2(vsub(r.points[i],C)));ok(eq(P,old));signs++;if(cl?sgn(P)>=0:sgn(P)>0){H.push(w);hitIds.add(key(r,w));if(sgn(Bw)<0)negativeHits++}}
 hits.set(r,H)}
 function account(r){for(let w of hits.get(r))rowHits.add(key(r,w))}
 let M=le(lambda,Q(1))?Q(1):lambda,fine=-1,late=0;
 if(sgn(Delta)>0){ok(W&&eq(Delta,mul(W,W)));for(let i=0;i<S.k;i++)if(le(mul(mul(Q(64),M),S.layers[i].theta),W))fine=i;
 let bad=[];for(let r of S.all)if(r.i<=fine){let beta=div(mul(mul(Q(8),M),mul(r.theta,r.theta)),W),d=abs(sub(r.x,a)),e=abs(sub(d,W));if(le(e,beta)){bad.push(r);account(r);continue}
 if(le(d,W)){ok(hits.get(r).length===r.V.length);for(let w of r.V)fineIds.add(key(r,w))}else ok(hits.get(r).length===0)}
 ok(bad.length<=2);nearFineRows+=bad.length;late=Math.min(S.k,fine+3);
 for(let i=fine+1;i<late;i++){let rs=S.layers[i].rows.filter(r=>hits.get(r).length);ok(rs.length<=10);transitionRows+=rs.length;for(let r of rs)account(r)}
 }
 let top=S.layers[S.k].rows[0];account(top);
 let j=-1;for(let i=late;i<S.k;i++){let rs=S.layers[i].rows.filter(r=>hits.get(r).length);ok(rs.length<=1);if(j<0&&rs.length)j=i}
 if(j>=0){for(let i=j;i<Math.min(S.k,j+2);i++)for(let r of S.layers[i].rows)if(hits.get(r).length)account(r);
 if(j+2<S.k){let imin=j+2,s=0;for(let u=1;u<S.N;u++)if(!le(abs(sub(S.addr[s],a)),abs(sub(S.addr[u],a))))s=u;let L=(s>>imin)<<imin,R=L+(1<<imin);
 let expect=[new Set(),new Set()];for(let i=imin;i<S.k;i++){let bit=(s>>i)&1,u=(s>>(i+1))<<(i+1),r=S.layers[i].rows.find(r=>r.u===u);ok(r);for(let x of S.layers[i].rows)if(hits.get(x).length)ok(x===r);
 let x=div(sub(a,S.addr[u]),r.theta),e=sub(x,Q(16*bit)),h2=mul(r.h,r.h),di=div(Delta,mul(r.theta,r.theta)),E=add(add(di,sub(Q(1),add(mul(r.mp,r.mp),mul(Q(1,4),mul(r.theta,r.theta))))),add(mul(Q(32*bit),sub(r.mp,Q(1))),sub(mul(mul(Q(2),sub(r.mp,Q(16*bit))),e),mul(e,e))));
 ok(le(abs(e),div(h2,Q(200)))&&le(abs(di),div(h2,Q(4096)))&&le(abs(E),mul(Q(12),h2)));if(bit)lateRows1++;else lateRows0++;
 let c=Q(bit?225:1),cnt=0;for(let w of r.V){let Bw=dot(b,S.v[w]),F=add(sub(Bw,c),E),F0=sub(add(di,Bw),add(mul(sub(r.mp,x),sub(r.mp,x)),mul(Q(1,4),mul(r.theta,r.theta))));ok(eq(F,F0));let H=hits.get(r).includes(w),P=sgn(sub(Bw,c))>0;ok(!H||sgn(Bw)>0);if(P)expect[bit].add(key(r,w));if(H!==P){cnt++;ok(le(abs(sub(Bw,c)),mul(Q(12),h2)));}}
 ok(cnt<=100);mismatch+=cnt;wrongCap+=cnt;}
 for(let bit=0;bit<2;bit++)for(let r of S.all)if(r.i>=1&&r.i<S.k){let Lb=r.u+bit*(1<<r.i),Rb=Lb+(1<<r.i),c=Q(bit?225:1);if(Lb<=L&&Rb>=R)for(let w of r.V)if(sgn(sub(dot(b,S.v[w]),c))>0)caps[bit].add(key(r,w))}
 for(let bit=0;bit<2;bit++){ok(caps[bit].size===expect[bit].size);for(let w of caps[bit])ok(expect[bit].has(w));capProxyChecks++}
 }}
 let combined=new Set([...rowHits,...fineIds,...caps[0],...caps[1]]),fn=[...hitIds].filter(w=>!combined.has(w)).length,fp=[...combined].filter(w=>!hitIds.has(w)).length;ok(fn+fp<=mismatch);ok([...rowHits,...fineIds].every(w=>hitIds.has(w)));
 for(let z=0;z<4;z++){let keep=new Set();for(let r of S.all)for(let w of r.V)if(rnd(10)<2+z*2)keep.add(key(r,w));subsetMasks++;let f0=[...hitIds].filter(w=>keep.has(w)&&!combined.has(w)).length,f1=[...combined].filter(w=>keep.has(w)&&!hitIds.has(w)).length;ok(f0+f1<=mismatch);subsetCoverage++}
}
for(let [k,K,sig,orig] of [[3,1n,Q(1,4),false],[4,2n,Q(1,8),false],[5,1n<<8n,Q(1,4),false],[5,1n,Q(1n,16n*8n**5n),true],[6,1n,Q(1,4),false]]){
 let S=build(k,K,sig,orig);stocks++;
 for(let l of [Q(0),Q(1),Q(225),Q(226),div(Q(225),S.v[S.N>>1][0]),Q(300n*S.D),Q(S.B/2n),Q(S.B)]){
 for(let dir of [[Q(1),Q(0)],[Q(-1),Q(0)],S.v[S.N>>1],[neg(S.v[S.N>>1][1]),S.v[S.N>>1][0]]]){
 for(let s of [0,S.N-1,Math.floor(S.N/3),Math.floor(2*S.N/3)]){check(S,S.addr[s],l,dir,Q(0),null);check(S,S.addr[s],l,dir,Q(0),null,true)}
 for(let i of [1,k-1]){let r=S.layers[i].rows[0],W=mul(r.theta,Q(8));check(S,r.x,l,dir,mul(W,W),W);check(S,sub(r.x,W),l,dir,mul(W,W),W);check(S,add(r.x,W),l,dir,mul(W,W),W)}
 }}
 for(let i=0;i<k;i++){let r=S.layers[i].rows[0],theta=r.theta,lambda=mul(mul(theta,theta),Q(1,4)),W=mul(theta,Q(128)),a=add(r.x,W);check(S,a,lambda,S.v[0],mul(W,W),W,true);}
}
// A separate exact finite pair-family sampling control: each bad set has 2 labels,
// each proxy 80 labels; choose witness sample avoiding all bad labels and retaining >=8.
{let n=256,ss=Array.from({length:16},()=>new Set(Array.from({length:n},(_,i)=>i).filter(()=>rnd(5)===0)));
 for(let s=0;s<64;s++){let G=Array.from({length:80},(_,i)=>(s*3+i)%n),bad=new Set([G[s%80],G[(s*7+1)%80]]),H=new Set(G.filter(w=>!bad.has(w)));if(bad.size<2)continue;let witnesses=0;for(let T of ss){let A=G.filter(w=>T.has(w));if(A.length>=8&&A.every(w=>H.has(w)))witnesses++}ok(witnesses>0);robustPairs++;robustSampleWitnesses+=witnesses}
}
console.log(JSON.stringify({assertions,stocks,queries,closed,signs,negativeHits,nearFineRows,transitionRows,lateRows0,lateRows1,wrongCap,capProxyChecks,subsetMasks,subsetCoverage,upperLambdaQueries,robustPairs,robustSampleWitnesses,rowSeparationChecks},null,2));
