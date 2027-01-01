// Rational curve labels and actual true-ball rank intervals.
"use strict";
let assertions=0,curves=0,labels=0,balls=0,signs=0,boundarySigns=0,thresholdChecks=0,actualHeavyChecks=0,splitChecks=0,maxRuns=0;
function ok(x){assertions++;if(!x)throw Error("assertion "+assertions);}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){const t=a%b;a=b;b=t;}return a;}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];}
const Z=Q(0),O=Q(1),add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),cmp=(a,b)=>Math.sign(Number(a[0]*b[1]-b[0]*a[1])),eq=(a,b)=>cmp(a,b)===0,abs=a=>a[0]<0n?neg(a):a,sq=a=>mul(a,a),sum=a=>a.reduce(add,Z);
const imin=a=>a.reduce((p,q)=>cmp(p,q)<=0?p:q),imax=a=>a.reduce((p,q)=>cmp(p,q)>=0?p:q);
const iadd=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])],im=(a,b)=>{const z=[mul(a[0],b[0]),mul(a[0],b[1]),mul(a[1],b[0]),mul(a[1],b[1])];return [imin(z),imax(z)];};

const dot=(a,b)=>sum(a.map((v,i)=>mul(v,b[i]))),vadd=(a,b)=>a.map((v,i)=>add(v,b[i])),vsub=(a,b)=>a.map((v,i)=>sub(v,b[i])),vs=(a,c)=>a.map(v=>mul(v,c)),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);

function curve(kind,t){
 if(kind==="line")return [t,Q(-6),Z];
 if(kind==="cubic")return [t,add(Q(-2),sq(t)),mul(sq(t),t)];
 if(kind==="quartic")return [t,add(Q(2),sq(t)),sq(sq(t))];
 const d=add(O,sq(t));return [div(sub(O,sq(t)),d),add(Q(6),div(mul(Q(2),t),d)),Z];
}
const stocks=[];
for(const kind of ["line","cubic","quartic","circle"]){
 let P=[];for(let i=-20;i<=20;i++){const p=curve(kind,Q(i,16));for(let c=0;c<(i%3===0?3:1);c++)P.push(p);}
 stocks.push(P);curves++;labels+=P.length;
}
const Qs=[];
for(let i=-2;i<=2;i++)for(let j=-7;j<=7;j+=2)for(let h=-1;h<=1;h++){
 const c=[Q(i),Q(j),Q(h)];for(let r of [Q(1,4),O,Q(9),Q(25),Q(64)])Qs.push({c,r});
}
// Explicit exact boundary queries given by distances to actual sites.
for(const P of stocks)for(let i=1;i<P.length;i+=7){
 const c=[Q(i%3-1,4),Q(i%11-5),Q(1)],d=vsub(P[i],c);Qs.push({c,r:dot(d,d)});
}
for(const {c,r} of Qs){
 const signs0=stocks.map(P=>P.map(p=>{const d=vsub(p,c),s=cmp(dot(d,d),r);signs++;if(!s)boundarySigns++;return s;}));balls++;
 for(const closed of [false,true]){
  const hits=signs0.map(S=>S.map(s=>closed?s<=0:s<0));let H=0;
  for(const S of hits){let runs=0;for(let i=0;i<S.length;i++){if(S[i]&&(!i||!S[i-1]))runs++;if(S[i])H++;}maxRuns=Math.max(maxRuns,runs);ok(runs<=9);}
  for(let k=1;k<=labels;k++){
   const q=Math.ceil(k/36);let size=0,hit=false;
   for(const S of hits){size+=Math.floor(S.length/q);for(let i=q-1;i<S.length&&!hit;i+=q)if(S[i])hit=true;}
   ok(size*k<=36*labels);thresholdChecks++;if(H>=k){ok(hit);actualHeavyChecks++;}
  }
 }
}
for(let k=1;k<=100;k++)for(let d=3;d<=17;d++)for(let a=1;2*a<d;a++){
 const A=Math.ceil(a*k/d),G=A,B=Math.ceil((d-2*a)*k/d);ok(A+G+B<=k+2);
 for(let na=0;na<=k;na++)for(let ng=0;ng+na<=k;ng++){let nb=k-na-ng;ok(na>=A||ng>=G||nb>=B);splitChecks++;}
}
console.log(JSON.stringify({assertions,curves,labels,balls,signs,boundarySigns,thresholdChecks,actualHeavyChecks,splitChecks,maxRuns}));
