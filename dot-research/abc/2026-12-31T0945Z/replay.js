// Exact BigInt rational strict/weak nearest-contact sphere interval classifier.
// Run node replay.js > results.json or with a JSON config array argument.
const qg=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a};
const R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denominator');if(b<0n){a=-a;b=-b}let g=qg(a,b);return [a/g,b/g]};
const add=(a,b)=>R(a[0]*b[1]+a[1]*b[0],a[1]*b[1]);
const neg=a=>[-a[0],a[1]];const sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]);const div=(a,b)=>R(a[0]*b[1],a[1]*b[0]);
const sg=a=>a[0]>0n?1:a[0]<0n?-1:0, cmp=(a,b)=>sg(sub(a,b));
const Z=R(0),O=R(1),T=R(2);
const dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z);
const diff=(a,b)=>a.map((x,i)=>sub(x,b[i])), sq=a=>dot(a,a);
const exp=(q,k)=>k<0?R(1n,q**BigInt(-k)):R(q**BigInt(k));
const fmt=a=>a[0]+'/'+a[1];
function* comb(n,k,a=[],lo=0){if(k===0){yield a;return}for(let i=lo;i<=n-k;i++)yield*comb(n,k-1,[...a,i],i+1)}
const bsg=x=>x>0n?1:x<0n?-1:0;
function det(A){if(A.length===1)return A[0][0];let s=0n;for(let j=0;j<A.length;j++){if(A[0][j])s+=(j%2?-1n:1n)*A[0][j]*det(A.slice(1).map(r=>r.filter((_,k)=>j!==k)))}return s}
const subI=(p,q)=>p.map((x,i)=>x-q[i]),sqI=p=>p.reduce((s,x)=>s+x*x,0n);
function d4(P,I){let a=P[I[0]];return det(I.slice(1).map(i=>subI(P[i],a)))}
function d5(P,I){let a=P[I[0]];return det(I.slice(1).map(i=>{let z=subI(P[i],a);return [...z,sqI(z)]}))}
const mask=I=>I.slice().sort((a,b)=>a-b).join(',');
function normKey(I){let J=I.slice().sort((a,b)=>a-b),inversions=0;for(let i=0;i<I.length;i++)for(let j=i+1;j<I.length;j++)if(I[i]>I[j])inversions++;return [mask(J),inversions%2?-1:1]}
function cacheSign(P,k,fn){let d=new Map();for(let I of comb(P.length,k)){let s=bsg(fn(P,I));if(!s)throw Error('general position determinant zero '+I);d.set(mask(I),s)}
return {d,get(I){let [key,m]=normKey(I);return m*d.get(key)}}}

