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

const pow0=(a,n)=>R(a[0]**BigInt(n),a[1]**BigInt(n));
const sq=a=>mul(a,a),ONE=rat(1),TWO=rat(2),EX=V(1,0,0);

const div2=x=>div(x,rat(2));

const uv=[[-905,1248],[1182,-1114],[431,-627],[217,1005],[886,547],[1178,-1978],[-363,-251]],H=[-907,-153,-189,-578,537,500,180].map(x=>R0(x,1000)),U=uv.map(([x,y])=>{let a=R0(x,1000),b=R0(y,1000),q=add(sq(a),sq(b));return scale([mul(TWO,a),mul(TWO,b),sub(ONE,q)],div(ONE,add(ONE,q)));}),T=[[0,1,6],[0,2,3],[0,4,5],[1,2,4],[1,3,5],[2,5,6],[3,4,6]],ts=[R0(2,5),R0(1,20),R0(7,2),R0(-2),R0(-25,4),R0(-2),R0(-4)];
function supports(P,H){return T.map((e,k)=>{let p=P[e[0]],a=minus(P[e[1]],p),b=minus(P[e[2]],p),n=cross(a,b),v=scale(plus(scale(cross(b,n),div2(sub(H[e[1]],H[e[0]]))),scale(cross(n,a),div2(sub(H[e[2]],H[e[0]])))),div(ONE,norm(n))),C=plus(v,scale(n,ts[k])),height=sub(H[e[0]],mul(TWO,dot(C,p)));return {C,height};});}
const S=supports(U,H);let base=0;
for(let j=0;j<7;j++)for(let i=0;i<7;i++){A(sign(sub(sub(H[i],mul(TWO,dot(S[j].C,U[i]))),S[j].height))===(T[j].includes(i)?0:1),"strict weighted triangle");base++;}
U.forEach(u=>A(sign(sub(norm(u),ONE))===0,"unit base"));
let stats={baseSupportSigns:base,banks:[]};
function run(ep){
 let P=U.map((u,i)=>scale(u,add(ONE,mul(div2(ep),H[i])))),J=H.map(h=>add(h,mul(R0(1,4),mul(ep,sq(h))))),S=supports(P,J),B=S.map((s,j)=>{let C=scale(s.C,ep);return {C,r2:norm(minus(C,P[T[j][0]]))};});
 for(let i=0;i<7;i++)for(let j=0;j<7;j++)A(sign(power(P[i],B[j]))===(T[j].includes(i)?0:1),"radial actual strict");
 let m=rat(0),angles=0,rootDets=0;
 for(let i=0;i<7;i++){let c=B.map((b,j)=>T[j].includes(i)?minus(b.C,P[i]):null).filter(Boolean);A(c.length===3&&sign(dot(c[0],cross(c[1],c[2])))!==0,"root rank");rootDets++;for(let j=0;j<3;j++)for(let k=j+1;k<3;k++){let a=div(norm(cross(c[j],c[k])),mul(norm(c[j]),norm(c[k])));A(sign(dot(c[j],c[k]))>0&&sign(sub(a,mul(rat(1000),sq(ep))))<0,"angle O(eps)");if(sign(sub(a,m))>0)m=a;angles++;}}
 let sites=P.slice(),priv=[];
 for(let j=0;j<7;j++){
  let p=P[T[j][0]],r=minus(B[j].C,p),o=B.map((b,i)=>i!==j&&T[i].includes(T[j][0])?minus(b.C,p):null).filter(Boolean),h=solve(r,o[0],o[1],V(0,-1,-1)),q;
  for(let k=1;k<50;k++){let ep2=R(1n,10n**BigInt(k)),u=plus(h,scale(r,ep2));q=plus(p,scale(u,div(mul(TWO,dot(r,u)),norm(u))));
   if(B.every((b,i)=>sign(power(q,b))===(i===j?0:1))&&sign(dot(minus(P[T[j][1]],p),cross(minus(P[T[j][2]],p),minus(q,p))))!==0){priv.push(k);break;}A(k<49,"private eps");
  }sites.push(q);
 }
 let all=0;
 for(let j=0;j<7;j++){let Q=T[j].map(i=>P[i]).concat([sites[7+j]]),p=Q[0],C=gaussian(Q.slice(1).map(x=>scale(minus(x,p),TWO)),Q.slice(1).map(x=>sub(norm(x),norm(p))));A(key(C)===key(B[j].C),"actual circumsphere recomputation");let b={C,r2:norm(minus(C,p))};for(let i=0;i<14;i++){A(sign(power(sites[i],b))===(T[j].includes(i)||i===7+j?0:1),"final sign");all++;}}
 stats.banks.push({ep:ep.map(String),siteCount:14,owners:7,rootDets,angles,allSphereSigns:all,volumeChecks:7,privateEPSPowers:priv,maxSinSqScaled1e12:String(m[0]*10n**12n/m[1])});
}
run(R0(1,1000));run(R0(1,10000));console.log(JSON.stringify(stats,null,2));
