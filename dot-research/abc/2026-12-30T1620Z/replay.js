'use strict';
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){const t=a%b;a=b;b=t;}return a||1n;}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denominator');if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,abs=a=>[a[0]<0n?-a[0]:a[0],a[1]];
const eq=(a,b)=>cmp(a,b)===0,Z=Q(0),ONE=Q(1),HALF=Q(1,2),minQ=(a,b)=>cmp(a,b)<=0?a:b;
function assert(x,msg){if(!x)throw Error(msg);}
function solve(A,B){let n=A.length,M=A.map((a,i)=>a.concat(B[i])),b=B[0].length;
 for(let j=0;j<n;j++){let k=j;while(k<n&&eq(M[k][j],Z))k++;assert(k<n,'singular');[M[k],M[j]]=[M[j],M[k]];
 let p=M[j][j];for(let i=j;i<n+b;i++)M[j][i]=div(M[j][i],p);
 for(let r=0;r<n;r++)if(r!==j&&!eq(M[r][j],Z)){p=M[r][j];for(let i=j;i<n+b;i++)M[r][i]=sub(M[r][i],mul(p,M[j][i]));}}
 return M.map(a=>a.slice(n));}
function psdRank(G){let A=G.map(r=>r.slice()),n=G.length,rank=0;
 for(let i=0;i<n;i++){let p=A[i][i];assert(cmp(p,Z)>=0,'not PSD');if(eq(p,Z)){for(let j=i+1;j<n;j++)assert(eq(A[i][j],Z),'zero diag nonzero row');continue;}rank++;
 for(let j=i+1;j<n;j++)for(let k=j;k<n;k++)A[j][k]=A[k][j]=sub(A[j][k],div(mul(A[i][j],A[i][k]),p));}return rank;}

const dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z);
const scale=(a,s)=>a.map(x=>mul(x,s)),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),plus=(a,b)=>a.map((x,i)=>add(x,b[i]));
const ident=r=>Array.from({length:r},(_,i)=>Array.from({length:r},(_,j)=>Q(i===j?1:0)));
const sq=x=>mul(x,x);