function assert(a,msg){if(!a)throw Error(msg)}
const scale=10n**180n,rad=R(10n**8n),ee=R(1,10n**10n),r1=R(1,10n**35n),r2=R(1,10n**85n);
const vadd=(a,b)=>a.map((x,i)=>add(x,b[i])),vmul=(a,t)=>a.map(x=>mul(x,t));
const unit=[[O,Z,Z],[Z,O,Z],[Z,Z,O]];
const parallel=(z)=>({origin:[Z,Z,R(z)],u:unit[0],v:unit[1],w:unit[2]});
const orthogonal=(x,y,z)=>({origin:[R(x),R(y),R(z)],u:unit[1],v:unit[2],w:unit[0]});
const oblique=(x,y,z)=>({origin:[R(x),R(y),R(z)],u:[R(3,5),Z,R(4,5)],v:unit[1],w:[R(-4,5),Z,R(3,5)]});
function physical(frame,u,v,w){return vadd(frame.origin,vadd(vmul(frame.u,u),vadd(vmul(frame.v,v),vmul(frame.w,w))))}
function gen(spec,salt){
 let h=BigInt(salt),rand=()=>{h=(h*6364136223846793005n+1442695040888963407n)&((1n<<64n)-1n);return (h>>32n)%201n-100n};
 let P=[],original=[],groups=[],close=0;for(let {uv,frame} of spec){let G=[];for(let i=0;i<uv.length;i++){
  let U=R(uv[i][0]),V0=R(uv[i][1]),x=add(U,mul(ee,R(rand()))),y=add(V0,mul(ee,R(rand()))),radius2=mul(rad,rad),fourR2=mul(R(4),radius2),rho=add(mul(x,x),mul(y,y)),den=add(fourR2,rho),
  X=div(mul(fourR2,x),den),Y=div(mul(fourR2,y),den),W=div(mul(mul(T,rad),rho),den);
  if(i<2){let r=i===0?r1:r2;X=mul(sub(O,r),X);Y=mul(sub(O,r),Y);W=add(mul(sub(O,r),W),mul(r,rad))}
  let point=physical(frame,X,Y,W).map(x=>x[0]*scale/x[1]+rand()),old=physical(frame,U,V0,Z);
  for(let z=0;z<3;z++){let a=sub(R(point[z],scale),old[z]);if(sg(a)<0)a=neg(a);assert(cmp(a,R(1,10000))<0,'closeness');close++}
  G.push(P.length);P.push(point);original.push(old);
 }groups.push(G)}
 return {P,original,groups,close}
}
function classifyBank(spec,label,salt,checkLine=false){
 let {P,original,groups,close}=gen(spec,salt),n=P.length,A=cacheSign(P,4,d4),B=cacheSign(P,5,d5),aff=I=>A.get(I),lift=I=>B.get(I);
 const L=Array.from({length:n},(_,i)=>i);let spherePowerChecks=0,hullTests=0;
 function hull(G){if(G.length<=3)return G.length===3?[G]:[];let fs=[];for(let c of comb(G.length,3)){let J=c.map(k=>G[k]),rest=G.filter(k=>!J.includes(k)),ss=rest.map(k=>aff([...J,k]));hullTests+=ss.length;if(ss.every(x=>x===ss[0]))fs.push(J)}return fs}
 function dt(G){let ts=[];for(let c of comb(G.length,4)){let J=c.map(k=>G[k]),s=aff(J),ok=true;for(let k of G)if(!J.includes(k)){spherePowerChecks++;if(lift([...J,k])*s<0){ok=false;break}}if(ok)ts.push(J)}return ts}
 function eSet(ts,k=2){let es=new Set;for(let J of ts)for(let c of comb(J.length,k))es.add(mask(c.map(k=>J[k])));return es}
 function unionInto(A,B){for(let e of B)A.add(e)}
 let subgroupResults=[],allGroupPairs=new Set,fullGroupPairs=new Set;
 for(let G of groups){
  let unionD=new Set,unionH=new Set;let fullHull=null,fullD=null,status=[],apex1=G[0],apex2=G[1],g=G.length;let degrees;
  for(let removed of [-1,...G]){
   let W=G.filter(i=>i!==removed),fs=hull(W),tets=dt(W),es=W.length>=4?eSet(tets):new Set([...comb(W.length,2)].map(c=>mask(c.map(i=>W[i])))),hEdges=W.length>=3?eSet(fs):new Set([...comb(W.length,2)].map(c=>mask(c.map(i=>W[i])))),apex=removed===apex1?apex2:apex1;
   if(W.length>=4){let expected=fs.filter(F=>!F.includes(apex)).map(F=>mask([apex,...F])).sort(),got=tets.map(mask).sort();assert(JSON.stringify(expected)===JSON.stringify(got),'star mismatch '+label+' '+G+' '+removed);assert(hEdges.size===3*W.length-6,'hull edge count');}
   if(removed===-1){fullHull=hEdges;fullD=es;degrees=new Map(G.map(v=>[v,[...fullHull].filter(e=>e.split(',').map(Number).includes(v)).length]));assert(es.size<=4*g,'full pair bound')}
   else if(g>=5){let survived=[...fullHull].filter(e=>!e.split(',').map(Number).includes(removed));assert(survived.every(e=>hEdges.has(e)),'old hull edge removed unexpectedly');assert([...hEdges].filter(e=>!fullHull.has(e)).length===degrees.get(removed)-3,'Euler deletion new-edge')}
   unionInto(unionD,es);unionInto(unionH,hEdges);
   status.push({removed,g:W.length,facets:fs.length,tets:tets.length,hullEdges:hEdges.size,pairs:es.size,apex});
  }
  assert(unionD.size<=8*g,'union Delaunay pair bound');if(g>=5)assert(unionH.size<=6*g-18,'union hull bound');
  unionInto(allGroupPairs,unionD);unionInto(fullGroupPairs,fullD);subgroupResults.push({g,full:fullD.size,union:unionD.size,unionHull:unionH.size,status});
 }
 let pairs=new Set,triples=new Set,facets=new Set,tets=dt(L),fh=hull(L),hullVertices=new Set(fh.flat()),h=hullVertices.size,tracePowerChecks=0;
 for(let J of comb(n,4)){
  const s=aff(J),inside=[];for(let i of L)if(!J.includes(i)){tracePowerChecks++;if(lift([...J,i])*s<0)inside.push(i)}
  if(!inside.length)facets.add(mask(J));
  for(let k of [2,3])if(inside.length<=k&&k-inside.length<=4)for(let c of comb(4,k-inside.length))(k===2?pairs:triples).add(mask([...inside,...c.map(j=>J[j])]));
 }
 assert(facets.size===tets.length&&[...pairs].every(e=>eSet(tets).has(e))&&pairs.size===eSet(tets).size,'pairs/Delaunay agreement');
 let high=new Set([...pairs].filter(e=>groups.some(G=>e.split(',').map(Number).every(v=>G.includes(v)))));assert([...high].every(e=>fullGroupPairs.has(e))&&high.size<=4*n,'high');
 let m=[0,0,0,0],strong=[],used=new Set,coreTriangles=new Set,missingIntra=0;
 for(let R of comb(n,2)){
  let e=mask(R),same=groups.some(G=>R.every(v=>G.includes(v))),outside= same&&!allGroupPairs.has(e),U=L.filter(v=>!R.includes(v)&&triples.has(mask([...R,v])));
  if(outside){assert(!pairs.has(e)&&!U.length,'pair union required');missingIntra++}
  if(pairs.has(e))continue;
  assert(U.length<=3,'missing pair unlocker count');m[U.length]++;
  if(U.length===3){strong.push({R,U});for(let p of R){let F=[...U,p],fm=mask(F);assert(facets.has(fm)&&!used.has(fm),'strong old facets');used.add(fm);for(let t of comb(4,3))coreTriangles.add(mask(t.map(i=>F[i])))}}
 }
 for(let t of coreTriangles){let J=t.split(',').map(Number);assert([...comb(3,2)].some(c=>high.has(mask(c.map(i=>J[i])))),'all-low core triangle impossible')}
 assert(strong.length<=6*high.size&&m[3]===strong.length,'strong bound');
 assert(triples.size===(n-2)**2+n-h+m[3]-m[1]-2*m[0],'identity');
 let sizes=groups.map(G=>G.length),product=2*sizes[0]*sizes[1];assert(m[0]>=sizes.reduce((s,g)=>s+g*(g-1)/2,0)-8*n&&triples.size<=product+38*n,'bound');
 let lineTargets=0,linePhysicalChecks=0;
 if(checkLine){
  for(let a=0;a<=3;a++){let b=3-a;if(a>sizes[0]||b>sizes[1])continue;
   for(let i=0;i<(a?sizes[0]-a+1:1);i++)for(let j=0;j<(b?sizes[1]-b+1:1);j++){
    let x=a?R(2*(i+1)+a-1,2):Z,y=b?R(2*(j+1)+b-1,2):Z,
    ra=a?add(mul(R(a-1,2),R(a-1,2)),R(1,2)):R(-1),rb=b?add(mul(R(b-1,2),R(b-1,2)),R(1,2)):R(-1),
    z=div(add(sub(add(sub(mul(x,x),mul(y,y)),O),ra),rb),T),rs=add(ra,add(mul(y,y),mul(z,z))),U=[...groups[0].slice(i,i+a),...groups[1].slice(j,j+b)];
    assert(sg(rs)>0&&triples.has(mask(U)),'line witness retained');
    let C=[x,y,z];for(let k=0;k<n;k++){let a0=cmp(sq(diff(original[k],C)),rs),a1=cmp(sq(diff(P[k].map(v=>R(v,scale)),C)),rs);assert(a0===(U.includes(k)?-1:1)&&a1===a0,'literal original/perturbed ball');linePhysicalChecks+=2}
    lineTargets++;
   }
  }
  assert(lineTargets===product-4,'exact line count');
 }
 return {label,salt,n,sizes,h,close,affines:A.d.size,spheres:B.d.size,hullTests,spherePowerChecks,tracePowerChecks,subgroupResults,fullPairs:pairs.size,b3:triples.size,missing:m,strong:strong.length,high:high.size,coreTriangles:coreTriangles.size,missingIntra,lineTargets,linePhysicalChecks,product,scale:String(scale),P:P.map(x=>x.map(String))};
}
const lineA=m=>Array.from({length:m},(_,i)=>[i+1,0]),lineB=m=>Array.from({length:m},(_,i)=>[0,i+1]);
const pent=[[0,0],[2,0],[3,1],[1,3],[-1,1],[1,1],[2,1],[0,2]];
const grid=[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1],[0,2],[1,2]];
const configs=[
 ['skew-lines-5x5',[{uv:lineA(5),frame:parallel(0)},{uv:lineB(5),frame:parallel(1)}],1,true],
 ['skew-lines-7x6',[{uv:lineA(7),frame:parallel(0)},{uv:lineB(6),frame:parallel(1)}],2,true],
 ['parallel-convex-interior',[{uv:pent,frame:parallel(0)},{uv:grid,frame:parallel(2)}],3,false],
 ['orthogonal-intersecting',[{uv:grid.slice(0,7),frame:parallel(0)},{uv:pent.slice(0,6),frame:orthogonal(1,3,1)}],4,false],
 ['oblique',[{uv:pent.slice(0,7),frame:parallel(0)},{uv:grid.slice(0,6),frame:oblique(3,3,1)}],5,false],
 ['unbalanced',[{uv:pent,frame:parallel(0)},{uv:[[0,0],[2,1],[1,2]],frame:oblique(3,4,1)}],6,false]
];
let out=configs.map(c=>classifyBank(c[1],c[0],c[2],c[3]));
console.log(JSON.stringify(out,null,2));
