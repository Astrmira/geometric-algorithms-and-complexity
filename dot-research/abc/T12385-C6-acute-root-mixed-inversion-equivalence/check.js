"use strict";
const A=(x,m)=>{if(!x)throw Error(m)},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c;}return a;};
function R(a,b=1n){A(b!==0n,"division nonzero");if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return [a/g,b/g];}
const rat=a=>R(BigInt(a)),neg=a=>[-a[0],a[1]],add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),min=(a,b)=>a[0]*b[1]<=b[0]*a[1]?a:b,
 V=(...a)=>a.map(rat),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,c)=>a.map(x=>mul(x,c)),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),rat(0)),
 cross=(a,b)=>[sub(mul(a[1],b[2]),mul(a[2],b[1])),sub(mul(a[2],b[0]),mul(a[0],b[2])),sub(mul(a[0],b[1]),mul(a[1],b[0]))],norm=a=>dot(a,a),nonzero=a=>a.some(x=>x[0]!==0n),
 key=a=>a.map(x=>x.join("/")).join(",");
function solve(a,b,c,y){let d=dot(a,cross(b,c));A(d[0]!==0n,"independent plane");return scale(plus(plus(scale(cross(b,c),y[0]),scale(cross(c,a),y[1])),scale(cross(a,b),y[2])),div(rat(1),d));}

