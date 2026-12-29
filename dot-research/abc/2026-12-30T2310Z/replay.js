'use strict';
// Exact S^2 shared-site K=2 controls; Node 18+.
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){const t=a%b;a=b;b=t;}return a||1n;}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denominator');if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,abs=a=>[a[0]<0n?-a[0]:a[0],a[1]];
const eq=(a,b)=>cmp(a,b)===0,Z=Q(0),ONE=Q(1),HALF=Q(1,2),minQ=(a,b)=>cmp(a,b)<=0?a:b;
function assert(x,msg){if(!x)throw Error(msg);}

const dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),sq=x=>mul(x,x),neg=a=>sub(Z,a);
function isqrt(n){if(n<0n)throw Error('negative');if(n<2n)return n;let a=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let b=(a+n/a)>>1n;if(b>=a)return a;a=b;}}
function r(t){let t2=sq(t),den=add(ONE,t2);return [div(sub(ONE,t2),den),div(mul(Q(2),t),den)];}
function make(m,odd){let L=10000n*BigInt(m)**2n,v=Q(2n*L-isqrt(3n*L*L),L),vv=sq(v),den=add(ONE,vv),alpha=div(mul(Q(2),v),den),beta=div(sub(ONE,vv),den),q=div(beta,alpha),g=sub(Q(3),sq(q));
 assert(cmp(g,Z)>0&&cmp(g,Q(1,250*m*m))<0&&cmp(q,ONE)>0,'rational latitude window');
 let P=[],group=[],role=[];
 for(let i=0;i<m;i++){let t=Q(i+1,10*m),a=r(t);P.push([mul(alpha,a[0]),mul(alpha,a[1]),beta]);group.push(i);role.push(0);}
 for(let i=0;i<m;i++){let t=Q(i+1,10*m),a=r(t);P.push([neg(mul(alpha,a[0])),neg(mul(alpha,a[1])),beta]);group.push(i);role.push(1);}
 if(odd){let t=add(Q(1,10*m),div(g,Q(100*m))),a=r(t);P.push([mul(alpha,a[0]),mul(alpha,a[1]),beta]);group.push(0);role.push(0);}
 return {P,group,role,q,g};
}
let summary={banks:0,points:0,unit_norm:0,orderedComparisons:0,noncover:0,primalRows:0,dualCols:0,pairCover:0,integerValues:[],maxN:0};
for(let m of [...Array.from({length:40},(_,i)=>i+1),64,100,127])for(let odd of [false,true]){
 let {P,group,role}=make(m,odd),n=P.length,A=[],delta=Q(1,2*m-1),W=mul(Q(2*m),delta),x=P.map((_,i)=>role[i]===1?delta:div(delta,Q(odd&&group[i]===0?2:1))),y=P.map((_,i)=>i===2*m?Z:delta);
 for(let i=0;i<n;i++){assert(eq(dot(P[i],P[i]),ONE),'not rational unit point');summary.unit_norm++;
  let row=[];for(let j=0;j<n;j++){const d=dot(P[i],P[j]);const s=cmp(d,HALF);assert(s!==0,'unit tie');let yes=s>0,want=!(group[i]===group[j]&&role[i]!==role[j]);assert(yes===want,'wrong noncoverage star');row.push(yes);if(!yes)summary.noncover++;summary.orderedComparisons++;}
  A.push(row);
 }
 const sum=a=>a.reduce(add,Z);assert(eq(sum(x),W)&&eq(sum(y),W),'objective value');
 for(let i=0;i<n;i++){
  let s=sum(x.filter((_,j)=>A[i][j])),t=sum(y.filter((_,j)=>A[j][i]));assert(eq(s,ONE)&&eq(t,ONE),'primal/dual saturation');summary.primalRows++;summary.dualCols++;
  assert(!A[i].every(Boolean),'universal vertex');assert(A[i][0]||A[i][m],'selected pair misses');summary.pairCover++;
 }
 summary.banks++;summary.points+=n;summary.maxN=Math.max(summary.maxN,n);
 summary.integerValues.push({N:n,K:2,W:W[0]+"/"+W[1],gap:(2*m-1)+"/"+m});
}
if(typeof console!=="undefined")console.log(JSON.stringify(summary));if(typeof returnResult==="function")returnResult(summary);
