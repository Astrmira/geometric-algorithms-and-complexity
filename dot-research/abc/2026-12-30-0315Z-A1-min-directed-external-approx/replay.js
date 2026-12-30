/* Exact minimum-weight directed external-query approximation via inverse polar hull.
   Run under Node; no dependencies. */
const assert=(x,m)=>{if(!x)throw Error(m||"assert")},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a},R=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sgn=a=>a[0]<0n?-1:a[0]>0n?1:0,cmp=(a,b)=>sgn(sub(a,b)),z=R(0n),one=R(1n),V=(x,y)=>[R(x),R(y)],vs=(a,b)=>a.map((v,i)=>sub(v,b[i])),va=(a,b)=>a.map((v,i)=>add(v,b[i])),scale=(a,c)=>a.map(v=>mul(v,c)),dot=(a,b)=>add(mul(a[0],b[0]),mul(a[1],b[1])),norm=a=>dot(a,a),cr=(a,b)=>sub(mul(a[0],b[1]),mul(a[1],b[0])),ori=(a,b,c)=>sgn(cr(vs(b,a),vs(c,a))),O=V(0,0);
function constraintsFeasible(q,C){return C.every(({v,h})=>cmp(dot(v,q),h)<=0)}
function intersect(a,b){let d=cr(a.v,b.v);if(!sgn(d))return null;return [div(sub(mul(a.h,b.v[1]),mul(a.v[1],b.h)),d),div(sub(mul(a.v[0],b.h),mul(a.h,b.v[0])),d)]}
function ballHits(B,C,count){count.ballTests++;let ok=q=>{count.projectionCandidates++;return cmp(norm(vs(q,B.c)),B.r2)<0&&constraintsFeasible(q,C)};
if(ok(B.c))return true;
for(let a of C){let vn=norm(a.v);if(!sgn(vn))continue;let q=vs(B.c,scale(a.v,div(sub(dot(a.v,B.c),a.h),vn)));if(ok(q))return true}
for(let i=0;i<C.length;i++)for(let j=0;j<i;j++){let q=intersect(C[i],C[j]);if(q&&ok(q))return true}
return false}
function instance(raw,lambda2,w,allowed,mandatory){
let P=[O,...raw.map(p=>V(...p))],L=R(...lambda2),Lm=sub(L,one);assert(sgn(Lm)>0);let X=P.map((p,i)=>i?scale(p,div(R(2),norm(p))):p),B=P.slice(1).map(p=>({c:scale(p,div(L,Lm)),r2:mul(div(L,mul(Lm,Lm)),norm(p))})),ids=[0,...allowed],c=[0,...w];
assert(mandatory.every(i=>allowed.includes(i)&&c[i]===0));
return {P,X,B,ids,c,mandatory,raw,lambda2,w,allowed}}
function direct(I,S,T){let C=S.filter(i=>i!==0).map(i=>({v:I.X[i],h:one}));return I.B.every(B=>!ballHits(B,C,T))}
function cost(I,S){return S.reduce((s,i)=>s+I.c[i],0)}
function brute(I){let C=I.ids.filter(i=>i!==0),best=null,witness=null,T={ballTests:0,projectionCandidates:0,subsets:0};for(let mask=0;mask<1<<C.length;mask++){let a=C.filter((_,i)=>mask>>i&1);if(!I.mandatory.every(i=>a.includes(i)))continue;T.subsets++;if(direct(I,a,T)){let c=cost(I,a);if(best===null||c<best){best=c;witness=a}}}
return {best,witness,T}}
function solve(I){let {X,ids,c}=I,T={ballTests:0,projectionCandidates:0,triples:0,goodTriples:0,dpStates:0,dpTransitions:0,closures:0,degenerate:0},best=null,witness=null,method=null;function update(S,M){let C=[...new Set(S.concat(I.mandatory))].filter(i=>i!==0),v=cost(I,C);if(best===null||v<best){best=v;witness=C;method=M}}
let C=ids.filter(i=>i!==0);for(let a of [0,...C])for(let b of [0,...C])if(a<=b){let S=[...new Set([a,b])].filter(i=>i!==0);T.degenerate++;if(direct(I,S,T))update(S,"small subset")}
const map=new Map(),key=(a,b,c)=>[a,b,c].join(",");
function good(a,b,c){if(a===b||a===c||b===c||ori(X[a],X[b],X[c])<=0)return false;let k=key(a,b,c);if(map.has(k))return map.get(k);T.triples++;let D=[{v:vs(X[a],X[b]),h:z},{v:vs(X[c],X[b]),h:z},{v:X[b],h:one}];let yes=I.B.every(B=>!ballHits(B,D,T));if(yes)T.goodTriples++;map.set(k,yes);return yes}
const edge=(a,b)=>ori(X[a],X[b],O)>=0;
const yx=(a,b)=>cmp(X[a][1],X[b][1])||cmp(X[a][0],X[b][0]);
for(let a of ids){let A=ids.filter(i=>yx(i,a)>0);
const polar=(i,j)=>-sgn(cr(vs(X[i],X[a]),vs(X[j],X[a])));
A.sort((i,j)=>polar(i,j)||cmp(norm(vs(X[i],X[a])),norm(vs(X[j],X[a]))));
for(let f=0;f<A.length;f++){let b=A[f];if(!edge(a,b))continue;
let D=Array.from({length:A.length},()=>new Map());D[f].set(a,{value:c[a]+c[b],path:[a,b]});T.dpStates++;
for(let j=f;j<A.length;j++){let v=A[j];for(let [u,S] of D[j]){if(u!==a&&edge(v,a)&&good(u,v,a)&&good(v,a,b)){T.closures++;update(S.path,"polygon")}
for(let k=j+1;k<A.length;k++){let w=A[k];T.dpTransitions++;if(!polar(v,w)||!edge(v,w)||!good(u,v,w))continue;let val=S.value+c[w],old=D[k].get(v);if(!old||val<old.value){if(!old)T.dpStates++;D[k].set(v,{value:val,path:S.path.concat(w)})}}
}}
}}
if(witness)assert(direct(I,witness,T),"DP witness infeasible");
return {best,witness,method,T}}
let seed=94171;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let cases=[];function test(raw,L,w,A,mandatory,name){let I=instance(raw,L,w,A,mandatory),b=brute(I),d=solve(I);assert(b.best===d.best,"inconsistent "+name+" "+JSON.stringify({raw,L,w,A,mandatory,b,d}));cases.push({raw,L,w,A,mandatory,name,brute:b,dp:d})}
for(let i=0;i<54;i++){let n=3+rnd(5),raw=[];while(raw.length<n){let p=[rnd(17)-8,rnd(19)-9];if((p[0]||p[1])&&!raw.some(q=>p[0]===q[0]&&p[1]===q[1]))raw.push(p)}
let w=raw.map(()=>1+rnd(9)),A=raw.map((_,i)=>i+1).filter(()=>rnd(6)!==0),mandatory=A.filter(()=>rnd(5)===0);for(let i of mandatory)w[i-1]=0;let L=[[101,100],[5,4],[2,1],[4,1],[16,1]][rnd(5)];test(raw,L,w,A,mandatory,"random");}
// Regular axis and collinear controls, zero-cost required arcs.
test([[1,0],[-1,0],[0,1],[0,-1]],[4,1],[1,1,1,1],[1,2,3,4],[],"four axes");
test([[1,0],[2,0],[3,0],[-2,0]],[9,4],[1,2,3,4],[1,2,3,4],[],"collinear");
test([[1,0],[2,0],[4,0]],[9,4],[3,0,1],[1,2,3],[2],"one-sided collinear, mandatory");
test([[2,0],[4,0],[3,1],[1,1],[0,2]],[4,1],[2,3,2,2,5],[1,2,3,4,5],[],"one-sided with origin vertex");
test([[1,0],[-1,0],[0,1],[0,-1],[2,2],[-2,2],[-2,-2],[2,-2]],[3,2],[1,1,1,1,1,1,1,1],[1,2,3,4,5,6,7,8],[],"all quadrants");
test([[1,0],[-1,0],[0,1],[0,-1]],[4,1],[1,1,1,1],[1,2,3],[],"forbidden necessary");
// Both selected halfplanes are necessary to exclude the third open ball.
// The complete selected cell touches it exactly at q=(2,2) for lambda^2=4;
// either single halfplane alone intersects that ball.
for(let L of [[399,100],[4,1],[401,100]]){
let raw=[[4,0],[0,4],[3,3]],w=[1,1,1],A=[1,2],I=instance(raw,L,w,A,[]),T={ballTests:0,projectionCandidates:0},ball=I.B[2],C=[1,2].map(i=>({v:I.X[i],h:one}));
assert(ballHits(ball,[C[0]],T)&&ballHits(ball,[C[1]],T));
assert(ballHits(ball,C,T)===(L[0]<4*L[1]));
test(raw,L,w,A,[],"pair-only exact tangency");
}
let result={cases};if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(result,null,2));else{store("A1ExternalAugResult",result);let sum=(which,k)=>cases.reduce((s,r)=>s+(r[which].T[k]||0),0);text({cases:cases.length,feasible:cases.filter(x=>x.dp.best!==null).length,polygon:cases.filter(x=>x.dp.method==="polygon").length,subsets:sum("brute","subsets"),triples:sum("dp","triples"),goodTriples:sum("dp","goodTriples"),dpStates:sum("dp","dpStates"),dpTransitions:sum("dp","dpTransitions"),closures:sum("dp","closures"),bruteBallTests:sum("brute","ballTests"),dpBallTests:sum("dp","ballTests"),bruteCandidates:sum("brute","projectionCandidates"),dpCandidates:sum("dp","projectionCandidates")})}