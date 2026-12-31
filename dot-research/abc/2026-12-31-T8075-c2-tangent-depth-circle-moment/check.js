'use strict';
// Actual rational spherical direction and tangent ball positive-cap tests.
const B=BigInt,A=(x,m)=>{if(!x)throw Error(m);},ab=x=>x<0n?-x:x,gcd=(a,b)=>{a=ab(a);b=ab(b);while(b){let t=a%b;a=b;b=t;}return a;},sg=x=>x<0n?-1:x>0n?1:0;
function Q(n,d=1n){n=B(n);d=B(d);A(d!==0n,'nonzero denominator');if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return[n/g,d/g];}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,Q(-b[0],b[1])),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>sg(a[0]*b[1]-b[0]*a[1]),sq=x=>mul(x,x);
const dot=(a,b)=>a.reduce((z,x,j)=>add(z,mul(x,b[j])),Q(0)),norm=a=>dot(a,a),dist=(a,b)=>norm(a.map((x,j)=>sub(x,b[j]))),scale=(a,s)=>a.map(x=>mul(x,s));
function unit(t){let s=sq(t),den=add(Q(1),s);return[div(sub(Q(1),s),den),div(mul(Q(2),t),den)];}
function circ(beta,lat,phi){return[mul(beta,phi[0]),mul(beta,phi[1]),lat];}
let S={actualDirections:0,sphereCapFractionChecks:0,realCircleRows:0,tangentBallTests:0,positivePartCertificates:0,nearCircleSquareRootCertificates:0,rationalChordIdentityChecks:0};
for(let seed=0;seed<11;seed++){let t=Q(1,4+seed%5),beta=Q(4,5),lat=Q(3,5),f0=unit(Q(seed-5,7)),n0=circ(beta,lat,f0);
 for(let a=0;a<19;a++){let [b,z]=unit(Q(3+a,8+seed)),v=circ(b,z,f0),e2=dist(v,n0);A(cmp(norm(v),Q(1))===0&&cmp(norm(n0),Q(1))===0,'actual unit directions');S.actualDirections++;
 // b may be negative, avoid non-nearest same-azimuth circle point:
 if(cmp(b,Q(0))<0)continue;
 for(let d=1;d<=9;d++){let depth=Q(d,64),u=sub(Q(1),depth),p=scale(v,u),ctx=mul(Q(2),mul(t,u));
 let F=sub(Q(1),sq(u)),cut=div(sub(mul(Q(2),t),F),ctx),prob=div(sub(Q(1),cut),Q(2));
 if(cmp(prob,Q(0))<0)prob=Q(0);if(cmp(prob,Q(1))>0)prob=Q(1);let lower=div(depth,mul(Q(8),t));if(cmp(lower,Q(1))>0)lower=Q(1);
 A(cmp(prob,lower)>=0,'exact uniform sphere angular probability lower bound');S.sphereCapFractionChecks++;S.realCircleRows++;
 let threshold=div(depth,mul(Q(2),t));
 for(let j=-9;j<=9;j++){let tt=Q(j,16),rot=unit(tt),f=[sub(mul(f0[0],rot[0]),mul(f0[1],rot[1])),add(mul(f0[0],rot[1]),mul(f0[1],rot[0]))],n=circ(beta,lat,f),L2=dist(n,n0);
 A(cmp(L2,div(mul(Q(4),mul(sq(beta),sq(tt))),add(Q(1),sq(tt))))===0,'exact actual circular chord law');S.rationalChordIdentityChecks++;
 let c=scale(n,t),rad=sub(Q(1),t),power=sub(sq(rad),dist(p,c)),actual=sub(F,mul(Q(2),mul(t,sub(Q(1),dot(n,p)))));
 A(cmp(power,actual)===0,'actual sphere tangent power');S.tangentBallTests++;
 // (sqrt(e²)+sqrt(L²))² < threshold is checked without floating roots.
 let M0=sub(sub(threshold,e2),L2);
 if(cmp(M0,Q(0))>0&&cmp(sq(M0),mul(Q(4),mul(e2,L2)))>0){A(cmp(power,Q(0))>0,'positive part angular certificate');S.positivePartCertificates++;}
 if(cmp(mul(Q(4),e2),threshold)<0&&cmp(mul(Q(4),L2),threshold)<0){A(cmp(power,Q(0))>0,'near circle square-root depth certificate');S.nearCircleSquareRootCertificates++;}
 }
 }
 }
}
console.log(JSON.stringify({complete:true,physical:S},null,2));