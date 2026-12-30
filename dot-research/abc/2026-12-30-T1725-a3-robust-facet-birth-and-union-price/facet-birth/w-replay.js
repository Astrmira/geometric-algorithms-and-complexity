/* Weighted annulus exact feasibility via rational hyperbolic strips and quadratic-field Sturm. */
const assert=(x,m)=>{if(!x)throw Error(m||"assert")},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a},R=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sgn=a=>a[0]<0n?-1:a[0]>0n?1:0,cmp=(a,b)=>sgn(sub(a,b)),rsq=a=>mul(a,a),zero=R(0),one=R(1),two=R(2),four=R(4),V=(a,b)=>[a,b],va=(a,b)=>a.map((x,i)=>add(x,b[i])),vs=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,c)=>a.map(x=>mul(x,c)),dot=(a,b)=>add(mul(a[0],b[0]),mul(a[1],b[1])),norm=a=>dot(a,a),d2=(a,b)=>norm(vs(a,b)),perp=a=>V(neg(a[1]),a[0]),ser=a=>a.map(String);
let sqrtCache=new Map();function sqrtint(n){assert(n>=0n);if(sqrtCache.has(n))return sqrtCache.get(n);let x;if(n<2n)x=n;else{x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)/2n;if(y>=x)break;x=y}}sqrtCache.set(n,x);return x}
function Q(a,b=zero,d=0n){if(!sgn(b)||d===0n)return {a,b:zero,d:0n};let v=sqrtint(d);if(v*v===d)return {a:add(a,mul(b,R(v))),b:zero,d:0n};return {a,b,d}}
let q0=Q(zero),q1=Q(one);
function common(a,b){assert(!a.d||!b.d||a.d===b.d,"different fields");return a.d||b.d}
function qa(a,b){let d=common(a,b);return Q(add(a.a,b.a),add(a.b,b.b),d)}
function qn(a){return Q(neg(a.a),neg(a.b),a.d)}
function qsub(a,b){return qa(a,qn(b))}
function qm(a,b){let d=common(a,b);return Q(add(mul(a.a,b.a),mul(mul(a.b,b.b),R(d))),add(mul(a.a,b.b),mul(a.b,b.a)),d)}
function qd(a,b){let d=common(a,b),N=sub(rsq(b.a),mul(rsq(b.b),R(d)));assert(sgn(N));return qm(a,Q(div(b.a,N),div(neg(b.b),N),d))}
function s2(a,b,d){let A=sgn(a),B=d===0n?0:sgn(b);if(!B)return A;if(!A||A===B)return B;let C=cmp(rsq(a),mul(rsq(b),R(d)));return A*C}
function qs(a){return s2(a.a,a.b,a.d)}
function qabs(a){return qs(a)<0?qn(a):a}
function qsqrt(a){assert(sgn(a)>=0);return Q(zero,R(1,a[1]),a[0]*a[1])}
function sqrQ(a){return qm(a,a)}
function serQ(a){return [ser(a.a),ser(a.b),String(a.d)]}
function trim(P){let A=P.slice();while(A.length&&!qs(A[A.length-1]))A.pop();return A}
function pa(A,B){return trim(Array.from({length:Math.max(A.length,B.length)},(_,i)=>qa(A[i]??q0,B[i]??q0)))}
function pn(A){return A.map(qn)}
function ps(A,B){return pa(A,pn(B))}
function pscale(A,x){return trim(A.map(a=>qm(a,x)))}
function pm(A,B){if(!A.length||!B.length)return [];let C=Array.from({length:A.length+B.length-1},()=>q0);for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++)C[i+j]=qa(C[i+j],qm(A[i],B[j]));return trim(C)}
function deriv(A){return trim(A.slice(1).map((a,i)=>qm(a,Q(R(i+1)))))}
function evalQ(A,t){let s=q0;for(let i=A.length-1;i>=0;i--)s=qa(A[i],qm(s,Q(t)));return s}
function evalp(A,t){return qs(evalQ(A,t))}
function rem(A,B){assert(B.length);let P=trim(A),Qq=Array.from({length:Math.max(0,A.length-B.length+1)},()=>q0);while(P.length>=B.length){let k=P.length-B.length,f=qd(P[P.length-1],B[B.length-1]);Qq[k]=f;let C=P.slice();for(let j=0;j<B.length;j++)C[k+j]=qsub(C[k+j],qm(f,B[j]));P=trim(C)}return {rem:P,quo:trim(Qq)}}
function monic(A){return A.length?pscale(A,qd(q1,A[A.length-1])):A}
function pgcd(A,B){A=monic(A);B=monic(B);while(B.length){let r=rem(A,B).rem;A=B;B=monic(r)}return monic(A)}
function sturm(P){P=monic(P);if(P.length<2)return [];let g=pgcd(P,deriv(P)),d=rem(P,g);assert(!d.rem.length);P=monic(d.quo);let S=[P,deriv(P)];while(S[S.length-1].length>1){let r=pn(rem(S[S.length-2],S[S.length-1]).rem);if(!r.length)break;r=pscale(r,qd(q1,qabs(r[r.length-1])));S.push(r)}return S}
function variation(S,t){let p=0,c=0;for(let A of S){let s=evalp(A,t);if(s){if(p&&s!==p)c++;p=s}}return c}
function countRoots(S,a,b){return S.length?variation(S,a)-variation(S,b):0}
function rootsTogether(P,T){let S=P.map(sturm),B=R(2);for(let A of P)if(A.length>1)for(let i=0;i<A.length-1;i++){let a=qabs(qd(A[i],A[A.length-1]));while(qs(qsub(Q(sub(B,one)),a))<=0)B=mul(B,two)}
let lo=neg(B),hi=B,gcache=new Map(),out=[];
function commonRoot(i,j,a,b){let key=i+","+j,st=gcache.get(key);if(!st){st=sturm(pgcd(P[i],P[j]));gcache.set(key,st)}return countRoots(st,a,b)>0}
function rec(a,b,counts){T.isolationNodes++;let active=counts.map((x,i)=>x?i:-1).filter(i=>i>=0);if(!active.length)return;if(active.every(i=>counts[i]===1)&&active.every(i=>i===active[0]||commonRoot(active[0],i,a,b))){out.push({a,b,active});T.isolatedRoots++;return}
let m=div(add(a,b),two),k=2;while(P.some(p=>p.length&&evalp(p,m)===0)){m=add(a,mul(sub(b,a),R(k+1,2*k+1)));k++}assert(cmp(m,a)>0&&cmp(m,b)<0);let L=S.map(s=>countRoots(s,a,m)),Rr=counts.map((c,i)=>c-L[i]);assert(L.every(x=>x>=0)&&Rr.every(x=>x>=0));rec(a,m,L);rec(m,b,Rr)}
let counts=S.map(s=>countRoots(s,lo,hi));rec(lo,hi,counts);return {lo,hi,out}}

