"use strict";
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c}return a;}
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw "zero divisor";if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]};
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>Q(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>mul(a,Q(b[1],b[0])),abs=a=>a[0]<0n?neg(a):a,cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],num=a=>Number(a[0])/Number(a[1]),fmt=a=>a[0]+"/"+a[1],zero=Q(0),one=Q(1);
const sum=a=>a.reduce(add,Q(0)),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),vsub=(a,b)=>a.map((v,i)=>sub(v,b[i])),lsq=a=>dot(a,a),l1=a=>sum(a.map(abs));

const sq=x=>mul(x,x),lt=(a,b)=>cmp(a,b)<0n,le=(a,b)=>cmp(a,b)<=0n,max=(a,b)=>cmp(a,b)>0n?a:b,min=(a,b)=>lt(a,b)?a:b,pow2=n=>n>=0?Q(2n**BigInt(n)):Q(1,2n**BigInt(-n));
function assert(ok,m){if(!ok)throw Error(m)}
function power(x,n){let a=one;for(let i=0;i<n;i++)a=mul(a,x);return a}
function ev(p,z){let a=zero;for(let i=p.length-1;i>=0;i--)a=add(mul(a,z),p[i]);return a}
function choose(n,k){let a=1n;for(let j=1;j<=k;j++)a=a*BigInt(n-j+1)/BigInt(j);return a}
function bernstein(p,z0,z1){let d=p.length-1,L=sub(z1,z0),a=Array.from({length:d+1},(_,j)=>sum(p.slice(j).map((v,k)=>mul(v,mul(Q(choose(k+j,j)),mul(power(z0,k),power(L,j)))))));
 return Array.from({length:d+1},(_,i)=>sum(a.slice(0,i+1).map((v,j)=>mul(v,Q(choose(i,j),choose(d,j))))));
}
const eta=pow2(-10),checks={bernstein:0,derivative:0,lagrange:0,pairedHeight:0,nonzeroHeight:0,sign:0};
function stock(name,p,roots,scale,shift,offsetBase,jmax,wexp,noiseOn,key){
 let d=p.length-1,X=[],weights=[],pvalues=[],errors=[],branch=[];
 for(let root of roots)for(let j=0;j<=jmax;j++)for(let sign of [-1,1])for(let k=0;k<3;k++){
  let zm=add(root,add(mul(Q(sign),pow2(offsetBase+j)),mul(Q(k),pow2(-85)))),u=add(shift,mul(scale,zm)),T=Q((X.length*13)%41-20,5),T2=sq(T),U=div(sub(u,dot(key.slice(0,3),[one,T,T2])),key[3]),pv=ev(p,zm),err=noiseOn?mul(Q((X.length%3)-1),div(eta,Q(16))):zero,base=[T,T2,U],aff=[Q(2,3),Q(-1,2),Q(3,5),Q(-2,7)],lin=dot(aff,[one,...base]),W=add(lin,add(pv,err));
  X.push({u,zm,T,T2,U,pv,err,lin,W,base});weights.push(pow2(-wexp*j));pvalues.push(abs(pv));errors.push(abs(add(pv,err)));branch.push(fmt(root)+':'+sign);
 }
 let W=sum(weights),P=weights.map(w=>div(w,W)),meanP=sum(pvalues.map((v,i)=>mul(v,P[i]))),meanW=sum(errors.map((v,i)=>mul(v,P[i])));assert(le(meanP,mul(Q(5),eta)),'first moment budget');
 let query=[];for(let q=0;q<20000&&query.length<40;q++){
  let bu=[Q(q*17%67-33,8),Q(q*7%15-7,3),Q(q*11%17-8,5),Q(q*13%19-9,9),Q(q*19%11-5,5)];
  // Use transformed coefficients on base plus residual, absorbing the fixed affine part into actual original coefficients.
  let a=[sub(bu[0],mul(bu[4],Q(2,3))),add(bu[1],mul(bu[4],Q(1,2))),sub(bu[2],mul(bu[4],Q(3,5))),add(bu[3],mul(bu[4],Q(2,7))),bu[4]],scores=X.map(x=>dot(a,[one,...x.base,x.W]));
  if(scores.some(x=>lt(abs(x),eta))||!scores.some(x=>x[0]<0n)||!scores.some(x=>x[0]>0n))continue;
  assert(le(abs(a[4]),one),'height coefficient');query.push({a,scores});
 }
 assert(query.length===40,'query bank');
 let groups=new Map();for(let i=0;i<X.length;i++){let j=0;while(lt(mul(eta,pow2(j)),abs(X[i].pv)))j++;let k=branch[i]+':'+j;if(!groups.has(k))groups.set(k,{layer:j,ids:[]});groups.get(k).ids.push(i)}
 let output=[],lagrangeCount=0;
 for(let {layer:j,ids} of groups.values()){
  let lam=mul(eta,pow2(j)),umin=ids.map(i=>X[i].u).reduce(min),umax=ids.map(i=>X[i].u).reduce(max),L=sub(umax,umin);
  if(!L[0])continue;
  let z0=div(sub(umin,shift),scale),z1=div(sub(umax,shift),scale),bs=bernstein(p,z0,z1),B=bs.map(abs).reduce(max);
  assert(le(B,mul(Q(8),lam)),'bounded polynomial on interval');checks.bernstein+=bs.length;
  let Md=Q(BigInt(d+1)*BigInt(d)**BigInt(d+1)),D=div(mul(Md,B),L),width=D[0]?div(eta,mul(Q(16),D)):L;
  let nodes=Array.from({length:d+1},(_,k)=>add(umin,mul(L,Q(k,d)))),vals=nodes.map(u=>ev(p,div(sub(u,shift),scale)));
  for(let i of ids){
   let val=zero;for(let k=0;k<=d;k++){let prod=one;for(let l=0;l<=d;l++)if(k!==l)prod=mul(prod,div(sub(X[i].u,nodes[l]),sub(nodes[k],nodes[l])));val=add(val,mul(vals[k],prod))}
   assert(cmp(val,X[i].pv)===0n,'exact equally spaced Lagrange interpolation');checks.lagrange++;
   let dp=p.slice(1).map((v,l)=>mul(Q(l+1),v)),grad=div(ev(dp,X[i].zm),scale);assert(le(abs(grad),D),'derivative bound');checks.derivative++;
  }
  let bins=new Map();for(let i of ids){let ratio=div(sub(X[i].u,umin),width),b=String(ratio[0]/ratio[1]);if(!bins.has(b))bins.set(b,[]);bins.get(b).push(i)}
  let Bins=[...bins.values()],maxBin=Math.max(...Bins.map(b=>b.length)),pairCount=0,nonzero=0;
  for(let a=0;a<Bins.length;a++)for(let b=a;b<Bins.length;b++){pairCount++;let i0=Bins[a][0],i1=Bins[b][0],u0=X[i0].u,u1=X[i1].u,v0=X[i0].pv,v1=X[i1].pv,slope=a===b?zero:div(sub(v1,v0),sub(u1,u0)),inter=sub(v0,mul(slope,u0));assert(le(abs(slope),D),'secant derivative bound');
   for(let i of new Set([...Bins[a],...Bins[b]])){let ph=add(inter,mul(slope,X[i].u)),er=abs(sub(ph,X[i].pv));assert(le(er,div(eta,Q(4))),'height error');checks.pairedHeight++;if(er[0]){checks.nonzeroHeight++;nonzero++}
    let What=add(X[i].lin,ph);assert(le(abs(sub(What,X[i].W)),div(eta,Q(2))),'pointwise noise allowance');
    for(let {a,scores} of query){let score=dot(a,[one,...X[i].base,What]);assert(score[0]!==0n&&(score[0]>0n)===(scores[i][0]>0n),'true sign after height projection');checks.sign++}
   }
  }
  output.push({j,sites:ids.length,bins:Bins.length,maxBin,pairs:pairCount,nonzeroHeight:nonzero})
 }
 return {name,degree:d,sites:X.length,queries:query.length,scale:fmt(scale),shift:fmt(shift),key:key.map(fmt),mean_abs_p_over_eta:num(div(meanP,eta)),mean_abs_offset_over_eta:num(div(meanW,eta)),noiseOn,groups:output}
}
let result={stocks:[
 stock('quartic very narrow key',[Q(4),zero,Q(-5),zero,one],[Q(-2),Q(-1),Q(1),Q(2)],pow2(-18),Q(7),-16,8,3,false,[Q(1),Q(3,2),Q(-2,5),one]),
 stock('sixth-power very wide key',[zero,zero,zero,zero,zero,zero,one],[zero],pow2(22),Q(-3),-4,6,8,false,[Q(-5),Q(2),Q(1,3),Q(7,4)]),
 stock('quadratic with bounded noise',[Q(-1),zero,one],[Q(-1),Q(1)],Q(3,2),Q(11),-13,8,3,true,[zero,Q(-2),Q(5,9),Q(2,3)])
],checks};if(typeof console!=='undefined')console.log(JSON.stringify(result,null,2));result;
