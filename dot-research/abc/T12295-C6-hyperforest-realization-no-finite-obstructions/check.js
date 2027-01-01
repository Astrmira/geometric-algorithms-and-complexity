"use strict";
const A=(x,m)=>{if(!x)throw Error(m)},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c;}return a;};
function R(a,b=1n){A(b!==0n,"division nonzero");if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return [a/g,b/g];}
const rat=a=>R(BigInt(a)),neg=a=>[-a[0],a[1]],add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),min=(a,b)=>a[0]*b[1]<=b[0]*a[1]?a:b,
 V=(...a)=>a.map(rat),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,c)=>a.map(x=>mul(x,c)),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),rat(0)),
 cross=(a,b)=>[sub(mul(a[1],b[2]),mul(a[2],b[1])),sub(mul(a[2],b[0]),mul(a[0],b[2])),sub(mul(a[0],b[1]),mul(a[1],b[0]))],norm=a=>dot(a,a),nonzero=a=>a.some(x=>x[0]!==0n),
 key=a=>a.map(x=>x.join("/")).join(",");
function solve(a,b,c,y){let d=dot(a,cross(b,c));A(d[0]!==0n,"independent plane");return scale(plus(plus(scale(cross(b,c),y[0]),scale(cross(c,a),y[1])),scale(cross(a,b),y[2])),div(rat(1),d));}
let stats={banks:[],separatorSigns:0,volumeChecks:0,sphereSigns:0,attachmentChecks:0};
function run(parents){
 let n=1+3*parents.length,childCount=Array(n).fill(0),P=[V(0,0,0)],plans=new Map(),spheres=[];
 for(let i=0;i<parents.length;i++){A(parents[i]<1+3*i,"valid rooted forest order");childCount[parents[i]]++;}
 function plan(i,w0){let a=null;for(let axis of [V(1,0,0),V(0,1,0),V(0,0,1)]){let x=cross(axis,w0);if(nonzero(x)){a=x;break;}}A(a,"tangent");let b=cross(w0,a),W=Array.from({length:childCount[i]+1},(_,j)=>plus(plus(w0,scale(a,rat(j))),scale(b,rat(j*j))));plans.set(i,{w0,a,b,W,next:1});}
 plan(0,V(1,0,0));
 let minEpsN=null,maxBits=0;
 for(let parent of parents){
  let F=plans.get(parent),j=F.next++,w=F.W[j],u=solve(F.w0,F.a,F.b,[R(1n-2n*BigInt(j*j),2n),rat(2*j),rat(-1)]);
  let delta=rat(1);for(let i=0;i<F.W.length;i++){let s=dot(u,F.W[i]),expected=R(1n-2n*BigInt((j-i)*(j-i)),2n);A(s[0]===expected[0]&&s[1]===expected[1],"separator identity");
   for(let a of [F.a,F.b]){let t=dot(a,F.W[i]);if(t[0]&&s[0]*t[0]<0n)delta=min(delta,div(neg(s),mul(rat(2),t)));}stats.separatorSigns++;
  }
  let U=[u,plus(u,scale(F.a,delta)),plus(u,scale(F.b,delta))];
  for(let a of U)for(let i=0;i<F.W.length;i++){A((dot(a,F.W[i])[0]>0n)===(i===j)&&dot(a,F.W[i])[0]!==0n,"strict all cone directions");stats.separatorSigns++;}
  A(dot(U[0],cross(U[1],U[2]))[0]!==0n,"three independent rational directions");let Z=U.map(a=>scale(a,div(mul(rat(2),dot(w,a)),norm(a)))),p=P[parent],eps=rat(1);
  for(let i=0;i<P.length;i++)if(i!==parent){let a=minus(P[i],p),t=dot(w,a);if(t[0]>0n)eps=min(eps,div(norm(a),mul(rat(4),t)));stats.attachmentChecks++;}
  for(let F0 of spheres){let pc=minus(p,F0.C),power=sub(norm(pc),F0.r2);A(power[0]>=0n,"old site not inside prior sphere");
   for(let z of Z){let t=dot(pc,z);if(!power[0])A(t[0]>0n,"strict outward new direction from incident center");else if(t[0]<0n)eps=min(eps,div(power,mul(rat(4),neg(t))));stats.attachmentChecks++;}
  }
  A(eps[0]>0n,"small epsilon exists");if(minEpsN===null)minEpsN=eps;else minEpsN=min(minEpsN,eps);
  let C=plus(p,scale(w,eps)),r2=norm(minus(C,p)),ids=[parent];for(let z of Z){let q=plus(p,scale(z,eps)),i=P.length;P.push(q);ids.push(i);if(childCount[i])plan(i,minus(C,q));}
  spheres.push({C,r2,ids});stats.volumeChecks++;
  let A0=minus(P[ids[1]],p),A1=minus(P[ids[2]],p),A2=minus(P[ids[3]],p);A(dot(A0,cross(A1,A2))[0]!==0n,"actual tetra volume");
 }
 A(new Set(P.map(key)).size===P.length,"all sites distinct");for(let S of spheres)for(let i=0;i<P.length;i++){let pow=sub(norm(minus(P[i],S.C)),S.r2);A(S.ids.includes(i)?pow[0]===0n:pow[0]>0n,"global strict actual sphere");stats.sphereSigns++;}
 for(let p of P)for(let [a,b] of p)maxBits=Math.max(maxBits,abs(a).toString(2).length,b.toString(2).length);
 stats.banks.push({parents,sites:P.length,tetrahedra:spheres.length,maxCoordinateBits:maxBits,minEpsilonDenBits:minEpsN[1].toString(2).length,maxLocalDegree:Math.max(...childCount)});
}
run(Array(12).fill(0));run([0,0,0,1,1,4,7,10,13,16,19]);run([0,1,4,7]);
console.log(JSON.stringify(stats,null,2));