/* Exact occurrence of one full-facet Voronoi adjacency under independent disjoint movement disks. */
function linPoly(v,b){return {kind:"line",v,b}}
function conicPoly(d,m,D,K2){return {kind:"conic",d,m,D,K2,F:sub(D,K2)}}
function evalC(r,c){if(r.kind==="line")return qsub(qa(qm(Q(r.v[0]),c[0]),qm(Q(r.v[1]),c[1])),Q(r.b));let w=c.map((x,i)=>qsub(x,Q(r.m[i]))),lin=d=>qa(qm(Q(d[0]),w[0]),qm(Q(d[1]),w[1])),X=lin(r.d),Y=lin(perp(r.d));return qsub(qsub(qm(Q(mul(four,r.F)),sqrQ(X)),qm(Q(mul(four,r.K2)),sqrQ(Y))),Q(mul(mul(r.K2,r.F),r.D)))}
function grad(r,c){if(r.kind==="line")return r.v.map(x=>Q(x));let w=c.map((x,i)=>qsub(x,Q(r.m[i]))),lin=d=>qa(qm(Q(d[0]),w[0]),qm(Q(d[1]),w[1])),A=qm(Q(mul(R(8),r.F)),lin(r.d)),B=qm(Q(neg(mul(R(8),r.K2))),lin(perp(r.d)));return r.d.map((x,i)=>qa(qm(Q(x),A),qm(Q(perp(r.d)[i]),B)))}
function evalQ(P,t){let s=q0;for(let i=P.length-1;i>=0;i--)s=qa(P[i],qm(s,Q(t)));return s}
function param(r){if(r.kind==="line"){let o=scale(r.v,div(r.b,norm(r.v))),d=perp(r.v);return {N:o.map((a,i)=>[Q(a),Q(d[i])]),D:[q1],vertex:null}}
let a2=div(mul(r.K2,r.D),four),b2=div(mul(r.F,r.D),four),a=qsqrt(a2),X=[qm(qn(a),Q(b2)),q0,qm(qn(a),Q(a2))],Y=[q0,qm(qn(a),Q(mul(two,b2)))],D=[Q(b2),q0,Q(neg(a2))],N=r.m.map((m,i)=>pa(pscale(D,Q(m)),pscale(pa(pscale(X,Q(r.d[i])),pscale(Y,Q(perp(r.d)[i]))),Q(div(one,r.D))))),vertex=r.m.map((m,i)=>qa(Q(m),qm(a,Q(div(r.d[i],r.D)))));return {N,D,vertex}}
function subst(r,N,D){if(r.kind==="line"){let L=ps(pa(pscale(N[0],Q(r.v[0])),pscale(N[1],Q(r.v[1]))),pscale(D,Q(r.b)));return pm(L,D)}
let w=N.map((p,i)=>ps(p,pscale(D,Q(r.m[i])))),lin=d=>pa(pscale(w[0],Q(d[0])),pscale(w[1],Q(d[1]))),X=lin(r.d),Y=lin(perp(r.d));return ps(ps(pscale(pm(X,X),Q(mul(four,r.F))),pscale(pm(Y,Y),Q(mul(four,r.K2)))),pscale(pm(D,D),Q(mul(mul(r.K2,r.F),r.D))))}
function arrangement(rows,ok,T){
function verify(c){return ok(rows.map(r=>qs(evalC(r,c))))}
if(verify([q0,q0]))return {center:[serQ(q0),serQ(q0)],type:"origin"};
for(let i=0;i<rows.length;i++){let r=rows[i],{N,D,vertex}=param(r),P=rows.map(a=>subst(a,N,D));assert(!P[i].length);T.boundary++;
if(vertex&&verify(vertex))return {center:vertex.map(serQ),type:"vertex",boundary:i};
let A=[...P,D],{lo,hi,out}=rootsTogether(A,T);
for(let t of [lo,hi,...out.map(o=>o.b)]){if(!evalp(D,t))continue;T.openArcTests++;let den=evalQ(D,t),c=N.map(p=>qd(evalQ(p,t),den)),S=P.map(p=>evalp(p,t));assert(S.every((s,j)=>s===qs(evalC(rows[j],c))));
if(ok(S))return {center:c.map(serQ),type:"arc",boundary:i,sample:ser(t)};
let d=grad(r,c);assert(d.some(x=>qs(x)));
for(let side of [1,-1]){let dir=side>0?d:d.map(qn),plus=c.map((x,j)=>qa(x,dir[j])),minus=c.map((x,j)=>qsub(x,dir[j])),sg=[];
for(let j=0;j<rows.length;j++){let F=evalC(rows[j],c),s=qs(F);if(s){sg.push(s);continue}let B=qd(qsub(evalC(rows[j],plus),evalC(rows[j],minus)),Q(two)),C=qd(qa(evalC(rows[j],plus),evalC(rows[j],minus)),Q(two));sg.push(qs(B)||qs(C))}
T.sideTests++;if(ok(sg)){let e=one;while(true){let q=c.map((x,j)=>qa(x,qm(Q(e),dir[j])));if(rows.every((r,j)=>qs(evalC(r,q))===sg[j])){assert(verify(q));return {center:q.map(serQ),type:"side",boundary:i,sample:ser(t),offset:ser(e),side}}e=div(e,two)}}}}
for(let o of out){if(o.active.includes(P.length))continue;T.rootTests++;let t=div(add(o.a,o.b),two),S=P.map((p,j)=>o.active.includes(j)?0:evalp(p,t));if(ok(S))return {type:"root",boundary:i,rootInterval:[ser(o.a),ser(o.b)],vanishing:o.active}}
}
return null
}
function pairFormula(P,W,delta,s,t){let rows=[],pred=[];function push(r){let i=rows.length;rows.push(r);return i}
function geom(i,j){let a=P[i],b=P[j],d=vs(a,b),D=norm(d),m=scale(va(a,b),R(1,2)),K=mul(delta,add(W[i],W[j])),K2=rsq(K);return {d,D,m,K,K2}}
function mutual(i,j){let {d,D,m,K,K2}=geom(i,j);if(cmp(K2,D)>=0)return;if(!sgn(K)){let x=push(linPoly(d,dot(d,m)));pred.push(S=>S[x]===0)}else{let x=push(conicPoly(d,m,D,K2));pred.push(S=>S[x]<=0)}}
function strict(i,j){let {d,D,m,K,K2}=geom(i,j),r=cmp(K2,D);if(r>0)return;
if(!sgn(K)){let x=push(linPoly(d,dot(d,m)));pred.push(S=>S[x]>0);return}
if(r===0){let y=push(linPoly(perp(d),dot(perp(d),m))),x=push(linPoly(d,sub(dot(d,m),div(D,two))));pred.push(S=>S[y]!==0||S[x]>0);return}
let x=push(linPoly(d,dot(d,m))),f=push(conicPoly(d,m,D,K2));pred.push(S=>S[x]>=0||S[f]<0)}
mutual(s,t);for(let j=0;j<P.length;j++)if(j!==s&&j!==t){strict(s,j);strict(t,j)}
return {rows,ok:S=>pred.every(f=>f(S))}
}
function directQ(P,W,delta,s,t,c){let D=P.map(p=>{let v=c.map((x,i)=>qsub(x,Q(p[i])));return qa(sqrQ(v[0]),sqrQ(v[1]))});
function compare(i,j,strict){let k=mul(delta,add(W[i],W[j])),L=qsub(qsub(D[i],D[j]),Q(rsq(k)));if(!sgn(k))return strict?qs(qsub(D[i],D[j]))<0:qs(qsub(D[i],D[j]))<=0;
if(qs(L)<0)return true;if(qs(L)===0)return !strict||qs(D[j])>0;let r=qs(qsub(sqrQ(L),qm(Q(mul(four,rsq(k))),D[j])));return strict?r<0:r<=0}
return compare(s,t,false)&&compare(t,s,false)&&P.every((_,j)=>j===s||j===t||compare(s,j,true)&&compare(t,j,true))}
function decide(P,W,delta,s,t){let K=mul(delta,add(W[s],W[t]));assert(cmp(rsq(K),d2(P[s],P[t]))<0,"endpoint disks overlap");let {rows,ok}=pairFormula(P,W,delta,s,t),T={boundary:0,isolationNodes:0,isolatedRoots:0,openArcTests:0,sideTests:0,rootTests:0},w=arrangement(rows,ok,T);
if(w?.center){let c=w.center.map(([a,b,d])=>Q(R(...a),R(...b),BigInt(d)));assert(directQ(P,W,delta,s,t,c),"direct witness mismatch")}
return {yes:w!==null,witness:w,T}}
function nominalFacet(P,s,t){let w=scale(vs(P[t],P[s]),two),b=sub(norm(P[t]),norm(P[s])),o=scale(w,div(b,norm(w))),d=perp(w),lo=null,hi=null;for(let j=0;j<P.length;j++)if(j!==s&&j!==t){let a=scale(vs(P[j],P[s]),two),B=sub(sub(norm(P[j]),norm(P[s])),dot(a,o)),A=dot(a,d);if(!sgn(A)){if(sgn(B)<=0)return false;continue}let x=div(B,A);if(sgn(A)>0){if(hi===null||cmp(x,hi)<0)hi=x}else if(lo===null||cmp(x,lo)>0)lo=x;if(lo!==null&&hi!==null&&cmp(lo,hi)>=0)return false}return true}
let seed=313;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let banks=[];
function run(P,W,d,s,t,want,name){let A=decide(P,W,d,s,t);if(want!==null)assert(A.yes===want,name+" got "+A.yes);if(!sgn(d))assert(A.yes===nominalFacet(P,s,t),"nominal straight Voronoi mismatch");let F=pairFormula(P,W,d,s,t),samples=0,actualFacets=0;for(let i=0;i<20;i++){let c=V(R(rnd(81)-40,7),R(rnd(83)-41,7)).map(x=>Q(x)),good=directQ(P,W,d,s,t,c),yes=F.ok(F.rows.map(r=>qs(evalC(r,c))));assert(good===yes);if(good){assert(A.yes);samples++}}
for(let i=0;i<12;i++){let Q=P.map((p,j)=>{let x,y;do{x=rnd(21)-10;y=rnd(21)-10}while(x*x+y*y>100);return va(p,scale(V(R(x,10),R(y,10)),mul(d,W[j])))});if(Q.some((p,i)=>Q.slice(i+1).some(q=>!sgn(d2(p,q)))))continue;if(nominalFacet(Q,s,t)){assert(A.yes);actualFacets++}}banks.push({P:P.map(p=>p.map(ser)),W:W.map(ser),delta:ser(d),s,t,name,...A,samples,actualFacets});return A}
function diamond(a,b){return [V(a,zero),V(zero,b),V(neg(a),zero),V(zero,neg(b))]}
for(let [a0,b0,w0,v0] of [[[5,4],[1,1],[1,1],[1,1]],[[11,10],[1,1],[2,1],[1,2]],[[1000001,1000000],[1,1],[1,1],[1,1]]]){let a=R(...a0),b=R(...b0),w=R(...w0),v=R(...v0),P=diamond(a,b),W=[w,v,w,v],crit=div(sub(a,b),add(w,v));for(let [d,yes] of [[zero,false],[div(crit,two),false],[crit,false],[mul(crit,R(3,2)),true]])run(P,W,d,0,2,yes,"new horizontal facet");run(P,W,crit,1,3,true,"existing vertical facet")}
let square=diamond(one,one), W=[one,one,one,one];for(let [i,j] of [[0,2],[1,3]]){run(square,W,zero,i,j,false,"square absent diagonal");run(square,W,R(1n,1n<<128n),i,j,true,"square arbitrarily small positive")}
run(square,W,zero,0,1,true,"square hull side");
let partial=[V(zero,zero),V(R(4),zero),V(one,one)],ww=[one,one,one];run(partial,ww,zero,0,1,true,"triangle all facets");run(partial,ww,R(1,4),0,1,true,"triangle positive");
run([V(zero,zero),V(R(4),zero),V(one,zero)],[one,one,one],R(1,2),0,1,true,"strict K=D boundary");
run(square,[zero,one,zero,one],R(1,100),0,2,true,"fixed endpoints movable blockers");
run(square,[zero,zero,zero,zero],R(1,100),0,2,false,"all fixed square");
for(let b=0;b<12;b++){let P=[];while(P.length<4){let p=[rnd(13)-6,rnd(15)-7];if(!P.some(q=>q[0]===p[0]&&q[1]===p[1]))P.push(p)}P=P.map(p=>p.map(x=>R(x)));let W=P.map(()=>R(1+rnd(4),2)),d=R(1,10),s=rnd(4),t=(s+1+rnd(3))%4;if(cmp(rsq(mul(d,add(W[s],W[t]))),d2(P[s],P[t]))>=0)continue;let A=run(P,W,zero,s,t,null,"random zero");let B=run(P,W,d,s,t,A.yes?true:null,"random positive")}
let generic=[];
function genTest(rows,ok,expected){let T={boundary:0,isolationNodes:0,isolatedRoots:0,openArcTests:0,sideTests:0,rootTests:0},w=arrangement(rows,ok,T);assert(w&&w.type===expected);generic.push({expected,witness:w,T})}
genTest([linPoly(V(one,zero),zero),linPoly(V(zero,one),zero),linPoly(V(one,zero),one),linPoly(V(zero,one),one)],S=>S[0]>0&&S[1]>0&&S[2]<0&&S[3]<0,"side");
genTest([linPoly(V(one,zero),one),linPoly(V(zero,one),one)],S=>S[0]===0&&S[1]===0,"root");
let result={banks,generic};if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(result,null,2));else{store("A3RobustFacetBirthData",result);let sum=k=>banks.reduce((s,r)=>s+r.T[k],0);text({banks:banks.length,yes:banks.filter(x=>x.yes).length,boundary:sum("boundary"),isolationNodes:sum("isolationNodes"),isolatedRoots:sum("isolatedRoots"),openArcTests:sum("openArcTests"),sideTests:sum("sideTests"),rootTests:sum("rootTests"),samples:banks.length*20})}