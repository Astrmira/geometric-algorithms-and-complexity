
"use strict";
const assert=(x,m)=>{if(!x)throw Error(m||"assert")},sum=a=>a.reduce((s,x)=>s+x,0);
const key=p=>p.map(String).join(",");
const M=802,K=240,etaDen=120,L=BigInt(K-1),D=L*L,S=10000n*D**4n,tol=100n*D*D;
const q=Array.from({length:K},(_,g)=>[BigInt(g)*L*S,BigInt(g*g)*S]);
assert(2n*L*S*S>8n*tol*D*S,"strip determinant bound");
const T=Array.from({length:M},(_,i)=>BigInt((i>>1)+1)**3n);
const shared=new Set([0,37,760,801]);
const w=Array.from({length:M},(_,i)=>1+(i*17%5));
const marks=T.map((t,i)=>q.map(([x,y],g)=>{
  let X=g===0&&!shared.has(i)?1n+BigInt(i%2):x;
  return [X,y,t*X];
}));
function member(i,g,j){
  if(i===j)return true;
  if(g===0)return shared.has(i)&&shared.has(j);
  return (i>>1)===(j>>1);
}
function overlap(i,j){return i===j?K:(i>>1)===(j>>1)?K-1:(shared.has(i)&&shared.has(j)?1:0)}
function A(i,j){
  assert(i<j&&T[i]<T[j],"strict vertical orientation only on low-overlap pairs");
  let b=shared.has(i)!==shared.has(j)?(shared.has(i)?T[j]-T[i]:T[i]-T[j]):0n;
  return [2n*(T[i]+T[j]),0n,b];
}
const diff=(a,b)=>a.map((x,i)=>x-b[i]), val=(d,p)=>d[0]*p[0]+d[1]*p[1]+d[2];
let separatorChecks=0,overlapChecks=0,tiedChecks=0;
for(let i=0;i<M;i++)for(let j=i+1;j<M;j++){
  assert(member(i,0,j)===(key(marks[i][0])===key(marks[j][0]))&&member(j,0,i)===(key(marks[j][0])===key(marks[i][0])));
  assert(member(i,1,j)===(key(marks[i][1])===key(marks[j][1])));
  overlapChecks++;
  if(T[i]===T[j]){
    // The tied pair shares every nonzero color; the distinct zeroth
    // points are strictly separated by a vertical x-midpoint plane.
    assert(overlap(i,j)===K-1&&marks[i][0][0]!==marks[j][0][0]);tiedChecks++;continue;
  }
  const aa=A(i,j),o=D*S/2n;
  assert(4n*T[i]*o<val(aa,[o,0n,0n])&&val(aa,[o,0n,0n])<4n*T[j]*o);
  for(const [u,v,s] of [[i,j,-1],[j,i,1]])for(const g of [0,1,K-1]){
    if(member(u,g,v))continue;
    let b=4n*marks[u][g][2]-val(aa,marks[u][g]);assert(s<0?b<0n:b>0n,"exclusive endpoint strict sign");
    separatorChecks++;
  }
}
let splitNodes=0,majorityNodes=0,unsupportedNodes=0,weightedPredictorErrors=0,weightedIgnored=0,weightedGood=0,weightedBadColors=0,lowRefPairs=0,ignoredHighOverlapEndpointMass=0,nearLineTests=0,signTransferChecks=0,crossings=0,crossHighOverlap=0,maxActualError=0;
function near(d){
  const [a,b,c]=d;
  if(a===0n&&b===0n){assert(c>0n);return Array(K).fill(false)}
  const R=tol*tol*(a*a+b*b);
  const out=q.map(p=>{const f=a*p[0]+b*p[1]+c;return f*f<=R});
  nearLineTests+=K;assert(sum(out.map(Number))<=2,"exact line count");
  return out;
}
function traverse(lo,hi){
  if(hi-lo<=6)return;
  const mid=(lo+hi)>>1,weight=(a,b)=>sum(w.slice(a,b)),mass=weight(lo,hi),goal=Math.ceil(mass/etaDen);
  let left=weight(lo,mid),right=weight(mid,hi);
  if(left<4*goal||right<4*goal){majorityNodes++;return;}
  function getSeg(start,step){
    let ar=[],a=0,p=start;
    while(p>=lo&&p<hi&&a<goal){ar.push(p);a+=w[p];p+=step}
    if(a<goal)return null;return {ar,next:p};
  }
  const Cseg=getSeg(mid-1,-1),Bseg=Cseg&&getSeg(Cseg.next,-1),Dseg=getSeg(mid,1),Eseg=Dseg&&getSeg(Dseg.next,1);
  if(!Bseg||!Eseg||Bseg.ar.some(i=>i>=mid)||Eseg.ar.some(i=>i<mid)){unsupportedNodes++;return}
  const segs=[Bseg,Cseg,Dseg,Eseg],refs=[];
  for(const seg of segs){
    const ref=seg.ar.find(i=>refs.every(j=>overlap(i,j)<=1));
    if(ref===undefined){unsupportedNodes++;traverse(lo,mid);traverse(mid,hi);return}
    for(const r of refs){assert(overlap(r,ref)<=1&&T[r]!==T[ref]);lowRefPairs++}refs.push(ref);
  }
  let [B,C,U,E]=refs;assert(B<C&&C<U&&U<E);
  const ignore=new Set(segs.flatMap(s=>s.ar)),m1=diff(A(C,U),A(B,C)),m2=diff(A(U,E),A(C,U)),r1=near(m1),r2=near(m2);
  const fixed=Array.from({length:K},(_,g)=>member(C,g,B)||member(C,g,U)||member(U,g,C)||member(U,g,E)||r1[g]||r2[g]);
  const Good=new Map(),All=new Map(),records=[];
  let ignoredMass=0,badColorMass=0;
  for(let i=lo;i<hi;i++){
    const leftSide=i<mid,side=leftSide?0:1,ext=leftSide?B:E,ignoredSegment=ignore.has(i),badOverlap=overlap(i,ext)>1;
    if(ignoredSegment||badOverlap){ignoredMass+=w[i];if(!ignoredSegment&&badOverlap)ignoredHighOverlapEndpointMass+=w[i];}
    let d=null,nearEnd=null;
    if(!ignoredSegment&&!badOverlap){d=leftSide?diff(A(B,C),A(i,B)):diff(A(E,i),A(U,E));nearEnd=near(d);}
    for(let g=0;g<K;g++){
      let fail=ignoredSegment||badOverlap;
      if(!fail){
        fail=fixed[g]||nearEnd[g]||(leftSide?(member(i,g,B)||member(B,g,i)||member(B,g,C)):(member(i,g,E)||member(E,g,U)||member(E,g,i)));
        if(fail)badColorMass+=w[i];
      }
      const p=marks[i][g],tag=g+"|"+key(p);
      if(!All.has(tag))All.set(tag,[[],[]]);All.get(tag)[side].push(i);
      if(!fail){
        for(const [dd,row] of [[m1,C],[m2,U],[d,leftSide?B:E]]){
          assert(val(dd,marks[row][g])>0n&&val(dd,p)>0n,"literal strict sign transfer");signTransferChecks++;
        }
        if(Good.has(tag))assert(Good.get(tag)===side,"no shared good across weighted rank split");else Good.set(tag,side);
        weightedGood+=w[i];
      }
      records.push({tag,side,fail,weight:w[i]});
    }
  }
  for(const sides of All.values())if(sides[0].length&&sides[1].length)for(const i of sides[0])for(const j of sides[1]){
    crossings++;if(overlap(i,j)>1)crossHighOverlap++;
  }
  let err=0;for(const r of records)if((Good.get(r.tag)??0)!==r.side){assert(r.fail);err+=r.weight}
  assert(err<=ignoredMass*K+badColorMass,"weighted deterministic predictor accounting");
  // Here mark overlap <=1 per low pair and strip count <=2, so bad
  // colors per nonignored endpoint at most 7*1+3*2=13.
  assert(badColorMass<=13*(mass-ignoredMass));
  splitNodes++;weightedPredictorErrors+=err;weightedIgnored+=ignoredMass;weightedBadColors+=badColorMass;maxActualError=Math.max(maxActualError,err/(mass*K));
  traverse(lo,mid);traverse(mid,hi);
}
traverse(0,M);
console.log(JSON.stringify({rows:M,K,eta:"1/120",distinctHeights:new Set(T.map(String)).size,separatorChecks,overlapChecks,tiedChecks,splitNodes,majorityNodes,unsupportedNodes,lowRefPairs,ignoredHighOverlapEndpointMass,nearLineTests,signTransferChecks,crossings,crossHighOverlap,weightedPredictorErrors,weightedIgnored,weightedBadColors,weightedGood,maxActualError},null,2));
