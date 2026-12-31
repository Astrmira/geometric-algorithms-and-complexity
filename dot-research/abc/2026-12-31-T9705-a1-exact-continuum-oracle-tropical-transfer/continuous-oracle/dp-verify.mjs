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


seed=973871;
let I={oracles:0,edges:0,systems:0,constantRejects:0,rootProducts:0,rootCount:0,rootSplits:0,samples:0,failed:0,safe:0,witnessChecks:0,vertexFiniteChecks:0,denseChecks:0,narrowMiss:0,degenerate:0,maxProductDegree:0};
function tr(p){while(p.length>1&&eq(p.at(-1),Z))p.pop();return p.length?p:[Z]}
function pzero(p){return p.length===1&&eq(p[0],Z)}
function pd(p){return tr(p.slice(1).map((x,i)=>mul(x,q(i+1))))}
function pa(a,b){return tr(Array.from({length:Math.max(a.length,b.length)},(_,i)=>add(a[i]??Z,b[i]??Z)))}
function pn(a){return a.map(neg)}
function ps(a,b){return pa(a,pn(b))}
function sc(a,c){return tr(a.map(x=>mul(x,c)))}
function pm(a,b){let r=Array(a.length+b.length-1).fill(Z);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]=add(r[i+j],mul(a[i],b[j]));return tr(r)}
function ev(p,t){let v=Z;for(let i=p.length-1;i>=0;i--)v=add(mul(v,t),p[i]);return v}
function prim(p){if(pzero(p))return p;let D=1n;for(let a of p)D=D/gcd(D,a[1])*a[1];let I=p.map(a=>a[0]*(D/a[1])),g=0n;for(let v of I)if(v)g=gcd(g,v);return tr(I.map(x=>q(x/g)))}
function divrem(a,b){ck(!pzero(b),"polynomial divisor");let r=a.slice(),Q=Array(Math.max(1,a.length-b.length+1)).fill(Z);while(!pzero(r)&&r.length>=b.length){let k=r.length-b.length,f=div(r.at(-1),b.at(-1));Q[k]=f;for(let i=0;i<b.length;i++)r[i+k]=sub(r[i+k],mul(f,b[i]));tr(r)}return{Q:tr(Q),R:tr(r)}}
function pgcd(a,b){a=prim(a);b=prim(b);while(!pzero(b)){let r=prim(divrem(a,b).R);a=b;b=r}return a}