const TWO=Q(2),FOUR=Q(4);
const neg=a=>Q(-a[0],a[1]),sum=a=>a.reduce(add,Z),maxQ=(a,b)=>cmp(a,b)>=0?a:b;
const nQ=n=>Q(n),txt=x=>x[0].toString()+'/'+x[1].toString();
const A=(p,g)=>add(sub(HALF,g),div(add(HALF,g),Q(p)));
function boundaryTest(n,R,g){const p=n>>1,q=n-p;return cmp(sq(add(R,mul(TWO,g))),mul(FOUR,mul(A(p,g),A(q,g))));}
function boundary(n,f){const p=n>>1,q=n-p;
 if(p===q){let g=Q(f,8*(n-1));return [sub(add(ONE,Q(2,n)),mul(Q(4*(n-1),n),g)),g];}
 // The rational conic parametrization A_p/A_q=t^2. Only seeding t uses Number;
 // all conditions and subsequent controls are exact.
 const g0=f/(8*(n-1)),a0=.5+g0,Ap=.5-g0+a0/p,Aq=.5-g0+a0/q;
 const den=1000000000,t=Q(Math.round(Math.sqrt(Ap/Aq)*den),den),tt=sq(t);
 const a=div(sub(tt,ONE),sub(mul(tt,Q(q-1,q)),Q(p-1,p))),g=sub(a,HALF);
 return [sub(mul(TWO,mul(t,A(q,g))),mul(TWO,g)),g];
}
function gram(r,g,mode){return r.map((x,i)=>r.map((y,j)=>{
 if(i===j)return ONE;const lo=sub(mul(HALF,div(minQ(x,y),maxQ(x,y))),g),
 hi=add(mul(HALF,div(maxQ(x,y),minQ(x,y))),g);
 return mode(i,j)?hi:lo;
}));}
const quadratic=(G,x)=>dot(x,G.map(r=>dot(r,x)));
function cuts(w){let n=w.length,W=sum(w),best=Z,bt=Array(n).fill(ONE);
 for(let m=0;m<(1<<(n-1));m++){let t=Array.from({length:n},(_,i)=>Q((m&(1<<i))?-1:1)),z=dot(w,t),v=div(sub(sq(W),sq(z)),FOUR);
 if(cmp(v,best)>0){best=v;bt=t;}}
 return [best,bt];
}
function run(){
 let stats={sharpBanks:0,sharpRankChecks:0,singularBanks:0,belowPositiveBanks:0,aboveNegativeBanks:0,relationChecks:0,cubeBanks:0,cubeVertices:0,cubeSingular:0,quadraticControls:0,cutEnumerationStates:0,rankOneInverseChecks:0,allSignControls:0},boundaries=[];
 for(let n=3;n<=20;n++)for(let f=1;f<=3;f++){
  const p=n>>1,q=n-p,[R,g]=boundary(n,f);
  assert(cmp(R,ONE)>0&&cmp(g,Z)>0&&cmp(g,HALF)<0&&boundaryTest(n,R,g)===0,'boundary param');
  boundaries.push([n,f,txt(R),txt(g)]);stats.sharpBanks++;
  const eps=div(sub(R,ONE),Q(1000));
  for(let side of [-1,0,1]){
   let Rs=add(R,mul(Q(side),eps)),r=Array.from({length:n},(_,i)=>i<p?ONE:Rs);
   const G=gram(r,g,(i,j)=>(i<p)!==(j<p)),A1=A(p,g),s=div(add(Rs,mul(TWO,g)),mul(TWO,A1)),
      x=Array.from({length:n},(_,i)=>i<p?div(s,Q(p)):Q(-1,q));
   let v=quadratic(G,x),v2=sub(A(q,g),div(sq(add(Rs,mul(TWO,g))),mul(FOUR,A1)));
   assert(eq(v,v2),'literal block Q');
   assert(cmp(v,Z)===-side&&boundaryTest(n,Rs,g)===side,'sharp side');
   for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j){
    let threshold=div(r[j],mul(TWO,r[i])),gap=sub(G[i][j],threshold);
    assert(cmp(abs(gap),g)>=0&&cmp(gap,Z)===(((i<p)!==(j<p))?1:-1),'physical relation margin');
    const d2=sub(add(sq(r[i]),sq(r[j])),mul(TWO,mul(mul(r[i],r[j]),G[i][j])));
    const physical=div(sub(sq(r[i]),d2),mul(TWO,mul(r[i],r[j])));
    assert(eq(physical,gap),'physical squared clearance/normalization');
    stats.relationChecks++;
   }
   if(side<=0){const rr=psdRank(G);stats.sharpRankChecks++;assert(rr===n+(side===0?-1:0),'hard rank');
    if(side===0)stats.singularBanks++;else stats.belowPositiveBanks++;
   }else stats.aboveNegativeBanks++;
  }
 }
 let seed=178916541;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
 // Independent full interval-cube vertex enumeration; exact PSD of every vertex
 // for n <= 5, including balanced banks, scattered/interior radii and strict banks.
 for(let n=3;n<=5;n++)for(let f=1;f<=3;f++){
  let [R,g]=boundary(n,f);
  for(let type=0;type<5;type++){
   let Rc=type===4?div(add(ONE,R),TWO):R;
   let r=Array.from({length:n},(_,i)=>add(ONE,mul(sub(Rc,ONE),
      type===0?Q(i<(n>>1)?0:1):type===1?Q(i,n-1):type===2?Q(rand(7),6):type===3?Q(i%2):Q(rand(11),10))));
   let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);stats.cubeBanks++;
   for(let bits=0;bits<(1<<E.length);bits++){
    let G=gram(r,g,(i,j)=>{let k=E.findIndex(([p,q])=>p===Math.min(i,j)&&q===Math.max(i,j));return(bits&(1<<k))!==0;});
    const rank=psdRank(G);stats.cubeVertices++;if(rank<n)stats.cubeSingular++;
    if(type===4)assert(rank===n,'below crit cube SPD');
   }
  }
 }
 // Arbitrary x and signed endpoint/convex interpolation entries, with literal
 // distance cut and all-sign patterns. Independently solve the PSD rank-one
 // update (the 1^T A^{-1}1 maximum is the proof's only spectral estimate).
 for(let n=3;n<=10;n++)for(let t=0;t<80;t++){
  let [R,g]=boundary(n,1+t%3);
  if(t%4===0)R=div(add(R,ONE),TWO);
  if(t%4===1)g=div(g,TWO);
  const r=Array.from({length:n},()=>add(ONE,mul(sub(R,ONE),Q(rand(19),18))));
  const x=Array.from({length:n},()=>Q(rand(31)-15,rand(5)+1)),
    w=x.map(abs),sigma=x.map(v=>Q(cmp(v,Z)<0?-1:1)),
    W=sum(w),N=dot(w,w),sig=dot(sigma,w),[M,tau]=cuts(w),
    c=div(sub(R,ONE),FOUR),a=add(HALF,g),d=add(g,c),bc=add(HALF,c);
  if(t%8===0||t%8===1){for(let i=0;i<n;i++){x[i]=mul(w[i],Q(t%8===0?1:-1));sigma[i]=Q(t%8===0?1:-1);}}
  // Recompute after optional all-same sign forcing.
  const sw=dot(sigma,w);
  let H=gram(r,g,(i,j)=>cmp(mul(x[i],x[j]),Z)<0);
  // Literal interval entries chosen by sign worst endpoints; separately choose
  // an alternating interval corner to guard sign orientation.
  const G=gram(r,g,(i,j)=>((i+j+t)&1)!==0);
  let dist=Z;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)dist=add(dist,mul(mul(w[i],w[j]),div(abs(sub(r[i],r[j])),sub(R,ONE))));
  const base=sub(add(mul(a,N),mul(HALF,sq(sw))),mul(g,sq(W))),b1=sub(base,mul(sub(R,ONE),dist)),b2=sub(base,mul(sub(R,ONE),M));
  assert(cmp(quadratic(G,x),quadratic(H,x))>=0&&cmp(quadratic(H,x),b1)>=0&&cmp(b1,b2)>=0&&cmp(b2,Z)>=0,'Q chain');
  assert(eq(b2,sub(add(add(mul(a,N),mul(HALF,sq(sw))),mul(c,sq(dot(tau,w)))),mul(d,sq(W)))),'rank formula');
  const Mat=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>add(i===j?a:Z,add(mul(HALF,mul(sigma[i],sigma[j])),mul(c,mul(tau[i],tau[j]))))));
  const J=Array(n).fill(ONE),inv=solve(Mat,J.map(v=>[v])).map(v=>v[0]),jinv=sum(inv),
        invBound=sub(div(Q(n),a),div(mul(bc,Q(n%2)),mul(a,add(a,mul(Q(n),bc)))));
  assert(cmp(jinv,invBound)<=0&&cmp(mul(d,invBound),ONE)<=0,'inverse bound');
  stats.quadraticControls++;stats.rankOneInverseChecks++;stats.cutEnumerationStates+=1<<(n-1);
  if(t%8===0||t%8===1)stats.allSignControls++;
 }
 // At R=1, all radii coincide; exact rational bisection brackets the odd
 // algebraic endpoint. Even endpoint is rational and independently singular.
 stats.equalRadiusBanks=0;stats.equalRadiusSideChecks=0;
 for(let n=3;n<=16;n++){
  let p=n>>1,q=n-p,lo=Z,hi=HALF;
  let r=Array(n).fill(ONE);
  if(n%2===0){lo=Q(1,2*(n-1));hi=lo;}
  else for(let t=0;t<52;t++){
   let mid=div(add(lo,hi),TWO);
   if(boundaryTest(n,ONE,mid)<=0)lo=mid;else hi=mid;
  }
  for(let g of [lo,hi]){
   const sign=(i,j)=>(i<p)!==(j<p),G=gram(r,g,sign),s=div(add(ONE,mul(TWO,g)),mul(TWO,A(p,g))),
          x=Array.from({length:n},(_,i)=>i<p?div(s,Q(p)):Q(-1,q)),v=quadratic(G,x),side=boundaryTest(n,ONE,g);
   assert(cmp(v,Z)===-side,'equal radius exact margin side');
   if(side<=0)assert(psdRank(G)===n+(side===0?-1:0),'equal radius rank');
   stats.equalRadiusSideChecks++;
  }
  stats.equalRadiusBanks++;
 }
 return {stats,boundaries};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
