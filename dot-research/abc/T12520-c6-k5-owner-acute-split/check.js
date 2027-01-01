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
function tangent(w){for(let e of [V(1,0,0),V(0,1,0),V(0,0,1)]){let a=cross(e,w);if(nonzero(a))return a;}throw Error("tangent");}
let stats={banks:[],arcCandidateChecks:0,strictSphereSigns:0,volumeChecks:0,acuteChecks:0};
function run(a,eps){
 let U=[[rat(1),rat(0)],[R0(-33,65),R0(56,65)],[R0(-33,65),R0(-56,65)]],C=[V(0,0,0),...U.map(u=>[mul(a,u[0]),mul(a,u[1]),mul(a,R0(-1,2))]),[rat(0),rat(0),eps]],rr=[rat(1),rat(1),rat(1),rat(1),add(sub(rat(1),mul(mul(rat(2),eps),R0(4,5))),mul(eps,eps))],S=C.map((c,i)=>({C:c,r2:rr[i]})),pairs=[],cand=[];
 for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){
  let d=minus(C[j],C[i]),D=norm(d),tau=div(add(sub(rr[i],rr[j]),D),mul(rat(2),D)),M=plus(C[i],scale(d,tau)),r2=sub(rr[i],mul(mul(tau,tau),D));A(sign(r2)>0,"true pair circle");
  let u=tangent(d),v=scale(cross(d,u),div(rat(1),sqrt(D))),Q=[];
  // Circle directions near uniformly spaced: rational stereographic t.
  for(let l=-120;l<=120;l++){let t=R0(l,20),dir=plus(scale(u,sub(rat(1),mul(t,t))),scale(v,mul(rat(2),t))),p=plus(M,scale(dir,sqrt(div(r2,norm(dir))))),ok=true;
   for(let k=0;k<5;k++)if(k!==i&&k!==j){stats.arcCandidateChecks++;if(sign(power(p,S[k]))<=0){ok=false;break;}}
   if(ok)Q.push(p);
  }A(Q.length>=3,"nonempty exposed arc candidates");pairs.push([i,j]);cand.push(Q);
 }
 let P,actual,Sph,trial=0,mx;
 for(;;){
  trial++;P=cand.map(Q=>Q[rand(Q.length)]);try{
   actual=Array.from({length:5},(_,i)=>{
    let Q=pairs.map((a,j)=>a.includes(i)?P[j]:null).filter(Boolean),p=Q[0],c=gaussian(Q.slice(1).map(q=>scale(minus(q,p),rat(2))),Q.slice(1).map(q=>sub(norm(q),norm(p))));return {C:c,r2:norm(minus(c,p))};
   });
  }catch(e){A(trial<200,"nonzero tetra sample");continue;}
  let ok=true;for(let i=0;i<P.length;i++)for(let j=0;j<5;j++)if(sign(power(P[i],actual[j]))!==(pairs[i].includes(j)?0:1))ok=false;
  if(!ok){A(trial<200,"strict sample");continue;}
  mx=rat(0);for(let i=0;i<P.length;i++){let [j,k]=pairs[i],v=minus(actual[j].C,P[i]),w=minus(actual[k].C,P[i]);A(sign(dot(v,w))>0,"acute");let s2=div(norm(cross(v,w)),mul(norm(v),norm(w)));if(sign(sub(s2,mx))>0)mx=s2;A(sign(sub(s2,mul(rat(20),mul(a,a))))<0,"uniform acute upper");stats.acuteChecks++;}
  break;
 }
 stats.strictSphereSigns+=P.length*5;stats.volumeChecks+=5;stats.banks.push({a:a.map(String),eps:eps.map(String),sites:P.length,owners:5,arcCandidateCounts:cand.map(Q=>Q.length),sampleTrials:trial,maxSinSqFloor12:String(mx[0]*1000000000000n/mx[1])});
}
run(R0(1,100),R0(1,10000));run(R0(1,1000),R0(1,100000));
console.log(JSON.stringify(stats,null,2));
