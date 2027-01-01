"use strict";
let assertions=0;function ok(x){if(!x)throw Error("assertion "+assertions);assertions++;}
const abs=x=>x<0n?-x:x,sq=x=>x*x,sub=(a,b)=>a.map((v,i)=>v-b[i]),dot=(a,b)=>a.reduce((r,v,i)=>r+v*b[i],0n),norm=a=>dot(a,a),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],det=a=>dot(a[0],cross(a[1],a[2])),scale=(a,s)=>a.map(x=>x*s);
let rng=0xa51ad00d>>>0;function rand(m){rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;return (rng>>>0)%m;}
function point(H){return Array.from({length:3},()=>BigInt(rand(2*H+1)-H));}
function grid(H){let a=[];for(let x=-H;x<=H;x++)for(let y=-H;y<=H;y++)for(let z=-H;z<=H;z++)a.push([BigInt(x),BigInt(y),BigInt(z)]);return a;}
function solveCircle(P){
 let [p0,p1,p2]=P,v1=sub(p1,p0),v2=sub(p2,p0),n=cross(v1,v2);
 if(norm(n)===0n)return null;
 let mat=[scale(v1,2n),scale(v2,2n),n],rhs=[norm(p1)-norm(p0),norm(p2)-norm(p0),dot(n,p0)],D=det(mat);
 ok(D!==0n);
 let num=rhs.map((_,j)=>det(mat.map((row,i)=>row.map((v,k)=>j===k?rhs[i]:v))));
 if(D<0n){D=-D;num=scale(num,-1n);}
 for(let i=0;i<3;i++)ok(dot(mat[i],num)===rhs[i]*D);
 return {n,D,num,R:norm(sub(scale(p0,D),num)),plane:dot(n,p0)};
}
let circles=0,labels=0,tilted=0,noninteger=0,bigCircles=0;
function checkCircle(P,G){
 let C=solveCircle(P);if(!C)return false;
 circles++;
 if(C.n.filter(x=>x!==0n).length>=2)tilted++;
 if(C.num.some(x=>x%C.D!==0n))noninteger++;
 let on=G.filter(p=>dot(C.n,p)===C.plane&&norm(sub(scale(p,C.D),C.num))===C.R);
 ok(on.length>=3);if(on.length>=4)bigCircles++;
 let order=[0,1,2],zaxis=C.n.findIndex(v=>v!==0n);order.splice(zaxis,1);order.push(zaxis);
 let [a,b,c]=order.map(i=>C.n[i]),qa=c*c+a*a,qb=2n*a*b,qc=c*c+b*b,Delta=4n*qa*qc-qb*qb,M=c*c*C.R;
 ok(Delta>0n);
 let seen=new Set;
 for(let p of on){
  labels++;let z=sub(scale(p,C.D),C.num),[X,Y,Z]=order.map(i=>z[i]);
  ok(a*X+b*Y+c*Z===0n);ok(norm(z)===C.R);
  ok(qa*X*X+qb*X*Y+qc*Y*Y===M);
  let ar=2n*qa*X+qb*Y,key=ar+","+Y;
  ok(ar*ar+Delta*Y*Y===4n*qa*M);ok(!seen.has(key));seen.add(key);
 }
 return true;
}
let G=grid(5);
for(let t=0;t<450;t++)checkCircle([point(5),point(5),point(5)],G);
// Tilted, integral orthogonal basis from rational rotation quaternion; several guaranteed on-circle points.
function qmat(a,b,c,d){return[
 [a*a+b*b-c*c-d*d,2n*(b*c-a*d),2n*(b*d+a*c)],
 [2n*(b*c+a*d),a*a-b*b+c*c-d*d,2n*(c*d-a*b)],
 [2n*(b*d-a*c),2n*(c*d+a*b),a*a-b*b-c*c+d*d]
];}
for(let i=0;i<40;i++){
 let q=Array.from({length:4},()=>BigInt(rand(5)-2));if(norm(q)===0n)continue;
 let m=qmat(...q),e=m[0],f=m[1],o=point(3);
 ok(dot(e,f)===0n&&norm(e)===norm(f));
 let P=[e,f,scale(e,-1n),scale(f,-1n)].map(v=>v.map((x,j)=>x+o[j]));
 let G2=grid(12);
 // ensure source points inside the tested finite cube (if quaternion entries give larger rotation, add labels).
 for(let p of P)if(!G2.some(q=>q.every((x,j)=>x===p[j])))G2.push(p);
 checkCircle(P.slice(0,3),G2);
}
// Actual sphere banks with rational centers c=A/D, exact common denominator D.
let bankPairs=0,levelPairs=0,circleIntersections=0,intersectionLabels=0,levelSpacingChecks=0;
for(let t=0;t<128;t++){
 let D1=BigInt(1+rand(6)),D2=BigInt(1+rand(6)),a=point(8),b=point(8);
 if(a.every((x,j)=>x*D2===b[j]*D1))continue;
 let pscaled=p=>norm(sub(scale(p,D1),a)),qscaled=p=>norm(sub(scale(p,D2),b));
 let alev=new Set,bLev=new Set;
 for(let i=0;i<8;i++){alev.add(pscaled(G[rand(G.length)]).toString());bLev.add(qscaled(G[rand(G.length)]).toString());}
 let hitA=G.filter(p=>alev.has(pscaled(p).toString())),hitB=G.filter(p=>bLev.has(qscaled(p).toString())),Bkeys=new Set(hitB.map(p=>p.join(",")));
 let both=hitA.filter(p=>Bkeys.has(p.join(",")));let acc=0;
 for(let x of alev)for(let y of bLev){
  let rr=BigInt(x),ss=BigInt(y),C=G.filter(p=>pscaled(p)===rr&&qscaled(p)===ss);
  levelPairs++;acc+=C.length;intersectionLabels+=C.length;
  if(C.length>=3){circleIntersections++;ok(checkCircle(C.slice(0,3),C));}
  for(let p of C){
   // Subtraction of rational sphere powers is affine in p after common denominator:
   let lhs=(pscaled(p)-rr)*D2*D2-(qscaled(p)-ss)*D1*D1;
   let normal=scale(sub(scale(b,D1),scale(a,D2)),2n*D1*D2);
   let k=(norm(a)-rr)*D2*D2-(norm(b)-ss)*D1*D1;
   ok(lhs===dot(normal,p)+k&&lhs===0n);
  }
 }
 ok(acc===both.length);bankPairs++;
 let prev=G[0],v=pscaled(prev);for(let p of G){let q=pscaled(p);ok((q-v)%D1===0n);levelSpacingChecks++;prev=p;v=q;}
}
let formCases=0,representations=0,nonprimitive=0;
function tau(x){let t=1n;for(let p=2n;p*p<=x;p++){if(x%p)continue;let e=1n;while(x%p===0n){x/=p;e++;}t*=e;}if(x>1n)t*=2n;return t;}
function gcd(a,b){a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t;}return a;}
for(let a=1n;a<=8n;a++)for(let c=1n;c<=8n;c++)for(let b=-10n;b<=10n;b++){
 let D=4n*a*c-b*b;if(D<=0n)continue;
 formCases++;if(gcd(gcd(a,b),c)>1n)nonprimitive++;
 let groups=new Map();
 for(let X=-8n;X<=8n;X++)for(let Y=-8n;Y<=8n;Y++){
  let M=a*X*X+b*X*Y+c*Y*Y;if(M<=0n)continue;
  let ar=2n*a*X+b*Y,key=M.toString(),r=groups.get(key);if(!r){r=new Set;groups.set(key,r);}
  ok(ar*ar+D*Y*Y===4n*a*M);ok(!r.has(ar+","+Y));r.add(ar+","+Y);representations++;
 }
 for(let [M,r] of groups)ok(BigInt(r.size)<=6n*tau(4n*a*BigInt(M)));
}
console.log(JSON.stringify({circles,labels,tilted,noninteger,bigCircles,bankPairs,levelPairs,circleIntersections,intersectionLabels,levelSpacingChecks,formCases,representations,nonprimitive,assertions}));
