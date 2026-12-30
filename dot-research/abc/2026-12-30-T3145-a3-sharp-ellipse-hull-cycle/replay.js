// Independent exact replay; run node A3-ellipse-sharp-hull-cycle-replay.js
// All comparisons on actual ellipse points use original unit-circle rational
// coordinates and Q=diag(knum/kden,1); no floating-point geometry.
const abs=x=>x<0n?-x:x;
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a};
const pt=(x,y,d)=>{if(d<0n){x=-x;y=-y;d=-d}const g=gcd(gcd(x,y),d);return [x/g,y/g,d/g]};
const rat=(p,q)=>pt(q*q-p*p,2n*p*q,q*q+p*p);
const eq=(p,q)=>p[0]*q[2]===q[0]*p[2]&&p[1]*q[2]===q[1]*p[2];
const neg=p=>[-p[0],-p[1],p[2]];
function sortAngle(p,q){const half=P=>P[1]>0n||(P[1]===0n&&P[0]>0n)?0:1;let c=half(p)-half(q);if(c)return c;let x=p[0]*q[1]-p[1]*q[0];return x>0n?-1:x<0n?1:0}
function cmp(p,q){let c=p[0]*q[1]-q[0]*p[1];return c<0n?-1:c>0n?1:0}
function dist(p,q,K){let x=p[0]*q[2]-q[0]*p[2],y=p[1]*q[2]-q[1]*p[2],d=p[2]*q[2];return [K[0]*x*x+K[1]*y*y,K[1]*d*d]}
function normal(p,K){let x=p[0],y=p[1],nx=x*K[1],ny=y*K[0],nn=nx*nx+ny*ny,un=x*nx+y*ny;return pt(x*nn-2n*un*nx,y*nn-2n*un*ny,p[2]*nn)}
function rotate(p,q){const c=q*q-1n,s=2n*q,d=q*q+1n;return pt(p[0]*c-p[1]*s,p[0]*s+p[1]*c,p[2]*d)}
function chk(c,s){if(!c)throw Error(s)}
let out={banks:0,stocksN:0,rows:0,prefixIntervalChecks:0,hullCycleRows:0,normalMaximumChecks:0,neighborHelperPairs:0,neighborTargetChecks:0,forcedSideCrossingChecks:0,badSideHistogram:[0,0,0],gapThresholdChecks:0,nearCircularTwoBad:[],aboveThresholdFourPoint:[]};
function stock(P,K){
  P=P.slice().sort(sortAngle);let n=P.length,idx=Array.from({length:n},(_,i)=>i);
  for(let i of idx){chk(P[i][0]**2n+P[i][1]**2n===P[i][2]**2n,'unit');chk(!eq(P[i],P[(i+1)%n]),'distinct')}
  let D=P.map(p=>P.map(q=>dist(p,q,K))),closer=(s,h,t)=>cmp(D[h][t],D[s][t])<0;
  out.banks++;out.stocksN+=n;
  for(let s of idx){let seq=Array.from({length:n-1},(_,i)=>(s+1+i)%n),a=seq[0],b=seq[n-2],T=normal(P[s],K);chk(T[0]**2n+T[1]**2n===T[2]**2n,'normal unit');
    for(let j of seq){chk(cmp(dist(P[j],T,K),dist(P[s],T,K))<0,'unique farthest normal partner');out.normalMaximumChecks++}
    for(let t of seq){let mask=seq.map(h=>closer(s,h,t));let blocks=mask.reduce((c,b,i)=>c+(b&&(i===0||!mask[i-1])?1:0),0);chk(blocks===1,'responder interval');out.prefixIntervalChecks++;out.rows++;chk(closer(s,a,t)||closer(s,b,t),'cycle');out.hullCycleRows++}
    let A=seq.filter(h=>closer(s,h,a)),B=seq.filter(h=>closer(s,h,b));
    for(let x of A)for(let y of B){out.neighborHelperPairs++;for(let t of seq){chk(closer(s,x,t)||closer(s,y,t),'neighbor sufficiency');out.neighborTargetChecks++}}
  }
  let bad=[];
  for(let u of idx){let v=(u+1)%n;let seq=Array.from({length:n-2},(_,j)=>(v+1+j)%n);let A=seq.filter(x=>closer(u,x,v)),B=seq.filter(x=>closer(v,x,u));let W=A.filter(x=>B.includes(x));
    if(W.length){bad.push([u,v,W]);}
    else for(let x of A)for(let y of B){chk(seq.indexOf(x)<seq.indexOf(y),'indirect responders crossing');out.forcedSideCrossingChecks++}
  }
  chk(bad.length<=2,'at most two bad sides');out.badSideHistogram[bad.length]++;return bad;
}
// Deterministic rational grid; include near-equality kappa=2 exactly.
let seed=971603421;const next=()=>seed=(Math.imul(seed,1664525)+1013904223)>>>0;
const Kbank=[[1n,1n],[1000001n,1000000n],[101n,100n],[5n,4n],[3n,2n],[19n,10n],[19999n,10000n],[2n,1n]];
for(const K of Kbank){
  for(let z=0;z<36;z++){let n=4+(next()%13),P=[];
    while(P.length<n){let p=rat(BigInt((next()%101)-50),BigInt(1+next()%51));if(!P.some(q=>eq(p,q)))P.push(p)}
    if(z%4===0){let p=rat(1n,1n),q=neg(p);P=[p,q,...P.filter(t=>!eq(t,p)&&!eq(t,q))].slice(0,n)}
    stock(P,K)
  }
  // Check exact local angular threshold for minor-axis symmetric triples.
  for(let p=1n;p<=25n;p++){let t=rat(p,26n),c=t[0],s=t[1],d=t[2];let a=pt(s,c,d),b=pt(-s,c,d),w=pt(0n,-1n,1n);
    const bad=cmp(dist(a,w,K),dist(a,b,K))<0&&cmp(dist(b,w,K),dist(a,b,K))<0;
    chk(bad===(3n*K[0]*(d-c)>K[1]*(d+c)),'exact angular threshold');out.gapThresholdChecks++;
  }
}
// Every noncircular aspect is compatible with a genuine two-bad-side stock.
for(const K of [[1000000001n,1000000000n],[1000001n,1000000n],[101n,100n],[21n,20n],[5n,4n],[3n,2n],[2n,1n]]){
  let P=pt(-3n,4n,5n),B=rotate(P,100n*K[1]);let S=[P,B,neg(P),neg(B)];
  const bad=stock(S,K);chk(bad.length===2,'two bad sides');
  chk(cmp(dist(B,neg(P),K),dist(P,neg(P),K))>0,'long side above diagonal');
  chk(cmp(dist(P,B,K),dist(B,neg(P),K))<0,'local side short');
  out.nearCircularTwoBad.push({K:K.map(String),stock:S.map(p=>p.map(String)),bad});
}
// Axis ratio squared strictly greater than two: exact four-point obstruction.
for(const [K,q] of [[[2000001n,1000000n],2000n],[[201n,100n],20n],[[21n,10n],4n],[[3n,1n],2n],[[10n,1n],2n]]){
  let top=pt(0n,1n,1n),bottom=neg(top),h=rat(1n,q);let x=pt(h[1],-h[0],h[2]),y=pt(-h[1],-h[0],h[2]);let S=[top,bottom,x,y];
  chk(cmp(dist(x,top,K),dist(bottom,top,K))>0,'right neighbor farther');
  chk(cmp(dist(y,top,K),dist(bottom,top,K))>0,'left neighbor farther');
  out.aboveThresholdFourPoint.push({K:K.map(String),q:String(q),stock:S.map(p=>p.map(String))});
}
console.log(JSON.stringify(out,null,2));
