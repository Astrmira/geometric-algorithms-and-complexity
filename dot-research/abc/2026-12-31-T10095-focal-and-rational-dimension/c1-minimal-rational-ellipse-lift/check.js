"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));

let counter={assertions:0,ellipsoidEvaluationRankBanks:0,shatteredPlanarPatterns:0,actualShatterPowerChecks:0,rotatedEllipseBanks:0,actualEllipsePowerChecks:0,exactBoundaryChecks:0,strictRoundedRadiusChecks:0,closedRoundedRadiusChecks:0,largeBitBanks:0,maxObservedRatioNumerator:0,maxObservedBitInput:0};
function ck(ok,m){counter.assertions++;if(!ok)throw Error(m);}
function qck(a,b,m){ck(eq(a,b),m);}
const abs=a=>a[0]<0n?neg(a):a,le=(a,b)=>a[0]*b[1]<=b[0]*a[1],max=(a,b)=>le(a,b)?b:a,bit=x=>((x<0n?-x:x).toString(2).length),height=a=>Math.max(bit(a[0]),bit(a[1]));
function rank(rows,n){let A=rows.map(r=>r.slice()),r=0;for(let j=0;j<n&&r<A.length;j++){let k=r;while(k<A.length&&!A[k][j][0])k++;if(k===A.length)continue;[A[r],A[k]]=[A[k],A[r]];let t=A[r][j];for(let i=j;i<n;i++)A[r][i]=div(A[r][i],t);for(let i=r+1;i<A.length;i++)if(A[i][j][0]){let t0=A[i][j];for(let l=j;l<n;l++)A[i][l]=sub(A[i][l],mul(t0,A[r][l]));}r++;}return r;}
function poly(q,x,y){let [A,B,C,D,E,F0]=q;return add(add(add(mul(A,sq(x)),mul(T,mul(B,mul(x,y)))),mul(C,sq(y))),add(add(mul(T,mul(D,x)),mul(T,mul(E,y))),F0));}
function chart(x,y){let den=add(O,sq(y)),z=[div(sub(sq(y),O),den),div(mul(T,mul(x,y)),den),div(mul(T,x),den),div(mul(T,y),den)];
 qck(norm(z),div(add(add(O,sq(y)),mul(F(4),sq(x))),den),"actual chart norm identity");qck(div(z[2],sub(O,z[0])),x,"analytic chart x inverse");qck(div(z[3],sub(O,z[0])),y,"analytic chart y inverse");return z;}
function ball(q){let [A,B,C,D,E,F0]=q,a=div(A,F(4)),ell=[div(sub(C,F0),T),B,D,E],e=sub(div(add(C,F0),T),a),cc=scale(ell,neg(div(O,mul(T,a)))),r2=sub(norm(cc),div(e,a));
 ck(a[0]>0n&&r2[0]>0n,"genuine actual four-dimensional sphere");return {a,ell,e,cc,r2};}
function verify(q,B,p){let [x,y]=p,z=chart(x,y),value=poly(q,x,y),f=add(add(mul(B.a,norm(z)),dot(B.ell,z)),B.e),actual=mul(B.a,sub(norm(minus(z,B.cc)),B.r2));
 qck(mul(add(O,sq(y)),f),value,"exact full conic sign");qck(actual,f,"true ordinary sphere power");ck((actual[0]<0n)===(value[0]<0n)&&(actual[0]<=0n)===(value[0]<=0n),"exact open/closed membership");return {z,value,raw:sub(norm(minus(z,B.cc)),B.r2)};}
