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
const unit=t=>{let D=add(one,sq(t));return [div(sub(one,sq(t)),D),div(mul(q(2),t),D)]};
const cross=(a,b)=>sub(mul(a[0],b[1]),mul(a[1],b[0]));
const half=a=>cmp(a[1],zero)>0||cmp(a[1],zero)===0&&cmp(a[0],zero)>=0?0:1;
const angleCmp=(a,b)=>{let d=half(a)-half(b);return d||-cmp(cross(a,b),zero)};
const stats={circleBanks:0,circleLabels:0,lorentzChecks:0,smallGapLeaves:0,leafChecks:0,adjacentGapChecks:0,exactChordChecks:0,thresholdInterpolationChecks:0,sharpChord:null,exampleBadCounts:[],exampleGoodLeaf:null};
function circle(m,R,K,scale,offset){
 const ds=Array.from({length:m},(_,i)=>unit(q((i-m/2)*scale,m)));
 // Independent label permutations (m is a power of two), retaining the circle geometry.
 const label=ds.map((_,i)=>ds[(i*(2*offset+1)+offset)%m]);
 const ord=label.map((_,i)=>i).sort((i,j)=>angleCmp(label[i],label[j]));
 assert(new Set(ord).size===m,"distinct angle list");
 let bad=new Set();
 for(let j=0;j<m;j++){
   let prev=label[ord[(j+m-1)%m]],next=label[ord[(j+1)%m]],u=label[ord[j]];
   assert(cmp(dot(u,u),one)===0,"unit circle");
   // Adjacent-pair sweep span in (0,2pi): cross<=0 means [pi,2pi); else use cos<=1/2 for >=pi/3.
   if(cmp(cross(prev,next),zero)<=0||cmp(dot(prev,next),q(1,2))<=0)bad.add(ord[j]);
   stats.adjacentGapChecks++;
   let z=u.map(v=>mul(R,v)),V=add(sq(R),K);
   assert(cmp(sub(V,dot(z,z)),K)===0,"exact common shifted Lorentz quadric");stats.lorentzChecks++;
 }
 assert(bad.size<=12,"2M bad labels");
 stats.circleLabels+=m;return {m,bad};
}
for(let trial=0;trial<12;trial++){
 let K=q(1),rr=[q(16),q(4),q(1)],mm=[64,128,256],circles=mm.map((m,i)=>circle(m,rr[i],K,13+trial*7+i*3,trial+3*i+1));
 let L=256,good=0,first=null;
 for(let t=0;t<L;t++){
   stats.leafChecks++;
   let ok=circles.every(c=>!c.bad.has(Math.floor(t*c.m/L)));if(ok){good++;if(first===null)first=t}
 }
 assert(good>0,"common good vertical leaf");stats.smallGapLeaves+=good;stats.circleBanks++;
 if(trial===0){stats.exampleBadCounts=circles.map(c=>c.bad.size);stats.exampleGoodLeaf=first}
}
for(let t=0;t<12000;t++){
 let r3=q(1+rng(40),1+rng(5)),r2=mul(r3,q(4+rng(20),2)),r1=mul(r2,q(4+rng(20),2));
 let K=q(rng(14),5),v=[r1,r2,r3].map(r=>add(sq(r),K));
 if(cmp(v[0],mul(q(4),v[1]))<0||cmp(v[1],mul(q(4),v[2]))<0)continue;
 const chord=div(add(sq(r2),mul(r1,r3)),add(r1,r3)),ratio=div(chord,r2);
 assert(cmp(ratio,q(4,5))<=0,"Q=4 chord bound");stats.exactChordChecks++;
 const theta=div(sub(v[1],v[2]),sub(v[0],v[2]));
 let T1=mul(r1,q(50+rng(51),100)),T3=mul(r3,q(50+rng(51),100)),T2=add(mul(theta,T1),mul(sub(one,theta),T3));
 assert(cmp(T2,chord)<=0&&cmp(sq(div(T2,r2)),q(3,4))<0,"affine threshold isolation impossible");stats.thresholdInterpolationChecks++;
}
let r1=q(4),r2=q(2),r3=q(1);
let sharp=div(add(sq(r2),mul(r1,r3)),mul(r2,add(r1,r3)));assert(cmp(sharp,q(4,5))===0,"sharp chord");stats.sharpChord=fmt(sharp);
console.log(JSON.stringify(stats,null,2));
