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
function univariate(polys,den,T){polys=polys.map(trim);den=trim(den);assert(den.length);let A=[...polys,den];T.univariate++;
if(polys.some(p=>p.length===1&&qs(p[0])>0))return null;
let {lo,hi,out}=rootsTogether(A,T);
function sample(t){T.signTests++;return evalp(den,t)!==0&&polys.every(p=>evalp(p,t)<=0)}
for(let t of [lo,hi,...out.map(o=>o.b)])if(sample(t))return {sample:ser(t)};
for(let o of out){T.signTests++;if(o.active.includes(polys.length))continue;let t=div(add(o.a,o.b),two);if(polys.every((p,i)=>o.active.includes(i)||evalp(p,t)<=0))return {rootInterval:[ser(o.a),ser(o.b)],vanishing:o.active}}
return null}
function rows(P,W,delta){let A=[];for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){let d=vs(P[i],P[j]),D=norm(d),K=mul(delta,add(W[i],W[j])),K2=rsq(K);assert(sgn(D)>0);if(cmp(K2,D)>=0)continue;let m=scale(va(P[i],P[j]),R(1,2)),F=sub(D,K2);A.push({i,j,d,m,D,K,K2,F})}return A}
function conicValue(row,c){let w=c.map((x,i)=>qsub(x,Q(row.m[i]))),lin=d=>qa(qm(Q(d[0]),w[0]),qm(Q(d[1]),w[1])),X=lin(row.d),Y=lin(perp(row.d));return qsub(qsub(qm(Q(mul(four,row.F)),sqrQ(X)),qm(Q(mul(four,row.K2)),sqrQ(Y))),Q(mul(mul(row.K2,row.F),row.D)))}
function paramPolys(row,A,T){let D,N,vertex=null;
if(!sgn(row.K)){D=[q1];N=row.m.map((x,i)=>[Q(x),Q(perp(row.d)[i])])}
else{let a2=div(mul(row.K2,row.D),four),b2=div(mul(row.F,row.D),four),a=qsqrt(a2),X=[qm(qn(a),Q(b2)),q0,qm(qn(a),Q(a2))],Y=[q0,qm(qn(a),Q(mul(two,b2)))];D=[Q(b2),q0,Q(neg(a2))];N=row.m.map((m,i)=>pa(pscale(D,Q(m)),pscale(pa(pscale(X,Q(row.d[i])),pscale(Y,Q(perp(row.d)[i]))),Q(div(one,row.D)))));vertex=row.m.map((m,i)=>qa(Q(m),qm(a,Q(div(row.d[i],row.D)))))}
if(vertex&&A.every(r=>qs(conicValue(r,vertex))<=0))return {vertex:vertex.map(serQ)};
let polys=A.map(r=>{let w=N.map((p,i)=>ps(p,pscale(D,Q(r.m[i])))),lin=d=>pa(pscale(w[0],Q(d[0])),pscale(w[1],Q(d[1]))),X=lin(r.d),Y=lin(perp(r.d));return ps(ps(pscale(pm(X,X),Q(mul(four,r.F))),pscale(pm(Y,Y),Q(mul(four,r.K2)))),pscale(pm(D,D),Q(mul(mul(r.K2,r.F),r.D))))});
assert(!polys[A.indexOf(row)].length,"not own curve");let W=univariate(polys,D,T);if(W?.sample){let t=R(...W.sample),den=evalQ(D,t),c=N.map(p=>qd(evalQ(p,t),den));assert(A.every(r=>qs(conicValue(r,c))<=0));W.center=c.map(serQ)}return W}
function decision(P,W,delta){let A=rows(P,W,delta),T={boundary:0,univariate:0,isolationNodes:0,isolatedRoots:0,signTests:0};if(!A.length)return {yes:true,witness:{wholePlane:true},T};
for(let r of A){T.boundary++;let w=paramPolys(r,A,T);if(w)return {yes:true,witness:{pair:[r.i,r.j],...w},T}}return {yes:false,witness:null,T}}
function pairOK(P,W,delta,c){let D=P.map(p=>d2(p,c));for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){let K=mul(delta,add(W[i],W[j])),A=cmp(D[i],D[j])>=0?D[i]:D[j],B=cmp(D[i],D[j])>=0?D[j]:D[i],L=sub(sub(A,B),rsq(K));if(sgn(L)>0&&cmp(rsq(L),mul(four,mul(rsq(K),B)))>0)return false}return true}
function pairOKQ(P,W,delta,c){let D=P.map(p=>{let v=c.map((x,i)=>qsub(x,Q(p[i])));return qa(sqrQ(v[0]),sqrQ(v[1]))});for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){let K=mul(delta,add(W[i],W[j])),A=qs(qsub(D[i],D[j]))>=0?D[i]:D[j],B=qs(qsub(D[i],D[j]))>=0?D[j]:D[i],L=qsub(qsub(A,B),Q(rsq(K)));if(qs(L)>0&&qs(qsub(sqrQ(L),qm(Q(mul(four,rsq(K))),B)))>0)return false}return true}
const z=zero,min=(a,b)=>cmp(a,b)<0?a:b,max=(a,b)=>cmp(a,b)>0?a:b;
function widthOK(P,c,s){let D=P.map(p=>d2(p,c)),A=D.reduce(max),B=D.reduce(min),L=sub(sub(A,B),rsq(s));return sgn(L)<=0||cmp(rsq(L),mul(R(4),mul(rsq(s),B)))<=0}
function val(P,t){return add(P[0],mul(t,add(P[1],mul(t,P[2]))))}
function feasiblePoly(P,I){let {lo,hi}=I,a=sgn(P[2]),b=sgn(P[1]),x=null;
function check(x){assert((lo===null||cmp(x,lo)>=0)&&(hi===null||cmp(x,hi)<=0));return sgn(val(P,x))<=0?x:null}
if(a>0){x=div(neg(P[1]),mul(two,P[2]));if(lo!==null&&cmp(x,lo)<0)x=lo;if(hi!==null&&cmp(x,hi)>0)x=hi;return check(x)}
if(a===0&&b===0){return check(lo??hi??z)}
let candidates=[lo,hi].filter(x=>x!==null);for(let x of candidates){let p=check(x);if(p!==null)return p}
let direction=a<0?(lo===null?-1:hi===null?1:0):(b>0&&lo===null?-1:b<0&&hi===null?1:0);
if(!direction)return null;
let t=direction>0?max(lo??z,one):min(hi??z,neg(one));while(sgn(val(P,t))>0)t=mul(t,two);return check(t)}
function clip(rows,row){let v=row.v,o=scale(v,div(row.b,norm(v))),d=V(neg(v[1]),v[0]),lo=null,hi=null;for(let r of rows){let A=dot(r.v,d),B=sub(r.b,dot(r.v,o));if(!sgn(A)){if(sgn(B)<0)return null;continue}let q=div(B,A);if(sgn(A)>0)hi=hi===null?q:min(hi,q);else lo=lo===null?q:max(lo,q);if(lo!==null&&hi!==null&&cmp(lo,hi)>0)return null}return {o,d,lo,hi}}
function uniformDecision(P,s){let T={cells:0,lines:0,nonempty:0,polytests:0},n=P.length;if(n<=1)return {yes:true,c:P[0]??V(z,z),T};for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j){T.cells++;let rows=[];for(let k=0;k<n;k++){if(k!==i)rows.push({v:scale(vs(P[i],P[k]),two),b:sub(norm(P[i]),norm(P[k]))});if(k!==j)rows.push({v:scale(vs(P[k],P[j]),two),b:sub(norm(P[k]),norm(P[j]))})}
for(let row of rows){T.lines++;let I=clip(rows,row);if(!I)continue;T.nonempty++;let {o,d}=I,u=vs(o,P[i]),v=vs(o,P[j]),A=[norm(u),mul(two,dot(u,d)),norm(d)],B=[norm(v),mul(two,dot(v,d)),norm(d)],L=[sub(sub(A[0],B[0]),rsq(s)),sub(A[1],B[1]),z];
let t=feasiblePoly(L,I);T.polytests++;if(t===null){let k=mul(R(4),rsq(s)),G=[sub(rsq(L[0]),mul(k,B[0])),sub(mul(two,mul(L[0],L[1])),mul(k,B[1])),sub(rsq(L[1]),mul(k,B[2]))];t=feasiblePoly(G,I);T.polytests++}
if(t!==null){let c=va(o,scale(d,t));assert(widthOK(P,c,s));assert(rows.every(r=>cmp(dot(r.v,c),r.b)<=0));return {yes:true,c,i,j,T}}}
}return {yes:false,c:null,T}}
let seed=452;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let banks=[];
function run(P,W,d,want,name){let A=decision(P,W,d);if(want!==null)assert(A.yes===want,name+" got "+A.yes);if(A.yes&&(A.witness.center||A.witness.vertex)){let c=(A.witness.center??A.witness.vertex).map(([a,b,d])=>Q(R(...a),R(...b),BigInt(d)));assert(pairOKQ(P,W,d,c));}let S=rows(P,W,d),samples=0;for(let i=0;i<24;i++){let c=V(R(rnd(81)-40,5),R(rnd(83)-41,5)),good=pairOK(P,W,d,c),yes=S.every(r=>qs(conicValue(r,c.map(x=>Q(x))))<=0);assert(good===yes);if(good){assert(A.yes);samples++}}
banks.push({P:P.map(p=>p.map(ser)),W:W.map(ser),delta:ser(d),name,...A,samples});return A}
for(let [a0,b0,w0,v0] of [[[5,4],[1,1],[1,1],[1,1]],[[11,10],[1,1],[2,1],[1,2]],[[13,10],[1,1],[1,2],[3,2]]]){let a=R(...a0),b=R(...b0),w=R(...w0),v=R(...v0),P=[V(a,zero),V(zero,b),V(neg(a),zero),V(zero,neg(b))],W=[w,v,w,v],crit=div(sub(a,b),add(w,v));for(let [D,yes] of [[div(crit,two),false],[crit,true],[mul(crit,R(3,2)),true]])run(P,W,D,yes,"weighted diamond")}
for(let a0 of [[11,10],[6,5]]){let a=R(...a0),P=[V(a,zero),V(zero,one),V(neg(a),zero),V(zero,neg(one))],W=[zero,zero,one,zero],crit=sub(a,div(one,a));for(let [d,yes] of [[div(crit,two),false],[crit,true],[mul(crit,R(3,2)),true]])run(P,W,d,yes,"one moving")}
for(let [raw,d,yes,name] of [[[[0,0],[1,0],[3,0],[5,0]],[0,1],false,"collinear zero"],[[[0,0],[1,0],[3,0],[5,0]],[1,100],true,"collinear positive"],[[[0,0],[1,0],[1,1],[0,1]],[0,1],true,"square zero"],[[[0,0],[3,0],[2,3],[0,1]],[0,1],false,"noncyclic zero"]])run(raw.map(p=>p.map(x=>R(x))),[one,one,one,one],R(...d),yes,name);
for(let b=0;b<12;b++){let P=[];while(P.length<4){let p=[rnd(13)-6,rnd(15)-7];if(!P.some(q=>q[0]===p[0]&&q[1]===p[1]))P.push(p)}P=P.map(p=>p.map(x=>R(x)));run(P,P.map(()=>R(1+rnd(4),2)),R(1+rnd(7),5),null,"random weights")}
for(let b=0;b<22;b++){let raw=[];while(raw.length<4){let p=[rnd(17)-8,rnd(19)-9];if(!raw.some(q=>q[0]===p[0]&&q[1]===p[1]))raw.push(p)}let P=raw.map(p=>p.map(x=>R(x))),D=R(1+rnd(29),10),U=uniformDecision(P,mul(two,D));run(P,[one,one,one,one],D,U.yes,"independent uniform annulus cross-check")}
let result={banks};if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(result,null,2));else{store("A3WeightedAnnulusData",result);let sum=k=>banks.reduce((s,r)=>s+r.T[k],0);text({banks:banks.length,yes:banks.filter(x=>x.yes).length,boundary:sum("boundary"),univariate:sum("univariate"),isolationNodes:sum("isolationNodes"),isolatedRoots:sum("isolatedRoots"),signTests:sum("signTests"),samples:banks.length*24})}