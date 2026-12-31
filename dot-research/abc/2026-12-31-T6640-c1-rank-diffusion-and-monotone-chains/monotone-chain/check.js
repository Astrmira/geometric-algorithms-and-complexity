// C1 exact true circular cone radial pivot localization.
const assert=(x,m)=>{if(!x)throw Error(m)};
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c;}return a||1n}
const q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]};
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const sub=(a,b)=>q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]);
const div=(a,b)=>q(a[0]*b[1],a[1]*b[0]);
const cmp=(a,b)=>{let z=a[0]*b[1]-b[0]*a[1];return z<0n?-1:z>0n?1:0};
const sq=a=>mul(a,a), zero=q(0), one=q(1);
const dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),zero);
const dir=t=>{let D=add(one,sq(t));return [mul(q(3,5),div(sub(one,sq(t)),D)),mul(q(6,5),div(t,D)),q(4,5)]};
const fmt=a=>a.map(String).join("/");
const mkBall=(c,C)=>{let S=sub(dot(c,c),C);assert(cmp(S,zero)>0,"real radius");return {c,C,S}};
let seed=84752399n;
const rng=m=>{seed=(1664525n*seed+1013904223n)&((1n<<32n)-1n);return Number(seed%BigInt(m))};

const neg=a=>q(-a[0],a[1]);
const pow=(a,k)=>{let z=one;for(let i=0;i<k;i++)z=mul(z,a);return z};
const uniqSorted=a=>a.slice().sort(cmp).filter((x,i,L)=>i===0||cmp(x,L[i-1])!==0);

