"use strict";
const A=(x,m)=>{if(!x)throw Error(m)},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c;}return a;};
function R(a,b=1n){A(b!==0n,"division nonzero");if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return [a/g,b/g];}
const rat=a=>R(BigInt(a)),neg=a=>[-a[0],a[1]],add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),min=(a,b)=>a[0]*b[1]<=b[0]*a[1]?a:b,
 V=(...a)=>a.map(rat),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,c)=>a.map(x=>mul(x,c)),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),rat(0)),
 cross=(a,b)=>[sub(mul(a[1],b[2]),mul(a[2],b[1])),sub(mul(a[2],b[0]),mul(a[0],b[2])),sub(mul(a[0],b[1]),mul(a[1],b[0]))],norm=a=>dot(a,a),nonzero=a=>a.some(x=>x[0]!==0n),
 key=a=>a.map(x=>x.join("/")).join(",");
function solve(a,b,c,y){let d=dot(a,cross(b,c));A(d[0]!==0n,"independent plane");return scale(plus(plus(scale(cross(b,c),y[0]),scale(cross(c,a),y[1])),scale(cross(a,b),y[2])),div(rat(1),d));}

const sign=a=>a[0]>0n?1:a[0]<0n?-1:0,power=(p,S)=>sub(norm(minus(p,S.C)),S.r2);
function gaussian(M,y){let a=M.map((r,i)=>r.concat([y[i]])),n=M.length;for(let i=0;i<n;i++){let j=i;while(j<n&&!a[j][i][0])j++;A(j<n,"affine contact invertible");[a[i],a[j]]=[a[j],a[i]];let p=a[i][i];a[i]=a[i].map(v=>div(v,p));for(let j=0;j<n;j++)if(j!==i){let c=a[j][i];a[j]=a[j].map((v,k)=>sub(v,mul(c,a[i][k])));}}return a.map(r=>r[n]);}

function isqrt(n){A(n>=0n,"sqrt nonnegative");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)/2n;if(y>=x)return x;x=y;}}
const sqrt=a=>{let D=10n**45n;return R(isqrt(a[0]*D*D/a[1]),D)};
let seed=781724123n;function rand(n){seed=(seed*6364136223846793005n+1442695040888963407n)&((1n<<64n)-1n);return Number(seed%BigInt(n));}

const R0=(a,b=1)=>R(BigInt(a),BigInt(b));

