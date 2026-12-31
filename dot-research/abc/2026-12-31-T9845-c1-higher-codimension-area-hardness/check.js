// Independent local arithmetic controls: degree-3 rational jets on true inverted torus,
// and synthetic clipped quadratic profiles with many actual clipping transitions.
'use strict';
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t}return a||1n}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b===0n)throw Error('zero');if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const Z=R(0),O=R(1),A=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),N=a=>[-a[0],a[1]],S=(a,b)=>A(a,N(b)),M=(a,b)=>R(a[0]*b[0],a[1]*b[1]),D=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sg=a=>a[0]<0n?-1:a[0]>0n?1:0,eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
let ncheck=0;function ck(x,msg){ncheck++;if(!x)throw Error(msg+':'+ncheck)}

function pow(a,k){let p=O;while(k--)p=M(p,a);return p}
const le=(a,b)=>sg(S(a,b))<=0,lt=(a,b)=>sg(S(a,b))<0,ab=a=>sg(a)<0?N(a):a,min=(a,b)=>le(a,b)?a:b;
const vadd=(a,b)=>a.map((q,i)=>A(q,b[i])),vsub=(a,b)=>a.map((q,i)=>S(q,b[i])),vscale=(a,b)=>a.map(q=>M(q,b)),dot=(a,b)=>a.reduce((v,q,i)=>A(v,M(q,b[i])),Z);
function norm2(x){return dot(x,x)}
function E(x){let v=norm2(x),d=A(O,v);return [...x.map(q=>D(M(R(2),q),d)),D(S(O,v),d)]}
function boxbounds(ball,box){let low=Z,high=Z;for(let i=0;i<3;i++){let d=ab(S(ball.c[i],box.p[i])),lo=S(d,box.h);if(sg(lo)<0)lo=Z;let hi=A(d,box.h);low=A(low,M(lo,lo));high=A(high,M(hi,hi))}return [S(low,ball.r2),S(high,ball.r2)]}
const baseSites=[[[0,0,0],[2,0,0],[0,2,0]],[[0,0,0],[2,0,0],[0,2,0],[0,0,2]],[[0,0,0],[2,0,0],[0,2,0],[0,0,2],[2,2,2]]].map(b=>b.map(p=>p.map(q=>R(q))));
const centres=[[0,0,0],[1,0,0],[1,1,1],[2,2,2],[0,1,1]].map(p=>p.map(q=>R(q))),r2s=[R(1,2),R(5,2),R(9,2),R(13,2),R(17,2)];
const stats={levels:0,sourceParents:0,sourceChildren:0,physicalWitnesses:0,wholeBoxTraceChecks:0,foreignExclusions:0,oldTraceChecks:0,ambientPowerEqualities:0,ambientDimensions:4,flatGapBounds:0};
let parents=[{id:'',p:[Z,Z,Z],h:O,lo:Z,hi:R(1,2)}],allBall=[],retained=O,componentCount=1;
for(let j=1;j<=3;j++){
 let n=baseSites[j-1].length,e=R(1,2n**BigInt(j+2)),nxt=[],balls=[];
 let len=S(parents[0].hi,parents[0].lo),gap=D(M(e,len),R(n-1)),clen=D(M(S(O,e),len),R(n));
 for(let pa of parents){
  ck(eq(S(pa.hi,pa.lo),len),'equal source intervals');
  let sc=min(D(pa.h,R(100)),D(pow(gap,j+1),R(100))),hh=D(sc,R(100));
  let bs=baseSites[j-1];
  for(let i=0;i<n;i++){
   let p=vadd(pa.p,vscale(bs[i],sc)),lo=A(pa.lo,M(R(i),A(clen,gap))),hi=A(lo,clen),id=pa.id+String(i);
   ck(le(hi,pa.hi),'source child contained');
   for(let k=0;k<3;k++)ck(lt(A(ab(S(p[k],pa.p[k])),hh),pa.h),'hidden child strictly enclosed');
   nxt.push({id,p,h:hh,lo,hi,parent:pa.id});
  }
  for(let a=0;a<centres.length;a++){
   let b={c:vadd(pa.p,vscale(centres[a],sc)),r2:M(M(sc,sc),r2s[a]),id:pa.id,mask:bs.map(p=>sg(S(norm2(vsub(p,centres[a])),r2s[a])))};
   ck(b.mask.every(x=>x!==0),'strict sites');
   // radius in all coordinate directions < 3*scale; centre offset at most 2*scale.
   ck(lt(b.r2,M(R(9),M(sc,sc))),'radius strict bound');
   for(let k=0;k<3;k++)ck(lt(A(ab(S(b.c[k],pa.p[k])),M(R(3),sc)),pa.h),'entire ball strictly in old box');
   balls.push(b);stats.physicalWitnesses++;
  }
  let same=nxt.filter(q=>q.parent===pa.id);
  for(let a of same)for(let b of same){
   if(a.id!==b.id){let [left,right]=a.id<b.id?[a,b]:[b,a];ck(le(gap,S(right.lo,left.hi)),'source gap');}
   let dx=a.p.map((q,k)=>A(ab(S(q,b.p[k])),A(a.h,b.h)));
   ck(le(norm2(dx),pow(gap,2*(j+1))),'all sibling physical distances within flat gap bound');
   stats.flatGapBounds++;
  }
  stats.sourceParents++;
 }
 retained=M(retained,S(O,e));componentCount*=n;
 ck(nxt.length===componentCount,'branch count');ck(eq(M(R(componentCount),clen),M(R(1,2),retained)),'fat remaining positive exact length');
 for(let b of balls)for(let p of nxt){
  let expect=p.parent===b.id?b.mask[Number(p.id[p.id.length-1])]:1,[lo,hi]=boxbounds(b,p);
  ck(expect<0?sg(hi)<0:sg(lo)>0,'whole true ball strict box signs');stats.wholeBoxTraceChecks++;
  if(p.parent!==b.id)stats.foreignExclusions++;
 }
 for(let b of allBall)for(let p of nxt){
  let expect=p.id.slice(0,b.id.length)===b.id?b.mask[Number(p.id[b.id.length])]:1,[lo,hi]=boxbounds(b,p);
  ck(expect<0?sg(hi)<0:sg(lo)>0,'all prior true signs on descendant boxes');stats.oldTraceChecks++;
 }
 // Actual ambient tests for different base dimensions and nearby positive-volume box points.
 for(let p of nxt)for(let b of balls.filter(q=>q.id===p.parent))for(let m of [1,2,3,5]){
  for(let delta of [R(0),R(1,2),R(-1,2)]){
   let t=A(p.lo,M(A(R(1,2),D(delta,R(2))),S(p.hi,p.lo))),u=Array.from({length:m},(_,i)=>i===0?t:R(i+1,2*m+3)),base=E(u),hidden=p.p.map((q,i)=>A(q,M(p.h,M(delta,R(i%2?-1:1)))));
   ck(eq(norm2(base),O),'actual rational unit sphere');
   let ballC=Array(m+1).fill(Z).concat(b.c),X=base.concat(hidden);
   ck(eq(S(norm2(vsub(X,ballC)),A(O,b.r2)),S(norm2(vsub(hidden,b.c)),b.r2)),'true ambient ball power hidden identity');
   stats.ambientPowerEqualities++;
  }
 }
 stats.sourceChildren+=nxt.length;stats.levels++;parents=nxt;allBall.push(...balls);
}
console.log(JSON.stringify({assertions:ncheck,...stats}));
