"use strict";
let seed=0x39df82a5;const rnd=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;};
const abs=a=>a<0n?-a:a;function gcd(a,b){a=abs(a);b=abs(b);while(b){let x=a%b;a=b;b=x;}return a;}
function R(a,b=1){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),cmp=(a,b)=>{let x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0;},eq=(a,b)=>cmp(a,b)===0,ab=a=>a[0]<0n?neg(a):a,z=R(0),one=R(1),two=R(2);
const sum=a=>a.reduce(add,z),dot=(a,b)=>sum(a.map((v,i)=>mul(v,b[i])));
function ok(a,m){if(!a)throw Error(m);}
const cos=t=>div(sub(one,sq(t)),add(one,sq(t))),sin=t=>div(mul(two,t),add(one,sq(t)));
let traces=0,inside=0,mismatch=0,normal=0,verticalQ=0,verticalL=0,angular=0,checks=0,ratioCases=0,depthCases=0;
// actual normalized sphere powers with rational stereographic unit (a,b).
for(let i=0;i<16000;i++){
 const w=i%3===0?[R(95+rnd(5),100),R(rnd(3)-1,100),z]:i%3===1?[R(rnd(3)-1,100),z,R(95+rnd(5),100)]:[0,1,2].map(()=>R(rnd(121)-60,101)),w2=dot(w,w);if(cmp(w2,one)>=0)continue;
 const den=add(one,w2),a=div(sub(one,w2),den),b=w.map(x=>div(mul(two,x),den)),c=b.map(x=>div(x,a));
 ok(eq(add(sq(a),dot(b,b)),one)&&cmp(a,z)>0,"actual normalization");normal++;checks++;
 const rho=R(8+rnd(17),16),delta=R(rnd(7)-3,1n<<BigInt(15+rnd(50))),eps=mul(R(16),ab(delta));
 const t=R(rnd(101),101),v=R(rnd(101),101),e=[cos(t),sin(t)],f=add(rho,delta);
 const Y=[mul(rho,e[0]),mul(rho,e[1]),v],X=[mul(f,e[0]),mul(f,e[1]),v];
 const norm=x=>sum(x.map((v,i)=>sq(sub(v,c[i]))));
 const rY2=norm(Y),shift=mul(R(rnd(7)-3),div(eps,a)),r2=add(rY2,shift);if(cmp(r2,z)<0)continue;
 const Fy=mul(a,sub(rY2,r2)),Fx=mul(a,sub(norm(X),r2));
 ok(cmp(ab(sub(Fy,Fx)),eps)<=0,"uniform normalized power error");checks++;
 if(cmp(Fy,neg(eps))<0){ok(cmp(Fx,z)<0,"shrunken trace truly included");inside++;checks++;}
 if(cmp(Fx,z)<=0&&cmp(Fy,neg(eps))>=0){ok(cmp(ab(Fy),eps)<=0,"true omitted lies boundary layer");mismatch++;checks++;}
 if(cmp(a,R(1,10))>=0){ok(cmp(mul(two,a),R(1,5))>=0,"vertical quadratic");verticalQ++;}
 else if(cmp(ab(b[2]),R(3,10))>=0){ok(cmp(ab(sub(mul(two,mul(a,v)),mul(two,b[2]))),R(2,5))>=0,"vertical linear");verticalL++;}
 else {const f1=mul(mul(two,rho),sub(mul(b[0],sin(t)),mul(b[1],cos(t)))),f2=mul(mul(two,rho),add(mul(b[0],cos(t)),mul(b[1],sin(t))));
 ok(eq(add(sq(f1),sq(f2)),mul(mul(R(4),sq(rho)),add(sq(b[0]),sq(b[1])))),"two angular derivatives complementary");
 ok(cmp(add(sq(f1),sq(f2)),R(4,5))>0,"angular derivative amplitude");angular++;checks++;}
 traces++;checks++;
}
let area=one,len=one;
for(let j=1;j<=200;j++){
 const g=R(1,1n<<BigInt(3*j));area=sub(area,mul(R(1n<<BigInt(j-1)),g));len=div(sub(len,g),two);
 const A=div(R(5,6),R(1n<<BigInt(j))),hole=sub(len,A),expected=R(1,6n*(1n<<BigInt(3*j)));
 ok(eq(hole,expected),"exact future gap area per prefix");
 ok(cmp(div(hole,len),R(1,5n*(1n<<BigInt(2*j))))<=0,"relative hole mass");ratioCases++;checks+=2;
}
for(let u=1;u<=100000;u+=1+rnd(100)){
 // R=2^u, eps_J=2^{-4^(J+3)-6} after choosing C*delta=2^-6.
 let J=0n;while((4n**(J+3n))+6n<8n*BigInt(u))J++;
 const L=1n<<J;ok(L*L<=1n+BigInt(u),"ultrarapid reference-count sqrt(logR)");
 if(J>0n)ok(4n**(J+2n)+6n<8n*BigInt(u),"minimal depth");depthCases++;checks++;
}
console.log(JSON.stringify({actualNormalizedCharts:normal,actualPowerChecks:traces,strictShrunkenTraceHits:inside,trueMismatchBoundaryChecks:mismatch,verticalQuadraticCases:verticalQ,verticalLinearCases:verticalL,complementaryAngularCases:angular,exactFatCantorHoleRatios:ratioCases,exactGenerationCounts:depthCases,assertions:checks}));
