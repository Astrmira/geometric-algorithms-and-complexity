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

const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function facets(P){let all=[];combos(P.length,3,ids=>{let o=P[ids[0]],u=cross(dif(P[ids[1]],o),dif(P[ids[2]],o));ok(norm(u)>0n,"true noncollinear triple");for(let sign of [-1n,1n]){let v=u.map(x=>sign*x),support=ids.reduce((s,i)=>s|(1<<i),0),inc=0;
 for(let i=0;i<P.length;i++){let e=dot(v,dif(P[i],o));if(ids.includes(i))ok(e===0n,"true facet support");else {ok(e!==0n,"no four coplanar");if(e>0n)inc|=1<<i}}
 all.push({v,D:0n,ids,support,inc,power(p){return -dot(v,dif(p,o));}});
 }});return all}
function runs(mask,n){let A=[],cur=0;for(let i=0;i<n;i++){if(mask&(1<<i))cur|=1<<i;else if(cur){A.push(cur);cur=0}}if(cur)A.push(cur);return A}
let state=173287;function rng(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state}
const out={stocks:0,physicalTets:0,physicalOrientedFacets:0,sampleMasks:0,atomOccurrenceChecks:0,exactAtomProbabilityComparisons:0,actualConicCenters:0,actualRayCenterRepresentations:0,actualConicReconstruction:0,actualQueryHits:0,twoAtomCoverage:0,momentStocks:0,momentActiveTets:0,momentActiveFacets:0,momentGapAtoms:0,momentSampleMasks:0,momentMaxActivesOverDistinct:0};
for(let bank=0;bank<4;bank++){
 let n=8+bank%2,P=null,T=null;
 for(let tries=0;tries<100;tries++){P=Array.from({length:n},()=>Array.from({length:3},()=>BigInt(rng()%81)-40n));T=tets(P);if(T)break}
 ok(T,"true GP stock");let F=facets(P),all=T.concat(F),seed=15,full=(1<<n)-1,free=n-4,lowX=P.reduce((m,p,i)=>p[0]<0n?m|(1<<i):m,0);
 out.stocks++;out.physicalTets+=T.length;out.physicalOrientedFacets+=F.length;
 for(let V of all)V.atoms=[V.inc&lowX,V.inc&~lowX].filter(Boolean);
 let catalogs=new Map(),samples=[];
 for(let S=0;S<=full;S++)if((S&seed)===seed){
  let active=all.filter(V=>(V.support&S)===V.support&&!(V.inc&S)),a=new Set(),tf=active.filter(x=>x.D>0n),ff=active.filter(x=>x.D===0n);
  for(let V of active){ok(V.atoms.reduce((m,a)=>m|a,0)===V.inc,"actual physical conflict partition");for(let A of V.atoms){ok(!(A&S),"actual active atom sample empty");a.add(A);out.atomOccurrenceChecks++}}
  for(let A of a){let m=catalogs.get(A);if(!m){m=[];catalogs.set(A,m)}m.push(S)}samples.push({S,active,tf,ff});out.sampleMasks++;
 }
 for(let [A,masks] of catalogs)for(let k of [4,6,8]){
  let K=BigInt(k),t=2n,q=BigInt(bits(A)),low=0n,high=0n;for(let S of masks){let h=BigInt(bits(S&~seed)),z=BigInt(free)-h;low+=(K-1n)**z;high+=t**h*(K-t)**z}
  ok(high*(K-1n)**q<=t**4n*(K-t)**q*low,"exact distinct-atom probability ratio from actual all subsets");out.exactAtomProbabilityComparisons++;
 }
 for(let it=0;it<26;it++){
  let {S,tf,ff}=samples[it<12?it%4:(it*13+bank)%samples.length],miss=Array.from({length:n},(_,i)=>i).filter(i=>!(S&(1<<i))),c;
  if(it<12&&miss.length){let p=P[miss[it%miss.length]];c=p.map(x=>x*(it<6?1n:25n)+BigInt(rng()%5)-2n)}else c=Array.from({length:3},()=>BigInt(rng()%401)-200n);
  let near=-1,mind=null;for(let i=0;i<n;i++)if(S&(1<<i)){let val=norm(dif(P[i],c));if(mind===null||val<mind){near=i;mind=val}}
  let hits=[];for(let i=0;i<n;i++)if(norm(dif(P[i],c))<mind)hits.push(i);
  let V=tf.filter(x=>x.ids.includes(near)).concat(ff.filter(x=>x.ids.includes(near))),chosen=null;
  // The pointed homogenized cone allows ≤4 nonnegative generating columns.
  // Any ≤4 support representation extends to a nonsingular 4-column basis because the cone is full-dimensional.
  combos(V.length,4,ids=>{if(chosen)return;let cols=ids.map(i=>[...V[i].v,V[i].D]),H=Array.from({length:4},(_,r)=>cols.map(v=>v[r])),D=det(H);if(!D)return;let q=[...c,1n],ns=[0,1,2,3].map(j=>det(H.map((r,i)=>r.map((x,k)=>k===j?q[i]:x))));
   if(ns.every(x=>x*D>=0n)){for(let i=0;i<4;i++){ok(ns.reduce((s,x,j)=>s+x*H[i][j],0n)===D*q[i],"true conic barycentric reconstruction");out.actualConicReconstruction++}chosen=ids.filter((_,i)=>ns[i]!==0n).map(i=>V[i]);}
  });
  ok(chosen&&chosen.length<=4,"actual finite+ray support decomposition");out.actualConicCenters++;if(chosen.some(x=>x.D===0n))out.actualRayCenterRepresentations++;
  let atoms=new Set(chosen.flatMap(x=>x.atoms));
  for(let i of hits){ok(chosen.some(V=>V.power(P[i])<0n),"actual hit lies in actual generator conflict");ok([...atoms].some(A=>A&(1<<i)),"actual hit lies in covered atom");out.actualQueryHits++}
  if(hits.length){ok(Math.max(...[...atoms].map(A=>hits.filter(i=>A&(1<<i)).length))*8>=hits.length,"true 4 x 2 atoms pigeonhole");out.twoAtomCoverage++}
 }
}
for(let n of [8,10,12]){
 let P=Array.from({length:n},(_,i)=>{let t=BigInt(i-Math.floor(n/2));return [t,t*t,t**3n]}),T=tets(P),F=facets(P),all=T.concat(F),seed=15,full=(1<<n)-1;
 ok(T,"true GP moment curve");out.momentStocks++;
 for(let V of all){V.atoms=runs(V.inc,n);ok(V.atoms.length<=2,"actual moment curve conflict at most two runs");if(V.D>0n){let [a,b,c,d]=V.ids;let formula=0;for(let i=a+1;i<b;i++)formula|=1<<i;for(let i=c+1;i<d;i++)formula|=1<<i;ok(formula===V.inc,"actual tetra conflict exactly two support gaps")}}
 for(let S=0;S<=full;S++)if((S&seed)===seed){let A=new Set(),gaps=new Set(runs(full&~S,n)),ta=0,fa=0;
  for(let V of all)if((V.support&S)===V.support&&!(V.inc&S)){if(V.D===0n)fa++;else ta++;
   for(let x of V.atoms){ok(gaps.has(x),"actual active moment-curve atom is a complete sample gap/tail");A.add(x);}
  }
  ok(A.size<=bits(S)+1,"active distinct gap count");out.momentActiveTets+=ta;out.momentActiveFacets+=fa;out.momentGapAtoms+=A.size;out.momentSampleMasks++;if(A.size)out.momentMaxActivesOverDistinct=Math.max(out.momentMaxActivesOverDistinct,(ta+fa)/A.size)
 }
}
console.log({complete:true,...out});