function choose(n,k){if(k<0||k>n)return 0n;let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v}
function bern(p){let n=p.length-1;return Array.from({length:n+1},(_,j)=>{let s=Z;for(let i=0;i<=j;i++)s=add(s,mul(p[i],q(choose(j,i),choose(n,i))));return s})}
function filterConditions(C){let out=[];for(let [p,s] of C){let B=bern(p),negOrZero=B.every(x=>cmp(x,Z)<=0),posOrZero=B.every(x=>cmp(x,Z)>=0),hasPos=B.some(x=>cmp(x,Z)>0),hasNeg=B.some(x=>cmp(x,Z)<0);
 if(negOrZero&&(s||hasNeg))return null; // in open interval, all Bernstein weights positive
 if(posOrZero&&(!s||hasPos))continue;
 out.push([p,s])
 }return out
}
function rootsamples(polys){let fs=[];for(let p of polys)if(p.length>1){
 p=prim(divrem(p,pgcd(p,pd(p))).Q);
 while(p.length>1&&eq(ev(p,Z),Z))p=prim(divrem(p,[Z,O]).Q);
 while(p.length>1&&eq(ev(p,O),Z))p=prim(divrem(p,[q(-1),O]).Q);
 if(p.length===1)continue;
 let next=[];for(let f of fs){if(p.length===1){next.push(f);continue}let g=pgcd(p,f);if(g.length===1){next.push(f);continue}
 let u=prim(divrem(f,g).Q);if(u.length>1)next.push(u);next.push(prim(g));p=prim(divrem(p,g).Q)}
 if(p.length>1)next.push(p);fs=next
 }
 if(!fs.length)return[q(1,2)];I.rootProducts++;let degree=fs.reduce((s,p)=>s+p.length-1,0);I.maxProductDegree=Math.max(I.maxProductDegree,degree);
 let chains=fs.map(P=>{let st=[P,prim(pd(P))];while(true){let r=prim(pn(divrem(st.at(-2),st.at(-1)).R));if(pzero(r))break;st.push(r)}return st});
 function varAt(t){let total=0;for(let st of chains){let last=0;for(let p of st){let s=cmp(ev(p,t),Z);if(!s)continue;if(last&&last!==s)total++;last=s}}return total}
 function nonroot(t){return fs.every(p=>!eq(ev(p,t),Z))}
 let count=varAt(Z)-varAt(O);ck(count>=0,"Sturm count");I.rootCount+=count;if(!count)return[q(1,2)];
 let out=[];
 function split(a,b,c){if(c===0)return;if(c===1&&cmp(a,Z)>0&&cmp(b,O)<0){out.push([a,b]);return}
  let m=div(add(a,b),q(2));if(!nonroot(m)){let found=false;for(let i=1;i<=degree+2;i++){m=add(a,mul(sub(b,a),q(degree+2+i,3*(degree+2))));if(nonroot(m)){found=true;break}}ck(found,"nonroot middle split")}
  let left=varAt(a)-varAt(m),right=varAt(m)-varAt(b);ck(left>=0&&right>=0&&left+right===c,"Sturm subdivision");I.rootSplits++;split(a,m,left);split(m,b,right)
 }
 split(Z,O,count);ck(out.length===count,"each distinct root isolated");let samples=[div(out[0][0],q(2))];for(let i=1;i<out.length;i++){ck(cmp(out[i-1][1],out[i][0])<=0,"root bracket order");samples.push(div(add(out[i-1][1],out[i][0]),q(2)))}samples.push(div(add(out.at(-1)[1],O),q(2)));ck(samples.every(t=>cmp(t,Z)>0&&cmp(t,O)<0&&nonroot(t)),"interior nonroot samples");return samples
}
function ori(a,b,c){let x=vsub(b,a),y=vsub(c,a);return cmp(sub(mul(x[0],y[1]),mul(x[1],y[0])),Z)}
function lex(a,b){return cmp(a[0],b[0])||cmp(a[1],b[1])}
function hull(P){let ids=Array.from({length:P.length},(_,i)=>i).sort((i,j)=>lex(P[i],P[j])),u=ids.filter((i,j)=>!j||lex(P[ids[j-1]],P[i]));if(u.length<3)return u.map(i=>P[i]);let lo=[],hi=[];for(let i of u){while(lo.length>1&&ori(P[lo.at(-2)],P[lo.at(-1)],P[i])<=0)lo.pop();lo.push(i)}for(let i of u.slice().reverse()){while(hi.length>1&&ori(P[hi.at(-2)],P[hi.at(-1)],P[i])<=0)hi.pop();hi.push(i)}return lo.slice(0,-1).concat(hi.slice(0,-1)).map(i=>P[i])}
function inv(w){return scale(w,div(O,dot(w,w)))}
function dotP(v,f){return f.reduce((s,x,i)=>pa(s,sc(x,v[i])),[Z])}
function normP(v){return v.reduce((s,x)=>pa(s,pm(x,x)),[Z])}
function* acts(C){yield[];for(let i=0;i<C.length;i++){yield[C[i]];for(let j=0;j<i;j++)yield[C[j],C[i]]}}
function oracle(W,S,lambda,edgeOnly=null){I.oracles++;let P=hull(W.concat([zero(2)])),C=S.map(w=>({u:scale(w,q(2)),b:O})),r=mul(lambda,lambda),A=div(r,sub(r,O)),B=div(r,mul(sub(r,O),sub(r,O)));
 if(P.length<=2){I.degenerate++;for(let w of P)if(!eq(dot(w,w),Z)){let disk0=disk(inv(w),r),v=project(C,disk0.a);if(cmp(v.d2,disk0.r2)<0){I.failed++;return{w,Q:v.x}}}I.safe++;return null}
 for(let e=0;e<P.length;e++){let a=P[e],b=P[(e+1)%P.length];if(edgeOnly&&!(lex(a,edgeOnly[0])===0&&lex(b,edgeOnly[1])===0||lex(a,edgeOnly[1])===0&&lex(b,edgeOnly[0])===0))continue;
 let w=a.map((x,i)=>[x,sub(b[i],x)]),N=normP(w);I.edges++;
 for(let J of acts(C)){I.systems++;let U=J.map(x=>x.u),G=gram(J),rhs=U.map(u=>ps(sc(dotP(u,w),A),N)),L=[];
  if(J.length){let cols=[];for(let k=0;k<3;k++){let sol=solve(G,rhs.map(p=>p[k]??Z));if(!sol){cols=[];break}cols.push(sol)}if(!cols.length)continue;L=J.map((_,i)=>tr(cols.map(v=>v[i])))}
  let Q=w.map((x,i)=>U.reduce((s,u,j)=>ps(s,sc(L[j],u[i])),sc(x,A))),delta=w.map((x,i)=>ps(sc(x,A),Q[i])),margin=ps(sc(N,B),normP(delta)),conditions=[[N,true],...L.map(p=>[p,false]),...C.map(c=>[ps(N,dotP(c.u,Q)),false]),[margin,true]];
  let pass=(p,strict,x)=>strict?cmp(ev(p,x),Z)>0:cmp(ev(p,x),Z)>=0;
  let reduced=filterConditions(conditions);if(!reduced){I.constantRejects++;continue}
  let samples=rootsamples(reduced.map(([p])=>p));for(let t of samples){I.samples++;if(conditions.every(([p,s])=>pass(p,s,t))){
    let W0=w.map(p=>ev(p,t)),Q0=Q.map(p=>div(ev(p,t),ev(N,t))),p=inv(W0);ck(feasible(C,Q0)&&cmp(dot(Q0,Q0),mul(r,dot(vsub(Q0,p),vsub(Q0,p))))>0,"exact rational continuum witness");I.witnessChecks++;I.failed++;return{w:W0,Q:Q0,t,edge:[a,b]}
  }}
 }
 }
 I.safe++;return null
}
function finiteSafe(W,S,lambda){let C=S.map(w=>({u:scale(w,q(2)),b:O})),r=mul(lambda,lambda);for(let w of W){I.vertexFiniteChecks++;if(dotThreshold(C,inv(w),r))return false}return true}
function dense(W,S,lambda,steps){let C=S.map(w=>({u:scale(w,q(2)),b:O})),r=mul(lambda,lambda),P=hull(W.concat([zero(2)]));for(let i=0;i<P.length;i++)for(let j=0;j<=steps;j++){let w=vadd(scale(P[i],q(j,steps)),scale(P[(i+1)%P.length],q(steps-j,steps)));if(eq(dot(w,w),Z))continue;I.denseChecks++;if(dotThreshold(C,inv(w),r))return true}return false}