const pow0=(a,n)=>R(a[0]**BigInt(n),a[1]**BigInt(n));
const sq=a=>mul(a,a),ONE=rat(1),TWO=rat(2),EX=V(1,0,0);
let stats={banks:[],sphereSigns:0,acuteChecks:0,volumeChecks:0,basePowerChecks:0};
function run(s,sparse){
 const r=4,b=4,u=sq(s),width=div(mul(TWO,u),add(ONE,sq(u))),L=div(sub(ONE,sq(u)),add(ONE,sq(u))),xstar=mul(R0(99,100),width),kap=sub(ONE,s),rho2=sub(add(ONE,sq(kap)),mul(mul(TWO,kap),L)),rho=sqrt(rho2),step=pow0(s,8),
 vs=Array.from({length:b},(_,j)=>{let t=mul(rat(j+1),u),den=add(ONE,sq(t));return [rat(0),div(mul(TWO,t),den),div(sub(ONE,sq(t)),den)];}),ws=vs.map(v=>[rat(0),v[2],neg(v[1])]),
 cs=Array.from({length:r},(_,i)=>mul(step,rat(i+1))),balls=cs.map(c=>({C:[c,rat(0),rat(0)],r2:sub(ONE,mul(mul(TWO,c),xstar))})).concat(vs.map(v=>({C:scale(v,kap),r2:rho2})));
 let RE=[[0,1],[1,2],[2,3]],BE=[[4,5],[5,6],[6,7]],CE=[[0,4],[0,5],[0,7],[1,4],[1,6],[2,5],[2,7],[3,4],[3,6],[3,7]];if(sparse){BE.pop();CE=CE.filter((_,i)=>i%3!==0);}
 let labels=RE.concat(BE,CE);for(let i=0;i<r+b;i++){let d=labels.filter(a=>a.includes(i)).length;A(d<=4,"owner degree");while(d++<4)labels.push([i]);}
 let P,actual,maxS2,trial=0,baseChecks;
 for(;;){
 trial++;
 let good=true;baseChecks=0;
 P=labels.map(a=>{
  let i=a[0],j=a[1],p;
  if(a.length===2&&j<r){
   let x=add(xstar,div(add(cs[i],cs[j]),TWO)),y=mul(u,R0(rand(201)-100,200)),z=neg(sqrt(sub(sub(balls[i].r2,sq(sub(x,cs[i]))),sq(y))));p=[x,y,z];
  }else if(a.length===2&&i>=r){
   let v=vs[i-r],w=vs[j-r],mid=plus(v,w),U=scale(mid,div(ONE,sqrt(norm(mid)))),cos=dot(v,U),x=mul(u,R0(rand(201)-100,400)),a0=mul(kap,cos),disc=sub(add(sq(a0),rho2),add(sq(kap),sq(x)));A(sign(disc)>0,"blue circle");let q=add(a0,sqrt(disc));p=plus(scale(EX,x),scale(U,q));
  }else if(a.length===2){
   let x=add(add(xstar,cs[i]),mul(step,R0(rand(201)-100,1000))),N=sub(add(ONE,mul(mul(TWO,cs[i]),sub(x,xstar))),sq(cs[i])),D=add(L,div(sub(N,ONE),mul(TWO,kap))),T2=sub(sub(N,sq(x)),sq(D));A(sign(T2)>0,"red-blue circle");let T=sqrt(T2);if(rand(2))T=neg(T);p=plus(scale(EX,x),plus(scale(vs[j-r],D),scale(ws[j-r],T)));
  }else if(i<r){
   let x=add(add(xstar,cs[i]),mul(step,R0(rand(201)-100,1000))),y=mul(u,R0(rand(201)-100,200)),z=neg(sqrt(sub(sub(balls[i].r2,sq(sub(x,cs[i]))),sq(y))));p=[x,y,z];
  }else{
   let a=mul(u,R0(rand(201)-100,1000)),b=mul(u,R0(rand(201)-100,1000)),z=add(sq(a),sq(b)),dir=scale(plus(scale(vs[i-r],sub(ONE,z)),plus(scale(EX,mul(TWO,a)),scale(ws[i-r],mul(TWO,b)))),div(ONE,add(ONE,z)));p=plus(balls[i].C,scale(dir,rho));
  }
  for(let k=0;k<r+b;k++)if(!a.includes(k)){baseChecks++;if(sign(power(p,balls[k]))<=0)good=false;}
  return p;
 });
 A(good,"base strict exposed");
 try{actual=Array.from({length:r+b},(_,j)=>{let W=labels.map((a,i)=>a.includes(j)?P[i]:null).filter(Boolean),p=W[0],C=gaussian(W.slice(1).map(q=>scale(minus(q,p),TWO)),W.slice(1).map(q=>sub(norm(q),norm(p))));return {C,r2:norm(minus(p,C))};});}catch(e){A(trial<100,"volume generation");continue;}
 let ok=true;for(let i=0;i<P.length;i++)for(let j=0;j<r+b;j++)if(sign(power(P[i],actual[j]))!==(labels[i].includes(j)?0:1))ok=false;if(!ok){A(trial<100,"actual strict");continue;}
 maxS2=rat(0);for(let k=0;k<P.length;k++)if(labels[k].length===2){let [i,j]=labels[k],a=minus(P[k],actual[i].C),b=minus(P[k],actual[j].C),ss=div(norm(cross(a,b)),mul(norm(a),norm(b)));A(sign(dot(a,b))>0,"acute");A(sign(sub(ss,mul(rat(20),sq(s))))<0,"sin squared bound");if(sign(sub(ss,maxS2))>0)maxS2=ss;stats.acuteChecks++;}
 break;
 }
 stats.basePowerChecks+=baseChecks;stats.sphereSigns+=P.length*(r+b);stats.volumeChecks+=r+b;stats.banks.push({s:s.map(String),sparse,owners:r+b,labels:labels.length,shared:labels.filter(a=>a.length===2).length,redEdges:RE,blueEdges:BE,crossEdges:CE,trial,maxSinSqScaled1e12:String(maxS2[0]*10n**12n/maxS2[1])});
return {P,actual,labels};
}

