"use strict";
let seed=918271;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
const abs=x=>x<0n?-x:x, sign=x=>x<0n?"-":x>0n?"+":"0";
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
function det(A){if(!A.length)return 1n;let s=0n;for(let j=0;j<A.length;j++)s+=(j%2?-1n:1n)*A[0][j]*det(A.slice(1).map(r=>r.filter((_,i)=>i!==j)));return s;}
let out={offsetBanks:0,typeCells:0,feasibleBases:0,pairedTypeBanks:0,supportAdditivityChecks:0,lowerDimensionalTypePairs:0,simplexGridPoints:0,barycentricBoxCornerChecks:0,zonotopeBanks:0,fiberMoves:0,compressedFreeCounts:0,signomialTests:0,ballTests:0,robustPositiveHits:0,safeCodes:0,zeroCoordinateTests:0};
const A=[[-1,0,0],[0,-1,0],[0,0,-1],[1,0,0],[0,1,0],[0,0,1],[1,1,1],[1,1,0],[0,1,1]].map(r=>r.map(BigInt));
const bases=[];
for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)for(let k=j+1;k<A.length;k++){
 let B=[i,j,k],U=B.map(i=>A[i]),D=det(U);if(D)bases.push({B,U,D});
}
function data(b){
 let key="",vertices=[];
 for(const {B,U,D}of bases){
  const rhs=B.map(i=>b[i]),sgn=D<0n?-1n:1n,den=abs(D),num=Array.from({length:3},(_,j)=>sgn*det(U.map((row,i)=>row.map((v,h)=>h===j?rhs[i]:v))));
  let feasible=true;for(let j=0;j<A.length;j++){let s=b[j]*den-dot(A[j],num);key+=sign(s);if(s<0n)feasible=false;}
  if(feasible)vertices.push({num,den});
 }
 return {key,vertices,b};
}
function support(V,u){
 let p=V[0],a=dot(p.num,u),d=p.den;
 for(let q of V){const a1=dot(q.num,u);if(a1*d>a*q.den){a=a1;d=q.den;}}
 return [a,d];
}
let cells=new Map();
for(let j=0;j<1600;j++){
 let b=[0n,0n,0n,...Array.from({length:6},()=>BigInt(rnd(10)))],p=data(b);
 out.offsetBanks++;out.feasibleBases+=p.vertices.length;if(!p.vertices.length)throw Error("origin feasible");
 if(cells.has(p.key)){
  let q=cells.get(p.key),s=data(b.map((x,i)=>x+q.b[i]));
  if(!s.vertices.length)throw Error("Minkowski nonempty");
  out.pairedTypeBanks++;
  if(b.slice(3,6).some(x=>!x)&&q.b.slice(3,6).some(x=>!x))out.lowerDimensionalTypePairs++;
  for(let i=0;i<20;i++){
   const u=Array.from({length:3},()=>BigInt(rnd(11)-5)),[a,d]=support(p.vertices,u),[c,e]=support(q.vertices,u),[v,f]=support(s.vertices,u);
   if(v*d*e!==f*(a*e+c*d))throw Error("type cone support additivity");
   out.supportAdditivityChecks++;
  }
 }else cells.set(p.key,p);
}
out.typeCells=cells.size;
function comps(n,k,a=[],cb){if(k===1){cb([...a,n]);return;}for(let i=0;i<=n;i++)comps(n-i,k-1,[...a,i],cb);}
for(let l=1;l<=3;l++){
 const Q=28,L=2*l*(l+1);
 comps(Q,l+1,[],a=>{
  let i=a.indexOf(Math.max(...a)),b=a.map((x,j)=>j===i?0:Math.ceil(L*x/Q));
  if(b.reduce((a,b)=>a+b,0)>L)throw Error("corner box outside");
  for(let j=0;j<a.length;j++)if(j!==i&&b[j]*Q<a[j]*L)throw Error("barycentric missing");
  out.simplexGridPoints++;
  for(let mask=0;mask<(1<<l);mask++){
   let vals=b.filter((_,j)=>j!==i).map((x,j)=>(mask>>j)&1?x:0);
   if(vals.reduce((a,b)=>a+b,0)>L)throw Error("corner outside simplex");
   out.barycentricBoxCornerChecks++;
  }
 });
}
const V=[[1,0,0],[0,1,0],[0,0,1],[1,1,0],[0,1,1],[1,1,1]];
function independent(ids){
 if(ids.length===0)return true;
 if(ids.length>3)return false;
 if(ids.length===1)return true;
 if(ids.length===2){let a=V[ids[0]],b=V[ids[1]];return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]].some(Boolean);}
 return det(ids.map(i=>V[i].map(BigInt)))!==0n;
}
for(let j=0;j<700;j++){
 const Q=8,t=V.map(()=>rnd(Q+1));const image=()=>[0,1,2].map(c=>t.reduce((z,v,i)=>z+v*V[i][c],0));const z=image();
 while(true){
  const free=t.flatMap((x,i)=>x>0&&x<Q?[i]:[]);if(independent(free)){out.compressedFreeCounts+=free.length;break;}
  let move=null;
  for(let m=0;m<3**free.length&&!move;m++){
   let a=m,g=Array(V.length).fill(0);for(let i of free){g[i]=a%3-1;a=Math.floor(a/3);}
   if(!g.some(Boolean))continue;
   if([0,1,2].every(c=>g.reduce((s,v,i)=>s+v*V[i][c],0)===0))move=g;
  }
  if(!move)throw Error("missing dependency in finite test bank");
  let step=Math.min(...move.flatMap((v,i)=>v>0?[Q-t[i]]:v<0?[t[i]]:[]));
  if(step<=0)throw Error("fiber move");
  for(let i=0;i<t.length;i++)t[i]+=step*move[i];
  if(image().some((v,i)=>v!==z[i]))throw Error("fiber image");out.fiberMoves++;
 }
 out.zonotopeBanks++;
}
const exps=[[0,0,0],[1,0,0],[0,1,0],[0,0,1],[2,0,0],[0,2,0],[0,0,2],[1,1,0],[0,1,1],[2,0,1],[1,2,2]];
for(let trial=0;trial<70000;trial++){
 let p=Array.from({length:3},()=>BigInt(rnd(31)-15)),terms=[];
 if(p.some(x=>!x))out.zeroCoordinateTests++;
 if(trial%2===0){
  terms=exps.map(e=>BigInt(rnd(21)-10)*p.reduce((v,x,j)=>v*x**BigInt(e[j]),1n));out.signomialTests++;
 }else{
  const c=p.map(()=>BigInt(rnd(21)-10)),r=BigInt(1+rnd(30));
  const a=r*r-dot(c,c),lin=p.map((x,j)=>2n*x*c[j]);terms=[a,...lin,...p.map(x=>-x*x)];
  const g=terms.reduce((s,x)=>s+x,0n),dist=p.map((v,j)=>v-c[j]);if(g!==r*r-dot(dist,dist))throw Error("actual sphere");out.ballTests++;
 }
 const S=terms.reduce((s,x)=>s+abs(x),0n),g=terms.reduce((s,x)=>s+x,0n);if(!S)continue;
 const gammaDen=BigInt([2,4,8,16,32,64][rnd(6)]),D=4n*BigInt(terms.length)*gammaDen;
 let w=0;for(let j=1;j<terms.length;j++)if(abs(terms[j])>abs(terms[w]))w=j;
 let T=abs(terms[w]),code=0n;
 for(let j=0;j<terms.length;j++){
  let t=terms[j];if(!t)continue;if(j===w){code+=t>0n?D:-D;continue;}
  let low=abs(t)*D/T;if(low===D)low=D-1n;const hi=low+1n;
  if(low*T>abs(t)*D||hi*T<abs(t)*D)throw Error("ratio code endpoints");
  code+=t>0n?low:-hi;
 }
 if(code>0n){if(g<=0n)throw Error("false safe code");out.safeCodes++;}
 if(g>0n&&g*gammaDen>=S){if(code<=0n)throw Error("miss robust positive");out.robustPositiveHits++;}
}
console.log(JSON.stringify(out,null,2));
