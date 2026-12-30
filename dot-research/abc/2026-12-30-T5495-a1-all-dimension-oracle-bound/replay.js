'use strict';
const result=(()=>{
/* Global unequal-margin transportation inequality, exact finite audit. */
let stats={asserts:0,rootEnclosures:0,signTests:0,cyclicStocks:0,cyclicFacets:0,cyclicSupportChecks:0,facetSamples:0,vertexExposures:0,physicalLabels:0,cubeStocks:0,cubeTargets:0,cubeFaces:0,predicateChecks:0,acceptedFaces:0,projectionChecks:0,locatorBuilds:0,locatorCells:0,locatorQueries:0,locatorSigns:0,actualMonomialQueries:0,actualMonomialCertificates:0};
const assert=(x,m)=>{stats.asserts++;if(!x)throw Error(m||"assert")},B=BigInt,abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a},R=(n,d=1n)=>{n=B(n);d=B(d);assert(d!==0n);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,[-b[0],b[1]]),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>{let z=a[0]*b[1]-a[1]*b[0];return z<0n?-1:z>0n?1:0},sq=a=>mul(a,a),Z=R(0),O=R(1),sum=a=>a.reduce(add,Z),sumI=a=>a.reduce((s,x)=>s+x,0n),range=n=>Array.from({length:n},(_,i)=>i);

function isqrt(n){assert(n>=0n);if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)/2n;if(y>=x){assert(x*x<=n&&(x+1n)*(x+1n)>n);return x}x=y}}
const D=1n<<160n;
function sqrtBounds(a){assert(a[0]>=0n);let k=isqrt(a[0]*D*D/a[1]),l=R(k,D),h=R(k+1n,D);assert(cmp(sq(l),a)<=0&&cmp(sq(h),a)>0);stats.rootEnclosures++;return[l,h]}
const I=a=>[a,a],Iadd=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])],Ineg=a=>[[-a[1][0],a[1][1]],[-a[0][0],a[0][1]]],Isub=(a,b)=>Iadd(a,Ineg(b)),imin=a=>a.reduce((p,q)=>cmp(p,q)<=0?p:q),imax=a=>a.reduce((p,q)=>cmp(p,q)>=0?p:q),Imul=(a,b)=>{let x=[mul(a[0],b[0]),mul(a[0],b[1]),mul(a[1],b[0]),mul(a[1],b[1])];return [imin(x),imax(x)]},Idiv=(a,b)=>{assert(cmp(b[0],Z)>0);return Imul(a,[div(O,b[1]),div(O,b[0])])},Isqrt=a=>{assert(cmp(a[0],Z)>=0);return [sqrtBounds(a[0])[0],sqrtBounds(a[1])[1]]},Iscale=(a,b)=>Imul(a,I(b)),Ione=I(O),Izero=I(Z),Isq=a=>Imul(a,a),sign=a=>{stats.signTests++;return cmp(a[0],Z)>0?1:cmp(a[1],Z)<0?-1:0},ser=x=>x.map(String),iser=x=>x.map(ser);



