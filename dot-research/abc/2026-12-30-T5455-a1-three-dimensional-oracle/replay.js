'use strict';
const result=(()=>{
/* Global unequal-margin transportation inequality, exact finite audit. */
let stats={asserts:0,rootEnclosures:0,signTests:0,hulls:0,facets:0,edges:0,vertices:0,eligibleFaces:0,arcs:0,incidences:0,zeroIncidences:0,positiveIncidences:0,featureQueries:0,featureCandidateTests:0,acceptedFeatures:0,multipleFeatures:0,positiveTargets:0,projectionChecks:0,projectionCandidates:0,arcEquationChecks:0,arcMonotonicChecks:0,zeroRadialChecks:0};
const assert=(x,m)=>{stats.asserts++;if(!x)throw Error(m||"assert")},B=BigInt,abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a},R=(n,d=1n)=>{n=B(n);d=B(d);assert(d!==0n);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,[-b[0],b[1]]),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>{let z=a[0]*b[1]-a[1]*b[0];return z<0n?-1:z>0n?1:0},sq=a=>mul(a,a),Z=R(0),O=R(1),sum=a=>a.reduce(add,Z),sumI=a=>a.reduce((s,x)=>s+x,0n),range=n=>Array.from({length:n},(_,i)=>i);

function isqrt(n){assert(n>=0n);if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)/2n;if(y>=x){assert(x*x<=n&&(x+1n)*(x+1n)>n);return x}x=y}}
const D=1n<<160n;
function sqrtBounds(a){assert(a[0]>=0n);let k=isqrt(a[0]*D*D/a[1]),l=R(k,D),h=R(k+1n,D);assert(cmp(sq(l),a)<=0&&cmp(sq(h),a)>0);stats.rootEnclosures++;return[l,h]}
const I=a=>[a,a],Iadd=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])],Ineg=a=>[[-a[1][0],a[1][1]],[-a[0][0],a[0][1]]],Isub=(a,b)=>Iadd(a,Ineg(b)),imin=a=>a.reduce((p,q)=>cmp(p,q)<=0?p:q),imax=a=>a.reduce((p,q)=>cmp(p,q)>=0?p:q),Imul=(a,b)=>{let x=[mul(a[0],b[0]),mul(a[0],b[1]),mul(a[1],b[0]),mul(a[1],b[1])];return [imin(x),imax(x)]},Idiv=(a,b)=>{assert(cmp(b[0],Z)>0);return Imul(a,[div(O,b[1]),div(O,b[0])])},Isqrt=a=>{assert(cmp(a[0],Z)>=0);return [sqrtBounds(a[0])[0],sqrtBounds(a[1])[1]]},Iscale=(a,b)=>Imul(a,I(b)),Ione=I(O),Izero=I(Z),Isq=a=>Imul(a,a),sign=a=>{stats.signTests++;return cmp(a[0],Z)>0?1:cmp(a[1],Z)<0?-1:0},ser=x=>x.map(String),iser=x=>x.map(ser);