for(let m=1;m<=9;m++){
 let pts=[];for(let i=0;i<m;i++){pts.push(unit(m,i));pts.push(scale(unit(m,i),F(-1)));}
 for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)pts.push(plus(scale(unit(m,i),F(3,5)),scale(unit(m,j),F(4,5))));
 let rows=pts.map(x=>{qck(norm(x),O,"actual rational unit sphere point");let r=[O].concat(x);for(let i=0;i<m;i++)for(let j=i;j<m;j++)r.push(mul(x[i],x[j]));return r;});
 ck(rank(rows,(m+1)*(m+2)/2)===pts.length,"unit sphere evaluation rank L-1");counter.ellipsoidEvaluationRankBanks++;
}
let pts=[[O,Z],[F(-1),Z],[Z,O],[Z,F(-1)],[F(3,5),F(4,5)]];
for(let mask=0;mask<32;mask++){
 let s=Array.from({length:5},(_,i)=>F(mask&(1<<i)?-1:1)),A=div(add(s[0],s[1]),T),D=div(sub(s[0],s[1]),F(4)),C=div(add(s[2],s[3]),T),E=div(sub(s[2],s[3]),F(4)),x=pts[4][0],y=pts[4][1];
 let B=div(sub(s[4],poly([A,Z,C,D,E,Z],x,y)),F(24,25)),h=[A,B,C,D,E,Z],eta=F(1,100),q=[add(O,mul(eta,A)),mul(eta,B),add(O,mul(eta,C)),mul(eta,D),mul(eta,E),F(-1)];
 ck(q[0][0]>0n&&sub(mul(q[0],q[2]),sq(q[1]))[0]>0n&&q[5][0]<0n,"actual positive-definite ellipse nonempty");
 let b=ball(q);for(let i=0;i<5;i++){qck(poly(h,pts[i][0],pts[i][1]),s[i],"exact sign interpolation");let v=verify(q,b,pts[i]);qck(v.value,mul(eta,s[i]),"actual all-pattern ellipse sign");counter.actualShatterPowerChecks++;}
 counter.shatteredPlanarPatterns++;
}
function mkEllipse(c,T0,r2){
 let [a,b,c0,d]=T0,det=sub(mul(a,d),mul(b,c0));ck(det[0]!==0n,"invertible rotated ellipse map");
 let p=div(d,det),s=neg(div(b,det)),t=neg(div(c0,det)),u=div(a,det),A=add(sq(p),sq(t)),B=add(mul(p,s),mul(t,u)),C=add(sq(s),sq(u)),D=neg(add(mul(A,c[0]),mul(B,c[1]))),E=neg(add(mul(B,c[0]),mul(C,c[1]))),F0=sub(neg(dot([D,E],c)),r2);
 return [A,B,C,D,E,F0];
}
function transform(c,T0,z){return plus(c,[add(mul(T0[0],z[0]),mul(T0[1],z[1])),add(mul(T0[2],z[0]),mul(T0[3],z[1]))]);}
function unitCircle(t){return [div(sub(O,sq(t)),add(O,sq(t))),div(mul(T,t),add(O,sq(t)))];}
function isqrt(n){if(n<0n)throw Error("negative");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(bit(n)/2));while(true){let y=(x+n/x)/2n;if(y>=x)return x;x=y;}}
function roundRadius(r2,P,mode){let den=1n<<BigInt(P),q=(r2[0]*den*den)/r2[1],k=isqrt(q),exact=(k*k*r2[1]===r2[0]*den*den);
 if(mode==="strict"){if(exact)k--;ck(k>0n,"positive rational strictly inward radius");}
 else{k++;}return F(k,den);}
function rotatedBank(c,T0){
 let q=mkEllipse(c,T0,O),B=ball(q),pts=[];for(let t of [F(-2),F(-1,3),Z,F(3,7),F(1),F(5,2)])for(let radius of [F(1,3),O,F(3,2)]){
  let p=transform(c,T0,scale(unitCircle(t),radius)),v=verify(q,B,p);qck(v.value,sub(sq(radius),O),"actual parametrized ellipse sign incl boundary");
  if(eq(radius,O)){qck(v.raw,Z,"exact actual sphere boundary");counter.exactBoundaryChecks++;}
  pts.push(v);counter.actualEllipsePowerChecks++;
 }
 let maxH=Math.max(...q.map(height),...B.cc.map(height),height(B.r2),...pts.map(v=>height(v.raw))),P=8*(maxH+8),rin=roundRadius(B.r2,P,"strict"),rout=roundRadius(B.r2,P,"closed");
 ck(le(sq(rin),B.r2)&&le(B.r2,sq(rout)),"rational strict inward/outward power margins");
 for(let v of pts){
  let di=norm(minus(v.z,B.cc)),fin=sub(di,sq(rin)),fout=sub(di,sq(rout));
  ck((fin[0]<0n)===(v.raw[0]<0n),"rational sphere preserves strict finite labels");
  ck((fout[0]<=0n)===(v.raw[0]<=0n),"rational sphere preserves closed finite labels");counter.strictRoundedRadiusChecks++;counter.closedRoundedRadiusChecks++;
 }
 counter.rotatedEllipseBanks++;
}
for(let t of [F(-1),F(-2,5),F(1,7),F(3,5),F(2)])for(let r of [F(1,2),F(1,7),F(3)]){let u=unitCircle(t),T0=[mul(F(2),u[0]),neg(mul(r,u[1])),mul(F(2),u[1]),mul(r,u[0])];rotatedBank([t,div(t,F(3))],T0);}
for(let bits of [8,16,32,64,128,256]){
 let N=1n<<BigInt(bits),g=F(N-3n,N-1n),h=F(N-5n,N+3n),j=F(N-7n,2n*N-1n),c=[g,h],T0=[g,j,h,add(g,O)];
 let q=mkEllipse(c,T0,O),B=ball(q),p=transform(c,T0,unitCircle(F(N-1n,N+1n))),v=verify(q,B,p);qck(v.raw,Z,"exact high-bit true boundary");
 let M=Math.max(...c.map(height),...T0.map(height),...q.map(height),...p.map(height));let outH=Math.max(...v.z.map(height),...B.cc.map(height),height(B.r2));
 ck(outH<=40*M+50,"fixed arithmetic rational bit budget");counter.maxObservedRatioNumerator=Math.max(counter.maxObservedRatioNumerator,Math.ceil(100*outH/M));counter.maxObservedBitInput=Math.max(counter.maxObservedBitInput,M);counter.largeBitBanks++;
 rotatedBank(c,T0);
}
console.log(JSON.stringify(counter,null,2));