const V=a=>a.map(x=>R(x)),VA=(a,b)=>a.map((x,i)=>add(x,b[i])),VS=(a,b)=>a.map((x,i)=>sub(x,b[i])),SC=(a,s)=>a.map(x=>mul(x,s)),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),norm=a=>dot(a,a),sgn=x=>cmp(x,Z),neg=a=>[-a[0],a[1]],eqv=(a,b)=>a.every((x,i)=>cmp(x,b[i])===0),zeroV=d=>range(d).map(()=>Z),Ivec=a=>a.map(I),sumIvl=a=>a.reduce(Iadd,Izero),IDot=(a,b)=>sumIvl(a.map((x,i)=>Imul(x,b[i]))),IVA=(a,b)=>a.map((x,i)=>Iadd(x,b[i])),ISC=(a,s)=>a.map(x=>Imul(x,s)),unitI=a=>{let n=sqrtBounds(norm(a));return a.map(x=>Idiv(I(x),n))};
function choose(n,k){let a=[],out=[];function f(i){if(a.length===k){out.push(a.slice());return}for(let j=i;j<=n-k+a.length;j++){a.push(j);f(j+1);a.pop()}}f(0);return out}
function poly(a,b){let p=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)p[i+j]+=a[i]*b[j];return p}
function ev(p,t){return p.reduceRight((q,a)=>q*t+a,0n)}
function moment(d,n){let P=range(n).map(j=>range(d).map(i=>R(B(j+1)**B(i+1)))),mean=range(d).map(i=>div(sum(P.map(v=>v[i])),R(n))),Q=P.map(v=>VS(v,mean));for(let i=0;i<n;i++){let primitive=poly([B(-i-1),1n],[B(-i-1),1n]);for(let j=0;j<n;j++)assert((ev(primitive,B(j+1))===0n)===(i===j));stats.vertexExposures++;assert(sgn(norm(Q[i]))>0);let u=SC(Q[i],div(O,norm(Q[i])));assert(eqv(Q[i],SC(u,div(O,norm(u)))));stats.physicalLabels++}return {P,Q,mean}}
function E(p,n,c2){let u=unitI(p),N=unitI(n),c=sqrtBounds(c2),a=IDot(u,N),ca=Imul(c,a),rho=Isub(Isqrt(Iadd(Isub(Ione,I(c2)),Imul(I(c2),Isq(a)))),ca),e=IVA(ISC(u,c),ISC(N,rho)),len=Isub(IDot(e,e),Ione);assert(cmp(len[0],Z)<=0&&cmp(len[1],Z)>=0&&sign(rho)>0&&sign(a)>0);return {e,val:Isub(IDot(e,Ivec(p)),Imul(c,sqrtBounds(norm(p))))}}
let cyclic=[];
for(let [d,n] of [[2,12],[3,15],[4,20],[4,40],[5,24],[6,20],[6,36],[7,24],[8,24],[8,40]]){
let {P,Q,mean}=moment(d,n),k=Math.floor(d/2),odd=d%2,pairs=Math.floor((n-odd)/2),F=choose(pairs,k),samples=[];
for(let a of F){let ids=a.flatMap(j=>[2*j+odd,2*j+odd+1]);if(odd)ids=[0,...ids];assert(ids.length===d);let f=ids.reduce((p,i)=>poly(p,[B(-i-1),1n]),[1n]);assert(f.length===d+1&&f.at(-1)===1n);let cnt=0;for(let j=0;j<n;j++){let b=ev(f,B(j+1));assert(b>=0n&&((b===0n)===ids.includes(j)));if(!b)cnt++;stats.cyclicSupportChecks++}
assert(cnt===d);stats.cyclicFacets++;if(samples.length<3||a===F.at(-1)){let normal=f.slice(1).map(x=>R(-x)),p=SC(ids.map(i=>Q[i]).reduce(VA,zeroV(d)),R(1,d)),h=dot(normal,p);assert(sgn(h)>0&&Q.every(v=>cmp(dot(normal,v),h)<=0));let e=E(p,normal,R(9,25));assert(sign(e.val)>0);samples.push({ids,poly:f.map(String),normal:normal.map(ser),h:ser(h),p:p.map(ser),value:iser(e.val)});stats.facetSamples++}}
stats.cyclicStocks++;cyclic.push({d,n,pairs,facets:F.length,mean:mean.map(ser),samples})}
// Independent raw sign of rational A+B sqrt(h2/den), then sign-polynomial classifier (degree <=2).
function radSign(A,B,H){let a=sgn(A),b=sgn(B);if(!b||!sgn(H))return a;if(!a||a===b)return b;let q=cmp(sq(A),mul(sq(B),H));return !q?0:q>0?a:b}
function polySign(A,B,h2,den){let a=sgn(A),b=sgn(B),q=sgn(sub(mul(sq(A),den),mul(h2,sq(B))));return [a,b,q,(!b?a:!a||a===b?b:!q?0:q>0?a:b)]}
function vcmp(A,B,C,D){let d=sub(A,C),bs=cmp(B,D),ds=sgn(d);if(!ds)return -bs;if(!bs)return ds;if(ds!==bs)return ds;let e=sub(sub(B,D),sq(d));if(sgn(e)===ds||!sgn(e)&&!sgn(D)){if(cmp(sq(e),mul(R(4),mul(sq(d),D)))===0&&(ds>0||cmp(D,sq(d))>=0))return 0}let v=Isub(Isub(I(A),sqrtBounds(B)),Isub(I(C),sqrtBounds(D))),s=sign(v);assert(s!==0);return s}
function cubeFaces(d){let F=[];for(let i=0;i<3**d;i++){let x=i,a=[];for(let j=0;j<d;j++){a.push(x%3-1);x=Math.floor(x/3)}if(a.some(k=>k))F.push(a)}return F}
function cubeProject(w,c2){stats.projectionChecks++;let u=SC(w,div(O,norm(w))),alpha=sub(O,c2),cen=SC(u,div(O,alpha)),r2=div(mul(c2,norm(u)),sq(alpha)),absC=cen.map(x=>[abs(x[0]),x[1]]),L=sum(absC);let p=cen;if(cmp(L,R(1,2))>0){let S=absC.slice().sort((a,b)=>cmp(b,a)),tau=null;for(let k=1;k<=S.length;k++){let x=div(sub(sum(S.slice(0,k)),R(1,2)),R(k));if(cmp(x,S[k-1])<0&&(k===S.length||cmp(x,S[k])>=0)){tau=x;break}}assert(tau!==null);p=cen.map((x,i)=>cmp(absC[i],tau)>0?mul(R(sgn(x)),sub(absC[i],tau)):Z);assert(cmp(sum(p.map(x=>[abs(x[0]),x[1]])),R(1,2))===0)}
return cmp(norm(VS(p,cen)),r2)>=0}
let seed=227199;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
let cubes=[];
for(let d=2;d<=7;d++){let F=cubeFaces(d),c2=[R(9,25),R(1,2),R(25,36)][d%3],vertices=range(1<<d).map(i=>V(range(d).map(j=>i&(1<<j)?1:-1))),queries=[];
for(let i=0;i<d;i++){queries.push(range(d).map(j=>R(i===j?1:0)));queries.push(range(d).map(j=>R(i===j?-1:0)))}
for(let i=0;i<20;i++){let q=range(d).map(()=>R(rnd(13)-6,rnd(5)+1));if(sgn(norm(q)))queries.push(q)}let valid=0;
for(let w of queries){let best=[Z,Z],found=0,theta=mul(R(1,2),mul(sub(O,c2),norm(w)));for(let z of F){stats.cubeFaces++;let p=V(z),h2=norm(p),wu=w.map((a,i)=>z[i]===0?a:Z),wp=VS(w,wu),den=sub(mul(c2,norm(w)),norm(wu));if(sgn(den)<=0)continue;let H=div(h2,den),ok=true;for(let i=0;i<d;i++){for(let a of [-1,1]){let A=sub(mul(R(a),p[i]),O),B=mul(R(a),wu[i]),s=polySign(A,B,h2,den);assert(s[3]===radSign(A,B,H));stats.predicateChecks++;if(s[3]>0)ok=false}}if(!ok)continue;
for(let v of vertices){let x=VS(v,p),A=neg(dot(p,x)),B=dot(wp,x),s=polySign(A,B,h2,den);assert(s[3]===radSign(A,B,H));stats.predicateChecks++;if(s[3]>0){ok=false;break}}
if(!ok)continue;let A=dot(w,p),D=mul(h2,den),a=sub(A,theta),res=sgn(a)>=0&&cmp(sq(a),D)>=0;assert((vcmp(A,D,theta,Z)>=0)===res);stats.predicateChecks++;assert(vcmp(A,D,Z,Z)>=0);if(vcmp(A,D,best[0],best[1])>0)best=[A,D];found++;stats.acceptedFaces++;}
let good=vcmp(best[0],best[1],theta,Z)>=0;assert(good===cubeProject(w,c2));if(good)valid++;stats.cubeTargets++}stats.cubeStocks++;cubes.push({d,faces:F.length,vertices:vertices.length,targets:queries.length,valid})}
// General rational affine cylindrical locator, independently sample/query sign vectors including ties.
function canon(a){let l=a.reduce((s,x)=>s*x[1]/gcd(s,x[1]),1n),v=a.map(x=>x[0]*(l/x[1])),g=v.reduce((s,x)=>gcd(s,x),0n);if(g===0n)return "0";if(v.find(x=>x!==0n)<0n)g=-g;return v.map(x=>x/g).join(",")}
function ae(a,x){return add(a[0],dot(a.slice(1),x))}
function build(forms,d){stats.locatorBuilds++;if(d===0){let leaf={sample:[],label:forms.map(a=>sgn(a[0])).join(",")};stats.locatorCells++;return {leaves:[leaf],locate:()=>leaf}}
let graphs=[],proj=[];for(let a of forms){let z=a[d];if(!sgn(z)){proj.push(a.slice(0,d));continue}graphs.push(a.slice(0,d).map(x=>div(neg(x),z)))}
for(let i=0;i<graphs.length;i++)for(let j=i+1;j<graphs.length;j++)proj.push(VS(graphs[i],graphs[j]));
proj=[...new Map(proj.map(a=>[canon(a),a])).values()].filter(a=>canon(a)!=="0");
let base=build(proj,d-1),leaves=[];
for(let cell of base.leaves){let arr=graphs.map(a=>({a,h:ae(a,cell.sample)})).sort((a,b)=>cmp(a.h,b.h)),G=[];for(let a of arr)if(!G.length||cmp(a.h,G.at(-1).h)!==0)G.push(a);
let kids=[];for(let k=0;k<=2*G.length;k++){let y;if(!G.length)y=Z;else if(k===0)y=sub(G[0].h,O);else if(k===2*G.length)y=add(G.at(-1).h,O);else if(k%2)y=G[(k-1)/2].h;else y=div(add(G[k/2-1].h,G[k/2].h),R(2));let sample=[...cell.sample,y],leaf={sample,label:forms.map(a=>sgn(ae(a,sample))).join(",")};kids.push(leaf);leaves.push(leaf);stats.locatorCells++}cell.G=G;cell.kids=kids}
return {leaves,locate:x=>{let y=x.slice(0,d-1),z=x[d-1],cell=base.locate(y),G=cell.G,lo=0,hi=G.length;while(lo<hi){let j=(lo+hi)>>1,v=ae(G[j].a,y);if(cmp(v,z)<0)lo=j+1;else hi=j}let k=2*lo;if(lo<G.length&&cmp(ae(G[lo].a,y),z)===0)k++;return cell.kids[k]}}}
let locator=[];
for(let d=1;d<=4;d++){for(let j=0;j<5;j++){let n=d>=4?3:d>=3?4:6,forms=range(n).map(()=>range(d+1).map(()=>R(rnd(7)-3)));forms.push(forms[0].map(x=>mul(x,R(2))));let L=build(forms,d),Q=[...L.leaves.slice(0,60).map(x=>x.sample),...range(100).map(()=>range(d).map(()=>R(rnd(13)-6,rnd(3)+1)))];for(let x of Q){let s=forms.map(a=>sgn(ae(a,x))).join(","),got=L.locate(x).label;assert(s===got);stats.locatorQueries++;stats.locatorSigns+=forms.length}locator.push({d,forms:n+1,cells:L.leaves.length,queries:Q.length})}}
// Genuine monomial image of the scalar line vertex certificate form; directions ±.
let Mforms=[[0,1,0,0,0],[0,0,1,0,0],[0,1,-1,0,0],[0,-1,-1,0,0],[0,0,[16,25],-2,1],[0,0,[16,25],2,1]].map(a=>a.map(x=>Array.isArray(x)?R(...x):R(x)));
let ML=build(Mforms,4);
for(let j=-100;j<=100;j++){if(!j)continue;let w=R(j,17),x=[w,sq(w),mul(w,sq(w)),sq(sq(w))],label=ML.locate(x).label;assert(label===Mforms.map(a=>sgn(ae(a,x))).join(","));let s=label.split(',').map(Number),valid=(s[2]>=0&&s[4]>=0)||(s[3]>=0&&s[5]>=0);assert(valid===(cmp([abs(w[0]),w[1]],R(2,5))<=0));stats.actualMonomialQueries++;if(valid)stats.actualMonomialCertificates++}
return {stats,cyclic,cubes,locator,monomialCells:ML.leaves.length};
})();
console.log(JSON.stringify(result));