const sign=a=>a[0]>0n?1:a[0]<0n?-1:0,power=(p,S)=>sub(norm(minus(p,S.C)),S.r2),reflect=(v,r)=>minus(v,scale(r,div(mul(rat(2),dot(v,r)),norm(r))));
function tangent(w){for(let e of [V(1,0,0),V(0,1,0),V(0,0,1)]){let a=cross(e,w);if(nonzero(a))return a;}throw Error("tangent");}
let stats={banks:[],sourceSigns:0,inversionSigns:0,reflectionChecks:0,volumes:0,globalSphereSigns:0,mixedRootPlanes:0,mixedNonrootSpheres:0,mixedSigns:0,mixedOriginChecks:0,mixedRoundtrip:0,attachments:[]};
function plan(prior,h){
 let L=V(1,0,0);if(prior.length===1)L=prior[0];else if(prior.length===2){let [a,b]=prior,d=dot(a,b);if(sign(d)>=0)L=plus(a,b);else{let lo=div(neg(d),norm(b)),hi=div(norm(a),neg(d));A(sign(sub(hi,lo))>0,"nonantiparallel prior centers");L=plus(a,scale(b,mul(R(1n,2n),add(lo,hi))));}}
 else A(prior.length===0,"plan at creation only");
 A(prior.every(w=>sign(dot(L,w))>0),"common hemisphere");
// Replace a possibly huge rational hemisphere vector by an exact tested
// dyadic approximation, keeping geometry identical at the level of signs.
if(prior.length){let max=L.reduce((a,b)=>min(a,neg(R(abs(b[0]),b[1]))),rat(0));max=neg(max);let normalized=scale(L,div(rat(1),max));
 for(let q=0;q<128;q++){let B=1n<<BigInt(q),T=normalized.map(v=>R(v[0]*B/v[1]));if(nonzero(T)&&prior.every(w=>sign(dot(T,w))>0)){L=T;break;}}
}
 let c=scale(L,div(rat(1),norm(L))),a=tangent(L),b=cross(L,a),K=1n, W,U;
 for(;;){W=Array.from({length:h},(_,i)=>{let j=BigInt(i+1);return plus(plus(c,scale(a,rat(j))),scale(b,R(j*j-K)));});
  U=Array.from({length:h},(_,i)=>{let j=BigInt(i+1);return solve(c,a,b,[R(1n-2n*j*j-2n*K,2n),rat(2n*j),rat(-1)]);});
  if(U.every(u=>prior.every(w=>sign(dot(u,w))<0)))break;K*=2n;
 }
 for(let i=0;i<h;i++)for(let j=0;j<h;j++)A(sign(dot(U[i],W[j]))===(i===j?1:-1),"plan fan signs");
 return {L,W,U,next:0};
}
function buildSource(n,c0,r,F,j){
 let a=tangent(c0),P,S,eta=R(1n,16n),shrinks=0;
 for(;;){
  P=[V(0,0,0)];for(let i=0;i<n-1;i++){let t=mul(eta,rat(2*i-(n-2))),u=plus(c0,scale(a,t));P.push(scale(u,div(mul(rat(2),norm(c0)),norm(u))));}
  S=P.map((p,i)=>{let q=P[(i+1)%n],C=scale(plus(p,q),R(1n,2n));return {C,r2:norm(minus(C,p)),ids:[i,(i+1)%n]};});
  let ok=[S[0],S[n-1]].every(s=>sign(dot(s.C,r))<0&&sign(dot(F.L,reflect(s.C,r)))>0&&F.U.every((u,i)=>sign(dot(u,reflect(s.C,r)))===(i===j?1:-1)));
  if(ok&&S.every(s=>P.every((p,i)=>s.ids.includes(i)?sign(power(p,s))===0:sign(power(p,s))>0)))break;
  eta=mul(eta,R(1n,2n));shrinks++;A(shrinks<10000,"acute source converge");
 }
 for(let i=0;i<n;i++)for(let k=0;k<n;k++){A(S[i].ids.includes(k)?sign(power(P[k],S[i]))===0:sign(power(P[k],S[i]))>0,"base cycle diameter strict");stats.sourceSigns++;}
 // Two fresh contacts per edge near its first cycle endpoint, strictly
 // outside every other sphere. Tangent directions yield independent tetra.
 for(let i=0;i<n;i++){
  let p=P[i],w=minus(S[i].C,p),d=minus(S[(i+n-1)%n].C,p),t=minus(scale(w,dot(w,d)),scale(d,norm(w)));
  A(nonzero(t)&&sign(dot(t,d))<0&&sign(dot(t,w))===0,"tangent outside neighboring sphere");
  let z=cross(w,t),gamma=rat(1),t2;
  for(;;){t2=plus(t,scale(z,gamma));if(sign(dot(t2,d))<0)break;gamma=mul(gamma,R(1n,2n));}
  for(let dir of [t,t2]){
   let delta=rat(1),q;for(;;){let u=plus(dir,scale(w,delta));q=plus(p,scale(u,div(mul(rat(2),dot(w,u)),norm(u))));if(S.every((s,k)=>k===i?sign(power(q,s))===0:sign(power(q,s))>0))break;delta=mul(delta,R(1n,2n));}
   S[i].ids.push(P.length);P.push(q);
  }
  let e=S[i].ids,base=P[e[0]],D=e.slice(1).map(v=>minus(P[v],base));A(sign(dot(D[0],cross(D[1],D[2])))!==0,"source tetra nondegenerate");stats.volumes++;
 }
 for(let s of S)for(let i=0;i<P.length;i++){A(sign(power(P[i],s))===(s.ids.includes(i)?0:1),"source strict cycle signs");stats.sourceSigns++;}
 return {P,S,shrinks};
}
function invert(B,r,F,j,prior){
 let eps=R(1n,16n),out=null,shrinks=0;
 for(;;){
  let o=scale(r,eps);if(B.S.every(s=>sign(power(o,s))>0)){
   let I=x=>{let u=minus(x,o);return scale(u,div(rat(1),norm(u)));},P=B.P.map(I),p0=P[0];
   if(P.slice(1).every(p=>prior.every(w=>sign(dot(minus(p,p0),w))<0))){
    let S=B.S.map(s=>{let a=power(o,s);return {C:scale(minus(s.C,o),div(rat(1),a)),r2:div(s.r2,mul(a,a)),ids:s.ids.slice(),a};});
    for(let i=0;i<S.length;i++){
     for(let k=0;k<P.length;k++){let expect=div(power(B.P[k],B.S[i]),mul(S[i].a,norm(minus(B.P[k],o)))),got=power(P[k],S[i]);A(sign(sub(got,expect))===0,"inversion exact power identity");stats.inversionSigns++;}
     for(let k of S[i].ids){let left=scale(minus(S[i].C,P[k]),S[i].a),right=reflect(minus(B.S[i].C,B.P[k]),minus(B.P[k],o));A(left.every((v,l)=>sign(sub(v,right[l]))===0),"exact reflection of incident center");stats.reflectionChecks++;}
     let e=S[i].ids,D=e.slice(1).map(v=>minus(P[v],P[e[0]]));A(sign(dot(D[0],cross(D[1],D[2])))!==0,"inverted tetra nondegenerate");stats.volumes++;
    }
    A(S.filter(s=>s.ids.includes(0)).every(s=>{let c=minus(s.C,p0);return sign(dot(F.L,c))>0&&F.U.every((u,i)=>sign(dot(u,c))===(i===j?1:-1));}),"planned inverted center directions");
    out={P,S,shrinks};break;
   }
  }
  eps=mul(eps,R(1n,2n));shrinks++;A(shrinks<10000,"inversion convergence");
 }
 return out;
}
function run(attachments){
 let total=1+attachments.reduce((s,[p,l])=>s+3*l-1,0),count=Array(total).fill(0),P=[V(0,0,0)],S=[],plans=new Map();for(let [p,l] of attachments)count[p]++;
 for(let [p,l] of attachments){
  A(p<P.length,"existing root");let prior=S.filter(s=>s.ids.includes(p)).map(s=>minus(s.C,P[p]));if(!plans.has(p))plans.set(p,plan(prior,count[p]));let F=plans.get(p),j=F.next++,r=F.U[j],c0=reflect(F.W[j],r);
  let B=buildSource(l,c0,r,F,j),I=invert(B,r,F,j,prior),
   rho=rat(1),sh=0,root=I.P[0],W,T,ids=I.P.map((_,i)=>i===0?p:P.length+i-1);
  for(;;){
   W=I.P.slice(1).map(x=>plus(P[p],scale(minus(x,root),rho)));
   T=I.S.map(s=>({C:plus(P[p],scale(minus(s.C,root),rho)),r2:mul(s.r2,mul(rho,rho)),ids:s.ids.map(v=>ids[v])}));
   if(W.every(q=>S.every(s=>sign(power(q,s))>0))&&T.every(s=>P.every((q,i)=>sign(power(q,s))===(s.ids.includes(i)?0:1))))break;
   rho=mul(rho,R(1n,2n));sh++;A(sh<10000,"shrink attachment");
  }
  let oldP=P.length;P.push(...W);S.push(...T);
  A(new Set(P.map(key)).size===P.length,"gadget sites distinct");
  stats.attachments.push({parent:p,cycle:l,priorIncident:prior.length,newSites:P.length-oldP,acuteShrinks:B.shrinks,invertShrinks:I.shrinks,scaleShrinks:sh});
 }
 for(let s of S)for(let i=0;i<P.length;i++){A(sign(power(P[i],s))===(s.ids.includes(i)?0:1),"final strict sphere all sites");stats.globalSphereSigns++;}
 // Exact mixed reformulation at both a high-degree root and another site.
 for(let rootId of [0,1]){
  let root=P[rootId],Y=P.map((x,i)=>{if(i===rootId)return null;let z=minus(x,root);return scale(z,div(rat(1),norm(z)));});
  for(let i=0;i<P.length;i++)if(i!==rootId){let z=scale(Y[i],div(rat(1),norm(Y[i])));A(z.every((v,k)=>sign(sub(v,minus(P[i],root)[k]))===0),"inversion involution");stats.mixedRoundtrip++;}
  for(let s of S){if(s.ids.includes(rootId)){
   let c=minus(s.C,root),ids=s.ids.filter(i=>i!==rootId);A(sign(dot(Y[ids[0]],cross(Y[ids[1]],Y[ids[2]])))!==0,"root exposed triangle linear independent");
   for(let i=0;i<P.length;i++)if(i!==rootId){let pow=sub(rat(1),mul(rat(2),dot(c,Y[i])));A(sign(pow)===(ids.includes(i)?0:1),"root plane strict");stats.mixedSigns++;}
   stats.mixedRootPlanes++;
  }else{
   let A0=power(root,s);A(sign(A0)>0,"original root excluded");let T={C:scale(minus(s.C,root),div(rat(1),A0)),r2:div(s.r2,mul(A0,A0))};A(sign(sub(power(V(0,0,0),T),div(rat(1),A0)))===0&&sign(power(V(0,0,0),T))>0,"mixed origin outside");
   for(let i=0;i<P.length;i++)if(i!==rootId){let pow=power(Y[i],T);A(sign(pow)===(s.ids.includes(i)?0:1),"mixed nonroot sphere strict");stats.mixedSigns++;}
   stats.mixedOriginChecks++;stats.mixedNonrootSpheres++;
  }}
 }
 let maxBits=0;for(let p of P)for(let [a,b] of p)maxBits=Math.max(maxBits,abs(a).toString(2).length,b.toString(2).length);
 stats.banks.push({attachments,sites:P.length,tetrahedra:S.length,maxBits,maxIncident:Math.max(...P.map((_,i)=>S.filter(s=>s.ids.includes(i)).length))});
}
run([[0,3],[0,4],[0,3]]);
run([[0,3],[1,3],[0,4]]);
console.log(JSON.stringify(stats,null,2));
