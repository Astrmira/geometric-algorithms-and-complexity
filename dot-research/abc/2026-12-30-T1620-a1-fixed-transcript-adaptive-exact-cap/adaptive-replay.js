/* Exact adaptive planar relative-oracle hard cap for a fixed annulus transcript.
   Interval endpoint arithmetic is rational or real quadratic only. */
const assert=(x,m)=>{if(!x)throw Error(m||"assert")},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a},R=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sgn=a=>a[0]<0n?-1:a[0]>0n?1:0,cmp=(a,b)=>sgn(sub(a,b)),rsq=a=>mul(a,a),zero=R(0),one=R(1),two=R(2);
function sqrtint(n){assert(n>=0n);if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)/2n;if(y>=x)return x;x=y}}
function Q(a,b=zero,d=0n){if(!sgn(b)||d===0n)return {a,b:zero,d:0n};let v=sqrtint(d);if(v*v===d)return {a:add(a,mul(b,R(v))),b:zero,d:0n};return {a,b,d}}
function common(a,b){assert(!a.d||!b.d||a.d===b.d,"different fields arithmetic");return a.d||b.d}
function qa(a,b){let d=common(a,b);return Q(add(a.a,b.a),add(a.b,b.b),d)}
function qm(a,b){let d=common(a,b);return Q(add(mul(a.a,b.a),mul(mul(a.b,b.b),R(d))),add(mul(a.a,b.b),mul(a.b,b.a)),d)}
function s2(a,b,d){let A=sgn(a),B=d===0n?0:sgn(b);if(!B)return A;if(!A||A===B)return B;let C=cmp(rsq(a),mul(rsq(b),R(d)));return A*C}
function qs(a){return s2(a.a,a.b,a.d)}
function qc(a,b){let z=sub(a.a,b.a);if(a.d===b.d)return s2(z,sub(a.b,b.b),a.d);let x=a.b,y=neg(b.b),U=s2(z,x,a.d),V=b.d?sgn(y):0;if(!U)return V;if(!V||U===V)return U;let d=sub(add(rsq(z),mul(rsq(x),R(a.d))),mul(rsq(y),R(b.d))),e=mul(two,mul(z,x));return U*s2(d,e,a.d)}
function serQ(a){return [a.a.map(String),a.b.map(String),String(a.d)]}
function roots(P){let [C,B,A]=P.map((p,i)=>p[0]*P.reduce((s,q,j)=>i===j?s:s*q[1],1n));if(!A)return B?[Q(R(-C,B))]:[];let d=B*B-4n*A*C;if(d<0n)return [];let p=R(-B,2n*A),q=R(1,2n*A),r=[Q(p,neg(q),d),Q(p,q,d)];return r.sort(qc)}
function ps(P,x){return qs(qa(Q(P[0]),qm(x,qa(Q(P[1]),qm(x,Q(P[2]))))))}
function I(l,r,lc=true,rc=true){let c=qc(l,r);return c<0||(c===0&&lc&&rc)?{l,r,lc,rc}:null}
function union(A){A=A.filter(Boolean).sort((a,b)=>qc(a.l,b.l)||Number(b.lc)-Number(a.lc)||qc(a.r,b.r)||Number(b.rc)-Number(a.rc));let M=[];for(let x of A){let a=M[M.length-1];if(!a||qc(a.r,x.l)<0||(qc(a.r,x.l)===0&&!a.rc&&!x.lc)){M.push({...x});continue}
if(qc(a.r,x.r)<0){a.r=x.r;a.rc=x.rc}else if(qc(a.r,x.r)===0)a.rc=a.rc||x.rc;
}return M}
function inter(A,B){let out=[],i=0,j=0;while(i<A.length&&j<B.length){let a=A[i],b=B[j],l=qc(a.l,b.l),r=qc(a.r,b.r),v=I(l>=0?a.l:b.l,r<=0?a.r:b.r,l===0?a.lc&&b.lc:l>0?a.lc:b.lc,r===0?a.rc&&b.rc:r<0?a.rc:b.rc);if(v)out.push(v);if(r<=0)i++;if(r>=0)j++}return union(out)}
function contains(A,x){return A.some(a=>(qc(a.l,x)<0||qc(a.l,x)===0&&a.lc)&&(qc(a.r,x)>0||qc(a.r,x)===0&&a.rc))}
function U(A){return A.map(a=>[serQ(a.l),serQ(a.r),a.lc,a.rc])}
function polyset(P,kind,D){let accept=s=>kind==="ge"?s>=0:kind==="gt"?s>0:kind==="le"?s<=0:kind==="lt"?s<0:s===0,deg=sgn(P[2])?2:sgn(P[1])?1:0;if(!deg)return accept(sgn(P[0]))?D:[];let rt=roots(P),l=D[0].l,h=D[0].r,cuts=[l,h,...rt.filter(x=>qc(x,l)>=0&&qc(x,h)<=0)].sort(qc).filter((x,i,A)=>!i||qc(x,A[i-1])!==0),out=[];
for(let i=0;i<cuts.length;i++){let x=cuts[i];if(accept(ps(P,x)))out.push(I(x,x));if(i+1<cuts.length){let s=sgn(P[deg])*(rt.filter(r=>qc(r,x)>0).length%2?-1:1);if(accept(s))out.push(I(x,cuts[i+1],false,false))}}
return union(out)}
const V=(x,y)=>[x,y],O=V(zero,zero),va=(a,b)=>a.map((x,i)=>add(x,b[i])),vs=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,r)=>a.map(x=>mul(x,r)),lin=(v,a)=>add(mul(v[0],a[0]),mul(v[1],a[1])),cr=(a,b)=>sub(mul(a[0],b[1]),mul(a[1],b[0]));
const poly=(a,b=zero,c=zero)=>[a,b,c], C=(v,b,c=zero,strict=false)=>({v,b,c,strict}), metric=(M,a,b)=>add(mul(M[0],mul(a[0],b[0])),mul(M[1],mul(a[1],b[1]))),cov=(M,a)=>M.map((m,i)=>mul(m,a[i])),sharp=(M,v)=>M.map((m,i)=>div(v[i],m));
function radiusProject(M,rows,dom,T){
let cand=[],strict=rows.map((r,i)=>r.strict?i:-1).filter(i=>i>=0);
function vertex(a,b){let d=cr(a.v,b.v);if(!sgn(d))return null;let sol=(A,B)=>[div(sub(mul(A,b.v[1]),mul(a.v[1],B)),d),div(sub(mul(a.v[0],B),mul(A,b.v[0])),d)];return {P:sol(a.b,b.b),V:sol(a.c,b.c),vertex:true}}
for(let i=0;i<rows.length;i++)for(let j=0;j<i;j++){let p=vertex(rows[i],rows[j]);if(p)cand.push(p)}
for(let r of rows){let w=sharp(M,r.v),d=lin(r.v,w);if(sgn(d))cand.push({P:scale(w,div(r.b,d)),V:scale(w,div(r.c,d)),vertex:false})}cand.push({P:O,V:O,vertex:false});
let canBelow=[],canAbove=[],vertices=[],strictWitness=strict.map(()=>[]);T.polyhedra++;T.candidates+=cand.length;
for(let a of cand){let P=rows.map(r=>poly(sub(r.b,lin(r.v,a.P)),sub(r.c,lin(r.v,a.V)))),F=dom;
for(let v of P){F=inter(F,polyset(v,"ge",dom));if(!F.length)break}if(!F.length)continue;T.feasibleCandidates++;
let G=F;for(let j of strict){let f=inter(F,polyset(P[j],"gt",dom));if(a.vertex)strictWitness[strict.indexOf(j)].push(...f);G=inter(G,f)}
let N=poly(metric(M,a.P,a.P),sub(mul(two,metric(M,a.P,a.V)),one),metric(M,a.V,a.V)),eq=inter(G,polyset(N,"eq",dom));
canBelow.push(...inter(F,polyset(N,"lt",dom)),...eq);
if(a.vertex){vertices.push(...F);canAbove.push(...inter(F,polyset(N,"gt",dom)),...eq)}
}
let nonempty=union(vertices);for(let A of strictWitness)nonempty=inter(nonempty,union(A));return inter(nonempty,inter(union(canBelow),union(canAbove)))
}
function instance(raw,metricY,intervals,domain,rank){let M=[one,R(...metricY)],P=raw.map(p=>p.map(x=>Array.isArray(x)?R(...x):R(x)));let I=intervals.map(p=>p.map(x=>R(...x)));return {M,P,I,domain,rank}}
function reflect(M,w,p){return vs(scale(w,div(mul(two,metric(M,w,p)),metric(M,w,w))),p)}
function rowsFor(I,i,j,a,b,box){let {M,P,rank}=I,base=P[i],X=P.map(p=>vs(p,base)),rows=[],w=j===null?null:X[j],refl=p=>w?reflect(M,w,p):p;
function distRows(p,L,U){let v=scale(cov(M,p),two),N=metric(M,p,p);if(U!==null)rows.push(C(scale(v,R(-1)),sub(U,N),R(-1)));if(L!==null)rows.push(C(v,sub(N,L),one))}
function domain(mirror){for(let r of I.domain.half??[]){let v=r.v.map(x=>R(...x)),B=R(...r.b),b=sub(B,lin(v,base));if(mirror)v=cov(M,refl(sharp(M,v)));rows.push(C(v,b))}
for(let r of I.domain.disks??[]){let p=vs(r.p.map(x=>R(...x)),base);if(mirror)p=refl(p);distRows(p,null,R(...r.r2))}}
function label(a,mirror){for(let j=0;j<P.length;j++)if(j!==a){let p=mirror?refl(X[j]):X[j],q=mirror?refl(X[a]):X[a];rows.push(C(scale(cov(M,vs(p,q)),two),sub(metric(M,p,p),metric(M,q,q)),zero,rank[j]<rank[a]))}}
for(let k=0;k<P.length;k++){distRows(X[k],I.I[k][0],I.I[k][1]);if(w)distRows(refl(X[k]),I.I[k][0],I.I[k][1])}domain(false);label(a,false);
if(w){domain(true);label(b,true)}
for(let v of [V(one,zero),V(neg(one),zero),V(zero,one),V(zero,neg(one))])rows.push(C(v,box));
return rows}
function radiusSets(I,i,j,a,b,T){let [L,U]=I.I[i],D=[IInt(L,U)],box=add(one,U),rows=rowsFor(I,i,j,a,b,box);return radiusProject(I.M,rows,D,T)}
function IInt(a,b){return I(Q(a),Q(b))}
function solve(F){let n=F.P.length,T={polyhedra:0,candidates:0,feasibleCandidates:0},J=F.P.map((_,i)=>F.P.map((_,l)=>radiusSets(F,i,null,l,null,T))),possible=J[0].map((r,i)=>r.length?i:-1).filter(i=>i>=0),oneGood=[],B=[],badFirst=[];
for(let i=0;i<n;i++){let yes=true;for(let a=0;a<n;a++)for(let b=0;b<a;b++)if(inter(J[i][a],J[i][b]).length)yes=false;if(yes)oneGood.push(i)}
if(n>=2)for(let i=0;i<n;i++){let U0=[IInt(...F.I[i])],rr=[];for(let j=0;j<n;j++){if(i===j){rr.push(null);continue}let S=[];for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(a!==b)S.push(...radiusSets(F,i,j,a,b,T));S=union(S);rr.push(S);U0=inter(U0,S)}B.push(rr);badFirst.push(U0)}
let cap=possible.length<=1?0:oneGood.length?1:badFirst.some(x=>!x.length)?2:3;
return {cap,possible,oneGood,J,B,badFirst,T}}
function serAns(A){return {...A,J:A.J.map(a=>a.map(U)),B:A.B.map(a=>a.map(x=>x===null?null:U(x))),badFirst:A.badFirst.map(U)}}
/* Independent fixed-radius oracle: intersect each boundary line with the true ellipse,
   sort directions, and test every boundary direction and open arc. */
