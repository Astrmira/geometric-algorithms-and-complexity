// Independent rational support-function controls for the smooth constant-width theorem.
// node A3-constant-width-normal-antipode-replay.js
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function pt(x,y,d){let g=gcd(gcd(x,y),d);return [x/g,y/g,d/g]}
function u(p,q){return pt(q*q-p*p,2n*p*q,q*q+p*p)}
function eq(a,b){return a[0]*b[2]===b[0]*a[2]&&a[1]*b[2]===b[1]*a[2]}
function norm(X){return X[0]**2n+X[1]**2n===X[2]**2n}
const neg=p=>[-p[0],-p[1],p[2]];
function order(a,b){const half=p=>p[1]>0n||p[1]===0n&&p[0]>0n?0:1;let h=half(a)-half(b);if(h)return h;let z=a[0]*b[1]-a[1]*b[0];return z>0n?-1:z<0n?1:0}
function cpow(x,y,m){let A=1n,B=0n;for(let j=0;j<m;j++)[A,B]=[A*x-B*y,A*y+B*x];return [A,B]}
function add(a,b){let g=gcd(a[1],b[1]),n=a[0]*(b[1]/g)+b[0]*(a[1]/g),d=a[1]*(b[1]/g);let h=gcd(n,d);return [n/h,d/h]}
function mul(a,b){let n=a[0]*b[0],d=a[1]*b[1],g=gcd(n,d);return [n/g,d/g]}
function mk(H,Hp,p){
 let [x,y,d]=p;
 let a=add(mul(H,[x,d]),mul(Hp,[-y,d])),b=add(mul(H,[y,d]),mul(Hp,[x,d]));
 let l=a[1]/gcd(a[1],b[1])*b[1];return pt(a[0]*(l/a[1]),b[0]*(l/b[1]),l)
}
function support(p,terms){let H=[1n,1n],Hp=[0n,1n],R=[1n,1n];for(let {m,c,d,phase} of terms){let [C,S]=cpow(p[0],p[1],m),D=p[2]**BigInt(m),w=phase==='cos'?C:S,wprime=BigInt(m)*(phase==='cos'?-S:C);let coeff=[c,d*D];H=add(H,mul(coeff,[w,1n]));Hp=add(Hp,mul(coeff,[wprime,1n]));R=add(R,mul(coeff,[BigInt(1-m*m)*w,1n]))}return {X:mk(H,Hp,p),R}}
function dist(p,q){let x=p[0]*q[2]-q[0]*p[2],y=p[1]*q[2]-q[1]*p[2],d=p[2]*q[2];return [x*x+y*y,d*d]}
function cmp(a,b){let c=a[0]*b[1]-a[1]*b[0];return c<0n?-1:c>0n?1:0}
function chk(c,s){if(!c)throw Error(s)}
let out={curves:0,stocks:0,sites:0,normalWidthIdentities:0,positiveCurvatureChecks:0,oppositeRadiusSumChecks:0,nearestRows:0,allTargetRows:0,normalFarthestChecks:0,helperPairs:0,helperTargetChecks:0,forcedCrossingChecks:0,badSideHistogram:[0,0],exactNonCircularSupportSamples:[]};
let seed=142311816;const next=()=>seed=(Math.imul(seed,1664525)+1013904223)>>>0;
function one(terms,U){
  U=U.slice().sort(order);let N=U.length,ix=Array.from({length:N},(_,i)=>i);
  chk(U.every(norm),'unit parameter');let P=U.map(x=>support(x,terms).X),D=P.map(p=>P.map(q=>dist(p,q))),good=(s,h,t)=>cmp(D[h][t],D[s][t])<0;
  out.stocks++;out.sites+=N;for(let i of ix){let u=U[i],a=support(u,terms),b=support(neg(u),terms);
    let q=pt((a.X[0]*u[2]-2n*u[0]*a.X[2]),(a.X[1]*u[2]-2n*u[1]*a.X[2]),a.X[2]*u[2]);chk(eq(q,b.X),'width exact');out.normalWidthIdentities++;
    chk(a.R[0]>0n&&b.R[0]>0n,'positive radius');out.positiveCurvatureChecks+=2;chk(cmp(add(a.R,b.R),[2n,1n])===0,'curvature antipodal sum');out.oppositeRadiusSumChecks++;
    let seq=Array.from({length:N-1},(_,j)=>(i+1+j)%N),prev=seq[N-2],succ=seq[0];
    for(let j of seq){chk(cmp(dist(P[j],b.X),dist(P[i],b.X))<0,'unique normal farthest');out.normalFarthestChecks++}
    for(let t of seq){chk(good(i,prev,t)||good(i,succ,t),'hull cycle');out.allTargetRows++}
    let A=seq.filter(h=>good(i,h,succ)),B=seq.filter(h=>good(i,h,prev));out.nearestRows+=2;
    for(let h of A)for(let g of B){out.helperPairs++;for(let t of seq){chk(good(i,h,t)||good(i,g,t),'neighbor rows suffice');out.helperTargetChecks++}}
  }
  let bad=0;
  for(let i of ix){let j=(i+1)%N,arc=Array.from({length:N-2},(_,k)=>(j+1+k)%N);let A=arc.filter(h=>good(i,h,j)),B=arc.filter(h=>good(j,h,i));if(A.some(h=>B.includes(h)))bad++;else for(let a of A)for(let b of B){chk(arc.indexOf(a)<arc.indexOf(b),'crossing alternatives');out.forcedCrossingChecks++}}
  chk(bad<=1,'only one optional side');out.badSideHistogram[bad]++;
}
const banks=[
 [{m:3,c:1n,d:16n,phase:'cos'}],
 [{m:3,c:1n,d:9n,phase:'cos'}],
 [{m:3,c:-1n,d:11n,phase:'sin'}],
 [{m:5,c:1n,d:25n,phase:'cos'}],
 [{m:7,c:1n,d:49n,phase:'sin'}],
 [{m:3,c:1n,d:12n,phase:'cos'},{m:5,c:-1n,d:100n,phase:'sin'}],
 [{m:3,c:1n,d:24n,phase:'sin'},{m:5,c:1n,d:48n,phase:'cos'},{m:7,c:1n,d:400n,phase:'cos'}]
];
for(const t of banks){
  const Rbound=t.reduce((r,{m,c,d})=>add(r,[-BigInt(m*m-1)*abs(c),d]),[1n,1n]);chk(Rbound[0]>0n,'uniform curvature bound');
  // Strict noncircularity: nonzero independent odd harmonic other than the first.
  out.curves++;
  out.exactNonCircularSupportSamples.push({terms:t.map(x=>({...x,c:String(x.c),d:String(x.d)})),uniformRadiusLower:Rbound.map(String),atRationalNormal:support(pt(3n,4n,5n),t).X.map(String)});
  for(let w=0;w<32;w++){let n=4+next()%15,U=[];if(w%3===0)U=[pt(1n,0n,1n),pt(0n,1n,1n),pt(-1n,0n,1n),pt(0n,-1n,1n)];while(U.length<n){let x=u(BigInt((next()%81)-40),BigInt(1+next()%77));if(!U.some(p=>eq(p,x)))U.push(x)}one(t,U)}
}
// Independent finite control of the genuinely flat normal-antipode interval.
// For q=10^60, 2 atan(1/q)<2/q<10^-51<.1 exp(-100) since e<3 and 3^100<10^50.
const Q=10n**60n,V=u(1n,Q),left=pt(-V[1],V[0],V[2]),mid=pt(0n,1n,1n),right=pt(V[1],V[0],V[2]),bottom=pt(0n,0n,1n);
chk(2n*10n**51n<Q,'plateau parameter bound');
const S=[left,bottom,right,mid];
for(let t of [left,mid,right])chk(cmp(dist(t,bottom),[1n,1n])===0,'plateau radius exact');
function orient(a,b,c){let x=b[0]*a[2]-a[0]*b[2],y=b[1]*a[2]-a[1]*b[2],X=c[0]*a[2]-a[0]*c[2],Y=c[1]*a[2]-a[1]*c[2];return x*Y-y*X}
chk(S.every((p,j)=>orient(p,S[(j+1)%4],S[(j+2)%4])>0n),'strict convex plateau stock');
// Rational inequalities used in uniform curvature/normal-chord estimates.
chk(cmp([599n,600n],[1n,4n])>0,'positive bracket');
chk(cmp(add([1n,2n],add([-2n,100n],[-15n,40000n])),[0n,1n])>0,'positive curvature radius');
chk(cmp([599n,1200n],[1n,200n])>0,'normal line tangent bound');
chk(cmp(add(mul([1n,2n],add([1n,2n],[-1n,400n])),[-15n,40000n]),[0n,1n])>0,'late transition positive slack');
out.flatNormalPlateau={angularQ:String(Q),stock:S.map(p=>p.map(String)),radiusSquared:'1',strictlyConvexFourPoint:true,uniformRlower:'19185/40000',lateTransitionSlack:'1987/8000'};
console.log(JSON.stringify(out,null,2));