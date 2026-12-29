'use strict';
function assert(x,m){if(!x)throw Error(m);}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t;}return a||1n;}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denominator');if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];}
const Z=Q(0),ONE=Q(1),HALF=Q(1,2),add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,eq=(a,b)=>cmp(a,b)===0,sq=x=>mul(x,x),neg=x=>sub(Z,x);
function isqrt(n){if(n<2n)return n;let a=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let b=(a+n/a)>>1n;if(b>=a)return a;a=b;}}
function sqrtLo(r,K){assert(cmp(r,Z)>=0,'negative sqrt');return Q(isqrt(r[0]*K*K/r[1]),K);}
function hom(A){let g=A.reduce(gcd);A=A.map(a=>a/g);assert(A[3]>0n&&A[0]**2n+A[1]**2n+A[2]**2n===A[3]**2n,'not sphere point');return A;}
function sphere(t){let g=gcd(t[0][1],t[1][1]),d=t[0][1]/g*t[1][1],a=t[0][0]*(d/t[0][1]),b=t[1][0]*(d/t[1][1]);return hom([2n*a*d,2n*b*d,d*d-a*a-b*b,d*d+a*a+b*b]);}
function sign(a,b){let s=2n*(a[0]*b[0]+a[1]*b[1]+a[2]*b[2])-a[3]*b[3];return s<0n?-1:s>0n?1:0;}
function key(u){return u.join(',');}
let sum={banks:0,points:0,small:0,targets:0,guards:0,weightedPlanarChecks:0,ordered:0,pairMisses:0,tripleRows:0,primalRows:0,dualCols:0,maxBits:0,banksDetail:[]};
for(const m of [...Array.from({length:10},(_,i)=>i+1),16]){
 const n=3*m,dx=Q(1,100*n),mu=div(sq(dx),Q(4)),eps=div(mu,Q(100000000)),K=(100000n*eps[1]*mu[1])/(eps[0]*mu[0])+1n;
 const S=Array.from({length:n},(_,i)=>{let x=mul(Q(i+1),dx);return [x,sq(x)];}),T=[Z,Q(-1000)],base=S.concat([T]),normals=[];
 // Group index: right=0, up=1, left=2, down=3.
 function addScore(a,b,c,g,kind,ij=[]){normals.push({a,b,c,g,kind,ij});}
 for(let i=0;i<n;i++)addScore(neg(mul(Q(2),S[i][0])),ONE,sub(S[i][1],mu),1,'tangent',[i]);
 const eta=Q(1,100),left=x=>neg(add(x[0],mul(eta,x[1]))),right=x=>sub(x[0],mul(eta,x[1]));
 for(let k=m;k<n;k++)addScore(Q(-1),neg(eta),neg(mul(HALF,add(left(S[k-1]),left(S[k])))),2,'prefix',[k]);
 for(let l=1;l<=n-m;l++)addScore(ONE,neg(eta),neg(mul(HALF,add(right(S[l-1]),right(S[l])))),0,'suffix',[l]);
 for(let i=0;i<n;i++)for(let j=i+m+1;j<n;j++)addScore(add(S[i][0],S[j][0]),Q(-1),neg(add(mul(S[i][0],S[j][0]),mu)),3,'middle',[i,j]);
 addScore(ONE,eta,Q(1,50),0,'T-only');
 const P=base.map(x=>({u:sphere(x.map(v=>mul(v,eps))),g:-1,kind:'small'})),seen=new Map(P.map(x=>[key(x.u),x]));
 const hh=sqrtLo(Q(3,4),K),dualByKey=new Map();
 for(const row of normals){const lh=sqrtLo(add(sq(row.a),sq(row.b)),K),zh=add(HALF,div(mul(mul(mul(Q(2),eps),hh),row.c),lh)),tau=sqrtLo(div(sub(ONE,zh),add(ONE,zh)),K),u=sphere([div(mul(tau,row.a),lh),div(mul(tau,row.b),lh)]);let id=key(u),existing=seen.get(id);
  if(existing){assert(existing.g===row.g,'unexpected group/site duplicate');}
  else{const p={u,g:row.g,kind:'target'};P.push(p);seen.set(id,p);}
  let dy=0;
  if(row.kind==='tangent')dy=2;
  else if(row.kind==='prefix'&&row.ij[0]===m||row.kind==='suffix'&&row.ij[0]===2*m||row.kind==='middle'&&row.ij[0]===m-1&&row.ij[1]===2*m)dy=n-1;
  if(dy)dualByKey.set(id,(dualByKey.get(id)||0)+dy);
  for(let i=0;i<base.length;i++){let real=cmp(add(add(mul(row.a,base[i][0]),mul(row.b,base[i][1])),row.c),Z);assert(real!==0&&sign(u,P[i].u)===real,'spherical lift sign mismatch m='+m+' '+row.kind+' '+i);sum.weightedPlanarChecks++;}
 }
 const gi=P.length;for(const [a,b,g] of [[4n,0n,0],[0n,4n,1],[-4n,0n,2],[0n,-4n,3]]){const u=hom([a,b,3n,5n]);assert(!seen.has(key(u)),'guard collision');P.push({u,g,kind:'guard'});}
 const N=P.length,all=(1n<<BigInt(N))-1n,miss=Array(N).fill(0n),cw=Array(N).fill(0),yd=P.map(p=>dualByKey.get(key(p.u))||0),dualLoad=Array(N).fill(0);assert(yd.reduce((s,x)=>s+x,0)===3*(5*m-1),'dual total');let minCov=Infinity,maxDual=0;
 for(let i=0;i<N;i++){
  sum.maxBits=Math.max(sum.maxBits,...P[i].u.map(x=>(x<0n?-x:x).toString(2).length));
  for(let j=0;j<N;j++){let s=sign(P[i].u,P[j].u);assert(s!==0,'geometry threshold equality');
   if(i<=n&&j<=n||i<=n&&P[j].kind==='guard'||j<=n&&P[i].kind==='guard')assert(s>0,'small/guard clique fail');
   if(P[i].g>=0&&P[j].g>=0)assert((s>0)===(P[i].g===P[j].g),'outer group relation fail');
   if(s<0)miss[i]|=1n<<BigInt(j);else{if(j<=n)cw[i]+=j===n?2*m-1:1;dualLoad[i]+=yd[j];}
   sum.ordered++;
  }
  assert(cw[i]>=3*m-1,'primal infeasible');minCov=Math.min(minCov,cw[i]);sum.primalRows++;assert(dualLoad[i]<=3*(n-1),'dual overload');if(i<=n)assert(dualLoad[i]===3*(n-1),'small column not dual-saturated');maxDual=Math.max(maxDual,dualLoad[i]);sum.dualCols++;
 }
 for(let i=0;i<N;i++){assert(miss[i]!==0n,'singleton dominates');for(let j=i+1;j<N;j++){assert((miss[i]&miss[j])!==0n,'domination pair '+m+' '+i+' '+j);sum.pairMisses++;}}
 assert((miss[n]&miss[gi+1]&miss[gi])===0n,'T+up+right not cover');sum.tripleRows+=N;
 sum.banks++;sum.points+=N;sum.small+=n+1;sum.targets+=gi-(n+1);sum.guards+=4;sum.banksDetail.push({m,N,targets:gi-(n+1),exactW:(5*m-1)+'/'+(3*m-1),gap:(3*(3*m-1))+'/'+(5*m-1),minCoveredWeight:minCov,maxDualLoad:maxDual});
}
if(typeof console!=="undefined")console.log(JSON.stringify(sum));if(typeof returnResult==="function")returnResult(sum);
