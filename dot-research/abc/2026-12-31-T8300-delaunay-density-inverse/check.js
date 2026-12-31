"use strict";
const ok=(x,m)=>{if(!x)throw Error(m)},abs=x=>x<0n?-x:x,dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),norm=a=>dot(a,a),dif=(a,b)=>a.map((x,i)=>x-b[i]);
const d3=A=>A[0][0]*(A[1][1]*A[2][2]-A[1][2]*A[2][1])-A[0][1]*(A[1][0]*A[2][2]-A[1][2]*A[2][0])+A[0][2]*(A[1][0]*A[2][1]-A[1][1]*A[2][0]);
function det(A){if(A.length===1)return A[0][0];if(A.length===3)return d3(A);let s=0n;for(let i=0;i<A.length;i++){let B=A.slice(1).map(r=>r.filter((x,j)=>j!==i));s+=(i%2?-1n:1n)*A[0][i]*det(B)}return s}
function combos(n,k,cb,a=[]){if(!k){cb(a);return}for(let i=a.length?a[a.length-1]+1:0;i<=n-k;i++)combos(n,k-1,cb,[...a,i])}
function sphere(P,ids){let o=P[ids[0]],M=ids.slice(1).map(i=>dif(P[i],o).map(x=>2n*x)),b=ids.slice(1).map(i=>norm(P[i])-norm(o)),D=d3(M);if(D===0n)return null;
 let v=[0,1,2].map(j=>d3(M.map((r,i)=>r.map((x,k)=>k===j?b[i]:x))));
 if(D<0n){D=-D;v=v.map(x=>-x)}let r=norm(o.map((x,i)=>D*x-v[i]));return {v,D,r,ids,power(p){return norm(p.map((x,i)=>D*x-v[i]))-r}}}
function tets(P){let all=[],gp=true;combos(P.length,4,ids=>{let B=sphere(P,ids);if(!B){gp=false;return}B.inc=0;B.support=ids.reduce((mask,i)=>mask|(1<<i),0);
 for(let i=0;i<P.length;i++){let s=B.power(P[i]);if(ids.includes(i)){ok(s===0n,"true circumsphere");}else if(s===0n)gp=false;else if(s<0n)B.inc|=1<<i}all.push(B)});return gp?all:null}
