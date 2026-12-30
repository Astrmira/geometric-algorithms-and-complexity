"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i])),d2=(a,b)=>norm(sub(a,b)),maxQ=xs=>xs.reduce((a,b)=>a.cmp(b)>=0?a:b),minQ=xs=>xs.reduce((a,b)=>a.cmp(b)<=0?a:b);
const us=[v(1,0,0,0),v(0,1,0,0),v(q(3,5),q(4,5),0,0)];
const foot=u=>v(0,0,u[0].pow(2).sub(u[1].pow(2)).neg().div(4),u[0].mul(u[1]).neg().div(2));
function center(x,y){return v(x,y,x.pow(2).sub(y.pow(2)),x.mul(y).mul(2))}
let denseBanks=[],sourceTargetChecks=0,sourceGapChecks=0,trueR4PowerChecks=0,trueR4TangentChecks=0,denseCodegreeChecks=0,denseQueryChecks=0,cocircleArcChecks=0,cocircleDistinctPairChecks=0,cocircleForbiddenPairChecks=0,noncosphericCoefficientChecks=0;
for(let qq of [4,8,16,32,64]){
 let L=us.map((u,k)=>{let H=new Map();for(let i=1;i<=qq;i++)for(let j=1;j<=qq;j++){let t=u[0].mul(q(i,qq)).add(u[1].mul(q(j,qq)));H.set(t.str(),t)}
  let ts=[...H.values()].sort((a,b)=>a.cmp(b));A(ts.length<=8*qq,"rational-direction projected grid has O(q) labels");
  for(let j=1;j<ts.length;j++){A(ts[j].sub(ts[j-1]).cmp(q(2,qq))<=0,"grid parameter stock dense with O(1/q) maximal gap");sourceGapChecks++}
  let ps=ts.map(t=>add(foot(u),scale(u,t)));return {u,ts,ps};
 });
 let N=L.reduce((a,b)=>a+b.ts.length,0),seenPairs=new Set(),edges=[];
 for(let i=1;i<=qq;i++)for(let j=1;j<=qq;j++){
  let x=q(i,qq),y=q(j,qq),tt=L.map(L=>L.u[0].mul(x).add(L.u[1].mul(y))),idx=tt.map((t,k)=>L[k].ts.findIndex(z=>z.eq(t)));
  A(idx.every(i=>i>=0),"all dense grid targets are actual assigned labels");sourceTargetChecks+=3;
  for(let a=0;a<3;a++)for(let b=a+1;b<3;b++){let K=a+"/"+b+"/"+idx[a]+"/"+idx[b];A(!seenPairs.has(K),"complete dense table paircodegree1");seenPairs.add(K);denseCodegreeChecks++}
  edges.push({i,j,idx,tt});
 }
 let queries=qq<=16?edges:edges.filter((e,k)=>k%(qq+1)===0).slice(0,32);
 for(let {i,j,idx,tt} of queries){
  let x=q(i,qq),y=q(j,qq),c=center(x,y),rr=x.pow(2).add(y.pow(2)).add(q(1,4)),eta=q(1,64*qq*qq*25),r2=rr.add(eta).pow(2);
  for(let k=0;k<3;k++){
   let LL=L[k],contact=LL.ps[idx[k]];A(d2(contact,c).eq(rr.pow(2))&&dot(sub(contact,c),LL.u).eq(0),"actual tangent sphere on fixed 4D carrier dense grid");trueR4TangentChecks++;
   for(let l=0;l<LL.ps.length;l++){let power=d2(LL.ps[l],c).sub(r2);A((power.cmp(0)<0)===(l===idx[k])&&power.cmp(0)!==0,"strict actual dense-grid sphere trace");trueR4PowerChecks++}
  }
  denseQueryChecks++;
 }
 // Fixed co-circular target encoding: two disjoint rational arcs, both on the same unit circle.
 let arcs=[];
 for(let k=0;k<2;k++)arcs.push(L[k].ts.map(t=>{let s=q(2*k).add(t.div(10)),den=q(1).add(s.pow(2)),p=v(q(1).sub(s.pow(2)).div(den),s.mul(2).div(den),0);A(norm(p).eq(1),"actual rational co-circular target label");cocircleArcChecks++;return {k,s,p}}));
 let order=arcs.flat().sort((a,b)=>a.s.cmp(b.s)),adj=new Set();
 for(let k=0;k<order.length;k++){let a=order[k],b=order[(k+1)%order.length];if(a.k!==b.k){let i=arcs[0].findIndex(x=>x===a||x===b),j=arcs[1].findIndex(x=>x===a||x===b);adj.add(i+"/"+j)}}
 let pairTab=new Set(),forbidden=0;
 for(let e of edges){let key=e.idx[0]+"/"+e.idx[1];A(!pairTab.has(key),"distinct original cross-pair on same target circle");pairTab.add(key);cocircleDistinctPairChecks++;if(!adj.has(key)){forbidden++;cocircleForbiddenPairChecks++}}
 A(adj.size<=2&&forbidden>=qq*qq-2,"fixed disjoint circle arcs have at most two cross consecutive-pair traces");
 denseBanks.push({q:qq,N,denseTriples:edges.length,physicalR4Queries:queries.length,sourcePairCodegreesChecked:seenPairs.size,fixedCocircleCrossPairAllowed:edges.length-forbidden});
}
// Three fixed nonlinear noncospherical analytic target arcs: cubic moment-curve translates.
// Every ordinary Euclidean sphere test has leading t^6 coefficient 1 on each arc, and every
// plane test vanishing on an entire arc would have all four coefficients zero.
for(let k=0;k<3;k++){
 let off=v(10*k,2*k,k);
 for(let j=0;j<40;j++){
   let c=v(q(j-20,3),q(j*j-8,7),q(2*j-11,5)),r2=q(1+j,3);
   const pow=t=>d2(add(off,v(t,t.pow(2),t.pow(3))),c).sub(r2);
   let vals=range(7).map(i=>pow(q(i))),S=vals;for(let h=0;h<6;h++)S=S.slice(1).map((v,i)=>v.sub(S[i]));
   A(S.length===1&&S[0].eq(720),"genuine physical sphere polynomial on cubic translate has fixed nonzero t^6 coefficient");noncosphericCoefficientChecks++;
 }
}
let limitingBanks=[],limitPhysicalPowerChecks=0,limitCapPowerChecks=0,limitStrictHits=0,limitContactChecks=0,limitTangentChecks=0,limitBoundaryChecks=0;
const r=q(1,10),e=v(0,0,1);
function curved(t){let tt=t.pow(2),den=q(1).add(tt),c=v(t.sub(t.pow(3).div(3)),tt,0),n=v(t.mul(-2).div(den),q(1).sub(tt).div(den),0);return [add(c,scale(e,r)),sub(c,scale(e,r)),add(c,scale(n,r))]}
function stereop(p){let n=norm(p),d=q(1).add(n);return [p[0].mul(2).div(d),p[1].mul(2).div(d),p[2].mul(2).div(d),n.sub(1).div(d)]}
for(let qq of [8,32,128,512]){
 let stock=[],sel=[];
 for(let j=-qq;j<=qq;j++){let t=q(j,4*qq),P=curved(t);for(let i=0;i<3;i++){stock.push({j,i,p:P[i]});if(j===0)sel.push(P[i]);}}
 let gap=null;
 for(let a of stock){let pwr=norm(a.p).sub(r.pow(2));if(a.j===0){A(pwr.eq(0),"limit sphere has exact three distinct tangent points");limitContactChecks++}else{A(pwr.cmp(0)>0,"every other sampled parameter on these curved supports strictly outside limit sphere");if(gap===null||pwr.cmp(gap)<0)gap=pwr}}
 let inflated2=r.pow(2).add(gap.div(2)),H=[];
 for(let a of stock){let pwr=norm(a.p).sub(inflated2),s=stereop(a.p),w=s[3],raw=q(1).add(w).sub(inflated2.mul(q(1).sub(w)));
  A(raw.eq(pwr.mul(q(1).sub(w))),"exact cap affine power from inverse stereographic");limitCapPowerChecks++;
  A(pwr.cmp(0)!==0&&(pwr.cmp(0)<0)===(a.j===0),"actual curved sample strict singleton traces converge to common tangent cap");limitPhysicalPowerChecks++;if(pwr.cmp(0)<0){H.push(a);limitStrictHits++}
  if(a.j===0){let limitRaw=q(1).add(w).sub(r.pow(2).mul(q(1).sub(w)));A(limitRaw.eq(0),"limiting fixed sphere cap has exact boundary selected contacts");limitBoundaryChecks++}
 }
 const dp=[v(1,0,0),v(1,0,0),v(q(4,5),0,0)];for(let i=0;i<3;i++){A(dot(sel[i],dp[i]).eq(0),"actual smooth target arc tangent to limit sphere at t=0");limitTangentChecks++}
 limitingBanks.push({q:qq,N:stock.length,strictOpenHits:H.length,inflationSquared:gap.div(2).str()});
}
const result={denseBanks,sourceTargetChecks,sourceGapChecks,trueR4PowerChecks,trueR4TangentChecks,denseCodegreeChecks,denseQueryChecks,cocircleArcChecks,cocircleDistinctPairChecks,cocircleForbiddenPairChecks,noncosphericCoefficientChecks,limitingBanks,limitPhysicalPowerChecks,limitCapPowerChecks,limitStrictHits,limitContactChecks,limitTangentChecks,limitBoundaryChecks};
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
