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

let stats={banks:[],sphereSigns:0,angleChecks:0,volumeChecks:0,inversionPowerChecks:0,gluingSeparationChecks:0};
function addSample(P,labels,C,R,i,j,n){
 let p=C[i],q=C[j],d=minus(q,p),M=scale(plus(p,q),R0(1,2)),dir=plus(n,scale(cross(d,n),R0(rand(201)-100,1000)));
 A(!dot(dir,d)[0],"bisector direction");let tau=sqrt(div(sub(mul(R,R),div(norm(d),rat(4))),norm(dir))),x=plus(M,scale(dir,tau));P.push(x);labels.push([i,j]);
}
function R0(a,b=1){return R(BigInt(a),BigInt(b));}
function privateSample(P,labels,C,R,i,n){let dir=plus(n,V(rand(11)-5,rand(11)-5,rand(11)-5).map(x=>mul(x,R0(1,50)))),tau=sqrt(div(mul(R,R),norm(dir)));P.push(plus(C[i],scale(dir,tau)));labels.push([i]);}
function actual(P,labels,count,bound){
 let S=[];for(let i=0;i<count;i++){let Q=labels.map((a,j)=>a.includes(i)?P[j]:null).filter(Boolean);A(Q.length===4,"four contacts");let p=Q[0],M=Q.slice(1).map(q=>scale(minus(q,p),rat(2))),rhs=Q.slice(1).map(q=>sub(norm(q),norm(p))),c=gaussian(M,rhs);S.push({C:c,r2:norm(minus(c,p))});}
 for(let i=0;i<P.length;i++)for(let j=0;j<S.length;j++)if(sign(power(P[i],S[j]))!==(labels[i].includes(j)?0:1))return null;
 let mx=rat(0);for(let i=0;i<P.length;i++)if(labels[i].length===2){let [u,v]=labels[i],a=minus(S[u].C,P[i]),b=minus(S[v].C,P[i]);A(sign(dot(a,b))>0,"acute");let z=div(norm(cross(a,b)),mul(norm(a),norm(b)));if(sign(sub(z,bound))>0)return null;if(sign(sub(z,mx))>0)mx=z;}
 stats.sphereSigns+=P.length*S.length;stats.volumeChecks+=S.length;stats.angleChecks+=labels.filter(x=>x.length===2).length;return {sites:P.length,owners:count,maxSinSqFloor12:String(mx[0]*1000000000000n/mx[1])};
}
// K4: explicit convex tetra center stock and exposing normals.
for(let trial=1;;trial++){let C=[V(0,0,0),V(1,0,0),V(0,1,0),V(0,0,1)],Rr=rat(100),P=[],labels=[];
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){let n=i===0?V(...[1,2,3].map(a=>a===j?0:-1)):V(...[1,2,3].map(a=>a===i||a===j?1:-1));addSample(P,labels,C,Rr,i,j,n);}
 for(let i=0;i<4;i++){let n=i===0?V(-1,-1,-1):V(...[1,2,3].map(a=>a===i?1:0));privateSample(P,labels,C,Rr,i,n);}
 let out=actual(P,labels,4,R0(1,1000));if(out){stats.banks.push({type:"K4 planar",trial,...out});break;}A(trial<100,"K4 sample");
}
// Two K3 owner blocks sharing the entire root owner sphere.
function tri(){let C=[V(0,0,0),[R0(1,100),rat(0),rat(0)],[rat(0),R0(1,100),rat(0)]],Rr=rat(1),P=[],labels=[];
 for(let [i,j,n] of [[0,1,V(0,-1,0)],[0,2,V(-1,0,0)],[1,2,V(1,1,0)]])addSample(P,labels,C,Rr,i,j,n);
 for(let i of [1,2])for(let j=0;j<2;j++)privateSample(P,labels,C,Rr,i,i===1?V(1,0,0):V(0,1,0));return {P,labels,B:C.map(c=>({C:c,r2:rat(1),r:rat(1)}))};
}
for(let trial=1;;trial++){
 let old=tri(),incoming=tri(),q=[R0(-3,5),R0(-4,5),rat(0)],eps=R0(1,100000),o=scale(q,add(rat(1),eps)),a=sub(norm(o),rat(1));A(sign(a)>0,"orthogonal sphere radius squared");
 let B=incoming.B.map(S=>{let A0=power(o,S);A(sign(A0)>0,"pole outside source balls");let r=div(a,A0),C=plus(o,scale(minus(S.C,o),r));return {C,r,r2:mul(r,r),A0};});
 A(!nonzero(B[0].C)&&sign(sub(B[0].r2,rat(1)))===0,"root unit sphere exactly fixed");
 for(let i=1;i<3;i++)for(let j=1;j<3;j++){let dist=norm(minus(B[i].C,old.B[j].C)),rad=add(B[i].r,old.B[j].r);A(sign(sub(dist,mul(rad,rad)))>0,"new balls separated from existing nonroot balls");stats.gluingSeparationChecks++;}
 let reserve=V(-1,0,0);for(let s of [...old.B.slice(1),...B.slice(1)])A(sign(power(reserve,s))>0,"reserved root-private point");
 let Z=incoming.P.map(x=>{let u=minus(x,o);return plus(o,scale(u,div(a,norm(u))));});
 for(let i=0;i<Z.length;i++)for(let j=0;j<B.length;j++){let ex=div(mul(mul(a,a),power(incoming.P[i],incoming.B[j])),mul(B[j].A0,norm(minus(incoming.P[i],o))));A(sign(sub(power(Z[i],B[j]),ex))===0,"exact orthogonal inversion power");stats.inversionPowerChecks++;}
 let P=old.P.concat(Z),labels=old.labels.concat(incoming.labels.map(a=>a.map(i=>i===0?0:i+2))),out=actual(P,labels,5,R0(1,1000));if(out){stats.banks.push({type:"two K3 owner blocks glued",trial,...out});break;}A(trial<100,"glued sample");
}
console.log(JSON.stringify(stats,null,2));
