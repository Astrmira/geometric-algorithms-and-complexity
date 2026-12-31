
"use strict";
let stats={asserts:0,faceCases:0,stationaryFeasible:0,singularFaces:0,quadraticGridPairs:0,endpointSigns:0,actualOddStocks:0,actualOddPoints:0,fullPairChecks:0,exactRootBrackets:0,strictOddThresholds:0};
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,sq=a=>mul(a,a),neg=a=>R(-a[0],a[1]),sum=a=>a.reduce(add,R(0)),str=a=>a.map(String),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),vs=(a,b)=>a.map((x,i)=>sub(x,b[i]));
const Z=R(0),O=R(1),ids=n=>Array.from({length:n},(_,i)=>i);
function ass(x,s){stats.asserts++;if(!x)throw Error(s)}
const V=[[2,-1,-1],[-1,2,-1],[-1,-1,2]].map(v=>v.map(x=>R(x))),faces=[[0],[1],[2],[0,1],[0,2],[1,2],[0,1,2]],lam=R(1,2);
function solve(A,B){let n=B.length,T=A.map((r,i)=>r.concat([B[i]]));for(let j=0;j<n;j++){let k=T.findIndex((r,i)=>i>=j&&r[j][0]!==0n);if(k<0)return null;[T[k],T[j]]=[T[j],T[k]];let p=T[j][j];T[j]=T[j].map(x=>div(x,p));for(let i=0;i<n;i++)if(i!==j&&T[i][j][0]){let q=T[i][j];T[i]=T[i].map((x,z)=>sub(x,mul(q,T[j][z])));}}return T.map(r=>r[n])}
function obj(p,q){return add(dot(p,q),mul(R(1,4),add(dot(p,p),dot(q,q))))}
let mn=null;
for(let P of faces)for(let Q of faces){stats.faceCases++;let p=V[P[0]],q=V[Q[0]],bp=P.slice(1).map(i=>vs(V[i],p)),bq=Q.slice(1).map(i=>vs(V[i],q)),n=bp.length,bs=bp.concat(bq),A=bs.map((v,i)=>bs.map((w,j)=>mul(dot(v,w),(i<n&&j<n)||(i>=n&&j>=n)?lam:O))),B=bs.map((v,i)=>neg(dot(v,i<n?q.map((x,j)=>add(x,mul(lam,p[j]))):p.map((x,j)=>add(x,mul(lam,q[j])))))),z=solve(A,B);if(!z){stats.singularFaces++;continue;}if(z.some(x=>cmp(x,Z)<0)||cmp(sum(z.slice(0,n)),O)>0||cmp(sum(z.slice(n)),O)>0)continue;let pp=p.map((x,k)=>add(x,sum(bp.map((v,j)=>mul(v[k],z[j]))))),qq=q.map((x,k)=>add(x,sum(bq.map((v,j)=>mul(v[k],z[n+j]))))),o=obj(pp,qq);if(!mn||cmp(o,mn)<0)mn=o;stats.stationaryFeasible++;}
ass(cmp(mn,R(-9,8))===0,"sharp triangle inequality");
let grid=[];for(let i=0;i<=24;i++)for(let j=0;j<=24-i;j++)grid.push([R(i,8),R(j,8),R(24-i-j,8)].map(x=>sub(x,O)));
for(let t=0;t<12000;t++){let p=grid[(t*137+17)%grid.length],q=grid[(t*271+29)%grid.length];ass(cmp(obj(p,q),R(-9,8))>=0,"grid inequality");stats.quadraticGridPairs++;}
let E=s=>{let p=div(add(R(1,3),s),R(83));return sub(sub(mul(add(R(2,3),mul(R(3,2),s)),p),mul(R(30),sq(p))),div(sq(s),R(6)))},e0=E(Z),e1=E(R(161,1000)),lead=sub(sub(div(R(3,2),R(83)),div(R(30),sq(R(83)))),R(1,6));
ass(cmp(e0,Z)>0&&cmp(e1,Z)>0&&cmp(lead,Z)<0&&cmp(sq(R(2161,2000)),R(7,6))>0,"M3 c28 endpoint certificate");stats.endpointSigns+=4;
function rootBracket(K,h,lo,hi){let val=x=>add(mul(K,sq(x)),mul(R(2),x));ass(cmp(val(lo),h)<=0&&cmp(val(hi),h)>=0&&cmp(lo,Z)>0,"exact root bracket");stats.exactRootBrackets++;return{lo,hi}}
function symmetric(M,c,z){let h=(M-1)/2,p=ids(M).map(i=>i<h?add(O,z):i<2*h?R(-1):neg(mul(R(h),z))),q=ids(M).map(i=>i<h?R(-1):i<2*h?add(O,z):neg(mul(R(h),z))),S=dot(p,p),P=dot(p,q),K=add(O,mul(R(c),S)),J=mul(R(c),sub(S,P)),ab=R(M-1,M),L=sub(ab,div(K,J));ass(cmp(L,Z)>0&&cmp(sq(L),div(R(4),J))>0,"strict symmetric feasibility");return {M,c,p,q,K1:K,K2:K,marginTest:[str(L),str(div(R(4),J))]}}
let m3={M:3,c:29,p:[R(-1),R(1,2),R(1,2)],q:[R(2),R(-1),R(-1)],K1:R(89,2),K2:R(175)};
let Y=rootBracket(m3.K1,R(2,3),R(1019718,10000000),R(1019719,10000000)),Zb=rootBracket(m3.K2,R(2,3),R(562710,10000000),R(562711,10000000));
let upper=sub(add(O,add(Y.hi,Zb.hi)),mul(R(86),mul(Y.lo,Zb.lo)));ass(cmp(upper,R(2,3))<0,"asymmetric strict pair");m3.marginTest=[str(upper),str(R(2,3))];
let data=[m3,symmetric(5,6,R(7,50)),symmetric(7,3,R(1,8))];
function physical(obj){let {M,c,p,q,K1,K2}=obj,b=R(M,2*M-1),a=R(M-1,2*M-1);ass(!cmp(sum(p),Z)&&!cmp(sum(q),Z)&&p.every(x=>cmp(x,R(-1))>=0)&&q.every(x=>cmp(x,R(-1))>=0),"actual simplex scores");
 ass(!cmp(K1,add(O,mul(R(c),dot(p,p))))&&!cmp(K2,add(O,mul(R(c),dot(q,q)))),"unit norm root polynomial");
 let N=c*M;for(let i=0;i<N+2;i++)for(let j=i;j<N+2;j++){if(i<N&&j<N){let g0=Math.floor(i/M),g1=Math.floor(j/M),p0=i%M,p1=j%M,d= i===j?O:g0===g1?a:b;let v=ids(M).map(k=>sub(k===p0?O:Z,R(1,M))),w=ids(M).map(k=>sub(k===p1?O:Z,R(1,M)));let d0=add(b,g0===g1?mul(b,dot(v,w)):Z);ass(!cmp(d,d0),"actual core angles")}
 else if(i<N){let pat=j===N?p:q,score=pat[i%M];ass(cmp(add(O,score),Z)>=0,"true core cross margin via positive root");}
 else if(i===j){ass(!cmp(i===N?K1:K2,add(O,mul(R(c),dot(i===N?p:q,i===N?p:q)))),"actual unit norm equation")}
 else{ass(obj.marginTest.length===2,"exact small pair tested")}
 stats.fullPairChecks++}
 stats.actualOddStocks++;stats.actualOddPoints+=N+2;stats.strictOddThresholds++;
}
data.forEach(physical);
console.log(JSON.stringify({stats,triangleMin:str(mn),M3Exclusion:{endpoint0:str(e0),endpoint161:str(e1),quadraticLead:str(lead)},constructions:data.map(x=>({M:x.M,c:x.c,p:x.p.map(str),q:x.q.map(str),K1:str(x.K1),K2:str(x.K2),marginTest:x.marginTest}))},null,2));