const V=a=>a.map(x=>R(x)),VA=(a,b)=>a.map((x,i)=>add(x,b[i])),VS=(a,b)=>a.map((x,i)=>sub(x,b[i])),SC=(a,s)=>a.map(x=>mul(x,s)),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),norm=a=>dot(a,a),cr=(a,b)=>[sub(mul(a[1],b[2]),mul(a[2],b[1])),sub(mul(a[2],b[0]),mul(a[0],b[2])),sub(mul(a[0],b[1]),mul(a[1],b[0]))],neg=a=>a.map(x=>[-x[0],x[1]]),sgn=x=>cmp(x,Z),key=a=>a.map(x=>x.join("/")).join(","),eqv=(a,b)=>a.every((x,i)=>cmp(x,b[i])===0),zeroV=V([0,0,0]);
const IDot=(a,b)=>sumIvl(a.map((x,i)=>Imul(x,b[i]))),sumIvl=a=>a.reduce(Iadd,Izero),IVA=(a,b)=>a.map((x,i)=>Iadd(x,b[i])),ISC=(a,s)=>a.map(x=>Imul(x,s)),unitI=a=>{let n=sqrtBounds(norm(a));return a.map(x=>Idiv(I(x),n))},Ivec=a=>a.map(I);
function qsign(a,b,s2){let x=sgn(a),y=sgn(b);if(!y||!sgn(s2))return x;if(!x||x===y)return y;let c=cmp(sq(a),mul(sq(b),s2));return c===0?0:c>0?x:y}
function valueCmp(A,B,C,D){let d=sub(A,C),bs=cmp(B,D),ds=sgn(d);if(!ds)return -bs;if(!bs)return ds;if(ds!==bs)return ds;let e=sub(sub(B,D),sq(d));if(sgn(e)===ds||!sgn(e)&&!sgn(D)){if(cmp(sq(e),mul(R(4),mul(sq(d),D)))===0&&(ds>0||cmp(D,sq(d))>=0))return 0}
let out=Isub(Isub(I(A),sqrtBounds(B)),Isub(I(C),sqrtBounds(D))),s=sign(out);assert(s!==0,"radical compare");return s}
const valCmp=(a,b)=>valueCmp(a[0],a[1],b[0],b[1]);
function choose(n,k){let a=[],out=[];function f(i){if(a.length===k){out.push(a.slice());return}for(let j=i;j<=n-k+a.length;j++){a.push(j);f(j+1);a.pop()}}f(0);return out}
function solve(A,b){let n=A.length,M=A.map((v,i)=>[...v,b[i]]);for(let i=0;i<n;i++){let j=i;while(j<n&&!sgn(M[j][i]))j++;if(j===n)return null;[M[i],M[j]]=[M[j],M[i]];let q=M[i][i];M[i]=M[i].map(v=>div(v,q));for(let j=0;j<n;j++)if(j!==i){let q=M[j][i];if(sgn(q))M[j]=M[j].map((v,k)=>sub(v,mul(q,M[i][k])))}}return M.map(v=>v[n])}
function projectU(w,U){if(!U.length)return zeroV;let G=U.map(a=>U.map(b=>dot(a,b))),x=solve(G,U.map(a=>dot(a,w)));assert(x!==null);return U.reduce((p,a,i)=>VA(p,SC(a,x[i])),zeroV)}
function canonical(n,h){let A=[...n,h],l=A.reduce((s,x)=>s*x[1]/gcd(s,x[1]),1n),v=A.map(x=>x[0]*(l/x[1])),g=v.reduce((s,x)=>gcd(s,x),0n);return v.map(x=>x/g).join(",")}
function rankBasis(P){let U=[];for(let p of P){if(norm(VS(p,projectU(p,U)))[0]!==0n)U.push(p);if(U.length===3)break}return U}
function hull(P){stats.hulls++;let C=[...new Map([...P,zeroV].map(v=>[key(v),v])).values()],U=rankBasis(C),dim=U.length,faces=[],ineq=[],verts=[],edges=[],facets=[];
function addPlane(n,p){if(!sgn(norm(n)))return;let h=dot(n,p),D=C.map(x=>sgn(sub(dot(n,x),h)));if(D.every(x=>x<=0)||D.every(x=>x>=0)){if(D.some(x=>x>0)){n=neg(n);h=[-h[0],h[1]];D=D.map(x=>-x)}if(D.every(x=>!x))return;let ky=canonical(n,h);if(ineq.some(x=>x.key===ky))return;ineq.push({key:ky,n,h,on:range(C.length).filter(i=>D[i]===0)})}}
function face(ids,dim0,normalIDs){let id=ids.slice().sort((a,b)=>a-b).join(","),v=C[ids[0]],basis=rankBasis(ids.slice(1).map(i=>VS(C[i],v))),p0=VS(v,projectU(v,basis));assert(basis.length===dim0);let f={id,ids,dim:dim0,U:basis,p0,h2:norm(p0),normalIDs};faces.push(f);stats.eligibleFaces+=sgn(f.h2)>0?1:0;return f}
if(dim===3){for(let [i,j,k] of choose(C.length,3))addPlane(cr(VS(C[j],C[i]),VS(C[k],C[i])),C[i]);
let ids=range(C.length).filter(i=>rankBasis(ineq.filter(q=>q.on.includes(i)).map(q=>q.n)).length===3);
for(let i of ids)verts.push(face([i],0,range(ineq.length).filter(j=>ineq[j].on.includes(i))));
for(let i of range(ineq.length)){let v=ids.filter(j=>ineq[i].on.includes(j));assert(v.length>=3);facets.push(face(v,2,[i]))}
let seen=new Set;
for(let [i,j] of choose(ineq.length,2)){let v=ids.filter(k=>ineq[i].on.includes(k)&&ineq[j].on.includes(k));if(v.length>=2){assert(v.length===2);let id=v.join(",");assert(!seen.has(id),"each true edge exactly2 facets");seen.add(id);edges.push(face(v,1,[i,j]))}}
assert(verts.length-edges.length+facets.length===2);
}
else if(dim===2){let N=cr(U[0],U[1]);for(let [i,j] of choose(C.length,2))addPlane(cr(N,VS(C[j],C[i])),C[i]);let ids=range(C.length).filter(i=>rankBasis(ineq.filter(q=>q.on.includes(i)).map(q=>q.n)).length===2);
for(let i of ids)verts.push(face([i],0,range(ineq.length).filter(j=>ineq[j].on.includes(i))));for(let i of range(ineq.length)){let v=ids.filter(j=>ineq[i].on.includes(j));assert(v.length===2);edges.push(face(v,1,[i]))}assert(verts.length===edges.length);facets.push(face(ids,2,[]));}
else if(dim===1){let u=U[0],i=0,j=0;for(let k=1;k<C.length;k++){if(cmp(dot(C[k],u),dot(C[i],u))<0)i=k;if(cmp(dot(C[k],u),dot(C[j],u))>0)j=k}verts=[face([i],0,[]),face([j],0,[])]}
stats.facets+=facets.length;stats.edges+=edges.length;stats.vertices+=verts.length;return {C,faces,verts,edges,facets,ineq,U,dim,P}}
function tryFace(B,F,w,c2){stats.featureCandidateTests++;let wu=projectU(w,F.U),wp=VS(w,wu),den=sub(mul(c2,norm(w)),norm(wu));if(!sgn(F.h2)||sgn(den)<=0)return null;let s2=div(F.h2,den),ins=F.ids;
for(let {n,h} of B.ineq){if(qsign(sub(dot(n,F.p0),h),dot(n,wu),s2)>0)return null}
let eqSupport=[];for(let V0 of B.verts){let v=B.C[V0.ids[0]],d=VS(v,F.p0),s=qsign(neg0(dot(F.p0,d)),dot(wp,d),s2);if(s>0)return null;if(!s)eqSupport.push(V0.ids[0])}
let active=B.ineq.filter(({n,h})=>qsign(sub(dot(n,F.p0),h),dot(n,wu),s2)===0),eqMin=B.verts.filter(V0=>active.every(a=>a.on.includes(V0.ids[0]))).map(V0=>V0.ids[0]),min=B.faces.find(G=>G.id===eqMin.join(",")),sup=B.faces.find(G=>G.id===eqSupport.join(","));
assert(min&&sup&&min.ids.every(x=>sup.ids.includes(x)));assert(sgn(min.h2)>0);let value=[dot(w,F.p0),mul(F.h2,den)];assert(valCmp(value,[Z,Z])>=0);stats.acceptedFeatures++;return {value,min:min.dim,sup:sup.dim}}
function neg0(x){return[-x[0],x[1]]}
function feature(B,w,c2){stats.featureQueries++;let best=[Z,Z],got=[];if(B.dim<2){for(let F of B.verts){let p=F.p0,v=[dot(w,p),mul(c2,mul(norm(w),norm(p)))];if(valCmp(v,best)>0)best=v}return {best,got}}
for(let F of B.faces){let v=tryFace(B,F,w,c2);if(v){if(valCmp(v.value,best)>0)best=v.value;got.push(v)}}
if(got.length>1)stats.multipleFeatures++;if(valCmp(best,[Z,Z])>0){assert(got.length>0&&got.every(q=>valCmp(q.value,best)===0),"unique feature value");stats.positiveTargets++}return {best,got}}
function projectBall(P,w,c2){stats.projectionChecks++;let u=SC(w,div(O,norm(w))),alpha=sub(O,c2),center=SC(u,div(O,alpha)),rad=div(mul(c2,norm(u)),sq(alpha)),best=null;
for(let k=0;k<=Math.min(3,P.length);k++)for(let ids of choose(P.length,k)){let S=ids.map(i=>P[i]),G=S.map(a=>S.map(b=>dot(a,b))),b=S.map(a=>sub(dot(a,center),R(1,2))),mu=solve(G,b);if(!mu||mu.some(x=>sgn(x)<0))continue;let p=S.reduce((x,a,i)=>VS(x,SC(a,mu[i])),center);stats.projectionCandidates++;if(P.every(a=>cmp(dot(a,p),R(1,2))<=0)){let d=norm(VS(p,center));if(best===null||cmp(d,best)<0)best=d}}
assert(best!==null);return cmp(best,rad)>=0}
function makeE(p,n,c2){let u=unitI(p),N=unitI(n),c=sqrtBounds(c2),a=IDot(u,N),ca=Imul(c,a),rho=Isub(Isqrt(Iadd(Isub(Ione,I(c2)),Imul(I(c2),Isq(a)))),ca),e=IVA(ISC(u,c),ISC(N,rho)),len=Isub(IDot(e,e),Ione);assert(cmp(len[0],Z)<=0&&cmp(len[1],Z)>=0&&sign(rho)>0);let val=Isub(IDot(e,Ivec(p)),Imul(c,sqrtBounds(norm(p))));return{e,N,u,rho,val}}
function nearEq(A,B){assert(cmp(A[0],B[1])<=0&&cmp(B[0],A[1])<=0)}
function incidence(B,c2){if(B.dim<2)return [];let out=[];
function normalFor(G){let normals=G.normalIDs.map(i=>B.ineq[i].n);if(!normals.length){assert(B.dim===2&&G.dim===2);return cr(B.U[0],B.U[1])}return normals.reduce(VA,zeroV)}
for(let F of B.faces){if(!sgn(F.h2))continue;for(let G of B.faces){if(G.dim<F.dim||!F.ids.every(x=>G.ids.includes(x)))continue;let p=SC(F.ids.map(i=>B.C[i]).reduce(VA,zeroV),R(1,F.ids.length)),n=normalFor(G),h=dot(n,p);assert(sgn(norm(n))>0&&sgn(h)>=0);let exact=B.verts.filter(v=>cmp(dot(n,B.C[v.ids[0]]),h)===0).map(v=>v.ids[0]);assert(exact.join(",")===G.id);let E=makeE(p,n,c2),zero=!sgn(h);if(zero){assert(cmp(E.val[0],Z)<=0&&cmp(E.val[1],Z)>=0);stats.zeroIncidences++;let pFaces=B.ineq.filter(a=>cmp(dot(a.n,p),a.h)===0),ex=pFaces.some(a=>sgn(a.h)>0);assert(ex,"unique farthest ray");stats.zeroRadialChecks++}else{assert(sign(E.val)>0);stats.positiveIncidences++}stats.incidences++;
if(G.dim===F.dim+1){stats.arcs++;
if(F.dim===0){let a=B.C[G.ids[0]],b=B.C[G.ids[1]],T=VS(b,a);nearEq(IDot(E.e,Ivec(T)),Iscale(Imul(sqrtBounds(c2),IDot(E.u,Ivec(T))),O));stats.arcEquationChecks++}
else if(F.dim===1){let T=F.U[0],NU=unitI(n),TU=unitI(T),d=cr(n,T),DU=unitI(d),b=dot(p,d),Et=IDot(E.e,TU),Ed=IDot(E.e,DU);if(!sgn(b))nearEq(Ed,Izero);else{let coeff=div(mul(F.h2,norm(d)),sq(b));nearEq(Iadd(Isq(Et),Iscale(Isq(Ed),coeff)),I(c2))}stats.arcEquationChecks++;let pA=B.C[F.ids[0]],pB=B.C[F.ids[1]],sA=IDot(makeE(pA,n,c2).e,TU),sB=IDot(makeE(pB,n,c2).e,TU);assert(cmp(sA[1],sB[0])<0);stats.arcMonotonicChecks++}
}
if(F.dim===0&&G.dim===2)out.push({F:F.dim,G:G.dim,zero});}}
return out}
let sets=[[],[[1,0,0]],[[1,0,0],[-1,0,0],[2,0,0]],[[1,0,0],[0,1,0],[-1,0,0],[0,-1,0]],[[1,0,0],[0,1,0],[0,0,1]],[[1,0,0],[1,1,0],[1,0,1],[0,1,0],[0,0,1]],[[1,0,0],[2,0,0],[0,2,0],[0,0,2],[1,1,0],[1,0,1],[0,1,1]],[[1,1,0],[1,-1,0],[-1,1,0],[-1,-1,0],[1,0,0],[0,1,0]],[[1,1,1],[1,1,-1],[1,-1,1],[-1,1,1],[-1,-1,-1]],range(8).map(k=>range(3).map(i=>k&(1<<i)?1:-1)),range(8).map(k=>range(3).map(i=>k&(1<<i)?1:0)),[[1,0,0],[0,1,0],[0,0,1],[-1,0,0],[0,-1,0],[0,0,-1]],[[1,2,0],[2,1,0],[0,1,0],[1,0,0],[1,1,0]],[[1,2,2],[2,1,2],[2,2,1],[2,2,2],[1,1,1],[1,2,1]]];
let seed=18212;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
for(let i=0;i<18;i++){let P=[];for(let j=0;j<6+rnd(7);j++){let x=[rnd(11)-5,rnd(11)-5,rnd(11)-5];if(i%5===0)x[2]=x[0]+x[1];if(x.some(k=>k))P.push(x)}sets.push(P)}
let banks=[];for(let i=0;i<sets.length;i++){let P=[...new Map(sets[i].filter(x=>x.some(y=>y)).map(V).map(v=>[key(v),v])).values()],B=hull(P),c2=[R(9,25),R(1,2),R(81,100),R(1,4)][i%4];let Idata=incidence(B,c2),Q=[];for(let a of [-1,0,1])for(let b of [-1,0,1])for(let c of [-1,0,1])if(a||b||c)Q.push(V([a,b,c]));for(let j=0;j<20;j++){let x=[rnd(31)-15,rnd(31)-15,rnd(31)-15];if(x.some(k=>k))Q.push(x.map(k=>R(k,1+rnd(5))))}let ok=0,features={};for(let w of Q){let {best,got}=feature(B,w,c2),threshold=mul(R(1,2),mul(sub(O,c2),norm(w))),good=valCmp(best,[threshold,Z])>=0;assert(good===projectBall(P,w,c2),"independent actual sink projection");if(good)ok++;for(let q of got){let k=q.min+":"+q.sup;features[k]=(features[k]||0)+1}}
banks.push({i,points:P.map(p=>p.map(ser)),dim:B.dim,c2:ser(c2),vertices:B.verts.length,edges:B.edges.length,facets:B.facets.length,incidencePoints:Idata.length,targets:Q.length,certified:ok,features})}
return {stats,banks};
})();
console.log(JSON.stringify(result));