function bits(x){let j=0;while(x){x&=x-1;j++}return j}
function edges(T){let S=new Set();for(let B of T)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)S.add(B.ids[i]*32+B.ids[j]);return S}
const out={stocks:0,physicalTets:0,subsetSamples:0,augmentedEuler:0,ordinaryEdgeMonotonicity:0,probabilityEventIdentities:0,conflictRatioComparisons:0,centerConvexDecompositions:0,barycentricReconstruction:0,actualCoveredHits:0,actualFourConflictPigeonhole:0,momentCurvePairSpheres:0,momentCurvePairSphereOutside:0,momentCurveQueryPowers:0,momentCurveNetChecks:0};
let state=1234567;
function rng(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state}
for(let bank=0;bank<3;bank++){let n=7+bank,base=null,aug=null,P=null;
 for(let trial=0;trial<100;trial++){P=Array.from({length:n},()=>Array.from({length:3},()=>BigInt(rng()%101)-50n));let C=[[1000n,1000n,1000n],[-1000n,-1000n,1000n],[-1000n,1000n,-1000n],[1000n,-1000n,-1000n]].map(v=>v.map(x=>x+BigInt(rng()%15)-7n));let all=P.concat(C);aug=tets(all);if(aug){base=tets(P);if(base){P=all;break}}}
 ok(base&&aug&&P.length===n+4,"GP real physical stock");
 out.stocks++;out.physicalTets+=aug.length;
 let scaffold=((1<<4)-1)<<n,full=(1<<n)-1,seed=1;
 let fixed=seed|scaffold;
 let B=[4,6,8].map(k=>({k,t:2,q0:0n,q1:0n,a0:0n,a1:0n,D0:BigInt(k)**BigInt(n-1)}));
 let sampleCache=[];
 for(let S=0;S<=full;S++)if(S&seed){let m=bits(S),sel=S|scaffold,A=aug.filter(x=>(x.support&sel)===x.support&&!(x.inc&sel)),E=edges(A);
  ok(A.length===E.size-(m+4)-1,"augmented 3-ball Euler counts");out.augmentedEuler++;
  let D=m<4?new Set():edges(base.filter(x=>(x.support&S)===x.support&&!(x.inc&S)));
  if(m<4){for(let i=0;i<n;i++)if(S&(1<<i))for(let j=i+1;j<n;j++)if(S&(1<<j))D.add(i*32+j)}
  for(let e of E)if(e%32<n){ok(D.has(e),"scaffold removal only adds actual interior edges");out.ordinaryEdgeMonotonicity++}
  for(let p of B){let h=m-1,z=n-1-h;p.q0+=BigInt(A.length)*(BigInt(p.k)-1n)**BigInt(z);
   p.q1+=BigInt(A.length)*BigInt(p.t)**BigInt(h)*BigInt(p.k-p.t)**BigInt(z);}
  sampleCache.push({S,A});
  out.subsetSamples++;
 }
 for(let T of aug){if(T.inc&fixed)continue;let h=bits(T.support&full&~seed),q=bits(T.inc&full),z=n-1-h-q;ok(z>=0,"support and conflict disjoint");
  for(let p of B){let k=BigInt(p.k),t=BigInt(p.t);p.a0+=(k-1n)**BigInt(q)*k**BigInt(z);p.a1+=t**BigInt(h)*(k-t)**BigInt(q)*k**BigInt(z);
   // Exact ratio equals t^h [(k-t)/(k-1)]^q and is ≤ t^4 times the latter.
   ok(t**BigInt(h)*(k-t)**BigInt(q)<=t**4n*(k-t)**BigInt(q),"true comparison exponent");out.conflictRatioComparisons++;}
 }
 for(let p of B){ok(p.q0===p.a0&&p.q1===p.a1,"subset enumeration vs physical circumsphere-event expected count");out.probabilityEventIdentities+=2}
 // Find genuine convex-combination support sets for actual selected empty query balls.
 for(let it=0;it<28;it++){let {S,A}=sampleCache[it<14?(it%5):(it*19+bank*11)%sampleCache.length];
  let missIds=Array.from({length:n},(_,i)=>i).filter(i=>!(S&(1<<i))),c=it<14&&missIds.length?P[missIds[it%missIds.length]].map(x=>x+BigInt(rng()%7)-3n):Array.from({length:3},()=>BigInt(rng()%121)-60n),mind=null,nearest=-1;
  for(let i=0;i<n;i++)if(S&(1<<i)){let d=norm(dif(c,P[i]));if(mind===null||d<mind){mind=d;nearest=i}}
  if(mind===0n)continue;
  for(let i=n;i<n+4;i++)ok(norm(dif(c,P[i]))>mind,"actual nearest support is not scaffold");
  let hits=[];for(let i=0;i<n;i++)if(norm(dif(c,P[i]))<mind)hits.push(i);
  if(!hits.length)continue;
  let V=A.filter(x=>x.ids.includes(nearest)),chosen=null;
  combos(V.length,4,ids=>{if(chosen)return;let cols=ids.map(i=>[...V[i].v,V[i].D]),H=Array.from({length:4},(_,r)=>cols.map(v=>v[r])),D=det(H);if(!D)return;let q=[...c,1n],ns=[0,1,2,3].map(j=>det(H.map((r,i)=>r.map((x,k)=>k===j?q[i]:x))));
   if(ns.every(x=>x*D>=0n)){for(let i=0;i<4;i++){ok(ns.reduce((s,x,j)=>s+x*H[i][j],0n)===D*q[i],"actual barycentric reconstruction");out.barycentricReconstruction++}chosen=ids.map(i=>V[i]);}
  });
  ok(chosen!==null,"true center is in convex hull of four Voronoi vertices");out.centerConvexDecompositions++;
  let cnt=chosen.map(B=>hits.filter(i=>B.power(P[i])<0n).length);
  for(let i of hits){ok(chosen.some(B=>B.power(P[i])<0n),"actual query hit lies in at least one of four physical conflict balls");out.actualCoveredHits++}
  ok(Math.max(...cnt)*4>=hits.length,"real four-conflict pigeonhole");out.actualFourConflictPigeonhole++;
 }
}
// Matrix-curve Hermite witness: the coefficient polynomial can be produced independently
// using exact four-equation linear solve for value and derivative at the two true parameters.
function hermite(a,b){let f=t=>t**6n+t**4n+t*t,df=t=>6n*t**5n+4n*t**3n+2n*t;
 let M=[[1n,a,a*a,a**3n],[0n,1n,2n*a,3n*a*a],[1n,b,b*b,b**3n],[0n,1n,2n*b,3n*b*b]],Y=[f(a),df(a),f(b),df(b)],D=det(M),ns=[0,1,2,3].map(j=>det(M.map((r,i)=>r.map((x,k)=>k===j?Y[i]:x))));if(D<0n){D=-D;ns=ns.map(x=>-x)}
 // Sphere power f(t)-H(t); actual center coordinates = positive H_1,H_2,H_3 coefficients divided by 2.
 let V=ns.slice(1),den=2n*D,pa=[a,a*a,a**3n],radius=norm(pa.map((x,i)=>den*x-V[i]));
 ok(radius>0n,"true Hermite sphere has positive radius");
 return {D,ns,V,den,radius,power(t){let p=[t,t*t,t**3n];return norm(p.map((x,i)=>den*x-V[i]))-radius}}}
for(let n of [9,17,30]){let T=Array.from({length:n},(_,i)=>BigInt(i-Math.floor(n/2)));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let B=hermite(T[i],T[j]);out.momentCurvePairSpheres++;for(let k=0;k<n;k++){let p=B.power(T[k]);ok((k===i||k===j)?p===0n:p>0n,"actual empty physical sphere for every pair");if(k!==i&&k!==j)out.momentCurvePairSphereOutside++}}
 for(let trial=0;trial<120;trial++){let c=[BigInt(rng()%401)-200n,BigInt(rng()%1601)-800n,BigInt(rng()%10001)-5000n],r=BigInt(rng()%40000000);
  for(let strict of [true,false]){let hits=T.map(t=>{let x=norm(dif([t,t*t,t**3n],c));out.momentCurveQueryPowers++;return strict?x<r:x<=r});
   let runs=hits.filter((a,i)=>a&&(i===0||!hits[i-1])).length;ok(runs<=3,"true ball hits at most three intervals");
   for(let k=3;k<=n;k++)if(hits.filter(x=>x).length>=k){let step=Math.floor(k/3);ok(hits.some((x,i)=>x&&(i%step===step-1)),"periodic rank net");out.momentCurveNetChecks++}}
 }
}
console.log({complete:true,...out});