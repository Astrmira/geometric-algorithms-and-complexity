// Run: node replay.mjs  (no external packages; all symbolic scalar operations below are integer-exact).
const ok=(x,m)=>{if(!x)throw Error(m)};
const A=[1,1,-2,-1],B=[1,0,-3,1],V=[1,-21,144,-321],D=[1,-10,71,-161];
function val(P,x){return P.reduce((s,z)=>s*x+z,0)}
function ratval(P,p,q){return P.reduce((s,z,i)=>s*p+z*q**i,0)}
function disc(P){const [a,b,c,d]=P;return b*b*c*c-4*a*c**3-4*b**3*d-27*a*a*d*d+18*a*b*c*d}
function plus(P,Q){return P.map((x,i)=>x+Q[i])}function minus(P,Q){return P.map((x,i)=>x-Q[i])}
function sc(P,y){return P.map(x=>x*y)}
function mul(P,Q,f){const t=[0,0,0,0,0];P.forEach((a,i)=>Q.forEach((b,j)=>t[i+j]+=a*b));for(let j=4;j>=3;j--)for(let i=0;i<3;i++)t[j-3+i]-=t[j]*f[3-i];return t.slice(0,3);}
function sub(P,Q,f){return plus(plus([P[0],0,0],sc(Q,P[1])),sc(mul(Q,Q,f),P[2]));}
function key(P){return P.join(",")}function eq(P,Q){return key(P)===key(Q)}
const x=[0,1,0],one=[1,0,0],zero=[0,0,0];
function orbit(f){const y=minus(mul(x,x,f),[2,0,0]);const z=sub(y,y,f);ok(eq(sub(z,y,f),x),"not cyclic");const O=[x,y,z];ok(new Set(O.map(key)).size===3,"orbit size");for(const a of O){let r=[f[0],0,0];for(let i=1;i<4;i++)r=plus(mul(r,a,f),[f[i],0,0]);ok(eq(r,zero),"not a root");}return O;}
for(const f of [A,B])ok(val(f,-1)!==0&&val(f,1)!==0&&f[0]===1&&Math.abs(f[3])===1,"rational root test");
ok(disc(A)===49&&disc(B)===81,"discriminants");
const O=orbit(A),U=orbit(B);const embed=(v,side)=>side?[v[0],0,0,v[1],0,0,v[2],0,0]:[...v,0,0,0,0,0,0];
const diffs=O.flatMap(a=>U.map(b=>minus(plus(embed(b,true),[7,0,0,0,0,0,0,0,0]),embed(a,false))));ok(new Set(diffs.map(key)).size===9,"orbit of b−a");
function tr(P,f,org){const Q=org.map(q=>sub(P,q,f)).reduce(plus,zero);ok(Q[1]===0&&Q[2]===0,"nonrational trace");return Q[0];}
const variances=[];for(const [f,org,expected,deltaSq] of [[A,O,42,14],[B,U,54,18]]){
 for(let i=0;i<3;i++){const z=minus(sc(org[i],3),[tr(org[i],f,org),0,0]);ok(tr(mul(z,z,f),f,org)===expected,"centered norm");}
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(j!==i){const d=minus(org[i],org[j]);ok(tr(d,f,org)===0&&tr(mul(d,d,f),f,org)===deltaSq,"conjugate differences");}
 variances.push({centeredNormTimes9:expected,gapNorm:deltaSq});
}
const intervals=[[A,[-4,-2,-2,0,2,3]],[V,[10,11,14,15,17,18]]];for(const [P,bds] of intervals){for(let i=0;i<6;i+=2)ok(ratval(P,bds[i],2)*ratval(P,bds[i+1],2)<0,"root interval");}
const winners=[];for(const [t,q] of [[-3,1],[-1,1],[0,1],[2,1],[6,1],[15,2],[10,1]]){const v=[-ratval(A,t,q),0,ratval(V,t,q)];winners.push(["H","I","R"][v.indexOf(Math.max(...v))]);}ok(winners.join("")==="HIHIRIR","envelope word");
const signatures=[A,V,D].map(([a,b,c])=>({trace:-b,centeredNormTimes3:2*b*b-6*c}));
ok(new Set(signatures.map(s=>s.trace)).size===3,"trace collision");ok(new Set(signatures.map(s=>s.centeredNormTimes3)).size===3,"norm collision");
for(const {gapNorm} of variances)for(const s of signatures)ok(3*gapNorm!==s.centeredNormTimes3,"rational endpoint degeneracy");
ok(D[1]**2-3*D[2]<0,"H/R difference not monotone");
console.log(JSON.stringify({cyclicCubicDiscriminants:[disc(A),disc(B)],compositumDifferenceOrbit:new Set(diffs.map(key)).size,variances,signatures,envelope:winners.join(""),oldFiniteRuns:5,rationallyPairableFiniteRuns:0,realPairableFiniteRunsAtLeast:1,earlyRootsDoubledIntervals:intervals[0][1],lateRootsDoubledIntervals:intervals[1][1]},null,2));