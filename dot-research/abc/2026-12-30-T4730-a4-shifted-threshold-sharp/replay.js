const result=(()=>{
'use strict';let stats={asserts:0,banks:0,ordered:0,coreCoverage:0,primalRows:0,dualRows:0,pairChecks:0,hyperBanks:0,hyperRows:0,euclidBanks:0,euclidRows:0};
function assert(x,m){stats.asserts++;if(!x)throw Error(m)}
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},R=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]},add=(a,b)=>R(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),gt=(a,b)=>a[0]*b[1]>a[1]*b[0],eq=(a,b)=>a[0]*b[1]===a[1]*b[0],sum=A=>A.reduce(add,R(0)),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),norm=a=>dot(a,a),range=n=>Array.from({length:n},(_,i)=>i),out=a=>a.map(String);
let banks=[];for(let d=2;d<=12;d++)for(let c of [R(0),R(1),R(4),R(31),R(101,3)]){
let a=2;while(!gt(R(a*a*(d-1),d),c))a++;let Z=2*d*a,U=range(d).map(i=>range(d).map(j=>R(a*(i===j?d-1:-1),d))),P=U.map(v=>v.map(x=>add(mul(R(-d),x),R(Z)))),S=[...U,...P],n=2*d;
assert(new Set(S.map(v=>v.map(x=>x.join('/')).join(','))).size===n,'true distinct actual V');assert(S.every(v=>gt(norm(v),c)),'actual self coverable');for(let j=0;j<d;j++)assert(eq(sum(U.map(v=>v[j])),R(0)),'true centered core');
let M=S.map((p,i)=>S.map((v,j)=>{let ok=gt(mul(R(2),dot(p,v)),add(norm(v),c)),want=i<d?j===i:j>=d||j!==i-d;assert(ok===want,'actual full shifted table');stats.ordered++;return ok}));
for(let i=0;i<n;i++){let score=M[i].slice(0,d).filter(Boolean).length;assert(score===(i<d?1:d-1),'dual candidate coverage exact');assert(geq(R(1),R(score,d-1)),'dual feasible');stats.dualRows++;stats.coreCoverage+=score;
let covered=range(d).filter(j=>M[d+j][i]).length;assert(geq(R(covered,d-1),R(1)),'primal target coverage exact');stats.primalRows++;assert(!M[i].every(Boolean),'no singleton covers all')}
for(let i=0;i<d;i++)for(let j=i+1;j<d;j++){assert(range(n).every(k=>M[d+i][k]||M[d+j][k]),'every true two outer pair covers entire stock');stats.pairChecks++}
if(eq(c,R(1))||eq(c,R(0))){let V=S.map(v=>v.map(x=>div(x,norm(v))));if(eq(c,R(1))){assert(V.every(v=>gt(R(1),norm(v))),'genuine Poincare sites');let H=V.map(v=>({t:div(add(R(1),norm(v)),sub(R(1),norm(v))),p:v.map(x=>div(mul(R(2),x),sub(R(1),norm(v))))}));for(let h of H)assert(eq(sub(mul(h.t,h.t),norm(h.p)),R(1)),'true hyperboloid unit');for(let i=0;i<n;i++)for(let j=0;j<n;j++){assert(gt(dot(H[i].p,H[j].p),mul(sub(H[i].t,R(1)),H[j].t))===M[i][j],'actual hyperbolic strict comparisons');stats.hyperRows++}stats.hyperBanks++}
else{for(let i=0;i<n;i++)for(let j=0;j<n;j++){assert(gt(mul(R(2),dot(V[i],V[j])),norm(V[i]))===M[i][j],'actual Euclidean strict comparisons');stats.euclidRows++}stats.euclidBanks++}}
stats.banks++;banks.push({d,c:out(c),a,Z,W:out(R(d,d-1)),K:2,ordered:n*n,sites:S.map(v=>v.map(out))})}
function geq(a,b){return !gt(b,a)}
return {stats,banks}

})();console.log(JSON.stringify(result));