function qdiv(a,b){let d=common(a,b),N=sub(rsq(b.a),mul(rsq(b.b),R(d)));assert(sgn(N));return qm(a,Q(div(b.a,N),div(neg(b.b),N),d))}
function qneg(a){return Q(neg(a.a),neg(a.b),a.d)}
function qsqrt(a){assert(sgn(a)>=0);return Q(zero,R(1,a[1]),a[0]*a[1])}
function direction(p){let x=qs(p[0]),y=qs(p[1]);assert(x||y);
if(x>0&&y>=0)return {q:0,t:qdiv(p[1],p[0])};
if(y>0&&x<=0)return {q:1,t:qdiv(qneg(p[0]),p[1])};
if(x<0&&y<=0)return {q:2,t:qdiv(p[1],p[0])};
return {q:3,t:qdiv(p[0],qneg(p[1]))}}
function dcmp(a,b){let x=direction(a),y=direction(b);return x.q-y.q||qc(x.t,y.t)}
function between(a,b=null){let l=zero,h=one;while(qc(Q(h),b??a)<=0)h=mul(h,two);if(b===null)return h;
while(true){let m=div(add(l,h),two),p=Q(m);if(qc(p,a)<=0)l=m;else if(qc(p,b)>=0)h=m;else return m}}
function directCircle(M,rows,r,T){T.circleTests++;function ok(q){T.directionTests++;return rows.every(a=>{let h=add(a.b,mul(a.c,r)),p=qa(qm(Q(a.v[0]),q[0]),qm(Q(a.v[1]),q[1])),s=qc(p,Q(h));return a.strict?s<0:s<=0})}
if(!sgn(r))return ok(O.map(x=>Q(x)));let P=[[qsqrt(div(r,M[0])),Q(zero)],[qneg(qsqrt(div(r,M[0]))),Q(zero)],[Q(zero),qsqrt(div(r,M[1]))],[Q(zero),qneg(qsqrt(div(r,M[1])))]];
for(let a of rows){let u=sharp(M,a.v),N=lin(a.v,u);if(!sgn(N))continue;let h=add(a.b,mul(a.c,r)),p=scale(u,div(h,N)),w=V(neg(a.v[1]),a.v[0]),rem=sub(r,metric(M,p,p));if(sgn(rem)<0)continue;let t=qsqrt(div(rem,metric(M,w,w)));for(let s of [t,qneg(t)])P.push(p.map((x,i)=>qa(Q(x),qm(Q(w[i]),s))))}
P.sort(dcmp);P=P.filter((p,i)=>!i||dcmp(p,P[i-1])!==0);for(let p of P)if(ok(p))return true;
for(let i=0;i<P.length;i++){let a=direction(P[i]),b=direction(P[(i+1)%P.length]),t=between(a.t,a.q===b.q?b.t:null),d=[V(one,t),V(neg(t),one),V(neg(one),neg(t)),V(t,neg(one))][a.q],scaleq=qsqrt(div(r,metric(M,d,d))),q=d.map(x=>qm(Q(x),scaleq));if(ok(q))return true}return false}
function checkFixedCircles(F,A,T){let n=F.P.length;for(let i=0;i<n;i++){let [L,U]=F.I[i],Rset=[L,U,...Array.from({length:7},(_,z)=>add(L,mul(sub(U,L),R(z+1,8))))];for(let a of A.J[i])for(let I of a)for(let e of [I.l,I.r])if(!e.d)Rset.push(e.a);for(let rr of A.B[i]??[])if(rr)for(let I of rr)for(let e of [I.l,I.r])if(!e.d)Rset.push(e.a);
Rset=Rset.sort(cmp).filter((a,i,A)=>!i||cmp(a,A[i-1])!==0);let box=add(one,U);for(let r of Rset){let Z=Q(r);for(let l=0;l<n;l++){let yes=directCircle(F.M,rowsFor(F,i,null,l,null,box),r,T);assert(yes===contains(A.J[i][l],Z),"fixed-radius J mismatch")}
for(let j=0;j<n;j++)if(i!==j){let yes=false;for(let a=0;a<n&&!yes;a++)for(let b=0;b<n&&!yes;b++)if(a!==b)yes=directCircle(F.M,rowsFor(F,i,j,a,b,box),r,T);assert(yes===contains(A.B[i][j],Z),"fixed-radius B mismatch")}}}}
function directCompatible(F,q){let {P,M,I,domain}=F;for(let i=0;i<P.length;i++){let d=metric(M,vs(q,P[i]),vs(q,P[i]));if(cmp(d,I[i][0])<0||cmp(d,I[i][1])>0)return false}
for(let a of domain.half??[])if(cmp(lin(a.v.map(x=>R(...x)),q),R(...a.b))>0)return false;
for(let a of domain.disks??[]){let w=vs(q,a.p.map(x=>R(...x)));if(cmp(metric(M,w,w),R(...a.r2))>0)return false}return true}
function uniqueDirect(F,q){let D=F.P.map(p=>metric(F.M,vs(q,p),vs(q,p))).sort(cmp);return cmp(D[0],D[1])<0}
function labelDirect(F,q){return F.P.map((p,i)=>({i,d:metric(F.M,vs(q,p),vs(q,p))})).sort((a,b)=>cmp(a.d,b.d)||F.rank[a.i]-F.rank[b.i])[0].i}
function checkQueries(F,A,T){for(let x=-8;x<=12;x++)for(let y=-10;y<=10;y++){let q=V(R(x,8),R(y,8));if(!directCompatible(F,q))continue;T.rationalQueries++;let l=labelDirect(F,q);for(let i=0;i<F.P.length;i++){let u=vs(q,F.P[i]),r=Q(metric(F.M,u,u));assert(contains(A.J[i][l],r));for(let j=0;j<F.P.length;j++)if(i!==j){let z=va(F.P[i],reflect(F.M,vs(F.P[j],F.P[i]),u));if(directCompatible(F,z)&&labelDirect(F,z)!==l){T.rationalBadPairs++;assert(contains(A.B[i][j],r))}}}}}
function makeEquil(e,S2){let pts=[[0,0],[1,0],[[1,2],[1,2]]],E=R(...e),s=R(...S2),L=div(s,rsq(add(one,E))),U=div(s,rsq(sub(one,E))),F=instance(pts,[3,1],Array.from({length:3},()=>[L,U]),{disks:[{p:[[1,2],[1,6]],r2:[4,3]}]},[0,1,2]);return F}
let cases=[];
function test(F,name,want){let A=solve(F);if(want!==null)assert(A.cap===want,name+" expected "+want+" got "+A.cap);let T={circleTests:0,directionTests:0,rationalQueries:0,rationalBadPairs:0};checkFixedCircles(F,A,T);checkQueries(F,A,T);cases.push({name,answer:serAns(A),controls:T});return A}
let A=test(makeEquil([1,100],[1,3]),"equilateral small noise",2);
let B=test(makeEquil([2,5],[16,27]),"equilateral large noise",3);
let E=test(makeEquil([1,3],[16,27]),"equilateral threshold transcript",null);
let line=instance([[0,0],[1,0]],[1,1],[[[0,1],[1,1]],[[0,1],[1,1]]],{half:[{v:[[0,1],[1,1]],b:[0,1]},{v:[[0,1],[-1,1]],b:[0,1]},{v:[[1,1],[0,1]],b:[1,1]},{v:[[-1,1],[0,1]],b:[0,1]}]},[1,0]);
test(line,"degenerate line cap one",1);
let singleton=instance([[0,0],[1,0]],[1,1],[[[0,1],[0,1]],[[1,1],[1,1]]],{},[0,1]);test(singleton,"singleton exact annuli",0);
let twostock=instance([[0,0],[2,0]],[1,1],[[[1,1],[4,1]],[[1,1],[4,1]]],{disks:[{p:[[1,1],[0,1]],r2:[1,1]}]},[0,1]);test(twostock,"two-site curved cap",2);
function unequalEquil(e,SS){let E=R(...e),intervals=SS.map(S=>{let s=R(...S);return [div(s,rsq(add(one,E))),div(s,rsq(sub(one,E)))]});return instance([[0,0],[1,0],[[1,2],[1,2]]],[3,1],intervals,{disks:[{p:[[1,2],[1,6]],r2:[4,3]}]},[0,1,2])}
let Fad=unequalEquil([1,2],[[59,100],[85,100],[58,100]]);let DAd=test(Fad,"adaptive choice candidate",null);
let adaptWitness=[];for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let w=null;for(let den of [8,32,128]){for(let xx=-den;xx<=2*den&&!w;xx++)for(let yy=-den;yy<=den&&!w;yy++){let q=V(R(xx,den),R(yy,den));if(!directCompatible(Fad,q))continue;let r=va(Fad.P[i],reflect(Fad.M,vs(Fad.P[j],Fad.P[i]),vs(q,Fad.P[i])));if(directCompatible(Fad,r)&&uniqueDirect(Fad,r)&&uniqueDirect(Fad,q)&&labelDirect(Fad,r)!==labelDirect(Fad,q))w={i,j,q:q.map(x=>x.map(String)),qPrime:r.map(x=>x.map(String)),labels:[labelDirect(Fad,q),labelDirect(Fad,r)]}}if(w)break}assert(w);adaptWitness.push(w)}
assert(DAd.cap===2&&DAd.oneGood.length===0&&DAd.B.every((a,i)=>a.every((v,j)=>i===j||v.length))&&DAd.badFirst[2].length===0);
let sep=Q(R(3,8));assert(DAd.B[2][0].every(v=>qc(v.l,sep)>0)&&DAd.B[2][1].every(v=>qc(v.r,sep)<0));
let result={cases,adaptWitness};if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(result,null,2));else{store("A1AdaptiveOracleData",result);text(cases.map(c=>({name:c.name,cap:c.answer.cap,badFirst:c.answer.badFirst.map(a=>a.length),T:c.answer.T})))}