let DP={stocks:0,degenerate:0,extremeVertices:0,pairEdges:0,shortestArcs:0,exhaustiveMasks:0,interiorGap:0,fullVerification:0};
function optExtreme(W,lambda){let P=hull(W.concat([zero(2)])),E=P.map((w,i)=>({w,i})).filter(x=>!eq(dot(x.w,x.w),Z)),n=E.length;DP.extremeVertices+=n;
 if(P.length<=2){DP.degenerate++;for(let e of E)if(!oracle(W,[e.w],lambda))return[e.w];return E.map(x=>x.w)}
 let cache=new Map();
 function arc(i,j){let a=i%n,b=j%n;if(a===b)return !oracle(W,[E[a].w],lambda);let pair=[Math.min(a,b),Math.max(a,b)],k=E[a].i,end=E[b].i;
  while(k!==end){let id=pair.join(",")+":"+k;if(!cache.has(id)){DP.pairEdges++;cache.set(id,!oracle(W,[E[a].w,E[b].w],lambda,[P[k],P[(k+1)%P.length]]))}if(!cache.get(id))return false;k=(k+1)%P.length}return true
 }
 let best=null;for(let i=0;i<n;i++){let d=Array(n+1).fill(Infinity),prev=Array(n+1).fill(-1);d[0]=0;
 for(let a=0;a<n;a++)if(d[a]<Infinity)for(let b=a+1;b<=n;b++)if(d[a]+1<d[b]&&arc(i+a,i+b)){d[b]=d[a]+1;prev[b]=a}
 ck(Number.isFinite(d[n]),"cycle path exists");if(!best||d[n]<best.length){let p=n,S=[];while(p>0){p=prev[p];S.push(E[(i+p)%n].w)}best=S.reverse();DP.shortestArcs+=best.length}
 }ck(!oracle(W,best,lambda),"independent whole completion DP selected coverage");DP.fullVerification++;return best
}
function exhaustive(W,C,lambda,bound){for(let k=1;k<bound;k++)for(let mask=1;mask<(1<<C.length);mask++){let s=C.filter((_,i)=>mask&(1<<i));if(s.length!==k)continue;DP.exhaustiveMasks++;if(!oracle(W,s,lambda))return k}return bound}
let records=[];
for(let k of [q(4,5)]){let delta=sub(O,mul(k,k)),B=div(q(2),delta),D=mul(q(3),B),W=[[Z,D],[Z,neg(D)],[O,B],[O,neg(B)],[q(-1),B],[q(-1),neg(B)]],Wp=W.concat([[O,Z],[q(-1),Z]]),lambda=div(O,k),S=optExtreme(Wp,lambda);ck(S.length===6,"extreme completion six");let E=hull(Wp.concat([zero(2)])).filter(w=>!eq(dot(w,w),Z));ck(exhaustive(Wp,E,lambda,S.length)===S.length,"exact independent extreme optimum exhaustive");let T=[Wp[0],Wp[1],Wp[6],Wp[7]];ck(!oracle(Wp,T,lambda),"interior candidate continuum optimum4 witness");ck(exhaustive(Wp,Wp,lambda,4)===4,"independent all-candidate lower4");DP.interiorGap++;DP.stocks++;records.push({kind:"interior-gap",lambda:lambda.map(String),extreme:6,unrestricted:4})}
for(let b=0;b<6;b++){let W=[];for(let i=0;i<4+b%3;i++){let x=b===0?q(0):q(rnd(13)-6,3),y=q(rnd(13)-6,3);if(b===1)x=q(rnd(7)+1);if(eq(x,Z)&&eq(y,Z))y=O;if(!W.some(v=>eq(v[0],x)&&eq(v[1],y)))W.push([x,y])}
 let lambda=[q(3,2),q(2),q(4)][b%3],S=optExtreme(W,lambda),E=hull(W.concat([zero(2)])).filter(w=>!eq(dot(w,w),Z));ck(exhaustive(W,E,lambda,S.length)===S.length,"independent exact extreme DP optimum");DP.stocks++;records.push({kind:"mixed",n:W.length,extreme:E.length,selected:S.length})
}
console.log(JSON.stringify({DP,I,assertions,records},null,2));
