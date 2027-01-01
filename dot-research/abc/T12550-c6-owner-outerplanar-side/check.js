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
const sqrt=a=>{let D=10n**70n;return R(isqrt(a[0]*D*D/a[1]),D)};
let seed=781724123n;function rand(n){seed=(seed*6364136223846793005n+1442695040888963407n)&((1n<<64n)-1n);return Number(seed%BigInt(n));}

const R0=(a,b=1)=>R(BigInt(a),BigInt(b));
let stats={banks:[],powerWitnessChecks:0,sphereSigns:0,acuteChecks:0,volumeChecks:0};
function run(s){
 let r=4,b=2,alpha=pow0(s,4),beta=pow0(s,6),gamma=pow0(s,12),rho=mul(R0(1,4),pow0(s,3)),ep=pow0(s,4),kap=add(sub(rat(1),rho),ep),V0=Array.from({length:b},(_,j)=>{let t=mul(rat(j+1),pow0(s,3)),den=add(rat(1),mul(t,t));return [rat(0),div(mul(rat(2),t),den),div(sub(rat(1),mul(t,t)),den)];}),W0=V0.map(v=>[rat(0),neg(v[2]),v[1]]),C=Array.from({length:r},(_,i)=>[mul(alpha,rat(i+1)),mul(beta,rat((i+1)**2)),rat(0)]),h=Array.from({length:r},(_,i)=>add(mul(mul(alpha,alpha),rat((i+1)**2)),mul(gamma,rat((i+1)**3)))),rr=C.map((c,i)=>sub(add(rat(1),norm(c)),h[i]));
 let RE=[[0,1],[0,2],[0,3],[1,2],[2,3]],CE=[[0,0],[1,0],[1,1],[2,1],[3,0],[3,1]],labels=RE.concat(CE.map(([i,j])=>[i,r+j]));
 C.push(...V0.map(v=>scale(v,kap)));rr.push(mul(rho,rho),mul(rho,rho));
 let baseBalls=C.map((c,i)=>({C:c,r2:rr[i]}));for(let i=0;i<C.length;i++){let n=labels.filter(a=>a.includes(i)).length;A(n<=4,"owner degree");while(n++<4)labels.push([i]);}
 let P,actual,mx,trial=0;
 for(;;){
  trial++;P=labels.map(L=>{
   if(L.length===2){let [i,j]=L;if(j<r){
    let a=i+1,b=j+1,xi=i===0?[R0(-(2*b+b*b),2),R0(1+2*b,2)]:[R0(-a*b,2),R0(a+b,2)];A(i===0||j===i+1,"fan edge");
    let d=[rat(j-i),rat(b*b-a*a)],perp=[neg(d[1]),d[0]],eta=R0(rand(201)-100,100000);xi=plus(xi,scale(perp,eta));
    let scores=Array.from({length:r},(_,k)=>sub(rat((k+1)**3),mul(rat(2),dot(xi,[rat(k+1),rat((k+1)**2)]))));
    A(sign(sub(scores[i],scores[j]))===0&&scores.every((v,k)=>L.includes(k)||sign(sub(v,scores[i]))>0),"strict planar power witness");stats.powerWitnessChecks++;
    let x=mul(div(gamma,alpha),xi[0]),y=add(div(mul(alpha,alpha),mul(rat(2),beta)),mul(div(gamma,beta),xi[1])),z=neg(sqrt(sub(sub(sub(rat(1),mul(x,x)),mul(y,y)),mul(gamma,scores[i]))));return [x,y,z];
   }
   let k=j-r,x=add(C[i][0],mul(alpha,R0(rand(201)-100,1000))),YZ=C[i].slice(1),B=C[j].slice(1),d=minus(B,YZ),D=norm(d),ra2=sub(rr[i],mul(sub(x,C[i][0]),sub(x,C[i][0]))),rb2=sub(rr[j],mul(x,x)),tau=div(add(sub(ra2,rb2),D),mul(rat(2),D)),r2=sub(ra2,mul(mul(tau,tau),D));A(sign(r2)>0,"transverse red-blue circles");let f=sqrt(div(r2,D));if(rand(2))f=neg(f);let w=plus(plus(YZ,scale(d,tau)),scale([neg(d[1]),d[0]],f));return [x,...w];
   }
   let i=L[0];if(i<r){let x=add(C[i][0],mul(alpha,R0(rand(201)-100,1000))),y=mul(pow0(s,3),R0(rand(201)-100,1000)),delta=minus([x,y],C[i].slice(0,2)),z=neg(sqrt(sub(rr[i],norm(delta))));return [x,y,z];}
   let j=i-r,u=mul(ep,R0(rand(201)-100,10)),v=mul(ep,R0(rand(201)-100,10)),q=add(mul(u,u),mul(v,v)),dir=scale(plus(plus(scale(V0[j],sub(rat(1),q)),scale(V(1,0,0),mul(rat(2),u))),scale(W0[j],mul(rat(2),v))),div(rat(1),add(rat(1),q)));return plus(C[i],scale(dir,rho));
  });
  try {actual=Array.from({length:r+b},(_,i)=>{let Q=labels.map((v,j)=>v.includes(i)?P[j]:null).filter(Boolean),p=Q[0],c=gaussian(Q.slice(1).map(q=>scale(minus(q,p),rat(2))),Q.slice(1).map(q=>sub(norm(q),norm(p))));return {C:c,r2:norm(minus(c,p))};});}catch(e){A(trial<200,"sample volume");continue;}
  let ok=true;for(let i=0;i<P.length;i++)for(let j=0;j<actual.length;j++)if(sign(power(P[i],actual[j]))!==(labels[i].includes(j)?0:1))ok=false;if(!ok){A(trial<200,"strict sample");continue;}
  mx=rat(0);for(let i=0;i<P.length;i++)if(labels[i].length===2){let [j,k]=labels[i],v=minus(actual[j].C,P[i]),w=minus(actual[k].C,P[i]);A(sign(dot(v,w))>0,"acute");let s2=div(norm(cross(v,w)),mul(norm(v),norm(w)));if(sign(sub(s2,mx))>0)mx=s2;A(sign(sub(s2,mul(rat(12),s)))<0,"acute bound");stats.acuteChecks++;}
  break;
 }
 stats.sphereSigns+=P.length*actual.length;stats.volumeChecks+=actual.length;stats.banks.push({s:s.map(String),sites:P.length,owners:actual.length,redEdges:RE,crossEdges:CE,trial,maxSinSqFloor12:String(mx[0]*1000000000000n/mx[1])});
}
function pow0(a,n){return R(a[0]**BigInt(n),a[1]**BigInt(n));}
run(R0(1,50));run(R0(1,100));console.log(JSON.stringify(stats,null,2));