const inv=(x,o)=>{let z=minus(x,o);return scale(z,div(ONE,norm(z)));},reflect=(x,r)=>minus(x,scale(r,div(mul(TWO,dot(x,r)),norm(r))));
const trunc=a=>R(a[0]*10n**20n/a[1],10n**20n);
const unitApprox=x=>{let n=sqrt(norm(x)),a=trunc(div(x[0],add(n,x[2]))),b=trunc(div(x[1],add(n,x[2]))),q=add(sq(a),sq(b));return scale([mul(TWO,a),mul(TWO,b),sub(ONE,q)],div(ONE,add(ONE,q)));};
let base=run(R0(1,20),false),child=run(R0(1,20),false),X=base.P.slice(),lab=base.labels.map(a=>a.slice()),p=X[0],oldC=lab[0].map(i=>minus(base.actual[i].C,p)),h=2,d=R0(1,10),de=R0(1,100),fan=[];
for(let j=1;j<=h;j++){let w=[mul(de,rat(j)),add(neg(d),mul(sq(de),rat(j*j))),ONE],r=[mul(mul(TWO,de),rat(j)),rat(-1),add(sub(neg(d),mul(sq(de),rat(j*j))),div(sq(de),TWO))];A(oldC.every(c=>sign(dot(r,c))<0),"fan initial strict negative");fan.push({w,r});}
for(let j=0;j<h;j++)for(let k=0;k<h;k++)A(sign(dot(fan[j].w,fan[k].r))===(j===k?1:-1),"fan pair");
let transforms=[],fanChecks=0,lambda=R(1n,10n**9n),rho=R(1n,10n**26n);
for(let j=0;j<h;j++){
 let {w,r}=fan[j],pr=child.P[0],src=unitApprox(minus(child.actual[child.labels[0][0]].C,pr)),target=unitApprox(reflect(w,r)),axis=minus(src,target),o=scale(r,lambda),q=inv(V(0,0,0),o);
 let same=child.labels[0].map(i=>reflect(minus(child.actual[i].C,pr),axis));A(same.every(c=>sign(dot(r,c))<0),"exterior root pole");
 for(let k=0;k<h;k++)for(let v of same){A(sign(dot(fan[k].r,reflect(v,r)))===(j===k?1:-1),"actual reflected fan");fanChecks++;}
 let Q=child.P.map(y=>plus(p,scale(minus(inv(reflect(minus(y,pr),axis),o),q),rho))),off=base.actual.length*(j+1);
 X.push(...Q.slice(1));lab[0].push(...child.labels[0].map(i=>i+off));lab.push(...child.labels.slice(1).map(a=>a.map(i=>i+off)));transforms.push({lambda:lambda.map(String),rho:rho.map(String)});
}
// fixed-denominator rational rounding followed by independent integer-only certificate.
// Equality of intended circumspheres is recomputed from rounded points, not assumed.
let D=10n**130n;X=X.map(x=>x.map(y=>y[0]*D/y[1]));
const subI=(a,b)=>a.map((x,i)=>x-b[i]),addI=(a,b)=>a.map((x,i)=>x+b[i]),scaI=(a,b)=>a.map(x=>x*b),dotI=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),crossI=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],normI=a=>dotI(a,a);
let owners=base.actual.length*(h+1),B=Array.from({length:owners},(_,i)=>{
 let Q=X.filter((x,j)=>lab[j].includes(i));A(Q.length===4,"four contacts");let p=Q[0],r=Q.slice(1).map(x=>subI(x,p)),k=r.map(x=>scaI(x,2n)),y=r.map(normI),d=dotI(k[0],crossI(k[1],k[2]));A(d!==0n,"volume");
 let n=addI(addI(scaI(crossI(k[1],k[2]),y[0]),scaI(crossI(k[2],k[0]),y[1])),scaI(crossI(k[0],k[1]),y[2]));
 if(d<0n){d=-d;n=scaI(n,-1n);}return {p,d,n};
});
let sphereSigns=0,angles=0,maxN=0n,maxD=1n;
const powerI=(x,b)=>{let z=subI(x,b.p);return b.d*normI(z)-2n*dotI(z,b.n);};
for(let i=0;i<X.length;i++)for(let j=0;j<owners;j++){let s=powerI(X[i],B[j]);A(lab[i].includes(j)?s===0n:s>0n,"all strict sphere signs "+i+" "+j);sphereSigns++;}
const normVec=(x,b)=>subI(scaI(subI(x,b.p),b.d),b.n);
for(let k=0;k<X.length;k++)for(let i=0;i<lab[k].length;i++)for(let j=i+1;j<lab[k].length;j++){let a=normVec(X[k],B[lab[k][i]]),b=normVec(X[k],B[lab[k][j]]),p=normI(crossI(a,b)),q=normI(a)*normI(b);A(dotI(a,b)>0n&&25n*p<q,"global acute");if(p*maxD>maxN*q){maxN=p;maxD=q;}angles++;}
A(new Set(X.map(x=>x.join(","))).size===X.length,"all distinct");
console.log(JSON.stringify({sites:X.length,owners,rootDegree:lab[0].length,blocks:h+1,fanChecks,transforms,exactRoundedDenominatorDigits:String(D).length-1,sphereSigns,volumes:owners,angles,maxSinSqScaled1e12:String(maxN*10n**12n/maxD)},null,2));