const stats={banks:0,labels:0,queries:0,physicalSigns:0,actualEqualities:0,poleLabels:0,domainPieces:0,coverageChecks:0,monotonicComparisons:0,privatePairs:0,maxPrivateRuns:0,strictFourPrivateSigns:[]};
function polyQuad(c,scale,constant=zero){return {cuts:[c],eval:x=>add(mul(scale,sq(sub(x,c))),constant)}}
function ellipse(cx,cy,a,b){
 return {F:polyQuad(cx,div(one,sq(a))),G:polyQuad(cy,div(one,sq(b)),q(-1)),physical:(x,y)=>sub(add(sq(div(sub(x,cx),a)),sq(div(sub(y,cy),b))),one)};
}
function cyl(cx,r1,r2,S){
 let r3=neg(add(r1,r2)),cy=div(mul(mul(r1,r2),r3),q(2)),cz=sub(one,div(add(add(mul(r1,r2),mul(r1,r3)),mul(r2,r3)),q(2)));
 return {F:polyQuad(cx,one),G:{cuts:uniqSorted([r1,r2,r3]),eval:y=>sub(add(sq(sub(y,cy)),sq(sub(div(sq(y),q(2)),cz))),S)},physical:(x,y)=>sub(dot([sub(x,cx),sub(y,cy),sub(div(sq(y),q(2)),cz)],[sub(x,cx),sub(y,cy),sub(div(sq(y),q(2)),cz)]),S)};
}
function pole(p,o,shift){return {cuts:uniqSorted([p,o]),eval:x=>cmp(x,o)===0?null:add(sq(div(sub(x,p),sub(x,o))),shift)}}
function jump(p,d){return {cuts:uniqSorted([p,d]),eval:x=>cmp(x,d)===0?q(1,3):add(sq(sub(x,p)),cmp(x,d)<0?q(-2):q(3))}}
function intervals(F){
 let cuts=uniqSorted(F.cuts),A=[];
 for(let i=-1;i<cuts.length;i++){let l=i<0?null:cuts[i],r=cuts[i+1]??null;
   A.push(x=>(l===null||cmp(x,l)>0)&&(r===null||cmp(x,r)<0));
 }
 for(let t of cuts)if(F.eval(t)!==null)A.push(x=>cmp(x,t)===0);
 return A
}
function verify(P,Q,rev){
 stats.banks++;stats.labels+=P.length;stats.queries+=Q.length;
 for(let i=1;i<P.length;i++){assert(cmp(P[i-1][0],P[i][0])<=0,"X chain");assert((rev?-1:1)*cmp(P[i-1][1],P[i][1])<=0,"Y chain")}
 let pieces=[[],[]];
 for(let J of Q){
  let signs=P.map(p=>{let f=J.F.eval(p[0]),g=J.G.eval(p[1]);if(f===null||g===null){stats.poleLabels++;return null}
   let s=add(f,g);if(J.physical){assert(cmp(s,J.physical(...p))===0,"actual power");stats.physicalSigns++}
   let z=cmp(s,zero);if(!z)stats.actualEqualities++;return z;
  });
  let piecesJ=[];
  for(let I of intervals(J.F))for(let T of intervals(J.G)){
   let ids=P.map((_,j)=>j).filter(j=>I(P[j][0])&&T(P[j][1]));
   if(!ids.length)continue;
   assert(ids.at(-1)-ids[0]+1===ids.length,"stock interval");
   assert(ids.every(i=>signs[i]!==null),"defined piece");
   let vals=ids.map(i=>J.F.eval(P[i][0])),up=true,down=true;
   for(let i=1;i<vals.length;i++){let s=cmp(vals[i-1],vals[i]);if(s>0)up=false;if(s<0)down=false;stats.monotonicComparisons++}
   assert(up||down,"monotonic F");
   let part={l:ids[0],r:ids.at(-1),signs};
   pieces[up?0:1].push(part);piecesJ.push(part);stats.domainPieces++;
  }
  for(let i=0;i<P.length;i++)for(let closed of [false,true]){
    let hit=s=>s!==null&&(closed?s<=0:s<0);
    assert(hit(signs[i])===piecesJ.some(p=>i>=p.l&&i<=p.r&&hit(p.signs[i])),"union actual piece coverage");stats.coverageChecks++;
  }
 }
 for(let c of pieces)for(let i=0;i<c.length;i++)for(let j=i+1;j<c.length;j++)for(let closed of [false,true]){
   let A=c[i],B=c[j],hit=(p,k)=>k>=p.l&&k<=p.r&&(closed?p.signs[k]<=0:p.signs[k]<0);
   let lo=Math.max(A.l,B.l),hi=Math.min(A.r,B.r),prev=0,runs=0,t=null,at=0;
   for(let k=0;k<P.length;k++){
     let s=Number(hit(A,k))-Number(hit(B,k));
     if(k>=lo&&k<=hi){
       if(!t||cmp(t,P[k][1])!==0){t=P[k][1];at=0}
       if(s){assert(!at||at===s,"overlap private nested");at=s}
     }
     if(s&&s!==prev){prev=s;runs++}
   }
   stats.privatePairs++;stats.maxPrivateRuns=Math.max(stats.maxPrivateRuns,runs);assert(runs<128,"fixed replay bound");
 }
}
for(let E of [8,128,512,1024]){
 let eps=q(1,1n<<BigInt(E)),L=q(1n<<BigInt(E));
 for(let rev of [false,true]){
   let x=[neg(L),q(-2),q(-1),neg(eps),zero,zero,eps,q(1),q(2),L];
   for(let i=0;i<20;i++)x.push(q(rng(29)-14,3));x.sort(cmp);
   let y=[neg(L),q(-3),q(-1),neg(eps),zero,eps,eps,q(2),q(3),L];
   for(let i=0;i<20;i++)y.push(q(rng(25)-12,3));y.sort(cmp);if(rev)y.reverse();
   let P=x.map((v,i)=>[v,y[i]]),Q=[];
   for(let i=0;i<10;i++){
    let c=q(rng(9)-4,2),d=q(rng(9)-4,2);
    Q.push(ellipse(c,d,i%3===0?eps:q(rng(8)+1,2),i%4===0?L:q(rng(8)+1,2)));
    Q.push(cyl(c,q(rng(7)-3,2),q(rng(7)-3,2),q(rng(24)+1,4)));
    Q.push({F:pole(c,d,q(-1)),G:jump(q(0),q(1))});
    Q.push({F:jump(c,d),G:pole(q(1),q(-1),q(-3))});
   }
   verify(P,Q,rev);
 }
}
let P=[[q(1,10),q(1)],[q(2,5),q(915,1000)],[q(4,5),q(611,1000)],[q(9838,10000),q(168,1000)]];
let A=ellipse(zero,zero,one,one),B=ellipse(q(-164,1000),q(141,1000),q(1148,1000),q(887,1000));
for(let i=0;i<P.length;i++){let s=[cmp(A.physical(...P[i]),zero),cmp(B.physical(...P[i]),zero)];assert(s[0]===(i%2===0?1:-1)&&s[1]===-s[0],"strict ABAB true signs");stats.strictFourPrivateSigns.push(s)}
verify(P,[A,B],true);
console.log(JSON.stringify(stats,null,2));
