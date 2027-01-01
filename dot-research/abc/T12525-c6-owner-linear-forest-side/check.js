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
let stats={banks:[],sphereSigns:0,acuteChecks:0,volumeChecks:0};
function sphere(P){let p=P[0],M=P.slice(1).map(q=>scale(minus(q,p),rat(2))),Y=P.slice(1).map(q=>sub(norm(q),norm(p))),C=gaussian(M,Y);return {C,r2:norm(minus(C,p))};}
function run(r,b,edges,redEdges,eps,gap){
 let rho=R(1n,20n),kappa=add(sub(rat(1),rho),eps),A0=Array.from({length:r},(_,i)=>[mul(gap,rat(i+1)),rat(0),rat(0)]),V0=Array.from({length:b},(_,j)=>{let t=R(BigInt(j),5n),den=add(rat(1),mul(t,t));return [rat(0),div(mul(rat(2),t),den),div(sub(rat(1),mul(t,t)),den)];}),W0=V0.map(v=>[rat(0),neg(v[2]),v[1]]),D0=V0.map(v=>scale(v,kappa));
 let labels=edges.map(([i,j])=>[i,r+j]).concat(redEdges);for(let i=0;i<r+b;i++){let n=labels.filter(a=>a.includes(i)).length;A(n<=4,"owner degree");while(n++<4)labels.push([i]);}
 let trials=0,P,S;
 for(;;){
  trials++;P=labels.map(a=>{
   if(a.length===2&&a[1]<r){let i=a[0],j=a[1];A(j===i+1,"consecutive red centers");let x=mul(R(1n,2n),add(A0[i][0],A0[j][0])),y=R(BigInt(rand(201)-100),1000n),z=neg(sqrt(sub(sub(rat(1),mul(sub(x,A0[i][0]),sub(x,A0[i][0]))),mul(y,y))));return [x,y,z];}
   if(a.length===2){let i=a[0],j=a[1]-r,x=add(A0[i][0],mul(gap,R(BigInt(rand(41)-20),100n))),ra2=sub(rat(1),mul(sub(x,A0[i][0]),sub(x,A0[i][0]))),rb2=sub(mul(rho,rho),mul(x,x)),s=div(add(sub(ra2,rb2),mul(kappa,kappa)),mul(rat(2),kappa)),t2=sub(ra2,mul(s,s));A(sign(t2)>0,"transverse circle patch");
    let f=rand(2)?sqrt(t2):neg(sqrt(t2)),p=plus(scale(V0[j],s),scale(W0[j],f));p[0]=x;return p;
   }
   let owner=a[0];
   if(owner<r){let x=add(A0[owner][0],mul(gap,R(BigInt(rand(41)-20),100n))),y=R(BigInt(rand(201)-100),1000n),z=neg(sqrt(sub(sub(rat(1),mul(sub(x,A0[owner][0]),sub(x,A0[owner][0]))),mul(y,y))));return [x,y,z];}
   let j=owner-r,s=mul(eps,R(BigInt(rand(201)-100),10n)),t=mul(eps,R(BigInt(rand(201)-100),10n)),q=add(mul(s,s),mul(t,t)),u=scale(plus(plus(scale(V0[j],sub(rat(1),q)),scale(V(1,0,0),mul(rat(2),s))),scale(W0[j],mul(rat(2),t))),div(rat(1),add(rat(1),q)));return plus(D0[j],scale(u,rho));
  });
  try {S=Array.from({length:r+b},(_,i)=>{let Q=labels.map((o,k)=>o.includes(i)?P[k]:null).filter(Boolean),s=sphere(Q);A(sign(s.r2)>0,"radius positive");return s;});}catch(e){if(trials>80)throw e;continue;}
  let ok=true,maxTan=rat(0);for(let i=0;i<P.length;i++)for(let j=0;j<S.length;j++)if(sign(power(P[i],S[j]))!==(labels[i].includes(j)?0:1))ok=false;
  if(!ok){A(trials<80,"strict sample success");continue;}
  for(let i=0;i<labels.length;i++)if(labels[i].length===2){let [a,b]=labels[i],u=minus(S[a].C,P[i]),v=minus(S[b].C,P[i]);A(sign(dot(u,v))>0,"acute center directions");let sin2=div(norm(cross(u,v)),mul(norm(u),norm(v)));if(sign(sub(sin2,maxTan))>0)maxTan=sin2;A(sign(sub(sin2,mul(rat(100),eps)))<0,"uniform acute control");stats.acuteChecks++;}
  stats.banks.push({r,b,edges:edges.length+redEdges.length,cross:edges.length,redEdges,sites:P.length,owners:r+b,epsilon:eps.map(String),maxSinSqFloor12:String(maxTan[0]*1000000000000n/maxTan[1]),trials});
  break;
 }
 stats.sphereSigns+=P.length*S.length;stats.volumeChecks+=S.length;
}

let K=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)K.push([i,j]);run(3,3,K,[[0,1]],R(1n,1000n),R(1n,1000n));run(3,3,K,[[0,1]],R(1n,100000n),R(1n,10000n));
let J=[];for(let i=0;i<3;i++)for(let j=0;j<2;j++)J.push([i,j]);run(3,2,J,[[0,1],[1,2]],R(1n,1000n),R(1n,1000n));
console.log(JSON.stringify(stats,null,2));